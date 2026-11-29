/*! For license information please see rsoc6a.304.48df63d9.chunk.js.LICENSE.txt */
export const id = 304;
export const ids = [304];
export const modules = {
  42497: (XX, RX, CX) => {
    CX.d(RX, {
      B: () => JX,
      D: () => MX,
      F: () => dX,
      I: () => cX,
      M: () => hX,
      Q: () => qX,
      T: () => GX,
      W: () => eX,
      _: () => ZX,
      ab: () => QX,
      db: () => TX,
      e: () => PX,
      g: () => zX,
      gb: () => NX,
      i: () => SX,
      ib: () => bX,
      kb: () => VX,
      l: () => jX,
      mb: () => BX,
      p: () => oX,
      pb: () => uX,
      r: () => AX,
      v: () => KX,
      z: () => UX
    });
    const fX = function(XX) {
        const RX = [];
        let CX = 0;
        for (let fX = 0; fX < XX.length; fX++) {
          let aX = XX.charCodeAt(fX);
          aX < 128 ? RX[CX++] = aX : aX < 2048 ? (RX[CX++] = aX >> 6 | 192, RX[CX++] = 63 & aX | 128) : 55296 === (64512 & aX) && fX + 1 < XX.length && 56320 === (64512 & XX.charCodeAt(fX + 1)) ? (aX = 65536 + ((1023 & aX) << 10) + (1023 & XX.charCodeAt(++fX)), RX[CX++] = aX >> 18 | 240, RX[CX++] = aX >> 12 & 63 | 128, RX[CX++] = aX >> 6 & 63 | 128, RX[CX++] = 63 & aX | 128) : (RX[CX++] = aX >> 12 | 224, RX[CX++] = aX >> 6 & 63 | 128, RX[CX++] = 63 & aX | 128)
        }
        return RX
      },
      aX = {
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
        encodeByteArray(XX, RX) {
          if (!Array.isArray(XX)) throw Error("encodeByteArray takes an array as a parameter");
          this.init_();
          const CX = RX ? this.byteToCharMapWebSafe_ : this.byteToCharMap_,
            fX = [];
          for (let aX = 0; aX < XX.length; aX += 3) {
            const RX = XX[aX],
              nX = aX + 1 < XX.length,
              AX = nX ? XX[aX + 1] : 0,
              oX = aX + 2 < XX.length,
              iX = oX ? XX[aX + 2] : 0,
              LX = RX >> 2,
              cX = (3 & RX) << 4 | AX >> 4;
            let dX = (15 & AX) << 2 | iX >> 6,
              hX = 63 & iX;
            oX || (hX = 64, nX || (dX = 64)), fX.push(CX[LX], CX[cX], CX[dX], CX[hX])
          }
          return fX.join("")
        },
        encodeString(XX, RX) {
          return this.HAS_NATIVE_SUPPORT && !RX ? btoa(XX) : this.encodeByteArray(fX(XX), RX)
        },
        decodeString(XX, RX) {
          return this.HAS_NATIVE_SUPPORT && !RX ? atob(XX) : function(XX) {
            const RX = [];
            let CX = 0,
              fX = 0;
            for (; CX < XX.length;) {
              const aX = XX[CX++];
              if (aX < 128) RX[fX++] = String.fromCharCode(aX);
              else if (aX > 191 && aX < 224) {
                const nX = XX[CX++];
                RX[fX++] = String.fromCharCode((31 & aX) << 6 | 63 & nX)
              } else if (aX > 239 && aX < 365) {
                const nX = ((7 & aX) << 18 | (63 & XX[CX++]) << 12 | (63 & XX[CX++]) << 6 | 63 & XX[CX++]) - 65536;
                RX[fX++] = String.fromCharCode(55296 + (nX >> 10)), RX[fX++] = String.fromCharCode(56320 + (1023 & nX))
              } else {
                const nX = XX[CX++],
                  AX = XX[CX++];
                RX[fX++] = String.fromCharCode((15 & aX) << 12 | (63 & nX) << 6 | 63 & AX)
              }
            }
            return RX.join("")
          }(this.decodeStringToByteArray(XX, RX))
        },
        decodeStringToByteArray(XX, RX) {
          this.init_();
          const CX = RX ? this.charToByteMapWebSafe_ : this.charToByteMap_,
            fX = [];
          for (let aX = 0; aX < XX.length;) {
            const RX = CX[XX.charAt(aX++)],
              AX = aX < XX.length ? CX[XX.charAt(aX)] : 0;
            ++aX;
            const oX = aX < XX.length ? CX[XX.charAt(aX)] : 64;
            ++aX;
            const iX = aX < XX.length ? CX[XX.charAt(aX)] : 64;
            if (++aX, null == RX || null == AX || null == oX || null == iX) throw new nX;
            const LX = RX << 2 | AX >> 4;
            if (fX.push(LX), 64 !== oX) {
              const XX = AX << 4 & 240 | oX >> 2;
              if (fX.push(XX), 64 !== iX) {
                const XX = oX << 6 & 192 | iX;
                fX.push(XX)
              }
            }
          }
          return fX
        },
        init_() {
          if (!this.byteToCharMap_) {
            this.byteToCharMap_ = {}, this.charToByteMap_ = {}, this.byteToCharMapWebSafe_ = {}, this.charToByteMapWebSafe_ = {};
            for (let XX = 0; XX < this.ENCODED_VALS.length; XX++) this.byteToCharMap_[XX] = this.ENCODED_VALS.charAt(XX), this.charToByteMap_[this.byteToCharMap_[XX]] = XX, this.byteToCharMapWebSafe_[XX] = this.ENCODED_VALS_WEBSAFE.charAt(XX), this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[XX]] = XX, XX >= this.ENCODED_VALS_BASE.length && (this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(XX)] = XX, this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(XX)] = XX)
          }
        }
      };
    class nX extends Error {
      constructor() {
        super(...arguments), this.name = "DecodeBase64StringError"
      }
    }
    const AX = function(XX) {
        return function(XX) {
          const RX = fX(XX);
          return aX.encodeByteArray(RX, !0)
        }(XX).replace(/\./g, "")
      },
      oX = function(XX) {
        try {
          return aX.decodeString(XX, !0)
        } catch (RX) {
          console.error("base64Decode failed: ", RX)
        }
        return null
      };
    const iX = () => function() {
        if ("undefined" !== typeof self) return self;
        if ("undefined" !== typeof window) return window;
        if ("undefined" !== typeof CX.g) return CX.g;
        throw new Error("Unable to locate global object.")
      }().__FIREBASE_DEFAULTS__,
      LX = () => {
        try {
          return iX() || (() => {
            if ("undefined" === typeof process) return
          })() || (() => {
            if ("undefined" === typeof document) return;
            let XX;
            try {
              XX = document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)
            } catch (CX) {
              return
            }
            const RX = XX && oX(XX[1]);
            return RX && JSON.parse(RX)
          })()
        } catch (XX) {
          return void console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${XX}`)
        }
      },
      cX = XX => {
        var RX, CX;
        return null === (CX = null === (RX = LX()) || void 0 === RX ? void 0 : RX.emulatorHosts) || void 0 === CX ? void 0 : CX[XX]
      },
      dX = () => {
        var XX;
        return null === (XX = LX()) || void 0 === XX ? void 0 : XX.config
      },
      hX = XX => {
        var RX;
        return null === (RX = LX()) || void 0 === RX ? void 0 : RX[`_${XX}`]
      };
    class PX {
      constructor() {
        this.reject = () => {}, this.resolve = () => {}, this.promise = new Promise(((XX, RX) => {
          this.resolve = XX, this.reject = RX
        }))
      }
      wrapCallback(XX) {
        return (RX, CX) => {
          RX ? this.reject(RX) : this.resolve(CX), "function" === typeof XX && (this.promise.catch((() => {})), 1 === XX.length ? XX(RX) : XX(RX, CX))
        }
      }
    }

    function GX() {
      return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
    }

    function NX() {
      return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(GX())
    }

    function eX() {
      const XX = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
      return "object" === typeof XX && void 0 !== XX.id
    }

    function bX() {
      return "object" === typeof navigator && "ReactNative" === navigator.product
    }

    function QX() {
      const XX = GX();
      return XX.indexOf("MSIE ") >= 0 || XX.indexOf("Trident/") >= 0
    }

    function TX() {
      try {
        return "object" === typeof indexedDB
      } catch (XX) {
        return !1
      }
    }

    function uX() {
      return new Promise(((XX, RX) => {
        try {
          let CX = !0;
          const fX = "validate-browser-context-for-indexeddb-analytics-module",
            aX = self.indexedDB.open(fX);
          aX.onsuccess = () => {
            aX.result.close(), CX || self.indexedDB.deleteDatabase(fX), XX(!0)
          }, aX.onupgradeneeded = () => {
            CX = !1
          }, aX.onerror = () => {
            var XX;
            RX((null === (XX = aX.error) || void 0 === XX ? void 0 : XX.message) || "")
          }
        } catch (CX) {
          RX(CX)
        }
      }))
    }

    function jX() {
      return !("undefined" === typeof navigator || !navigator.cookieEnabled)
    }
    class SX extends Error {
      constructor(XX, RX, CX) {
        super(RX), this.code = XX, this.customData = CX, this.name = "FirebaseError", Object.setPrototypeOf(this, SX.prototype), Error.captureStackTrace && Error.captureStackTrace(this, zX.prototype.create)
      }
    }
    class zX {
      constructor(XX, RX, CX) {
        this.service = XX, this.serviceName = RX, this.errors = CX
      }
      create(XX) {
        const RX = (arguments.length <= 1 ? void 0 : arguments[1]) || {},
          CX = `${this.service}/${XX}`,
          fX = this.errors[XX],
          aX = fX ? function(XX, RX) {
            return XX.replace(WX, ((XX, CX) => {
              const fX = RX[CX];
              return null != fX ? String(fX) : `<${CX}?>`
            }))
          }(fX, RX) : "Error",
          nX = `${this.serviceName}: ${aX} (${CX}).`;
        return new SX(CX, nX, RX)
      }
    }
    const WX = /\{\$([^}]+)}/g;

    function ZX(XX) {
      for (const RX in XX)
        if (Object.prototype.hasOwnProperty.call(XX, RX)) return !1;
      return !0
    }

    function JX(XX, RX) {
      if (XX === RX) return !0;
      const CX = Object.keys(XX),
        fX = Object.keys(RX);
      for (const aX of CX) {
        if (!fX.includes(aX)) return !1;
        const CX = XX[aX],
          nX = RX[aX];
        if (pX(CX) && pX(nX)) {
          if (!JX(CX, nX)) return !1
        } else if (CX !== nX) return !1
      }
      for (const aX of fX)
        if (!CX.includes(aX)) return !1;
      return !0
    }

    function pX(XX) {
      return null !== XX && "object" === typeof XX
    }

    function BX(XX) {
      const RX = [];
      for (const [CX, fX] of Object.entries(XX)) Array.isArray(fX) ? fX.forEach((XX => {
        RX.push(encodeURIComponent(CX) + "=" + encodeURIComponent(XX))
      })) : RX.push(encodeURIComponent(CX) + "=" + encodeURIComponent(fX));
      return RX.length ? "&" + RX.join("&") : ""
    }

    function VX(XX) {
      const RX = {};
      return XX.replace(/^\?/, "").split("&").forEach((XX => {
        if (XX) {
          const [CX, fX] = XX.split("=");
          RX[decodeURIComponent(CX)] = decodeURIComponent(fX)
        }
      })), RX
    }

    function MX(XX) {
      const RX = XX.indexOf("?");
      if (!RX) return "";
      const CX = XX.indexOf("#", RX);
      return XX.substring(RX, CX > 0 ? CX : void 0)
    }

    function UX(XX, RX) {
      const CX = new FX(XX, RX);
      return CX.subscribe.bind(CX)
    }
    class FX {
      constructor(XX, RX) {
        this.observers = [], this.unsubscribes = [], this.observerCount = 0, this.task = Promise.resolve(), this.finalized = !1, this.onNoObservers = RX, this.task.then((() => {
          XX(this)
        })).catch((XX => {
          this.error(XX)
        }))
      }
      next(XX) {
        this.forEachObserver((RX => {
          RX.next(XX)
        }))
      }
      error(XX) {
        this.forEachObserver((RX => {
          RX.error(XX)
        })), this.close(XX)
      }
      complete() {
        this.forEachObserver((XX => {
          XX.complete()
        })), this.close()
      }
      subscribe(XX, RX, CX) {
        let fX;
        if (void 0 === XX && void 0 === RX && void 0 === CX) throw new Error("Missing Observer.");
        fX = function(XX, RX) {
          if ("object" !== typeof XX || null === XX) return !1;
          for (const CX of RX)
            if (CX in XX && "function" === typeof XX[CX]) return !0;
          return !1
        }(XX, ["next", "error", "complete"]) ? XX : {
          next: XX,
          error: RX,
          complete: CX
        }, void 0 === fX.next && (fX.next = xX), void 0 === fX.error && (fX.error = xX), void 0 === fX.complete && (fX.complete = xX);
        const aX = this.unsubscribeOne.bind(this, this.observers.length);
        return this.finalized && this.task.then((() => {
          try {
            this.finalError ? fX.error(this.finalError) : fX.complete()
          } catch (XX) {}
        })), this.observers.push(fX), aX
      }
      unsubscribeOne(XX) {
        void 0 !== this.observers && void 0 !== this.observers[XX] && (delete this.observers[XX], this.observerCount -= 1, 0 === this.observerCount && void 0 !== this.onNoObservers && this.onNoObservers(this))
      }
      forEachObserver(XX) {
        if (!this.finalized)
          for (let RX = 0; RX < this.observers.length; RX++) this.sendOne(RX, XX)
      }
      sendOne(XX, RX) {
        this.task.then((() => {
          if (void 0 !== this.observers && void 0 !== this.observers[XX]) try {
            RX(this.observers[XX])
          } catch (CX) {
            "undefined" !== typeof console && console.error && console.error(CX)
          }
        }))
      }
      close(XX) {
        this.finalized || (this.finalized = !0, void 0 !== XX && (this.finalError = XX), this.task.then((() => {
          this.observers = void 0, this.onNoObservers = void 0
        })))
      }
    }

    function xX() {}
    const yX = 1e3,
      kX = 2,
      mX = 144e5,
      vX = .5;

    function KX(XX) {
      let RX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kX;
      const CX = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yX) * Math.pow(RX, XX),
        fX = Math.round(vX * CX * (Math.random() - .5) * 2);
      return Math.min(mX, CX + fX)
    }

    function qX(XX) {
      return XX && XX._delegate ? XX._delegate : XX
    }
  },
  42486: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX.i,
      f: () => dR,
      j: () => tX,
      m: () => CR,
      n: () => fR,
      o: () => XR,
      q: () => oR,
      t: () => RR,
      x: () => nR,
      z: () => aR,
      C: () => AR,
      F: () => NR,
      M: () => PR,
      I: () => GR,
      Q: () => hR,
      T: () => bR,
      X: () => eR,
      _: () => QR
    });
    var fX = CX(42491),
      aX = CX(42502),
      nX = CX(42497);
    let AX, oX;
    const iX = new WeakMap,
      LX = new WeakMap,
      cX = new WeakMap,
      dX = new WeakMap,
      hX = new WeakMap;
    let PX = {
      get(XX, RX, CX) {
        if (XX instanceof IDBTransaction) {
          if ("done" === RX) return LX.get(XX);
          if ("objectStoreNames" === RX) return XX.objectStoreNames || cX.get(XX);
          if ("store" === RX) return CX.objectStoreNames[1] ? void 0 : CX.objectStore(CX.objectStoreNames[0])
        }
        return eX(XX[RX])
      },
      set: (XX, RX, CX) => (XX[RX] = CX, !0),
      has: (XX, RX) => XX instanceof IDBTransaction && ("done" === RX || "store" === RX) || RX in XX
    };

    function GX(XX) {
      return XX !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (oX || (oX = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(XX) ? function() {
        for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
        return XX.apply(bX(this), CX), eX(iX.get(this))
      } : function() {
        for (var RX = arguments.length, CX = new Array(RX), fX = 0; fX < RX; fX++) CX[fX] = arguments[fX];
        return eX(XX.apply(bX(this), CX))
      } : function(RX) {
        for (var CX = arguments.length, fX = new Array(CX > 1 ? CX - 1 : 0), aX = 1; aX < CX; aX++) fX[aX - 1] = arguments[aX];
        const nX = XX.call(bX(this), RX, ...fX);
        return cX.set(nX, RX.sort ? RX.sort() : [RX]), eX(nX)
      }
    }

    function NX(XX) {
      return "function" === typeof XX ? GX(XX) : (XX instanceof IDBTransaction && function(XX) {
        if (LX.has(XX)) return;
        const RX = new Promise(((RX, CX) => {
          const fX = () => {
              XX.removeEventListener("complete", aX), XX.removeEventListener("error", nX), XX.removeEventListener("abort", nX)
            },
            aX = () => {
              RX(), fX()
            },
            nX = () => {
              CX(XX.error || new DOMException("AbortError", "AbortError")), fX()
            };
          XX.addEventListener("complete", aX), XX.addEventListener("error", nX), XX.addEventListener("abort", nX)
        }));
        LX.set(XX, RX)
      }(XX), RX = XX, (AX || (AX = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((XX => RX instanceof XX)) ? new Proxy(XX, PX) : XX);
      var RX
    }

    function eX(XX) {
      if (XX instanceof IDBRequest) return function(XX) {
        const RX = new Promise(((RX, CX) => {
          const fX = () => {
              XX.removeEventListener("success", aX), XX.removeEventListener("error", nX)
            },
            aX = () => {
              RX(eX(XX.result)), fX()
            },
            nX = () => {
              CX(XX.error), fX()
            };
          XX.addEventListener("success", aX), XX.addEventListener("error", nX)
        }));
        return RX.then((RX => {
          RX instanceof IDBCursor && iX.set(RX, XX)
        })).catch((() => {})), hX.set(RX, XX), RX
      }(XX);
      if (dX.has(XX)) return dX.get(XX);
      const RX = NX(XX);
      return RX !== XX && (dX.set(XX, RX), hX.set(RX, XX)), RX
    }
    const bX = XX => hX.get(XX);
    const QX = ["get", "getKey", "getAll", "getAllKeys", "count"],
      TX = ["put", "add", "delete", "clear"],
      uX = new Map;

    function jX(XX, RX) {
      if (!(XX instanceof IDBDatabase) || RX in XX || "string" !== typeof RX) return;
      if (uX.get(RX)) return uX.get(RX);
      const CX = RX.replace(/FromIndex$/, ""),
        fX = RX !== CX,
        aX = TX.includes(CX);
      if (!(CX in (fX ? IDBIndex : IDBObjectStore).prototype) || !aX && !QX.includes(CX)) return;
      const nX = async function(XX) {
        const RX = this.transaction(XX, aX ? "readwrite" : "readonly");
        let nX = RX.store;
        for (var AX = arguments.length, oX = new Array(AX > 1 ? AX - 1 : 0), iX = 1; iX < AX; iX++) oX[iX - 1] = arguments[iX];
        return fX && (nX = nX.index(oX.shift())), (await Promise.all([nX[CX](...oX), aX && RX.done]))[0]
      };
      return uX.set(RX, nX), nX
    }
    PX = (XX => ({
      ...XX,
      get: (RX, CX, fX) => jX(RX, CX) || XX.get(RX, CX, fX),
      has: (RX, CX) => !!jX(RX, CX) || XX.has(RX, CX)
    }))(PX);
    class SX {
      constructor(XX) {
        this.container = XX
      }
      getPlatformInfoString() {
        return this.container.getProviders().map((XX => {
          if (function(XX) {
              const RX = XX.getComponent();
              return "VERSION" === (null === RX || void 0 === RX ? void 0 : RX.type)
            }(XX)) {
            const RX = XX.getImmediate();
            return `${RX.library}/${RX.version}`
          }
          return null
        })).filter((XX => XX)).join(" ")
      }
    }
    const zX = "@firebase/app",
      WX = "0.9.13",
      ZX = new aX.g("@firebase/app"),
      JX = "@firebase/app-compat",
      pX = "@firebase/analytics-compat",
      BX = "@firebase/analytics",
      VX = "@firebase/app-check-compat",
      MX = "@firebase/app-check",
      UX = "@firebase/auth",
      FX = "@firebase/auth-compat",
      xX = "@firebase/database",
      yX = "@firebase/database-compat",
      kX = "@firebase/functions",
      mX = "@firebase/functions-compat",
      vX = "@firebase/installations",
      KX = "@firebase/installations-compat",
      qX = "@firebase/messaging",
      lX = "@firebase/messaging-compat",
      YX = "@firebase/performance",
      DX = "@firebase/performance-compat",
      IX = "@firebase/remote-config",
      wX = "@firebase/remote-config-compat",
      HX = "@firebase/storage",
      sX = "@firebase/storage-compat",
      OX = "@firebase/firestore",
      gX = "@firebase/firestore-compat",
      EX = "firebase",
      tX = "[DEFAULT]",
      rX = {
        [zX]: "fire-core",
        [JX]: "fire-core-compat",
        [BX]: "fire-analytics",
        [pX]: "fire-analytics-compat",
        [MX]: "fire-app-check",
        [VX]: "fire-app-check-compat",
        [UX]: "fire-auth",
        [FX]: "fire-auth-compat",
        [xX]: "fire-rtdb",
        [yX]: "fire-rtdb-compat",
        [kX]: "fire-fn",
        [mX]: "fire-fn-compat",
        [vX]: "fire-iid",
        [KX]: "fire-iid-compat",
        [qX]: "fire-fcm",
        [lX]: "fire-fcm-compat",
        [YX]: "fire-perf",
        [DX]: "fire-perf-compat",
        [IX]: "fire-rc",
        [wX]: "fire-rc-compat",
        [HX]: "fire-gcs",
        [sX]: "fire-gcs-compat",
        [OX]: "fire-fst",
        [gX]: "fire-fst-compat",
        "fire-js": "fire-js",
        [EX]: "fire-js-all"
      },
      XR = new Map,
      RR = new Map;

    function CR(XX, RX) {
      try {
        XX.container.Uy(RX)
      } catch (CX) {
        ZX.debug(`Component ${RX.name} failed to register with FirebaseApp ${XX.name}`, CX)
      }
    }

    function fR(XX, RX) {
      XX.container.addOrOverwriteComponent(RX)
    }

    function aR(XX) {
      const RX = XX.name;
      if (RR.has(RX)) return ZX.debug(`There were multiple attempts to register component ${RX}.`), !1;
      RR.set(RX, XX);
      for (const CX of XR.values()) CR(CX, XX);
      return !0
    }

    function nR(XX, RX) {
      const CX = XX.container.getProvider("heartbeat").getImmediate({
        optional: !0
      });
      return CX && CX.triggerHeartbeat(), XX.container.getProvider(RX)
    }

    function AR(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tX;
      nR(XX, RX).clearInstance(CX)
    }

    function oR() {
      RR.clear()
    }
    const iR = {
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
      LR = new nX.g("app", "Firebase", iR);
    class cR {
      constructor(XX, RX, CX) {
        this._isDeleted = !1, this._options = Object.assign({}, XX), this._config = Object.assign({}, RX), this._name = RX.name, this._automaticDataCollectionEnabled = RX.automaticDataCollectionEnabled, this._container = CX, this.container.Uy(new fX.h("app", (() => this), "PUBLIC"))
      }
      get automaticDataCollectionEnabled() {
        return this.checkDestroyed(), this._automaticDataCollectionEnabled
      }
      set automaticDataCollectionEnabled(XX) {
        this.checkDestroyed(), this._automaticDataCollectionEnabled = XX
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
      set isDeleted(XX) {
        this._isDeleted = XX
      }
      checkDestroyed() {
        if (this.isDeleted) throw LR.create("app-deleted", {
          appName: this._name
        })
      }
    }
    const dR = "9.23.0";

    function hR(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        CX = XX;
      if ("object" !== typeof RX) {
        RX = {
          name: RX
        }
      }
      const aX = Object.assign({
          name: tX,
          automaticDataCollectionEnabled: !1
        }, RX),
        AX = aX.name;
      if ("string" !== typeof AX || !AX) throw LR.create("bad-app-name", {
        appName: String(AX)
      });
      if (CX || (CX = (0, nX.F)()), !CX) throw LR.create("no-options");
      const oX = XR.get(AX);
      if (oX) {
        if ((0, nX.B)(CX, oX.options) && (0, nX.B)(aX, oX.config)) return oX;
        throw LR.create("duplicate-app", {
          appName: AX
        })
      }
      const iX = new fX.d(AX);
      for (const fX of RR.values()) iX.Uy(fX);
      const LX = new cR(CX, aX, iX);
      return XR.set(AX, LX), LX
    }

    function PR() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tX;
      const RX = XR.get(XX);
      if (!RX && XX === tX && (0, nX.F)()) return hR();
      if (!RX) throw LR.create("no-app", {
        appName: XX
      });
      return RX
    }

    function GR() {
      return Array.from(XR.values())
    }
    async function NR(XX) {
      const RX = XX.name;
      XR.has(RX) && (XR.delete(RX), await Promise.all(XX.container.getProviders().map((XX => XX.delete()))), XX.isDeleted = !0)
    }

    function eR(XX, RX, CX) {
      var aX;
      let nX = null !== (aX = rX[XX]) && void 0 !== aX ? aX : XX;
      CX && (nX += `-${CX}`);
      const AX = nX.match(/\s|\//),
        oX = RX.match(/\s|\//);
      if (AX || oX) {
        const XX = [`Unable to register library "${nX}" with version "${RX}":`];
        return AX && XX.push(`library name "${nX}" contains illegal characters (whitespace or "/")`), AX && oX && XX.push("and"), oX && XX.push(`version name "${RX}" contains illegal characters (whitespace or "/")`), void ZX.warn(XX.join(" "))
      }
      aR(new fX.h(`${nX}-version`, (() => ({
        library: nX,
        version: RX
      })), "VERSION"))
    }

    function bR(XX, RX) {
      if (null !== XX && "function" !== typeof XX) throw LR.create("invalid-log-argument");
      (0, aX.k)(XX, RX)
    }

    function QR(XX) {
      (0, aX.h)(XX)
    }
    const TR = "firebase-heartbeat-store";
    let uR = null;

    function jR() {
      return uR || (uR = function(XX, RX) {
        let {
          blocked: CX,
          upgrade: fX,
          blocking: aX,
          terminated: nX
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const AX = indexedDB.open(XX, RX),
          oX = eX(AX);
        return fX && AX.addEventListener("upgradeneeded", (XX => {
          fX(eX(AX.result), XX.oldVersion, XX.newVersion, eX(AX.transaction), XX)
        })), CX && AX.addEventListener("blocked", (XX => CX(XX.oldVersion, XX.newVersion, XX))), oX.then((XX => {
          nX && XX.addEventListener("close", (() => nX())), aX && XX.addEventListener("versionchange", (XX => aX(XX.oldVersion, XX.newVersion, XX)))
        })).catch((() => {})), oX
      }("firebase-heartbeat-database", 1, {
        upgrade: (XX, RX) => {
          if (0 === RX) XX.createObjectStore(TR)
        }
      }).catch((XX => {
        throw LR.create("idb-open", {
          originalErrorMessage: XX.message
        })
      }))), uR
    }
    async function SR(XX, RX) {
      try {
        const CX = (await jR()).transaction(TR, "readwrite"),
          fX = CX.objectStore(TR);
        await fX.put(RX, zR(XX)), await CX.done
      } catch (CX) {
        if (CX instanceof nX.i) ZX.warn(CX.message);
        else {
          const XX = LR.create("idb-set", {
            originalErrorMessage: null === CX || void 0 === CX ? void 0 : CX.message
          });
          ZX.warn(XX.message)
        }
      }
    }

    function zR(XX) {
      return `${XX.name}!${XX.options.appId}`
    }
    class WR {
      constructor(XX) {
        this.container = XX, this._heartbeatsCache = null;
        const RX = this.container.getProvider("app").getImmediate();
        this.xN = new JR(RX), this._heartbeatsCachePromise = this.xN.read().then((XX => (this._heartbeatsCache = XX, XX)))
      }
      async triggerHeartbeat() {
        const XX = this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),
          RX = ZR();
        if (null === this._heartbeatsCache && (this._heartbeatsCache = await this._heartbeatsCachePromise), this._heartbeatsCache.lastSentHeartbeatDate !== RX && !this._heartbeatsCache.heartbeats.some((XX => XX.date === RX))) return this._heartbeatsCache.heartbeats.push({
          date: RX,
          agent: XX
        }), this._heartbeatsCache.heartbeats = this._heartbeatsCache.heartbeats.filter((XX => {
          const RX = new Date(XX.date).valueOf();
          return Date.now() - RX <= 2592e6
        })), this.xN.overwrite(this._heartbeatsCache)
      }
      async getHeartbeatsHeader() {
        if (null === this._heartbeatsCache && await this._heartbeatsCachePromise, null === this._heartbeatsCache || 0 === this._heartbeatsCache.heartbeats.length) return "";
        const XX = ZR(),
          {
            heartbeatsToSend: RX,
            unsentEntries: CX
          } = function(XX) {
            let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1024;
            const CX = [];
            let fX = XX.slice();
            for (const aX of XX) {
              const XX = CX.find((XX => XX.agent === aX.agent));
              if (XX) {
                if (XX.dates.push(aX.date), pR(CX) > RX) {
                  XX.dates.pop();
                  break
                }
              } else if (CX.push({
                  agent: aX.agent,
                  dates: [aX.date]
                }), pR(CX) > RX) {
                CX.pop();
                break
              }
              fX = fX.slice(1)
            }
            return {
              heartbeatsToSend: CX,
              unsentEntries: fX
            }
          }(this._heartbeatsCache.heartbeats),
          fX = (0, nX.r)(JSON.stringify({
            version: 2,
            heartbeats: RX
          }));
        return this._heartbeatsCache.lastSentHeartbeatDate = XX, CX.length > 0 ? (this._heartbeatsCache.heartbeats = CX, await this.xN.overwrite(this._heartbeatsCache)) : (this._heartbeatsCache.heartbeats = [], this.xN.overwrite(this._heartbeatsCache)), fX
      }
    }

    function ZR() {
      return (new Date).toISOString().substring(0, 10)
    }
    class JR {
      constructor(XX) {
        this.app = XX, this._canUseIndexedDBPromise = this.runIndexedDBEnvironmentCheck()
      }
      async runIndexedDBEnvironmentCheck() {
        return !!(0, nX.db)() && (0, nX.pb)().then((() => !0)).catch((() => !1))
      }
      async read() {
        if (await this._canUseIndexedDBPromise) {
          return await async function(XX) {
            try {
              const RX = await jR();
              return await RX.transaction(TR).objectStore(TR).get(zR(XX))
            } catch (RX) {
              if (RX instanceof nX.i) ZX.warn(RX.message);
              else {
                const XX = LR.create("idb-get", {
                  originalErrorMessage: null === RX || void 0 === RX ? void 0 : RX.message
                });
                ZX.warn(XX.message)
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
      async overwrite(XX) {
        var RX;
        if (await this._canUseIndexedDBPromise) {
          const CX = await this.read();
          return SR(this.app, {
            lastSentHeartbeatDate: null !== (RX = XX.lastSentHeartbeatDate) && void 0 !== RX ? RX : CX.lastSentHeartbeatDate,
            heartbeats: XX.heartbeats
          })
        }
      }
      async add(XX) {
        var RX;
        if (await this._canUseIndexedDBPromise) {
          const CX = await this.read();
          return SR(this.app, {
            lastSentHeartbeatDate: null !== (RX = XX.lastSentHeartbeatDate) && void 0 !== RX ? RX : CX.lastSentHeartbeatDate,
            heartbeats: [...CX.heartbeats, ...XX.heartbeats]
          })
        }
      }
    }

    function pR(XX) {
      return (0, nX.r)(JSON.stringify({
        version: 2,
        heartbeats: XX
      })).length
    }
    var BR;
    BR = "", aR(new fX.h("platform-logger", (XX => new SX(XX)), "PRIVATE")), aR(new fX.h("heartbeat", (XX => new WR(XX)), "PRIVATE")), eR(zX, WX, BR), eR(zX, WX, "esm2017"), eR("fire-js", "")
  },
  42491: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => oX,
      h: () => aX
    });
    var fX = CX(42497);
    class aX {
      constructor(XX, RX, CX) {
        this.name = XX, this.instanceFactory = RX, this.type = CX, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
      }
      setInstantiationMode(XX) {
        return this.instantiationMode = XX, this
      }
      setMultipleInstances(XX) {
        return this.multipleInstances = XX, this
      }
      setServiceProps(XX) {
        return this.serviceProps = XX, this
      }
      setInstanceCreatedCallback(XX) {
        return this.onInstanceCreated = XX, this
      }
    }
    const nX = "[DEFAULT]";
    class AX {
      constructor(XX, RX) {
        this.name = XX, this.container = RX, this.component = null, this.instances = new Map, this.instancesDeferred = new Map, this.instancesOptions = new Map, this.onInitCallbacks = new Map
      }
      get(XX) {
        const RX = this.normalizeInstanceIdentifier(XX);
        if (!this.instancesDeferred.has(RX)) {
          const XX = new fX.e;
          if (this.instancesDeferred.set(RX, XX), this.isInitialized(RX) || this.shouldAutoInitialize()) try {
            const CX = this.getOrInitializeService({
              instanceIdentifier: RX
            });
            CX && XX.resolve(CX)
          } catch (CX) {}
        }
        return this.instancesDeferred.get(RX).promise
      }
      getImmediate(XX) {
        var RX;
        const CX = this.normalizeInstanceIdentifier(null === XX || void 0 === XX ? void 0 : XX.identifier),
          fX = null !== (RX = null === XX || void 0 === XX ? void 0 : XX.optional) && void 0 !== RX && RX;
        if (!this.isInitialized(CX) && !this.shouldAutoInitialize()) {
          if (fX) return null;
          throw Error(`Service ${this.name} is not available`)
        }
        try {
          return this.getOrInitializeService({
            instanceIdentifier: CX
          })
        } catch (aX) {
          if (fX) return null;
          throw aX
        }
      }
      getComponent() {
        return this.component
      }
      setComponent(XX) {
        if (XX.name !== this.name) throw Error(`Mismatching Component ${XX.name} for Provider ${this.name}.`);
        if (this.component) throw Error(`Component for ${this.name} has already been provided`);
        if (this.component = XX, this.shouldAutoInitialize()) {
          if (function(XX) {
              return "EAGER" === XX.instantiationMode
            }(XX)) try {
            this.getOrInitializeService({
              instanceIdentifier: nX
            })
          } catch (RX) {}
          for (const [XX, CX] of this.instancesDeferred.entries()) {
            const fX = this.normalizeInstanceIdentifier(XX);
            try {
              const XX = this.getOrInitializeService({
                instanceIdentifier: fX
              });
              CX.resolve(XX)
            } catch (RX) {}
          }
        }
      }
      clearInstance() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nX;
        this.instancesDeferred.delete(XX), this.instancesOptions.delete(XX), this.instances.delete(XX)
      }
      async delete() {
        const XX = Array.from(this.instances.values());
        await Promise.all([...XX.filter((XX => "INTERNAL" in XX)).map((XX => XX.INTERNAL.delete())), ...XX.filter((XX => "_delete" in XX)).map((XX => XX._delete()))])
      }
      isComponentSet() {
        return null != this.component
      }
      isInitialized() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nX;
        return this.instances.has(XX)
      }
      getOptions() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nX;
        return this.instancesOptions.get(XX) || {}
      }
      initialize() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        const {
          options: RX = {}
        } = XX, CX = this.normalizeInstanceIdentifier(XX.instanceIdentifier);
        if (this.isInitialized(CX)) throw Error(`${this.name}(${CX}) has already been initialized`);
        if (!this.isComponentSet()) throw Error(`Component ${this.name} has not been registered yet`);
        const fX = this.getOrInitializeService({
          instanceIdentifier: CX,
          options: RX
        });
        for (const [aX, nX] of this.instancesDeferred.entries()) {
          CX === this.normalizeInstanceIdentifier(aX) && nX.resolve(fX)
        }
        return fX
      }
      sd(XX, RX) {
        var CX;
        const fX = this.normalizeInstanceIdentifier(RX),
          aX = null !== (CX = this.onInitCallbacks.get(fX)) && void 0 !== CX ? CX : new Set;
        aX.add(XX), this.onInitCallbacks.set(fX, aX);
        const nX = this.instances.get(fX);
        return nX && XX(nX, fX), () => {
          aX.delete(XX)
        }
      }
      invokeOnInitCallbacks(XX, RX) {
        const CX = this.onInitCallbacks.get(RX);
        if (CX)
          for (const aX of CX) try {
            aX(XX, RX)
          } catch (fX) {}
      }
      getOrInitializeService(XX) {
        let {
          instanceIdentifier: RX,
          options: CX = {}
        } = XX, fX = this.instances.get(RX);
        if (!fX && this.component && (fX = this.component.instanceFactory(this.container, {
            instanceIdentifier: (aX = RX, aX === nX ? void 0 : aX),
            options: CX
          }), this.instances.set(RX, fX), this.instancesOptions.set(RX, CX), this.invokeOnInitCallbacks(fX, RX), this.component.onInstanceCreated)) try {
          this.component.onInstanceCreated(this.container, RX, fX)
        } catch (AX) {}
        var aX;
        return fX || null
      }
      normalizeInstanceIdentifier() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nX;
        return this.component ? this.component.multipleInstances ? XX : nX : XX
      }
      shouldAutoInitialize() {
        return !!this.component && "EXPLICIT" !== this.component.instantiationMode
      }
    }
    class oX {
      constructor(XX) {
        this.name = XX, this.providers = new Map
      }
      Uy(XX) {
        const RX = this.getProvider(XX.name);
        if (RX.isComponentSet()) throw new Error(`Component ${XX.name} has already been registered with ${this.name}`);
        RX.setComponent(XX)
      }
      addOrOverwriteComponent(XX) {
        this.getProvider(XX.name).isComponentSet() && this.providers.delete(XX.name), this.Uy(XX)
      }
      getProvider(XX) {
        if (this.providers.has(XX)) return this.providers.get(XX);
        const RX = new AX(XX, this);
        return this.providers.set(XX, RX), RX
      }
      getProviders() {
        return Array.from(this.providers.values())
      }
    }
  },
  42502: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => aX,
      g: () => LX,
      h: () => cX,
      k: () => dX
    });
    const fX = [];
    var aX;
    ! function(XX) {
      XX[XX.DEBUG = 0] = "DEBUG", XX[XX.VERBOSE = 1] = "VERBOSE", XX[XX.INFO = 2] = "INFO", XX[XX.WARN = 3] = "WARN", XX[XX.ERROR = 4] = "ERROR", XX[XX.SILENT = 5] = "SILENT"
    }(aX || (aX = {}));
    const nX = {
        debug: aX.DEBUG,
        verbose: aX.VERBOSE,
        info: aX.INFO,
        warn: aX.WARN,
        error: aX.ERROR,
        silent: aX.SILENT
      },
      AX = aX.INFO,
      oX = {
        [aX.DEBUG]: "log",
        [aX.VERBOSE]: "log",
        [aX.INFO]: "info",
        [aX.WARN]: "warn",
        [aX.ERROR]: "error"
      },
      iX = function(XX, RX) {
        if (RX < XX.logLevel) return;
        const CX = (new Date).toISOString(),
          fX = oX[RX];
        if (!fX) throw new Error(`Attempted to log a message with an invalid logType (value: ${RX})`);
        for (var aX = arguments.length, nX = new Array(aX > 2 ? aX - 2 : 0), AX = 2; AX < aX; AX++) nX[AX - 2] = arguments[AX];
        console[fX](`[${CX}]  ${XX.name}:`, ...nX)
      };
    class LX {
      constructor(XX) {
        this.name = XX, this._logLevel = AX, this._logHandler = iX, this._userLogHandler = null, fX.push(this)
      }
      get logLevel() {
        return this._logLevel
      }
      set logLevel(XX) {
        if (!(XX in aX)) throw new TypeError(`Invalid value "${XX}" assigned to \`logLevel\``);
        this._logLevel = XX
      }
      setLogLevel(XX) {
        this._logLevel = "string" === typeof XX ? nX[XX] : XX
      }
      get logHandler() {
        return this._logHandler
      }
      set logHandler(XX) {
        if ("function" !== typeof XX) throw new TypeError("Value assigned to `logHandler` must be a function");
        this._logHandler = XX
      }
      get userLogHandler() {
        return this._userLogHandler
      }
      set userLogHandler(XX) {
        this._userLogHandler = XX
      }
      debug() {
        for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
        this._userLogHandler && this._userLogHandler(this, aX.DEBUG, ...RX), this._logHandler(this, aX.DEBUG, ...RX)
      }
      log() {
        for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
        this._userLogHandler && this._userLogHandler(this, aX.VERBOSE, ...RX), this._logHandler(this, aX.VERBOSE, ...RX)
      }
      info() {
        for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
        this._userLogHandler && this._userLogHandler(this, aX.INFO, ...RX), this._logHandler(this, aX.INFO, ...RX)
      }
      warn() {
        for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
        this._userLogHandler && this._userLogHandler(this, aX.WARN, ...RX), this._logHandler(this, aX.WARN, ...RX)
      }
      error() {
        for (var XX = arguments.length, RX = new Array(XX), CX = 0; CX < XX; CX++) RX[CX] = arguments[CX];
        this._userLogHandler && this._userLogHandler(this, aX.ERROR, ...RX), this._logHandler(this, aX.ERROR, ...RX)
      }
    }

    function cX(XX) {
      fX.forEach((RX => {
        RX.setLogLevel(XX)
      }))
    }

    function dX(XX, RX) {
      for (const CX of fX) {
        let fX = null;
        RX && RX.level && (fX = nX[RX.level]), CX.userLogHandler = null === XX ? null : function(RX, CX) {
          for (var nX = arguments.length, AX = new Array(nX > 2 ? nX - 2 : 0), oX = 2; oX < nX; oX++) AX[oX - 2] = arguments[oX];
          const iX = AX.map((XX => {
            if (null == XX) return null;
            if ("string" === typeof XX) return XX;
            if ("number" === typeof XX || "boolean" === typeof XX) return XX.toString();
            if (XX instanceof Error) return XX.message;
            try {
              return JSON.stringify(XX)
            } catch (RX) {
              return null
            }
          })).filter((XX => XX)).join(" ");
          CX >= (null !== fX && void 0 !== fX ? fX : RX.logLevel) && XX({
            level: aX[CX].toLowerCase(),
            message: iX,
            args: AX,
            type: RX.name
          })
        }
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);