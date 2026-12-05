/* Preview stand-in for the Jest HTML5 SDK. Purchases succeed immediately and cost nothing. */
(function () {
  var STORAGE = "embertrail-preview-jest";
  var store = {};
  try {
    store = JSON.parse(localStorage.getItem(STORAGE) || "{}") || {};
  } catch (err) {
    store = {};
  }
  function persist() {
    try {
      localStorage.setItem(STORAGE, JSON.stringify(store));
    } catch (err) {
      /* The game still keeps its own localStorage save. */
    }
  }
  var player = {
    playerId: "preview-guest",
    registered: false,
    username: null,
    avatarUrl: null,
  };
  var products = [
    { sku: "embertrail_continue", name: "Continue your run", description: "Stand back up at half strength and retry the current room.", price: 0.99, currency: "USD" },
    { sku: "embertrail_legend_ashwick", name: "Ashwick, Ember Warden", description: "A permanent seat for the phoenix-knight of the east road.", price: 1.99, currency: "USD" },
    { sku: "embertrail_legend_rook", name: "Rook, Cinder Marshal", description: "A permanent seat for the marshal who broke the cinder packs.", price: 1.99, currency: "USD" },
    { sku: "embertrail_legend_vellum", name: "Vellum, Archive Lich", description: "A permanent seat for the lich who kept the archive's script.", price: 2.49, currency: "USD" },
    { sku: "embertrail_legend_brine", name: "Brine, Lantern Witch", description: "A permanent seat for the witch who came up with the drowned light.", price: 2.99, currency: "USD" },
  ];
  window.JestSDK = {
    init: function () {
      return Promise.resolve();
    },
    getPlayer: function () {
      return player;
    },
    getPlayerSigned: function () {
      return Promise.resolve({ player: player, playerSigned: "preview" });
    },
    login: function () {},
    markGameLoaded: function () {},
    setLoadingProgress: function () {},
    data: {
      getAll: function () {
        return Object.assign({}, store);
      },
      get: function (key) {
        return store[key];
      },
      set: function (key, value) {
        if (key && typeof key === "object") {
          Object.assign(store, key);
        } else {
          store[key] = value;
        }
        persist();
      },
      delete: function (key) {
        delete store[key];
        persist();
      },
      flush: function () {
        persist();
        return Promise.resolve();
      },
    },
    notifications: {
      scheduleNotification: function () {
        return Promise.resolve({ ok: true });
      },
    },
    payments: {
      getProducts: function () {
        return Promise.resolve(products.slice());
      },
      beginPurchase: function (input) {
        var token = "preview-" + Math.random().toString(36).slice(2);
        return Promise.resolve({
          result: "success",
          purchase: {
            purchaseToken: token,
            productSku: input.productSku,
            createdAt: Date.now(),
            completedAt: null,
            estimatedRevenue: 0,
            price: 0,
            currency: "USD",
            sandbox: true,
          },
          purchaseSigned: "preview",
        });
      },
      completePurchase: function () {
        return Promise.resolve({ result: "success" });
      },
      getIncompletePurchases: function () {
        return Promise.resolve({ hasMore: false, purchases: [], purchasesSigned: "" });
      },
    },
  };
})();
