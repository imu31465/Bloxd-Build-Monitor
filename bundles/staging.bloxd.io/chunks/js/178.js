export const id = 178;
export const ids = [178];
export const modules = {
  9759: (UU, uU) => {
    var FU = "trophy",
      tU = [127942],
      aU = "f091",
      gU = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l64 0 0-73.1c-16-7.7-35.9-22-55.3-48.3-18.4-4.8-38.4-12.1-57.9-23.1-54.1-30.3-102.9-87.4-109.9-189.9-1.9-28.1 21-49.7 47.1-49.7l49.6 0c-.3-5.2-.5-10.4-.7-15.8-1-26.5 20.6-48.2 47.1-48.2zM101.5 112l-52.4 0c6.2 84.7 45.1 127.1 85.2 149.6-14.4-37.3-26.3-86-32.8-149.6zM380 256.8c40.5-23.8 77.1-66.1 83.3-144.8L411 112c-6.2 60.9-17.4 108.2-31 144.8z";
    uU.e = {
      prefix: "fas",
      iconName: FU,
      icon: [512, 512, tU, aU, gU]
    }, uU.g = uU.e
  },
  43161: (UU, uU, FU) => {
    UU.exports = aU;
    var tU = FU(402);

    function aU(UU, uU) {
      if (!(this instanceof aU)) return new aU(UU, uU);
      var FU = tU.create();
      tU.add(FU, UU, uU), this.base = tU.min(tU.create(), UU, FU), this.vec = tU.clone(uU), this.max = tU.max(tU.create(), UU, FU), this.mag = tU.length(this.vec)
    }
    var gU = aU.prototype;
    gU.width = function() {
      return this.vec[0]
    }, gU.height = function() {
      return this.vec[1]
    }, gU.depth = function() {
      return this.vec[2]
    }, gU.x0 = function() {
      return this.base[0]
    }, gU.y0 = function() {
      return this.base[1]
    }, gU.z0 = function() {
      return this.base[2]
    }, gU.x1 = function() {
      return this.max[0]
    }, gU.y1 = function() {
      return this.max[1]
    }, gU.z1 = function() {
      return this.max[2]
    }, gU.translate = function(UU) {
      return tU.add(this.max, this.max, UU), tU.add(this.base, this.base, UU), this
    }, gU.setPosition = function(UU) {
      return tU.add(this.max, UU, this.vec), tU.copy(this.base, UU), this
    }, gU.expand = function(UU) {
      var uU = tU.create(),
        FU = tU.create();
      return tU.max(uU, UU.max, this.max), tU.min(FU, UU.base, this.base), tU.subtract(uU, uU, FU), new aU(FU, uU)
    }, gU.intersects = function(UU) {
      return !(UU.base[0] > this.max[0]) && (!(UU.base[1] > this.max[1]) && (!(UU.base[2] > this.max[2]) && (!(UU.max[0] < this.base[0]) && (!(UU.max[1] < this.base[1]) && !(UU.max[2] < this.base[2])))))
    }, gU.touches = function(UU) {
      var uU = this.union(UU);
      return null !== uU && (0 == uU.width() || 0 == uU.height() || 0 == uU.depth())
    }, gU.union = function(UU) {
      if (!this.intersects(UU)) return null;
      var uU = Math.max(UU.base[0], this.base[0]),
        FU = Math.max(UU.base[1], this.base[1]),
        tU = Math.max(UU.base[2], this.base[2]);
      return new aU([uU, FU, tU], [Math.min(UU.max[0], this.max[0]) - uU, Math.min(UU.max[1], this.max[1]) - FU, Math.min(UU.max[2], this.max[2]) - tU])
    }
  },
  43159: UU => {
    UU.exports = function(UU, uU, FU, tU, aU, gU) {
      var pU = +uU[0],
        nU = +uU[1],
        NU = +uU[2],
        dU = +FU[0],
        AU = +FU[1],
        oU = +FU[2],
        WU = Math.sqrt(dU * dU + AU * AU + oU * oU);
      if (0 === WU) throw new Error("Can't raycast along a zero vector");
      return function(UU, uU, FU, tU, aU, gU, pU, nU, NU, dU) {
        for (var AU = 0, oU = Math.floor, WU = 0 | oU(uU), KU = 0 | oU(FU), xU = 0 | oU(tU), LU = aU > 0 ? 1 : -1, eU = gU > 0 ? 1 : -1, bU = pU > 0 ? 1 : -1, qU = Math.abs(1 / aU), CU = Math.abs(1 / gU), vU = Math.abs(1 / pU), iU = qU < 1 / 0 ? qU * (LU > 0 ? WU + 1 - uU : uU - WU) : 1 / 0, sU = CU < 1 / 0 ? CU * (eU > 0 ? KU + 1 - FU : FU - KU) : 1 / 0, GU = vU < 1 / 0 ? vU * (bU > 0 ? xU + 1 - tU : tU - xU) : 1 / 0, PU = -1; AU <= nU;) {
          var hU = UU(WU, KU, xU);
          if (hU) return NU && (NU[0] = uU + AU * aU, NU[1] = FU + AU * gU, NU[2] = tU + AU * pU), dU && (dU[0] = dU[1] = dU[2] = 0, 0 === PU && (dU[0] = -LU), 1 === PU && (dU[1] = -eU), 2 === PU && (dU[2] = -bU)), hU;
          iU < sU ? iU < GU ? (WU += LU, AU = iU, iU += qU, PU = 0) : (xU += bU, AU = GU, GU += vU, PU = 2) : sU < GU ? (KU += eU, AU = sU, sU += CU, PU = 1) : (xU += bU, AU = GU, GU += vU, PU = 2)
        }
        return NU && (NU[0] = uU + AU * aU, NU[1] = FU + AU * gU, NU[2] = tU + AU * pU), dU && (dU[0] = dU[1] = dU[2] = 0), 0
      }(UU, pU, nU, NU, dU /= WU, AU /= WU, oU /= WU, tU = "undefined" === typeof tU ? 64 : +tU, aU, gU)
    }
  },
  42465: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => nU,
      f: () => gU
    });
    var tU = FU(3281);
    let aU = null;

    function gU(UU) {
      return null !== aU && UU === aU
    }

    function pU() {
      this.uUU = !1, this.stopPropagation = !1, this.FUU = !1, this.disabled = !1
    }
    class nU {
      constructor(UU, uU) {
        this.version = "0.7.0";
        var FU = Object.assign({}, new pU, uU || {});
        this.element = UU || document, this.uUU = !!FU.uUU, this.stopPropagation = !!FU.stopPropagation, this.FUU = !!FU.FUU, this.disabled = !!FU.disabled, this.filterEvents = (UU, uU) => !0, this.ignoreEvent = UU => !1, this.down = new tU.EventEmitter, this.up = new tU.EventEmitter, this.state = {}, this.tUU = {
          dx: 0,
          dy: 0,
          UaU: 0,
          uaU: 0,
          FaU: 0
        }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
          lastX: 0,
          lastY: 0,
          currID: null
        }, "loading" !== document.readyState ? dU(this) : document.addEventListener("DOMContentLoaded", (UU => {
          dU(this)
        }), {
          once: !0
        })
      }
      bind(UU) {
        for (var uU = arguments.length, FU = new Array(uU > 1 ? uU - 1 : 0), tU = 1; tU < uU; tU++) FU[tU - 1] = arguments[tU];
        FU.forEach((uU => {
          var FU = this._keyBindmap[uU] || [];
          FU.includes(UU) || (FU.push(UU), this._keyBindmap[uU] = FU)
        })), this.state[UU] = !!this.state[UU], this.pressCount[UU] = this.pressCount[UU] || 0, this.releaseCount[UU] = this.releaseCount[UU] || 0
      }
      unbind(UU) {
        for (var uU in this._keyBindmap) {
          var FU = this._keyBindmap[uU],
            tU = FU.indexOf(UU);
          tU > -1 && FU.splice(tU, 1)
        }
      }
      getBindings() {
        var UU = {};
        for (var uU in this._keyBindmap) {
          this._keyBindmap[uU].forEach((FU => {
            UU[FU] = UU[FU] || [], UU[FU].push(uU)
          }))
        }
        return UU
      }
      Bo() {
        NU(this.tUU), NU(this.pressCount), NU(this.releaseCount)
      }
    }

    function NU(UU) {
      for (var uU in UU) UU[uU] = 0
    }

    function dU(UU) {
      window.addEventListener("keydown", eU.bind(null, UU, !0), !1), window.addEventListener("keyup", eU.bind(null, UU, !1), !1);
      var uU = {
        passive: !0
      };
      UU.element.addEventListener("touchstart", KU.bind(void 0, UU), {
        passive: !1
      }), UU.element.addEventListener("touchend", LU.bind(void 0, UU), uU), UU.element.addEventListener("mousedown", bU.bind(null, UU, !0), uU), window.document.addEventListener("mouseup", bU.bind(null, UU, !1), uU), UU.element.addEventListener("touchmove", qU.bind(null, UU), uU), UU.element.addEventListener("mousemove", qU.bind(null, UU), uU), window.PointerEvent, UU.element.addEventListener("wheel", CU.bind(null, UU), uU), UU.element.addEventListener("contextmenu", vU.bind(null, UU), !1), window.addEventListener("blur", GU.bind(null, UU), !1)
    }
    var AU = 0,
      oU = 0,
      WU = null;

    function KU(UU, uU) {
      uU.preventDefault(), xU(uU)
    }

    function xU(UU) {
      let uU = !1;
      for (let FU = 0; FU < UU.touches.length; ++FU)
        if (UU.touches[FU].identifier === WU) {
          uU = !0;
          break
        } if (!uU) {
        const uU = UU.changedTouches[0];
        AU = uU.clientX, oU = uU.clientY, WU = uU.identifier
      }
    }

    function LU(UU, uU) {
      for (var FU = uU.changedTouches, tU = 0; tU < FU.length; ++tU) FU[tU].identifier === WU && (WU = null)
    }

    function eU(UU, uU, FU) {
      if (!UU.ignoreEvent(FU)) try {
        PU(UU, FU), uU && FU.isTrusted && !FU.repeat && UU._keyStates[FU.code] && hU(UU, FU.code)
      } finally {
        EU(FU.code, uU, UU, FU)
      }
    }

    function bU(UU, uU, FU) {
      if (!UU.ignoreEvent(FU)) try {
        PU(UU, FU)
      } finally {
        ! function(UU, uU, FU) {
          if ("pointerId" in FU)
            if (uU) {
              if (null !== UU._touches.currID) return;
              UU._touches.currID = FU.pointerId
            } else {
              if (UU._touches.currID !== FU.pointerId) return;
              UU._touches.currID = null
            } var tU = "button" in FU ? FU.button + 1 : 1;
          EU("Mouse" + tU, uU, UU, FU)
        }(UU, uU, FU)
      }
    }

    function qU(UU, uU) {
      var FU = uU.movementX || uU.mozMovementX || 0,
        tU = uU.movementY || uU.mozMovementY || 0;
      if (uU.touches && 0 === (FU | tU)) {
        var aU = function(UU) {
          xU(UU);
          for (let uU = 0; uU < UU.changedTouches.length; ++uU)
            if (UU.changedTouches[uU].identifier == WU) {
              const FU = UU.changedTouches[uU],
                tU = [FU.clientX - AU, FU.clientY - oU];
              return AU = FU.clientX, oU = FU.clientY, tU
            } return console.error(`Did not find touch id ${WU}`), [0, 0]
        }(uU);
        FU = aU[0], tU = aU[1]
      }
      UU.tUU.dx += FU, UU.tUU.dy += tU
    }

    function CU(UU, uU) {
      PU(UU, uU);
      var FU = 1;
      switch (uU.deltaMode) {
        case 0:
          FU = 1;
          break;
        case 1:
          FU = 12;
          break;
        case 2:
          FU = UU.element.clientHeight || window.innerHeight
      }
      UU.tUU.UaU += (uU.deltaX || 0) * FU, UU.tUU.uaU += (uU.deltaY || 0) * FU, UU.tUU.FaU += (uU.deltaZ || 0) * FU
    }

    function vU(UU, uU) {
      if (!UU.FUU) return uU.preventDefault(), !1
    }
    var iU = {
      AltLeft: "altKey",
      AltRight: "altKey",
      ControlLeft: "ctrlKey",
      ControlRight: "ctrlKey",
      ShiftLeft: "shiftKey",
      ShiftRight: "shiftKey",
      MetaLeft: "metaKey",
      MetaRight: "metaKey"
    };

    function sU(UU, uU) {
      return !!UU[iU[uU]] || ("AltRight" === uU || "ControlLeft" === uU) && "function" === typeof UU.getModifierState && !0 === UU.getModifierState("AltGraph")
    }

    function GU(UU, uU) {
      for (var FU in UU._modifiersHeldThroughBlur = {}, iU) UU._keyStates[FU] && (UU._modifiersHeldThroughBlur[FU] = !0);
      uU && uU.isTrusted && function() {
        try {
          return window.self !== window.top
        } catch (UU) {
          return !0
        }
      }() && (clearTimeout(UU._blurRelease), UU._blurRelease = setTimeout((function() {
        if (!document.hasFocus())
          for (var uU in UU._modifiersHeldThroughBlur = {}, UU._keyStates) UU._keyStates[uU] && !/^Mouse\d/.test(uU) && hU(UU, uU)
      }), 0))
    }

    function PU(UU, uU) {
      var FU = UU._modifiersHeldThroughBlur;
      if (FU && uU.isTrusted && document.hasFocus())
        for (var tU in FU) delete FU[tU], UU._keyStates[tU] && tU !== uU.code && (sU(uU, tU) || hU(UU, tU))
    }

    function hU(UU, uU) {
      const FU = {
          code: uU,
          preventDefault: () => {},
          stopPropagation: () => {}
        },
        tU = aU;
      aU = FU;
      try {
        EU(uU, !1, UU, FU)
      } finally {
        aU = tU
      }
    }

    function EU(UU, uU, FU, tU) {
      var aU = FU._keyBindmap[UU];
      aU && (yU(FU._keyStates[UU], uU) && (FU._keyStates[UU] = uU, aU.forEach((UU => {
        (!FU.filterEvents || FU.filterEvents(tU, UU)) && function(UU, uU, FU, tU) {
          var aU = uU ? FU.pressCount : FU.releaseCount;
          aU[UU] = (aU[UU] || 0) + 1;
          var gU = FU._bindPressCount[UU] || 0;
          (gU += uU ? 1 : -1) < 0 && (gU = 0);
          FU._bindPressCount[UU] = gU;
          var pU = FU.state[UU];
          if (yU(pU, gU)) {
            FU.state[UU] = gU > 0;
            var nU = uU ? FU.down : FU.up;
            FU.disabled || nU.emit(UU, tU)
          }
        }(UU, uU, FU, tU)
      }))), "button" in tU || (FU.uUU && !tU.defaultPrevented && tU.preventDefault(), FU.stopPropagation && tU.stopPropagation()))
    }

    function yU(UU, uU) {
      return UU ? !uU : uU
    }
  },
  43146: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => tU
    });
    class tU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
        this.o_ = !1, this.x_ = !1, this.pb = 30, this.mD = 0, this.L_ = 100, this.ib = !1, this.fullscreen = !1, this.rC = function(UU) {}, this.b_ = function(UU, uU, FU) {}, this.Ro = function() {}, this.eC = function() {}, this.q_ = function() {}, this.onFullscreenChanged = function() {}, this.onPointerLockError = function(UU) {}, this._data = new aU(uU),
          function(UU) {
            if ("loading" === document.readyState) {
              var uU = () => {
                document.removeEventListener("readystatechange", uU), UU()
              };
              document.addEventListener("readystatechange", uU)
            } else setTimeout(UU, 0)
          }((() => {
            ! function(UU) {
              var uU = UU._data,
                FU = uU.nowObject.now();
              uU.lastTickStarted = FU, uU.lastFrameStarted = FU, uU.lastRenderStarted = FU, uU.frameCB = () => function(UU) {
                var uU = UU._data;
                requestAnimationFrame(uU.frameCB), nU(UU);
                var FU = uU.nowObject.now(),
                  tU = FU - uU.lastFrameStarted;
                if (uU.lastFrameStarted = FU, UU.mD > 0) {
                  uU.renderAccum += tU;
                  var aU = 1e3 / UU.mD;
                  if (uU.renderAccum < aU) return;
                  uU.renderAccum -= aU, uU.renderAccum > aU && (uU.renderAccum = aU)
                }
                var gU = FU - uU.lastRenderStarted;
                uU.lastRenderStarted = FU;
                var pU = 1e3 / UU.pb,
                  NU = (FU - uU.lastTickStarted) / pU;
                NU < 0 && (NU = 0);
                UU.b_(gU, NU, pU), setTimeout(nU, 0, UU, !0)
              }(UU), uU.intervalCB = () => nU(UU), requestAnimationFrame(uU.frameCB), uU.pollTime > 0 && (uU.intervalID = setInterval(uU.intervalCB, Math.max(uU.pollTime, 1e3 / UU.pb / 2)))
            }(this),
            function(UU, uU) {
              if (!uU) return;
              var FU = !1,
                tU = !1,
                aU = UU => {
                  if (!!UU !== (FU = uU === document.pointerLockElement))
                    if (UU) {
                      var tU = uU.requestPointerLock();
                      tU && tU.catch && tU.catch((UU => {}))
                    } else document.exitPointerLock()
                },
                gU = UU => {
                  !!UU !== (tU = uU === document.fullscreenElement) && (UU ? uU.requestFullscreen ? uU.requestFullscreen() : uU.webkitRequestFullscreen && uU.webkitRequestFullscreen() : document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen && document.webkitExitFullscreen())
                };
              document.addEventListener("pointerlockchange", (tU => {
                FU = uU === document.pointerLockElement, UU.q_(FU)
              })), document.addEventListener("fullscreenchange", (FU => {
                tU = uU === document.fullscreenElement, UU.onFullscreenChanged(tU)
              })), document.addEventListener("pointerlockerror", (tU => {
                FU = uU === document.pointerLockElement, UU.onPointerLockError(tU)
              })), Object.defineProperty(UU, "ib", {
                get: () => FU,
                set: aU
              }), Object.defineProperty(UU, "fullscreen", {
                get: () => tU,
                set: gU
              }), uU.addEventListener("click", (uU => {
                UU.o_ && aU(!0), UU.x_ && gU(!0)
              }));
              var pU = () => UU.eC();
              if (window.ResizeObserver) {
                new ResizeObserver(pU).observe(uU)
              } else window.addEventListener("resize", pU)
            }(this, UU), this.Ro()
          }))
      }
    }

    function aU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      this.nowObject = performance || Date, this.pollTime = UU, this.renderAccum = 0, this.lastTickStarted = 0, this.lastFrameStarted = 0, this.lastRenderStarted = 0, this.avgTickTime = 2, this.frameCB = null, this.intervalCB = null, this.intervalID = -1
    }
    var gU = 3,
      pU = 20;

    function nU(UU) {
      for (var uU = UU._data, FU = 1e3 / UU.pb, tU = uU.nowObject.now() + pU, aU = 0; uU.nowObject.now() >= uU.lastTickStarted + FU && uU.nowObject.now() < tU && ++aU <= gU;) UU.rC(FU), uU.lastTickStarted += FU;
      var nU = 5 * (FU + 5),
        NU = uU.nowObject.now();
      if (NU - uU.lastTickStarted > nU)
        for (; NU >= uU.lastTickStarted + FU;) uU.lastTickStarted += FU
    }
  },
  42361: (UU, uU, FU) => {
    function tU(UU, uU, FU, tU, aU) {
      var gU = {};
      return Object.keys(tU).forEach((function(UU) {
        gU[UU] = tU[UU]
      })), gU.enumerable = !!gU.enumerable, gU.configurable = !!gU.configurable, ("value" in gU || gU.initializer) && (gU.writable = !0), gU = FU.slice().reverse().reduce((function(FU, tU) {
        return tU(UU, uU, FU) || FU
      }), gU), aU && void 0 !== gU.initializer && (gU.value = gU.initializer ? gU.initializer.call(aU) : void 0, gU.initializer = void 0), void 0 === gU.initializer && (Object.defineProperty(UU, uU, gU), gU = null), gU
    }
    FU.d(uU, {
      b: () => tU
    })
  },
  42353: (UU, uU, FU) => {
    function tU(UU, uU, FU, tU) {
      FU && Object.defineProperty(UU, uU, {
        enumerable: FU.enumerable,
        configurable: FU.configurable,
        writable: FU.writable,
        value: FU.initializer ? FU.initializer.call(tU) : void 0
      })
    }
    FU.d(uU, {
      d: () => tU
    })
  },
  42042: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU
    });
    var tU = FU(42047);
    const aU = (UU, uU, FU) => UU ? UU.getClassName && "Mesh" === UU.getClassName() ? null : !UU.getClassName || "SubMesh" !== UU.getClassName() && "PhysicsBody" !== UU.getClassName() ? UU.clone ? UU.clone() : Array.isArray(UU) ? UU.slice() : FU && "object" === typeof UU ? {
      ...UU
    } : null : UU.clone(uU) : null;
    class gU {
      static DeepCopy(UU, uU, FU, gU) {
        let pU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const nU = function(UU) {
          const uU = [];
          do {
            const FU = Object.getOwnPropertyNames(UU);
            for (const UU of FU) - 1 === uU.indexOf(UU) && uU.push(UU)
          } while (UU = Object.getPrototypeOf(UU));
          return uU
        }(UU);
        for (const dU of nU) {
          if ("_" === dU[0] && (!gU || -1 === gU.indexOf(dU))) continue;
          if (dU.endsWith("Observable")) continue;
          if (FU && -1 !== FU.indexOf(dU)) continue;
          const nU = UU[dU],
            AU = typeof nU;
          if ("function" !== AU) try {
            if ("object" === AU)
              if (nU instanceof Uint8Array) uU[dU] = Uint8Array.from(nU);
              else if (nU instanceof Array) {
              if (uU[dU] = [], nU.length > 0)
                if ("object" == typeof nU[0])
                  for (let UU = 0; UU < nU.length; UU++) {
                    const FU = aU(nU[UU], uU, pU); - 1 === uU[dU].indexOf(FU) && uU[dU].push(FU)
                  } else uU[dU] = nU.slice(0)
            } else uU[dU] = aU(nU, uU, pU);
            else uU[dU] = nU
          } catch (NU) {
            tU.c.Warn(NU.message)
          }
        }
      }
    }
  },
  42080: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => aU,
      g: () => gU,
      k: () => pU,
      m: () => nU
    });
    var tU = FU(40516);
    class aU {
      constructor(UU, uU, FU) {
        this.gradient = UU, this.color1 = uU, this.color2 = FU
      }
      getColorToRef(UU) {
        this.color2 ? tU.e.LerpToRef(this.color1, this.color2, Math.random(), UU) : UU.XM(this.color1)
      }
    }
    class gU {
      constructor(UU, uU) {
        this.gradient = UU, this.color = uU
      }
    }
    class pU {
      constructor(UU, uU, FU) {
        this.gradient = UU, this.factor1 = uU, this.factor2 = FU
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class nU {
      static GetCurrentGradient(UU, uU, FU) {
        if (uU[0].gradient > UU) return void FU(uU[0], uU[0], 1);
        for (let aU = 0; aU < uU.length - 1; aU++) {
          const tU = uU[aU],
            gU = uU[aU + 1];
          if (UU >= tU.gradient && UU <= gU.gradient) {
            return void FU(tU, gU, (UU - tU.gradient) / (gU.gradient - tU.gradient))
          }
        }
        const tU = uU.length - 1;
        FU(uU[tU], uU[tU], 1)
      }
    }
  },
  42047: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU
    });
    class tU {
      static _CheckLimit(UU, uU) {
        let FU = tU._LogLimitOutputs[UU];
        return FU ? FU.current++ : (FU = {
          limit: uU,
          current: 1
        }, tU._LogLimitOutputs[UU] = FU), FU.current <= FU.limit
      }
      static _GenerateLimitMessage(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const FU = tU._LogLimitOutputs[UU];
        if (!FU || !tU.MessageLimitReached) return;
        const aU = this._Levels[uU];
        FU.current === FU.limit && tU[aU.name](tU.MessageLimitReached.replace(/%LIMIT%/g, "" + FU.limit).replace(/%TYPE%/g, aU.name ?? ""))
      }
      static _AddLogEntry(UU) {
        tU._LogCache = UU + tU._LogCache, tU.OnNewCacheEntry && tU.OnNewCacheEntry(UU)
      }
      static _FormatMessage(UU) {
        const uU = UU => UU < 10 ? "0" + UU : "" + UU,
          FU = new Date;
        return "[" + uU(FU.getHours()) + ":" + uU(FU.getMinutes()) + ":" + uU(FU.getSeconds()) + "]: " + UU
      }
      static _LogDisabled(UU, uU) {}
      static _LogEnabled() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          uU = arguments.length > 1 ? arguments[1] : void 0,
          FU = arguments.length > 2 ? arguments[2] : void 0;
        const aU = Array.isArray(uU) ? uU[0] : uU;
        if (void 0 !== FU && !tU._CheckLimit(aU, FU)) return;
        const gU = tU._FormatMessage(aU),
          pU = this._Levels[UU],
          nU = Array.isArray(uU) ? uU.slice(1) : [];
        pU.logFunc && pU.logFunc("BJS - " + gU, ...nU);
        const NU = `<div style='color:${pU.color}'>${gU}</div><br>`;
        tU._AddLogEntry(NU), tU._GenerateLimitMessage(aU, UU)
      }
      static get LogCache() {
        return tU._LogCache
      }
      static ClearLogCache() {
        tU._LogCache = "", tU._LogLimitOutputs = {}, tU.errorsCount = 0
      }
      static set LogLevels(UU) {
        tU.Log = tU._LogDisabled, tU.Warn = tU._LogDisabled, tU.Error = tU._LogDisabled;
        const uU = [tU.MessageLogLevel, tU.WarningLogLevel, tU.ErrorLogLevel];
        for (const FU of uU)
          if ((UU & FU) === FU) {
            const UU = this._Levels[FU];
            tU[UU.name] = tU._LogEnabled.bind(tU, FU)
          }
      }
    }
    tU.NoneLogLevel = 0, tU.MessageLogLevel = 1, tU.WarningLogLevel = 2, tU.ErrorLogLevel = 4, tU.AllLogLevel = 7, tU.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", tU._LogCache = "", tU._LogLimitOutputs = {}, tU._Levels = [{}, {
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
    }], tU.errorsCount = 0, tU.Log = tU._LogEnabled.bind(tU, tU.MessageLogLevel), tU.Warn = tU._LogEnabled.bind(tU, tU.WarningLogLevel), tU.Error = tU._LogEnabled.bind(tU, tU.ErrorLogLevel)
  },
  42088: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => pU
    });
    var tU = FU(40401),
      aU = FU(40429),
      gU = FU(42042);
    class pU {
      constructor() {
        this.direction1 = new tU.p(0, 1, 0), this.direction2 = new tU.p(0, 1, 0), this.minEmitBox = new tU.p(-.5, -.5, -.5), this.maxEmitBox = new tU.p(.5, .5, .5)
      }
      startDirectionFunction(UU, uU, FU, gU) {
        const pU = (0, aU.RandomRange)(this.direction1.x, this.direction2.x),
          nU = (0, aU.RandomRange)(this.direction1.y, this.direction2.y),
          NU = (0, aU.RandomRange)(this.direction1.z, this.direction2.z);
        if (gU) return uU.x = pU, uU.y = nU, void(uU.z = NU);
        tU.p.TransformNormalFromFloatsToRef(pU, nU, NU, UU, uU)
      }
      startPositionFunction(UU, uU, FU, gU) {
        const pU = (0, aU.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          nU = (0, aU.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          NU = (0, aU.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (gU) return uU.x = pU, uU.y = nU, void(uU.z = NU);
        tU.p.TransformCoordinatesFromFloatsToRef(pU, nU, NU, UU, uU)
      }
      clone() {
        const UU = new pU;
        return gU.e.DeepCopy(this, UU), UU
      }
      applyToShader(UU) {
        UU.setVector3("direction1", this.direction1), UU.setVector3("direction2", this.direction2), UU.setVector3("minEmitBox", this.minEmitBox), UU.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(UU) {
        UU.addUniform("direction1", 3), UU.addUniform("direction2", 3), UU.addUniform("minEmitBox", 3), UU.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const UU = {};
        return UU.type = this.getClassName(), UU.direction1 = this.direction1.opU(), UU.direction2 = this.direction2.opU(), UU.minEmitBox = this.minEmitBox.opU(), UU.maxEmitBox = this.maxEmitBox.opU(), UU
      }
      parse(UU) {
        tU.p.FromArrayToRef(UU.direction1, 0, this.direction1), tU.p.FromArrayToRef(UU.direction2, 0, this.direction2), tU.p.FromArrayToRef(UU.minEmitBox, 0, this.minEmitBox), tU.p.FromArrayToRef(UU.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  42036: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => nU,
      e: () => pU
    });
    var tU = FU(40401),
      aU = FU(40429),
      gU = FU(42042);
    class pU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = UU, this.height = uU, this.radiusRange = FU, this.directionRandomizer = aU, this._tempVector = tU.p.Zero()
      }
      startDirectionFunction(UU, uU, FU, gU, pU) {
        FU.position.subtractToRef(UU.getTranslation(), this._tempVector), this._tempVector.normalize(), tU.p.TransformNormalToRef(this._tempVector, pU, this._tempVector);
        const nU = (0, aU.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let NU = Math.atan2(this._tempVector.x, this._tempVector.z);
        NU += (0, aU.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = nU, this._tempVector.x = Math.sin(NU), this._tempVector.z = Math.cos(NU), this._tempVector.normalize(), gU ? uU.XM(this._tempVector) : tU.p.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, UU, uU)
      }
      startPositionFunction(UU, uU, FU, gU) {
        const pU = (0, aU.RandomRange)(-this.height / 2, this.height / 2),
          nU = (0, aU.RandomRange)(0, 2 * Math.PI),
          NU = (0, aU.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          dU = Math.sqrt(NU) * this.radius,
          AU = dU * Math.cos(nU),
          oU = dU * Math.sin(nU);
        gU ? uU.lFU(AU, pU, oU) : tU.p.TransformCoordinatesFromFloatsToRef(AU, pU, oU, UU, uU)
      }
      clone() {
        const UU = new pU(this.radius, this.directionRandomizer);
        return gU.e.DeepCopy(this, UU), UU
      }
      applyToShader(UU) {
        UU.setFloat("radius", this.radius), UU.setFloat("height", this.height), UU.setFloat("radiusRange", this.radiusRange), UU.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(UU) {
        UU.addUniform("radius", 1), UU.addUniform("height", 1), UU.addUniform("radiusRange", 1), UU.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const UU = {};
        return UU.type = this.getClassName(), UU.radius = this.radius, UU.height = this.height, UU.radiusRange = this.radiusRange, UU.directionRandomizer = this.directionRandomizer, UU
      }
      parse(UU) {
        this.radius = UU.radius, this.height = UU.height, this.radiusRange = UU.radiusRange, this.directionRandomizer = UU.directionRandomizer
      }
    }
    class nU extends pU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          aU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new tU.p(0, 1, 0),
          gU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new tU.p(0, 1, 0);
        super(UU, uU, FU), this.direction1 = aU, this.direction2 = gU
      }
      startDirectionFunction(UU, uU, FU, gU) {
        const pU = (0, aU.RandomRange)(this.direction1.x, this.direction2.x),
          nU = (0, aU.RandomRange)(this.direction1.y, this.direction2.y),
          NU = (0, aU.RandomRange)(this.direction1.z, this.direction2.z);
        gU ? uU.lFU(pU, nU, NU) : tU.p.TransformNormalFromFloatsToRef(pU, nU, NU, UU, uU)
      }
      clone() {
        const UU = new nU(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return gU.e.DeepCopy(this, UU), UU
      }
      applyToShader(UU) {
        UU.setFloat("radius", this.radius), UU.setFloat("height", this.height), UU.setFloat("radiusRange", this.radiusRange), UU.setVector3("direction1", this.direction1), UU.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(UU) {
        UU.addUniform("radius", 1), UU.addUniform("height", 1), UU.addUniform("radiusRange", 1), UU.addUniform("direction1", 3), UU.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const UU = super.serialize();
        return UU.direction1 = this.direction1.opU(), UU.direction2 = this.direction2.opU(), UU
      }
      parse(UU) {
        super.parse(UU), tU.p.FromArrayToRef(UU.direction1, 0, this.direction1), tU.p.FromArrayToRef(UU.direction2, 0, this.direction2)
      }
    }
  },
  42166: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => oU
    });
    const tU = .5 * (Math.sqrt(3) - 1),
      aU = (3 - Math.sqrt(3)) / 6,
      gU = 1 / 3,
      pU = 1 / 6,
      nU = (Math.sqrt(5) - 1) / 4,
      NU = (5 - Math.sqrt(5)) / 20,
      dU = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
      AU = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
    const oU = class {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        const uU = "function" == typeof UU ? UU : function(UU) {
          let uU = 0,
            FU = 0,
            tU = 0,
            aU = 1;
          const gU = function() {
            let UU = 4022871197;
            return function(uU) {
              uU = uU.toString();
              for (let FU = 0; FU < uU.length; FU++) {
                UU += uU.charCodeAt(FU);
                let tU = .02519603282416938 * UU;
                UU = tU >>> 0, tU -= UU, tU *= UU, UU = tU >>> 0, tU -= UU, UU += 4294967296 * tU
              }
              return 2.3283064365386963e-10 * (UU >>> 0)
            }
          }();
          uU = gU(" "), FU = gU(" "), tU = gU(" "), uU -= gU(UU), uU < 0 && (uU += 1);
          FU -= gU(UU), FU < 0 && (FU += 1);
          tU -= gU(UU), tU < 0 && (tU += 1);
          return function() {
            const UU = 2091639 * uU + 2.3283064365386963e-10 * aU;
            return uU = FU, FU = tU, tU = UU - (aU = 0 | UU)
          }
        }(UU);
        this.p = function(UU) {
          const uU = new Uint8Array(256);
          for (let FU = 0; FU < 256; FU++) uU[FU] = FU;
          for (let FU = 0; FU < 255; FU++) {
            const tU = FU + ~~(UU() * (256 - FU)),
              aU = uU[FU];
            uU[FU] = uU[tU], uU[tU] = aU
          }
          return uU
        }(uU), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
        for (let FU = 0; FU < 512; FU++) this.perm[FU] = this.p[255 & FU], this.permMod12[FU] = this.perm[FU] % 12
      }
      noise2D(UU, uU) {
        const FU = this.permMod12,
          gU = this.perm;
        let pU = 0,
          nU = 0,
          NU = 0;
        const AU = (UU + uU) * tU,
          oU = Math.floor(UU + AU),
          WU = Math.floor(uU + AU),
          KU = (oU + WU) * aU,
          xU = UU - (oU - KU),
          LU = uU - (WU - KU);
        let eU, bU;
        xU > LU ? (eU = 1, bU = 0) : (eU = 0, bU = 1);
        const qU = xU - eU + aU,
          CU = LU - bU + aU,
          vU = xU - 1 + 2 * aU,
          iU = LU - 1 + 2 * aU,
          sU = 255 & oU,
          GU = 255 & WU;
        let PU = .5 - xU * xU - LU * LU;
        if (PU >= 0) {
          const UU = 3 * FU[sU + gU[GU]];
          PU *= PU, pU = PU * PU * (dU[UU] * xU + dU[UU + 1] * LU)
        }
        let hU = .5 - qU * qU - CU * CU;
        if (hU >= 0) {
          const UU = 3 * FU[sU + eU + gU[GU + bU]];
          hU *= hU, nU = hU * hU * (dU[UU] * qU + dU[UU + 1] * CU)
        }
        let EU = .5 - vU * vU - iU * iU;
        if (EU >= 0) {
          const UU = 3 * FU[sU + 1 + gU[GU + 1]];
          EU *= EU, NU = EU * EU * (dU[UU] * vU + dU[UU + 1] * iU)
        }
        return 70 * (pU + nU + NU)
      }
      noise3D(UU, uU, FU) {
        const tU = this.permMod12,
          aU = this.perm;
        let nU, NU, AU, oU;
        const WU = (UU + uU + FU) * gU,
          KU = Math.floor(UU + WU),
          xU = Math.floor(uU + WU),
          LU = Math.floor(FU + WU),
          eU = (KU + xU + LU) * pU,
          bU = UU - (KU - eU),
          qU = uU - (xU - eU),
          CU = FU - (LU - eU);
        let vU, iU, sU, GU, PU, hU;
        bU >= qU ? qU >= CU ? (vU = 1, iU = 0, sU = 0, GU = 1, PU = 1, hU = 0) : bU >= CU ? (vU = 1, iU = 0, sU = 0, GU = 1, PU = 0, hU = 1) : (vU = 0, iU = 0, sU = 1, GU = 1, PU = 0, hU = 1) : qU < CU ? (vU = 0, iU = 0, sU = 1, GU = 0, PU = 1, hU = 1) : bU < CU ? (vU = 0, iU = 1, sU = 0, GU = 0, PU = 1, hU = 1) : (vU = 0, iU = 1, sU = 0, GU = 1, PU = 1, hU = 0);
        const EU = bU - vU + pU,
          yU = qU - iU + pU,
          cU = CU - sU + pU,
          zU = bU - GU + 2 * pU,
          JU = qU - PU + 2 * pU,
          SU = CU - hU + 2 * pU,
          ZU = bU - 1 + .5,
          jU = qU - 1 + .5,
          QU = CU - 1 + .5,
          rU = 255 & KU,
          IU = 255 & xU,
          kU = 255 & LU;
        let BU = .6 - bU * bU - qU * qU - CU * CU;
        if (BU < 0) nU = 0;
        else {
          const UU = 3 * tU[rU + aU[IU + aU[kU]]];
          BU *= BU, nU = BU * BU * (dU[UU] * bU + dU[UU + 1] * qU + dU[UU + 2] * CU)
        }
        let MU = .6 - EU * EU - yU * yU - cU * cU;
        if (MU < 0) NU = 0;
        else {
          const UU = 3 * tU[rU + vU + aU[IU + iU + aU[kU + sU]]];
          MU *= MU, NU = MU * MU * (dU[UU] * EU + dU[UU + 1] * yU + dU[UU + 2] * cU)
        }
        let XU = .6 - zU * zU - JU * JU - SU * SU;
        if (XU < 0) AU = 0;
        else {
          const UU = 3 * tU[rU + GU + aU[IU + PU + aU[kU + hU]]];
          XU *= XU, AU = XU * XU * (dU[UU] * zU + dU[UU + 1] * JU + dU[UU + 2] * SU)
        }
        let RU = .6 - ZU * ZU - jU * jU - QU * QU;
        if (RU < 0) oU = 0;
        else {
          const UU = 3 * tU[rU + 1 + aU[IU + 1 + aU[kU + 1]]];
          RU *= RU, oU = RU * RU * (dU[UU] * ZU + dU[UU + 1] * jU + dU[UU + 2] * QU)
        }
        return 32 * (nU + NU + AU + oU)
      }
      noise4D(UU, uU, FU, tU) {
        const aU = this.perm;
        let gU, pU, dU, oU, WU;
        const KU = (UU + uU + FU + tU) * nU,
          xU = Math.floor(UU + KU),
          LU = Math.floor(uU + KU),
          eU = Math.floor(FU + KU),
          bU = Math.floor(tU + KU),
          qU = (xU + LU + eU + bU) * NU,
          CU = UU - (xU - qU),
          vU = uU - (LU - qU),
          iU = FU - (eU - qU),
          sU = tU - (bU - qU);
        let GU = 0,
          PU = 0,
          hU = 0,
          EU = 0;
        CU > vU ? GU++ : PU++, CU > iU ? GU++ : hU++, CU > sU ? GU++ : EU++, vU > iU ? PU++ : hU++, vU > sU ? PU++ : EU++, iU > sU ? hU++ : EU++;
        const yU = GU >= 3 ? 1 : 0,
          cU = PU >= 3 ? 1 : 0,
          zU = hU >= 3 ? 1 : 0,
          JU = EU >= 3 ? 1 : 0,
          SU = GU >= 2 ? 1 : 0,
          ZU = PU >= 2 ? 1 : 0,
          jU = hU >= 2 ? 1 : 0,
          QU = EU >= 2 ? 1 : 0,
          rU = GU >= 1 ? 1 : 0,
          IU = PU >= 1 ? 1 : 0,
          kU = hU >= 1 ? 1 : 0,
          BU = EU >= 1 ? 1 : 0,
          MU = CU - yU + NU,
          XU = vU - cU + NU,
          RU = iU - zU + NU,
          fU = sU - JU + NU,
          lU = CU - SU + 2 * NU,
          OU = vU - ZU + 2 * NU,
          TU = iU - jU + 2 * NU,
          HU = sU - QU + 2 * NU,
          mU = CU - rU + 3 * NU,
          wU = vU - IU + 3 * NU,
          YU = iU - kU + 3 * NU,
          VU = sU - BU + 3 * NU,
          DU = CU - 1 + 4 * NU,
          Uu = vU - 1 + 4 * NU,
          uu = iU - 1 + 4 * NU,
          Fu = sU - 1 + 4 * NU,
          tu = 255 & xU,
          au = 255 & LU,
          gu = 255 & eU,
          pu = 255 & bU;
        let nu = .6 - CU * CU - vU * vU - iU * iU - sU * sU;
        if (nu < 0) gU = 0;
        else {
          const UU = aU[tu + aU[au + aU[gu + aU[pu]]]] % 32 * 4;
          nu *= nu, gU = nu * nu * (AU[UU] * CU + AU[UU + 1] * vU + AU[UU + 2] * iU + AU[UU + 3] * sU)
        }
        let Nu = .6 - MU * MU - XU * XU - RU * RU - fU * fU;
        if (Nu < 0) pU = 0;
        else {
          const UU = aU[tu + yU + aU[au + cU + aU[gu + zU + aU[pu + JU]]]] % 32 * 4;
          Nu *= Nu, pU = Nu * Nu * (AU[UU] * MU + AU[UU + 1] * XU + AU[UU + 2] * RU + AU[UU + 3] * fU)
        }
        let du = .6 - lU * lU - OU * OU - TU * TU - HU * HU;
        if (du < 0) dU = 0;
        else {
          const UU = aU[tu + SU + aU[au + ZU + aU[gu + jU + aU[pu + QU]]]] % 32 * 4;
          du *= du, dU = du * du * (AU[UU] * lU + AU[UU + 1] * OU + AU[UU + 2] * TU + AU[UU + 3] * HU)
        }
        let Au = .6 - mU * mU - wU * wU - YU * YU - VU * VU;
        if (Au < 0) oU = 0;
        else {
          const UU = aU[tu + rU + aU[au + IU + aU[gu + kU + aU[pu + BU]]]] % 32 * 4;
          Au *= Au, oU = Au * Au * (AU[UU] * mU + AU[UU + 1] * wU + AU[UU + 2] * YU + AU[UU + 3] * VU)
        }
        let ou = .6 - DU * DU - Uu * Uu - uu * uu - Fu * Fu;
        if (ou < 0) WU = 0;
        else {
          const UU = aU[tu + 1 + aU[au + 1 + aU[gu + 1 + aU[pu + 1]]]] % 32 * 4;
          ou *= ou, WU = ou * ou * (AU[UU] * DU + AU[UU + 1] * Uu + AU[UU + 2] * uu + AU[UU + 3] * Fu)
        }
        return 27 * (gU + pU + dU + oU + WU)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);