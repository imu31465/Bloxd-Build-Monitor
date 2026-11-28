/*! For license information please see 75ii39.304.eb0bef67.chunk.js.LICENSE.txt */
export const id = 304;
export const ids = [304];
export const modules = {
  42493: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      C: () => QJ,
      F: () => hJ,
      G: () => iJ,
      J: () => SJ,
      K: () => KJ,
      M: () => CJ,
      Q: () => gJ,
      U: () => EJ,
      Y: () => qJ,
      ab: () => jJ,
      bb: () => tJ,
      cb: () => pJ,
      d: () => RJ,
      fb: () => zJ,
      h: () => AJ,
      i: () => LJ,
      jb: () => vJ,
      l: () => wJ,
      mb: () => IJ,
      p: () => PJ,
      q: () => WJ,
      u: () => OJ,
      w: () => VJ,
      z: () => HJ
    });
    const eJ = function(JJ) {
        const ZJ = [];
        let cJ = 0;
        for (let eJ = 0; eJ < JJ.length; eJ++) {
          let sJ = JJ.charCodeAt(eJ);
          sJ < 128 ? ZJ[cJ++] = sJ : sJ < 2048 ? (ZJ[cJ++] = sJ >> 6 | 192, ZJ[cJ++] = 63 & sJ | 128) : 55296 === (64512 & sJ) && eJ + 1 < JJ.length && 56320 === (64512 & JJ.charCodeAt(eJ + 1)) ? (sJ = 65536 + ((1023 & sJ) << 10) + (1023 & JJ.charCodeAt(++eJ)), ZJ[cJ++] = sJ >> 18 | 240, ZJ[cJ++] = sJ >> 12 & 63 | 128, ZJ[cJ++] = sJ >> 6 & 63 | 128, ZJ[cJ++] = 63 & sJ | 128) : (ZJ[cJ++] = sJ >> 12 | 224, ZJ[cJ++] = sJ >> 6 & 63 | 128, ZJ[cJ++] = 63 & sJ | 128)
        }
        return ZJ
      },
      sJ = {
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
        encodeByteArray(JJ, ZJ) {
          if (!Array.isArray(JJ)) throw Error("encodeByteArray takes an array as a parameter");
          this.init_();
          const cJ = ZJ ? this.byteToCharMapWebSafe_ : this.byteToCharMap_,
            eJ = [];
          for (let sJ = 0; sJ < JJ.length; sJ += 3) {
            const ZJ = JJ[sJ],
              nJ = sJ + 1 < JJ.length,
              WJ = nJ ? JJ[sJ + 1] : 0,
              PJ = sJ + 2 < JJ.length,
              xJ = PJ ? JJ[sJ + 2] : 0,
              FJ = ZJ >> 2,
              iJ = (3 & ZJ) << 4 | WJ >> 4;
            let hJ = (15 & WJ) << 2 | xJ >> 6,
              SJ = 63 & xJ;
            PJ || (SJ = 64, nJ || (hJ = 64)), eJ.push(cJ[FJ], cJ[iJ], cJ[hJ], cJ[SJ])
          }
          return eJ.join("")
        },
        encodeString(JJ, ZJ) {
          return this.HAS_NATIVE_SUPPORT && !ZJ ? btoa(JJ) : this.encodeByteArray(eJ(JJ), ZJ)
        },
        decodeString(JJ, ZJ) {
          return this.HAS_NATIVE_SUPPORT && !ZJ ? atob(JJ) : function(JJ) {
            const ZJ = [];
            let cJ = 0,
              eJ = 0;
            for (; cJ < JJ.length;) {
              const sJ = JJ[cJ++];
              if (sJ < 128) ZJ[eJ++] = String.fromCharCode(sJ);
              else if (sJ > 191 && sJ < 224) {
                const nJ = JJ[cJ++];
                ZJ[eJ++] = String.fromCharCode((31 & sJ) << 6 | 63 & nJ)
              } else if (sJ > 239 && sJ < 365) {
                const nJ = ((7 & sJ) << 18 | (63 & JJ[cJ++]) << 12 | (63 & JJ[cJ++]) << 6 | 63 & JJ[cJ++]) - 65536;
                ZJ[eJ++] = String.fromCharCode(55296 + (nJ >> 10)), ZJ[eJ++] = String.fromCharCode(56320 + (1023 & nJ))
              } else {
                const nJ = JJ[cJ++],
                  WJ = JJ[cJ++];
                ZJ[eJ++] = String.fromCharCode((15 & sJ) << 12 | (63 & nJ) << 6 | 63 & WJ)
              }
            }
            return ZJ.join("")
          }(this.decodeStringToByteArray(JJ, ZJ))
        },
        decodeStringToByteArray(JJ, ZJ) {
          this.init_();
          const cJ = ZJ ? this.charToByteMapWebSafe_ : this.charToByteMap_,
            eJ = [];
          for (let sJ = 0; sJ < JJ.length;) {
            const ZJ = cJ[JJ.charAt(sJ++)],
              WJ = sJ < JJ.length ? cJ[JJ.charAt(sJ)] : 0;
            ++sJ;
            const PJ = sJ < JJ.length ? cJ[JJ.charAt(sJ)] : 64;
            ++sJ;
            const xJ = sJ < JJ.length ? cJ[JJ.charAt(sJ)] : 64;
            if (++sJ, null == ZJ || null == WJ || null == PJ || null == xJ) throw new nJ;
            const FJ = ZJ << 2 | WJ >> 4;
            if (eJ.push(FJ), 64 !== PJ) {
              const JJ = WJ << 4 & 240 | PJ >> 2;
              if (eJ.push(JJ), 64 !== xJ) {
                const JJ = PJ << 6 & 192 | xJ;
                eJ.push(JJ)
              }
            }
          }
          return eJ
        },
        init_() {
          if (!this.byteToCharMap_) {
            this.byteToCharMap_ = {}, this.charToByteMap_ = {}, this.byteToCharMapWebSafe_ = {}, this.charToByteMapWebSafe_ = {};
            for (let JJ = 0; JJ < this.ENCODED_VALS.length; JJ++) this.byteToCharMap_[JJ] = this.ENCODED_VALS.charAt(JJ), this.charToByteMap_[this.byteToCharMap_[JJ]] = JJ, this.byteToCharMapWebSafe_[JJ] = this.ENCODED_VALS_WEBSAFE.charAt(JJ), this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[JJ]] = JJ, JJ >= this.ENCODED_VALS_BASE.length && (this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(JJ)] = JJ, this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(JJ)] = JJ)
          }
        }
      };
    class nJ extends Error {
      constructor() {
        super(...arguments), this.name = "DecodeBase64StringError"
      }
    }
    const WJ = function(JJ) {
        return function(JJ) {
          const ZJ = eJ(JJ);
          return sJ.encodeByteArray(ZJ, !0)
        }(JJ).replace(/\./g, "")
      },
      PJ = function(JJ) {
        try {
          return sJ.decodeString(JJ, !0)
        } catch (ZJ) {
          console.error("base64Decode failed: ", ZJ)
        }
        return null
      };
    const xJ = () => function() {
        if ("undefined" !== typeof self) return self;
        if ("undefined" !== typeof window) return window;
        if ("undefined" !== typeof cJ.g) return cJ.g;
        throw new Error("Unable to locate global object.")
      }().__FIREBASE_DEFAULTS__,
      FJ = () => {
        try {
          return xJ() || (() => {
            if ("undefined" === typeof process) return
          })() || (() => {
            if ("undefined" === typeof document) return;
            let JJ;
            try {
              JJ = document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)
            } catch (cJ) {
              return
            }
            const ZJ = JJ && PJ(JJ[1]);
            return ZJ && JSON.parse(ZJ)
          })()
        } catch (JJ) {
          return void console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${JJ}`)
        }
      },
      iJ = JJ => {
        var ZJ, cJ;
        return null === (cJ = null === (ZJ = FJ()) || void 0 === ZJ ? void 0 : ZJ.emulatorHosts) || void 0 === cJ ? void 0 : cJ[JJ]
      },
      hJ = () => {
        var JJ;
        return null === (JJ = FJ()) || void 0 === JJ ? void 0 : JJ.config
      },
      SJ = JJ => {
        var ZJ;
        return null === (ZJ = FJ()) || void 0 === ZJ ? void 0 : ZJ[`_${JJ}`]
      };
    class RJ {
      constructor() {
        this.reject = () => {}, this.resolve = () => {}, this.promise = new Promise(((JJ, ZJ) => {
          this.resolve = JJ, this.reject = ZJ
        }))
      }
      wrapCallback(JJ) {
        return (ZJ, cJ) => {
          ZJ ? this.reject(ZJ) : this.resolve(cJ), "function" === typeof JJ && (this.promise.catch((() => {})), 1 === JJ.length ? JJ(ZJ) : JJ(ZJ, cJ))
        }
      }
    }

    function CJ() {
      return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
    }

    function tJ() {
      return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(CJ())
    }

    function gJ() {
      const JJ = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
      return "object" === typeof JJ && void 0 !== JJ.id
    }

    function pJ() {
      return "object" === typeof navigator && "ReactNative" === navigator.product
    }

    function qJ() {
      const JJ = CJ();
      return JJ.indexOf("MSIE ") >= 0 || JJ.indexOf("Trident/") >= 0
    }

    function jJ() {
      try {
        return "object" === typeof indexedDB
      } catch (JJ) {
        return !1
      }
    }

    function IJ() {
      return new Promise(((JJ, ZJ) => {
        try {
          let cJ = !0;
          const eJ = "validate-browser-context-for-indexeddb-analytics-module",
            sJ = self.indexedDB.open(eJ);
          sJ.onsuccess = () => {
            sJ.result.close(), cJ || self.indexedDB.deleteDatabase(eJ), JJ(!0)
          }, sJ.onupgradeneeded = () => {
            cJ = !1
          }, sJ.onerror = () => {
            var JJ;
            ZJ((null === (JJ = sJ.error) || void 0 === JJ ? void 0 : JJ.message) || "")
          }
        } catch (cJ) {
          ZJ(cJ)
        }
      }))
    }

    function wJ() {
      return !("undefined" === typeof navigator || !navigator.cookieEnabled)
    }
    class LJ extends Error {
      constructor(JJ, ZJ, cJ) {
        super(ZJ), this.code = JJ, this.customData = cJ, this.name = "FirebaseError", Object.setPrototypeOf(this, LJ.prototype), Error.captureStackTrace && Error.captureStackTrace(this, AJ.prototype.create)
      }
    }
    class AJ {
      constructor(JJ, ZJ, cJ) {
        this.service = JJ, this.serviceName = ZJ, this.errors = cJ
      }
      create(JJ) {
        const ZJ = (arguments.length <= 1 ? void 0 : arguments[1]) || {},
          cJ = `${this.service}/${JJ}`,
          eJ = this.errors[JJ],
          sJ = eJ ? function(JJ, ZJ) {
            return JJ.replace(bJ, ((JJ, cJ) => {
              const eJ = ZJ[cJ];
              return null != eJ ? String(eJ) : `<${cJ}?>`
            }))
          }(eJ, ZJ) : "Error",
          nJ = `${this.serviceName}: ${sJ} (${cJ}).`;
        return new LJ(cJ, nJ, ZJ)
      }
    }
    const bJ = /\{\$([^}]+)}/g;

    function EJ(JJ) {
      for (const ZJ in JJ)
        if (Object.prototype.hasOwnProperty.call(JJ, ZJ)) return !1;
      return !0
    }

    function HJ(JJ, ZJ) {
      if (JJ === ZJ) return !0;
      const cJ = Object.keys(JJ),
        eJ = Object.keys(ZJ);
      for (const sJ of cJ) {
        if (!eJ.includes(sJ)) return !1;
        const cJ = JJ[sJ],
          nJ = ZJ[sJ];
        if (aJ(cJ) && aJ(nJ)) {
          if (!HJ(cJ, nJ)) return !1
        } else if (cJ !== nJ) return !1
      }
      for (const sJ of eJ)
        if (!cJ.includes(sJ)) return !1;
      return !0
    }

    function aJ(JJ) {
      return null !== JJ && "object" === typeof JJ
    }

    function vJ(JJ) {
      const ZJ = [];
      for (const [cJ, eJ] of Object.entries(JJ)) Array.isArray(eJ) ? eJ.forEach((JJ => {
        ZJ.push(encodeURIComponent(cJ) + "=" + encodeURIComponent(JJ))
      })) : ZJ.push(encodeURIComponent(cJ) + "=" + encodeURIComponent(eJ));
      return ZJ.length ? "&" + ZJ.join("&") : ""
    }

    function zJ(JJ) {
      const ZJ = {};
      return JJ.replace(/^\?/, "").split("&").forEach((JJ => {
        if (JJ) {
          const [cJ, eJ] = JJ.split("=");
          ZJ[decodeURIComponent(cJ)] = decodeURIComponent(eJ)
        }
      })), ZJ
    }

    function QJ(JJ) {
      const ZJ = JJ.indexOf("?");
      if (!ZJ) return "";
      const cJ = JJ.indexOf("#", ZJ);
      return JJ.substring(ZJ, cJ > 0 ? cJ : void 0)
    }

    function VJ(JJ, ZJ) {
      const cJ = new GJ(JJ, ZJ);
      return cJ.subscribe.bind(cJ)
    }
    class GJ {
      constructor(JJ, ZJ) {
        this.observers = [], this.unsubscribes = [], this.observerCount = 0, this.task = Promise.resolve(), this.finalized = !1, this.onNoObservers = ZJ, this.task.then((() => {
          JJ(this)
        })).catch((JJ => {
          this.error(JJ)
        }))
      }
      next(JJ) {
        this.forEachObserver((ZJ => {
          ZJ.next(JJ)
        }))
      }
      error(JJ) {
        this.forEachObserver((ZJ => {
          ZJ.error(JJ)
        })), this.close(JJ)
      }
      complete() {
        this.forEachObserver((JJ => {
          JJ.complete()
        })), this.close()
      }
      subscribe(JJ, ZJ, cJ) {
        let eJ;
        if (void 0 === JJ && void 0 === ZJ && void 0 === cJ) throw new Error("Missing Observer.");
        eJ = function(JJ, ZJ) {
          if ("object" !== typeof JJ || null === JJ) return !1;
          for (const cJ of ZJ)
            if (cJ in JJ && "function" === typeof JJ[cJ]) return !0;
          return !1
        }(JJ, ["next", "error", "complete"]) ? JJ : {
          next: JJ,
          error: ZJ,
          complete: cJ
        }, void 0 === eJ.next && (eJ.next = kJ), void 0 === eJ.error && (eJ.error = kJ), void 0 === eJ.complete && (eJ.complete = kJ);
        const sJ = this.unsubscribeOne.bind(this, this.observers.length);
        return this.finalized && this.task.then((() => {
          try {
            this.finalError ? eJ.error(this.finalError) : eJ.complete()
          } catch (JJ) {}
        })), this.observers.push(eJ), sJ
      }
      unsubscribeOne(JJ) {
        void 0 !== this.observers && void 0 !== this.observers[JJ] && (delete this.observers[JJ], this.observerCount -= 1, 0 === this.observerCount && void 0 !== this.onNoObservers && this.onNoObservers(this))
      }
      forEachObserver(JJ) {
        if (!this.finalized)
          for (let ZJ = 0; ZJ < this.observers.length; ZJ++) this.sendOne(ZJ, JJ)
      }
      sendOne(JJ, ZJ) {
        this.task.then((() => {
          if (void 0 !== this.observers && void 0 !== this.observers[JJ]) try {
            ZJ(this.observers[JJ])
          } catch (cJ) {
            "undefined" !== typeof console && console.error && console.error(cJ)
          }
        }))
      }
      close(JJ) {
        this.finalized || (this.finalized = !0, void 0 !== JJ && (this.finalError = JJ), this.task.then((() => {
          this.observers = void 0, this.onNoObservers = void 0
        })))
      }
    }

    function kJ() {}
    const dJ = 1e3,
      MJ = 2,
      YJ = 144e5,
      uJ = .5;

    function OJ(JJ) {
      let ZJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : MJ;
      const cJ = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dJ) * Math.pow(ZJ, JJ),
        eJ = Math.round(uJ * cJ * (Math.random() - .5) * 2);
      return Math.min(YJ, cJ + eJ)
    }

    function KJ(JJ) {
      return JJ && JJ._delegate ? JJ._delegate : JJ
    }
  },
  42483: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => nJ.i,
      h: () => hZ,
      i: () => TJ,
      j: () => cZ,
      m: () => eZ,
      q: () => JZ,
      t: () => PZ,
      x: () => ZZ,
      z: () => nZ,
      B: () => sZ,
      C: () => WZ,
      D: () => tZ,
      I: () => RZ,
      H: () => CZ,
      L: () => SZ,
      P: () => pZ,
      R: () => gZ,
      T: () => qZ
    });
    var eJ = cJ(42486),
      sJ = cJ(42502),
      nJ = cJ(42493);
    let WJ, PJ;
    const xJ = new WeakMap,
      FJ = new WeakMap,
      iJ = new WeakMap,
      hJ = new WeakMap,
      SJ = new WeakMap;
    let RJ = {
      get(JJ, ZJ, cJ) {
        if (JJ instanceof IDBTransaction) {
          if ("done" === ZJ) return FJ.get(JJ);
          if ("objectStoreNames" === ZJ) return JJ.objectStoreNames || iJ.get(JJ);
          if ("store" === ZJ) return cJ.objectStoreNames[1] ? void 0 : cJ.objectStore(cJ.objectStoreNames[0])
        }
        return gJ(JJ[ZJ])
      },
      set: (JJ, ZJ, cJ) => (JJ[ZJ] = cJ, !0),
      has: (JJ, ZJ) => JJ instanceof IDBTransaction && ("done" === ZJ || "store" === ZJ) || ZJ in JJ
    };

    function CJ(JJ) {
      return JJ !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (PJ || (PJ = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(JJ) ? function() {
        for (var ZJ = arguments.length, cJ = new Array(ZJ), eJ = 0; eJ < ZJ; eJ++) cJ[eJ] = arguments[eJ];
        return JJ.apply(pJ(this), cJ), gJ(xJ.get(this))
      } : function() {
        for (var ZJ = arguments.length, cJ = new Array(ZJ), eJ = 0; eJ < ZJ; eJ++) cJ[eJ] = arguments[eJ];
        return gJ(JJ.apply(pJ(this), cJ))
      } : function(ZJ) {
        for (var cJ = arguments.length, eJ = new Array(cJ > 1 ? cJ - 1 : 0), sJ = 1; sJ < cJ; sJ++) eJ[sJ - 1] = arguments[sJ];
        const nJ = JJ.call(pJ(this), ZJ, ...eJ);
        return iJ.set(nJ, ZJ.sort ? ZJ.sort() : [ZJ]), gJ(nJ)
      }
    }

    function tJ(JJ) {
      return "function" === typeof JJ ? CJ(JJ) : (JJ instanceof IDBTransaction && function(JJ) {
        if (FJ.has(JJ)) return;
        const ZJ = new Promise(((ZJ, cJ) => {
          const eJ = () => {
              JJ.removeEventListener("complete", sJ), JJ.removeEventListener("error", nJ), JJ.removeEventListener("abort", nJ)
            },
            sJ = () => {
              ZJ(), eJ()
            },
            nJ = () => {
              cJ(JJ.error || new DOMException("AbortError", "AbortError")), eJ()
            };
          JJ.addEventListener("complete", sJ), JJ.addEventListener("error", nJ), JJ.addEventListener("abort", nJ)
        }));
        FJ.set(JJ, ZJ)
      }(JJ), ZJ = JJ, (WJ || (WJ = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((JJ => ZJ instanceof JJ)) ? new Proxy(JJ, RJ) : JJ);
      var ZJ
    }

    function gJ(JJ) {
      if (JJ instanceof IDBRequest) return function(JJ) {
        const ZJ = new Promise(((ZJ, cJ) => {
          const eJ = () => {
              JJ.removeEventListener("success", sJ), JJ.removeEventListener("error", nJ)
            },
            sJ = () => {
              ZJ(gJ(JJ.result)), eJ()
            },
            nJ = () => {
              cJ(JJ.error), eJ()
            };
          JJ.addEventListener("success", sJ), JJ.addEventListener("error", nJ)
        }));
        return ZJ.then((ZJ => {
          ZJ instanceof IDBCursor && xJ.set(ZJ, JJ)
        })).catch((() => {})), SJ.set(ZJ, JJ), ZJ
      }(JJ);
      if (hJ.has(JJ)) return hJ.get(JJ);
      const ZJ = tJ(JJ);
      return ZJ !== JJ && (hJ.set(JJ, ZJ), SJ.set(ZJ, JJ)), ZJ
    }
    const pJ = JJ => SJ.get(JJ);
    const qJ = ["get", "getKey", "getAll", "getAllKeys", "count"],
      jJ = ["put", "add", "delete", "clear"],
      IJ = new Map;

    function wJ(JJ, ZJ) {
      if (!(JJ instanceof IDBDatabase) || ZJ in JJ || "string" !== typeof ZJ) return;
      if (IJ.get(ZJ)) return IJ.get(ZJ);
      const cJ = ZJ.replace(/FromIndex$/, ""),
        eJ = ZJ !== cJ,
        sJ = jJ.includes(cJ);
      if (!(cJ in (eJ ? IDBIndex : IDBObjectStore).prototype) || !sJ && !qJ.includes(cJ)) return;
      const nJ = async function(JJ) {
        const ZJ = this.transaction(JJ, sJ ? "readwrite" : "readonly");
        let nJ = ZJ.store;
        for (var WJ = arguments.length, PJ = new Array(WJ > 1 ? WJ - 1 : 0), xJ = 1; xJ < WJ; xJ++) PJ[xJ - 1] = arguments[xJ];
        return eJ && (nJ = nJ.index(PJ.shift())), (await Promise.all([nJ[cJ](...PJ), sJ && ZJ.done]))[0]
      };
      return IJ.set(ZJ, nJ), nJ
    }
    RJ = (JJ => ({
      ...JJ,
      get: (ZJ, cJ, eJ) => wJ(ZJ, cJ) || JJ.get(ZJ, cJ, eJ),
      has: (ZJ, cJ) => !!wJ(ZJ, cJ) || JJ.has(ZJ, cJ)
    }))(RJ);
    class LJ {
      constructor(JJ) {
        this.container = JJ
      }
      getPlatformInfoString() {
        return this.container.getProviders().map((JJ => {
          if (function(JJ) {
              const ZJ = JJ.getComponent();
              return "VERSION" === (null === ZJ || void 0 === ZJ ? void 0 : ZJ.type)
            }(JJ)) {
            const ZJ = JJ.getImmediate();
            return `${ZJ.library}/${ZJ.version}`
          }
          return null
        })).filter((JJ => JJ)).join(" ")
      }
    }
    const AJ = "@firebase/app",
      bJ = "0.9.13",
      EJ = new sJ.d("@firebase/app"),
      HJ = "@firebase/app-compat",
      aJ = "@firebase/analytics-compat",
      vJ = "@firebase/analytics",
      zJ = "@firebase/app-check-compat",
      QJ = "@firebase/app-check",
      VJ = "@firebase/auth",
      GJ = "@firebase/auth-compat",
      kJ = "@firebase/database",
      dJ = "@firebase/database-compat",
      MJ = "@firebase/functions",
      YJ = "@firebase/functions-compat",
      uJ = "@firebase/installations",
      OJ = "@firebase/installations-compat",
      KJ = "@firebase/messaging",
      lJ = "@firebase/messaging-compat",
      NJ = "@firebase/performance",
      yJ = "@firebase/performance-compat",
      DJ = "@firebase/remote-config",
      BJ = "@firebase/remote-config-compat",
      rJ = "@firebase/storage",
      mJ = "@firebase/storage-compat",
      fJ = "@firebase/firestore",
      XJ = "@firebase/firestore-compat",
      UJ = "firebase",
      TJ = "[DEFAULT]",
      oJ = {
        [AJ]: "fire-core",
        [HJ]: "fire-core-compat",
        [vJ]: "fire-analytics",
        [aJ]: "fire-analytics-compat",
        [QJ]: "fire-app-check",
        [zJ]: "fire-app-check-compat",
        [VJ]: "fire-auth",
        [GJ]: "fire-auth-compat",
        [kJ]: "fire-rtdb",
        [dJ]: "fire-rtdb-compat",
        [MJ]: "fire-fn",
        [YJ]: "fire-fn-compat",
        [uJ]: "fire-iid",
        [OJ]: "fire-iid-compat",
        [KJ]: "fire-fcm",
        [lJ]: "fire-fcm-compat",
        [NJ]: "fire-perf",
        [yJ]: "fire-perf-compat",
        [DJ]: "fire-rc",
        [BJ]: "fire-rc-compat",
        [rJ]: "fire-gcs",
        [mJ]: "fire-gcs-compat",
        [fJ]: "fire-fst",
        [XJ]: "fire-fst-compat",
        "fire-js": "fire-js",
        [UJ]: "fire-js-all"
      },
      JZ = new Map,
      ZZ = new Map;

    function cZ(JJ, ZJ) {
      try {
        JJ.container.aY(ZJ)
      } catch (cJ) {
        EJ.debug(`Component ${ZJ.name} failed to register with FirebaseApp ${JJ.name}`, cJ)
      }
    }

    function eZ(JJ, ZJ) {
      JJ.container.addOrOverwriteComponent(ZJ)
    }

    function sZ(JJ) {
      const ZJ = JJ.name;
      if (ZZ.has(ZJ)) return EJ.debug(`There were multiple attempts to register component ${ZJ}.`), !1;
      ZZ.set(ZJ, JJ);
      for (const cJ of JZ.values()) cZ(cJ, JJ);
      return !0
    }

    function nZ(JJ, ZJ) {
      const cJ = JJ.container.getProvider("heartbeat").getImmediate({
        optional: !0
      });
      return cJ && cJ.triggerHeartbeat(), JJ.container.getProvider(ZJ)
    }

    function WZ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TJ;
      nZ(JJ, ZJ).clearInstance(cJ)
    }

    function PZ() {
      ZZ.clear()
    }
    const xZ = {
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
      FZ = new nJ.h("app", "Firebase", xZ);
    class iZ {
      constructor(JJ, ZJ, cJ) {
        this._isDeleted = !1, this._options = Object.assign({}, JJ), this._config = Object.assign({}, ZJ), this._name = ZJ.name, this._automaticDataCollectionEnabled = ZJ.automaticDataCollectionEnabled, this._container = cJ, this.container.aY(new eJ.g("app", (() => this), "PUBLIC"))
      }
      get automaticDataCollectionEnabled() {
        return this.checkDestroyed(), this._automaticDataCollectionEnabled
      }
      set automaticDataCollectionEnabled(JJ) {
        this.checkDestroyed(), this._automaticDataCollectionEnabled = JJ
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
      set isDeleted(JJ) {
        this._isDeleted = JJ
      }
      checkDestroyed() {
        if (this.isDeleted) throw FZ.create("app-deleted", {
          appName: this._name
        })
      }
    }
    const hZ = "9.23.0";

    function SZ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        cJ = JJ;
      if ("object" !== typeof ZJ) {
        ZJ = {
          name: ZJ
        }
      }
      const sJ = Object.assign({
          name: TJ,
          automaticDataCollectionEnabled: !1
        }, ZJ),
        WJ = sJ.name;
      if ("string" !== typeof WJ || !WJ) throw FZ.create("bad-app-name", {
        appName: String(WJ)
      });
      if (cJ || (cJ = (0, nJ.F)()), !cJ) throw FZ.create("no-options");
      const PJ = JZ.get(WJ);
      if (PJ) {
        if ((0, nJ.z)(cJ, PJ.options) && (0, nJ.z)(sJ, PJ.config)) return PJ;
        throw FZ.create("duplicate-app", {
          appName: WJ
        })
      }
      const xJ = new eJ.e(WJ);
      for (const eJ of ZZ.values()) xJ.aY(eJ);
      const FJ = new iZ(cJ, sJ, xJ);
      return JZ.set(WJ, FJ), FJ
    }

    function RZ() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : TJ;
      const ZJ = JZ.get(JJ);
      if (!ZJ && JJ === TJ && (0, nJ.F)()) return SZ();
      if (!ZJ) throw FZ.create("no-app", {
        appName: JJ
      });
      return ZJ
    }

    function CZ() {
      return Array.from(JZ.values())
    }
    async function tZ(JJ) {
      const ZJ = JJ.name;
      JZ.has(ZJ) && (JZ.delete(ZJ), await Promise.all(JJ.container.getProviders().map((JJ => JJ.delete()))), JJ.isDeleted = !0)
    }

    function gZ(JJ, ZJ, cJ) {
      var sJ;
      let nJ = null !== (sJ = oJ[JJ]) && void 0 !== sJ ? sJ : JJ;
      cJ && (nJ += `-${cJ}`);
      const WJ = nJ.match(/\s|\//),
        PJ = ZJ.match(/\s|\//);
      if (WJ || PJ) {
        const JJ = [`Unable to register library "${nJ}" with version "${ZJ}":`];
        return WJ && JJ.push(`library name "${nJ}" contains illegal characters (whitespace or "/")`), WJ && PJ && JJ.push("and"), PJ && JJ.push(`version name "${ZJ}" contains illegal characters (whitespace or "/")`), void EJ.warn(JJ.join(" "))
      }
      sZ(new eJ.g(`${nJ}-version`, (() => ({
        library: nJ,
        version: ZJ
      })), "VERSION"))
    }

    function pZ(JJ, ZJ) {
      if (null !== JJ && "function" !== typeof JJ) throw FZ.create("invalid-log-argument");
      (0, sJ.g)(JJ, ZJ)
    }

    function qZ(JJ) {
      (0, sJ.e)(JJ)
    }
    const jZ = "firebase-heartbeat-store";
    let IZ = null;

    function wZ() {
      return IZ || (IZ = function(JJ, ZJ) {
        let {
          blocked: cJ,
          upgrade: eJ,
          blocking: sJ,
          terminated: nJ
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const WJ = indexedDB.open(JJ, ZJ),
          PJ = gJ(WJ);
        return eJ && WJ.addEventListener("upgradeneeded", (JJ => {
          eJ(gJ(WJ.result), JJ.oldVersion, JJ.newVersion, gJ(WJ.transaction), JJ)
        })), cJ && WJ.addEventListener("blocked", (JJ => cJ(JJ.oldVersion, JJ.newVersion, JJ))), PJ.then((JJ => {
          nJ && JJ.addEventListener("close", (() => nJ())), sJ && JJ.addEventListener("versionchange", (JJ => sJ(JJ.oldVersion, JJ.newVersion, JJ)))
        })).catch((() => {})), PJ
      }("firebase-heartbeat-database", 1, {
        upgrade: (JJ, ZJ) => {
          if (0 === ZJ) JJ.createObjectStore(jZ)
        }
      }).catch((JJ => {
        throw FZ.create("idb-open", {
          originalErrorMessage: JJ.message
        })
      }))), IZ
    }
    async function LZ(JJ, ZJ) {
      try {
        const cJ = (await wZ()).transaction(jZ, "readwrite"),
          eJ = cJ.objectStore(jZ);
        await eJ.put(ZJ, AZ(JJ)), await cJ.done
      } catch (cJ) {
        if (cJ instanceof nJ.i) EJ.warn(cJ.message);
        else {
          const JJ = FZ.create("idb-set", {
            originalErrorMessage: null === cJ || void 0 === cJ ? void 0 : cJ.message
          });
          EJ.warn(JJ.message)
        }
      }
    }

    function AZ(JJ) {
      return `${JJ.name}!${JJ.options.appId}`
    }
    class bZ {
      constructor(JJ) {
        this.container = JJ, this._heartbeatsCache = null;
        const ZJ = this.container.getProvider("app").getImmediate();
        this.Nt = new HZ(ZJ), this._heartbeatsCachePromise = this.Nt.read().then((JJ => (this._heartbeatsCache = JJ, JJ)))
      }
      async triggerHeartbeat() {
        const JJ = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
          ZJ = EZ();
        if (null === this._heartbeatsCache && (this._heartbeatsCache = await this._heartbeatsCachePromise), this._heartbeatsCache.lastSentHeartbeatDate !== ZJ && !this._heartbeatsCache.heartbeats.some((JJ => JJ.date === ZJ))) return this._heartbeatsCache.heartbeats.push({
          date: ZJ,
          agent: JJ
        }), this._heartbeatsCache.heartbeats = this._heartbeatsCache.heartbeats.filter((JJ => {
          const ZJ = new Date(JJ.date).valueOf();
          return Date.now() - ZJ <= 2592e6
        })), this.Nt.overwrite(this._heartbeatsCache)
      }
      async getHeartbeatsHeader() {
        if (null === this._heartbeatsCache && await this._heartbeatsCachePromise, null === this._heartbeatsCache || 0 === this._heartbeatsCache.heartbeats.length) return "";
        const JJ = EZ(),
          {
            heartbeatsToSend: ZJ,
            unsentEntries: cJ
          } = function(JJ) {
            let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1024;
            const cJ = [];
            let eJ = JJ.slice();
            for (const sJ of JJ) {
              const JJ = cJ.find((JJ => JJ.agent === sJ.agent));
              if (JJ) {
                if (JJ.dates.push(sJ.date), aZ(cJ) > ZJ) {
                  JJ.dates.pop();
                  break
                }
              } else if (cJ.push({
                  agent: sJ.agent,
                  dates: [sJ.date]
                }), aZ(cJ) > ZJ) {
                cJ.pop();
                break
              }
              eJ = eJ.slice(1)
            }
            return {
              heartbeatsToSend: cJ,
              unsentEntries: eJ
            }
          }(this._heartbeatsCache.heartbeats),
          eJ = (0, nJ.q)(JSON.stringify({
            version: 2,
            heartbeats: ZJ
          }));
        return this._heartbeatsCache.lastSentHeartbeatDate = JJ, cJ.length > 0 ? (this._heartbeatsCache.heartbeats = cJ, await this.Nt.overwrite(this._heartbeatsCache)) : (this._heartbeatsCache.heartbeats = [], this.Nt.overwrite(this._heartbeatsCache)), eJ
      }
    }

    function EZ() {
      return (new Date).toISOString().substring(0, 10)
    }
    class HZ {
      constructor(JJ) {
        this.app = JJ, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
      }
      async runIndexedDBEnvironmentCheck() {
        return !!(0, nJ.ab)() && (0, nJ.mb)().then((() => !0)).catch((() => !1))
      }
      async read() {
        if (await this._canUseIndexedDBPromise) {
          return await async function(JJ) {
            try {
              const ZJ = await wZ();
              return await ZJ.transaction(jZ).objectStore(jZ).get(AZ(JJ))
            } catch (ZJ) {
              if (ZJ instanceof nJ.i) EJ.warn(ZJ.message);
              else {
                const JJ = FZ.create("idb-get", {
                  originalErrorMessage: null === ZJ || void 0 === ZJ ? void 0 : ZJ.message
                });
                EJ.warn(JJ.message)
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
      async overwrite(JJ) {
        var ZJ;
        if (await this._canUseIndexedDBPromise) {
          const cJ = await this.read();
          return LZ(this.app, {
            lastSentHeartbeatDate: null !== (ZJ = JJ.lastSentHeartbeatDate) && void 0 !== ZJ ? ZJ : cJ.lastSentHeartbeatDate,
            heartbeats: JJ.heartbeats
          })
        }
      }
      async add(JJ) {
        var ZJ;
        if (await this._canUseIndexedDBPromise) {
          const cJ = await this.read();
          return LZ(this.app, {
            lastSentHeartbeatDate: null !== (ZJ = JJ.lastSentHeartbeatDate) && void 0 !== ZJ ? ZJ : cJ.lastSentHeartbeatDate,
            heartbeats: [...cJ.heartbeats, ...JJ.heartbeats]
          })
        }
      }
    }

    function aZ(JJ) {
      return (0, nJ.q)(JSON.stringify({
        version: 2,
        heartbeats: JJ
      })).length
    }
    var vZ;
    vZ = "", sZ(new eJ.g("platform-logger", (JJ => new LJ(JJ)), "PRIVATE")), sZ(new eJ.g("heartbeat", (JJ => new bZ(JJ)), "PRIVATE")), gZ(AJ, bJ, vZ), gZ(AJ, bJ, "esm2017"), gZ("fire-js", "")
  },
  42486: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => PJ,
      g: () => sJ
    });
    var eJ = cJ(42493);
    class sJ {
      constructor(JJ, ZJ, cJ) {
        this.name = JJ, this.instanceFactory = ZJ, this.type = cJ, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
      }
      setInstantiationMode(JJ) {
        return this.instantiationMode = JJ, this
      }
      setMultipleInstances(JJ) {
        return this.multipleInstances = JJ, this
      }
      setServiceProps(JJ) {
        return this.serviceProps = JJ, this
      }
      setInstanceCreatedCallback(JJ) {
        return this.onInstanceCreated = JJ, this
      }
    }
    const nJ = "[DEFAULT]";
    class WJ {
      constructor(JJ, ZJ) {
        this.name = JJ, this.container = ZJ, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
      }
      get(JJ) {
        const ZJ = this.normalizeInstanceIdentifier(JJ);
        if (!this.instancesDeferred.has(ZJ)) {
          const JJ = new eJ.d;
          if (this.instancesDeferred.set(ZJ, JJ), this.isInitialized(ZJ) || this.shouldAutoInitialize()) try {
            const cJ = this.getOrInitializeService({
              instanceIdentifier: ZJ
            });
            cJ && JJ.resolve(cJ)
          } catch (cJ) {}
        }
        return this.instancesDeferred.get(ZJ).promise
      }
      getImmediate(JJ) {
        var ZJ;
        const cJ = this.normalizeInstanceIdentifier(null === JJ || void 0 === JJ ? void 0 : JJ.identifier),
          eJ = null !== (ZJ = null === JJ || void 0 === JJ ? void 0 : JJ.optional) && void 0 !== ZJ && ZJ;
        if (!this.isInitialized(cJ) && !this.shouldAutoInitialize()) {
          if (eJ) return null;
          throw Error(`Service ${this.name} is not available`)
        }
        try {
          return this.getOrInitializeService({
            instanceIdentifier: cJ
          })
        } catch (sJ) {
          if (eJ) return null;
          throw sJ
        }
      }
      getComponent() {
        return this.component
      }
      setComponent(JJ) {
        if (JJ.name !== this.name) throw Error(`Mismatching Component ${JJ.name} for Provider ${this.name}.`);
        if (this.component) throw Error(`Component for ${this.name} has already been provided`);
        if (this.component = JJ, this.shouldAutoInitialize()) {
          if (function(JJ) {
              return "EAGER" === JJ.instantiationMode
            }(JJ)) try {
            this.getOrInitializeService({
              instanceIdentifier: nJ
            })
          } catch (ZJ) {}
          for (const [JJ, cJ] of this.instancesDeferred.entries()) {
            const eJ = this.normalizeInstanceIdentifier(JJ);
            try {
              const JJ = this.getOrInitializeService({
                instanceIdentifier: eJ
              });
              cJ.resolve(JJ)
            } catch (ZJ) {}
          }
        }
      }
      clearInstance() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nJ;
        this.instancesDeferred.delete(JJ), this.instancesOptions.delete(JJ), this.instances.delete(JJ)
      }
      async delete() {
        const JJ = Array.from(this.instances.values());
        await Promise.all([...JJ.filter((JJ => "INTERNAL" in JJ)).map((JJ => JJ.INTERNAL.delete())), ...JJ.filter((JJ => "_delete" in JJ)).map((JJ => JJ._delete()))])
      }
      isComponentSet() {
        return null != this.component
      }
      isInitialized() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nJ;
        return this.instances.has(JJ)
      }
      getOptions() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nJ;
        return this.instancesOptions.get(JJ) || {}
      }
      initialize() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const {
          options: ZJ = {}
        } = JJ, cJ = this.normalizeInstanceIdentifier(JJ.instanceIdentifier);
        if (this.isInitialized(cJ)) throw Error(`${this.name}(${cJ}) has already been initialized`);
        if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
        const eJ = this.getOrInitializeService({
          instanceIdentifier: cJ,
          options: ZJ
        });
        for (const [sJ, nJ] of this.instancesDeferred.entries()) {
          cJ === this.normalizeInstanceIdentifier(sJ) && nJ.resolve(eJ)
        }
        return eJ
      }
      Xh(JJ, ZJ) {
        var cJ;
        const eJ = this.normalizeInstanceIdentifier(ZJ),
          sJ = null !== (cJ = this.onInitCallbacks.get(eJ)) && void 0 !== cJ ? cJ : new Set;
        sJ.add(JJ), this.onInitCallbacks.set(eJ, sJ);
        const nJ = this.instances.get(eJ);
        return nJ && JJ(nJ, eJ), () => {
          sJ.delete(JJ)
        }
      }
      invokeOnInitCallbacks(JJ, ZJ) {
        const cJ = this.onInitCallbacks.get(ZJ);
        if (cJ)
          for (const sJ of cJ) try {
            sJ(JJ, ZJ)
          } catch (eJ) {}
      }
      getOrInitializeService(JJ) {
        let {
          instanceIdentifier: ZJ,
          options: cJ = {}
        } = JJ, eJ = this.instances.get(ZJ);
        if (!eJ && this.component && (eJ = this.component.instanceFactory(this.container, {
            instanceIdentifier: (sJ = ZJ, sJ === nJ ? void 0 : sJ),
            options: cJ
          }), this.instances.set(ZJ, eJ), this.instancesOptions.set(ZJ, cJ), this.invokeOnInitCallbacks(eJ, ZJ), this.component.onInstanceCreated)) try {
          this.component.onInstanceCreated(this.container, ZJ, eJ)
        } catch (WJ) {}
        var sJ;
        return eJ || null
      }
      normalizeInstanceIdentifier() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nJ;
        return this.component ? this.component.multipleInstances ? JJ : nJ : JJ
      }
      shouldAutoInitialize() {
        return !!this.component && "EXPLICIT" !== this.component.instantiationMode
      }
    }
    class PJ {
      constructor(JJ) {
        this.name = JJ, this.providers = new Map
      }
      aY(JJ) {
        const ZJ = this.getProvider(JJ.name);
        if (ZJ.isComponentSet()) throw new Error(`Component ${JJ.name} has already been registered with ${this.name}`);
        ZJ.setComponent(JJ)
      }
      addOrOverwriteComponent(JJ) {
        this.getProvider(JJ.name).isComponentSet() && this.providers.delete(JJ.name), this.aY(JJ)
      }
      getProvider(JJ) {
        if (this.providers.has(JJ)) return this.providers.get(JJ);
        const ZJ = new WJ(JJ, this);
        return this.providers.set(JJ, ZJ), ZJ
      }
      getProviders() {
        return Array.from(this.providers.values())
      }
    }
  },
  42502: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => sJ,
      d: () => FJ,
      e: () => iJ,
      g: () => hJ
    });
    const eJ = [];
    var sJ;
    ! function(JJ) {
      JJ[JJ.DEBUG = 0] = "DEBUG", JJ[JJ.VERBOSE = 1] = "VERBOSE", JJ[JJ.INFO = 2] = "INFO", JJ[JJ.WARN = 3] = "WARN", JJ[JJ.ERROR = 4] = "ERROR", JJ[JJ.SILENT = 5] = "SILENT"
    }(sJ || (sJ = {}));
    const nJ = {
        debug: sJ.DEBUG,
        verbose: sJ.VERBOSE,
        info: sJ.INFO,
        warn: sJ.WARN,
        error: sJ.ERROR,
        silent: sJ.SILENT
      },
      WJ = sJ.INFO,
      PJ = {
        [sJ.DEBUG]: "log",
        [sJ.VERBOSE]: "log",
        [sJ.INFO]: "info",
        [sJ.WARN]: "warn",
        [sJ.ERROR]: "error"
      },
      xJ = function(JJ, ZJ) {
        if (ZJ < JJ.logLevel) return;
        const cJ = (new Date).toISOString(),
          eJ = PJ[ZJ];
        if (!eJ) throw new Error(`Attempted to log a message with an invalid logType (value: ${ZJ})`);
        for (var sJ = arguments.length, nJ = new Array(sJ > 2 ? sJ - 2 : 0), WJ = 2; WJ < sJ; WJ++) nJ[WJ - 2] = arguments[WJ];
        console[eJ](`[${cJ}]  ${JJ.name}:`, ...nJ)
      };
    class FJ {
      constructor(JJ) {
        this.name = JJ, this._logLevel = WJ, this._logHandler = xJ, this._userLogHandler = null, eJ.push(this)
      }
      get logLevel() {
        return this._logLevel
      }
      set logLevel(JJ) {
        if (!(JJ in sJ)) throw new TypeError(`Invalid value "${JJ}" assigned to \`logLevel\``);
        this._logLevel = JJ
      }
      setLogLevel(JJ) {
        this._logLevel = "string" === typeof JJ ? nJ[JJ] : JJ
      }
      get logHandler() {
        return this._logHandler
      }
      set logHandler(JJ) {
        if ("function" !== typeof JJ) throw new TypeError("Value assigned to `logHandler` must be a function");
        this._logHandler = JJ
      }
      get userLogHandler() {
        return this._userLogHandler
      }
      set userLogHandler(JJ) {
        this._userLogHandler = JJ
      }
      debug() {
        for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
        this._userLogHandler && this._userLogHandler(this, sJ.DEBUG, ...ZJ), this._logHandler(this, sJ.DEBUG, ...ZJ)
      }
      log() {
        for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
        this._userLogHandler && this._userLogHandler(this, sJ.VERBOSE, ...ZJ), this._logHandler(this, sJ.VERBOSE, ...ZJ)
      }
      info() {
        for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
        this._userLogHandler && this._userLogHandler(this, sJ.INFO, ...ZJ), this._logHandler(this, sJ.INFO, ...ZJ)
      }
      warn() {
        for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
        this._userLogHandler && this._userLogHandler(this, sJ.WARN, ...ZJ), this._logHandler(this, sJ.WARN, ...ZJ)
      }
      error() {
        for (var JJ = arguments.length, ZJ = new Array(JJ), cJ = 0; cJ < JJ; cJ++) ZJ[cJ] = arguments[cJ];
        this._userLogHandler && this._userLogHandler(this, sJ.ERROR, ...ZJ), this._logHandler(this, sJ.ERROR, ...ZJ)
      }
    }

    function iJ(JJ) {
      eJ.forEach((ZJ => {
        ZJ.setLogLevel(JJ)
      }))
    }

    function hJ(JJ, ZJ) {
      for (const cJ of eJ) {
        let eJ = null;
        ZJ && ZJ.level && (eJ = nJ[ZJ.level]), cJ.userLogHandler = null === JJ ? null : function(ZJ, cJ) {
          for (var nJ = arguments.length, WJ = new Array(nJ > 2 ? nJ - 2 : 0), PJ = 2; PJ < nJ; PJ++) WJ[PJ - 2] = arguments[PJ];
          const xJ = WJ.map((JJ => {
            if (null == JJ) return null;
            if ("string" === typeof JJ) return JJ;
            if ("number" === typeof JJ || "boolean" === typeof JJ) return JJ.toString();
            if (JJ instanceof Error) return JJ.message;
            try {
              return JSON.stringify(JJ)
            } catch (ZJ) {
              return null
            }
          })).filter((JJ => JJ)).join(" ");
          cJ >= (null !== eJ && void 0 !== eJ ? eJ : ZJ.logLevel) && JJ({
            level: sJ[cJ].toLowerCase(),
            message: xJ,
            args: WJ,
            type: ZJ.name
          })
        }
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);