# Installs Rabbit Hole, the skills Explore and Master, in Claude Code, Codex or both, on Windows.
#
#   powershell -c "irm https://skills.rahmani.dev/install.ps1 | iex"
#   powershell -c "& ([scriptblock]::Create((irm https://skills.rahmani.dev/install.ps1))) --both"
#
# It only runs the plugin commands of the agents you have. Running it again updates.
# It does what install.sh does. Everything is in one block, so half a download does nothing.
# Plain ASCII, and nothing newer than Windows PowerShell 5.1, which every Windows has.

& {
  $source = if ($env:RABBIT_HOLE_SOURCE) { $env:RABBIT_HOLE_SOURCE } else { 'https://github.com/ashkanRmk/rabbit-hole.git' }
  $plugin = 'rabbit-hole@rabbit-hole'
  $help = 'https://github.com/ashkanRmk/rabbit-hole/blob/main/docs/usage.md'
  $labels = @{ claude = 'Claude Code'; codex = 'Codex' }
  $windows = $env:OS -eq 'Windows_NT'

  # What the terminal can do. "Wide" has room for the tunnel, and "Live" can also be drawn on again.
  # "Row" is how deep the tunnel is.
  $size = $Host.UI.RawUI.WindowSize
  $screen = @{ Row = 0; Wide = $true; Live = $false; Colour = $false; Height = $size.Height; Digger = $null }
  if (-not [Console]::IsOutputRedirected) {
    $screen.Wide = $size.Width -ge 80
    $screen.Colour = $Host.UI.SupportsVirtualTerminal -and -not $env:NO_COLOR
    # Where a company has locked PowerShell down, a script cannot start a thread, and then it only prints.
    $screen.Live = $screen.Wide -and $Host.UI.SupportsVirtualTerminal -and $ExecutionContext.SessionState.LanguageMode -eq 'FullLanguage'
  }

  # The rabbit digs in a thread of its own, which knows only $screen and what is in this block.
  $drawing = {
    $e = [char]27
    $bold = '1'; $dim = '2'; $red = '31'; $green = '32'; $brown = '33'; $pink = '38;5;211'; $grass = '38;5;71'
    function Paint($style, $text) { if ($screen.Colour) { "${e}[${style}m$text${e}[0m" } else { $text } }
    $ears = (Paint $bold '(') + (Paint $pink '\') + ' ' + (Paint $bold '(') + (Paint $pink '\')

    # The tunnel is the left margin of everything from the grass to the end. This is the next row of it.
    function Beside($text) {
      if (-not $screen.Wide) { return $text }
      $row = $screen.Row++
      $shade = if ($row -lt 12) { (180, 180, 179, 179, 173, 173, 137, 137, 137, 131, 131, 131)[$row] } else { 95 }
      $wall = ('::::\         \::::::', ':::::)         ):::::', '::::/         /::::::', ':::(         (:::::::')[$row % 4]
      (Paint "38;5;$shade" $wall) + $(if ($screen.Live) { "${e}[K" }) + $(if ($text) { "   $text" })
    }

    # Digs until $screen.Done is set, and is gone then.
    function Invoke-Digging($label) {
      $beat = 0
      do {
        $frame = if ($beat) { "${e}[3A" } else { '' }
        if ($beat % 6 -eq 5 -and $beat -lt 18) { $frame += (Beside) + "`r`n" }
        $row = $screen.Row
        $dots = '.' * ([Math]::Floor($beat / 4) % 3 + 1)
        $eyes = if ($beat % 12 -eq 10) { '- -' } else { '. .' }
        $paws = ('o(")(")', '.(")(")', 'o(")(")', 'o(")(".')[$beat % 4]
        $frame += (Beside "  $label $dots") + "`r${e}[7C$ears`r`n"
        $frame += (Beside) + "`r${e}[7C$(Paint $bold "( $eyes)")`r`n"
        $frame += (Beside) + "`r${e}[6C$(Paint $bold $paws)`r`n"
        $screen.Row = $row
        [Console]::Write($frame)
        $beat++
      } until ($screen.Done.WaitOne(250))
      [Console]::Write("`r${e}[3A${e}[J")
    }
  }
  . $drawing

  function Say($text = '') { Write-Host $text }
  function Dig($text) { Say (Beside $text) }
  # Where the digging ends without a rabbit.
  function Show-DeadEnd { if ($screen.Wide) { Say (Paint '38;5;60' "::::'-----------'::::") } }
  # "exit" would close the window of somebody who pasted the line, so a stop is thrown and caught below.
  function Stop-With($text) { throw [OperationCanceledException]::new($text) }

  # npm puts a claude.ps1 beside claude.cmd, and Windows refuses to run the first by default.
  function Find-Program($name) {
    Get-Command $name -CommandType Application -All -ErrorAction SilentlyContinue |
      Where-Object { -not $windows -or $_.Extension -in '.exe', '.cmd', '.bat' } | Select-Object -First 1 -ExpandProperty Source
  }

  # Runs an agent, keeps what it says in $run.Log and tells whether it went well.
  function Invoke-Agent($name) {
    $ErrorActionPreference = 'Continue'
    $program = $programs[$name]
    $said = @($null | & $program @args 2>&1 | ForEach-Object { "$_" })
    $run.Log += $said
    $LASTEXITCODE -eq 0
  }

  # Refreshing comes first: adding fails when the marketplace is there under another form of its address.
  function Install-In($name) {
    $refresh = if ($name -eq 'claude') { 'update' } else { 'upgrade' }
    if (-not (Invoke-Agent $name plugin marketplace $refresh rabbit-hole) -and -not (Invoke-Agent $name plugin marketplace add $source)) { return $false }
    if ($name -eq 'codex') { return Invoke-Agent codex plugin add $plugin }
    (Invoke-Agent claude plugin install $plugin) -and (Invoke-Agent claude plugin update $plugin)
  }

  # The version that is there now, as the agent itself states it, or nothing if it does not.
  function Get-InstalledVersion($name) {
    if ($name -eq 'codex') {
      # Codex names the folder that it installed to, and the folder is called after the version.
      return $run.Log | ForEach-Object { if ($_ -match '[\\/]rabbit-hole[\\/]rabbit-hole[\\/]([^\\/\s]+)') { $Matches[1] } } | Select-Object -Last 1
    }
    # Claude Code may list one entry for each project too. This installs for the user.
    $run.Log = @()
    if (-not (Invoke-Agent claude plugin list)) { return }
    $ours = $false; $version = ''
    foreach ($line in $run.Log) {
      if ($line -match '@') { $ours = $line.Contains($plugin) }
      elseif ($ours -and $line -match '^\s*Version:\s*(\S+)') { $version = $Matches[1] }
      elseif ($ours -and $line -match '^\s*Scope:\s*user') { return $version }
    }
  }

  function Ask($question) {
    Write-Host (Beside $question) -NoNewline
    $answer = "$(Read-Host)"
    # A long answer may have taken a second line, and then the rows no longer count.
    if ($answer.Length -gt 8) { $screen.Height = 0 }
    $answer.Trim()
  }

  function Select-Agents {
    if ([Console]::IsInputRedirected) { Stop-With 'There is no terminal to ask in. Add --claude, --codex or --both.' }
    Dig
    if ($found.Count -eq 2) {
      Dig 'You have Claude Code and Codex. Where do you want it?'
      Dig "  $(Paint $bold 1)  Claude Code"
      Dig "  $(Paint $bold 2)  Codex"
      Dig "  $(Paint $bold 3)  Both"
      while ($true) {
        switch (Ask 'Choose 1, 2 or 3 [3]: ') {
          '1' { return 'claude' }
          '2' { return 'codex' }
          { $_ -in '3', '' } { return 'claude', 'codex' }
        }
      }
    }
    while ($true) {
      $answer = Ask "You have $($labels[$found[0]]). Install it there? [Y/n]: "
      if ($answer -in 'y', 'yes', '') { return $found }
      if ($answer -in 'n', 'no') { return }
    }
  }

  # The rabbit on the grass, before there is a hole.
  function Show-Header {
    Say
    if (-not $screen.Wide) {
      Say (Paint $bold 'Rabbit Hole')
      Say (Paint $dim 'Explore possibilities. Master anything.')
      return
    }
    Say "       $ears            $(Paint $bold 'Rabbit Hole')"
    Say "       $(Paint $bold '( . .)')           $(Paint $dim 'Explore possibilities. Master anything.')"
    Say "$(Paint $grass ',..,;') $(Paint $bold 'o(")(")') $(Paint $grass ',;,,...')"
  }

  # It leaves the grass, so that there is only one of it.
  function Hide-Rabbit {
    if (-not $screen.Live) { return }
    [Console]::Write("${e}[?25l")
    $row = $screen.Row
    if (-not $row) { Start-Sleep 1 }    # Nothing was asked, so it has hardly been seen.
    if ($row + 4 -ge $screen.Height) { return }
    [Console]::Write("${e}[$($row + 3)A" + "${e}[6C       `r`n" * 3 + $(if ($row) { "${e}[${row}B" }))
  }

  function Start-Digging($label) {
    $screen.Done = [Threading.ManualResetEvent]::new($false)
    $screen.Digger = [PowerShell]::Create().AddScript("param(`$screen, `$label)`n$drawing`nInvoke-Digging `$label").AddArgument($screen).AddArgument($label)
    $screen.Work = $screen.Digger.BeginInvoke()
  }

  function Stop-Digging {
    if (-not $screen.Digger) { return }
    [void]$screen.Done.Set()
    [void]$screen.Digger.EndInvoke($screen.Work)
    $screen.Digger.Dispose()
    $screen.Digger = $null
  }

  # One line of the two rooms, each text in the middle of its own.
  function Show-Rooms($style, $explore, $master) {
    $rooms = foreach ($text in $explore, $master) { $free = 35 - $text.Length; ' ' * (($free - $free % 2) / 2) + $text }
    Say ((Paint $deep '::') + (Paint $style $rooms[0].PadRight(35)) + (Paint $deep '::::') + (Paint $style $rooms[1].PadRight(35)) + (Paint $deep '::'))
  }

  # The tunnel ends where it splits: one way to Explore, the other to Master.
  function Show-Fork {
    $signs = @{ claude = '/'; codex = '$' }
    $commands = @(foreach ($name in $target) { $(if ($target.Count -eq 2) { $labels[$name].PadRight(13) }) + $signs[$name] + 'rabbit-hole:' })
    if (-not $screen.Wide) {
      foreach ($room in ('explore', 'I have an idea'), ('master', 'I want to learn something')) {
        Say
        Say "$($room[1]):"
        foreach ($command in $commands) { Say "  $(Paint $bold ($command + $room[0]))" }
      }
      return
    }
    $deep = '38;5;95'
    Say (Paint $deep ':::::            :::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::')
    Say "$(Paint $deep ':::::')    $ears                       $(Paint $deep ':::::::::::::::::::::::::::::::::::::::::')"
    Say "$(Paint $deep ':::::')    $(Paint $bold '( ^ ^)')                             $(Paint $deep '::::::::::::::::::::::::::::::::::')"
    Say "$(Paint $deep ':::::')   $(Paint $bold 'o(")(")')                                   $(Paint $deep '::::::::::::::::::::::::::::')"
    $deep = '38;5;60'
    Say (Paint $deep ':::::::              :::::::::::::::                     :::::::::::::::::::::')
    Say (Paint $deep '::::::::             ::::::::::::::::::::                   ::::::::::::::::::')
    Say (Paint $deep ':::::                             ::::::::::                             :::::')
    $deep = '38;5;240'
    Show-Rooms "$bold;$pink" EXPLORE MASTER
    Show-Rooms $dim 'I have an idea' 'I want to learn something'
    foreach ($command in $commands) { Show-Rooms $bold "${command}explore" "${command}master" }
    $deep = '38;5;239'
    Say (Paint $deep ':::                                 ::::::                                 :::')
    Say (Paint $deep '::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::::')
  }

  function Show-OldCopy {
    $settings = if ($env:CLAUDE_CONFIG_DIR) { $env:CLAUDE_CONFIG_DIR } else { "$HOME/.claude" }
    foreach ($old in "$settings/skills/rabbit-hole", "$HOME/.agents/skills/rabbit-hole") {
      if (-not (Test-Path -LiteralPath "$old/SKILL.md")) { continue }
      Say (Paint $brown "The old skill is still in $old.")
      Say "It is called Explore now, and the old one can start in its place. How to move: $help#coming-from-the-old-rabbit-hole"
      Say
    }
  }

  $before = $env:PATH, $env:GIT_TERMINAL_PROMPT
  $run = @{ Log = @() }
  $programs = @{}
  $stopped = $false
  try {
    $target = @()
    foreach ($option in $args) {
      switch ("$option".TrimStart('-')) {
        'claude' { $target += 'claude' }
        'codex' { $target += 'codex' }
        'both' { $target += 'claude', 'codex' }
        default { Stop-With "Unknown option: $option. There are --claude, --codex and --both. Without one it asks." }
      }
    }
    $target = @('claude', 'codex' | Where-Object { $_ -in $target })

    # Claude Code's own installer puts it here, and a new terminal may not know that yet.
    $env:PATH += [IO.Path]::PathSeparator + (Join-Path (Join-Path $HOME '.local') 'bin')
    $env:GIT_TERMINAL_PROMPT = '0'

    Show-Header

    foreach ($name in 'claude', 'codex') { $programs[$name] = Find-Program $name }
    $found = @('claude', 'codex' | Where-Object { $programs[$_] })
    if (-not $found) {
      Say
      Say 'Rabbit Hole lives in Claude Code or Codex, and neither was found. Install one, then run this again:'
      Say
      Say '  Claude Code  https://code.claude.com/docs/en/setup'
      Say '  Codex        https://developers.openai.com/codex/cli'
      Stop-With ''
    }
    if (-not (Find-Program git)) { Stop-With 'Git is needed to fetch the skills. Install it from https://git-scm.com, then run this again.' }

    if (-not $target) {
      $target = @(Select-Agents)
      if (-not $target) { Dig 'Nothing was installed.'; Show-DeadEnd; return }
    }
    foreach ($name in $target) { if ($name -notin $found) { Stop-With "$($labels[$name]) was not found, so nothing was installed." } }

    Hide-Rabbit
    Dig
    Dig 'Digging. This can take a minute.'
    $failed = @()
    foreach ($name in $target) {
      $label = $labels[$name]
      $run.Log = @()
      if ($screen.Live) { Start-Digging $label } else { Write-Host (Beside "  $label ... ") -NoNewline }
      if (Install-In $name) {
        $version = Get-InstalledVersion $name
        $result = (Paint $green 'done') + $(if ($version) { ", version $version" })
      } else {
        $result = Paint $red 'failed'
        $failed += '', "$label said:" + ($run.Log | ForEach-Object { "  $_" })
      }
      if ($screen.Live) { Stop-Digging; Write-Host (Beside "  $label ... ") -NoNewline }
      Say $result
    }
    if ($failed) {
      Show-DeadEnd
      foreach ($line in $failed) { Say $line }
      Stop-With "Not everything was installed. To do it by hand: $help#install"
    }

    Dig
    Dig 'Open a new session in an empty folder and choose:'
    Show-Fork
    Say
    Show-OldCopy
  } catch [OperationCanceledException] {
    $stopped = $true
    if ($_.Exception.Message) { Say; Say (Paint $red $_.Exception.Message) }
  } finally {
    # Also after Ctrl+C: stop the rabbit and give the cursor back.
    if ($screen.Live) { Stop-Digging; [Console]::Write("${e}[?25h") }
    $env:PATH, $env:GIT_TERMINAL_PROMPT = $before
    # Only for a script that asks how it went. The window stays open.
    $global:LASTEXITCODE = [int]$stopped
  }
} @args
