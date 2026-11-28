export const id = 277;
export const ids = [277];
export const modules = {
  41294: (JJ, ZJ, cJ) => {
    JJ.exports = sJ;
    var eJ = cJ(387);

    function sJ(JJ, ZJ) {
      if (!(this instanceof sJ)) return new sJ(JJ, ZJ);
      var cJ = eJ.create();
      eJ.add(cJ, JJ, ZJ), this.base = eJ.min(eJ.create(), JJ, cJ), this.vec = eJ.clone(ZJ), this.max = eJ.max(eJ.create(), JJ, cJ), this.mag = eJ.length(this.vec)
    }
    var nJ = sJ.prototype;
    nJ.width = function() {
      return this.vec[0]
    }, nJ.height = function() {
      return this.vec[1]
    }, nJ.depth = function() {
      return this.vec[2]
    }, nJ.x0 = function() {
      return this.base[0]
    }, nJ.y0 = function() {
      return this.base[1]
    }, nJ.z0 = function() {
      return this.base[2]
    }, nJ.x1 = function() {
      return this.max[0]
    }, nJ.y1 = function() {
      return this.max[1]
    }, nJ.z1 = function() {
      return this.max[2]
    }, nJ.translate = function(JJ) {
      return eJ.add(this.max, this.max, JJ), eJ.add(this.base, this.base, JJ), this
    }, nJ.setPosition = function(JJ) {
      return eJ.add(this.max, JJ, this.vec), eJ.copy(this.base, JJ), this
    }, nJ.expand = function(JJ) {
      var ZJ = eJ.create(),
        cJ = eJ.create();
      return eJ.max(ZJ, JJ.max, this.max), eJ.min(cJ, JJ.base, this.base), eJ.subtract(ZJ, ZJ, cJ), new sJ(cJ, ZJ)
    }, nJ.intersects = function(JJ) {
      return !(JJ.base[0] > this.max[0]) && (!(JJ.base[1] > this.max[1]) && (!(JJ.base[2] > this.max[2]) && (!(JJ.max[0] < this.base[0]) && (!(JJ.max[1] < this.base[1]) && !(JJ.max[2] < this.base[2])))))
    }, nJ.touches = function(JJ) {
      var ZJ = this.union(JJ);
      return null !== ZJ && (0 == ZJ.width() || 0 == ZJ.height() || 0 == ZJ.depth())
    }, nJ.union = function(JJ) {
      if (!this.intersects(JJ)) return null;
      var ZJ = Math.max(JJ.base[0], this.base[0]),
        cJ = Math.max(JJ.base[1], this.base[1]),
        eJ = Math.max(JJ.base[2], this.base[2]);
      return new sJ([ZJ, cJ, eJ], [Math.min(JJ.max[0], this.max[0]) - ZJ, Math.min(JJ.max[1], this.max[1]) - cJ, Math.min(JJ.max[2], this.max[2]) - eJ])
    }
  },
  41285: JJ => {
    JJ.exports = function(JJ, ZJ, cJ, eJ, sJ, nJ) {
      var WJ = +ZJ[0],
        PJ = +ZJ[1],
        xJ = +ZJ[2],
        FJ = +cJ[0],
        iJ = +cJ[1],
        hJ = +cJ[2],
        SJ = Math.sqrt(FJ * FJ + iJ * iJ + hJ * hJ);
      if (0 === SJ) throw new Error("Can't raycast along a zero vector");
      return function(JJ, ZJ, cJ, eJ, sJ, nJ, WJ, PJ, xJ, FJ) {
        for (var iJ = 0, hJ = Math.floor, SJ = 0 | hJ(ZJ), RJ = 0 | hJ(cJ), CJ = 0 | hJ(eJ), tJ = sJ > 0 ? 1 : -1, gJ = nJ > 0 ? 1 : -1, pJ = WJ > 0 ? 1 : -1, qJ = Math.abs(1 / sJ), jJ = Math.abs(1 / nJ), IJ = Math.abs(1 / WJ), wJ = qJ < 1 / 0 ? qJ * (tJ > 0 ? SJ + 1 - ZJ : ZJ - SJ) : 1 / 0, LJ = jJ < 1 / 0 ? jJ * (gJ > 0 ? RJ + 1 - cJ : cJ - RJ) : 1 / 0, AJ = IJ < 1 / 0 ? IJ * (pJ > 0 ? CJ + 1 - eJ : eJ - CJ) : 1 / 0, bJ = -1; iJ <= PJ;) {
          var EJ = JJ(SJ, RJ, CJ);
          if (EJ) return xJ && (xJ[0] = ZJ + iJ * sJ, xJ[1] = cJ + iJ * nJ, xJ[2] = eJ + iJ * WJ), FJ && (FJ[0] = FJ[1] = FJ[2] = 0, 0 === bJ && (FJ[0] = -tJ), 1 === bJ && (FJ[1] = -gJ), 2 === bJ && (FJ[2] = -pJ)), EJ;
          wJ < LJ ? wJ < AJ ? (SJ += tJ, iJ = wJ, wJ += qJ, bJ = 0) : (CJ += pJ, iJ = AJ, AJ += IJ, bJ = 2) : LJ < AJ ? (RJ += gJ, iJ = LJ, LJ += jJ, bJ = 1) : (CJ += pJ, iJ = AJ, AJ += IJ, bJ = 2)
        }
        return xJ && (xJ[0] = ZJ + iJ * sJ, xJ[1] = cJ + iJ * nJ, xJ[2] = eJ + iJ * WJ), FJ && (FJ[0] = FJ[1] = FJ[2] = 0), 0
      }(JJ, WJ, PJ, xJ, FJ /= SJ, iJ /= SJ, hJ /= SJ, eJ = "undefined" === typeof eJ ? 64 : +eJ, sJ, nJ)
    }
  },
  40699: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => PJ,
      g: () => nJ
    });
    var eJ = cJ(2869);
    let sJ = null;

    function nJ(JJ) {
      return null !== sJ && JJ === sJ
    }

    function WJ() {
      this.YB = !1, this.stopPropagation = !1, this.uB = !1, this.disabled = !1
    }
    class PJ {
      constructor(JJ, ZJ) {
        this.version = "0.7.0";
        var cJ = Object.assign({}, new WJ, ZJ || {});
        this.element = JJ || document, this.YB = !!cJ.YB, this.stopPropagation = !!cJ.stopPropagation, this.uB = !!cJ.uB, this.disabled = !!cJ.disabled, this.filterEvents = (JJ, ZJ) => !0, this.ignoreEvent = JJ => !1, this.down = new eJ.EventEmitter, this.up = new eJ.EventEmitter, this.state = {}, this.lB = {
          dx: 0,
          dy: 0,
          lZJ: 0,
          NZJ: 0,
          yZJ: 0
        }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
          lastX: 0,
          lastY: 0,
          currID: null
        }, "loading" !== document.readyState ? FJ(this) : document.addEventListener("DOMContentLoaded", (JJ => {
          FJ(this)
        }), {
          once: !0
        })
      }
      bind(JJ) {
        for (var ZJ = arguments.length, cJ = new Array(ZJ > 1 ? ZJ - 1 : 0), eJ = 1; eJ < ZJ; eJ++) cJ[eJ - 1] = arguments[eJ];
        cJ.forEach((ZJ => {
          var cJ = this._keyBindmap[ZJ] || [];
          cJ.includes(JJ) || (cJ.push(JJ), this._keyBindmap[ZJ] = cJ)
        })), this.state[JJ] = !!this.state[JJ], this.pressCount[JJ] = this.pressCount[JJ] || 0, this.releaseCount[JJ] = this.releaseCount[JJ] || 0
      }
      unbind(JJ) {
        for (var ZJ in this._keyBindmap) {
          var cJ = this._keyBindmap[ZJ],
            eJ = cJ.indexOf(JJ);
          eJ > -1 && cJ.splice(eJ, 1)
        }
      }
      getBindings() {
        var JJ = {};
        for (var ZJ in this._keyBindmap) {
          this._keyBindmap[ZJ].forEach((cJ => {
            JJ[cJ] = JJ[cJ] || [], JJ[cJ].push(ZJ)
          }))
        }
        return JJ
      }
      rh() {
        xJ(this.lB), xJ(this.pressCount), xJ(this.releaseCount)
      }
    }

    function xJ(JJ) {
      for (var ZJ in JJ) JJ[ZJ] = 0
    }

    function FJ(JJ) {
      window.addEventListener("keydown", gJ.bind(null, JJ, !0), !1), window.addEventListener("keyup", gJ.bind(null, JJ, !1), !1);
      var ZJ = {
        passive: !0
      };
      JJ.element.addEventListener("touchstart", RJ.bind(void 0, JJ), {
        passive: !1
      }), JJ.element.addEventListener("touchend", tJ.bind(void 0, JJ), ZJ), JJ.element.addEventListener("mousedown", pJ.bind(null, JJ, !0), ZJ), window.document.addEventListener("mouseup", pJ.bind(null, JJ, !1), ZJ), JJ.element.addEventListener("touchmove", qJ.bind(null, JJ), ZJ), JJ.element.addEventListener("mousemove", qJ.bind(null, JJ), ZJ), window.PointerEvent, JJ.element.addEventListener("wheel", jJ.bind(null, JJ), ZJ), JJ.element.addEventListener("contextmenu", IJ.bind(null, JJ), !1), window.addEventListener("blur", AJ.bind(null, JJ), !1)
    }
    var iJ = 0,
      hJ = 0,
      SJ = null;

    function RJ(JJ, ZJ) {
      ZJ.preventDefault(), CJ(ZJ)
    }

    function CJ(JJ) {
      let ZJ = !1;
      for (let cJ = 0; cJ < JJ.touches.length; ++cJ)
        if (JJ.touches[cJ].identifier === SJ) {
          ZJ = !0;
          break
        } if (!ZJ) {
        const ZJ = JJ.changedTouches[0];
        iJ = ZJ.clientX, hJ = ZJ.clientY, SJ = ZJ.identifier
      }
    }

    function tJ(JJ, ZJ) {
      for (var cJ = ZJ.changedTouches, eJ = 0; eJ < cJ.length; ++eJ) cJ[eJ].identifier === SJ && (SJ = null)
    }

    function gJ(JJ, ZJ, cJ) {
      if (!JJ.ignoreEvent(cJ)) try {
        bJ(JJ, cJ), ZJ && cJ.isTrusted && !cJ.repeat && JJ._keyStates[cJ.code] && EJ(JJ, cJ.code)
      } finally {
        HJ(cJ.code, ZJ, JJ, cJ)
      }
    }

    function pJ(JJ, ZJ, cJ) {
      if (!JJ.ignoreEvent(cJ)) try {
        bJ(JJ, cJ)
      } finally {
        ! function(JJ, ZJ, cJ) {
          if ("pointerId" in cJ)
            if (ZJ) {
              if (null !== JJ._touches.currID) return;
              JJ._touches.currID = cJ.pointerId
            } else {
              if (JJ._touches.currID !== cJ.pointerId) return;
              JJ._touches.currID = null
            } var eJ = "button" in cJ ? cJ.button + 1 : 1;
          HJ("Mouse" + eJ, ZJ, JJ, cJ)
        }(JJ, ZJ, cJ)
      }
    }

    function qJ(JJ, ZJ) {
      var cJ = ZJ.movementX || ZJ.mozMovementX || 0,
        eJ = ZJ.movementY || ZJ.mozMovementY || 0;
      if (ZJ.touches && 0 === (cJ | eJ)) {
        var sJ = function(JJ) {
          CJ(JJ);
          for (let ZJ = 0; ZJ < JJ.changedTouches.length; ++ZJ)
            if (JJ.changedTouches[ZJ].identifier == SJ) {
              const cJ = JJ.changedTouches[ZJ],
                eJ = [cJ.clientX - iJ, cJ.clientY - hJ];
              return iJ = cJ.clientX, hJ = cJ.clientY, eJ
            } return console.error(`Did not find touch id ${SJ}`), [0, 0]
        }(ZJ);
        cJ = sJ[0], eJ = sJ[1]
      }
      JJ.lB.dx += cJ, JJ.lB.dy += eJ
    }

    function jJ(JJ, ZJ) {
      bJ(JJ, ZJ);
      var cJ = 1;
      switch (ZJ.deltaMode) {
        case 0:
          cJ = 1;
          break;
        case 1:
          cJ = 12;
          break;
        case 2:
          cJ = JJ.element.clientHeight || window.innerHeight
      }
      JJ.lB.lZJ += (ZJ.deltaX || 0) * cJ, JJ.lB.NZJ += (ZJ.deltaY || 0) * cJ, JJ.lB.yZJ += (ZJ.deltaZ || 0) * cJ
    }

    function IJ(JJ, ZJ) {
      if (!JJ.uB) return ZJ.preventDefault(), !1
    }
    var wJ = {
      AltLeft: "altKey",
      AltRight: "altKey",
      ControlLeft: "ctrlKey",
      ControlRight: "ctrlKey",
      ShiftLeft: "shiftKey",
      ShiftRight: "shiftKey",
      MetaLeft: "metaKey",
      MetaRight: "metaKey"
    };

    function LJ(JJ, ZJ) {
      return !!JJ[wJ[ZJ]] || ("AltRight" === ZJ || "ControlLeft" === ZJ) && "function" === typeof JJ.getModifierState && !0 === JJ.getModifierState("AltGraph")
    }

    function AJ(JJ, ZJ) {
      for (var cJ in JJ._modifiersHeldThroughBlur = {}, wJ) JJ._keyStates[cJ] && (JJ._modifiersHeldThroughBlur[cJ] = !0);
      ZJ && ZJ.isTrusted && function() {
        try {
          return window.self !== window.top
        } catch (JJ) {
          return !0
        }
      }() && (clearTimeout(JJ._blurRelease), JJ._blurRelease = setTimeout((function() {
        if (!document.hasFocus())
          for (var ZJ in JJ._modifiersHeldThroughBlur = {}, JJ._keyStates) JJ._keyStates[ZJ] && !/^Mouse\d/.test(ZJ) && EJ(JJ, ZJ)
      }), 0))
    }

    function bJ(JJ, ZJ) {
      var cJ = JJ._modifiersHeldThroughBlur;
      if (cJ && ZJ.isTrusted && document.hasFocus())
        for (var eJ in cJ) delete cJ[eJ], JJ._keyStates[eJ] && eJ !== ZJ.code && (LJ(ZJ, eJ) || EJ(JJ, eJ))
    }

    function EJ(JJ, ZJ) {
      const cJ = {
          code: ZJ,
          preventDefault: () => {},
          stopPropagation: () => {}
        },
        eJ = sJ;
      sJ = cJ;
      try {
        HJ(ZJ, !1, JJ, cJ)
      } finally {
        sJ = eJ
      }
    }

    function HJ(JJ, ZJ, cJ, eJ) {
      var sJ = cJ._keyBindmap[JJ];
      sJ && (aJ(cJ._keyStates[JJ], ZJ) && (cJ._keyStates[JJ] = ZJ, sJ.forEach((JJ => {
        (!cJ.filterEvents || cJ.filterEvents(eJ, JJ)) && function(JJ, ZJ, cJ, eJ) {
          var sJ = ZJ ? cJ.pressCount : cJ.releaseCount;
          sJ[JJ] = (sJ[JJ] || 0) + 1;
          var nJ = cJ._bindPressCount[JJ] || 0;
          (nJ += ZJ ? 1 : -1) < 0 && (nJ = 0);
          cJ._bindPressCount[JJ] = nJ;
          var WJ = cJ.state[JJ];
          if (aJ(WJ, nJ)) {
            cJ.state[JJ] = nJ > 0;
            var PJ = ZJ ? cJ.down : cJ.up;
            cJ.disabled || PJ.emit(JJ, eJ)
          }
        }(JJ, ZJ, cJ, eJ)
      }))), "button" in eJ || (cJ.YB && !eJ.defaultPrevented && eJ.preventDefault(), cJ.stopPropagation && eJ.stopPropagation()))
    }

    function aJ(JJ, ZJ) {
      return JJ ? !ZJ : ZJ
    }
  },
  41270: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ
    });
    class eJ {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
        this.lK = !1, this.NK = !1, this.Nk = 30, this.IK = 0, this.rK = 100, this.tp = !1, this.fullscreen = !1, this.xI = function(JJ) {}, this.ZN = function(JJ, ZJ, cJ) {}, this.Xh = function() {}, this.mq = function() {}, this.FN = function() {}, this.onFullscreenChanged = function() {}, this.onPointerLockError = function(JJ) {}, this._data = new sJ(ZJ),
          function(JJ) {
            if ("loading" === document.readyState) {
              var ZJ = () => {
                document.removeEventListener("readystatechange", ZJ), JJ()
              };
              document.addEventListener("readystatechange", ZJ)
            } else setTimeout(JJ, 0)
          }((() => {
            ! function(JJ) {
              var ZJ = JJ._data,
                cJ = ZJ.nowObject.now();
              ZJ.lastTickStarted = cJ, ZJ.lastFrameStarted = cJ, ZJ.lastRenderStarted = cJ, ZJ.frameCB = () => function(JJ) {
                var ZJ = JJ._data;
                requestAnimationFrame(ZJ.frameCB), PJ(JJ);
                var cJ = ZJ.nowObject.now(),
                  eJ = cJ - ZJ.lastFrameStarted;
                if (ZJ.lastFrameStarted = cJ, JJ.IK > 0) {
                  ZJ.renderAccum += eJ;
                  var sJ = 1e3 / JJ.IK;
                  if (ZJ.renderAccum < sJ) return;
                  ZJ.renderAccum -= sJ, ZJ.renderAccum > sJ && (ZJ.renderAccum = sJ)
                }
                var nJ = cJ - ZJ.lastRenderStarted;
                ZJ.lastRenderStarted = cJ;
                var WJ = 1e3 / JJ.Nk,
                  xJ = (cJ - ZJ.lastTickStarted) / WJ;
                xJ < 0 && (xJ = 0);
                JJ.ZN(nJ, xJ, WJ), setTimeout(PJ, 0, JJ, !0)
              }(JJ), ZJ.intervalCB = () => PJ(JJ), requestAnimationFrame(ZJ.frameCB), ZJ.pollTime > 0 && (ZJ.intervalID = setInterval(ZJ.intervalCB, Math.max(ZJ.pollTime, 1e3 / JJ.Nk / 2)))
            }(this),
            function(JJ, ZJ) {
              if (!ZJ) return;
              var cJ = !1,
                eJ = !1,
                sJ = JJ => {
                  if (!!JJ !== (cJ = ZJ === document.pointerLockElement))
                    if (JJ) {
                      var eJ = ZJ.requestPointerLock();
                      eJ && eJ.catch && eJ.catch((JJ => {}))
                    } else document.exitPointerLock()
                },
                nJ = JJ => {
                  !!JJ !== (eJ = ZJ === document.fullscreenElement) && (JJ ? ZJ.requestFullscreen ? ZJ.requestFullscreen() : ZJ.webkitRequestFullscreen && ZJ.webkitRequestFullscreen() : document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen && document.webkitExitFullscreen())
                };
              document.addEventListener("pointerlockchange", (eJ => {
                cJ = ZJ === document.pointerLockElement, JJ.FN(cJ)
              })), document.addEventListener("fullscreenchange", (cJ => {
                eJ = ZJ === document.fullscreenElement, JJ.onFullscreenChanged(eJ)
              })), document.addEventListener("pointerlockerror", (eJ => {
                cJ = ZJ === document.pointerLockElement, JJ.onPointerLockError(eJ)
              })), Object.defineProperty(JJ, "tp", {
                get: () => cJ,
                set: sJ
              }), Object.defineProperty(JJ, "fullscreen", {
                get: () => eJ,
                set: nJ
              }), ZJ.addEventListener("click", (ZJ => {
                JJ.lK && sJ(!0), JJ.NK && nJ(!0)
              }));
              var WJ = () => JJ.mq();
              if (window.ResizeObserver) {
                new ResizeObserver(WJ).observe(ZJ)
              } else window.addEventListener("resize", WJ)
            }(this, JJ), this.Xh()
          }))
      }
    }

    function sJ() {
      let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      this.nowObject = performance || Date, this.pollTime = JJ, this.renderAccum = 0, this.lastTickStarted = 0, this.lastFrameStarted = 0, this.lastRenderStarted = 0, this.avgTickTime = 2, this.frameCB = null, this.intervalCB = null, this.intervalID = -1
    }
    var nJ = 3,
      WJ = 20;

    function PJ(JJ) {
      for (var ZJ = JJ._data, cJ = 1e3 / JJ.Nk, eJ = ZJ.nowObject.now() + WJ, sJ = 0; ZJ.nowObject.now() >= ZJ.lastTickStarted + cJ && ZJ.nowObject.now() < eJ && ++sJ <= nJ;) JJ.xI(cJ), ZJ.lastTickStarted += cJ;
      var PJ = 5 * (cJ + 5),
        xJ = ZJ.nowObject.now();
      if (xJ - ZJ.lastTickStarted > PJ)
        for (; xJ >= ZJ.lastTickStarted + cJ;) ZJ.lastTickStarted += cJ
    }
  },
  40561: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ, cJ, eJ, sJ) {
      var nJ = {};
      return Object.keys(eJ).forEach((function(JJ) {
        nJ[JJ] = eJ[JJ]
      })), nJ.enumerable = !!nJ.enumerable, nJ.configurable = !!nJ.configurable, ("value" in nJ || nJ.initializer) && (nJ.writable = !0), nJ = cJ.slice().reverse().reduce((function(cJ, eJ) {
        return eJ(JJ, ZJ, cJ) || cJ
      }), nJ), sJ && void 0 !== nJ.initializer && (nJ.value = nJ.initializer ? nJ.initializer.call(sJ) : void 0, nJ.initializer = void 0), void 0 === nJ.initializer && (Object.defineProperty(JJ, ZJ, nJ), nJ = null), nJ
    }
    cJ.d(ZJ, {
      b: () => eJ
    })
  },
  40552: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ, cJ, eJ) {
      cJ && Object.defineProperty(JJ, ZJ, {
        enumerable: cJ.enumerable,
        configurable: cJ.configurable,
        writable: cJ.writable,
        value: cJ.initializer ? cJ.initializer.call(eJ) : void 0
      })
    }
    cJ.d(ZJ, {
      b: () => eJ
    })
  },
  40249: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => nJ
    });
    var eJ = cJ(40256);
    const sJ = (JJ, ZJ, cJ) => JJ ? JJ.getClassName && "Mesh" === JJ.getClassName() ? null : !JJ.getClassName || "SubMesh" !== JJ.getClassName() && "PhysicsBody" !== JJ.getClassName() ? JJ.clone ? JJ.clone() : Array.isArray(JJ) ? JJ.slice() : cJ && "object" === typeof JJ ? {
      ...JJ
    } : null : JJ.clone(ZJ) : null;
    class nJ {
      static DeepCopy(JJ, ZJ, cJ, nJ) {
        let WJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const PJ = function(JJ) {
          const ZJ = [];
          do {
            const cJ = Object.getOwnPropertyNames(JJ);
            for (const JJ of cJ) - 1 === ZJ.indexOf(JJ) && ZJ.push(JJ)
          } while (JJ = Object.getPrototypeOf(JJ));
          return ZJ
        }(JJ);
        for (const FJ of PJ) {
          if ("_" === FJ[0] && (!nJ || -1 === nJ.indexOf(FJ))) continue;
          if (FJ.endsWith("Observable")) continue;
          if (cJ && -1 !== cJ.indexOf(FJ)) continue;
          const PJ = JJ[FJ],
            iJ = typeof PJ;
          if ("function" !== iJ) try {
            if ("object" === iJ)
              if (PJ instanceof Uint8Array) ZJ[FJ] = Uint8Array.from(PJ);
              else if (PJ instanceof Array) {
              if (ZJ[FJ] = [], PJ.length > 0)
                if ("object" == typeof PJ[0])
                  for (let JJ = 0; JJ < PJ.length; JJ++) {
                    const cJ = sJ(PJ[JJ], ZJ, WJ); - 1 === ZJ[FJ].indexOf(cJ) && ZJ[FJ].push(cJ)
                  } else ZJ[FJ] = PJ.slice(0)
            } else ZJ[FJ] = sJ(PJ, ZJ, WJ);
            else ZJ[FJ] = PJ
          } catch (xJ) {
            eJ.b.Warn(xJ.message)
          }
        }
      }
    }
  },
  40286: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => sJ,
      i: () => nJ,
      m: () => WJ,
      p: () => PJ
    });
    var eJ = cJ(38702);
    class sJ {
      constructor(JJ, ZJ, cJ) {
        this.gradient = JJ, this.color1 = ZJ, this.color2 = cJ
      }
      getColorToRef(JJ) {
        this.color2 ? eJ.f.LerpToRef(this.color1, this.color2, Math.random(), JJ) : JJ.yV(this.color1)
      }
    }
    class nJ {
      constructor(JJ, ZJ) {
        this.gradient = JJ, this.color = ZJ
      }
    }
    class WJ {
      constructor(JJ, ZJ, cJ) {
        this.gradient = JJ, this.factor1 = ZJ, this.factor2 = cJ
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class PJ {
      static GetCurrentGradient(JJ, ZJ, cJ) {
        if (ZJ[0].gradient > JJ) return void cJ(ZJ[0], ZJ[0], 1);
        for (let sJ = 0; sJ < ZJ.length - 1; sJ++) {
          const eJ = ZJ[sJ],
            nJ = ZJ[sJ + 1];
          if (JJ >= eJ.gradient && JJ <= nJ.gradient) {
            return void cJ(eJ, nJ, (JJ - eJ.gradient) / (nJ.gradient - eJ.gradient))
          }
        }
        const eJ = ZJ.length - 1;
        cJ(ZJ[eJ], ZJ[eJ], 1)
      }
    }
  },
  40256: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ
    });
    class eJ {
      static _CheckLimit(JJ, ZJ) {
        let cJ = eJ._LogLimitOutputs[JJ];
        return cJ ? cJ.current++ : (cJ = {
          limit: ZJ,
          current: 1
        }, eJ._LogLimitOutputs[JJ] = cJ), cJ.current <= cJ.limit
      }
      static _GenerateLimitMessage(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const cJ = eJ._LogLimitOutputs[JJ];
        if (!cJ || !eJ.MessageLimitReached) return;
        const sJ = this._Levels[ZJ];
        cJ.current === cJ.limit && eJ[sJ.name](eJ.MessageLimitReached.replace(/%LIMIT%/g, "" + cJ.limit).replace(/%TYPE%/g, sJ.name ?? ""))
      }
      static _AddLogEntry(JJ) {
        eJ._LogCache = JJ + eJ._LogCache, eJ.OnNewCacheEntry && eJ.OnNewCacheEntry(JJ)
      }
      static _FormatMessage(JJ) {
        const ZJ = JJ => JJ < 10 ? "0" + JJ : "" + JJ,
          cJ = new Date;
        return "[" + ZJ(cJ.getHours()) + ":" + ZJ(cJ.getMinutes()) + ":" + ZJ(cJ.getSeconds()) + "]: " + JJ
      }
      static _LogDisabled(JJ, ZJ) {}
      static _LogEnabled() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ZJ = arguments.length > 1 ? arguments[1] : void 0,
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        const sJ = Array.isArray(ZJ) ? ZJ[0] : ZJ;
        if (void 0 !== cJ && !eJ._CheckLimit(sJ, cJ)) return;
        const nJ = eJ._FormatMessage(sJ),
          WJ = this._Levels[JJ],
          PJ = Array.isArray(ZJ) ? ZJ.slice(1) : [];
        WJ.logFunc && WJ.logFunc("BJS - " + nJ, ...PJ);
        const xJ = `<div style='color:${WJ.color}'>${nJ}</div><br>`;
        eJ._AddLogEntry(xJ), eJ._GenerateLimitMessage(sJ, JJ)
      }
      static get LogCache() {
        return eJ._LogCache
      }
      static ClearLogCache() {
        eJ._LogCache = "", eJ._LogLimitOutputs = {}, eJ.errorsCount = 0
      }
      static set LogLevels(JJ) {
        eJ.Log = eJ._LogDisabled, eJ.Warn = eJ._LogDisabled, eJ.Error = eJ._LogDisabled;
        const ZJ = [eJ.MessageLogLevel, eJ.WarningLogLevel, eJ.ErrorLogLevel];
        for (const cJ of ZJ)
          if ((JJ & cJ) === cJ) {
            const JJ = this._Levels[cJ];
            eJ[JJ.name] = eJ._LogEnabled.bind(eJ, cJ)
          }
      }
    }
    eJ.NoneLogLevel = 0, eJ.MessageLogLevel = 1, eJ.WarningLogLevel = 2, eJ.ErrorLogLevel = 4, eJ.AllLogLevel = 7, eJ.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", eJ._LogCache = "", eJ._LogLimitOutputs = {}, eJ._Levels = [{}, {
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
    }], eJ.errorsCount = 0, eJ.Log = eJ._LogEnabled.bind(eJ, eJ.MessageLogLevel), eJ.Warn = eJ._LogEnabled.bind(eJ, eJ.WarningLogLevel), eJ.Error = eJ._LogEnabled.bind(eJ, eJ.ErrorLogLevel)
  },
  40294: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => WJ
    });
    var eJ = cJ(38579),
      sJ = cJ(38615),
      nJ = cJ(40249);
    class WJ {
      constructor() {
        this.direction1 = new eJ.o(0, 1, 0), this.direction2 = new eJ.o(0, 1, 0), this.minEmitBox = new eJ.o(-.5, -.5, -.5), this.maxEmitBox = new eJ.o(.5, .5, .5)
      }
      startDirectionFunction(JJ, ZJ, cJ, nJ) {
        const WJ = (0, sJ.RandomRange)(this.direction1.x, this.direction2.x),
          PJ = (0, sJ.RandomRange)(this.direction1.y, this.direction2.y),
          xJ = (0, sJ.RandomRange)(this.direction1.z, this.direction2.z);
        if (nJ) return ZJ.x = WJ, ZJ.y = PJ, void(ZJ.z = xJ);
        eJ.o.TransformNormalFromFloatsToRef(WJ, PJ, xJ, JJ, ZJ)
      }
      startPositionFunction(JJ, ZJ, cJ, nJ) {
        const WJ = (0, sJ.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          PJ = (0, sJ.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          xJ = (0, sJ.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (nJ) return ZJ.x = WJ, ZJ.y = PJ, void(ZJ.z = xJ);
        eJ.o.TransformCoordinatesFromFloatsToRef(WJ, PJ, xJ, JJ, ZJ)
      }
      clone() {
        const JJ = new WJ;
        return nJ.b.DeepCopy(this, JJ), JJ
      }
      applyToShader(JJ) {
        JJ.setVector3("direction1", this.direction1), JJ.setVector3("direction2", this.direction2), JJ.setVector3("minEmitBox", this.minEmitBox), JJ.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(JJ) {
        JJ.addUniform("direction1", 3), JJ.addUniform("direction2", 3), JJ.addUniform("minEmitBox", 3), JJ.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const JJ = {};
        return JJ.type = this.getClassName(), JJ.direction1 = this.direction1.gsJ(), JJ.direction2 = this.direction2.gsJ(), JJ.minEmitBox = this.minEmitBox.gsJ(), JJ.maxEmitBox = this.maxEmitBox.gsJ(), JJ
      }
      parse(JJ) {
        eJ.o.FromArrayToRef(JJ.direction1, 0, this.direction1), eJ.o.FromArrayToRef(JJ.direction2, 0, this.direction2), eJ.o.FromArrayToRef(JJ.minEmitBox, 0, this.minEmitBox), eJ.o.FromArrayToRef(JJ.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  40240: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => PJ,
      g: () => WJ
    });
    var eJ = cJ(38579),
      sJ = cJ(38615),
      nJ = cJ(40249);
    class WJ {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          sJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = JJ, this.height = ZJ, this.radiusRange = cJ, this.directionRandomizer = sJ, this._tempVector = eJ.o.Zero()
      }
      startDirectionFunction(JJ, ZJ, cJ, nJ, WJ) {
        cJ.position.subtractToRef(JJ.getTranslation(), this._tempVector), this._tempVector.normalize(), eJ.o.TransformNormalToRef(this._tempVector, WJ, this._tempVector);
        const PJ = (0, sJ.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let xJ = Math.atan2(this._tempVector.x, this._tempVector.z);
        xJ += (0, sJ.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = PJ, this._tempVector.x = Math.sin(xJ), this._tempVector.z = Math.cos(xJ), this._tempVector.normalize(), nJ ? ZJ.yV(this._tempVector) : eJ.o.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, JJ, ZJ)
      }
      startPositionFunction(JJ, ZJ, cJ, nJ) {
        const WJ = (0, sJ.RandomRange)(-this.height / 2, this.height / 2),
          PJ = (0, sJ.RandomRange)(0, 2 * Math.PI),
          xJ = (0, sJ.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          FJ = Math.sqrt(xJ) * this.radius,
          iJ = FJ * Math.cos(PJ),
          hJ = FJ * Math.sin(PJ);
        nJ ? ZJ.VJJ(iJ, WJ, hJ) : eJ.o.TransformCoordinatesFromFloatsToRef(iJ, WJ, hJ, JJ, ZJ)
      }
      clone() {
        const JJ = new WJ(this.radius, this.directionRandomizer);
        return nJ.b.DeepCopy(this, JJ), JJ
      }
      applyToShader(JJ) {
        JJ.setFloat("radius", this.radius), JJ.setFloat("height", this.height), JJ.setFloat("radiusRange", this.radiusRange), JJ.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(JJ) {
        JJ.addUniform("radius", 1), JJ.addUniform("height", 1), JJ.addUniform("radiusRange", 1), JJ.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const JJ = {};
        return JJ.type = this.getClassName(), JJ.radius = this.radius, JJ.height = this.height, JJ.radiusRange = this.radiusRange, JJ.directionRandomizer = this.directionRandomizer, JJ
      }
      parse(JJ) {
        this.radius = JJ.radius, this.height = JJ.height, this.radiusRange = JJ.radiusRange, this.directionRandomizer = JJ.directionRandomizer
      }
    }
    class PJ extends WJ {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          sJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new eJ.o(0, 1, 0),
          nJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new eJ.o(0, 1, 0);
        super(JJ, ZJ, cJ), this.direction1 = sJ, this.direction2 = nJ
      }
      startDirectionFunction(JJ, ZJ, cJ, nJ) {
        const WJ = (0, sJ.RandomRange)(this.direction1.x, this.direction2.x),
          PJ = (0, sJ.RandomRange)(this.direction1.y, this.direction2.y),
          xJ = (0, sJ.RandomRange)(this.direction1.z, this.direction2.z);
        nJ ? ZJ.VJJ(WJ, PJ, xJ) : eJ.o.TransformNormalFromFloatsToRef(WJ, PJ, xJ, JJ, ZJ)
      }
      clone() {
        const JJ = new PJ(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return nJ.b.DeepCopy(this, JJ), JJ
      }
      applyToShader(JJ) {
        JJ.setFloat("radius", this.radius), JJ.setFloat("height", this.height), JJ.setFloat("radiusRange", this.radiusRange), JJ.setVector3("direction1", this.direction1), JJ.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(JJ) {
        JJ.addUniform("radius", 1), JJ.addUniform("height", 1), JJ.addUniform("radiusRange", 1), JJ.addUniform("direction1", 3), JJ.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const JJ = super.serialize();
        return JJ.direction1 = this.direction1.gsJ(), JJ.direction2 = this.direction2.gsJ(), JJ
      }
      parse(JJ) {
        super.parse(JJ), eJ.o.FromArrayToRef(JJ.direction1, 0, this.direction1), eJ.o.FromArrayToRef(JJ.direction2, 0, this.direction2)
      }
    }
  },
  40384: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => hJ
    });
    const eJ = .5 * (Math.sqrt(3) - 1),
      sJ = (3 - Math.sqrt(3)) / 6,
      nJ = 1 / 3,
      WJ = 1 / 6,
      PJ = (Math.sqrt(5) - 1) / 4,
      xJ = (5 - Math.sqrt(5)) / 20,
      FJ = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
      iJ = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
    const hJ = class {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        const ZJ = "function" == typeof JJ ? JJ : function(JJ) {
          let ZJ = 0,
            cJ = 0,
            eJ = 0,
            sJ = 1;
          const nJ = function() {
            let JJ = 4022871197;
            return function(ZJ) {
              ZJ = ZJ.toString();
              for (let cJ = 0; cJ < ZJ.length; cJ++) {
                JJ += ZJ.charCodeAt(cJ);
                let eJ = .02519603282416938 * JJ;
                JJ = eJ >>> 0, eJ -= JJ, eJ *= JJ, JJ = eJ >>> 0, eJ -= JJ, JJ += 4294967296 * eJ
              }
              return 2.3283064365386963e-10 * (JJ >>> 0)
            }
          }();
          ZJ = nJ(" "), cJ = nJ(" "), eJ = nJ(" "), ZJ -= nJ(JJ), ZJ < 0 && (ZJ += 1);
          cJ -= nJ(JJ), cJ < 0 && (cJ += 1);
          eJ -= nJ(JJ), eJ < 0 && (eJ += 1);
          return function() {
            const JJ = 2091639 * ZJ + 2.3283064365386963e-10 * sJ;
            return ZJ = cJ, cJ = eJ, eJ = JJ - (sJ = 0 | JJ)
          }
        }(JJ);
        this.p = function(JJ) {
          const ZJ = new Uint8Array(256);
          for (let cJ = 0; cJ < 256; cJ++) ZJ[cJ] = cJ;
          for (let cJ = 0; cJ < 255; cJ++) {
            const eJ = cJ + ~~(JJ() * (256 - cJ)),
              sJ = ZJ[cJ];
            ZJ[cJ] = ZJ[eJ], ZJ[eJ] = sJ
          }
          return ZJ
        }(ZJ), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
        for (let cJ = 0; cJ < 512; cJ++) this.perm[cJ] = this.p[255 & cJ], this.permMod12[cJ] = this.perm[cJ] % 12
      }
      noise2D(JJ, ZJ) {
        const cJ = this.permMod12,
          nJ = this.perm;
        let WJ = 0,
          PJ = 0,
          xJ = 0;
        const iJ = (JJ + ZJ) * eJ,
          hJ = Math.floor(JJ + iJ),
          SJ = Math.floor(ZJ + iJ),
          RJ = (hJ + SJ) * sJ,
          CJ = JJ - (hJ - RJ),
          tJ = ZJ - (SJ - RJ);
        let gJ, pJ;
        CJ > tJ ? (gJ = 1, pJ = 0) : (gJ = 0, pJ = 1);
        const qJ = CJ - gJ + sJ,
          jJ = tJ - pJ + sJ,
          IJ = CJ - 1 + 2 * sJ,
          wJ = tJ - 1 + 2 * sJ,
          LJ = 255 & hJ,
          AJ = 255 & SJ;
        let bJ = .5 - CJ * CJ - tJ * tJ;
        if (bJ >= 0) {
          const JJ = 3 * cJ[LJ + nJ[AJ]];
          bJ *= bJ, WJ = bJ * bJ * (FJ[JJ] * CJ + FJ[JJ + 1] * tJ)
        }
        let EJ = .5 - qJ * qJ - jJ * jJ;
        if (EJ >= 0) {
          const JJ = 3 * cJ[LJ + gJ + nJ[AJ + pJ]];
          EJ *= EJ, PJ = EJ * EJ * (FJ[JJ] * qJ + FJ[JJ + 1] * jJ)
        }
        let HJ = .5 - IJ * IJ - wJ * wJ;
        if (HJ >= 0) {
          const JJ = 3 * cJ[LJ + 1 + nJ[AJ + 1]];
          HJ *= HJ, xJ = HJ * HJ * (FJ[JJ] * IJ + FJ[JJ + 1] * wJ)
        }
        return 70 * (WJ + PJ + xJ)
      }
      noise3D(JJ, ZJ, cJ) {
        const eJ = this.permMod12,
          sJ = this.perm;
        let PJ, xJ, iJ, hJ;
        const SJ = (JJ + ZJ + cJ) * nJ,
          RJ = Math.floor(JJ + SJ),
          CJ = Math.floor(ZJ + SJ),
          tJ = Math.floor(cJ + SJ),
          gJ = (RJ + CJ + tJ) * WJ,
          pJ = JJ - (RJ - gJ),
          qJ = ZJ - (CJ - gJ),
          jJ = cJ - (tJ - gJ);
        let IJ, wJ, LJ, AJ, bJ, EJ;
        pJ >= qJ ? qJ >= jJ ? (IJ = 1, wJ = 0, LJ = 0, AJ = 1, bJ = 1, EJ = 0) : pJ >= jJ ? (IJ = 1, wJ = 0, LJ = 0, AJ = 1, bJ = 0, EJ = 1) : (IJ = 0, wJ = 0, LJ = 1, AJ = 1, bJ = 0, EJ = 1) : qJ < jJ ? (IJ = 0, wJ = 0, LJ = 1, AJ = 0, bJ = 1, EJ = 1) : pJ < jJ ? (IJ = 0, wJ = 1, LJ = 0, AJ = 0, bJ = 1, EJ = 1) : (IJ = 0, wJ = 1, LJ = 0, AJ = 1, bJ = 1, EJ = 0);
        const HJ = pJ - IJ + WJ,
          aJ = qJ - wJ + WJ,
          vJ = jJ - LJ + WJ,
          zJ = pJ - AJ + 2 * WJ,
          QJ = qJ - bJ + 2 * WJ,
          VJ = jJ - EJ + 2 * WJ,
          GJ = pJ - 1 + .5,
          kJ = qJ - 1 + .5,
          dJ = jJ - 1 + .5,
          MJ = 255 & RJ,
          YJ = 255 & CJ,
          uJ = 255 & tJ;
        let OJ = .6 - pJ * pJ - qJ * qJ - jJ * jJ;
        if (OJ < 0) PJ = 0;
        else {
          const JJ = 3 * eJ[MJ + sJ[YJ + sJ[uJ]]];
          OJ *= OJ, PJ = OJ * OJ * (FJ[JJ] * pJ + FJ[JJ + 1] * qJ + FJ[JJ + 2] * jJ)
        }
        let KJ = .6 - HJ * HJ - aJ * aJ - vJ * vJ;
        if (KJ < 0) xJ = 0;
        else {
          const JJ = 3 * eJ[MJ + IJ + sJ[YJ + wJ + sJ[uJ + LJ]]];
          KJ *= KJ, xJ = KJ * KJ * (FJ[JJ] * HJ + FJ[JJ + 1] * aJ + FJ[JJ + 2] * vJ)
        }
        let lJ = .6 - zJ * zJ - QJ * QJ - VJ * VJ;
        if (lJ < 0) iJ = 0;
        else {
          const JJ = 3 * eJ[MJ + AJ + sJ[YJ + bJ + sJ[uJ + EJ]]];
          lJ *= lJ, iJ = lJ * lJ * (FJ[JJ] * zJ + FJ[JJ + 1] * QJ + FJ[JJ + 2] * VJ)
        }
        let NJ = .6 - GJ * GJ - kJ * kJ - dJ * dJ;
        if (NJ < 0) hJ = 0;
        else {
          const JJ = 3 * eJ[MJ + 1 + sJ[YJ + 1 + sJ[uJ + 1]]];
          NJ *= NJ, hJ = NJ * NJ * (FJ[JJ] * GJ + FJ[JJ + 1] * kJ + FJ[JJ + 2] * dJ)
        }
        return 32 * (PJ + xJ + iJ + hJ)
      }
      noise4D(JJ, ZJ, cJ, eJ) {
        const sJ = this.perm;
        let nJ, WJ, FJ, hJ, SJ;
        const RJ = (JJ + ZJ + cJ + eJ) * PJ,
          CJ = Math.floor(JJ + RJ),
          tJ = Math.floor(ZJ + RJ),
          gJ = Math.floor(cJ + RJ),
          pJ = Math.floor(eJ + RJ),
          qJ = (CJ + tJ + gJ + pJ) * xJ,
          jJ = JJ - (CJ - qJ),
          IJ = ZJ - (tJ - qJ),
          wJ = cJ - (gJ - qJ),
          LJ = eJ - (pJ - qJ);
        let AJ = 0,
          bJ = 0,
          EJ = 0,
          HJ = 0;
        jJ > IJ ? AJ++ : bJ++, jJ > wJ ? AJ++ : EJ++, jJ > LJ ? AJ++ : HJ++, IJ > wJ ? bJ++ : EJ++, IJ > LJ ? bJ++ : HJ++, wJ > LJ ? EJ++ : HJ++;
        const aJ = AJ >= 3 ? 1 : 0,
          vJ = bJ >= 3 ? 1 : 0,
          zJ = EJ >= 3 ? 1 : 0,
          QJ = HJ >= 3 ? 1 : 0,
          VJ = AJ >= 2 ? 1 : 0,
          GJ = bJ >= 2 ? 1 : 0,
          kJ = EJ >= 2 ? 1 : 0,
          dJ = HJ >= 2 ? 1 : 0,
          MJ = AJ >= 1 ? 1 : 0,
          YJ = bJ >= 1 ? 1 : 0,
          uJ = EJ >= 1 ? 1 : 0,
          OJ = HJ >= 1 ? 1 : 0,
          KJ = jJ - aJ + xJ,
          lJ = IJ - vJ + xJ,
          NJ = wJ - zJ + xJ,
          yJ = LJ - QJ + xJ,
          DJ = jJ - VJ + 2 * xJ,
          BJ = IJ - GJ + 2 * xJ,
          rJ = wJ - kJ + 2 * xJ,
          mJ = LJ - dJ + 2 * xJ,
          fJ = jJ - MJ + 3 * xJ,
          XJ = IJ - YJ + 3 * xJ,
          UJ = wJ - uJ + 3 * xJ,
          TJ = LJ - OJ + 3 * xJ,
          oJ = jJ - 1 + 4 * xJ,
          JZ = IJ - 1 + 4 * xJ,
          ZZ = wJ - 1 + 4 * xJ,
          cZ = LJ - 1 + 4 * xJ,
          eZ = 255 & CJ,
          sZ = 255 & tJ,
          nZ = 255 & gJ,
          WZ = 255 & pJ;
        let PZ = .6 - jJ * jJ - IJ * IJ - wJ * wJ - LJ * LJ;
        if (PZ < 0) nJ = 0;
        else {
          const JJ = sJ[eZ + sJ[sZ + sJ[nZ + sJ[WZ]]]] % 32 * 4;
          PZ *= PZ, nJ = PZ * PZ * (iJ[JJ] * jJ + iJ[JJ + 1] * IJ + iJ[JJ + 2] * wJ + iJ[JJ + 3] * LJ)
        }
        let xZ = .6 - KJ * KJ - lJ * lJ - NJ * NJ - yJ * yJ;
        if (xZ < 0) WJ = 0;
        else {
          const JJ = sJ[eZ + aJ + sJ[sZ + vJ + sJ[nZ + zJ + sJ[WZ + QJ]]]] % 32 * 4;
          xZ *= xZ, WJ = xZ * xZ * (iJ[JJ] * KJ + iJ[JJ + 1] * lJ + iJ[JJ + 2] * NJ + iJ[JJ + 3] * yJ)
        }
        let FZ = .6 - DJ * DJ - BJ * BJ - rJ * rJ - mJ * mJ;
        if (FZ < 0) FJ = 0;
        else {
          const JJ = sJ[eZ + VJ + sJ[sZ + GJ + sJ[nZ + kJ + sJ[WZ + dJ]]]] % 32 * 4;
          FZ *= FZ, FJ = FZ * FZ * (iJ[JJ] * DJ + iJ[JJ + 1] * BJ + iJ[JJ + 2] * rJ + iJ[JJ + 3] * mJ)
        }
        let iZ = .6 - fJ * fJ - XJ * XJ - UJ * UJ - TJ * TJ;
        if (iZ < 0) hJ = 0;
        else {
          const JJ = sJ[eZ + MJ + sJ[sZ + YJ + sJ[nZ + uJ + sJ[WZ + OJ]]]] % 32 * 4;
          iZ *= iZ, hJ = iZ * iZ * (iJ[JJ] * fJ + iJ[JJ + 1] * XJ + iJ[JJ + 2] * UJ + iJ[JJ + 3] * TJ)
        }
        let hZ = .6 - oJ * oJ - JZ * JZ - ZZ * ZZ - cZ * cZ;
        if (hZ < 0) SJ = 0;
        else {
          const JJ = sJ[eZ + 1 + sJ[sZ + 1 + sJ[nZ + 1 + sJ[WZ + 1]]]] % 32 * 4;
          hZ *= hZ, SJ = hZ * hZ * (iJ[JJ] * oJ + iJ[JJ + 1] * JZ + iJ[JJ + 2] * ZZ + iJ[JJ + 3] * cZ)
        }
        return 27 * (nJ + WJ + FJ + hJ + SJ)
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);