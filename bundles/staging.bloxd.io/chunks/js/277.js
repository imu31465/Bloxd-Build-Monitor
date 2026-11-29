export const id = 277;
export const ids = [277];
export const modules = {
  41338: (XX, RX, CX) => {
    XX.exports = aX;
    var fX = CX(408);

    function aX(XX, RX) {
      if (!(this instanceof aX)) return new aX(XX, RX);
      var CX = fX.create();
      fX.add(CX, XX, RX), this.base = fX.min(fX.create(), XX, CX), this.vec = fX.clone(RX), this.max = fX.max(fX.create(), XX, CX), this.mag = fX.length(this.vec)
    }
    var nX = aX.prototype;
    nX.width = function() {
      return this.vec[0]
    }, nX.height = function() {
      return this.vec[1]
    }, nX.depth = function() {
      return this.vec[2]
    }, nX.x0 = function() {
      return this.base[0]
    }, nX.y0 = function() {
      return this.base[1]
    }, nX.z0 = function() {
      return this.base[2]
    }, nX.x1 = function() {
      return this.max[0]
    }, nX.y1 = function() {
      return this.max[1]
    }, nX.z1 = function() {
      return this.max[2]
    }, nX.translate = function(XX) {
      return fX.add(this.max, this.max, XX), fX.add(this.base, this.base, XX), this
    }, nX.setPosition = function(XX) {
      return fX.add(this.max, XX, this.vec), fX.copy(this.base, XX), this
    }, nX.expand = function(XX) {
      var RX = fX.create(),
        CX = fX.create();
      return fX.max(RX, XX.max, this.max), fX.min(CX, XX.base, this.base), fX.subtract(RX, RX, CX), new aX(CX, RX)
    }, nX.intersects = function(XX) {
      return !(XX.base[0] > this.max[0]) && (!(XX.base[1] > this.max[1]) && (!(XX.base[2] > this.max[2]) && (!(XX.max[0] < this.base[0]) && (!(XX.max[1] < this.base[1]) && !(XX.max[2] < this.base[2])))))
    }, nX.touches = function(XX) {
      var RX = this.union(XX);
      return null !== RX && (0 == RX.width() || 0 == RX.height() || 0 == RX.depth())
    }, nX.union = function(XX) {
      if (!this.intersects(XX)) return null;
      var RX = Math.max(XX.base[0], this.base[0]),
        CX = Math.max(XX.base[1], this.base[1]),
        fX = Math.max(XX.base[2], this.base[2]);
      return new aX([RX, CX, fX], [Math.min(XX.max[0], this.max[0]) - RX, Math.min(XX.max[1], this.max[1]) - CX, Math.min(XX.max[2], this.max[2]) - fX])
    }
  },
  41331: XX => {
    XX.exports = function(XX, RX, CX, fX, aX, nX) {
      var AX = +RX[0],
        oX = +RX[1],
        iX = +RX[2],
        LX = +CX[0],
        cX = +CX[1],
        dX = +CX[2],
        hX = Math.sqrt(LX * LX + cX * cX + dX * dX);
      if (0 === hX) throw new Error("Can't raycast along a zero vector");
      return function(XX, RX, CX, fX, aX, nX, AX, oX, iX, LX) {
        for (var cX = 0, dX = Math.floor, hX = 0 | dX(RX), PX = 0 | dX(CX), GX = 0 | dX(fX), NX = aX > 0 ? 1 : -1, eX = nX > 0 ? 1 : -1, bX = AX > 0 ? 1 : -1, QX = Math.abs(1 / aX), TX = Math.abs(1 / nX), uX = Math.abs(1 / AX), jX = QX < 1 / 0 ? QX * (NX > 0 ? hX + 1 - RX : RX - hX) : 1 / 0, SX = TX < 1 / 0 ? TX * (eX > 0 ? PX + 1 - CX : CX - PX) : 1 / 0, zX = uX < 1 / 0 ? uX * (bX > 0 ? GX + 1 - fX : fX - GX) : 1 / 0, WX = -1; cX <= oX;) {
          var ZX = XX(hX, PX, GX);
          if (ZX) return iX && (iX[0] = RX + cX * aX, iX[1] = CX + cX * nX, iX[2] = fX + cX * AX), LX && (LX[0] = LX[1] = LX[2] = 0, 0 === WX && (LX[0] = -NX), 1 === WX && (LX[1] = -eX), 2 === WX && (LX[2] = -bX)), ZX;
          jX < SX ? jX < zX ? (hX += NX, cX = jX, jX += QX, WX = 0) : (GX += bX, cX = zX, zX += uX, WX = 2) : SX < zX ? (PX += eX, cX = SX, SX += TX, WX = 1) : (GX += bX, cX = zX, zX += uX, WX = 2)
        }
        return iX && (iX[0] = RX + cX * aX, iX[1] = CX + cX * nX, iX[2] = fX + cX * AX), LX && (LX[0] = LX[1] = LX[2] = 0), 0
      }(XX, AX, oX, iX, LX /= hX, cX /= hX, dX /= hX, fX = "undefined" === typeof fX ? 64 : +fX, aX, nX)
    }
  },
  40728: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => oX,
      f: () => nX
    });
    var fX = CX(2868);
    let aX = null;

    function nX(XX) {
      return null !== aX && XX === aX
    }

    function AX() {
      this.rY = !1, this.stopPropagation = !1, this.RD = !1, this.disabled = !1
    }
    class oX {
      constructor(XX, RX) {
        this.version = "0.7.0";
        var CX = Object.assign({}, new AX, RX || {});
        this.element = XX || document, this.rY = !!CX.rY, this.stopPropagation = !!CX.stopPropagation, this.RD = !!CX.RD, this.disabled = !!CX.disabled, this.filterEvents = (XX, RX) => !0, this.ignoreEvent = XX => !1, this.down = new fX.EventEmitter, this.up = new fX.EventEmitter, this.state = {}, this.nD = {
          dx: 0,
          dy: 0,
          jRX: 0,
          SRX: 0,
          zRX: 0
        }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
          lastX: 0,
          lastY: 0,
          currID: null
        }, "loading" !== document.readyState ? LX(this) : document.addEventListener("DOMContentLoaded", (XX => {
          LX(this)
        }), {
          once: !0
        })
      }
      bind(XX) {
        for (var RX = arguments.length, CX = new Array(RX > 1 ? RX - 1 : 0), fX = 1; fX < RX; fX++) CX[fX - 1] = arguments[fX];
        CX.forEach((RX => {
          var CX = this._keyBindmap[RX] || [];
          CX.includes(XX) || (CX.push(XX), this._keyBindmap[RX] = CX)
        })), this.state[XX] = !!this.state[XX], this.pressCount[XX] = this.pressCount[XX] || 0, this.releaseCount[XX] = this.releaseCount[XX] || 0
      }
      unbind(XX) {
        for (var RX in this._keyBindmap) {
          var CX = this._keyBindmap[RX],
            fX = CX.indexOf(XX);
          fX > -1 && CX.splice(fX, 1)
        }
      }
      getBindings() {
        var XX = {};
        for (var RX in this._keyBindmap) {
          this._keyBindmap[RX].forEach((CX => {
            XX[CX] = XX[CX] || [], XX[CX].push(RX)
          }))
        }
        return XX
      }
      Id() {
        iX(this.nD), iX(this.pressCount), iX(this.releaseCount)
      }
    }

    function iX(XX) {
      for (var RX in XX) XX[RX] = 0
    }

    function LX(XX) {
      window.addEventListener("keydown", eX.bind(null, XX, !0), !1), window.addEventListener("keyup", eX.bind(null, XX, !1), !1);
      var RX = {
        passive: !0
      };
      XX.element.addEventListener("touchstart", PX.bind(void 0, XX), {
        passive: !1
      }), XX.element.addEventListener("touchend", NX.bind(void 0, XX), RX), XX.element.addEventListener("mousedown", bX.bind(null, XX, !0), RX), window.document.addEventListener("mouseup", bX.bind(null, XX, !1), RX), XX.element.addEventListener("touchmove", QX.bind(null, XX), RX), XX.element.addEventListener("mousemove", QX.bind(null, XX), RX), window.PointerEvent, XX.element.addEventListener("wheel", TX.bind(null, XX), RX), XX.element.addEventListener("contextmenu", uX.bind(null, XX), !1), window.addEventListener("blur", zX.bind(null, XX), !1)
    }
    var cX = 0,
      dX = 0,
      hX = null;

    function PX(XX, RX) {
      RX.preventDefault(), GX(RX)
    }

    function GX(XX) {
      let RX = !1;
      for (let CX = 0; CX < XX.touches.length; ++CX)
        if (XX.touches[CX].identifier === hX) {
          RX = !0;
          break
        } if (!RX) {
        const RX = XX.changedTouches[0];
        cX = RX.clientX, dX = RX.clientY, hX = RX.identifier
      }
    }

    function NX(XX, RX) {
      for (var CX = RX.changedTouches, fX = 0; fX < CX.length; ++fX) CX[fX].identifier === hX && (hX = null)
    }

    function eX(XX, RX, CX) {
      if (!XX.ignoreEvent(CX)) try {
        WX(XX, CX), RX && CX.isTrusted && !CX.repeat && XX._keyStates[CX.code] && ZX(XX, CX.code)
      } finally {
        JX(CX.code, RX, XX, CX)
      }
    }

    function bX(XX, RX, CX) {
      if (!XX.ignoreEvent(CX)) try {
        WX(XX, CX)
      } finally {
        ! function(XX, RX, CX) {
          if ("pointerId" in CX)
            if (RX) {
              if (null !== XX._touches.currID) return;
              XX._touches.currID = CX.pointerId
            } else {
              if (XX._touches.currID !== CX.pointerId) return;
              XX._touches.currID = null
            } var fX = "button" in CX ? CX.button + 1 : 1;
          JX("Mouse" + fX, RX, XX, CX)
        }(XX, RX, CX)
      }
    }

    function QX(XX, RX) {
      var CX = RX.movementX || RX.mozMovementX || 0,
        fX = RX.movementY || RX.mozMovementY || 0;
      if (RX.touches && 0 === (CX | fX)) {
        var aX = function(XX) {
          GX(XX);
          for (let RX = 0; RX < XX.changedTouches.length; ++RX)
            if (XX.changedTouches[RX].identifier == hX) {
              const CX = XX.changedTouches[RX],
                fX = [CX.clientX - cX, CX.clientY - dX];
              return cX = CX.clientX, dX = CX.clientY, fX
            } return console.error(`Did not find touch id ${hX}`), [0, 0]
        }(RX);
        CX = aX[0], fX = aX[1]
      }
      XX.nD.dx += CX, XX.nD.dy += fX
    }

    function TX(XX, RX) {
      WX(XX, RX);
      var CX = 1;
      switch (RX.deltaMode) {
        case 0:
          CX = 1;
          break;
        case 1:
          CX = 12;
          break;
        case 2:
          CX = XX.element.clientHeight || window.innerHeight
      }
      XX.nD.jRX += (RX.deltaX || 0) * CX, XX.nD.SRX += (RX.deltaY || 0) * CX, XX.nD.zRX += (RX.deltaZ || 0) * CX
    }

    function uX(XX, RX) {
      if (!XX.RD) return RX.preventDefault(), !1
    }
    var jX = {
      AltLeft: "altKey",
      AltRight: "altKey",
      ControlLeft: "ctrlKey",
      ControlRight: "ctrlKey",
      ShiftLeft: "shiftKey",
      ShiftRight: "shiftKey",
      MetaLeft: "metaKey",
      MetaRight: "metaKey"
    };

    function SX(XX, RX) {
      return !!XX[jX[RX]] || ("AltRight" === RX || "ControlLeft" === RX) && "function" === typeof XX.getModifierState && !0 === XX.getModifierState("AltGraph")
    }

    function zX(XX, RX) {
      for (var CX in XX._modifiersHeldThroughBlur = {}, jX) XX._keyStates[CX] && (XX._modifiersHeldThroughBlur[CX] = !0);
      RX && RX.isTrusted && function() {
        try {
          return window.self !== window.top
        } catch (XX) {
          return !0
        }
      }() && (clearTimeout(XX._blurRelease), XX._blurRelease = setTimeout((function() {
        if (!document.hasFocus())
          for (var RX in XX._modifiersHeldThroughBlur = {}, XX._keyStates) XX._keyStates[RX] && !/^Mouse\d/.test(RX) && ZX(XX, RX)
      }), 0))
    }

    function WX(XX, RX) {
      var CX = XX._modifiersHeldThroughBlur;
      if (CX && RX.isTrusted && document.hasFocus())
        for (var fX in CX) delete CX[fX], XX._keyStates[fX] && fX !== RX.code && (SX(RX, fX) || ZX(XX, fX))
    }

    function ZX(XX, RX) {
      const CX = {
          code: RX,
          preventDefault: () => {},
          stopPropagation: () => {}
        },
        fX = aX;
      aX = CX;
      try {
        JX(RX, !1, XX, CX)
      } finally {
        aX = fX
      }
    }

    function JX(XX, RX, CX, fX) {
      var aX = CX._keyBindmap[XX];
      aX && (pX(CX._keyStates[XX], RX) && (CX._keyStates[XX] = RX, aX.forEach((XX => {
        (!CX.filterEvents || CX.filterEvents(fX, XX)) && function(XX, RX, CX, fX) {
          var aX = RX ? CX.pressCount : CX.releaseCount;
          aX[XX] = (aX[XX] || 0) + 1;
          var nX = CX._bindPressCount[XX] || 0;
          (nX += RX ? 1 : -1) < 0 && (nX = 0);
          CX._bindPressCount[XX] = nX;
          var AX = CX.state[XX];
          if (pX(AX, nX)) {
            CX.state[XX] = nX > 0;
            var oX = RX ? CX.down : CX.up;
            CX.disabled || oX.emit(XX, fX)
          }
        }(XX, RX, CX, fX)
      }))), "button" in fX || (CX.rY && !fX.defaultPrevented && fX.preventDefault(), CX.stopPropagation && fX.stopPropagation()))
    }

    function pX(XX, RX) {
      return XX ? !RX : RX
    }
  },
  41319: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => fX
    });
    class fX {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
        this.Jm = !1, this.Km = !1, this.mF = 30, this.Qm = 0, this.qm = 100, this.Lb = !1, this.fullscreen = !1, this.fW = function(XX) {}, this.Im = function(XX, RX, CX) {}, this.sd = function() {}, this.kS = function() {}, this.Av = function() {}, this.onFullscreenChanged = function() {}, this.onPointerLockError = function(XX) {}, this._data = new aX(RX),
          function(XX) {
            if ("loading" === document.readyState) {
              var RX = () => {
                document.removeEventListener("readystatechange", RX), XX()
              };
              document.addEventListener("readystatechange", RX)
            } else setTimeout(XX, 0)
          }((() => {
            ! function(XX) {
              var RX = XX._data,
                CX = RX.nowObject.now();
              RX.lastTickStarted = CX, RX.lastFrameStarted = CX, RX.lastRenderStarted = CX, RX.frameCB = () => function(XX) {
                var RX = XX._data;
                requestAnimationFrame(RX.frameCB), oX(XX);
                var CX = RX.nowObject.now(),
                  fX = CX - RX.lastFrameStarted;
                if (RX.lastFrameStarted = CX, XX.Qm > 0) {
                  RX.renderAccum += fX;
                  var aX = 1e3 / XX.Qm;
                  if (RX.renderAccum < aX) return;
                  RX.renderAccum -= aX, RX.renderAccum > aX && (RX.renderAccum = aX)
                }
                var nX = CX - RX.lastRenderStarted;
                RX.lastRenderStarted = CX;
                var AX = 1e3 / XX.mF,
                  iX = (CX - RX.lastTickStarted) / AX;
                iX < 0 && (iX = 0);
                XX.Im(nX, iX, AX), setTimeout(oX, 0, XX, !0)
              }(XX), RX.intervalCB = () => oX(XX), requestAnimationFrame(RX.frameCB), RX.pollTime > 0 && (RX.intervalID = setInterval(RX.intervalCB, Math.max(RX.pollTime, 1e3 / XX.mF / 2)))
            }(this),
            function(XX, RX) {
              if (!RX) return;
              var CX = !1,
                fX = !1,
                aX = XX => {
                  if (!!XX !== (CX = RX === document.pointerLockElement))
                    if (XX) {
                      var fX = RX.requestPointerLock();
                      fX && fX.catch && fX.catch((XX => {}))
                    } else document.exitPointerLock()
                },
                nX = XX => {
                  !!XX !== (fX = RX === document.fullscreenElement) && (XX ? RX.requestFullscreen ? RX.requestFullscreen() : RX.webkitRequestFullscreen && RX.webkitRequestFullscreen() : document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen && document.webkitExitFullscreen())
                };
              document.addEventListener("pointerlockchange", (fX => {
                CX = RX === document.pointerLockElement, XX.Av(CX)
              })), document.addEventListener("fullscreenchange", (CX => {
                fX = RX === document.fullscreenElement, XX.onFullscreenChanged(fX)
              })), document.addEventListener("pointerlockerror", (fX => {
                CX = RX === document.pointerLockElement, XX.onPointerLockError(fX)
              })), Object.defineProperty(XX, "Lb", {
                get: () => CX,
                set: aX
              }), Object.defineProperty(XX, "fullscreen", {
                get: () => fX,
                set: nX
              }), RX.addEventListener("click", (RX => {
                XX.Jm && aX(!0), XX.Km && nX(!0)
              }));
              var AX = () => XX.kS();
              if (window.ResizeObserver) {
                new ResizeObserver(AX).observe(RX)
              } else window.addEventListener("resize", AX)
            }(this, XX), this.sd()
          }))
      }
    }

    function aX() {
      let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      this.nowObject = performance || Date, this.pollTime = XX, this.renderAccum = 0, this.lastTickStarted = 0, this.lastFrameStarted = 0, this.lastRenderStarted = 0, this.avgTickTime = 2, this.frameCB = null, this.intervalCB = null, this.intervalID = -1
    }
    var nX = 3,
      AX = 20;

    function oX(XX) {
      for (var RX = XX._data, CX = 1e3 / XX.mF, fX = RX.nowObject.now() + AX, aX = 0; RX.nowObject.now() >= RX.lastTickStarted + CX && RX.nowObject.now() < fX && ++aX <= nX;) XX.fW(CX), RX.lastTickStarted += CX;
      var oX = 5 * (CX + 5),
        iX = RX.nowObject.now();
      if (iX - RX.lastTickStarted > oX)
        for (; iX >= RX.lastTickStarted + CX;) RX.lastTickStarted += CX
    }
  },
  40589: (XX, RX, CX) => {
    function fX(XX, RX, CX, fX, aX) {
      var nX = {};
      return Object.keys(fX).forEach((function(XX) {
        nX[XX] = fX[XX]
      })), nX.enumerable = !!nX.enumerable, nX.configurable = !!nX.configurable, ("value" in nX || nX.initializer) && (nX.writable = !0), nX = CX.slice().reverse().reduce((function(CX, fX) {
        return fX(XX, RX, CX) || CX
      }), nX), aX && void 0 !== nX.initializer && (nX.value = nX.initializer ? nX.initializer.call(aX) : void 0, nX.initializer = void 0), void 0 === nX.initializer && (Object.defineProperty(XX, RX, nX), nX = null), nX
    }
    CX.d(RX, {
      b: () => fX
    })
  },
  40586: (XX, RX, CX) => {
    function fX(XX, RX, CX, fX) {
      CX && Object.defineProperty(XX, RX, {
        enumerable: CX.enumerable,
        configurable: CX.configurable,
        writable: CX.writable,
        value: CX.initializer ? CX.initializer.call(fX) : void 0
      })
    }
    CX.d(RX, {
      b: () => fX
    })
  },
  40274: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX
    });
    var fX = CX(40278);
    const aX = (XX, RX, CX) => XX ? XX.getClassName && "Mesh" === XX.getClassName() ? null : !XX.getClassName || "SubMesh" !== XX.getClassName() && "PhysicsBody" !== XX.getClassName() ? XX.clone ? XX.clone() : Array.isArray(XX) ? XX.slice() : CX && "object" === typeof XX ? {
      ...XX
    } : null : XX.clone(RX) : null;
    class nX {
      static DeepCopy(XX, RX, CX, nX) {
        let AX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const oX = function(XX) {
          const RX = [];
          do {
            const CX = Object.getOwnPropertyNames(XX);
            for (const XX of CX) - 1 === RX.indexOf(XX) && RX.push(XX)
          } while (XX = Object.getPrototypeOf(XX));
          return RX
        }(XX);
        for (const LX of oX) {
          if ("_" === LX[0] && (!nX || -1 === nX.indexOf(LX))) continue;
          if (LX.endsWith("Observable")) continue;
          if (CX && -1 !== CX.indexOf(LX)) continue;
          const oX = XX[LX],
            cX = typeof oX;
          if ("function" !== cX) try {
            if ("object" === cX)
              if (oX instanceof Uint8Array) RX[LX] = Uint8Array.from(oX);
              else if (oX instanceof Array) {
              if (RX[LX] = [], oX.length > 0)
                if ("object" == typeof oX[0])
                  for (let XX = 0; XX < oX.length; XX++) {
                    const CX = aX(oX[XX], RX, AX); - 1 === RX[LX].indexOf(CX) && RX[LX].push(CX)
                  } else RX[LX] = oX.slice(0)
            } else RX[LX] = aX(oX, RX, AX);
            else RX[LX] = oX
          } catch (iX) {
            fX.e.Warn(iX.message)
          }
        }
      }
    }
  },
  40311: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => aX,
      f: () => nX,
      i: () => AX,
      j: () => oX
    });
    var fX = CX(38664);
    class aX {
      constructor(XX, RX, CX) {
        this.gradient = XX, this.color1 = RX, this.color2 = CX
      }
      getColorToRef(XX) {
        this.color2 ? fX.d.LerpToRef(this.color1, this.color2, Math.random(), XX) : XX.YV(this.color1)
      }
    }
    class nX {
      constructor(XX, RX) {
        this.gradient = XX, this.color = RX
      }
    }
    class AX {
      constructor(XX, RX, CX) {
        this.gradient = XX, this.factor1 = RX, this.factor2 = CX
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class oX {
      static GetCurrentGradient(XX, RX, CX) {
        if (RX[0].gradient > XX) return void CX(RX[0], RX[0], 1);
        for (let aX = 0; aX < RX.length - 1; aX++) {
          const fX = RX[aX],
            nX = RX[aX + 1];
          if (XX >= fX.gradient && XX <= nX.gradient) {
            return void CX(fX, nX, (XX - fX.gradient) / (nX.gradient - fX.gradient))
          }
        }
        const fX = RX.length - 1;
        CX(RX[fX], RX[fX], 1)
      }
    }
  },
  40278: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => fX
    });
    class fX {
      static _CheckLimit(XX, RX) {
        let CX = fX._LogLimitOutputs[XX];
        return CX ? CX.current++ : (CX = {
          limit: RX,
          current: 1
        }, fX._LogLimitOutputs[XX] = CX), CX.current <= CX.limit
      }
      static _GenerateLimitMessage(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const CX = fX._LogLimitOutputs[XX];
        if (!CX || !fX.MessageLimitReached) return;
        const aX = this._Levels[RX];
        CX.current === CX.limit && fX[aX.name](fX.MessageLimitReached.replace(/%LIMIT%/g, "" + CX.limit).replace(/%TYPE%/g, aX.name ?? ""))
      }
      static _AddLogEntry(XX) {
        fX._LogCache = XX + fX._LogCache, fX.OnNewCacheEntry && fX.OnNewCacheEntry(XX)
      }
      static _FormatMessage(XX) {
        const RX = XX => XX < 10 ? "0" + XX : "" + XX,
          CX = new Date;
        return "[" + RX(CX.getHours()) + ":" + RX(CX.getMinutes()) + ":" + RX(CX.getSeconds()) + "]: " + XX
      }
      static _LogDisabled(XX, RX) {}
      static _LogEnabled() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          RX = arguments.length > 1 ? arguments[1] : void 0,
          CX = arguments.length > 2 ? arguments[2] : void 0;
        const aX = Array.isArray(RX) ? RX[0] : RX;
        if (void 0 !== CX && !fX._CheckLimit(aX, CX)) return;
        const nX = fX._FormatMessage(aX),
          AX = this._Levels[XX],
          oX = Array.isArray(RX) ? RX.slice(1) : [];
        AX.logFunc && AX.logFunc("BJS - " + nX, ...oX);
        const iX = `<div style='color:${AX.color}'>${nX}</div><br>`;
        fX._AddLogEntry(iX), fX._GenerateLimitMessage(aX, XX)
      }
      static get LogCache() {
        return fX._LogCache
      }
      static ClearLogCache() {
        fX._LogCache = "", fX._LogLimitOutputs = {}, fX.errorsCount = 0
      }
      static set LogLevels(XX) {
        fX.Log = fX._LogDisabled, fX.Warn = fX._LogDisabled, fX.Error = fX._LogDisabled;
        const RX = [fX.MessageLogLevel, fX.WarningLogLevel, fX.ErrorLogLevel];
        for (const CX of RX)
          if ((XX & CX) === CX) {
            const XX = this._Levels[CX];
            fX[XX.name] = fX._LogEnabled.bind(fX, CX)
          }
      }
    }
    fX.NoneLogLevel = 0, fX.MessageLogLevel = 1, fX.WarningLogLevel = 2, fX.ErrorLogLevel = 4, fX.AllLogLevel = 7, fX.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", fX._LogCache = "", fX._LogLimitOutputs = {}, fX._Levels = [{}, {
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
    }], fX.errorsCount = 0, fX.Log = fX._LogEnabled.bind(fX, fX.MessageLogLevel), fX.Warn = fX._LogEnabled.bind(fX, fX.WarningLogLevel), fX.Error = fX._LogEnabled.bind(fX, fX.ErrorLogLevel)
  },
  40317: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => AX
    });
    var fX = CX(38547),
      aX = CX(38584),
      nX = CX(40274);
    class AX {
      constructor() {
        this.direction1 = new fX.r(0, 1, 0), this.direction2 = new fX.r(0, 1, 0), this.minEmitBox = new fX.r(-.5, -.5, -.5), this.maxEmitBox = new fX.r(.5, .5, .5)
      }
      startDirectionFunction(XX, RX, CX, nX) {
        const AX = (0, aX.RandomRange)(this.direction1.x, this.direction2.x),
          oX = (0, aX.RandomRange)(this.direction1.y, this.direction2.y),
          iX = (0, aX.RandomRange)(this.direction1.z, this.direction2.z);
        if (nX) return RX.x = AX, RX.y = oX, void(RX.z = iX);
        fX.r.TransformNormalFromFloatsToRef(AX, oX, iX, XX, RX)
      }
      startPositionFunction(XX, RX, CX, nX) {
        const AX = (0, aX.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          oX = (0, aX.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          iX = (0, aX.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (nX) return RX.x = AX, RX.y = oX, void(RX.z = iX);
        fX.r.TransformCoordinatesFromFloatsToRef(AX, oX, iX, XX, RX)
      }
      clone() {
        const XX = new AX;
        return nX.e.DeepCopy(this, XX), XX
      }
      applyToShader(XX) {
        XX.setVector3("direction1", this.direction1), XX.setVector3("direction2", this.direction2), XX.setVector3("minEmitBox", this.minEmitBox), XX.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(XX) {
        XX.addUniform("direction1", 3), XX.addUniform("direction2", 3), XX.addUniform("minEmitBox", 3), XX.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const XX = {};
        return XX.type = this.getClassName(), XX.direction1 = this.direction1.CaX(), XX.direction2 = this.direction2.CaX(), XX.minEmitBox = this.minEmitBox.CaX(), XX.maxEmitBox = this.maxEmitBox.CaX(), XX
      }
      parse(XX) {
        fX.r.FromArrayToRef(XX.direction1, 0, this.direction1), fX.r.FromArrayToRef(XX.direction2, 0, this.direction2), fX.r.FromArrayToRef(XX.minEmitBox, 0, this.minEmitBox), fX.r.FromArrayToRef(XX.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  40269: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => oX,
      h: () => AX
    });
    var fX = CX(38547),
      aX = CX(38584),
      nX = CX(40274);
    class AX {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          aX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = XX, this.height = RX, this.radiusRange = CX, this.directionRandomizer = aX, this._tempVector = fX.r.Zero()
      }
      startDirectionFunction(XX, RX, CX, nX, AX) {
        CX.position.subtractToRef(XX.getTranslation(), this._tempVector), this._tempVector.normalize(), fX.r.TransformNormalToRef(this._tempVector, AX, this._tempVector);
        const oX = (0, aX.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let iX = Math.atan2(this._tempVector.x, this._tempVector.z);
        iX += (0, aX.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = oX, this._tempVector.x = Math.sin(iX), this._tempVector.z = Math.cos(iX), this._tempVector.normalize(), nX ? RX.YV(this._tempVector) : fX.r.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, XX, RX)
      }
      startPositionFunction(XX, RX, CX, nX) {
        const AX = (0, aX.RandomRange)(-this.height / 2, this.height / 2),
          oX = (0, aX.RandomRange)(0, 2 * Math.PI),
          iX = (0, aX.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          LX = Math.sqrt(iX) * this.radius,
          cX = LX * Math.cos(oX),
          dX = LX * Math.sin(oX);
        nX ? RX.LXX(cX, AX, dX) : fX.r.TransformCoordinatesFromFloatsToRef(cX, AX, dX, XX, RX)
      }
      clone() {
        const XX = new AX(this.radius, this.directionRandomizer);
        return nX.e.DeepCopy(this, XX), XX
      }
      applyToShader(XX) {
        XX.setFloat("radius", this.radius), XX.setFloat("height", this.height), XX.setFloat("radiusRange", this.radiusRange), XX.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(XX) {
        XX.addUniform("radius", 1), XX.addUniform("height", 1), XX.addUniform("radiusRange", 1), XX.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const XX = {};
        return XX.type = this.getClassName(), XX.radius = this.radius, XX.height = this.height, XX.radiusRange = this.radiusRange, XX.directionRandomizer = this.directionRandomizer, XX
      }
      parse(XX) {
        this.radius = XX.radius, this.height = XX.height, this.radiusRange = XX.radiusRange, this.directionRandomizer = XX.directionRandomizer
      }
    }
    class oX extends AX {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          aX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new fX.r(0, 1, 0),
          nX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new fX.r(0, 1, 0);
        super(XX, RX, CX), this.direction1 = aX, this.direction2 = nX
      }
      startDirectionFunction(XX, RX, CX, nX) {
        const AX = (0, aX.RandomRange)(this.direction1.x, this.direction2.x),
          oX = (0, aX.RandomRange)(this.direction1.y, this.direction2.y),
          iX = (0, aX.RandomRange)(this.direction1.z, this.direction2.z);
        nX ? RX.LXX(AX, oX, iX) : fX.r.TransformNormalFromFloatsToRef(AX, oX, iX, XX, RX)
      }
      clone() {
        const XX = new oX(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return nX.e.DeepCopy(this, XX), XX
      }
      applyToShader(XX) {
        XX.setFloat("radius", this.radius), XX.setFloat("height", this.height), XX.setFloat("radiusRange", this.radiusRange), XX.setVector3("direction1", this.direction1), XX.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(XX) {
        XX.addUniform("radius", 1), XX.addUniform("height", 1), XX.addUniform("radiusRange", 1), XX.addUniform("direction1", 3), XX.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const XX = super.serialize();
        return XX.direction1 = this.direction1.CaX(), XX.direction2 = this.direction2.CaX(), XX
      }
      parse(XX) {
        super.parse(XX), fX.r.FromArrayToRef(XX.direction1, 0, this.direction1), fX.r.FromArrayToRef(XX.direction2, 0, this.direction2)
      }
    }
  },
  40400: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => dX
    });
    const fX = .5 * (Math.sqrt(3) - 1),
      aX = (3 - Math.sqrt(3)) / 6,
      nX = 1 / 3,
      AX = 1 / 6,
      oX = (Math.sqrt(5) - 1) / 4,
      iX = (5 - Math.sqrt(5)) / 20,
      LX = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
      cX = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
    const dX = class {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        const RX = "function" == typeof XX ? XX : function(XX) {
          let RX = 0,
            CX = 0,
            fX = 0,
            aX = 1;
          const nX = function() {
            let XX = 4022871197;
            return function(RX) {
              RX = RX.toString();
              for (let CX = 0; CX < RX.length; CX++) {
                XX += RX.charCodeAt(CX);
                let fX = .02519603282416938 * XX;
                XX = fX >>> 0, fX -= XX, fX *= XX, XX = fX >>> 0, fX -= XX, XX += 4294967296 * fX
              }
              return 2.3283064365386963e-10 * (XX >>> 0)
            }
          }();
          RX = nX(" "), CX = nX(" "), fX = nX(" "), RX -= nX(XX), RX < 0 && (RX += 1);
          CX -= nX(XX), CX < 0 && (CX += 1);
          fX -= nX(XX), fX < 0 && (fX += 1);
          return function() {
            const XX = 2091639 * RX + 2.3283064365386963e-10 * aX;
            return RX = CX, CX = fX, fX = XX - (aX = 0 | XX)
          }
        }(XX);
        this.p = function(XX) {
          const RX = new Uint8Array(256);
          for (let CX = 0; CX < 256; CX++) RX[CX] = CX;
          for (let CX = 0; CX < 255; CX++) {
            const fX = CX + ~~(XX() * (256 - CX)),
              aX = RX[CX];
            RX[CX] = RX[fX], RX[fX] = aX
          }
          return RX
        }(RX), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
        for (let CX = 0; CX < 512; CX++) this.perm[CX] = this.p[255 & CX], this.permMod12[CX] = this.perm[CX] % 12
      }
      noise2D(XX, RX) {
        const CX = this.permMod12,
          nX = this.perm;
        let AX = 0,
          oX = 0,
          iX = 0;
        const cX = (XX + RX) * fX,
          dX = Math.floor(XX + cX),
          hX = Math.floor(RX + cX),
          PX = (dX + hX) * aX,
          GX = XX - (dX - PX),
          NX = RX - (hX - PX);
        let eX, bX;
        GX > NX ? (eX = 1, bX = 0) : (eX = 0, bX = 1);
        const QX = GX - eX + aX,
          TX = NX - bX + aX,
          uX = GX - 1 + 2 * aX,
          jX = NX - 1 + 2 * aX,
          SX = 255 & dX,
          zX = 255 & hX;
        let WX = .5 - GX * GX - NX * NX;
        if (WX >= 0) {
          const XX = 3 * CX[SX + nX[zX]];
          WX *= WX, AX = WX * WX * (LX[XX] * GX + LX[XX + 1] * NX)
        }
        let ZX = .5 - QX * QX - TX * TX;
        if (ZX >= 0) {
          const XX = 3 * CX[SX + eX + nX[zX + bX]];
          ZX *= ZX, oX = ZX * ZX * (LX[XX] * QX + LX[XX + 1] * TX)
        }
        let JX = .5 - uX * uX - jX * jX;
        if (JX >= 0) {
          const XX = 3 * CX[SX + 1 + nX[zX + 1]];
          JX *= JX, iX = JX * JX * (LX[XX] * uX + LX[XX + 1] * jX)
        }
        return 70 * (AX + oX + iX)
      }
      noise3D(XX, RX, CX) {
        const fX = this.permMod12,
          aX = this.perm;
        let oX, iX, cX, dX;
        const hX = (XX + RX + CX) * nX,
          PX = Math.floor(XX + hX),
          GX = Math.floor(RX + hX),
          NX = Math.floor(CX + hX),
          eX = (PX + GX + NX) * AX,
          bX = XX - (PX - eX),
          QX = RX - (GX - eX),
          TX = CX - (NX - eX);
        let uX, jX, SX, zX, WX, ZX;
        bX >= QX ? QX >= TX ? (uX = 1, jX = 0, SX = 0, zX = 1, WX = 1, ZX = 0) : bX >= TX ? (uX = 1, jX = 0, SX = 0, zX = 1, WX = 0, ZX = 1) : (uX = 0, jX = 0, SX = 1, zX = 1, WX = 0, ZX = 1) : QX < TX ? (uX = 0, jX = 0, SX = 1, zX = 0, WX = 1, ZX = 1) : bX < TX ? (uX = 0, jX = 1, SX = 0, zX = 0, WX = 1, ZX = 1) : (uX = 0, jX = 1, SX = 0, zX = 1, WX = 1, ZX = 0);
        const JX = bX - uX + AX,
          pX = QX - jX + AX,
          BX = TX - SX + AX,
          VX = bX - zX + 2 * AX,
          MX = QX - WX + 2 * AX,
          UX = TX - ZX + 2 * AX,
          FX = bX - 1 + .5,
          xX = QX - 1 + .5,
          yX = TX - 1 + .5,
          kX = 255 & PX,
          mX = 255 & GX,
          vX = 255 & NX;
        let KX = .6 - bX * bX - QX * QX - TX * TX;
        if (KX < 0) oX = 0;
        else {
          const XX = 3 * fX[kX + aX[mX + aX[vX]]];
          KX *= KX, oX = KX * KX * (LX[XX] * bX + LX[XX + 1] * QX + LX[XX + 2] * TX)
        }
        let qX = .6 - JX * JX - pX * pX - BX * BX;
        if (qX < 0) iX = 0;
        else {
          const XX = 3 * fX[kX + uX + aX[mX + jX + aX[vX + SX]]];
          qX *= qX, iX = qX * qX * (LX[XX] * JX + LX[XX + 1] * pX + LX[XX + 2] * BX)
        }
        let lX = .6 - VX * VX - MX * MX - UX * UX;
        if (lX < 0) cX = 0;
        else {
          const XX = 3 * fX[kX + zX + aX[mX + WX + aX[vX + ZX]]];
          lX *= lX, cX = lX * lX * (LX[XX] * VX + LX[XX + 1] * MX + LX[XX + 2] * UX)
        }
        let YX = .6 - FX * FX - xX * xX - yX * yX;
        if (YX < 0) dX = 0;
        else {
          const XX = 3 * fX[kX + 1 + aX[mX + 1 + aX[vX + 1]]];
          YX *= YX, dX = YX * YX * (LX[XX] * FX + LX[XX + 1] * xX + LX[XX + 2] * yX)
        }
        return 32 * (oX + iX + cX + dX)
      }
      noise4D(XX, RX, CX, fX) {
        const aX = this.perm;
        let nX, AX, LX, dX, hX;
        const PX = (XX + RX + CX + fX) * oX,
          GX = Math.floor(XX + PX),
          NX = Math.floor(RX + PX),
          eX = Math.floor(CX + PX),
          bX = Math.floor(fX + PX),
          QX = (GX + NX + eX + bX) * iX,
          TX = XX - (GX - QX),
          uX = RX - (NX - QX),
          jX = CX - (eX - QX),
          SX = fX - (bX - QX);
        let zX = 0,
          WX = 0,
          ZX = 0,
          JX = 0;
        TX > uX ? zX++ : WX++, TX > jX ? zX++ : ZX++, TX > SX ? zX++ : JX++, uX > jX ? WX++ : ZX++, uX > SX ? WX++ : JX++, jX > SX ? ZX++ : JX++;
        const pX = zX >= 3 ? 1 : 0,
          BX = WX >= 3 ? 1 : 0,
          VX = ZX >= 3 ? 1 : 0,
          MX = JX >= 3 ? 1 : 0,
          UX = zX >= 2 ? 1 : 0,
          FX = WX >= 2 ? 1 : 0,
          xX = ZX >= 2 ? 1 : 0,
          yX = JX >= 2 ? 1 : 0,
          kX = zX >= 1 ? 1 : 0,
          mX = WX >= 1 ? 1 : 0,
          vX = ZX >= 1 ? 1 : 0,
          KX = JX >= 1 ? 1 : 0,
          qX = TX - pX + iX,
          lX = uX - BX + iX,
          YX = jX - VX + iX,
          DX = SX - MX + iX,
          IX = TX - UX + 2 * iX,
          wX = uX - FX + 2 * iX,
          HX = jX - xX + 2 * iX,
          sX = SX - yX + 2 * iX,
          OX = TX - kX + 3 * iX,
          gX = uX - mX + 3 * iX,
          EX = jX - vX + 3 * iX,
          tX = SX - KX + 3 * iX,
          rX = TX - 1 + 4 * iX,
          XR = uX - 1 + 4 * iX,
          RR = jX - 1 + 4 * iX,
          CR = SX - 1 + 4 * iX,
          fR = 255 & GX,
          aR = 255 & NX,
          nR = 255 & eX,
          AR = 255 & bX;
        let oR = .6 - TX * TX - uX * uX - jX * jX - SX * SX;
        if (oR < 0) nX = 0;
        else {
          const XX = aX[fR + aX[aR + aX[nR + aX[AR]]]] % 32 * 4;
          oR *= oR, nX = oR * oR * (cX[XX] * TX + cX[XX + 1] * uX + cX[XX + 2] * jX + cX[XX + 3] * SX)
        }
        let iR = .6 - qX * qX - lX * lX - YX * YX - DX * DX;
        if (iR < 0) AX = 0;
        else {
          const XX = aX[fR + pX + aX[aR + BX + aX[nR + VX + aX[AR + MX]]]] % 32 * 4;
          iR *= iR, AX = iR * iR * (cX[XX] * qX + cX[XX + 1] * lX + cX[XX + 2] * YX + cX[XX + 3] * DX)
        }
        let LR = .6 - IX * IX - wX * wX - HX * HX - sX * sX;
        if (LR < 0) LX = 0;
        else {
          const XX = aX[fR + UX + aX[aR + FX + aX[nR + xX + aX[AR + yX]]]] % 32 * 4;
          LR *= LR, LX = LR * LR * (cX[XX] * IX + cX[XX + 1] * wX + cX[XX + 2] * HX + cX[XX + 3] * sX)
        }
        let cR = .6 - OX * OX - gX * gX - EX * EX - tX * tX;
        if (cR < 0) dX = 0;
        else {
          const XX = aX[fR + kX + aX[aR + mX + aX[nR + vX + aX[AR + KX]]]] % 32 * 4;
          cR *= cR, dX = cR * cR * (cX[XX] * OX + cX[XX + 1] * gX + cX[XX + 2] * EX + cX[XX + 3] * tX)
        }
        let dR = .6 - rX * rX - XR * XR - RR * RR - CR * CR;
        if (dR < 0) hX = 0;
        else {
          const XX = aX[fR + 1 + aX[aR + 1 + aX[nR + 1 + aX[AR + 1]]]] % 32 * 4;
          dR *= dR, hX = dR * dR * (cX[XX] * rX + cX[XX + 1] * XR + cX[XX + 2] * RR + cX[XX + 3] * CR)
        }
        return 27 * (nX + AX + LX + dX + hX)
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);