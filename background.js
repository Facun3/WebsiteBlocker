let blockedSites = [];

chrome.storage.sync.get(['blockedSites'], function(result) {
  blockedSites = result.blockedSites || [];
  updateRules();
});

chrome.storage.onChanged.addListener((changes, namespace) => {
  if (namespace === 'sync' && changes.blockedSites) {
    blockedSites = changes.blockedSites.newValue || [];
    updateRules();
  }
});

async function updateRules() {
  // Primero, removemos todas las reglas existentes
  const rules = await chrome.declarativeNetRequest.getDynamicRules();
  const ruleIds = rules.map(rule => rule.id);
  await chrome.declarativeNetRequest.updateDynamicRules({
    removeRuleIds: ruleIds
  });

  // Creamos las nuevas reglas para cada sitio bloqueado
  const newRules = blockedSites.map((site, index) => ({
    id: index + 1,
    priority: 1,
    action: { type: 'block' },
    condition: {
      urlFilter: `||${site}`,
      resourceTypes: ['main_frame', 'sub_frame']
    }
  }));

  // Agregamos las nuevas reglas
  if (newRules.length > 0) {
    await chrome.declarativeNetRequest.updateDynamicRules({
      addRules: newRules
    });
  }
}
