/*! For license information please see bvbs3a.310.7ad3ed45.chunk.js.LICENSE.txt */
export const id = 310;
export const ids = [310];
export const modules = {
  42031: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      A: () => Fx,
      D: () => px,
      G: () => Tx,
      I: () => hx,
      J: () => kx,
      L: () => Zx,
      O: () => Yx,
      S: () => bx,
      U: () => dx,
      W: () => Gx,
      Y: () => jx,
      Z: () => Sx,
      ab: () => Dx,
      db: () => wx,
      e: () => Px,
      f: () => tx,
      hb: () => ux,
      j: () => Rx,
      m: () => ax,
      q: () => ox,
      r: () => Bx,
      t: () => Ux,
      w: () => Xx,
      y: () => Qx
    });
    const Kx = function(xx) {
        const Ex = [];
        let Hx = 0;
        for (let Kx = 0; Kx < xx.length; Kx++) {
          let rx = xx.charCodeAt(Kx);
          rx < 128 ? Ex[Hx++] = rx : rx < 2048 ? (Ex[Hx++] = rx >> 6 | 192, Ex[Hx++] = 63 & rx | 128) : 55296 === (64512 & rx) && Kx + 1 < xx.length && 56320 === (64512 & xx.charCodeAt(Kx + 1)) ? (rx = 65536 + ((1023 & rx) << 10) + (1023 & xx.charCodeAt(++Kx)), Ex[Hx++] = rx >> 18 | 240, Ex[Hx++] = rx >> 12 & 63 | 128, Ex[Hx++] = rx >> 6 & 63 | 128, Ex[Hx++] = 63 & rx | 128) : (Ex[Hx++] = rx >> 12 | 224, Ex[Hx++] = rx >> 6 & 63 | 128, Ex[Hx++] = 63 & rx | 128)
        }
        return Ex
      },
      rx = {
        byteToCharMap_: null,
        charToByteMap_: null,
        byteToCharMapWebSafe_: null,
        charToByteMapWebSafe_: null,
        ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
        get ENCODED_VALS() {
          return this.ENCODED_VALS_BASE + "+/="
        },
        get ENCODED_VALS_WEBSAFE() {
          return this.ENCODED_VALS_BASE + "-_."
        },
        HAS_NATIVE_SUPPORT: "function" === typeof atob,
        encodeByteArray(xx, Ex) {
          if (!Array.isArray(xx)) throw Error("encodeByteArray takes an array as a parameter");
          this.init_();
          const Hx = Ex ? this.byteToCharMapWebSafe_ : this.byteToCharMap_,
            Kx = [];
          for (let rx = 0; rx < xx.length; rx += 3) {
            const Ex = xx[rx],
              vx = rx + 1 < xx.length,
              Bx = vx ? xx[rx + 1] : 0,
              ox = rx + 2 < xx.length,
              fx = ox ? xx[rx + 2] : 0,
              cx = Ex >> 2,
              Tx = (3 & Ex) << 4 | Bx >> 4;
            let px = (15 & Bx) << 2 | fx >> 6,
              hx = 63 & fx;
            ox || (hx = 64, vx || (px = 64)), Kx.push(Hx[cx], Hx[Tx], Hx[px], Hx[hx])
          }
          return Kx.join("")
        },
        encodeString(xx, Ex) {
          return this.HAS_NATIVE_SUPPORT && !Ex ? btoa(xx) : this.encodeByteArray(Kx(xx), Ex)
        },
        decodeString(xx, Ex) {
          return this.HAS_NATIVE_SUPPORT && !Ex ? atob(xx) : function(xx) {
            const Ex = [];
            let Hx = 0,
              Kx = 0;
            for (; Hx < xx.length;) {
              const rx = xx[Hx++];
              if (rx < 128) Ex[Kx++] = String.fromCharCode(rx);
              else if (rx > 191 && rx < 224) {
                const vx = xx[Hx++];
                Ex[Kx++] = String.fromCharCode((31 & rx) << 6 | 63 & vx)
              } else if (rx > 239 && rx < 365) {
                const vx = ((7 & rx) << 18 | (63 & xx[Hx++]) << 12 | (63 & xx[Hx++]) << 6 | 63 & xx[Hx++]) - 65536;
                Ex[Kx++] = String.fromCharCode(55296 + (vx >> 10)), Ex[Kx++] = String.fromCharCode(56320 + (1023 & vx))
              } else {
                const vx = xx[Hx++],
                  Bx = xx[Hx++];
                Ex[Kx++] = String.fromCharCode((15 & rx) << 12 | (63 & vx) << 6 | 63 & Bx)
              }
            }
            return Ex.join("")
          }(this.decodeStringToByteArray(xx, Ex))
        },
        decodeStringToByteArray(xx, Ex) {
          this.init_();
          const Hx = Ex ? this.charToByteMapWebSafe_ : this.charToByteMap_,
            Kx = [];
          for (let rx = 0; rx < xx.length;) {
            const Ex = Hx[xx.charAt(rx++)],
              Bx = rx < xx.length ? Hx[xx.charAt(rx)] : 0;
            ++rx;
            const ox = rx < xx.length ? Hx[xx.charAt(rx)] : 64;
            ++rx;
            const fx = rx < xx.length ? Hx[xx.charAt(rx)] : 64;
            if (++rx, null == Ex || null == Bx || null == ox || null == fx) throw new vx;
            const cx = Ex << 2 | Bx >> 4;
            if (Kx.push(cx), 64 !== ox) {
              const xx = Bx << 4 & 240 | ox >> 2;
              if (Kx.push(xx), 64 !== fx) {
                const xx = ox << 6 & 192 | fx;
                Kx.push(xx)
              }
            }
          }
          return Kx
        },
        init_() {
          if (!this.byteToCharMap_) {
            this.byteToCharMap_ = {}, this.charToByteMap_ = {}, this.byteToCharMapWebSafe_ = {}, this.charToByteMapWebSafe_ = {};
            for (let xx = 0; xx < this.ENCODED_VALS.length; xx++) this.byteToCharMap_[xx] = this.ENCODED_VALS.charAt(xx), this.charToByteMap_[this.byteToCharMap_[xx]] = xx, this.byteToCharMapWebSafe_[xx] = this.ENCODED_VALS_WEBSAFE.charAt(xx), this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[xx]] = xx, xx >= this.ENCODED_VALS_BASE.length && (this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(xx)] = xx, this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(xx)] = xx)
          }
        }
      };
    class vx extends Error {
      constructor() {
        super(...arguments), this.name = "DecodeBase64StringError"
      }
    }
    const Bx = function(xx) {
        return function(xx) {
          const Ex = Kx(xx);
          return rx.encodeByteArray(Ex, !0)
        }(xx).replace(/\./g, "")
      },
      ox = function(xx) {
        try {
          return rx.decodeString(xx, !0)
        } catch (Ex) {
          console.error("base64Decode failed: ", Ex)
        }
        return null
      };
    const fx = () => function() {
        if ("undefined" !== typeof self) return self;
        if ("undefined" !== typeof window) return window;
        if ("undefined" !== typeof Hx.g) return Hx.g;
        throw new Error("Unable to locate global object.")
      }().__FIREBASE_DEFAULTS__,
      cx = () => {
        try {
          return fx() || (() => {
            if ("undefined" === typeof process) return
          })() || (() => {
            if ("undefined" === typeof document) return;
            let xx;
            try {
              xx = document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)
            } catch (Hx) {
              return
            }
            const Ex = xx && ox(xx[1]);
            return Ex && JSON.parse(Ex)
          })()
        } catch (xx) {
          return void console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${xx}`)
        }
      },
      Tx = xx => {
        var Ex, Hx;
        return null === (Hx = null === (Ex = cx()) || void 0 === Ex ? void 0 : Ex.emulatorHosts) || void 0 === Hx ? void 0 : Hx[xx]
      },
      px = () => {
        var xx;
        return null === (xx = cx()) || void 0 === xx ? void 0 : xx.config
      },
      hx = xx => {
        var Ex;
        return null === (Ex = cx()) || void 0 === Ex ? void 0 : Ex[`_${xx}`]
      };
    class Px {
      constructor() {
        this.reject = () => {}, this.resolve = () => {}, this.promise = new Promise(((xx, Ex) => {
          this.resolve = xx, this.reject = Ex
        }))
      }
      wrapCallback(xx) {
        return (Ex, Hx) => {
          Ex ? this.reject(Ex) : this.resolve(Hx), "function" === typeof xx && (this.promise.catch((() => {})), 1 === xx.length ? xx(Ex) : xx(Ex, Hx))
        }
      }
    }

    function Zx() {
      return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
    }

    function jx() {
      return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Zx())
    }

    function Yx() {
      const xx = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
      return "object" === typeof xx && void 0 !== xx.id
    }

    function Sx() {
      return "object" === typeof navigator && "ReactNative" === navigator.product
    }

    function dx() {
      const xx = Zx();
      return xx.indexOf("MSIE ") >= 0 || xx.indexOf("Trident/") >= 0
    }

    function Gx() {
      try {
        return "object" === typeof indexedDB
      } catch (xx) {
        return !1
      }
    }

    function ux() {
      return new Promise(((xx, Ex) => {
        try {
          let Hx = !0;
          const Kx = "validate-browser-context-for-indexeddb-analytics-module",
            rx = self.indexedDB.open(Kx);
          rx.onsuccess = () => {
            rx.result.close(), Hx || self.indexedDB.deleteDatabase(Kx), xx(!0)
          }, rx.onupgradeneeded = () => {
            Hx = !1
          }, rx.onerror = () => {
            var xx;
            Ex((null === (xx = rx.error) || void 0 === xx ? void 0 : xx.message) || "")
          }
        } catch (Hx) {
          Ex(Hx)
        }
      }))
    }

    function ax() {
      return !("undefined" === typeof navigator || !navigator.cookieEnabled)
    }
    class Rx extends Error {
      constructor(xx, Ex, Hx) {
        super(Ex), this.code = xx, this.customData = Hx, this.name = "FirebaseError", Object.setPrototypeOf(this, Rx.prototype), Error.captureStackTrace && Error.captureStackTrace(this, tx.prototype.create)
      }
    }
    class tx {
      constructor(xx, Ex, Hx) {
        this.service = xx, this.serviceName = Ex, this.errors = Hx
      }
      create(xx) {
        const Ex = (arguments.length <= 1 ? void 0 : arguments[1]) || {},
          Hx = `${this.service}/${xx}`,
          Kx = this.errors[xx],
          rx = Kx ? function(xx, Ex) {
            return xx.replace(Ax, ((xx, Hx) => {
              const Kx = Ex[Hx];
              return null != Kx ? String(Kx) : `<${Hx}?>`
            }))
          }(Kx, Ex) : "Error",
          vx = `${this.serviceName}: ${rx} (${Hx}).`;
        return new Rx(Hx, vx, Ex)
      }
    }
    const Ax = /\{\$([^}]+)}/g;

    function bx(xx) {
      for (const Ex in xx)
        if (Object.prototype.hasOwnProperty.call(xx, Ex)) return !1;
      return !0
    }

    function Qx(xx, Ex) {
      if (xx === Ex) return !0;
      const Hx = Object.keys(xx),
        Kx = Object.keys(Ex);
      for (const rx of Hx) {
        if (!Kx.includes(rx)) return !1;
        const Hx = xx[rx],
          vx = Ex[rx];
        if (nx(Hx) && nx(vx)) {
          if (!Qx(Hx, vx)) return !1
        } else if (Hx !== vx) return !1
      }
      for (const rx of Kx)
        if (!Hx.includes(rx)) return !1;
      return !0
    }

    function nx(xx) {
      return null !== xx && "object" === typeof xx
    }

    function wx(xx) {
      const Ex = [];
      for (const [Hx, Kx] of Object.entries(xx)) Array.isArray(Kx) ? Kx.forEach((xx => {
        Ex.push(encodeURIComponent(Hx) + "=" + encodeURIComponent(xx))
      })) : Ex.push(encodeURIComponent(Hx) + "=" + encodeURIComponent(Kx));
      return Ex.length ? "&" + Ex.join("&") : ""
    }

    function Dx(xx) {
      const Ex = {};
      return xx.replace(/^\?/, "").split("&").forEach((xx => {
        if (xx) {
          const [Hx, Kx] = xx.split("=");
          Ex[decodeURIComponent(Hx)] = decodeURIComponent(Kx)
        }
      })), Ex
    }

    function Fx(xx) {
      const Ex = xx.indexOf("?");
      if (!Ex) return "";
      const Hx = xx.indexOf("#", Ex);
      return xx.substring(Ex, Hx > 0 ? Hx : void 0)
    }

    function Xx(xx, Ex) {
      const Hx = new qx(xx, Ex);
      return Hx.subscribe.bind(Hx)
    }
    class qx {
      constructor(xx, Ex) {
        this.observers = [], this.unsubscribes = [], this.observerCount = 0, this.task = Promise.resolve(), this.finalized = !1, this.onNoObservers = Ex, this.task.then((() => {
          xx(this)
        })).catch((xx => {
          this.error(xx)
        }))
      }
      next(xx) {
        this.forEachObserver((Ex => {
          Ex.next(xx)
        }))
      }
      error(xx) {
        this.forEachObserver((Ex => {
          Ex.error(xx)
        })), this.close(xx)
      }
      complete() {
        this.forEachObserver((xx => {
          xx.complete()
        })), this.close()
      }
      subscribe(xx, Ex, Hx) {
        let Kx;
        if (void 0 === xx && void 0 === Ex && void 0 === Hx) throw new Error("Missing Observer.");
        Kx = function(xx, Ex) {
          if ("object" !== typeof xx || null === xx) return !1;
          for (const Hx of Ex)
            if (Hx in xx && "function" === typeof xx[Hx]) return !0;
          return !1
        }(xx, ["next", "error", "complete"]) ? xx : {
          next: xx,
          error: Ex,
          complete: Hx
        }, void 0 === Kx.next && (Kx.next = gx), void 0 === Kx.error && (Kx.error = gx), void 0 === Kx.complete && (Kx.complete = gx);
        const rx = this.unsubscribeOne.bind(this, this.observers.length);
        return this.finalized && this.task.then((() => {
          try {
            this.finalError ? Kx.error(this.finalError) : Kx.complete()
          } catch (xx) {}
        })), this.observers.push(Kx), rx
      }
      unsubscribeOne(xx) {
        void 0 !== this.observers && void 0 !== this.observers[xx] && (delete this.observers[xx], this.observerCount -= 1, 0 === this.observerCount && void 0 !== this.onNoObservers && this.onNoObservers(this))
      }
      forEachObserver(xx) {
        if (!this.finalized)
          for (let Ex = 0; Ex < this.observers.length; Ex++) this.sendOne(Ex, xx)
      }
      sendOne(xx, Ex) {
        this.task.then((() => {
          if (void 0 !== this.observers && void 0 !== this.observers[xx]) try {
            Ex(this.observers[xx])
          } catch (Hx) {
            "undefined" !== typeof console && console.error && console.error(Hx)
          }
        }))
      }
      close(xx) {
        this.finalized || (this.finalized = !0, void 0 !== xx && (this.finalError = xx), this.task.then((() => {
          this.observers = void 0, this.onNoObservers = void 0
        })))
      }
    }

    function gx() {}
    const Vx = 1e3,
      Ix = 2,
      lx = 144e5,
      yx = .5;

    function Ux(xx) {
      let Ex = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ix;
      const Hx = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vx) * Math.pow(Ex, xx),
        Kx = Math.round(yx * Hx * (Math.random() - .5) * 2);
      return Math.min(lx, Hx + Kx)
    }

    function kx(xx) {
      return xx && xx._delegate ? xx._delegate : xx
    }
  },
  42022: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => vx.j,
      g: () => pE,
      j: () => Cx,
      l: () => HE,
      m: () => KE,
      q: () => xE,
      u: () => oE,
      x: () => EE,
      A: () => vE,
      D: () => rE,
      F: () => BE,
      G: () => jE,
      M: () => PE,
      K: () => ZE,
      O: () => hE,
      Q: () => SE,
      T: () => YE,
      V: () => dE
    });
    var Kx = Hx(42027),
      rx = Hx(42040),
      vx = Hx(42031);
    let Bx, ox;
    const fx = new WeakMap,
      cx = new WeakMap,
      Tx = new WeakMap,
      px = new WeakMap,
      hx = new WeakMap;
    let Px = {
      get(xx, Ex, Hx) {
        if (xx instanceof IDBTransaction) {
          if ("done" === Ex) return cx.get(xx);
          if ("objectStoreNames" === Ex) return xx.objectStoreNames || Tx.get(xx);
          if ("store" === Ex) return Hx.objectStoreNames[1] ? void 0 : Hx.objectStore(Hx.objectStoreNames[0])
        }
        return Yx(xx[Ex])
      },
      set: (xx, Ex, Hx) => (xx[Ex] = Hx, !0),
      has: (xx, Ex) => xx instanceof IDBTransaction && ("done" === Ex || "store" === Ex) || Ex in xx
    };

    function Zx(xx) {
      return xx !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (ox || (ox = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(xx) ? function() {
        for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
        return xx.apply(Sx(this), Hx), Yx(fx.get(this))
      } : function() {
        for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
        return Yx(xx.apply(Sx(this), Hx))
      } : function(Ex) {
        for (var Hx = arguments.length, Kx = new Array(Hx > 1 ? Hx - 1 : 0), rx = 1; rx < Hx; rx++) Kx[rx - 1] = arguments[rx];
        const vx = xx.call(Sx(this), Ex, ...Kx);
        return Tx.set(vx, Ex.sort ? Ex.sort() : [Ex]), Yx(vx)
      }
    }

    function jx(xx) {
      return "function" === typeof xx ? Zx(xx) : (xx instanceof IDBTransaction && function(xx) {
        if (cx.has(xx)) return;
        const Ex = new Promise(((Ex, Hx) => {
          const Kx = () => {
              xx.removeEventListener("complete", rx), xx.removeEventListener("error", vx), xx.removeEventListener("abort", vx)
            },
            rx = () => {
              Ex(), Kx()
            },
            vx = () => {
              Hx(xx.error || new DOMException("AbortError", "AbortError")), Kx()
            };
          xx.addEventListener("complete", rx), xx.addEventListener("error", vx), xx.addEventListener("abort", vx)
        }));
        cx.set(xx, Ex)
      }(xx), Ex = xx, (Bx || (Bx = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((xx => Ex instanceof xx)) ? new Proxy(xx, Px) : xx);
      var Ex
    }

    function Yx(xx) {
      if (xx instanceof IDBRequest) return function(xx) {
        const Ex = new Promise(((Ex, Hx) => {
          const Kx = () => {
              xx.removeEventListener("success", rx), xx.removeEventListener("error", vx)
            },
            rx = () => {
              Ex(Yx(xx.result)), Kx()
            },
            vx = () => {
              Hx(xx.error), Kx()
            };
          xx.addEventListener("success", rx), xx.addEventListener("error", vx)
        }));
        return Ex.then((Ex => {
          Ex instanceof IDBCursor && fx.set(Ex, xx)
        })).catch((() => {})), hx.set(Ex, xx), Ex
      }(xx);
      if (px.has(xx)) return px.get(xx);
      const Ex = jx(xx);
      return Ex !== xx && (px.set(xx, Ex), hx.set(Ex, xx)), Ex
    }
    const Sx = xx => hx.get(xx);
    const dx = ["get", "getKey", "getAll", "getAllKeys", "count"],
      Gx = ["put", "add", "delete", "clear"],
      ux = new Map;

    function ax(xx, Ex) {
      if (!(xx instanceof IDBDatabase) || Ex in xx || "string" !== typeof Ex) return;
      if (ux.get(Ex)) return ux.get(Ex);
      const Hx = Ex.replace(/FromIndex$/, ""),
        Kx = Ex !== Hx,
        rx = Gx.includes(Hx);
      if (!(Hx in (Kx ? IDBIndex : IDBObjectStore).prototype) || !rx && !dx.includes(Hx)) return;
      const vx = async function(xx) {
        const Ex = this.transaction(xx, rx ? "readwrite" : "readonly");
        let vx = Ex.store;
        for (var Bx = arguments.length, ox = new Array(Bx > 1 ? Bx - 1 : 0), fx = 1; fx < Bx; fx++) ox[fx - 1] = arguments[fx];
        return Kx && (vx = vx.index(ox.shift())), (await Promise.all([vx[Hx](...ox), rx && Ex.done]))[0]
      };
      return ux.set(Ex, vx), vx
    }
    Px = (xx => ({
      ...xx,
      get: (Ex, Hx, Kx) => ax(Ex, Hx) || xx.get(Ex, Hx, Kx),
      has: (Ex, Hx) => !!ax(Ex, Hx) || xx.has(Ex, Hx)
    }))(Px);
    class Rx {
      constructor(xx) {
        this.container = xx
      }
      getPlatformInfoString() {
        return this.container.getProviders().map((xx => {
          if (function(xx) {
              const Ex = xx.getComponent();
              return "VERSION" === (null === Ex || void 0 === Ex ? void 0 : Ex.type)
            }(xx)) {
            const Ex = xx.getImmediate();
            return `${Ex.library}/${Ex.version}`
          }
          return null
        })).filter((xx => xx)).join(" ")
      }
    }
    const tx = "@firebase/app",
      Ax = "0.9.13",
      bx = new rx.g("@firebase/app"),
      Qx = "@firebase/app-compat",
      nx = "@firebase/analytics-compat",
      wx = "@firebase/analytics",
      Dx = "@firebase/app-check-compat",
      Fx = "@firebase/app-check",
      Xx = "@firebase/auth",
      qx = "@firebase/auth-compat",
      gx = "@firebase/database",
      Vx = "@firebase/database-compat",
      Ix = "@firebase/functions",
      lx = "@firebase/functions-compat",
      yx = "@firebase/installations",
      Ux = "@firebase/installations-compat",
      kx = "@firebase/messaging",
      Mx = "@firebase/messaging-compat",
      Jx = "@firebase/performance",
      ex = "@firebase/performance-compat",
      mx = "@firebase/remote-config",
      Lx = "@firebase/remote-config-compat",
      Ox = "@firebase/storage",
      Wx = "@firebase/storage-compat",
      ix = "@firebase/firestore",
      zx = "@firebase/firestore-compat",
      Nx = "firebase",
      Cx = "[DEFAULT]",
      sx = {
        [tx]: "fire-core",
        [Qx]: "fire-core-compat",
        [wx]: "fire-analytics",
        [nx]: "fire-analytics-compat",
        [Fx]: "fire-app-check",
        [Dx]: "fire-app-check-compat",
        [Xx]: "fire-auth",
        [qx]: "fire-auth-compat",
        [gx]: "fire-rtdb",
        [Vx]: "fire-rtdb-compat",
        [Ix]: "fire-fn",
        [lx]: "fire-fn-compat",
        [yx]: "fire-iid",
        [Ux]: "fire-iid-compat",
        [kx]: "fire-fcm",
        [Mx]: "fire-fcm-compat",
        [Jx]: "fire-perf",
        [ex]: "fire-perf-compat",
        [mx]: "fire-rc",
        [Lx]: "fire-rc-compat",
        [Ox]: "fire-gcs",
        [Wx]: "fire-gcs-compat",
        [ix]: "fire-fst",
        [zx]: "fire-fst-compat",
        "fire-js": "fire-js",
        [Nx]: "fire-js-all"
      },
      xE = new Map,
      EE = new Map;

    function HE(xx, Ex) {
      try {
        xx.container.T_(Ex)
      } catch (Hx) {
        bx.debug(`Component ${Ex.name} failed to register with FirebaseApp ${xx.name}`, Hx)
      }
    }

    function KE(xx, Ex) {
      xx.container.addOrOverwriteComponent(Ex)
    }

    function rE(xx) {
      const Ex = xx.name;
      if (EE.has(Ex)) return bx.debug(`There were multiple attempts to register component ${Ex}.`), !1;
      EE.set(Ex, xx);
      for (const Hx of xE.values()) HE(Hx, xx);
      return !0
    }

    function vE(xx, Ex) {
      const Hx = xx.container.getProvider("heartbeat").getImmediate({
        optional: !0
      });
      return Hx && Hx.triggerHeartbeat(), xx.container.getProvider(Ex)
    }

    function BE(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Cx;
      vE(xx, Ex).clearInstance(Hx)
    }

    function oE() {
      EE.clear()
    }
    const fE = {
        "no-app": "No Firebase App '{$appName}' has been created - call initializeApp() first",
        "bad-app-name": "Illegal App name: '{$appName}",
        "duplicate-app": "Firebase App named '{$appName}' already exists with different options or config",
        "app-deleted": "Firebase App named '{$appName}' already deleted",
        "no-options": "Need to provide options, when not being deployed to hosting via source.",
        "invalid-app-argument": "firebase.{$appName}() takes either no argument or a Firebase App instance.",
        "invalid-log-argument": "First argument to `onLog` must be null or a function.",
        "idb-open": "Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",
        "idb-get": "Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.",
        "idb-set": "Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.",
        "idb-delete": "Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}."
      },
      cE = new vx.f("app", "Firebase", fE);
    class TE {
      constructor(xx, Ex, Hx) {
        this._isDeleted = !1, this._options = Object.assign({}, xx), this._config = Object.assign({}, Ex), this._name = Ex.name, this._automaticDataCollectionEnabled = Ex.automaticDataCollectionEnabled, this._container = Hx, this.container.T_(new Kx.f("app", (() => this), "PUBLIC"))
      }
      get automaticDataCollectionEnabled() {
        return this.checkDestroyed(), this._automaticDataCollectionEnabled
      }
      set automaticDataCollectionEnabled(xx) {
        this.checkDestroyed(), this._automaticDataCollectionEnabled = xx
      }
      get name() {
        return this.checkDestroyed(), this._name
      }
      get options() {
        return this.checkDestroyed(), this._options
      }
      get config() {
        return this.checkDestroyed(), this._config
      }
      get container() {
        return this._container
      }
      get isDeleted() {
        return this._isDeleted
      }
      set isDeleted(xx) {
        this._isDeleted = xx
      }
      checkDestroyed() {
        if (this.isDeleted) throw cE.create("app-deleted", {
          appName: this._name
        })
      }
    }
    const pE = "9.23.0";

    function hE(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        Hx = xx;
      if ("object" !== typeof Ex) {
        Ex = {
          name: Ex
        }
      }
      const rx = Object.assign({
          name: Cx,
          automaticDataCollectionEnabled: !1
        }, Ex),
        Bx = rx.name;
      if ("string" !== typeof Bx || !Bx) throw cE.create("bad-app-name", {
        appName: String(Bx)
      });
      if (Hx || (Hx = (0, vx.D)()), !Hx) throw cE.create("no-options");
      const ox = xE.get(Bx);
      if (ox) {
        if ((0, vx.y)(Hx, ox.options) && (0, vx.y)(rx, ox.config)) return ox;
        throw cE.create("duplicate-app", {
          appName: Bx
        })
      }
      const fx = new Kx.c(Bx);
      for (const Kx of EE.values()) fx.T_(Kx);
      const cx = new TE(Hx, rx, fx);
      return xE.set(Bx, cx), cx
    }

    function PE() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Cx;
      const Ex = xE.get(xx);
      if (!Ex && xx === Cx && (0, vx.D)()) return hE();
      if (!Ex) throw cE.create("no-app", {
        appName: xx
      });
      return Ex
    }

    function ZE() {
      return Array.from(xE.values())
    }
    async function jE(xx) {
      const Ex = xx.name;
      xE.has(Ex) && (xE.delete(Ex), await Promise.all(xx.container.getProviders().map((xx => xx.delete()))), xx.isDeleted = !0)
    }

    function YE(xx, Ex, Hx) {
      var rx;
      let vx = null !== (rx = sx[xx]) && void 0 !== rx ? rx : xx;
      Hx && (vx += `-${Hx}`);
      const Bx = vx.match(/\s|\//),
        ox = Ex.match(/\s|\//);
      if (Bx || ox) {
        const xx = [`Unable to register library "${vx}" with version "${Ex}":`];
        return Bx && xx.push(`library name "${vx}" contains illegal characters (whitespace or "/")`), Bx && ox && xx.push("and"), ox && xx.push(`version name "${Ex}" contains illegal characters (whitespace or "/")`), void bx.warn(xx.join(" "))
      }
      rE(new Kx.f(`${vx}-version`, (() => ({
        library: vx,
        version: Ex
      })), "VERSION"))
    }

    function SE(xx, Ex) {
      if (null !== xx && "function" !== typeof xx) throw cE.create("invalid-log-argument");
      (0, rx.n)(xx, Ex)
    }

    function dE(xx) {
      (0, rx.k)(xx)
    }
    const GE = "firebase-heartbeat-store";
    let uE = null;

    function aE() {
      return uE || (uE = function(xx, Ex) {
        let {
          blocked: Hx,
          upgrade: Kx,
          blocking: rx,
          terminated: vx
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Bx = indexedDB.open(xx, Ex),
          ox = Yx(Bx);
        return Kx && Bx.addEventListener("upgradeneeded", (xx => {
          Kx(Yx(Bx.result), xx.oldVersion, xx.newVersion, Yx(Bx.transaction), xx)
        })), Hx && Bx.addEventListener("blocked", (xx => Hx(xx.oldVersion, xx.newVersion, xx))), ox.then((xx => {
          vx && xx.addEventListener("close", (() => vx())), rx && xx.addEventListener("versionchange", (xx => rx(xx.oldVersion, xx.newVersion, xx)))
        })).catch((() => {})), ox
      }("firebase-heartbeat-database", 1, {
        upgrade: (xx, Ex) => {
          if (0 === Ex) xx.createObjectStore(GE)
        }
      }).catch((xx => {
        throw cE.create("idb-open", {
          originalErrorMessage: xx.message
        })
      }))), uE
    }
    async function RE(xx, Ex) {
      try {
        const Hx = (await aE()).transaction(GE, "readwrite"),
          Kx = Hx.objectStore(GE);
        await Kx.put(Ex, tE(xx)), await Hx.done
      } catch (Hx) {
        if (Hx instanceof vx.j) bx.warn(Hx.message);
        else {
          const xx = cE.create("idb-set", {
            originalErrorMessage: null === Hx || void 0 === Hx ? void 0 : Hx.message
          });
          bx.warn(xx.message)
        }
      }
    }

    function tE(xx) {
      return `${xx.name}!${xx.options.appId}`
    }
    class AE {
      constructor(xx) {
        this.container = xx, this._heartbeatsCache = null;
        const Ex = this.container.getProvider("app").getImmediate();
        this.sKx = new QE(Ex), this._heartbeatsCachePromise = this.sKx.read().then((xx => (this._heartbeatsCache = xx, xx)))
      }
      async triggerHeartbeat() {
        const xx = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
          Ex = bE();
        if (null === this._heartbeatsCache && (this._heartbeatsCache = await this._heartbeatsCachePromise), this._heartbeatsCache.lastSentHeartbeatDate !== Ex && !this._heartbeatsCache.heartbeats.some((xx => xx.date === Ex))) return this._heartbeatsCache.heartbeats.push({
          date: Ex,
          agent: xx
        }), this._heartbeatsCache.heartbeats = this._heartbeatsCache.heartbeats.filter((xx => {
          const Ex = new Date(xx.date).valueOf();
          return Date.now() - Ex <= 2592e6
        })), this.sKx.overwrite(this._heartbeatsCache)
      }
      async getHeartbeatsHeader() {
        if (null === this._heartbeatsCache && await this._heartbeatsCachePromise, null === this._heartbeatsCache || 0 === this._heartbeatsCache.heartbeats.length) return "";
        const xx = bE(),
          {
            heartbeatsToSend: Ex,
            unsentEntries: Hx
          } = function(xx) {
            let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1024;
            const Hx = [];
            let Kx = xx.slice();
            for (const rx of xx) {
              const xx = Hx.find((xx => xx.agent === rx.agent));
              if (xx) {
                if (xx.dates.push(rx.date), nE(Hx) > Ex) {
                  xx.dates.pop();
                  break
                }
              } else if (Hx.push({
                  agent: rx.agent,
                  dates: [rx.date]
                }), nE(Hx) > Ex) {
                Hx.pop();
                break
              }
              Kx = Kx.slice(1)
            }
            return {
              heartbeatsToSend: Hx,
              unsentEntries: Kx
            }
          }(this._heartbeatsCache.heartbeats),
          Kx = (0, vx.r)(JSON.stringify({
            version: 2,
            heartbeats: Ex
          }));
        return this._heartbeatsCache.lastSentHeartbeatDate = xx, Hx.length > 0 ? (this._heartbeatsCache.heartbeats = Hx, await this.sKx.overwrite(this._heartbeatsCache)) : (this._heartbeatsCache.heartbeats = [], this.sKx.overwrite(this._heartbeatsCache)), Kx
      }
    }

    function bE() {
      return (new Date).toISOString().substring(0, 10)
    }
    class QE {
      constructor(xx) {
        this.app = xx, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
      }
      async runIndexedDBEnvironmentCheck() {
        return !!(0, vx.W)() && (0, vx.hb)().then((() => !0)).catch((() => !1))
      }
      async read() {
        if (await this._canUseIndexedDBPromise) {
          return await async function(xx) {
            try {
              const Ex = await aE();
              return await Ex.transaction(GE).objectStore(GE).get(tE(xx))
            } catch (Ex) {
              if (Ex instanceof vx.j) bx.warn(Ex.message);
              else {
                const xx = cE.create("idb-get", {
                  originalErrorMessage: null === Ex || void 0 === Ex ? void 0 : Ex.message
                });
                bx.warn(xx.message)
              }
            }
          }(this.app) || {
            heartbeats: []
          }
        }
        return {
          heartbeats: []
        }
      }
      async overwrite(xx) {
        var Ex;
        if (await this._canUseIndexedDBPromise) {
          const Hx = await this.read();
          return RE(this.app, {
            lastSentHeartbeatDate: null !== (Ex = xx.lastSentHeartbeatDate) && void 0 !== Ex ? Ex : Hx.lastSentHeartbeatDate,
            heartbeats: xx.heartbeats
          })
        }
      }
      async add(xx) {
        var Ex;
        if (await this._canUseIndexedDBPromise) {
          const Hx = await this.read();
          return RE(this.app, {
            lastSentHeartbeatDate: null !== (Ex = xx.lastSentHeartbeatDate) && void 0 !== Ex ? Ex : Hx.lastSentHeartbeatDate,
            heartbeats: [...Hx.heartbeats, ...xx.heartbeats]
          })
        }
      }
    }

    function nE(xx) {
      return (0, vx.r)(JSON.stringify({
        version: 2,
        heartbeats: xx
      })).length
    }
    var wE;
    wE = "", rE(new Kx.f("platform-logger", (xx => new Rx(xx)), "PRIVATE")), rE(new Kx.f("heartbeat", (xx => new AE(xx)), "PRIVATE")), YE(tx, Ax, wE), YE(tx, Ax, "esm2017"), YE("fire-js", "")
  },
  42027: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => ox,
      f: () => rx
    });
    var Kx = Hx(42031);
    class rx {
      constructor(xx, Ex, Hx) {
        this.name = xx, this.instanceFactory = Ex, this.type = Hx, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
      }
      setInstantiationMode(xx) {
        return this.instantiationMode = xx, this
      }
      setMultipleInstances(xx) {
        return this.multipleInstances = xx, this
      }
      setServiceProps(xx) {
        return this.serviceProps = xx, this
      }
      setInstanceCreatedCallback(xx) {
        return this.onInstanceCreated = xx, this
      }
    }
    const vx = "[DEFAULT]";
    class Bx {
      constructor(xx, Ex) {
        this.name = xx, this.container = Ex, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
      }
      get(xx) {
        const Ex = this.normalizeInstanceIdentifier(xx);
        if (!this.instancesDeferred.has(Ex)) {
          const xx = new Kx.e;
          if (this.instancesDeferred.set(Ex, xx), this.isInitialized(Ex) || this.shouldAutoInitialize()) try {
            const Hx = this.getOrInitializeService({
              instanceIdentifier: Ex
            });
            Hx && xx.resolve(Hx)
          } catch (Hx) {}
        }
        return this.instancesDeferred.get(Ex).promise
      }
      getImmediate(xx) {
        var Ex;
        const Hx = this.normalizeInstanceIdentifier(null === xx || void 0 === xx ? void 0 : xx.identifier),
          Kx = null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.optional) && void 0 !== Ex && Ex;
        if (!this.isInitialized(Hx) && !this.shouldAutoInitialize()) {
          if (Kx) return null;
          throw Error(`Service ${this.name} is not available`)
        }
        try {
          return this.getOrInitializeService({
            instanceIdentifier: Hx
          })
        } catch (rx) {
          if (Kx) return null;
          throw rx
        }
      }
      getComponent() {
        return this.component
      }
      setComponent(xx) {
        if (xx.name !== this.name) throw Error(`Mismatching Component ${xx.name} for Provider ${this.name}.`);
        if (this.component) throw Error(`Component for ${this.name} has already been provided`);
        if (this.component = xx, this.shouldAutoInitialize()) {
          if (function(xx) {
              return "EAGER" === xx.instantiationMode
            }(xx)) try {
            this.getOrInitializeService({
              instanceIdentifier: vx
            })
          } catch (Ex) {}
          for (const [xx, Hx] of this.instancesDeferred.entries()) {
            const Kx = this.normalizeInstanceIdentifier(xx);
            try {
              const xx = this.getOrInitializeService({
                instanceIdentifier: Kx
              });
              Hx.resolve(xx)
            } catch (Ex) {}
          }
        }
      }
      clearInstance() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vx;
        this.instancesDeferred.delete(xx), this.instancesOptions.delete(xx), this.instances.delete(xx)
      }
      async delete() {
        const xx = Array.from(this.instances.values());
        await Promise.all([...xx.filter((xx => "INTERNAL" in xx)).map((xx => xx.INTERNAL.delete())), ...xx.filter((xx => "_delete" in xx)).map((xx => xx._delete()))])
      }
      isComponentSet() {
        return null != this.component
      }
      isInitialized() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vx;
        return this.instances.has(xx)
      }
      getOptions() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vx;
        return this.instancesOptions.get(xx) || {}
      }
      initialize() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const {
          options: Ex = {}
        } = xx, Hx = this.normalizeInstanceIdentifier(xx.instanceIdentifier);
        if (this.isInitialized(Hx)) throw Error(`${this.name}(${Hx}) has already been initialized`);
        if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
        const Kx = this.getOrInitializeService({
          instanceIdentifier: Hx,
          options: Ex
        });
        for (const [rx, vx] of this.instancesDeferred.entries()) {
          Hx === this.normalizeInstanceIdentifier(rx) && vx.resolve(Kx)
        }
        return Kx
      }
      sp(xx, Ex) {
        var Hx;
        const Kx = this.normalizeInstanceIdentifier(Ex),
          rx = null !== (Hx = this.onInitCallbacks.get(Kx)) && void 0 !== Hx ? Hx : new Set;
        rx.add(xx), this.onInitCallbacks.set(Kx, rx);
        const vx = this.instances.get(Kx);
        return vx && xx(vx, Kx), () => {
          rx.delete(xx)
        }
      }
      invokeOnInitCallbacks(xx, Ex) {
        const Hx = this.onInitCallbacks.get(Ex);
        if (Hx)
          for (const rx of Hx) try {
            rx(xx, Ex)
          } catch (Kx) {}
      }
      getOrInitializeService(xx) {
        let {
          instanceIdentifier: Ex,
          options: Hx = {}
        } = xx, Kx = this.instances.get(Ex);
        if (!Kx && this.component && (Kx = this.component.instanceFactory(this.container, {
            instanceIdentifier: (rx = Ex, rx === vx ? void 0 : rx),
            options: Hx
          }), this.instances.set(Ex, Kx), this.instancesOptions.set(Ex, Hx), this.invokeOnInitCallbacks(Kx, Ex), this.component.onInstanceCreated)) try {
          this.component.onInstanceCreated(this.container, Ex, Kx)
        } catch (Bx) {}
        var rx;
        return Kx || null
      }
      normalizeInstanceIdentifier() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vx;
        return this.component ? this.component.multipleInstances ? xx : vx : xx
      }
      shouldAutoInitialize() {
        return !!this.component && "EXPLICIT" !== this.component.instantiationMode
      }
    }
    class ox {
      constructor(xx) {
        this.name = xx, this.providers = new Map
      }
      T_(xx) {
        const Ex = this.getProvider(xx.name);
        if (Ex.isComponentSet()) throw new Error(`Component ${xx.name} has already been registered with ${this.name}`);
        Ex.setComponent(xx)
      }
      addOrOverwriteComponent(xx) {
        this.getProvider(xx.name).isComponentSet() && this.providers.delete(xx.name), this.T_(xx)
      }
      getProvider(xx) {
        if (this.providers.has(xx)) return this.providers.get(xx);
        const Ex = new Bx(xx, this);
        return this.providers.set(xx, Ex), Ex
      }
      getProviders() {
        return Array.from(this.providers.values())
      }
    }
  },
  42040: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => rx,
      g: () => cx,
      k: () => Tx,
      n: () => px
    });
    const Kx = [];
    var rx;
    ! function(xx) {
      xx[xx.DEBUG = 0] = "DEBUG", xx[xx.VERBOSE = 1] = "VERBOSE", xx[xx.INFO = 2] = "INFO", xx[xx.WARN = 3] = "WARN", xx[xx.ERROR = 4] = "ERROR", xx[xx.SILENT = 5] = "SILENT"
    }(rx || (rx = {}));
    const vx = {
        debug: rx.DEBUG,
        verbose: rx.VERBOSE,
        info: rx.INFO,
        warn: rx.WARN,
        error: rx.ERROR,
        silent: rx.SILENT
      },
      Bx = rx.INFO,
      ox = {
        [rx.DEBUG]: "log",
        [rx.VERBOSE]: "log",
        [rx.INFO]: "info",
        [rx.WARN]: "warn",
        [rx.ERROR]: "error"
      },
      fx = function(xx, Ex) {
        if (Ex < xx.logLevel) return;
        const Hx = (new Date).toISOString(),
          Kx = ox[Ex];
        if (!Kx) throw new Error(`Attempted to log a message with an invalid logType (value: ${Ex})`);
        for (var rx = arguments.length, vx = new Array(rx > 2 ? rx - 2 : 0), Bx = 2; Bx < rx; Bx++) vx[Bx - 2] = arguments[Bx];
        console[Kx](`[${Hx}]  ${xx.name}:`, ...vx)
      };
    class cx {
      constructor(xx) {
        this.name = xx, this._logLevel = Bx, this._logHandler = fx, this._userLogHandler = null, Kx.push(this)
      }
      get logLevel() {
        return this._logLevel
      }
      set logLevel(xx) {
        if (!(xx in rx)) throw new TypeError(`Invalid value "${xx}" assigned to \`logLevel\``);
        this._logLevel = xx
      }
      setLogLevel(xx) {
        this._logLevel = "string" === typeof xx ? vx[xx] : xx
      }
      get logHandler() {
        return this._logHandler
      }
      set logHandler(xx) {
        if ("function" !== typeof xx) throw new TypeError("Value assigned to `logHandler` must be a function");
        this._logHandler = xx
      }
      get userLogHandler() {
        return this._userLogHandler
      }
      set userLogHandler(xx) {
        this._userLogHandler = xx
      }
      debug() {
        for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
        this._userLogHandler && this._userLogHandler(this, rx.DEBUG, ...Ex), this._logHandler(this, rx.DEBUG, ...Ex)
      }
      log() {
        for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
        this._userLogHandler && this._userLogHandler(this, rx.VERBOSE, ...Ex), this._logHandler(this, rx.VERBOSE, ...Ex)
      }
      info() {
        for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
        this._userLogHandler && this._userLogHandler(this, rx.INFO, ...Ex), this._logHandler(this, rx.INFO, ...Ex)
      }
      warn() {
        for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
        this._userLogHandler && this._userLogHandler(this, rx.WARN, ...Ex), this._logHandler(this, rx.WARN, ...Ex)
      }
      error() {
        for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
        this._userLogHandler && this._userLogHandler(this, rx.ERROR, ...Ex), this._logHandler(this, rx.ERROR, ...Ex)
      }
    }

    function Tx(xx) {
      Kx.forEach((Ex => {
        Ex.setLogLevel(xx)
      }))
    }

    function px(xx, Ex) {
      for (const Hx of Kx) {
        let Kx = null;
        Ex && Ex.level && (Kx = vx[Ex.level]), Hx.userLogHandler = null === xx ? null : function(Ex, Hx) {
          for (var vx = arguments.length, Bx = new Array(vx > 2 ? vx - 2 : 0), ox = 2; ox < vx; ox++) Bx[ox - 2] = arguments[ox];
          const fx = Bx.map((xx => {
            if (null == xx) return null;
            if ("string" === typeof xx) return xx;
            if ("number" === typeof xx || "boolean" === typeof xx) return xx.toString();
            if (xx instanceof Error) return xx.message;
            try {
              return JSON.stringify(xx)
            } catch (Ex) {
              return null
            }
          })).filter((xx => xx)).join(" ");
          Hx >= (null !== Kx && void 0 !== Kx ? Kx : Ex.logLevel) && xx({
            level: rx[Hx].toLowerCase(),
            message: fx,
            args: Bx,
            type: Ex.name
          })
        }
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);