export const id = 290;
export const ids = [290];
export const modules = {
  42707: (VV, XV, PV) => {
    VV.exports = pV;
    var tV = PV(420);

    function pV(VV, XV) {
      if (!(this instanceof pV)) return new pV(VV, XV);
      var PV = tV.create();
      tV.add(PV, VV, XV), this.base = tV.min(tV.create(), VV, PV), this.vec = tV.clone(XV), this.max = tV.max(tV.create(), VV, PV), this.mag = tV.length(this.vec)
    }
    var fV = pV.prototype;
    fV.width = function() {
      return this.vec[0]
    }, fV.height = function() {
      return this.vec[1]
    }, fV.depth = function() {
      return this.vec[2]
    }, fV.x0 = function() {
      return this.base[0]
    }, fV.y0 = function() {
      return this.base[1]
    }, fV.z0 = function() {
      return this.base[2]
    }, fV.x1 = function() {
      return this.max[0]
    }, fV.y1 = function() {
      return this.max[1]
    }, fV.z1 = function() {
      return this.max[2]
    }, fV.translate = function(VV) {
      return tV.add(this.max, this.max, VV), tV.add(this.base, this.base, VV), this
    }, fV.setPosition = function(VV) {
      return tV.add(this.max, VV, this.vec), tV.copy(this.base, VV), this
    }, fV.expand = function(VV) {
      var XV = tV.create(),
        PV = tV.create();
      return tV.max(XV, VV.max, this.max), tV.min(PV, VV.base, this.base), tV.subtract(XV, XV, PV), new pV(PV, XV)
    }, fV.intersects = function(VV) {
      return !(VV.base[0] > this.max[0]) && (!(VV.base[1] > this.max[1]) && (!(VV.base[2] > this.max[2]) && (!(VV.max[0] < this.base[0]) && (!(VV.max[1] < this.base[1]) && !(VV.max[2] < this.base[2])))))
    }, fV.touches = function(VV) {
      var XV = this.union(VV);
      return null !== XV && (0 == XV.width() || 0 == XV.height() || 0 == XV.depth())
    }, fV.union = function(VV) {
      if (!this.intersects(VV)) return null;
      var XV = Math.max(VV.base[0], this.base[0]),
        PV = Math.max(VV.base[1], this.base[1]),
        tV = Math.max(VV.base[2], this.base[2]);
      return new pV([XV, PV, tV], [Math.min(VV.max[0], this.max[0]) - XV, Math.min(VV.max[1], this.max[1]) - PV, Math.min(VV.max[2], this.max[2]) - tV])
    }
  },
  42055: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => SV,
      h: () => fV
    });
    var tV = PV(3181);
    let pV = null;

    function fV(VV) {
      return null !== pV && VV === pV
    }

    function IV() {
      this.q_ = !1, this.stopPropagation = !1, this.N_ = !1, this.disabled = !1
    }
    class SV {
      constructor(VV, XV) {
        this.version = "0.7.0";
        var PV = Object.assign({}, new IV, XV || {});
        this.element = VV || document, this.q_ = !!PV.q_, this.stopPropagation = !!PV.stopPropagation, this.N_ = !!PV.N_, this.disabled = !!PV.disabled, this.filterEvents = (VV, XV) => !0, this.ignoreEvent = VV => !1, this.down = new tV.EventEmitter, this.up = new tV.EventEmitter, this.state = {}, this.M_ = {
          dx: 0,
          dy: 0,
          ktV: 0,
          LtV: 0,
          TtV: 0
        }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
          lastX: 0,
          lastY: 0,
          currID: null
        }, "loading" !== document.readyState ? jV(this) : document.addEventListener("DOMContentLoaded", (VV => {
          jV(this)
        }), {
          once: !0
        })
      }
      bind(VV) {
        for (var XV = arguments.length, PV = new Array(XV > 1 ? XV - 1 : 0), tV = 1; tV < XV; tV++) PV[tV - 1] = arguments[tV];
        PV.forEach((XV => {
          var PV = this._keyBindmap[XV] || [];
          PV.includes(VV) || (PV.push(VV), this._keyBindmap[XV] = PV)
        })), this.state[VV] = !!this.state[VV], this.pressCount[VV] = this.pressCount[VV] || 0, this.releaseCount[VV] = this.releaseCount[VV] || 0
      }
      unbind(VV) {
        for (var XV in this._keyBindmap) {
          var PV = this._keyBindmap[XV],
            tV = PV.indexOf(VV);
          tV > -1 && PV.splice(tV, 1)
        }
      }
      getBindings() {
        var VV = {};
        for (var XV in this._keyBindmap) {
          this._keyBindmap[XV].forEach((PV => {
            VV[PV] = VV[PV] || [], VV[PV].push(XV)
          }))
        }
        return VV
      }
      rc() {
        gV(this.M_), gV(this.pressCount), gV(this.releaseCount)
      }
    }

    function gV(VV) {
      for (var XV in VV) VV[XV] = 0
    }

    function jV(VV) {
      window.addEventListener("keydown", wV.bind(null, VV, !0), !1), window.addEventListener("keyup", wV.bind(null, VV, !1), !1);
      var XV = {
        passive: !0
      };
      VV.element.addEventListener("touchstart", kV.bind(void 0, VV), {
        passive: !1
      }), VV.element.addEventListener("touchend", TV.bind(void 0, VV), XV), VV.element.addEventListener("mousedown", nV.bind(null, VV, !0), XV), window.document.addEventListener("mouseup", nV.bind(null, VV, !1), XV), VV.element.addEventListener("touchmove", eV.bind(null, VV), XV), VV.element.addEventListener("mousemove", eV.bind(null, VV), XV), window.PointerEvent, VV.element.addEventListener("wheel", sV.bind(null, VV), XV), VV.element.addEventListener("contextmenu", YV.bind(null, VV), !1), window.addEventListener("blur", lV.bind(null, VV), !1)
    }
    var ZV = 0,
      cV = 0,
      bV = null;

    function kV(VV, XV) {
      XV.preventDefault(), LV(XV)
    }

    function LV(VV) {
      let XV = !1;
      for (let PV = 0; PV < VV.touches.length; ++PV)
        if (VV.touches[PV].identifier === bV) {
          XV = !0;
          break
        } if (!XV) {
        const XV = VV.changedTouches[0];
        ZV = XV.clientX, cV = XV.clientY, bV = XV.identifier
      }
    }

    function TV(VV, XV) {
      for (var PV = XV.changedTouches, tV = 0; tV < PV.length; ++tV) PV[tV].identifier === bV && (bV = null)
    }

    function wV(VV, XV, PV) {
      if (!VV.ignoreEvent(PV)) try {
        EV(VV, PV), XV && PV.isTrusted && !PV.repeat && VV._keyStates[PV.code] && OV(VV, PV.code)
      } finally {
        FV(PV.code, XV, VV, PV)
      }
    }

    function nV(VV, XV, PV) {
      if (!VV.ignoreEvent(PV)) try {
        EV(VV, PV)
      } finally {
        ! function(VV, XV, PV) {
          if ("pointerId" in PV)
            if (XV) {
              if (null !== VV._touches.currID) return;
              VV._touches.currID = PV.pointerId
            } else {
              if (VV._touches.currID !== PV.pointerId) return;
              VV._touches.currID = null
            } var tV = "button" in PV ? PV.button + 1 : 1;
          FV("Mouse" + tV, XV, VV, PV)
        }(VV, XV, PV)
      }
    }

    function eV(VV, XV) {
      var PV = XV.movementX || XV.mozMovementX || 0,
        tV = XV.movementY || XV.mozMovementY || 0;
      if (XV.touches && 0 === (PV | tV)) {
        var pV = function(VV) {
          LV(VV);
          for (let XV = 0; XV < VV.changedTouches.length; ++XV)
            if (VV.changedTouches[XV].identifier == bV) {
              const PV = VV.changedTouches[XV],
                tV = [PV.clientX - ZV, PV.clientY - cV];
              return ZV = PV.clientX, cV = PV.clientY, tV
            } return console.error(`Did not find touch id ${bV}`), [0, 0]
        }(XV);
        PV = pV[0], tV = pV[1]
      }
      VV.M_.dx += PV, VV.M_.dy += tV
    }

    function sV(VV, XV) {
      EV(VV, XV);
      var PV = 1;
      switch (XV.deltaMode) {
        case 0:
          PV = 1;
          break;
        case 1:
          PV = 12;
          break;
        case 2:
          PV = VV.element.clientHeight || window.innerHeight
      }
      VV.M_.ktV += (XV.deltaX || 0) * PV, VV.M_.LtV += (XV.deltaY || 0) * PV, VV.M_.TtV += (XV.deltaZ || 0) * PV
    }

    function YV(VV, XV) {
      if (!VV.N_) return XV.preventDefault(), !1
    }
    var UV = {
      AltLeft: "altKey",
      AltRight: "altKey",
      ControlLeft: "ctrlKey",
      ControlRight: "ctrlKey",
      ShiftLeft: "shiftKey",
      ShiftRight: "shiftKey",
      MetaLeft: "metaKey",
      MetaRight: "metaKey"
    };

    function CV(VV, XV) {
      return !!VV[UV[XV]] || ("AltRight" === XV || "ControlLeft" === XV) && "function" === typeof VV.getModifierState && !0 === VV.getModifierState("AltGraph")
    }

    function lV(VV, XV) {
      for (var PV in VV._modifiersHeldThroughBlur = {}, UV) VV._keyStates[PV] && (VV._modifiersHeldThroughBlur[PV] = !0);
      XV && XV.isTrusted && function() {
        try {
          return window.self !== window.top
        } catch (VV) {
          return !0
        }
      }() && (clearTimeout(VV._blurRelease), VV._blurRelease = setTimeout((function() {
        if (!document.hasFocus())
          for (var XV in VV._modifiersHeldThroughBlur = {}, VV._keyStates) VV._keyStates[XV] && !/^Mouse\d/.test(XV) && OV(VV, XV)
      }), 0))
    }

    function EV(VV, XV) {
      var PV = VV._modifiersHeldThroughBlur;
      if (PV && XV.isTrusted && document.hasFocus())
        for (var tV in PV) delete PV[tV], VV._keyStates[tV] && tV !== XV.code && (CV(XV, tV) || OV(VV, tV))
    }

    function OV(VV, XV) {
      const PV = {
          code: XV,
          preventDefault: () => {},
          stopPropagation: () => {}
        },
        tV = pV;
      pV = PV;
      try {
        FV(XV, !1, VV, PV)
      } finally {
        pV = tV
      }
    }

    function FV(VV, XV, PV, tV) {
      var pV = PV._keyBindmap[VV];
      pV && (KV(PV._keyStates[VV], XV) && (PV._keyStates[VV] = XV, pV.forEach((VV => {
        (!PV.filterEvents || PV.filterEvents(tV, VV)) && function(VV, XV, PV, tV) {
          var pV = XV ? PV.pressCount : PV.releaseCount;
          pV[VV] = (pV[VV] || 0) + 1;
          var fV = PV._bindPressCount[VV] || 0;
          (fV += XV ? 1 : -1) < 0 && (fV = 0);
          PV._bindPressCount[VV] = fV;
          var IV = PV.state[VV];
          if (KV(IV, fV)) {
            PV.state[VV] = fV > 0;
            var SV = XV ? PV.down : PV.up;
            PV.disabled || SV.emit(VV, tV)
          }
        }(VV, XV, PV, tV)
      }))), "button" in tV || (PV.q_ && !tV.defaultPrevented && tV.preventDefault(), PV.stopPropagation && tV.stopPropagation()))
    }

    function KV(VV, XV) {
      return VV ? !XV : XV
    }
  },
  42696: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => tV
    });
    class tV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
        this.Qy = !1, this.Gy = !1, this.Mw = 30, this.JA = 0, this.Xx = 100, this.jn = !1, this.fullscreen = !1, this.PU = function(VV) {}, this.Ix = function(VV, XV, PV) {}, this.zc = function() {}, this.AY = function() {}, this.vx = function() {}, this.onFullscreenChanged = function() {}, this.onPointerLockError = function(VV) {}, this._data = new pV(XV),
          function(VV) {
            if ("loading" === document.readyState) {
              var XV = () => {
                document.removeEventListener("readystatechange", XV), VV()
              };
              document.addEventListener("readystatechange", XV)
            } else setTimeout(VV, 0)
          }((() => {
            ! function(VV) {
              var XV = VV._data,
                PV = XV.nowObject.now();
              XV.lastTickStarted = PV, XV.lastFrameStarted = PV, XV.lastRenderStarted = PV, XV.frameCB = () => function(VV) {
                var XV = VV._data;
                requestAnimationFrame(XV.frameCB), SV(VV);
                var PV = XV.nowObject.now(),
                  tV = PV - XV.lastFrameStarted;
                if (XV.lastFrameStarted = PV, VV.JA > 0) {
                  XV.renderAccum += tV;
                  var pV = 1e3 / VV.JA;
                  if (XV.renderAccum < pV) return;
                  XV.renderAccum -= pV, XV.renderAccum > pV && (XV.renderAccum = pV)
                }
                var fV = PV - XV.lastRenderStarted;
                XV.lastRenderStarted = PV;
                var IV = 1e3 / VV.Mw,
                  gV = (PV - XV.lastTickStarted) / IV;
                gV < 0 && (gV = 0);
                VV.Ix(fV, gV, IV), setTimeout(SV, 0, VV, !0)
              }(VV), XV.intervalCB = () => SV(VV), requestAnimationFrame(XV.frameCB), XV.pollTime > 0 && (XV.intervalID = setInterval(XV.intervalCB, Math.max(XV.pollTime, 1e3 / VV.Mw / 2)))
            }(this),
            function(VV, XV) {
              if (!XV) return;
              var PV = !1,
                tV = !1,
                pV = VV => {
                  if (!!VV !== (PV = XV === document.pointerLockElement))
                    if (VV) {
                      var tV = XV.requestPointerLock();
                      tV && tV.catch && tV.catch((VV => {}))
                    } else document.exitPointerLock()
                },
                fV = VV => {
                  !!VV !== (tV = XV === document.fullscreenElement) && (VV ? XV.requestFullscreen ? XV.requestFullscreen() : XV.webkitRequestFullscreen && XV.webkitRequestFullscreen() : document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen && document.webkitExitFullscreen())
                };
              document.addEventListener("pointerlockchange", (tV => {
                PV = XV === document.pointerLockElement, VV.vx(PV)
              })), document.addEventListener("fullscreenchange", (PV => {
                tV = XV === document.fullscreenElement, VV.onFullscreenChanged(tV)
              })), document.addEventListener("pointerlockerror", (tV => {
                PV = XV === document.pointerLockElement, VV.onPointerLockError(tV)
              })), Object.defineProperty(VV, "jn", {
                get: () => PV,
                set: pV
              }), Object.defineProperty(VV, "fullscreen", {
                get: () => tV,
                set: fV
              }), XV.addEventListener("click", (XV => {
                VV.Qy && pV(!0), VV.Gy && fV(!0)
              }));
              var IV = () => VV.AY();
              if (window.ResizeObserver) {
                new ResizeObserver(IV).observe(XV)
              } else window.addEventListener("resize", IV)
            }(this, VV), this.zc()
          }))
      }
    }

    function pV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      this.nowObject = performance || Date, this.pollTime = VV, this.renderAccum = 0, this.lastTickStarted = 0, this.lastFrameStarted = 0, this.lastRenderStarted = 0, this.avgTickTime = 2, this.frameCB = null, this.intervalCB = null, this.intervalID = -1
    }
    var fV = 3,
      IV = 20;

    function SV(VV) {
      for (var XV = VV._data, PV = 1e3 / VV.Mw, tV = XV.nowObject.now() + IV, pV = 0; XV.nowObject.now() >= XV.lastTickStarted + PV && XV.nowObject.now() < tV && ++pV <= fV;) VV.PU(PV), XV.lastTickStarted += PV;
      var SV = 5 * (PV + 5),
        gV = XV.nowObject.now();
      if (gV - XV.lastTickStarted > SV)
        for (; gV >= XV.lastTickStarted + PV;) XV.lastTickStarted += PV
    }
  },
  41949: (VV, XV, PV) => {
    function tV(VV, XV, PV, tV, pV) {
      var fV = {};
      return Object.keys(tV).forEach((function(VV) {
        fV[VV] = tV[VV]
      })), fV.enumerable = !!fV.enumerable, fV.configurable = !!fV.configurable, ("value" in fV || fV.initializer) && (fV.writable = !0), fV = PV.slice().reverse().reduce((function(PV, tV) {
        return tV(VV, XV, PV) || PV
      }), fV), pV && void 0 !== fV.initializer && (fV.value = fV.initializer ? fV.initializer.call(pV) : void 0, fV.initializer = void 0), void 0 === fV.initializer && (Object.defineProperty(VV, XV, fV), fV = null), fV
    }
    PV.d(XV, {
      b: () => tV
    })
  },
  41941: (VV, XV, PV) => {
    function tV(VV, XV, PV, tV) {
      PV && Object.defineProperty(VV, XV, {
        enumerable: PV.enumerable,
        configurable: PV.configurable,
        writable: PV.writable,
        value: PV.initializer ? PV.initializer.call(tV) : void 0
      })
    }
    PV.d(XV, {
      c: () => tV
    })
  },
  41663: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV
    });
    var tV = PV(41666);
    const pV = (VV, XV, PV) => VV ? VV.getClassName && "Mesh" === VV.getClassName() ? null : !VV.getClassName || "SubMesh" !== VV.getClassName() && "PhysicsBody" !== VV.getClassName() ? VV.clone ? VV.clone() : Array.isArray(VV) ? VV.slice() : PV && "object" === typeof VV ? {
      ...VV
    } : null : VV.clone(XV) : null;
    class fV {
      static DeepCopy(VV, XV, PV, fV) {
        let IV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const SV = function(VV) {
          const XV = [];
          do {
            const PV = Object.getOwnPropertyNames(VV);
            for (const VV of PV) - 1 === XV.indexOf(VV) && XV.push(VV)
          } while (VV = Object.getPrototypeOf(VV));
          return XV
        }(VV);
        for (const jV of SV) {
          if ("_" === jV[0] && (!fV || -1 === fV.indexOf(jV))) continue;
          if (jV.endsWith("Observable")) continue;
          if (PV && -1 !== PV.indexOf(jV)) continue;
          const SV = VV[jV],
            ZV = typeof SV;
          if ("function" !== ZV) try {
            if ("object" === ZV)
              if (SV instanceof Uint8Array) XV[jV] = Uint8Array.from(SV);
              else if (SV instanceof Array) {
              if (XV[jV] = [], SV.length > 0)
                if ("object" == typeof SV[0])
                  for (let VV = 0; VV < SV.length; VV++) {
                    const PV = pV(SV[VV], XV, IV); - 1 === XV[jV].indexOf(PV) && XV[jV].push(PV)
                  } else XV[jV] = SV.slice(0)
            } else XV[jV] = pV(SV, XV, IV);
            else XV[jV] = SV
          } catch (gV) {
            tV.d.Warn(gV.message)
          }
        }
      }
    }
  },
  41701: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => pV,
      e: () => fV,
      h: () => IV,
      l: () => SV
    });
    var tV = PV(40089);
    class pV {
      constructor(VV, XV, PV) {
        this.gradient = VV, this.color1 = XV, this.color2 = PV
      }
      getColorToRef(VV) {
        this.color2 ? tV.e.LerpToRef(this.color1, this.color2, Math.random(), VV) : VV.oB(this.color1)
      }
    }
    class fV {
      constructor(VV, XV) {
        this.gradient = VV, this.color = XV
      }
    }
    class IV {
      constructor(VV, XV, PV) {
        this.gradient = VV, this.factor1 = XV, this.factor2 = PV
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class SV {
      static GetCurrentGradient(VV, XV, PV) {
        if (XV[0].gradient > VV) return void PV(XV[0], XV[0], 1);
        for (let pV = 0; pV < XV.length - 1; pV++) {
          const tV = XV[pV],
            fV = XV[pV + 1];
          if (VV >= tV.gradient && VV <= fV.gradient) {
            return void PV(tV, fV, (VV - tV.gradient) / (fV.gradient - tV.gradient))
          }
        }
        const tV = XV.length - 1;
        PV(XV[tV], XV[tV], 1)
      }
    }
  },
  41666: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => tV
    });
    class tV {
      static _CheckLimit(VV, XV) {
        let PV = tV._LogLimitOutputs[VV];
        return PV ? PV.current++ : (PV = {
          limit: XV,
          current: 1
        }, tV._LogLimitOutputs[VV] = PV), PV.current <= PV.limit
      }
      static _GenerateLimitMessage(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const PV = tV._LogLimitOutputs[VV];
        if (!PV || !tV.MessageLimitReached) return;
        const pV = this._Levels[XV];
        PV.current === PV.limit && tV[pV.name](tV.MessageLimitReached.replace(/%LIMIT%/g, "" + PV.limit).replace(/%TYPE%/g, pV.name ?? ""))
      }
      static _AddLogEntry(VV) {
        tV._LogCache = VV + tV._LogCache, tV.OnNewCacheEntry && tV.OnNewCacheEntry(VV)
      }
      static _FormatMessage(VV) {
        const XV = VV => VV < 10 ? "0" + VV : "" + VV,
          PV = new Date;
        return "[" + XV(PV.getHours()) + ":" + XV(PV.getMinutes()) + ":" + XV(PV.getSeconds()) + "]: " + VV
      }
      static _LogDisabled(VV, XV) {}
      static _LogEnabled() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          XV = arguments.length > 1 ? arguments[1] : void 0,
          PV = arguments.length > 2 ? arguments[2] : void 0;
        const pV = Array.isArray(XV) ? XV[0] : XV;
        if (void 0 !== PV && !tV._CheckLimit(pV, PV)) return;
        const fV = tV._FormatMessage(pV),
          IV = this._Levels[VV],
          SV = Array.isArray(XV) ? XV.slice(1) : [];
        IV.logFunc && IV.logFunc("BJS - " + fV, ...SV);
        const gV = `<div style='color:${IV.color}'>${fV}</div><br>`;
        tV._AddLogEntry(gV), tV._GenerateLimitMessage(pV, VV)
      }
      static get LogCache() {
        return tV._LogCache
      }
      static ClearLogCache() {
        tV._LogCache = "", tV._LogLimitOutputs = {}, tV.errorsCount = 0
      }
      static set LogLevels(VV) {
        tV.Log = tV._LogDisabled, tV.Warn = tV._LogDisabled, tV.Error = tV._LogDisabled;
        const XV = [tV.MessageLogLevel, tV.WarningLogLevel, tV.ErrorLogLevel];
        for (const PV of XV)
          if ((VV & PV) === PV) {
            const VV = this._Levels[PV];
            tV[VV.name] = tV._LogEnabled.bind(tV, PV)
          }
      }
    }
    tV.NoneLogLevel = 0, tV.MessageLogLevel = 1, tV.WarningLogLevel = 2, tV.ErrorLogLevel = 4, tV.AllLogLevel = 7, tV.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", tV._LogCache = "", tV._LogLimitOutputs = {}, tV._Levels = [{}, {
      color: "white",
      logFunc: console.log,
      name: "Log"
    }, {
      color: "orange",
      logFunc: console.warn,
      name: "Warn"
    }, {}, {
      color: "red",
      logFunc: console.error,
      name: "Error"
    }], tV.errorsCount = 0, tV.Log = tV._LogEnabled.bind(tV, tV.MessageLogLevel), tV.Warn = tV._LogEnabled.bind(tV, tV.WarningLogLevel), tV.Error = tV._LogEnabled.bind(tV, tV.ErrorLogLevel)
  },
  41703: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => IV
    });
    var tV = PV(39969),
      pV = PV(40003),
      fV = PV(41663);
    class IV {
      constructor() {
        this.direction1 = new tV.o(0, 1, 0), this.direction2 = new tV.o(0, 1, 0), this.minEmitBox = new tV.o(-.5, -.5, -.5), this.maxEmitBox = new tV.o(.5, .5, .5)
      }
      startDirectionFunction(VV, XV, PV, fV) {
        const IV = (0, pV.RandomRange)(this.direction1.x, this.direction2.x),
          SV = (0, pV.RandomRange)(this.direction1.y, this.direction2.y),
          gV = (0, pV.RandomRange)(this.direction1.z, this.direction2.z);
        if (fV) return XV.x = IV, XV.y = SV, void(XV.z = gV);
        tV.o.TransformNormalFromFloatsToRef(IV, SV, gV, VV, XV)
      }
      startPositionFunction(VV, XV, PV, fV) {
        const IV = (0, pV.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          SV = (0, pV.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          gV = (0, pV.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (fV) return XV.x = IV, XV.y = SV, void(XV.z = gV);
        tV.o.TransformCoordinatesFromFloatsToRef(IV, SV, gV, VV, XV)
      }
      clone() {
        const VV = new IV;
        return fV.d.DeepCopy(this, VV), VV
      }
      applyToShader(VV) {
        VV.setVector3("direction1", this.direction1), VV.setVector3("direction2", this.direction2), VV.setVector3("minEmitBox", this.minEmitBox), VV.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(VV) {
        VV.addUniform("direction1", 3), VV.addUniform("direction2", 3), VV.addUniform("minEmitBox", 3), VV.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const VV = {};
        return VV.type = this.getClassName(), VV.direction1 = this.direction1.lfV(), VV.direction2 = this.direction2.lfV(), VV.minEmitBox = this.minEmitBox.lfV(), VV.maxEmitBox = this.maxEmitBox.lfV(), VV
      }
      parse(VV) {
        tV.o.FromArrayToRef(VV.direction1, 0, this.direction1), tV.o.FromArrayToRef(VV.direction2, 0, this.direction2), tV.o.FromArrayToRef(VV.minEmitBox, 0, this.minEmitBox), tV.o.FromArrayToRef(VV.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  41660: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => SV,
      d: () => IV
    });
    var tV = PV(39969),
      pV = PV(40003),
      fV = PV(41663);
    class IV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = VV, this.height = XV, this.radiusRange = PV, this.directionRandomizer = pV, this._tempVector = tV.o.Zero()
      }
      startDirectionFunction(VV, XV, PV, fV, IV) {
        PV.position.subtractToRef(VV.getTranslation(), this._tempVector), this._tempVector.normalize(), tV.o.TransformNormalToRef(this._tempVector, IV, this._tempVector);
        const SV = (0, pV.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let gV = Math.atan2(this._tempVector.x, this._tempVector.z);
        gV += (0, pV.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = SV, this._tempVector.x = Math.sin(gV), this._tempVector.z = Math.cos(gV), this._tempVector.normalize(), fV ? XV.oB(this._tempVector) : tV.o.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, VV, XV)
      }
      startPositionFunction(VV, XV, PV, fV) {
        const IV = (0, pV.RandomRange)(-this.height / 2, this.height / 2),
          SV = (0, pV.RandomRange)(0, 2 * Math.PI),
          gV = (0, pV.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          jV = Math.sqrt(gV) * this.radius,
          ZV = jV * Math.cos(SV),
          cV = jV * Math.sin(SV);
        fV ? XV.IPV(ZV, IV, cV) : tV.o.TransformCoordinatesFromFloatsToRef(ZV, IV, cV, VV, XV)
      }
      clone() {
        const VV = new IV(this.radius, this.directionRandomizer);
        return fV.d.DeepCopy(this, VV), VV
      }
      applyToShader(VV) {
        VV.setFloat("radius", this.radius), VV.setFloat("height", this.height), VV.setFloat("radiusRange", this.radiusRange), VV.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(VV) {
        VV.addUniform("radius", 1), VV.addUniform("height", 1), VV.addUniform("radiusRange", 1), VV.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const VV = {};
        return VV.type = this.getClassName(), VV.radius = this.radius, VV.height = this.height, VV.radiusRange = this.radiusRange, VV.directionRandomizer = this.directionRandomizer, VV
      }
      parse(VV) {
        this.radius = VV.radius, this.height = VV.height, this.radiusRange = VV.radiusRange, this.directionRandomizer = VV.directionRandomizer
      }
    }
    class SV extends IV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new tV.o(0, 1, 0),
          fV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new tV.o(0, 1, 0);
        super(VV, XV, PV), this.direction1 = pV, this.direction2 = fV
      }
      startDirectionFunction(VV, XV, PV, fV) {
        const IV = (0, pV.RandomRange)(this.direction1.x, this.direction2.x),
          SV = (0, pV.RandomRange)(this.direction1.y, this.direction2.y),
          gV = (0, pV.RandomRange)(this.direction1.z, this.direction2.z);
        fV ? XV.IPV(IV, SV, gV) : tV.o.TransformNormalFromFloatsToRef(IV, SV, gV, VV, XV)
      }
      clone() {
        const VV = new SV(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return fV.d.DeepCopy(this, VV), VV
      }
      applyToShader(VV) {
        VV.setFloat("radius", this.radius), VV.setFloat("height", this.height), VV.setFloat("radiusRange", this.radiusRange), VV.setVector3("direction1", this.direction1), VV.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(VV) {
        VV.addUniform("radius", 1), VV.addUniform("height", 1), VV.addUniform("radiusRange", 1), VV.addUniform("direction1", 3), VV.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const VV = super.serialize();
        return VV.direction1 = this.direction1.lfV(), VV.direction2 = this.direction2.lfV(), VV
      }
      parse(VV) {
        super.parse(VV), tV.o.FromArrayToRef(VV.direction1, 0, this.direction1), tV.o.FromArrayToRef(VV.direction2, 0, this.direction2)
      }
    }
  },
  41759: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => cV
    });
    const tV = .5 * (Math.sqrt(3) - 1),
      pV = (3 - Math.sqrt(3)) / 6,
      fV = 1 / 3,
      IV = 1 / 6,
      SV = (Math.sqrt(5) - 1) / 4,
      gV = (5 - Math.sqrt(5)) / 20,
      jV = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
      ZV = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
    const cV = class {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        const XV = "function" == typeof VV ? VV : function(VV) {
          let XV = 0,
            PV = 0,
            tV = 0,
            pV = 1;
          const fV = function() {
            let VV = 4022871197;
            return function(XV) {
              XV = XV.toString();
              for (let PV = 0; PV < XV.length; PV++) {
                VV += XV.charCodeAt(PV);
                let tV = .02519603282416938 * VV;
                VV = tV >>> 0, tV -= VV, tV *= VV, VV = tV >>> 0, tV -= VV, VV += 4294967296 * tV
              }
              return 2.3283064365386963e-10 * (VV >>> 0)
            }
          }();
          XV = fV(" "), PV = fV(" "), tV = fV(" "), XV -= fV(VV), XV < 0 && (XV += 1);
          PV -= fV(VV), PV < 0 && (PV += 1);
          tV -= fV(VV), tV < 0 && (tV += 1);
          return function() {
            const VV = 2091639 * XV + 2.3283064365386963e-10 * pV;
            return XV = PV, PV = tV, tV = VV - (pV = 0 | VV)
          }
        }(VV);
        this.p = function(VV) {
          const XV = new Uint8Array(256);
          for (let PV = 0; PV < 256; PV++) XV[PV] = PV;
          for (let PV = 0; PV < 255; PV++) {
            const tV = PV + ~~(VV() * (256 - PV)),
              pV = XV[PV];
            XV[PV] = XV[tV], XV[tV] = pV
          }
          return XV
        }(XV), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
        for (let PV = 0; PV < 512; PV++) this.perm[PV] = this.p[255 & PV], this.permMod12[PV] = this.perm[PV] % 12
      }
      noise2D(VV, XV) {
        const PV = this.permMod12,
          fV = this.perm;
        let IV = 0,
          SV = 0,
          gV = 0;
        const ZV = (VV + XV) * tV,
          cV = Math.floor(VV + ZV),
          bV = Math.floor(XV + ZV),
          kV = (cV + bV) * pV,
          LV = VV - (cV - kV),
          TV = XV - (bV - kV);
        let wV, nV;
        LV > TV ? (wV = 1, nV = 0) : (wV = 0, nV = 1);
        const eV = LV - wV + pV,
          sV = TV - nV + pV,
          YV = LV - 1 + 2 * pV,
          UV = TV - 1 + 2 * pV,
          CV = 255 & cV,
          lV = 255 & bV;
        let EV = .5 - LV * LV - TV * TV;
        if (EV >= 0) {
          const VV = 3 * PV[CV + fV[lV]];
          EV *= EV, IV = EV * EV * (jV[VV] * LV + jV[VV + 1] * TV)
        }
        let OV = .5 - eV * eV - sV * sV;
        if (OV >= 0) {
          const VV = 3 * PV[CV + wV + fV[lV + nV]];
          OV *= OV, SV = OV * OV * (jV[VV] * eV + jV[VV + 1] * sV)
        }
        let FV = .5 - YV * YV - UV * UV;
        if (FV >= 0) {
          const VV = 3 * PV[CV + 1 + fV[lV + 1]];
          FV *= FV, gV = FV * FV * (jV[VV] * YV + jV[VV + 1] * UV)
        }
        return 70 * (IV + SV + gV)
      }
      noise3D(VV, XV, PV) {
        const tV = this.permMod12,
          pV = this.perm;
        let SV, gV, ZV, cV;
        const bV = (VV + XV + PV) * fV,
          kV = Math.floor(VV + bV),
          LV = Math.floor(XV + bV),
          TV = Math.floor(PV + bV),
          wV = (kV + LV + TV) * IV,
          nV = VV - (kV - wV),
          eV = XV - (LV - wV),
          sV = PV - (TV - wV);
        let YV, UV, CV, lV, EV, OV;
        nV >= eV ? eV >= sV ? (YV = 1, UV = 0, CV = 0, lV = 1, EV = 1, OV = 0) : nV >= sV ? (YV = 1, UV = 0, CV = 0, lV = 1, EV = 0, OV = 1) : (YV = 0, UV = 0, CV = 1, lV = 1, EV = 0, OV = 1) : eV < sV ? (YV = 0, UV = 0, CV = 1, lV = 0, EV = 1, OV = 1) : nV < sV ? (YV = 0, UV = 1, CV = 0, lV = 0, EV = 1, OV = 1) : (YV = 0, UV = 1, CV = 0, lV = 1, EV = 1, OV = 0);
        const FV = nV - YV + IV,
          KV = eV - UV + IV,
          rV = sV - CV + IV,
          WV = nV - lV + 2 * IV,
          dV = eV - EV + 2 * IV,
          aV = sV - OV + 2 * IV,
          iV = nV - 1 + .5,
          zV = eV - 1 + .5,
          uV = sV - 1 + .5,
          vV = 255 & kV,
          DV = 255 & LV,
          BV = 255 & TV;
        let QV = .6 - nV * nV - eV * eV - sV * sV;
        if (QV < 0) SV = 0;
        else {
          const VV = 3 * tV[vV + pV[DV + pV[BV]]];
          QV *= QV, SV = QV * QV * (jV[VV] * nV + jV[VV + 1] * eV + jV[VV + 2] * sV)
        }
        let oV = .6 - FV * FV - KV * KV - rV * rV;
        if (oV < 0) gV = 0;
        else {
          const VV = 3 * tV[vV + YV + pV[DV + UV + pV[BV + CV]]];
          oV *= oV, gV = oV * oV * (jV[VV] * FV + jV[VV + 1] * KV + jV[VV + 2] * rV)
        }
        let hV = .6 - WV * WV - dV * dV - aV * aV;
        if (hV < 0) ZV = 0;
        else {
          const VV = 3 * tV[vV + lV + pV[DV + EV + pV[BV + OV]]];
          hV *= hV, ZV = hV * hV * (jV[VV] * WV + jV[VV + 1] * dV + jV[VV + 2] * aV)
        }
        let qV = .6 - iV * iV - zV * zV - uV * uV;
        if (qV < 0) cV = 0;
        else {
          const VV = 3 * tV[vV + 1 + pV[DV + 1 + pV[BV + 1]]];
          qV *= qV, cV = qV * qV * (jV[VV] * iV + jV[VV + 1] * zV + jV[VV + 2] * uV)
        }
        return 32 * (SV + gV + ZV + cV)
      }
      noise4D(VV, XV, PV, tV) {
        const pV = this.perm;
        let fV, IV, jV, cV, bV;
        const kV = (VV + XV + PV + tV) * SV,
          LV = Math.floor(VV + kV),
          TV = Math.floor(XV + kV),
          wV = Math.floor(PV + kV),
          nV = Math.floor(tV + kV),
          eV = (LV + TV + wV + nV) * gV,
          sV = VV - (LV - eV),
          YV = XV - (TV - eV),
          UV = PV - (wV - eV),
          CV = tV - (nV - eV);
        let lV = 0,
          EV = 0,
          OV = 0,
          FV = 0;
        sV > YV ? lV++ : EV++, sV > UV ? lV++ : OV++, sV > CV ? lV++ : FV++, YV > UV ? EV++ : OV++, YV > CV ? EV++ : FV++, UV > CV ? OV++ : FV++;
        const KV = lV >= 3 ? 1 : 0,
          rV = EV >= 3 ? 1 : 0,
          WV = OV >= 3 ? 1 : 0,
          dV = FV >= 3 ? 1 : 0,
          aV = lV >= 2 ? 1 : 0,
          iV = EV >= 2 ? 1 : 0,
          zV = OV >= 2 ? 1 : 0,
          uV = FV >= 2 ? 1 : 0,
          vV = lV >= 1 ? 1 : 0,
          DV = EV >= 1 ? 1 : 0,
          BV = OV >= 1 ? 1 : 0,
          QV = FV >= 1 ? 1 : 0,
          oV = sV - KV + gV,
          hV = YV - rV + gV,
          qV = UV - WV + gV,
          GV = CV - dV + gV,
          JV = sV - aV + 2 * gV,
          NV = YV - iV + 2 * gV,
          RV = UV - zV + 2 * gV,
          MV = CV - uV + 2 * gV,
          AV = sV - vV + 3 * gV,
          yV = YV - DV + 3 * gV,
          xV = UV - BV + 3 * gV,
          HV = CV - QV + 3 * gV,
          mV = sV - 1 + 4 * gV,
          VX = YV - 1 + 4 * gV,
          XX = UV - 1 + 4 * gV,
          PX = CV - 1 + 4 * gV,
          tX = 255 & LV,
          pX = 255 & TV,
          fX = 255 & wV,
          IX = 255 & nV;
        let SX = .6 - sV * sV - YV * YV - UV * UV - CV * CV;
        if (SX < 0) fV = 0;
        else {
          const VV = pV[tX + pV[pX + pV[fX + pV[IX]]]] % 32 * 4;
          SX *= SX, fV = SX * SX * (ZV[VV] * sV + ZV[VV + 1] * YV + ZV[VV + 2] * UV + ZV[VV + 3] * CV)
        }
        let gX = .6 - oV * oV - hV * hV - qV * qV - GV * GV;
        if (gX < 0) IV = 0;
        else {
          const VV = pV[tX + KV + pV[pX + rV + pV[fX + WV + pV[IX + dV]]]] % 32 * 4;
          gX *= gX, IV = gX * gX * (ZV[VV] * oV + ZV[VV + 1] * hV + ZV[VV + 2] * qV + ZV[VV + 3] * GV)
        }
        let jX = .6 - JV * JV - NV * NV - RV * RV - MV * MV;
        if (jX < 0) jV = 0;
        else {
          const VV = pV[tX + aV + pV[pX + iV + pV[fX + zV + pV[IX + uV]]]] % 32 * 4;
          jX *= jX, jV = jX * jX * (ZV[VV] * JV + ZV[VV + 1] * NV + ZV[VV + 2] * RV + ZV[VV + 3] * MV)
        }
        let ZX = .6 - AV * AV - yV * yV - xV * xV - HV * HV;
        if (ZX < 0) cV = 0;
        else {
          const VV = pV[tX + vV + pV[pX + DV + pV[fX + BV + pV[IX + QV]]]] % 32 * 4;
          ZX *= ZX, cV = ZX * ZX * (ZV[VV] * AV + ZV[VV + 1] * yV + ZV[VV + 2] * xV + ZV[VV + 3] * HV)
        }
        let cX = .6 - mV * mV - VX * VX - XX * XX - PX * PX;
        if (cX < 0) bV = 0;
        else {
          const VV = pV[tX + 1 + pV[pX + 1 + pV[fX + 1 + pV[IX + 1]]]] % 32 * 4;
          cX *= cX, bV = cX * cX * (ZV[VV] * mV + ZV[VV + 1] * VX + ZV[VV + 2] * XX + ZV[VV + 3] * PX)
        }
        return 27 * (fV + IV + jV + cV + bV)
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);