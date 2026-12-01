export const id = 179;
export const ids = [179];
export const modules = {
  9405: (FF, jF) => {
    var pF = "trophy",
      HF = [127942],
      oF = "f091",
      vF = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l64 0 0-73.1c-16-7.7-35.9-22-55.3-48.3-18.4-4.8-38.4-12.1-57.9-23.1-54.1-30.3-102.9-87.4-109.9-189.9-1.9-28.1 21-49.7 47.1-49.7l49.6 0c-.3-5.2-.5-10.4-.7-15.8-1-26.5 20.6-48.2 47.1-48.2zM101.5 112l-52.4 0c6.2 84.7 45.1 127.1 85.2 149.6-14.4-37.3-26.3-86-32.8-149.6zM380 256.8c40.5-23.8 77.1-66.1 83.3-144.8L411 112c-6.2 60.9-17.4 108.2-31 144.8z";
    jF.c = {
      prefix: "fas",
      iconName: pF,
      icon: [512, 512, HF, oF, vF]
    }, jF.e = jF.c
  },
  42157: (FF, jF, pF) => {
    FF.exports = oF;
    var HF = pF(375);

    function oF(FF, jF) {
      if (!(this instanceof oF)) return new oF(FF, jF);
      var pF = HF.create();
      HF.add(pF, FF, jF), this.base = HF.min(HF.create(), FF, pF), this.vec = HF.clone(jF), this.max = HF.max(HF.create(), FF, pF), this.mag = HF.length(this.vec)
    }
    var vF = oF.prototype;
    vF.width = function() {
      return this.vec[0]
    }, vF.height = function() {
      return this.vec[1]
    }, vF.depth = function() {
      return this.vec[2]
    }, vF.x0 = function() {
      return this.base[0]
    }, vF.y0 = function() {
      return this.base[1]
    }, vF.z0 = function() {
      return this.base[2]
    }, vF.x1 = function() {
      return this.max[0]
    }, vF.y1 = function() {
      return this.max[1]
    }, vF.z1 = function() {
      return this.max[2]
    }, vF.translate = function(FF) {
      return HF.add(this.max, this.max, FF), HF.add(this.base, this.base, FF), this
    }, vF.setPosition = function(FF) {
      return HF.add(this.max, FF, this.vec), HF.copy(this.base, FF), this
    }, vF.expand = function(FF) {
      var jF = HF.create(),
        pF = HF.create();
      return HF.max(jF, FF.max, this.max), HF.min(pF, FF.base, this.base), HF.subtract(jF, jF, pF), new oF(pF, jF)
    }, vF.intersects = function(FF) {
      return !(FF.base[0] > this.max[0]) && (!(FF.base[1] > this.max[1]) && (!(FF.base[2] > this.max[2]) && (!(FF.max[0] < this.base[0]) && (!(FF.max[1] < this.base[1]) && !(FF.max[2] < this.base[2])))))
    }, vF.touches = function(FF) {
      var jF = this.union(FF);
      return null !== jF && (0 == jF.width() || 0 == jF.height() || 0 == jF.depth())
    }, vF.union = function(FF) {
      if (!this.intersects(FF)) return null;
      var jF = Math.max(FF.base[0], this.base[0]),
        pF = Math.max(FF.base[1], this.base[1]),
        HF = Math.max(FF.base[2], this.base[2]);
      return new oF([jF, pF, HF], [Math.min(FF.max[0], this.max[0]) - jF, Math.min(FF.max[1], this.max[1]) - pF, Math.min(FF.max[2], this.max[2]) - HF])
    }
  },
  42149: FF => {
    FF.exports = function(FF, jF, pF, HF, oF, vF) {
      var WF = +jF[0],
        tF = +jF[1],
        KF = +jF[2],
        zF = +pF[0],
        CF = +pF[1],
        qF = +pF[2],
        gF = Math.sqrt(zF * zF + CF * CF + qF * qF);
      if (0 === gF) throw new Error("Can't raycast along a zero vector");
      return function(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF) {
        for (var CF = 0, qF = Math.floor, gF = 0 | qF(jF), iF = 0 | qF(pF), lF = 0 | qF(HF), sF = oF > 0 ? 1 : -1, ZF = vF > 0 ? 1 : -1, yF = WF > 0 ? 1 : -1, JF = Math.abs(1 / oF), RF = Math.abs(1 / vF), DF = Math.abs(1 / WF), hF = JF < 1 / 0 ? JF * (sF > 0 ? gF + 1 - jF : jF - gF) : 1 / 0, bF = RF < 1 / 0 ? RF * (ZF > 0 ? iF + 1 - pF : pF - iF) : 1 / 0, OF = DF < 1 / 0 ? DF * (yF > 0 ? lF + 1 - HF : HF - lF) : 1 / 0, YF = -1; CF <= tF;) {
          var XF = FF(gF, iF, lF);
          if (XF) return KF && (KF[0] = jF + CF * oF, KF[1] = pF + CF * vF, KF[2] = HF + CF * WF), zF && (zF[0] = zF[1] = zF[2] = 0, 0 === YF && (zF[0] = -sF), 1 === YF && (zF[1] = -ZF), 2 === YF && (zF[2] = -yF)), XF;
          hF < bF ? hF < OF ? (gF += sF, CF = hF, hF += JF, YF = 0) : (lF += yF, CF = OF, OF += DF, YF = 2) : bF < OF ? (iF += ZF, CF = bF, bF += RF, YF = 1) : (lF += yF, CF = OF, OF += DF, YF = 2)
        }
        return KF && (KF[0] = jF + CF * oF, KF[1] = pF + CF * vF, KF[2] = HF + CF * WF), zF && (zF[0] = zF[1] = zF[2] = 0), 0
      }(FF, WF, tF, KF, zF /= gF, CF /= gF, qF /= gF, HF = "undefined" === typeof HF ? 64 : +HF, oF, vF)
    }
  },
  41510: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => tF,
      e: () => vF
    });
    var HF = pF(2939);
    let oF = null;

    function vF(FF) {
      return null !== oF && FF === oF
    }

    function WF() {
      this.O4 = !1, this.stopPropagation = !1, this.A4 = !1, this.disabled = !1
    }
    class tF {
      constructor(FF, jF) {
        this.version = "0.7.0";
        var pF = Object.assign({}, new WF, jF || {});
        this.element = FF || document, this.O4 = !!pF.O4, this.stopPropagation = !!pF.stopPropagation, this.A4 = !!pF.A4, this.disabled = !!pF.disabled, this.filterEvents = (FF, jF) => !0, this.ignoreEvent = FF => !1, this.down = new HF.EventEmitter, this.up = new HF.EventEmitter, this.state = {}, this.Z2 = {
          dx: 0,
          dy: 0,
          KHF: 0,
          zHF: 0,
          qHF: 0
        }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
          lastX: 0,
          lastY: 0,
          currID: null
        }, "loading" !== document.readyState ? zF(this) : document.addEventListener("DOMContentLoaded", (FF => {
          zF(this)
        }), {
          once: !0
        })
      }
      bind(FF) {
        for (var jF = arguments.length, pF = new Array(jF > 1 ? jF - 1 : 0), HF = 1; HF < jF; HF++) pF[HF - 1] = arguments[HF];
        pF.forEach((jF => {
          var pF = this._keyBindmap[jF] || [];
          pF.includes(FF) || (pF.push(FF), this._keyBindmap[jF] = pF)
        })), this.state[FF] = !!this.state[FF], this.pressCount[FF] = this.pressCount[FF] || 0, this.releaseCount[FF] = this.releaseCount[FF] || 0
      }
      unbind(FF) {
        for (var jF in this._keyBindmap) {
          var pF = this._keyBindmap[jF],
            HF = pF.indexOf(FF);
          HF > -1 && pF.splice(HF, 1)
        }
      }
      getBindings() {
        var FF = {};
        for (var jF in this._keyBindmap) {
          this._keyBindmap[jF].forEach((pF => {
            FF[pF] = FF[pF] || [], FF[pF].push(jF)
          }))
        }
        return FF
      }
      Mq() {
        KF(this.Z2), KF(this.pressCount), KF(this.releaseCount)
      }
    }

    function KF(FF) {
      for (var jF in FF) FF[jF] = 0
    }

    function zF(FF) {
      window.addEventListener("keydown", ZF.bind(null, FF, !0), !1), window.addEventListener("keyup", ZF.bind(null, FF, !1), !1);
      var jF = {
        passive: !0
      };
      FF.element.addEventListener("touchstart", iF.bind(void 0, FF), {
        passive: !1
      }), FF.element.addEventListener("touchend", sF.bind(void 0, FF), jF), FF.element.addEventListener("mousedown", yF.bind(null, FF, !0), jF), window.document.addEventListener("mouseup", yF.bind(null, FF, !1), jF), FF.element.addEventListener("touchmove", JF.bind(null, FF), jF), FF.element.addEventListener("mousemove", JF.bind(null, FF), jF), window.PointerEvent, FF.element.addEventListener("wheel", RF.bind(null, FF), jF), FF.element.addEventListener("contextmenu", DF.bind(null, FF), !1), window.addEventListener("blur", OF.bind(null, FF), !1)
    }
    var CF = 0,
      qF = 0,
      gF = null;

    function iF(FF, jF) {
      jF.preventDefault(), lF(jF)
    }

    function lF(FF) {
      let jF = !1;
      for (let pF = 0; pF < FF.touches.length; ++pF)
        if (FF.touches[pF].identifier === gF) {
          jF = !0;
          break
        } if (!jF) {
        const jF = FF.changedTouches[0];
        CF = jF.clientX, qF = jF.clientY, gF = jF.identifier
      }
    }

    function sF(FF, jF) {
      for (var pF = jF.changedTouches, HF = 0; HF < pF.length; ++HF) pF[HF].identifier === gF && (gF = null)
    }

    function ZF(FF, jF, pF) {
      if (!FF.ignoreEvent(pF)) try {
        YF(FF, pF), jF && pF.isTrusted && !pF.repeat && FF._keyStates[pF.code] && XF(FF, pF.code)
      } finally {
        QF(pF.code, jF, FF, pF)
      }
    }

    function yF(FF, jF, pF) {
      if (!FF.ignoreEvent(pF)) try {
        YF(FF, pF)
      } finally {
        ! function(FF, jF, pF) {
          if ("pointerId" in pF)
            if (jF) {
              if (null !== FF._touches.currID) return;
              FF._touches.currID = pF.pointerId
            } else {
              if (FF._touches.currID !== pF.pointerId) return;
              FF._touches.currID = null
            } var HF = "button" in pF ? pF.button + 1 : 1;
          QF("Mouse" + HF, jF, FF, pF)
        }(FF, jF, pF)
      }
    }

    function JF(FF, jF) {
      var pF = jF.movementX || jF.mozMovementX || 0,
        HF = jF.movementY || jF.mozMovementY || 0;
      if (jF.touches && 0 === (pF | HF)) {
        var oF = function(FF) {
          lF(FF);
          for (let jF = 0; jF < FF.changedTouches.length; ++jF)
            if (FF.changedTouches[jF].identifier == gF) {
              const pF = FF.changedTouches[jF],
                HF = [pF.clientX - CF, pF.clientY - qF];
              return CF = pF.clientX, qF = pF.clientY, HF
            } return console.error(`Did not find touch id ${gF}`), [0, 0]
        }(jF);
        pF = oF[0], HF = oF[1]
      }
      FF.Z2.dx += pF, FF.Z2.dy += HF
    }

    function RF(FF, jF) {
      YF(FF, jF);
      var pF = 1;
      switch (jF.deltaMode) {
        case 0:
          pF = 1;
          break;
        case 1:
          pF = 12;
          break;
        case 2:
          pF = FF.element.clientHeight || window.innerHeight
      }
      FF.Z2.KHF += (jF.deltaX || 0) * pF, FF.Z2.zHF += (jF.deltaY || 0) * pF, FF.Z2.qHF += (jF.deltaZ || 0) * pF
    }

    function DF(FF, jF) {
      if (!FF.A4) return jF.preventDefault(), !1
    }
    var hF = {
      AltLeft: "altKey",
      AltRight: "altKey",
      ControlLeft: "ctrlKey",
      ControlRight: "ctrlKey",
      ShiftLeft: "shiftKey",
      ShiftRight: "shiftKey",
      MetaLeft: "metaKey",
      MetaRight: "metaKey"
    };

    function bF(FF, jF) {
      return !!FF[hF[jF]] || ("AltRight" === jF || "ControlLeft" === jF) && "function" === typeof FF.getModifierState && !0 === FF.getModifierState("AltGraph")
    }

    function OF(FF, jF) {
      for (var pF in FF._modifiersHeldThroughBlur = {}, hF) FF._keyStates[pF] && (FF._modifiersHeldThroughBlur[pF] = !0);
      jF && jF.isTrusted && function() {
        try {
          return window.self !== window.top
        } catch (FF) {
          return !0
        }
      }() && (clearTimeout(FF._blurRelease), FF._blurRelease = setTimeout((function() {
        if (!document.hasFocus())
          for (var jF in FF._modifiersHeldThroughBlur = {}, FF._keyStates) FF._keyStates[jF] && !/^Mouse\d/.test(jF) && XF(FF, jF)
      }), 0))
    }

    function YF(FF, jF) {
      var pF = FF._modifiersHeldThroughBlur;
      if (pF && jF.isTrusted && document.hasFocus())
        for (var HF in pF) delete pF[HF], FF._keyStates[HF] && HF !== jF.code && (bF(jF, HF) || XF(FF, HF))
    }

    function XF(FF, jF) {
      const pF = {
          code: jF,
          preventDefault: () => {},
          stopPropagation: () => {}
        },
        HF = oF;
      oF = pF;
      try {
        QF(jF, !1, FF, pF)
      } finally {
        oF = HF
      }
    }

    function QF(FF, jF, pF, HF) {
      var oF = pF._keyBindmap[FF];
      oF && (mF(pF._keyStates[FF], jF) && (pF._keyStates[FF] = jF, oF.forEach((FF => {
        (!pF.filterEvents || pF.filterEvents(HF, FF)) && function(FF, jF, pF, HF) {
          var oF = jF ? pF.pressCount : pF.releaseCount;
          oF[FF] = (oF[FF] || 0) + 1;
          var vF = pF._bindPressCount[FF] || 0;
          (vF += jF ? 1 : -1) < 0 && (vF = 0);
          pF._bindPressCount[FF] = vF;
          var WF = pF.state[FF];
          if (mF(WF, vF)) {
            pF.state[FF] = vF > 0;
            var tF = jF ? pF.down : pF.up;
            pF.disabled || tF.emit(FF, HF)
          }
        }(FF, jF, pF, HF)
      }))), "button" in HF || (pF.O4 && !HF.defaultPrevented && HF.preventDefault(), pF.stopPropagation && HF.stopPropagation()))
    }

    function mF(FF, jF) {
      return FF ? !jF : jF
    }
  },
  42137: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => HF
    });
    class HF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
        this.QG = !1, this.mG = !1, this.NZ = 30, this.iG = 0, this.xG = 100, this.iy = !1, this.fullscreen = !1, this.mJ = function(FF) {}, this.aG = function(FF, jF, pF) {}, this.xq = function() {}, this.RJ = function() {}, this.nG = function() {}, this.onFullscreenChanged = function() {}, this.onPointerLockError = function(FF) {}, this._data = new oF(jF),
          function(FF) {
            if ("loading" === document.readyState) {
              var jF = () => {
                document.removeEventListener("readystatechange", jF), FF()
              };
              document.addEventListener("readystatechange", jF)
            } else setTimeout(FF, 0)
          }((() => {
            ! function(FF) {
              var jF = FF._data,
                pF = jF.nowObject.now();
              jF.lastTickStarted = pF, jF.lastFrameStarted = pF, jF.lastRenderStarted = pF, jF.frameCB = () => function(FF) {
                var jF = FF._data;
                requestAnimationFrame(jF.frameCB), tF(FF);
                var pF = jF.nowObject.now(),
                  HF = pF - jF.lastFrameStarted;
                if (jF.lastFrameStarted = pF, FF.iG > 0) {
                  jF.renderAccum += HF;
                  var oF = 1e3 / FF.iG;
                  if (jF.renderAccum < oF) return;
                  jF.renderAccum -= oF, jF.renderAccum > oF && (jF.renderAccum = oF)
                }
                var vF = pF - jF.lastRenderStarted;
                jF.lastRenderStarted = pF;
                var WF = 1e3 / FF.NZ,
                  KF = (pF - jF.lastTickStarted) / WF;
                KF < 0 && (KF = 0);
                FF.aG(vF, KF, WF), setTimeout(tF, 0, FF, !0)
              }(FF), jF.intervalCB = () => tF(FF), requestAnimationFrame(jF.frameCB), jF.pollTime > 0 && (jF.intervalID = setInterval(jF.intervalCB, Math.max(jF.pollTime, 1e3 / FF.NZ / 2)))
            }(this),
            function(FF, jF) {
              if (!jF) return;
              var pF = !1,
                HF = !1,
                oF = FF => {
                  if (!!FF !== (pF = jF === document.pointerLockElement))
                    if (FF) {
                      var HF = jF.requestPointerLock();
                      HF && HF.catch && HF.catch((FF => {}))
                    } else document.exitPointerLock()
                },
                vF = FF => {
                  !!FF !== (HF = jF === document.fullscreenElement) && (FF ? jF.requestFullscreen ? jF.requestFullscreen() : jF.webkitRequestFullscreen && jF.webkitRequestFullscreen() : document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen && document.webkitExitFullscreen())
                };
              document.addEventListener("pointerlockchange", (HF => {
                pF = jF === document.pointerLockElement, FF.nG(pF)
              })), document.addEventListener("fullscreenchange", (pF => {
                HF = jF === document.fullscreenElement, FF.onFullscreenChanged(HF)
              })), document.addEventListener("pointerlockerror", (HF => {
                pF = jF === document.pointerLockElement, FF.onPointerLockError(HF)
              })), Object.defineProperty(FF, "iy", {
                get: () => pF,
                set: oF
              }), Object.defineProperty(FF, "fullscreen", {
                get: () => HF,
                set: vF
              }), jF.addEventListener("click", (jF => {
                FF.QG && oF(!0), FF.mG && vF(!0)
              }));
              var WF = () => FF.RJ();
              if (window.ResizeObserver) {
                new ResizeObserver(WF).observe(jF)
              } else window.addEventListener("resize", WF)
            }(this, FF), this.xq()
          }))
      }
    }

    function oF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      this.nowObject = performance || Date, this.pollTime = FF, this.renderAccum = 0, this.lastTickStarted = 0, this.lastFrameStarted = 0, this.lastRenderStarted = 0, this.avgTickTime = 2, this.frameCB = null, this.intervalCB = null, this.intervalID = -1
    }
    var vF = 3,
      WF = 20;

    function tF(FF) {
      for (var jF = FF._data, pF = 1e3 / FF.NZ, HF = jF.nowObject.now() + WF, oF = 0; jF.nowObject.now() >= jF.lastTickStarted + pF && jF.nowObject.now() < HF && ++oF <= vF;) FF.mJ(pF), jF.lastTickStarted += pF;
      var tF = 5 * (pF + 5),
        KF = jF.nowObject.now();
      if (KF - jF.lastTickStarted > tF)
        for (; KF >= jF.lastTickStarted + pF;) jF.lastTickStarted += pF
    }
  },
  41391: (FF, jF, pF) => {
    function HF(FF, jF, pF, HF, oF) {
      var vF = {};
      return Object.keys(HF).forEach((function(FF) {
        vF[FF] = HF[FF]
      })), vF.enumerable = !!vF.enumerable, vF.configurable = !!vF.configurable, ("value" in vF || vF.initializer) && (vF.writable = !0), vF = pF.slice().reverse().reduce((function(pF, HF) {
        return HF(FF, jF, pF) || pF
      }), vF), oF && void 0 !== vF.initializer && (vF.value = vF.initializer ? vF.initializer.call(oF) : void 0, vF.initializer = void 0), void 0 === vF.initializer && (Object.defineProperty(FF, jF, vF), vF = null), vF
    }
    pF.d(jF, {
      b: () => HF
    })
  },
  41385: (FF, jF, pF) => {
    function HF(FF, jF, pF, HF) {
      pF && Object.defineProperty(FF, jF, {
        enumerable: pF.enumerable,
        configurable: pF.configurable,
        writable: pF.writable,
        value: pF.initializer ? pF.initializer.call(HF) : void 0
      })
    }
    pF.d(jF, {
      b: () => HF
    })
  },
  41087: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF
    });
    var HF = pF(41093);
    const oF = (FF, jF, pF) => FF ? FF.getClassName && "Mesh" === FF.getClassName() ? null : !FF.getClassName || "SubMesh" !== FF.getClassName() && "PhysicsBody" !== FF.getClassName() ? FF.clone ? FF.clone() : Array.isArray(FF) ? FF.slice() : pF && "object" === typeof FF ? {
      ...FF
    } : null : FF.clone(jF) : null;
    class vF {
      static DeepCopy(FF, jF, pF, vF) {
        let WF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const tF = function(FF) {
          const jF = [];
          do {
            const pF = Object.getOwnPropertyNames(FF);
            for (const FF of pF) - 1 === jF.indexOf(FF) && jF.push(FF)
          } while (FF = Object.getPrototypeOf(FF));
          return jF
        }(FF);
        for (const zF of tF) {
          if ("_" === zF[0] && (!vF || -1 === vF.indexOf(zF))) continue;
          if (zF.endsWith("Observable")) continue;
          if (pF && -1 !== pF.indexOf(zF)) continue;
          const tF = FF[zF],
            CF = typeof tF;
          if ("function" !== CF) try {
            if ("object" === CF)
              if (tF instanceof Uint8Array) jF[zF] = Uint8Array.from(tF);
              else if (tF instanceof Array) {
              if (jF[zF] = [], tF.length > 0)
                if ("object" == typeof tF[0])
                  for (let FF = 0; FF < tF.length; FF++) {
                    const pF = oF(tF[FF], jF, WF); - 1 === jF[zF].indexOf(pF) && jF[zF].push(pF)
                  } else jF[zF] = tF.slice(0)
            } else jF[zF] = oF(tF, jF, WF);
            else jF[zF] = tF
          } catch (KF) {
            HF.e.Warn(KF.message)
          }
        }
      }
    }
  },
  41126: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => oF,
      f: () => vF,
      j: () => WF,
      n: () => tF
    });
    var HF = pF(39509);
    class oF {
      constructor(FF, jF, pF) {
        this.gradient = FF, this.color1 = jF, this.color2 = pF
      }
      getColorToRef(FF) {
        this.color2 ? HF.h.LerpToRef(this.color1, this.color2, Math.random(), FF) : FF.wT(this.color1)
      }
    }
    class vF {
      constructor(FF, jF) {
        this.gradient = FF, this.color = jF
      }
    }
    class WF {
      constructor(FF, jF, pF) {
        this.gradient = FF, this.factor1 = jF, this.factor2 = pF
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class tF {
      static GetCurrentGradient(FF, jF, pF) {
        if (jF[0].gradient > FF) return void pF(jF[0], jF[0], 1);
        for (let oF = 0; oF < jF.length - 1; oF++) {
          const HF = jF[oF],
            vF = jF[oF + 1];
          if (FF >= HF.gradient && FF <= vF.gradient) {
            return void pF(HF, vF, (FF - HF.gradient) / (vF.gradient - HF.gradient))
          }
        }
        const HF = jF.length - 1;
        pF(jF[HF], jF[HF], 1)
      }
    }
  },
  41093: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => HF
    });
    class HF {
      static _CheckLimit(FF, jF) {
        let pF = HF._LogLimitOutputs[FF];
        return pF ? pF.current++ : (pF = {
          limit: jF,
          current: 1
        }, HF._LogLimitOutputs[FF] = pF), pF.current <= pF.limit
      }
      static _GenerateLimitMessage(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const pF = HF._LogLimitOutputs[FF];
        if (!pF || !HF.MessageLimitReached) return;
        const oF = this._Levels[jF];
        pF.current === pF.limit && HF[oF.name](HF.MessageLimitReached.replace(/%LIMIT%/g, "" + pF.limit).replace(/%TYPE%/g, oF.name ?? ""))
      }
      static _AddLogEntry(FF) {
        HF._LogCache = FF + HF._LogCache, HF.OnNewCacheEntry && HF.OnNewCacheEntry(FF)
      }
      static _FormatMessage(FF) {
        const jF = FF => FF < 10 ? "0" + FF : "" + FF,
          pF = new Date;
        return "[" + jF(pF.getHours()) + ":" + jF(pF.getMinutes()) + ":" + jF(pF.getSeconds()) + "]: " + FF
      }
      static _LogDisabled(FF, jF) {}
      static _LogEnabled() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jF = arguments.length > 1 ? arguments[1] : void 0,
          pF = arguments.length > 2 ? arguments[2] : void 0;
        const oF = Array.isArray(jF) ? jF[0] : jF;
        if (void 0 !== pF && !HF._CheckLimit(oF, pF)) return;
        const vF = HF._FormatMessage(oF),
          WF = this._Levels[FF],
          tF = Array.isArray(jF) ? jF.slice(1) : [];
        WF.logFunc && WF.logFunc("BJS - " + vF, ...tF);
        const KF = `<div style='color:${WF.color}'>${vF}</div><br>`;
        HF._AddLogEntry(KF), HF._GenerateLimitMessage(oF, FF)
      }
      static get LogCache() {
        return HF._LogCache
      }
      static ClearLogCache() {
        HF._LogCache = "", HF._LogLimitOutputs = {}, HF.errorsCount = 0
      }
      static set LogLevels(FF) {
        HF.Log = HF._LogDisabled, HF.Warn = HF._LogDisabled, HF.Error = HF._LogDisabled;
        const jF = [HF.MessageLogLevel, HF.WarningLogLevel, HF.ErrorLogLevel];
        for (const pF of jF)
          if ((FF & pF) === pF) {
            const FF = this._Levels[pF];
            HF[FF.name] = HF._LogEnabled.bind(HF, pF)
          }
      }
    }
    HF.NoneLogLevel = 0, HF.MessageLogLevel = 1, HF.WarningLogLevel = 2, HF.ErrorLogLevel = 4, HF.AllLogLevel = 7, HF.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", HF._LogCache = "", HF._LogLimitOutputs = {}, HF._Levels = [{}, {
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
    }], HF.errorsCount = 0, HF.Log = HF._LogEnabled.bind(HF, HF.MessageLogLevel), HF.Warn = HF._LogEnabled.bind(HF, HF.WarningLogLevel), HF.Error = HF._LogEnabled.bind(HF, HF.ErrorLogLevel)
  },
  41129: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => WF
    });
    var HF = pF(39410),
      oF = pF(39433),
      vF = pF(41087);
    class WF {
      constructor() {
        this.direction1 = new HF.q(0, 1, 0), this.direction2 = new HF.q(0, 1, 0), this.minEmitBox = new HF.q(-.5, -.5, -.5), this.maxEmitBox = new HF.q(.5, .5, .5)
      }
      startDirectionFunction(FF, jF, pF, vF) {
        const WF = (0, oF.RandomRange)(this.direction1.x, this.direction2.x),
          tF = (0, oF.RandomRange)(this.direction1.y, this.direction2.y),
          KF = (0, oF.RandomRange)(this.direction1.z, this.direction2.z);
        if (vF) return jF.x = WF, jF.y = tF, void(jF.z = KF);
        HF.q.TransformNormalFromFloatsToRef(WF, tF, KF, FF, jF)
      }
      startPositionFunction(FF, jF, pF, vF) {
        const WF = (0, oF.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          tF = (0, oF.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          KF = (0, oF.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (vF) return jF.x = WF, jF.y = tF, void(jF.z = KF);
        HF.q.TransformCoordinatesFromFloatsToRef(WF, tF, KF, FF, jF)
      }
      clone() {
        const FF = new WF;
        return vF.b.DeepCopy(this, FF), FF
      }
      applyToShader(FF) {
        FF.setVector3("direction1", this.direction1), FF.setVector3("direction2", this.direction2), FF.setVector3("minEmitBox", this.minEmitBox), FF.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(FF) {
        FF.addUniform("direction1", 3), FF.addUniform("direction2", 3), FF.addUniform("minEmitBox", 3), FF.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const FF = {};
        return FF.type = this.getClassName(), FF.direction1 = this.direction1.RvF(), FF.direction2 = this.direction2.RvF(), FF.minEmitBox = this.minEmitBox.RvF(), FF.maxEmitBox = this.maxEmitBox.RvF(), FF
      }
      parse(FF) {
        HF.q.FromArrayToRef(FF.direction1, 0, this.direction1), HF.q.FromArrayToRef(FF.direction2, 0, this.direction2), HF.q.FromArrayToRef(FF.minEmitBox, 0, this.minEmitBox), HF.q.FromArrayToRef(FF.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  41080: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => tF,
      d: () => WF
    });
    var HF = pF(39410),
      oF = pF(39433),
      vF = pF(41087);
    class WF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = FF, this.height = jF, this.radiusRange = pF, this.directionRandomizer = oF, this._tempVector = HF.q.Zero()
      }
      startDirectionFunction(FF, jF, pF, vF, WF) {
        pF.position.subtractToRef(FF.getTranslation(), this._tempVector), this._tempVector.normalize(), HF.q.TransformNormalToRef(this._tempVector, WF, this._tempVector);
        const tF = (0, oF.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let KF = Math.atan2(this._tempVector.x, this._tempVector.z);
        KF += (0, oF.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = tF, this._tempVector.x = Math.sin(KF), this._tempVector.z = Math.cos(KF), this._tempVector.normalize(), vF ? jF.wT(this._tempVector) : HF.q.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, FF, jF)
      }
      startPositionFunction(FF, jF, pF, vF) {
        const WF = (0, oF.RandomRange)(-this.height / 2, this.height / 2),
          tF = (0, oF.RandomRange)(0, 2 * Math.PI),
          KF = (0, oF.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          zF = Math.sqrt(KF) * this.radius,
          CF = zF * Math.cos(tF),
          qF = zF * Math.sin(tF);
        vF ? jF.FpF(CF, WF, qF) : HF.q.TransformCoordinatesFromFloatsToRef(CF, WF, qF, FF, jF)
      }
      clone() {
        const FF = new WF(this.radius, this.directionRandomizer);
        return vF.b.DeepCopy(this, FF), FF
      }
      applyToShader(FF) {
        FF.setFloat("radius", this.radius), FF.setFloat("height", this.height), FF.setFloat("radiusRange", this.radiusRange), FF.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(FF) {
        FF.addUniform("radius", 1), FF.addUniform("height", 1), FF.addUniform("radiusRange", 1), FF.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const FF = {};
        return FF.type = this.getClassName(), FF.radius = this.radius, FF.height = this.height, FF.radiusRange = this.radiusRange, FF.directionRandomizer = this.directionRandomizer, FF
      }
      parse(FF) {
        this.radius = FF.radius, this.height = FF.height, this.radiusRange = FF.radiusRange, this.directionRandomizer = FF.directionRandomizer
      }
    }
    class tF extends WF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new HF.q(0, 1, 0),
          vF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new HF.q(0, 1, 0);
        super(FF, jF, pF), this.direction1 = oF, this.direction2 = vF
      }
      startDirectionFunction(FF, jF, pF, vF) {
        const WF = (0, oF.RandomRange)(this.direction1.x, this.direction2.x),
          tF = (0, oF.RandomRange)(this.direction1.y, this.direction2.y),
          KF = (0, oF.RandomRange)(this.direction1.z, this.direction2.z);
        vF ? jF.FpF(WF, tF, KF) : HF.q.TransformNormalFromFloatsToRef(WF, tF, KF, FF, jF)
      }
      clone() {
        const FF = new tF(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return vF.b.DeepCopy(this, FF), FF
      }
      applyToShader(FF) {
        FF.setFloat("radius", this.radius), FF.setFloat("height", this.height), FF.setFloat("radiusRange", this.radiusRange), FF.setVector3("direction1", this.direction1), FF.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(FF) {
        FF.addUniform("radius", 1), FF.addUniform("height", 1), FF.addUniform("radiusRange", 1), FF.addUniform("direction1", 3), FF.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const FF = super.serialize();
        return FF.direction1 = this.direction1.RvF(), FF.direction2 = this.direction2.RvF(), FF
      }
      parse(FF) {
        super.parse(FF), HF.q.FromArrayToRef(FF.direction1, 0, this.direction1), HF.q.FromArrayToRef(FF.direction2, 0, this.direction2)
      }
    }
  },
  41207: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => qF
    });
    const HF = .5 * (Math.sqrt(3) - 1),
      oF = (3 - Math.sqrt(3)) / 6,
      vF = 1 / 3,
      WF = 1 / 6,
      tF = (Math.sqrt(5) - 1) / 4,
      KF = (5 - Math.sqrt(5)) / 20,
      zF = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
      CF = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
    const qF = class {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        const jF = "function" == typeof FF ? FF : function(FF) {
          let jF = 0,
            pF = 0,
            HF = 0,
            oF = 1;
          const vF = function() {
            let FF = 4022871197;
            return function(jF) {
              jF = jF.toString();
              for (let pF = 0; pF < jF.length; pF++) {
                FF += jF.charCodeAt(pF);
                let HF = .02519603282416938 * FF;
                FF = HF >>> 0, HF -= FF, HF *= FF, FF = HF >>> 0, HF -= FF, FF += 4294967296 * HF
              }
              return 2.3283064365386963e-10 * (FF >>> 0)
            }
          }();
          jF = vF(" "), pF = vF(" "), HF = vF(" "), jF -= vF(FF), jF < 0 && (jF += 1);
          pF -= vF(FF), pF < 0 && (pF += 1);
          HF -= vF(FF), HF < 0 && (HF += 1);
          return function() {
            const FF = 2091639 * jF + 2.3283064365386963e-10 * oF;
            return jF = pF, pF = HF, HF = FF - (oF = 0 | FF)
          }
        }(FF);
        this.p = function(FF) {
          const jF = new Uint8Array(256);
          for (let pF = 0; pF < 256; pF++) jF[pF] = pF;
          for (let pF = 0; pF < 255; pF++) {
            const HF = pF + ~~(FF() * (256 - pF)),
              oF = jF[pF];
            jF[pF] = jF[HF], jF[HF] = oF
          }
          return jF
        }(jF), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
        for (let pF = 0; pF < 512; pF++) this.perm[pF] = this.p[255 & pF], this.permMod12[pF] = this.perm[pF] % 12
      }
      noise2D(FF, jF) {
        const pF = this.permMod12,
          vF = this.perm;
        let WF = 0,
          tF = 0,
          KF = 0;
        const CF = (FF + jF) * HF,
          qF = Math.floor(FF + CF),
          gF = Math.floor(jF + CF),
          iF = (qF + gF) * oF,
          lF = FF - (qF - iF),
          sF = jF - (gF - iF);
        let ZF, yF;
        lF > sF ? (ZF = 1, yF = 0) : (ZF = 0, yF = 1);
        const JF = lF - ZF + oF,
          RF = sF - yF + oF,
          DF = lF - 1 + 2 * oF,
          hF = sF - 1 + 2 * oF,
          bF = 255 & qF,
          OF = 255 & gF;
        let YF = .5 - lF * lF - sF * sF;
        if (YF >= 0) {
          const FF = 3 * pF[bF + vF[OF]];
          YF *= YF, WF = YF * YF * (zF[FF] * lF + zF[FF + 1] * sF)
        }
        let XF = .5 - JF * JF - RF * RF;
        if (XF >= 0) {
          const FF = 3 * pF[bF + ZF + vF[OF + yF]];
          XF *= XF, tF = XF * XF * (zF[FF] * JF + zF[FF + 1] * RF)
        }
        let QF = .5 - DF * DF - hF * hF;
        if (QF >= 0) {
          const FF = 3 * pF[bF + 1 + vF[OF + 1]];
          QF *= QF, KF = QF * QF * (zF[FF] * DF + zF[FF + 1] * hF)
        }
        return 70 * (WF + tF + KF)
      }
      noise3D(FF, jF, pF) {
        const HF = this.permMod12,
          oF = this.perm;
        let tF, KF, CF, qF;
        const gF = (FF + jF + pF) * vF,
          iF = Math.floor(FF + gF),
          lF = Math.floor(jF + gF),
          sF = Math.floor(pF + gF),
          ZF = (iF + lF + sF) * WF,
          yF = FF - (iF - ZF),
          JF = jF - (lF - ZF),
          RF = pF - (sF - ZF);
        let DF, hF, bF, OF, YF, XF;
        yF >= JF ? JF >= RF ? (DF = 1, hF = 0, bF = 0, OF = 1, YF = 1, XF = 0) : yF >= RF ? (DF = 1, hF = 0, bF = 0, OF = 1, YF = 0, XF = 1) : (DF = 0, hF = 0, bF = 1, OF = 1, YF = 0, XF = 1) : JF < RF ? (DF = 0, hF = 0, bF = 1, OF = 0, YF = 1, XF = 1) : yF < RF ? (DF = 0, hF = 1, bF = 0, OF = 0, YF = 1, XF = 1) : (DF = 0, hF = 1, bF = 0, OF = 1, YF = 1, XF = 0);
        const QF = yF - DF + WF,
          mF = JF - hF + WF,
          IF = RF - bF + WF,
          MF = yF - OF + 2 * WF,
          TF = JF - YF + 2 * WF,
          LF = RF - XF + 2 * WF,
          xF = yF - 1 + .5,
          fF = JF - 1 + .5,
          aF = RF - 1 + .5,
          VF = 255 & iF,
          EF = 255 & lF,
          dF = 255 & sF;
        let nF = .6 - yF * yF - JF * JF - RF * RF;
        if (nF < 0) tF = 0;
        else {
          const FF = 3 * HF[VF + oF[EF + oF[dF]]];
          nF *= nF, tF = nF * nF * (zF[FF] * yF + zF[FF + 1] * JF + zF[FF + 2] * RF)
        }
        let BF = .6 - QF * QF - mF * mF - IF * IF;
        if (BF < 0) KF = 0;
        else {
          const FF = 3 * HF[VF + DF + oF[EF + hF + oF[dF + bF]]];
          BF *= BF, KF = BF * BF * (zF[FF] * QF + zF[FF + 1] * mF + zF[FF + 2] * IF)
        }
        let AF = .6 - MF * MF - TF * TF - LF * LF;
        if (AF < 0) CF = 0;
        else {
          const FF = 3 * HF[VF + OF + oF[EF + YF + oF[dF + XF]]];
          AF *= AF, CF = AF * AF * (zF[FF] * MF + zF[FF + 1] * TF + zF[FF + 2] * LF)
        }
        let UF = .6 - xF * xF - fF * fF - aF * aF;
        if (UF < 0) qF = 0;
        else {
          const FF = 3 * HF[VF + 1 + oF[EF + 1 + oF[dF + 1]]];
          UF *= UF, qF = UF * UF * (zF[FF] * xF + zF[FF + 1] * fF + zF[FF + 2] * aF)
        }
        return 32 * (tF + KF + CF + qF)
      }
      noise4D(FF, jF, pF, HF) {
        const oF = this.perm;
        let vF, WF, zF, qF, gF;
        const iF = (FF + jF + pF + HF) * tF,
          lF = Math.floor(FF + iF),
          sF = Math.floor(jF + iF),
          ZF = Math.floor(pF + iF),
          yF = Math.floor(HF + iF),
          JF = (lF + sF + ZF + yF) * KF,
          RF = FF - (lF - JF),
          DF = jF - (sF - JF),
          hF = pF - (ZF - JF),
          bF = HF - (yF - JF);
        let OF = 0,
          YF = 0,
          XF = 0,
          QF = 0;
        RF > DF ? OF++ : YF++, RF > hF ? OF++ : XF++, RF > bF ? OF++ : QF++, DF > hF ? YF++ : XF++, DF > bF ? YF++ : QF++, hF > bF ? XF++ : QF++;
        const mF = OF >= 3 ? 1 : 0,
          IF = YF >= 3 ? 1 : 0,
          MF = XF >= 3 ? 1 : 0,
          TF = QF >= 3 ? 1 : 0,
          LF = OF >= 2 ? 1 : 0,
          xF = YF >= 2 ? 1 : 0,
          fF = XF >= 2 ? 1 : 0,
          aF = QF >= 2 ? 1 : 0,
          VF = OF >= 1 ? 1 : 0,
          EF = YF >= 1 ? 1 : 0,
          dF = XF >= 1 ? 1 : 0,
          nF = QF >= 1 ? 1 : 0,
          BF = RF - mF + KF,
          AF = DF - IF + KF,
          UF = hF - MF + KF,
          eF = bF - TF + KF,
          GF = RF - LF + 2 * KF,
          SF = DF - xF + 2 * KF,
          wF = hF - fF + 2 * KF,
          cF = bF - aF + 2 * KF,
          uF = RF - VF + 3 * KF,
          rF = DF - EF + 3 * KF,
          kF = hF - dF + 3 * KF,
          PF = bF - nF + 3 * KF,
          NF = RF - 1 + 4 * KF,
          Fj = DF - 1 + 4 * KF,
          jj = hF - 1 + 4 * KF,
          pj = bF - 1 + 4 * KF,
          Hj = 255 & lF,
          oj = 255 & sF,
          vj = 255 & ZF,
          Wj = 255 & yF;
        let tj = .6 - RF * RF - DF * DF - hF * hF - bF * bF;
        if (tj < 0) vF = 0;
        else {
          const FF = oF[Hj + oF[oj + oF[vj + oF[Wj]]]] % 32 * 4;
          tj *= tj, vF = tj * tj * (CF[FF] * RF + CF[FF + 1] * DF + CF[FF + 2] * hF + CF[FF + 3] * bF)
        }
        let Kj = .6 - BF * BF - AF * AF - UF * UF - eF * eF;
        if (Kj < 0) WF = 0;
        else {
          const FF = oF[Hj + mF + oF[oj + IF + oF[vj + MF + oF[Wj + TF]]]] % 32 * 4;
          Kj *= Kj, WF = Kj * Kj * (CF[FF] * BF + CF[FF + 1] * AF + CF[FF + 2] * UF + CF[FF + 3] * eF)
        }
        let zj = .6 - GF * GF - SF * SF - wF * wF - cF * cF;
        if (zj < 0) zF = 0;
        else {
          const FF = oF[Hj + LF + oF[oj + xF + oF[vj + fF + oF[Wj + aF]]]] % 32 * 4;
          zj *= zj, zF = zj * zj * (CF[FF] * GF + CF[FF + 1] * SF + CF[FF + 2] * wF + CF[FF + 3] * cF)
        }
        let Cj = .6 - uF * uF - rF * rF - kF * kF - PF * PF;
        if (Cj < 0) qF = 0;
        else {
          const FF = oF[Hj + VF + oF[oj + EF + oF[vj + dF + oF[Wj + nF]]]] % 32 * 4;
          Cj *= Cj, qF = Cj * Cj * (CF[FF] * uF + CF[FF + 1] * rF + CF[FF + 2] * kF + CF[FF + 3] * PF)
        }
        let qj = .6 - NF * NF - Fj * Fj - jj * jj - pj * pj;
        if (qj < 0) gF = 0;
        else {
          const FF = oF[Hj + 1 + oF[oj + 1 + oF[vj + 1 + oF[Wj + 1]]]] % 32 * 4;
          qj *= qj, gF = qj * qj * (CF[FF] * NF + CF[FF + 1] * Fj + CF[FF + 2] * jj + CF[FF + 3] * pj)
        }
        return 27 * (vF + WF + zF + qF + gF)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);