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

colours() {
  if [ -t 1 ] && [ -z "${NO_COLOR:-}" ] && [ "${TERM:-dumb}" != dumb ]; then
    e=$(printf '\033')
    bold="$e[1m" dim="$e[2m" green="$e[32m" red="$e[31m" brown="$e[33m" off="$e[0m"
  else
    bold='' dim='' green='' red='' brown='' off=''
  fi
}

say() { printf '%s\n' "$*"; }
fail() { printf '%s\n' "${red}$*${off}" >&2; exit 1; }
has() { command -v "$1" >/dev/null 2>&1; }

usage() {
  say 'Installs Rabbit Hole in Claude Code, Codex or both. Without an option it asks.'
  say ''
  say '  --claude   only Claude Code'
  say '  --codex    only Codex'
  say '  --both     both'
  say '  --help     this text'
}

# Under "curl | sh" the script itself is standard input, so questions go to the terminal.
ask() {
  printf '%s' "$1" >/dev/tty
  answer=''
  IFS= read -r answer </dev/tty || { printf '\n' >/dev/tty; fail 'No answer, so nothing was installed.'; }
}

# Sets $target to claude, codex or both.
choose() {
  if ! (: </dev/tty >/dev/tty) 2>/dev/null; then
    fail 'There is no terminal to ask in. Add --claude, --codex or --both, for example: sh -s -- --both'
  fi
  if has claude && has codex; then
    say 'You have Claude Code and Codex. Where do you want Rabbit Hole?'
    say ''
    say "  ${bold}1${off}  Claude Code"
    say "  ${bold}2${off}  Codex"
    say "  ${bold}3${off}  Both"
    say ''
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
    ask "You have $name. Install Rabbit Hole there? [Y/n]: "
    case $answer in
      [Yy] | [Yy][Ee][Ss] | '') return ;;
      [Nn] | [Nn][Oo]) say 'Nothing was installed.'; exit 0 ;;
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

# install_in <label> <function that installs> <function that tells the version>
install_in() {
  printf '  %s ... ' "$1"
  if "$2" </dev/null >"$log" 2>&1; then
    version=$("$3")
    say "${green}done${off}${version:+, version $version}"
  else
    say "${red}failed${off}"
    sed 's/^/    /' "$log" >&2
    failed=1
  fi
}

old_copy() {
  for old in "${CLAUDE_CONFIG_DIR:-$HOME/.claude}/skills/rabbit-hole" "$HOME/.agents/skills/rabbit-hole"; do
    [ -e "$old/SKILL.md" ] || continue
    say "${brown}The old skill is still in $old.${off}"
    say "It is called Explore now, and the old one can start in its place. How to move: $HELP#coming-from-the-old-rabbit-hole"
    say ''
  done
}

# A shade of the 256-colour palette, or nothing where there are no colours.
shade() { [ -z "$off" ] || printf '\033[38;5;%sm' "$1"; }

# The burrow winds down and fades into the dark.
rabbit() {
  ear=$(shade 211) grass=$(shade 71)
  say ''
  say "               ${bold}(${off}${ear}\\${off} ${bold}(${off}${ear}\\${off}"
  say "               ${bold}( . .)${off}"
  say "  ${grass},.;,.,.,;.,,${off} ${bold}o(\")(\")${off} ${grass},.;,.,.,;.,,${off}"
  say "                $(shade 180)\\     \\${off}"
  say "                 $(shade 180))     )${off}"
  say "                $(shade 179)/     /${off}"
  say "               $(shade 173)(     (${off}"
  say "                $(shade 137)\\     \\${off}"
  say "                 $(shade 131))     )${off}"
  say "                $(shade 95)/     /${off}"
  say "               $(shade 240)'     '${off}"
  say ''
}

main() {
  colours
  # Started through a git alias inside somebody's repository, git says where that repository is.
  # The agents call git too, and must not take it for the folder of the plugin.
  unset GIT_DIR GIT_WORK_TREE GIT_INDEX_FILE GIT_PREFIX GIT_CONFIG_PARAMETERS
  target=''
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

  say ''
  say "${bold}Rabbit Hole${off} ${dim}Explore possibilities. Master anything.${off}"
  say ''

  if ! has claude && ! has codex; then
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

  log=$(mktemp "${TMPDIR:-/tmp}/rabbit-hole.XXXXXX") || fail 'Could not write a temporary file.'
  trap 'rm -f "$log"' EXIT
  trap 'exit 130' INT TERM
  failed=0

  say 'Digging. This can take a minute.'
  case $target in claude | both) install_in 'Claude Code' for_claude version_in_claude ;; esac
  case $target in codex | both) install_in 'Codex' for_codex version_in_codex ;; esac

  if [ "$failed" = 1 ]; then
    say ''
    fail "Not everything was installed. To do it by hand: $HELP#install"
  fi

  rabbit
  say 'Open a new session in an empty folder and say what is on your mind:'
  say ''
  case $target in claude | both) say "  Claude Code  ${bold}/rabbit-hole:explore${off}  or  ${bold}/rabbit-hole:master${off}" ;; esac
  case $target in codex | both) say "  Codex        ${bold}\$rabbit-hole:explore${off}  or  ${bold}\$rabbit-hole:master${off}" ;; esac
  say ''
  old_copy
}

main "$@"
