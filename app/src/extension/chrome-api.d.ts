interface ChromeSidePanel {
  setPanelBehavior(options: { openPanelOnActionClick: boolean }): Promise<void>
}

interface ChromeApi {
  sidePanel: ChromeSidePanel
}

declare const chrome: ChromeApi
