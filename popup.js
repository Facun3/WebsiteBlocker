document.addEventListener('DOMContentLoaded', function() {
  const siteInput = document.getElementById('site');
  const blockButton = document.getElementById('block');
  const blockedSitesList = document.getElementById('blockedSites');
  const blockedCount = document.getElementById('blockedCount');
  const showListToggle = document.getElementById('showListToggle');

  // Cargar sitios bloqueados
  updateBlockedSitesList();

  blockButton.addEventListener('click', function() {
    const site = siteInput.value.trim();
    if (site) {
      chrome.storage.sync.get(['blockedSites'], function(result) {
        const blockedSites = result.blockedSites || [];
        if (!blockedSites.includes(site)) {
          blockedSites.push(site);
          chrome.storage.sync.set({ blockedSites: blockedSites }, function() {
            updateBlockedSitesList();
            siteInput.value = '';
          });
        }
      });
    }
  });

  showListToggle.addEventListener('change', updateBlockedSitesList);

  function updateBlockedSitesList() {
    chrome.storage.sync.get(['blockedSites'], function(result) {
      const blockedSites = result.blockedSites || [];
      blockedCount.textContent = `Páginas bloqueadas: ${blockedSites.length}`;
      if (showListToggle.checked) {
        blockedSitesList.innerHTML = '';
        blockedSites.forEach(function(site) {
          const li = document.createElement('li');
          li.textContent = site;
          const deleteButton = document.createElement('button');
          deleteButton.textContent = 'Eliminar';
          deleteButton.onclick = function() {
            removeSite(site);
          };
          li.appendChild(deleteButton);
          blockedSitesList.appendChild(li);
        });
      } else {
        blockedSitesList.innerHTML = '';
      }
    });
  }

  function removeSite(site) {
    chrome.storage.sync.get(['blockedSites'], function(result) {
      const blockedSites = result.blockedSites || [];
      const index = blockedSites.indexOf(site);
      if (index > -1) {
        blockedSites.splice(index, 1);
        chrome.storage.sync.set({ blockedSites: blockedSites }, function() {
          updateBlockedSitesList();
        });
      }
    });
  }
});
