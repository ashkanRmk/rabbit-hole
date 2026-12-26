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

  function Say($text = '') { Write-Host $text }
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

  function Select-Agents {
    if ([Console]::IsInputRedirected) { Stop-With 'There is no terminal to ask in. Add --claude, --codex or --both.' }
    if ($found.Count -eq 2) {
      Say 'You have Claude Code and Codex. Where do you want Rabbit Hole?'
      Say
      Say '  1  Claude Code'
      Say '  2  Codex'
      Say '  3  Both'
      Say
      while ($true) {
        switch ((Read-Host 'Choose 1, 2 or 3 [3]').Trim()) {
          '1' { return 'claude' }
          '2' { return 'codex' }
          { $_ -in '3', '' } { return 'claude', 'codex' }
        }
      }
    }
    while ($true) {
      $answer = (Read-Host "You have $($labels[$found[0]]). Install Rabbit Hole there? [Y/n]").Trim()
      if ($answer -in 'y', 'yes', '') { return $found }
      if ($answer -in 'n', 'no') { return }
    }
  }

  function Show-Rabbit {
    Say
    Say '               (\ (\'
    Say '               ( . .)'
    Say '  ,.;,.,.,;.,, o(")(") ,.;,.,.,;.,,'
    Say '                \     \'
    Say '                 )     )'
    Say '                /     /'
    Say '               (     ('
    Say '                \     \'
    Say '                 )     )'
    Say '                /     /'
    Say "               '     '"
    Say
  }

  function Show-OldCopy {
    $settings = if ($env:CLAUDE_CONFIG_DIR) { $env:CLAUDE_CONFIG_DIR } else { "$HOME/.claude" }
    foreach ($old in "$settings/skills/rabbit-hole", "$HOME/.agents/skills/rabbit-hole") {
      if (-not (Test-Path -LiteralPath "$old/SKILL.md")) { continue }
      Write-Host "The old skill is still in $old." -ForegroundColor Yellow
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

    Say
    Write-Host 'Rabbit Hole' -ForegroundColor Green -NoNewline
    Say ' Explore possibilities. Master anything.'
    Say

    foreach ($name in 'claude', 'codex') { $programs[$name] = Find-Program $name }
    $found = @('claude', 'codex' | Where-Object { $programs[$_] })
    if (-not $found) {
      Say 'Rabbit Hole lives in Claude Code or Codex, and neither was found. Install one, then run this again:'
      Say
      Say '  Claude Code  https://code.claude.com/docs/en/setup'
      Say '  Codex        https://developers.openai.com/codex/cli'
      Stop-With ''
    }
    if (-not (Find-Program git)) { Stop-With 'Git is needed to fetch the skills. Install it from https://git-scm.com, then run this again.' }

    if (-not $target) {
      $target = @(Select-Agents)
      if (-not $target) { Say 'Nothing was installed.'; return }
    }
    foreach ($name in $target) { if ($name -notin $found) { Stop-With "$($labels[$name]) was not found, so nothing was installed." } }

    Say 'Digging. This can take a minute.'
    $failed = $false
    foreach ($name in $target) {
      Write-Host "  $($labels[$name]) ... " -NoNewline
      $run.Log = @()
      if (Install-In $name) {
        $version = Get-InstalledVersion $name
        Write-Host 'done' -ForegroundColor Green -NoNewline
        Say $(if ($version) { ", version $version" })
      } else {
        $failed = $true
        Write-Host 'failed' -ForegroundColor Red
        foreach ($line in $run.Log) { Say "    $line" }
      }
    }
    if ($failed) { Say; Stop-With "Not everything was installed. To do it by hand: $help#install" }

    Show-Rabbit
    Say 'Open a new session in an empty folder and say what is on your mind:'
    Say
    if ('claude' -in $target) { Say '  Claude Code  /rabbit-hole:explore  or  /rabbit-hole:master' }
    if ('codex' -in $target) { Say '  Codex        $rabbit-hole:explore  or  $rabbit-hole:master' }
    Say
    Show-OldCopy
  } catch [OperationCanceledException] {
    $stopped = $true
    if ($_.Exception.Message) { Write-Host $_.Exception.Message -ForegroundColor Red }
  } finally {
    $env:PATH, $env:GIT_TERMINAL_PROMPT = $before
    # Only for a script that asks how it went. The window stays open.
    $global:LASTEXITCODE = [int]$stopped
  }
} @args
