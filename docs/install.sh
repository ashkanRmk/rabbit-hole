#!/bin/sh
# Installs Rabbit Hole, the skills Explore and Master, in Claude Code, Codex or both.
#
#   curl -fsSL https://skills.rahmani.dev/install.sh | sh
#   curl -fsSL https://skills.rahmani.dev/install.sh | sh -s -- --both
#   git -c "alias.dig=! curl -fsSL https://skills.rahmani.dev/install.sh | sh" dig
#
# The last one is the same in every terminal, also on Windows: Git runs it in the shell that it brings along.
#
# It only runs the plugin commands of the agents you have. Running it again updates.
# Everything is in functions and main is called on the last line, so half a download does nothing.

set -u

SOURCE=${RABBIT_HOLE_SOURCE:-https://github.com/ashkanRmk/rabbit-hole.git}
PLUGIN=rabbit-hole@rabbit-hole
HELP=https://github.com/ashkanRmk/rabbit-hole/blob/main/docs/usage.md

# What the terminal can do. "wide" has room for the tunnel, and "live" can also be drawn on again.
screen() {
  e=$(printf '\033') wide=yes live='' height=24
  bold='' dim='' green='' red='' brown='' pink='' grass='' off=''
  if [ -t 1 ] && [ "${TERM:-dumb}" != dumb ]; then
    # Rows and columns. A terminal that does not know its size says 0 0.
    size=$(stty size </dev/tty 2>/dev/null)
    case $size in [1-9]*' '[1-9]*) ;; *) size='24 80' ;; esac
    height=${size% *}
    if [ "${size#* }" -ge 80 ]; then live=yes; else wide=''; fi
    if [ -z "${NO_COLOR:-}" ]; then
      bold="${e}[1m" dim="${e}[2m" green="${e}[32m" red="${e}[31m" brown="${e}[33m" off="${e}[0m"
      pink=$(shade 211) grass=$(shade 71)
    fi
  fi
  ears="${bold}(${off}${pink}\\${off} ${bold}(${off}${pink}\\${off}"
}

# A shade of the 256-colour palette, or nothing where there are no colours.
shade() { [ -z "$off" ] || printf '%s[38;5;%sm' "$e" "$1"; }

say() { printf '%s\n' "$*"; }
fail() { printf '\n%s\n' "${red}$*${off}" >&2; exit 1; }
has() { command -v "$1" >/dev/null 2>&1; }

usage() {
  say 'Installs Rabbit Hole in Claude Code, Codex or both. Without an option it asks.'
  say ''
  say '  --claude   only Claude Code'
  say '  --codex    only Codex'
  say '  --both     both'
  say '  --help     this text'
}

# The rabbit on the grass, before there is a hole.
header() {
  say ''
  if [ -z "$wide" ]; then
    say "${bold}Rabbit Hole${off}"
    say "${dim}Explore possibilities. Master anything.${off}"
    return
  fi
  say "       $ears            ${bold}Rabbit Hole${off}"
  say "       ${bold}( . .)${off}           ${dim}Explore possibilities. Master anything.${off}"
  say "${grass},..,;${off} ${bold}o(\")(\")${off} ${grass},;,,...${off}"
}

# The tunnel is the left margin of everything from here to the end, printed a row at a time.
# beside <text> puts the next row in $line. "row" is how deep we are.
row=0
beside() {
  line=${1:-}
  [ -n "$wide" ] || return 0
  case $row in 0 | 1) c=180 ;; 2 | 3) c=179 ;; 4 | 5) c=173 ;; [6-8]) c=137 ;; 9 | 1[01]) c=131 ;; *) c=95 ;; esac
  case $((row % 4)) in
    0) wall='::::\         \::::::' ;;
    1) wall=':::::)         ):::::' ;;
    2) wall='::::/         /::::::' ;;
    3) wall=':::(         (:::::::' ;;
  esac
  row=$((row + 1))
  line="$(shade "$c")${wall}${off}${live:+${e}[K}${line:+   $line}"
}
dig() { beside "${1:-}"; say "$line"; }

# Where the digging ends without a rabbit.
dead_end() { [ -z "$wide" ] || say "$(shade 60)::::'-----------'::::${off}"; }

# Under "curl | sh" the script itself is standard input, so questions go to the terminal.
ask() {
  beside "$1"
  printf '%s' "$line" >/dev/tty
  answer=''
  IFS= read -r answer </dev/tty || fail 'No answer, so nothing was installed.'
  # A long answer may have taken a second line, and then the rows no longer count.
  [ "${#answer}" -lt 9 ] || height=0
}

# Sets $target to claude, codex or both.
choose() {
  if ! (: </dev/tty >/dev/tty) 2>/dev/null; then
    fail 'There is no terminal to ask in. Add --claude, --codex or --both, for example: sh -s -- --both'
  fi
  dig
  if has claude && has codex; then
    dig 'You have Claude Code and Codex. Where do you want it?'
    dig "  ${bold}1${off}  Claude Code"
    dig "  ${bold}2${off}  Codex"
    dig "  ${bold}3${off}  Both"
    while :; do
      ask 'Choose 1, 2 or 3 [3]: '
      case $answer in
        1) target=claude; return ;;
        2) target=codex; return ;;
        3 | '') target=both; return ;;
      esac
    done
  fi
  if has claude; then target=claude name='Claude Code'; else target=codex name=Codex; fi
  while :; do
    ask "You have $name. Install it there? [Y/n]: "
    case $answer in
      [Yy] | [Yy][Ee][Ss] | '') return ;;
      [Nn] | [Nn][Oo]) dig 'Nothing was installed.'; dead_end; exit 0 ;;
    esac
  done
}

# Refreshing comes first: adding fails when the marketplace is there under another form of its address.
for_claude() {
  claude plugin marketplace update rabbit-hole || claude plugin marketplace add "$SOURCE" || return 1
  claude plugin install "$PLUGIN" && claude plugin update "$PLUGIN"
}

for_codex() {
  codex plugin marketplace upgrade rabbit-hole || codex plugin marketplace add "$SOURCE" || return 1
  codex plugin add "$PLUGIN"
}

# The version that is there now, as the agent itself states it, or nothing if it does not.
# Claude Code may list one entry for each project too. This installs for the user.
version_in_claude() {
  claude plugin list </dev/null 2>/dev/null | awk -v plugin="$PLUGIN" '
    /@/ { ours = index($0, plugin) > 0 }
    ours && $1 == "Version:" { version = $2 }
    ours && $1 == "Scope:" && $2 == "user" { print version; exit }'
}

# Codex names the folder that it installed to, and the folder is called after the version.
version_in_codex() { tr '\\' / <"$log" | sed -n 's|.*/rabbit-hole/rabbit-hole/\([^/[:space:]]*\).*|\1|p' | tail -n 1; }

# The rabbit leaves the grass, so that there is only one of it.
dive() {
  [ -n "$live" ] || return 0
  printf '%s[?25l' "$e"
  [ "$row" -gt 0 ] || sleep 1    # Nothing was asked, so it has hardly been seen.
  [ "$((row + 4))" -lt "$height" ] || return 0
  printf '%s[%sA' "$e" "$((row + 3))"
  for part in 1 2 3; do printf '%s[6C       \n' "$e"; done
  [ "$row" = 0 ] || printf '%s[%sB' "$e" "$row"
}

# rabbit_row <column> <part of the rabbit> <text>
rabbit_row() { beside "${3:-}"; printf '%s\r%s[%sC%s\n' "$line" "$e" "$1" "$2"; }

# Digs next to the installation until $tmp/done is there. The exit status is the number of rows it went down.
digging() {
  trap - EXIT
  beat=0 deeper=0
  until [ -e "$tmp/done" ] || ! kill -0 $$ 2>/dev/null; do
    [ "$beat" = 0 ] || printf '%s[3A' "$e"
    if [ "$((beat % 6))" = 5 ] && [ "$deeper" -lt 3 ]; then dig; deeper=$((deeper + 1)); fi
    case $((beat / 4 % 3)) in 0) dots=. ;; 1) dots=.. ;; 2) dots=... ;; esac
    case $((beat % 4)) in 1) paws='.(")(")' ;; 3) paws='o(")(".' ;; *) paws='o(")(")' ;; esac
    case $((beat % 12)) in 10) eyes='- -' ;; *) eyes='. .' ;; esac
    rabbit_row 7 "$ears" "  $1 $dots"
    rabbit_row 7 "${bold}( $eyes)${off}"
    rabbit_row 6 "${bold}$paws${off}"
    row=$((row - 3)) beat=$((beat + 1))
    sleep 0.25 2>/dev/null || sleep 1
  done
  [ "$beat" = 0 ] || printf '%s[3A%s[J' "$e" "$e"
  exit "$deeper"
}

# install_in <label> <function that installs> <function that tells the version>
# The installation is in the foreground, so Ctrl+C reaches it, and the rabbit in the background.
# It has a shell of its own: in the bash of macOS, finish would otherwise still be writing to the log.
install_in() {
  if [ -n "$live" ]; then
    rm -f "$tmp/done"
    digging "$1" </dev/null &
    digger=$!
  else
    beside "  $1 ... "
    printf '%s' "$line"
  fi
  if ("$2") </dev/null >"$log" 2>&1; then
    version=$("$3")
    result="${green}done${off}${version:+, version $version}"
  else
    result="${red}failed${off}"
    { say ''; say "$1 said:"; sed 's/^/  /' "$log"; } >>"$tmp/failed"
  fi
  if [ -n "$live" ]; then
    : >"$tmp/done"
    wait "$digger"
    row=$((row + $?)) digger=''
    beside "  $1 ... "
    printf '%s' "$line"
  fi
  say "$result"
}

# However it ends: stop the rabbit, give the cursor back, leave nothing behind.
finish() {
  if [ -n "$digger" ]; then
    kill "$digger" 2>/dev/null
    wait "$digger" 2>/dev/null
    printf '\n\n\n'
  fi
  [ -z "$live" ] || printf '%s[?25h' "$e"
  [ -z "$tmp" ] || rm -rf "$tmp"
}

old_copy() {
  for old in "${CLAUDE_CONFIG_DIR:-$HOME/.claude}/skills/rabbit-hole" "$HOME/.agents/skills/rabbit-hole"; do
    [ -e "$old/SKILL.md" ] || continue
    say "${brown}The old skill is still in $old.${off}"
    say "It is called Explore now, and the old one can start in its place. How to move: $HELP#coming-from-the-old-rabbit-hole"
    say ''
  done
}

# centre <style> <text>, in the width of a room
centre() {
  left=$(((35 - ${#2}) / 2))
  printf "%${left}s%s%s%s%$((35 - left - ${#2}))s" '' "$1" "$2" "${off}" ''
}
# rooms <style> <text for Explore> <text for Master>
rooms() { say "${deep}::${off}$(centre "$1" "$2")${deep}::::${off}$(centre "$1" "$3")${deep}::${off}"; }

# The tunnel ends where it splits: one way to Explore, the other to Master.
fork() {
  claude='' codex=''
  case $target in
    claude) claude=/ ;;
    codex) codex=\$ ;;
    both) claude='Claude Code  /' codex='Codex        $' ;;
  esac
  if [ -z "$wide" ]; then
    for skill in 'explore  I have an idea' 'master  I want to learn something'; do
      say ''
      say "${skill#*  }:"
      for agent in "$claude" "$codex"; do [ -z "$agent" ] || say "  ${bold}${agent}rabbit-hole:${skill%%  *}${off}"; done
    done
    return
  fi
  deep=$(shade 95)
  say "${deep}:::::            :::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::${off}"
  say "${deep}:::::${off}    ${ears}                       ${deep}:::::::::::::::::::::::::::::::::::::::::${off}"
  say "${deep}:::::${off}    ${bold}( ^ ^)${off}                             ${deep}::::::::::::::::::::::::::::::::::${off}"
  say "${deep}:::::${off}   ${bold}o(\")(\")${off}                                   ${deep}::::::::::::::::::::::::::::${off}"
  deep=$(shade 60)
  say "${deep}:::::::              :::::::::::::::                     :::::::::::::::::::::${off}"
  say "${deep}::::::::             ::::::::::::::::::::                   ::::::::::::::::::${off}"
  say "${deep}:::::                             ::::::::::                             :::::${off}"
  deep=$(shade 240)
  rooms "${bold}$pink" EXPLORE MASTER
  rooms "$dim" 'I have an idea' 'I want to learn something'
  for agent in "$claude" "$codex"; do
    [ -z "$agent" ] || rooms "${bold}" "${agent}rabbit-hole:explore" "${agent}rabbit-hole:master"
  done
  deep=$(shade 239)
  say "${deep}:::                                 ::::::                                 :::${off}"
  say "${deep}::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::${off}"
}

main() {
  screen
  # Started through a git alias inside somebody's repository, git says where that repository is.
  # The agents call git too, and must not take it for the folder of the plugin.
  unset GIT_DIR GIT_WORK_TREE GIT_INDEX_FILE GIT_PREFIX GIT_CONFIG_PARAMETERS
  target='' tmp='' digger=''
  for arg in "$@"; do
    case $arg in
      --claude) [ "$target" = codex ] && target=both || target=${target:-claude} ;;
      --codex) [ "$target" = claude ] && target=both || target=${target:-codex} ;;
      --both) target=both ;;
      -h | --help) usage; exit 0 ;;
      *) usage >&2; fail "Unknown option: $arg" ;;
    esac
  done

  # Claude Code's own installer puts it here, and a new terminal may not know that yet.
  PATH=$PATH:$HOME/.local/bin
  export PATH
  GIT_TERMINAL_PROMPT=0
  export GIT_TERMINAL_PROMPT

  header

  if ! has claude && ! has codex; then
    say ''
    say 'Rabbit Hole lives in Claude Code or Codex, and neither was found. Install one, then run this again:'
    say ''
    say '  Claude Code  https://code.claude.com/docs/en/setup'
    say '  Codex        https://developers.openai.com/codex/cli'
    exit 1
  fi
  has git || fail 'Git is needed to fetch the skills. Install it, then run this again.'

  [ -n "$target" ] || choose
  case $target in claude | both) has claude || fail 'Claude Code was not found, so nothing was installed.' ;; esac
  case $target in codex | both) has codex || fail 'Codex was not found, so nothing was installed.' ;; esac

  trap finish EXIT
  trap 'exit 130' HUP INT TERM
  tmp=$(mktemp -d "${TMPDIR:-/tmp}/rabbit-hole.XXXXXX") || fail 'Could not write a temporary file.'
  log=$tmp/log

  dive
  dig
  dig 'Digging. This can take a minute.'
  case $target in claude | both) install_in 'Claude Code' for_claude version_in_claude ;; esac
  case $target in codex | both) install_in 'Codex' for_codex version_in_codex ;; esac

  if [ -e "$tmp/failed" ]; then
    dead_end
    cat "$tmp/failed" >&2
    fail "Not everything was installed. To do it by hand: $HELP#install"
  fi

  dig
  dig 'Open a new session in an empty folder and choose:'
  fork
  say ''
  old_copy
}

main "$@"
