#ifndef MyAppVersion
  #define MyAppVersion "0.1.1"
#endif
#ifndef OutputBaseFilename
  #define OutputBaseFilename "O2-v0.1.1-win-x64-setup"
#endif
#define MyAppName "O2"
#define MyAppExeName "O2.exe"

[Setup]
AppId={{8E4C1B2A-9D73-4F51-A6E8-3B7C19D4E250}
AppName={#MyAppName}
AppVersion={#MyAppVersion}
AppPublisher=O2
AppPublisherURL=https://github.com/salverpan/Oxygen-FinAgent
DefaultDirName={localappdata}\Programs\{#MyAppName}
DefaultGroupName={#MyAppName}
DisableProgramGroupPage=yes
OutputDir=dist
OutputBaseFilename={#OutputBaseFilename}
SetupIconFile=assets\app.ico
UninstallDisplayIcon={app}\{#MyAppExeName}
Compression=lzma2/normal
SolidCompression=yes
WizardStyle=modern
PrivilegesRequired=lowest
ArchitecturesInstallIn64BitMode=x64compatible
CloseApplications=yes
RestartApplications=no
DisableWelcomePage=no

[Languages]
Name: "en"; MessagesFile: "compiler:Default.isl"

[Tasks]
Name: "desktopicon"; Description: "Create a desktop shortcut"; GroupDescription: "Additional shortcuts:"; Flags: checkedonce

[Files]
Source: "dist\O2\*"; DestDir: "{app}"; Flags: ignoreversion recursesubdirs createallsubdirs
Source: "build\docs_pack\docs\*"; DestDir: "{app}\docs"; Flags: ignoreversion recursesubdirs createallsubdirs skipifsourcedoesntexist

[Icons]
Name: "{group}\{#MyAppName}"; Filename: "{app}\{#MyAppExeName}"
Name: "{group}\Install Quant Lab Add-on"; Filename: "{app}\install_quant.bat"
Name: "{group}\Uninstall {#MyAppName}"; Filename: "{uninstallexe}"
Name: "{autodesktop}\{#MyAppName}"; Filename: "{app}\{#MyAppExeName}"; Tasks: desktopicon

[Run]
Filename: "{app}\{#MyAppExeName}"; Description: "Launch {#MyAppName}"; Flags: nowait postinstall skipifsilent

[UninstallDelete]
Type: filesandordirs; Name: "{app}\data"
Type: filesandordirs; Name: "{app}\build"
Type: filesandordirs; Name: "{app}\config.json"
Type: filesandordirs; Name: "{localappdata}\{#MyAppName}"
