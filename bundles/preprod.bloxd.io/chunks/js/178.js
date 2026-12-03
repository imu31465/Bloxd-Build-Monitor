export const id = 178;
export const ids = [178];
export const modules = {
  9838: (II, RI) => {
    var sI = "trophy",
      WI = [127942],
      QI = "f091",
      TI = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l64 0 0-73.1c-16-7.7-35.9-22-55.3-48.3-18.4-4.8-38.4-12.1-57.9-23.1-54.1-30.3-102.9-87.4-109.9-189.9-1.9-28.1 21-49.7 47.1-49.7l49.6 0c-.3-5.2-.5-10.4-.7-15.8-1-26.5 20.6-48.2 47.1-48.2zM101.5 112l-52.4 0c6.2 84.7 45.1 127.1 85.2 149.6-14.4-37.3-26.3-86-32.8-149.6zM380 256.8c40.5-23.8 77.1-66.1 83.3-144.8L411 112c-6.2 60.9-17.4 108.2-31 144.8z";
    RI.b = {
      prefix: "fas",
      iconName: sI,
      icon: [512, 512, WI, QI, TI]
    }, RI.f = RI.b
  },
  42992: (II, RI, sI) => {
    II.exports = QI;
    var WI = sI(437);

    function QI(II, RI) {
      if (!(this instanceof QI)) return new QI(II, RI);
      var sI = WI.create();
      WI.add(sI, II, RI), this.base = WI.min(WI.create(), II, sI), this.vec = WI.clone(RI), this.max = WI.max(WI.create(), II, sI), this.mag = WI.length(this.vec)
    }
    var TI = QI.prototype;
    TI.width = function() {
      return this.vec[0]
    }, TI.height = function() {
      return this.vec[1]
    }, TI.depth = function() {
      return this.vec[2]
    }, TI.x0 = function() {
      return this.base[0]
    }, TI.y0 = function() {
      return this.base[1]
    }, TI.z0 = function() {
      return this.base[2]
    }, TI.x1 = function() {
      return this.max[0]
    }, TI.y1 = function() {
      return this.max[1]
    }, TI.z1 = function() {
      return this.max[2]
    }, TI.translate = function(II) {
      return WI.add(this.max, this.max, II), WI.add(this.base, this.base, II), this
    }, TI.setPosition = function(II) {
      return WI.add(this.max, II, this.vec), WI.copy(this.base, II), this
    }, TI.expand = function(II) {
      var RI = WI.create(),
        sI = WI.create();
      return WI.max(RI, II.max, this.max), WI.min(sI, II.base, this.base), WI.subtract(RI, RI, sI), new QI(sI, RI)
    }, TI.intersects = function(II) {
      return !(II.base[0] > this.max[0]) && (!(II.base[1] > this.max[1]) && (!(II.base[2] > this.max[2]) && (!(II.max[0] < this.base[0]) && (!(II.max[1] < this.base[1]) && !(II.max[2] < this.base[2])))))
    }, TI.touches = function(II) {
      var RI = this.union(II);
      return null !== RI && (0 == RI.width() || 0 == RI.height() || 0 == RI.depth())
    }, TI.union = function(II) {
      if (!this.intersects(II)) return null;
      var RI = Math.max(II.base[0], this.base[0]),
        sI = Math.max(II.base[1], this.base[1]),
        WI = Math.max(II.base[2], this.base[2]);
      return new QI([RI, sI, WI], [Math.min(II.max[0], this.max[0]) - RI, Math.min(II.max[1], this.max[1]) - sI, Math.min(II.max[2], this.max[2]) - WI])
    }
  },
  42986: II => {
    II.exports = function(II, RI, sI, WI, QI, TI) {
      var eI = +RI[0],
        gI = +RI[1],
        MI = +RI[2],
        OI = +sI[0],
        lI = +sI[1],
        AI = +sI[2],
        cI = Math.sqrt(OI * OI + lI * lI + AI * AI);
      if (0 === cI) throw new Error("Can't raycast along a zero vector");
      return function(II, RI, sI, WI, QI, TI, eI, gI, MI, OI) {
        for (var lI = 0, AI = Math.floor, cI = 0 | AI(RI), zI = 0 | AI(sI), JI = 0 | AI(WI), qI = QI > 0 ? 1 : -1, XI = TI > 0 ? 1 : -1, wI = eI > 0 ? 1 : -1, EI = Math.abs(1 / QI), kI = Math.abs(1 / TI), bI = Math.abs(1 / eI), xI = EI < 1 / 0 ? EI * (qI > 0 ? cI + 1 - RI : RI - cI) : 1 / 0, SI = kI < 1 / 0 ? kI * (XI > 0 ? zI + 1 - sI : sI - zI) : 1 / 0, HI = bI < 1 / 0 ? bI * (wI > 0 ? JI + 1 - WI : WI - JI) : 1 / 0, pI = -1; lI <= gI;) {
          var vI = II(cI, zI, JI);
          if (vI) return MI && (MI[0] = RI + lI * QI, MI[1] = sI + lI * TI, MI[2] = WI + lI * eI), OI && (OI[0] = OI[1] = OI[2] = 0, 0 === pI && (OI[0] = -qI), 1 === pI && (OI[1] = -XI), 2 === pI && (OI[2] = -wI)), vI;
          xI < SI ? xI < HI ? (cI += qI, lI = xI, xI += EI, pI = 0) : (JI += wI, lI = HI, HI += bI, pI = 2) : SI < HI ? (zI += XI, lI = SI, SI += kI, pI = 1) : (JI += wI, lI = HI, HI += bI, pI = 2)
        }
        return MI && (MI[0] = RI + lI * QI, MI[1] = sI + lI * TI, MI[2] = WI + lI * eI), OI && (OI[0] = OI[1] = OI[2] = 0), 0
      }(II, eI, gI, MI, OI /= cI, lI /= cI, AI /= cI, WI = "undefined" === typeof WI ? 64 : +WI, QI, TI)
    }
  },
  42321: (II, RI, sI) => {
    sI.d(RI, {
      e: () => gI,
      f: () => TI
    });
    var WI = sI(3260);
    let QI = null;

    function TI(II) {
      return null !== QI && II === QI
    }

    function eI() {
      this.B3 = !1, this.stopPropagation = !1, this.E1 = !1, this.disabled = !1
    }
    class gI {
      constructor(II, RI) {
        this.version = "0.7.0";
        var sI = Object.assign({}, new eI, RI || {});
        this.element = II || document, this.B3 = !!sI.B3, this.stopPropagation = !!sI.stopPropagation, this.E1 = !!sI.E1, this.disabled = !!sI.disabled, this.filterEvents = (II, RI) => !0, this.ignoreEvent = II => !1, this.down = new WI.EventEmitter, this.up = new WI.EventEmitter, this.state = {}, this.Y1 = {
          dx: 0,
          dy: 0,
          hWI: 0,
          IQI: 0,
          RQI: 0
        }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
          lastX: 0,
          lastY: 0,
          currID: null
        }, "loading" !== document.readyState ? OI(this) : document.addEventListener("DOMContentLoaded", (II => {
          OI(this)
        }), {
          once: !0
        })
      }
      bind(II) {
        for (var RI = arguments.length, sI = new Array(RI > 1 ? RI - 1 : 0), WI = 1; WI < RI; WI++) sI[WI - 1] = arguments[WI];
        sI.forEach((RI => {
          var sI = this._keyBindmap[RI] || [];
          sI.includes(II) || (sI.push(II), this._keyBindmap[RI] = sI)
        })), this.state[II] = !!this.state[II], this.pressCount[II] = this.pressCount[II] || 0, this.releaseCount[II] = this.releaseCount[II] || 0
      }
      unbind(II) {
        for (var RI in this._keyBindmap) {
          var sI = this._keyBindmap[RI],
            WI = sI.indexOf(II);
          WI > -1 && sI.splice(WI, 1)
        }
      }
      getBindings() {
        var II = {};
        for (var RI in this._keyBindmap) {
          this._keyBindmap[RI].forEach((sI => {
            II[sI] = II[sI] || [], II[sI].push(RI)
          }))
        }
        return II
      }
      nA() {
        MI(this.Y1), MI(this.pressCount), MI(this.releaseCount)
      }
    }

    function MI(II) {
      for (var RI in II) II[RI] = 0
    }

    function OI(II) {
      window.addEventListener("keydown", XI.bind(null, II, !0), !1), window.addEventListener("keyup", XI.bind(null, II, !1), !1);
      var RI = {
        passive: !0
      };
      II.element.addEventListener("touchstart", zI.bind(void 0, II), {
        passive: !1
      }), II.element.addEventListener("touchend", qI.bind(void 0, II), RI), II.element.addEventListener("mousedown", wI.bind(null, II, !0), RI), window.document.addEventListener("mouseup", wI.bind(null, II, !1), RI), II.element.addEventListener("touchmove", EI.bind(null, II), RI), II.element.addEventListener("mousemove", EI.bind(null, II), RI), window.PointerEvent, II.element.addEventListener("wheel", kI.bind(null, II), RI), II.element.addEventListener("contextmenu", bI.bind(null, II), !1), window.addEventListener("blur", HI.bind(null, II), !1)
    }
    var lI = 0,
      AI = 0,
      cI = null;

    function zI(II, RI) {
      RI.preventDefault(), JI(RI)
    }

    function JI(II) {
      let RI = !1;
      for (let sI = 0; sI < II.touches.length; ++sI)
        if (II.touches[sI].identifier === cI) {
          RI = !0;
          break
        } if (!RI) {
        const RI = II.changedTouches[0];
        lI = RI.clientX, AI = RI.clientY, cI = RI.identifier
      }
    }

    function qI(II, RI) {
      for (var sI = RI.changedTouches, WI = 0; WI < sI.length; ++WI) sI[WI].identifier === cI && (cI = null)
    }

    function XI(II, RI, sI) {
      if (!II.ignoreEvent(sI)) try {
        pI(II, sI), RI && sI.isTrusted && !sI.repeat && II._keyStates[sI.code] && vI(II, sI.code)
      } finally {
        KI(sI.code, RI, II, sI)
      }
    }

    function wI(II, RI, sI) {
      if (!II.ignoreEvent(sI)) try {
        pI(II, sI)
      } finally {
        ! function(II, RI, sI) {
          if ("pointerId" in sI)
            if (RI) {
              if (null !== II._touches.currID) return;
              II._touches.currID = sI.pointerId
            } else {
              if (II._touches.currID !== sI.pointerId) return;
              II._touches.currID = null
            } var WI = "button" in sI ? sI.button + 1 : 1;
          KI("Mouse" + WI, RI, II, sI)
        }(II, RI, sI)
      }
    }

    function EI(II, RI) {
      var sI = RI.movementX || RI.mozMovementX || 0,
        WI = RI.movementY || RI.mozMovementY || 0;
      if (RI.touches && 0 === (sI | WI)) {
        var QI = function(II) {
          JI(II);
          for (let RI = 0; RI < II.changedTouches.length; ++RI)
            if (II.changedTouches[RI].identifier == cI) {
              const sI = II.changedTouches[RI],
                WI = [sI.clientX - lI, sI.clientY - AI];
              return lI = sI.clientX, AI = sI.clientY, WI
            } return console.error(`Did not find touch id ${cI}`), [0, 0]
        }(RI);
        sI = QI[0], WI = QI[1]
      }
      II.Y1.dx += sI, II.Y1.dy += WI
    }

    function kI(II, RI) {
      pI(II, RI);
      var sI = 1;
      switch (RI.deltaMode) {
        case 0:
          sI = 1;
          break;
        case 1:
          sI = 12;
          break;
        case 2:
          sI = II.element.clientHeight || window.innerHeight
      }
      II.Y1.hWI += (RI.deltaX || 0) * sI, II.Y1.IQI += (RI.deltaY || 0) * sI, II.Y1.RQI += (RI.deltaZ || 0) * sI
    }

    function bI(II, RI) {
      if (!II.E1) return RI.preventDefault(), !1
    }
    var xI = {
      AltLeft: "altKey",
      AltRight: "altKey",
      ControlLeft: "ctrlKey",
      ControlRight: "ctrlKey",
      ShiftLeft: "shiftKey",
      ShiftRight: "shiftKey",
      MetaLeft: "metaKey",
      MetaRight: "metaKey"
    };

    function SI(II, RI) {
      return !!II[xI[RI]] || ("AltRight" === RI || "ControlLeft" === RI) && "function" === typeof II.getModifierState && !0 === II.getModifierState("AltGraph")
    }

    function HI(II, RI) {
      for (var sI in II._modifiersHeldThroughBlur = {}, xI) II._keyStates[sI] && (II._modifiersHeldThroughBlur[sI] = !0);
      RI && RI.isTrusted && function() {
        try {
          return window.self !== window.top
        } catch (II) {
          return !0
        }
      }() && (clearTimeout(II._blurRelease), II._blurRelease = setTimeout((function() {
        if (!document.hasFocus())
          for (var RI in II._modifiersHeldThroughBlur = {}, II._keyStates) II._keyStates[RI] && !/^Mouse\d/.test(RI) && vI(II, RI)
      }), 0))
    }

    function pI(II, RI) {
      var sI = II._modifiersHeldThroughBlur;
      if (sI && RI.isTrusted && document.hasFocus())
        for (var WI in sI) delete sI[WI], II._keyStates[WI] && WI !== RI.code && (SI(RI, WI) || vI(II, WI))
    }

    function vI(II, RI) {
      const sI = {
          code: RI,
          preventDefault: () => {},
          stopPropagation: () => {}
        },
        WI = QI;
      QI = sI;
      try {
        KI(RI, !1, II, sI)
      } finally {
        QI = WI
      }
    }

    function KI(II, RI, sI, WI) {
      var QI = sI._keyBindmap[II];
      QI && (rI(sI._keyStates[II], RI) && (sI._keyStates[II] = RI, QI.forEach((II => {
        (!sI.filterEvents || sI.filterEvents(WI, II)) && function(II, RI, sI, WI) {
          var QI = RI ? sI.pressCount : sI.releaseCount;
          QI[II] = (QI[II] || 0) + 1;
          var TI = sI._bindPressCount[II] || 0;
          (TI += RI ? 1 : -1) < 0 && (TI = 0);
          sI._bindPressCount[II] = TI;
          var eI = sI.state[II];
          if (rI(eI, TI)) {
            sI.state[II] = TI > 0;
            var gI = RI ? sI.down : sI.up;
            sI.disabled || gI.emit(II, WI)
          }
        }(II, RI, sI, WI)
      }))), "button" in WI || (sI.B3 && !WI.defaultPrevented && WI.preventDefault(), sI.stopPropagation && WI.stopPropagation()))
    }

    function rI(II, RI) {
      return II ? !RI : RI
    }
  },
  42980: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI
    });
    class WI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
        this.T_ = !1, this.e_ = !1, this.tX = 30, this.vy = 0, this.M_ = 100, this.sw = !1, this.fullscreen = !1, this.zk = function(II) {}, this.l_ = function(II, RI, sI) {}, this.CA = function() {}, this.yE = function() {}, this.A_ = function() {}, this.onFullscreenChanged = function() {}, this.onPointerLockError = function(II) {}, this._data = new QI(RI),
          function(II) {
            if ("loading" === document.readyState) {
              var RI = () => {
                document.removeEventListener("readystatechange", RI), II()
              };
              document.addEventListener("readystatechange", RI)
            } else setTimeout(II, 0)
          }((() => {
            ! function(II) {
              var RI = II._data,
                sI = RI.nowObject.now();
              RI.lastTickStarted = sI, RI.lastFrameStarted = sI, RI.lastRenderStarted = sI, RI.frameCB = () => function(II) {
                var RI = II._data;
                requestAnimationFrame(RI.frameCB), gI(II);
                var sI = RI.nowObject.now(),
                  WI = sI - RI.lastFrameStarted;
                if (RI.lastFrameStarted = sI, II.vy > 0) {
                  RI.renderAccum += WI;
                  var QI = 1e3 / II.vy;
                  if (RI.renderAccum < QI) return;
                  RI.renderAccum -= QI, RI.renderAccum > QI && (RI.renderAccum = QI)
                }
                var TI = sI - RI.lastRenderStarted;
                RI.lastRenderStarted = sI;
                var eI = 1e3 / II.tX,
                  MI = (sI - RI.lastTickStarted) / eI;
                MI < 0 && (MI = 0);
                II.l_(TI, MI, eI), setTimeout(gI, 0, II, !0)
              }(II), RI.intervalCB = () => gI(II), requestAnimationFrame(RI.frameCB), RI.pollTime > 0 && (RI.intervalID = setInterval(RI.intervalCB, Math.max(RI.pollTime, 1e3 / II.tX / 2)))
            }(this),
            function(II, RI) {
              if (!RI) return;
              var sI = !1,
                WI = !1,
                QI = II => {
                  if (!!II !== (sI = RI === document.pointerLockElement))
                    if (II) {
                      var WI = RI.requestPointerLock();
                      WI && WI.catch && WI.catch((II => {}))
                    } else document.exitPointerLock()
                },
                TI = II => {
                  !!II !== (WI = RI === document.fullscreenElement) && (II ? RI.requestFullscreen ? RI.requestFullscreen() : RI.webkitRequestFullscreen && RI.webkitRequestFullscreen() : document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen && document.webkitExitFullscreen())
                };
              document.addEventListener("pointerlockchange", (WI => {
                sI = RI === document.pointerLockElement, II.A_(sI)
              })), document.addEventListener("fullscreenchange", (sI => {
                WI = RI === document.fullscreenElement, II.onFullscreenChanged(WI)
              })), document.addEventListener("pointerlockerror", (WI => {
                sI = RI === document.pointerLockElement, II.onPointerLockError(WI)
              })), Object.defineProperty(II, "sw", {
                get: () => sI,
                set: QI
              }), Object.defineProperty(II, "fullscreen", {
                get: () => WI,
                set: TI
              }), RI.addEventListener("click", (RI => {
                II.T_ && QI(!0), II.e_ && TI(!0)
              }));
              var eI = () => II.yE();
              if (window.ResizeObserver) {
                new ResizeObserver(eI).observe(RI)
              } else window.addEventListener("resize", eI)
            }(this, II), this.CA()
          }))
      }
    }

    function QI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      this.nowObject = performance || Date, this.pollTime = II, this.renderAccum = 0, this.lastTickStarted = 0, this.lastFrameStarted = 0, this.lastRenderStarted = 0, this.avgTickTime = 2, this.frameCB = null, this.intervalCB = null, this.intervalID = -1
    }
    var TI = 3,
      eI = 20;

    function gI(II) {
      for (var RI = II._data, sI = 1e3 / II.tX, WI = RI.nowObject.now() + eI, QI = 0; RI.nowObject.now() >= RI.lastTickStarted + sI && RI.nowObject.now() < WI && ++QI <= TI;) II.zk(sI), RI.lastTickStarted += sI;
      var gI = 5 * (sI + 5),
        MI = RI.nowObject.now();
      if (MI - RI.lastTickStarted > gI)
        for (; MI >= RI.lastTickStarted + sI;) RI.lastTickStarted += sI
    }
  },
  42213: (II, RI, sI) => {
    function WI(II, RI, sI, WI, QI) {
      var TI = {};
      return Object.keys(WI).forEach((function(II) {
        TI[II] = WI[II]
      })), TI.enumerable = !!TI.enumerable, TI.configurable = !!TI.configurable, ("value" in TI || TI.initializer) && (TI.writable = !0), TI = sI.slice().reverse().reduce((function(sI, WI) {
        return WI(II, RI, sI) || sI
      }), TI), QI && void 0 !== TI.initializer && (TI.value = TI.initializer ? TI.initializer.call(QI) : void 0, TI.initializer = void 0), void 0 === TI.initializer && (Object.defineProperty(II, RI, TI), TI = null), TI
    }
    sI.d(RI, {
      b: () => WI
    })
  },
  42209: (II, RI, sI) => {
    function WI(II, RI, sI, WI) {
      sI && Object.defineProperty(II, RI, {
        enumerable: sI.enumerable,
        configurable: sI.configurable,
        writable: sI.writable,
        value: sI.initializer ? sI.initializer.call(WI) : void 0
      })
    }
    sI.d(RI, {
      b: () => WI
    })
  },
  41901: (II, RI, sI) => {
    sI.d(RI, {
      c: () => TI
    });
    var WI = sI(41907);
    const QI = (II, RI, sI) => II ? II.getClassName && "Mesh" === II.getClassName() ? null : !II.getClassName || "SubMesh" !== II.getClassName() && "PhysicsBody" !== II.getClassName() ? II.clone ? II.clone() : Array.isArray(II) ? II.slice() : sI && "object" === typeof II ? {
      ...II
    } : null : II.clone(RI) : null;
    class TI {
      static DeepCopy(II, RI, sI, TI) {
        let eI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const gI = function(II) {
          const RI = [];
          do {
            const sI = Object.getOwnPropertyNames(II);
            for (const II of sI) - 1 === RI.indexOf(II) && RI.push(II)
          } while (II = Object.getPrototypeOf(II));
          return RI
        }(II);
        for (const OI of gI) {
          if ("_" === OI[0] && (!TI || -1 === TI.indexOf(OI))) continue;
          if (OI.endsWith("Observable")) continue;
          if (sI && -1 !== sI.indexOf(OI)) continue;
          const gI = II[OI],
            lI = typeof gI;
          if ("function" !== lI) try {
            if ("object" === lI)
              if (gI instanceof Uint8Array) RI[OI] = Uint8Array.from(gI);
              else if (gI instanceof Array) {
              if (RI[OI] = [], gI.length > 0)
                if ("object" == typeof gI[0])
                  for (let II = 0; II < gI.length; II++) {
                    const sI = QI(gI[II], RI, eI); - 1 === RI[OI].indexOf(sI) && RI[OI].push(sI)
                  } else RI[OI] = gI.slice(0)
            } else RI[OI] = QI(gI, RI, eI);
            else RI[OI] = gI
          } catch (MI) {
            WI.c.Warn(MI.message)
          }
        }
      }
    }
  },
  41938: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI,
      f: () => TI,
      g: () => eI,
      k: () => gI
    });
    var WI = sI(40354);
    class QI {
      constructor(II, RI, sI) {
        this.gradient = II, this.color1 = RI, this.color2 = sI
      }
      getColorToRef(II) {
        this.color2 ? WI.f.LerpToRef(this.color1, this.color2, Math.random(), II) : II.VV(this.color1)
      }
    }
    class TI {
      constructor(II, RI) {
        this.gradient = II, this.color = RI
      }
    }
    class eI {
      constructor(II, RI, sI) {
        this.gradient = II, this.factor1 = RI, this.factor2 = sI
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class gI {
      static GetCurrentGradient(II, RI, sI) {
        if (RI[0].gradient > II) return void sI(RI[0], RI[0], 1);
        for (let QI = 0; QI < RI.length - 1; QI++) {
          const WI = RI[QI],
            TI = RI[QI + 1];
          if (II >= WI.gradient && II <= TI.gradient) {
            return void sI(WI, TI, (II - WI.gradient) / (TI.gradient - WI.gradient))
          }
        }
        const WI = RI.length - 1;
        sI(RI[WI], RI[WI], 1)
      }
    }
  },
  41907: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI
    });
    class WI {
      static _CheckLimit(II, RI) {
        let sI = WI._LogLimitOutputs[II];
        return sI ? sI.current++ : (sI = {
          limit: RI,
          current: 1
        }, WI._LogLimitOutputs[II] = sI), sI.current <= sI.limit
      }
      static _GenerateLimitMessage(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const sI = WI._LogLimitOutputs[II];
        if (!sI || !WI.MessageLimitReached) return;
        const QI = this._Levels[RI];
        sI.current === sI.limit && WI[QI.name](WI.MessageLimitReached.replace(/%LIMIT%/g, "" + sI.limit).replace(/%TYPE%/g, QI.name ?? ""))
      }
      static _AddLogEntry(II) {
        WI._LogCache = II + WI._LogCache, WI.OnNewCacheEntry && WI.OnNewCacheEntry(II)
      }
      static _FormatMessage(II) {
        const RI = II => II < 10 ? "0" + II : "" + II,
          sI = new Date;
        return "[" + RI(sI.getHours()) + ":" + RI(sI.getMinutes()) + ":" + RI(sI.getSeconds()) + "]: " + II
      }
      static _LogDisabled(II, RI) {}
      static _LogEnabled() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          RI = arguments.length > 1 ? arguments[1] : void 0,
          sI = arguments.length > 2 ? arguments[2] : void 0;
        const QI = Array.isArray(RI) ? RI[0] : RI;
        if (void 0 !== sI && !WI._CheckLimit(QI, sI)) return;
        const TI = WI._FormatMessage(QI),
          eI = this._Levels[II],
          gI = Array.isArray(RI) ? RI.slice(1) : [];
        eI.logFunc && eI.logFunc("BJS - " + TI, ...gI);
        const MI = `<div style='color:${eI.color}'>${TI}</div><br>`;
        WI._AddLogEntry(MI), WI._GenerateLimitMessage(QI, II)
      }
      static get LogCache() {
        return WI._LogCache
      }
      static ClearLogCache() {
        WI._LogCache = "", WI._LogLimitOutputs = {}, WI.errorsCount = 0
      }
      static set LogLevels(II) {
        WI.Log = WI._LogDisabled, WI.Warn = WI._LogDisabled, WI.Error = WI._LogDisabled;
        const RI = [WI.MessageLogLevel, WI.WarningLogLevel, WI.ErrorLogLevel];
        for (const sI of RI)
          if ((II & sI) === sI) {
            const II = this._Levels[sI];
            WI[II.name] = WI._LogEnabled.bind(WI, sI)
          }
      }
    }
    WI.NoneLogLevel = 0, WI.MessageLogLevel = 1, WI.WarningLogLevel = 2, WI.ErrorLogLevel = 4, WI.AllLogLevel = 7, WI.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", WI._LogCache = "", WI._LogLimitOutputs = {}, WI._Levels = [{}, {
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
    }], WI.errorsCount = 0, WI.Log = WI._LogEnabled.bind(WI, WI.MessageLogLevel), WI.Warn = WI._LogEnabled.bind(WI, WI.WarningLogLevel), WI.Error = WI._LogEnabled.bind(WI, WI.ErrorLogLevel)
  },
  41942: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI
    });
    var WI = sI(40244),
      QI = sI(40271),
      TI = sI(41901);
    class eI {
      constructor() {
        this.direction1 = new WI.n(0, 1, 0), this.direction2 = new WI.n(0, 1, 0), this.minEmitBox = new WI.n(-.5, -.5, -.5), this.maxEmitBox = new WI.n(.5, .5, .5)
      }
      startDirectionFunction(II, RI, sI, TI) {
        const eI = (0, QI.RandomRange)(this.direction1.x, this.direction2.x),
          gI = (0, QI.RandomRange)(this.direction1.y, this.direction2.y),
          MI = (0, QI.RandomRange)(this.direction1.z, this.direction2.z);
        if (TI) return RI.x = eI, RI.y = gI, void(RI.z = MI);
        WI.n.TransformNormalFromFloatsToRef(eI, gI, MI, II, RI)
      }
      startPositionFunction(II, RI, sI, TI) {
        const eI = (0, QI.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          gI = (0, QI.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          MI = (0, QI.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (TI) return RI.x = eI, RI.y = gI, void(RI.z = MI);
        WI.n.TransformCoordinatesFromFloatsToRef(eI, gI, MI, II, RI)
      }
      clone() {
        const II = new eI;
        return TI.c.DeepCopy(this, II), II
      }
      applyToShader(II) {
        II.setVector3("direction1", this.direction1), II.setVector3("direction2", this.direction2), II.setVector3("minEmitBox", this.minEmitBox), II.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(II) {
        II.addUniform("direction1", 3), II.addUniform("direction2", 3), II.addUniform("minEmitBox", 3), II.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const II = {};
        return II.type = this.getClassName(), II.direction1 = this.direction1.AeI(), II.direction2 = this.direction2.AeI(), II.minEmitBox = this.minEmitBox.AeI(), II.maxEmitBox = this.maxEmitBox.AeI(), II
      }
      parse(II) {
        WI.n.FromArrayToRef(II.direction1, 0, this.direction1), WI.n.FromArrayToRef(II.direction2, 0, this.direction2), WI.n.FromArrayToRef(II.minEmitBox, 0, this.minEmitBox), WI.n.FromArrayToRef(II.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  41896: (II, RI, sI) => {
    sI.d(RI, {
      c: () => gI,
      d: () => eI
    });
    var WI = sI(40244),
      QI = sI(40271),
      TI = sI(41901);
    class eI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          QI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = II, this.height = RI, this.radiusRange = sI, this.directionRandomizer = QI, this._tempVector = WI.n.Zero()
      }
      startDirectionFunction(II, RI, sI, TI, eI) {
        sI.position.subtractToRef(II.getTranslation(), this._tempVector), this._tempVector.normalize(), WI.n.TransformNormalToRef(this._tempVector, eI, this._tempVector);
        const gI = (0, QI.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let MI = Math.atan2(this._tempVector.x, this._tempVector.z);
        MI += (0, QI.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = gI, this._tempVector.x = Math.sin(MI), this._tempVector.z = Math.cos(MI), this._tempVector.normalize(), TI ? RI.VV(this._tempVector) : WI.n.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, II, RI)
      }
      startPositionFunction(II, RI, sI, TI) {
        const eI = (0, QI.RandomRange)(-this.height / 2, this.height / 2),
          gI = (0, QI.RandomRange)(0, 2 * Math.PI),
          MI = (0, QI.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          OI = Math.sqrt(MI) * this.radius,
          lI = OI * Math.cos(gI),
          AI = OI * Math.sin(gI);
        TI ? RI.GsI(lI, eI, AI) : WI.n.TransformCoordinatesFromFloatsToRef(lI, eI, AI, II, RI)
      }
      clone() {
        const II = new eI(this.radius, this.directionRandomizer);
        return TI.c.DeepCopy(this, II), II
      }
      applyToShader(II) {
        II.setFloat("radius", this.radius), II.setFloat("height", this.height), II.setFloat("radiusRange", this.radiusRange), II.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(II) {
        II.addUniform("radius", 1), II.addUniform("height", 1), II.addUniform("radiusRange", 1), II.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const II = {};
        return II.type = this.getClassName(), II.radius = this.radius, II.height = this.height, II.radiusRange = this.radiusRange, II.directionRandomizer = this.directionRandomizer, II
      }
      parse(II) {
        this.radius = II.radius, this.height = II.height, this.radiusRange = II.radiusRange, this.directionRandomizer = II.directionRandomizer
      }
    }
    class gI extends eI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          QI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new WI.n(0, 1, 0),
          TI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new WI.n(0, 1, 0);
        super(II, RI, sI), this.direction1 = QI, this.direction2 = TI
      }
      startDirectionFunction(II, RI, sI, TI) {
        const eI = (0, QI.RandomRange)(this.direction1.x, this.direction2.x),
          gI = (0, QI.RandomRange)(this.direction1.y, this.direction2.y),
          MI = (0, QI.RandomRange)(this.direction1.z, this.direction2.z);
        TI ? RI.GsI(eI, gI, MI) : WI.n.TransformNormalFromFloatsToRef(eI, gI, MI, II, RI)
      }
      clone() {
        const II = new gI(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return TI.c.DeepCopy(this, II), II
      }
      applyToShader(II) {
        II.setFloat("radius", this.radius), II.setFloat("height", this.height), II.setFloat("radiusRange", this.radiusRange), II.setVector3("direction1", this.direction1), II.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(II) {
        II.addUniform("radius", 1), II.addUniform("height", 1), II.addUniform("radiusRange", 1), II.addUniform("direction1", 3), II.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const II = super.serialize();
        return II.direction1 = this.direction1.AeI(), II.direction2 = this.direction2.AeI(), II
      }
      parse(II) {
        super.parse(II), WI.n.FromArrayToRef(II.direction1, 0, this.direction1), WI.n.FromArrayToRef(II.direction2, 0, this.direction2)
      }
    }
  },
  42008: (II, RI, sI) => {
    sI.d(RI, {
      c: () => AI
    });
    const WI = .5 * (Math.sqrt(3) - 1),
      QI = (3 - Math.sqrt(3)) / 6,
      TI = 1 / 3,
      eI = 1 / 6,
      gI = (Math.sqrt(5) - 1) / 4,
      MI = (5 - Math.sqrt(5)) / 20,
      OI = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
      lI = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
    const AI = class {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        const RI = "function" == typeof II ? II : function(II) {
          let RI = 0,
            sI = 0,
            WI = 0,
            QI = 1;
          const TI = function() {
            let II = 4022871197;
            return function(RI) {
              RI = RI.toString();
              for (let sI = 0; sI < RI.length; sI++) {
                II += RI.charCodeAt(sI);
                let WI = .02519603282416938 * II;
                II = WI >>> 0, WI -= II, WI *= II, II = WI >>> 0, WI -= II, II += 4294967296 * WI
              }
              return 2.3283064365386963e-10 * (II >>> 0)
            }
          }();
          RI = TI(" "), sI = TI(" "), WI = TI(" "), RI -= TI(II), RI < 0 && (RI += 1);
          sI -= TI(II), sI < 0 && (sI += 1);
          WI -= TI(II), WI < 0 && (WI += 1);
          return function() {
            const II = 2091639 * RI + 2.3283064365386963e-10 * QI;
            return RI = sI, sI = WI, WI = II - (QI = 0 | II)
          }
        }(II);
        this.p = function(II) {
          const RI = new Uint8Array(256);
          for (let sI = 0; sI < 256; sI++) RI[sI] = sI;
          for (let sI = 0; sI < 255; sI++) {
            const WI = sI + ~~(II() * (256 - sI)),
              QI = RI[sI];
            RI[sI] = RI[WI], RI[WI] = QI
          }
          return RI
        }(RI), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
        for (let sI = 0; sI < 512; sI++) this.perm[sI] = this.p[255 & sI], this.permMod12[sI] = this.perm[sI] % 12
      }
      noise2D(II, RI) {
        const sI = this.permMod12,
          TI = this.perm;
        let eI = 0,
          gI = 0,
          MI = 0;
        const lI = (II + RI) * WI,
          AI = Math.floor(II + lI),
          cI = Math.floor(RI + lI),
          zI = (AI + cI) * QI,
          JI = II - (AI - zI),
          qI = RI - (cI - zI);
        let XI, wI;
        JI > qI ? (XI = 1, wI = 0) : (XI = 0, wI = 1);
        const EI = JI - XI + QI,
          kI = qI - wI + QI,
          bI = JI - 1 + 2 * QI,
          xI = qI - 1 + 2 * QI,
          SI = 255 & AI,
          HI = 255 & cI;
        let pI = .5 - JI * JI - qI * qI;
        if (pI >= 0) {
          const II = 3 * sI[SI + TI[HI]];
          pI *= pI, eI = pI * pI * (OI[II] * JI + OI[II + 1] * qI)
        }
        let vI = .5 - EI * EI - kI * kI;
        if (vI >= 0) {
          const II = 3 * sI[SI + XI + TI[HI + wI]];
          vI *= vI, gI = vI * vI * (OI[II] * EI + OI[II + 1] * kI)
        }
        let KI = .5 - bI * bI - xI * xI;
        if (KI >= 0) {
          const II = 3 * sI[SI + 1 + TI[HI + 1]];
          KI *= KI, MI = KI * KI * (OI[II] * bI + OI[II + 1] * xI)
        }
        return 70 * (eI + gI + MI)
      }
      noise3D(II, RI, sI) {
        const WI = this.permMod12,
          QI = this.perm;
        let gI, MI, lI, AI;
        const cI = (II + RI + sI) * TI,
          zI = Math.floor(II + cI),
          JI = Math.floor(RI + cI),
          qI = Math.floor(sI + cI),
          XI = (zI + JI + qI) * eI,
          wI = II - (zI - XI),
          EI = RI - (JI - XI),
          kI = sI - (qI - XI);
        let bI, xI, SI, HI, pI, vI;
        wI >= EI ? EI >= kI ? (bI = 1, xI = 0, SI = 0, HI = 1, pI = 1, vI = 0) : wI >= kI ? (bI = 1, xI = 0, SI = 0, HI = 1, pI = 0, vI = 1) : (bI = 0, xI = 0, SI = 1, HI = 1, pI = 0, vI = 1) : EI < kI ? (bI = 0, xI = 0, SI = 1, HI = 0, pI = 1, vI = 1) : wI < kI ? (bI = 0, xI = 1, SI = 0, HI = 0, pI = 1, vI = 1) : (bI = 0, xI = 1, SI = 0, HI = 1, pI = 1, vI = 0);
        const KI = wI - bI + eI,
          rI = EI - xI + eI,
          dI = kI - SI + eI,
          jI = wI - HI + 2 * eI,
          nI = EI - pI + 2 * eI,
          ZI = kI - vI + 2 * eI,
          LI = wI - 1 + .5,
          CI = EI - 1 + .5,
          FI = kI - 1 + .5,
          iI = 255 & zI,
          mI = 255 & JI,
          VI = 255 & qI;
        let DI = .6 - wI * wI - EI * EI - kI * kI;
        if (DI < 0) gI = 0;
        else {
          const II = 3 * WI[iI + QI[mI + QI[VI]]];
          DI *= DI, gI = DI * DI * (OI[II] * wI + OI[II + 1] * EI + OI[II + 2] * kI)
        }
        let BI = .6 - KI * KI - rI * rI - dI * dI;
        if (BI < 0) MI = 0;
        else {
          const II = 3 * WI[iI + bI + QI[mI + xI + QI[VI + SI]]];
          BI *= BI, MI = BI * BI * (OI[II] * KI + OI[II + 1] * rI + OI[II + 2] * dI)
        }
        let tI = .6 - jI * jI - nI * nI - ZI * ZI;
        if (tI < 0) lI = 0;
        else {
          const II = 3 * WI[iI + HI + QI[mI + pI + QI[VI + vI]]];
          tI *= tI, lI = tI * tI * (OI[II] * jI + OI[II + 1] * nI + OI[II + 2] * ZI)
        }
        let fI = .6 - LI * LI - CI * CI - FI * FI;
        if (fI < 0) AI = 0;
        else {
          const II = 3 * WI[iI + 1 + QI[mI + 1 + QI[VI + 1]]];
          fI *= fI, AI = fI * fI * (OI[II] * LI + OI[II + 1] * CI + OI[II + 2] * FI)
        }
        return 32 * (gI + MI + lI + AI)
      }
      noise4D(II, RI, sI, WI) {
        const QI = this.perm;
        let TI, eI, OI, AI, cI;
        const zI = (II + RI + sI + WI) * gI,
          JI = Math.floor(II + zI),
          qI = Math.floor(RI + zI),
          XI = Math.floor(sI + zI),
          wI = Math.floor(WI + zI),
          EI = (JI + qI + XI + wI) * MI,
          kI = II - (JI - EI),
          bI = RI - (qI - EI),
          xI = sI - (XI - EI),
          SI = WI - (wI - EI);
        let HI = 0,
          pI = 0,
          vI = 0,
          KI = 0;
        kI > bI ? HI++ : pI++, kI > xI ? HI++ : vI++, kI > SI ? HI++ : KI++, bI > xI ? pI++ : vI++, bI > SI ? pI++ : KI++, xI > SI ? vI++ : KI++;
        const rI = HI >= 3 ? 1 : 0,
          dI = pI >= 3 ? 1 : 0,
          jI = vI >= 3 ? 1 : 0,
          nI = KI >= 3 ? 1 : 0,
          ZI = HI >= 2 ? 1 : 0,
          LI = pI >= 2 ? 1 : 0,
          CI = vI >= 2 ? 1 : 0,
          FI = KI >= 2 ? 1 : 0,
          iI = HI >= 1 ? 1 : 0,
          mI = pI >= 1 ? 1 : 0,
          VI = vI >= 1 ? 1 : 0,
          DI = KI >= 1 ? 1 : 0,
          BI = kI - rI + MI,
          tI = bI - dI + MI,
          fI = xI - jI + MI,
          YI = SI - nI + MI,
          UI = kI - ZI + 2 * MI,
          GI = bI - LI + 2 * MI,
          uI = xI - CI + 2 * MI,
          NI = SI - FI + 2 * MI,
          aI = kI - iI + 3 * MI,
          oI = bI - mI + 3 * MI,
          PI = xI - VI + 3 * MI,
          yI = SI - DI + 3 * MI,
          hI = kI - 1 + 4 * MI,
          IR = bI - 1 + 4 * MI,
          RR = xI - 1 + 4 * MI,
          sR = SI - 1 + 4 * MI,
          WR = 255 & JI,
          QR = 255 & qI,
          TR = 255 & XI,
          eR = 255 & wI;
        let gR = .6 - kI * kI - bI * bI - xI * xI - SI * SI;
        if (gR < 0) TI = 0;
        else {
          const II = QI[WR + QI[QR + QI[TR + QI[eR]]]] % 32 * 4;
          gR *= gR, TI = gR * gR * (lI[II] * kI + lI[II + 1] * bI + lI[II + 2] * xI + lI[II + 3] * SI)
        }
        let MR = .6 - BI * BI - tI * tI - fI * fI - YI * YI;
        if (MR < 0) eI = 0;
        else {
          const II = QI[WR + rI + QI[QR + dI + QI[TR + jI + QI[eR + nI]]]] % 32 * 4;
          MR *= MR, eI = MR * MR * (lI[II] * BI + lI[II + 1] * tI + lI[II + 2] * fI + lI[II + 3] * YI)
        }
        let OR = .6 - UI * UI - GI * GI - uI * uI - NI * NI;
        if (OR < 0) OI = 0;
        else {
          const II = QI[WR + ZI + QI[QR + LI + QI[TR + CI + QI[eR + FI]]]] % 32 * 4;
          OR *= OR, OI = OR * OR * (lI[II] * UI + lI[II + 1] * GI + lI[II + 2] * uI + lI[II + 3] * NI)
        }
        let lR = .6 - aI * aI - oI * oI - PI * PI - yI * yI;
        if (lR < 0) AI = 0;
        else {
          const II = QI[WR + iI + QI[QR + mI + QI[TR + VI + QI[eR + DI]]]] % 32 * 4;
          lR *= lR, AI = lR * lR * (lI[II] * aI + lI[II + 1] * oI + lI[II + 2] * PI + lI[II + 3] * yI)
        }
        let AR = .6 - hI * hI - IR * IR - RR * RR - sR * sR;
        if (AR < 0) cI = 0;
        else {
          const II = QI[WR + 1 + QI[QR + 1 + QI[TR + 1 + QI[eR + 1]]]] % 32 * 4;
          AR *= AR, cI = AR * AR * (lI[II] * hI + lI[II + 1] * IR + lI[II + 2] * RR + lI[II + 3] * sR)
        }
        return 27 * (TI + eI + OI + AI + cI)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);