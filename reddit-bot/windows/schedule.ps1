# Registers the Windows task that runs release.mjs every hour, without a visible window. No admin rights needed.
#   powershell -NoProfile -ExecutionPolicy Bypass -File windows\schedule.ps1
# To remove it:
#   Unregister-ScheduledTask -TaskName 'FreeMoneyHeckYeah Reddit bot'
$ErrorActionPreference = 'Stop'

$name = 'FreeMoneyHeckYeah Reddit bot'
$folder = Split-Path -Parent $PSScriptRoot
$node = (Get-Command node.exe).Source

$action = New-ScheduledTaskAction -Execute "$env:SystemRoot\System32\conhost.exe" `
  -Argument "--headless `"$node`" release.mjs" -WorkingDirectory $folder
$trigger = New-ScheduledTaskTrigger -Once -At (Get-Date).AddMinutes(5) -RepetitionInterval (New-TimeSpan -Hours 1)
$settings = New-ScheduledTaskSettingsSet -StartWhenAvailable -RunOnlyIfNetworkAvailable `
  -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries `
  -MultipleInstances IgnoreNew -ExecutionTimeLimit (New-TimeSpan -Minutes 30)

Register-ScheduledTask -TaskName $name -Action $action -Trigger $trigger -Settings $settings -Force `
  -Description 'Every hour, sends the new sites of freemoneyheckyeah.net to the Reddit bot.' | Out-Null

Get-ScheduledTaskInfo -TaskName $name | Select-Object TaskName, NextRunTime
