export const id = 178;
export const ids = [178];
export const modules = {
  9839: (FF, cF) => {
    var IF = "trophy",
      KF = [127942],
      sF = "f091",
      AF = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l64 0 0-73.1c-16-7.7-35.9-22-55.3-48.3-18.4-4.8-38.4-12.1-57.9-23.1-54.1-30.3-102.9-87.4-109.9-189.9-1.9-28.1 21-49.7 47.1-49.7l49.6 0c-.3-5.2-.5-10.4-.7-15.8-1-26.5 20.6-48.2 47.1-48.2zM101.5 112l-52.4 0c6.2 84.7 45.1 127.1 85.2 149.6-14.4-37.3-26.3-86-32.8-149.6zM380 256.8c40.5-23.8 77.1-66.1 83.3-144.8L411 112c-6.2 60.9-17.4 108.2-31 144.8z";
    cF.b = {
      prefix: "fas",
      iconName: IF,
      icon: [512, 512, KF, sF, AF]
    }, cF.c = cF.b
  },
  42798: (FF, cF, IF) => {
    FF.exports = sF;
    var KF = IF(462);

    function sF(FF, cF) {
      if (!(this instanceof sF)) return new sF(FF, cF);
      var IF = KF.create();
      KF.add(IF, FF, cF), this.base = KF.min(KF.create(), FF, IF), this.vec = KF.clone(cF), this.max = KF.max(KF.create(), FF, IF), this.mag = KF.length(this.vec)
    }
    var AF = sF.prototype;
    AF.width = function() {
      return this.vec[0]
    }, AF.height = function() {
      return this.vec[1]
    }, AF.depth = function() {
      return this.vec[2]
    }, AF.x0 = function() {
      return this.base[0]
    }, AF.y0 = function() {
      return this.base[1]
    }, AF.z0 = function() {
      return this.base[2]
    }, AF.x1 = function() {
      return this.max[0]
    }, AF.y1 = function() {
      return this.max[1]
    }, AF.z1 = function() {
      return this.max[2]
    }, AF.translate = function(FF) {
      return KF.add(this.max, this.max, FF), KF.add(this.base, this.base, FF), this
    }, AF.setPosition = function(FF) {
      return KF.add(this.max, FF, this.vec), KF.copy(this.base, FF), this
    }, AF.expand = function(FF) {
      var cF = KF.create(),
        IF = KF.create();
      return KF.max(cF, FF.max, this.max), KF.min(IF, FF.base, this.base), KF.subtract(cF, cF, IF), new sF(IF, cF)
    }, AF.intersects = function(FF) {
      return !(FF.base[0] > this.max[0]) && (!(FF.base[1] > this.max[1]) && (!(FF.base[2] > this.max[2]) && (!(FF.max[0] < this.base[0]) && (!(FF.max[1] < this.base[1]) && !(FF.max[2] < this.base[2])))))
    }, AF.touches = function(FF) {
      var cF = this.union(FF);
      return null !== cF && (0 == cF.width() || 0 == cF.height() || 0 == cF.depth())
    }, AF.union = function(FF) {
      if (!this.intersects(FF)) return null;
      var cF = Math.max(FF.base[0], this.base[0]),
        IF = Math.max(FF.base[1], this.base[1]),
        KF = Math.max(FF.base[2], this.base[2]);
      return new sF([cF, IF, KF], [Math.min(FF.max[0], this.max[0]) - cF, Math.min(FF.max[1], this.max[1]) - IF, Math.min(FF.max[2], this.max[2]) - KF])
    }
  },
  42789: FF => {
    FF.exports = function(FF, cF, IF, KF, sF, AF) {
      var uF = +cF[0],
        iF = +cF[1],
        bF = +cF[2],
        oF = +IF[0],
        rF = +IF[1],
        GF = +IF[2],
        kF = Math.sqrt(oF * oF + rF * rF + GF * GF);
      if (0 === kF) throw new Error("Can't raycast along a zero vector");
      return function(FF, cF, IF, KF, sF, AF, uF, iF, bF, oF) {
        for (var rF = 0, GF = Math.floor, kF = 0 | GF(cF), QF = 0 | GF(IF), YF = 0 | GF(KF), zF = sF > 0 ? 1 : -1, BF = AF > 0 ? 1 : -1, JF = uF > 0 ? 1 : -1, SF = Math.abs(1 / sF), VF = Math.abs(1 / AF), tF = Math.abs(1 / uF), RF = SF < 1 / 0 ? SF * (zF > 0 ? kF + 1 - cF : cF - kF) : 1 / 0, pF = VF < 1 / 0 ? VF * (BF > 0 ? QF + 1 - IF : IF - QF) : 1 / 0, fF = tF < 1 / 0 ? tF * (JF > 0 ? YF + 1 - KF : KF - YF) : 1 / 0, MF = -1; rF <= iF;) {
          var eF = FF(kF, QF, YF);
          if (eF) return bF && (bF[0] = cF + rF * sF, bF[1] = IF + rF * AF, bF[2] = KF + rF * uF), oF && (oF[0] = oF[1] = oF[2] = 0, 0 === MF && (oF[0] = -zF), 1 === MF && (oF[1] = -BF), 2 === MF && (oF[2] = -JF)), eF;
          RF < pF ? RF < fF ? (kF += zF, rF = RF, RF += SF, MF = 0) : (YF += JF, rF = fF, fF += tF, MF = 2) : pF < fF ? (QF += BF, rF = pF, pF += VF, MF = 1) : (YF += JF, rF = fF, fF += tF, MF = 2)
        }
        return bF && (bF[0] = cF + rF * sF, bF[1] = IF + rF * AF, bF[2] = KF + rF * uF), oF && (oF[0] = oF[1] = oF[2] = 0), 0
      }(FF, uF, iF, bF, oF /= kF, rF /= kF, GF /= kF, KF = "undefined" === typeof KF ? 64 : +KF, sF, AF)
    }
  },
  42127: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => iF,
      f: () => AF
    });
    var KF = IF(3177);
    let sF = null;

    function AF(FF) {
      return null !== sF && FF === sF
    }

    function uF() {
      this.IFF = !1, this.stopPropagation = !1, this.KFF = !1, this.disabled = !1
    }
    class iF {
      constructor(FF, cF) {
        this.version = "0.7.0";
        var IF = Object.assign({}, new uF, cF || {});
        this.element = FF || document, this.IFF = !!IF.IFF, this.stopPropagation = !!IF.stopPropagation, this.KFF = !!IF.KFF, this.disabled = !!IF.disabled, this.filterEvents = (FF, cF) => !0, this.ignoreEvent = FF => !1, this.down = new KF.EventEmitter, this.up = new KF.EventEmitter, this.state = {}, this.sFF = {
          dx: 0,
          dy: 0,
          AsF: 0,
          usF: 0,
          isF: 0
        }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
          lastX: 0,
          lastY: 0,
          currID: null
        }, "loading" !== document.readyState ? oF(this) : document.addEventListener("DOMContentLoaded", (FF => {
          oF(this)
        }), {
          once: !0
        })
      }
      bind(FF) {
        for (var cF = arguments.length, IF = new Array(cF > 1 ? cF - 1 : 0), KF = 1; KF < cF; KF++) IF[KF - 1] = arguments[KF];
        IF.forEach((cF => {
          var IF = this._keyBindmap[cF] || [];
          IF.includes(FF) || (IF.push(FF), this._keyBindmap[cF] = IF)
        })), this.state[FF] = !!this.state[FF], this.pressCount[FF] = this.pressCount[FF] || 0, this.releaseCount[FF] = this.releaseCount[FF] || 0
      }
      unbind(FF) {
        for (var cF in this._keyBindmap) {
          var IF = this._keyBindmap[cF],
            KF = IF.indexOf(FF);
          KF > -1 && IF.splice(KF, 1)
        }
      }
      getBindings() {
        var FF = {};
        for (var cF in this._keyBindmap) {
          this._keyBindmap[cF].forEach((IF => {
            FF[IF] = FF[IF] || [], FF[IF].push(cF)
          }))
        }
        return FF
      }
      mG() {
        bF(this.sFF), bF(this.pressCount), bF(this.releaseCount)
      }
    }

    function bF(FF) {
      for (var cF in FF) FF[cF] = 0
    }

    function oF(FF) {
      window.addEventListener("keydown", BF.bind(null, FF, !0), !1), window.addEventListener("keyup", BF.bind(null, FF, !1), !1);
      var cF = {
        passive: !0
      };
      FF.element.addEventListener("touchstart", QF.bind(void 0, FF), {
        passive: !1
      }), FF.element.addEventListener("touchend", zF.bind(void 0, FF), cF), FF.element.addEventListener("mousedown", JF.bind(null, FF, !0), cF), window.document.addEventListener("mouseup", JF.bind(null, FF, !1), cF), FF.element.addEventListener("touchmove", SF.bind(null, FF), cF), FF.element.addEventListener("mousemove", SF.bind(null, FF), cF), window.PointerEvent, FF.element.addEventListener("wheel", VF.bind(null, FF), cF), FF.element.addEventListener("contextmenu", tF.bind(null, FF), !1), window.addEventListener("blur", fF.bind(null, FF), !1)
    }
    var rF = 0,
      GF = 0,
      kF = null;

    function QF(FF, cF) {
      cF.preventDefault(), YF(cF)
    }

    function YF(FF) {
      let cF = !1;
      for (let IF = 0; IF < FF.touches.length; ++IF)
        if (FF.touches[IF].identifier === kF) {
          cF = !0;
          break
        } if (!cF) {
        const cF = FF.changedTouches[0];
        rF = cF.clientX, GF = cF.clientY, kF = cF.identifier
      }
    }

    function zF(FF, cF) {
      for (var IF = cF.changedTouches, KF = 0; KF < IF.length; ++KF) IF[KF].identifier === kF && (kF = null)
    }

    function BF(FF, cF, IF) {
      if (!FF.ignoreEvent(IF)) try {
        MF(FF, IF), cF && IF.isTrusted && !IF.repeat && FF._keyStates[IF.code] && eF(FF, IF.code)
      } finally {
        DF(IF.code, cF, FF, IF)
      }
    }

    function JF(FF, cF, IF) {
      if (!FF.ignoreEvent(IF)) try {
        MF(FF, IF)
      } finally {
        ! function(FF, cF, IF) {
          if ("pointerId" in IF)
            if (cF) {
              if (null !== FF._touches.currID) return;
              FF._touches.currID = IF.pointerId
            } else {
              if (FF._touches.currID !== IF.pointerId) return;
              FF._touches.currID = null
            } var KF = "button" in IF ? IF.button + 1 : 1;
          DF("Mouse" + KF, cF, FF, IF)
        }(FF, cF, IF)
      }
    }

    function SF(FF, cF) {
      var IF = cF.movementX || cF.mozMovementX || 0,
        KF = cF.movementY || cF.mozMovementY || 0;
      if (cF.touches && 0 === (IF | KF)) {
        var sF = function(FF) {
          YF(FF);
          for (let cF = 0; cF < FF.changedTouches.length; ++cF)
            if (FF.changedTouches[cF].identifier == kF) {
              const IF = FF.changedTouches[cF],
                KF = [IF.clientX - rF, IF.clientY - GF];
              return rF = IF.clientX, GF = IF.clientY, KF
            } return console.error(`Did not find touch id ${kF}`), [0, 0]
        }(cF);
        IF = sF[0], KF = sF[1]
      }
      FF.sFF.dx += IF, FF.sFF.dy += KF
    }

    function VF(FF, cF) {
      MF(FF, cF);
      var IF = 1;
      switch (cF.deltaMode) {
        case 0:
          IF = 1;
          break;
        case 1:
          IF = 12;
          break;
        case 2:
          IF = FF.element.clientHeight || window.innerHeight
      }
      FF.sFF.AsF += (cF.deltaX || 0) * IF, FF.sFF.usF += (cF.deltaY || 0) * IF, FF.sFF.isF += (cF.deltaZ || 0) * IF
    }

    function tF(FF, cF) {
      if (!FF.KFF) return cF.preventDefault(), !1
    }
    var RF = {
      AltLeft: "altKey",
      AltRight: "altKey",
      ControlLeft: "ctrlKey",
      ControlRight: "ctrlKey",
      ShiftLeft: "shiftKey",
      ShiftRight: "shiftKey",
      MetaLeft: "metaKey",
      MetaRight: "metaKey"
    };

    function pF(FF, cF) {
      return !!FF[RF[cF]] || ("AltRight" === cF || "ControlLeft" === cF) && "function" === typeof FF.getModifierState && !0 === FF.getModifierState("AltGraph")
    }

    function fF(FF, cF) {
      for (var IF in FF._modifiersHeldThroughBlur = {}, RF) FF._keyStates[IF] && (FF._modifiersHeldThroughBlur[IF] = !0);
      cF && cF.isTrusted && function() {
        try {
          return window.self !== window.top
        } catch (FF) {
          return !0
        }
      }() && (clearTimeout(FF._blurRelease), FF._blurRelease = setTimeout((function() {
        if (!document.hasFocus())
          for (var cF in FF._modifiersHeldThroughBlur = {}, FF._keyStates) FF._keyStates[cF] && !/^Mouse\d/.test(cF) && eF(FF, cF)
      }), 0))
    }

    function MF(FF, cF) {
      var IF = FF._modifiersHeldThroughBlur;
      if (IF && cF.isTrusted && document.hasFocus())
        for (var KF in IF) delete IF[KF], FF._keyStates[KF] && KF !== cF.code && (pF(cF, KF) || eF(FF, KF))
    }

    function eF(FF, cF) {
      const IF = {
          code: cF,
          preventDefault: () => {},
          stopPropagation: () => {}
        },
        KF = sF;
      sF = IF;
      try {
        DF(cF, !1, FF, IF)
      } finally {
        sF = KF
      }
    }

    function DF(FF, cF, IF, KF) {
      var sF = IF._keyBindmap[FF];
      sF && (LF(IF._keyStates[FF], cF) && (IF._keyStates[FF] = cF, sF.forEach((FF => {
        (!IF.filterEvents || IF.filterEvents(KF, FF)) && function(FF, cF, IF, KF) {
          var sF = cF ? IF.pressCount : IF.releaseCount;
          sF[FF] = (sF[FF] || 0) + 1;
          var AF = IF._bindPressCount[FF] || 0;
          (AF += cF ? 1 : -1) < 0 && (AF = 0);
          IF._bindPressCount[FF] = AF;
          var uF = IF.state[FF];
          if (LF(uF, AF)) {
            IF.state[FF] = AF > 0;
            var iF = cF ? IF.down : IF.up;
            IF.disabled || iF.emit(FF, KF)
          }
        }(FF, cF, IF, KF)
      }))), "button" in KF || (IF.IFF && !KF.defaultPrevented && KF.preventDefault(), IF.stopPropagation && KF.stopPropagation()))
    }

    function LF(FF, cF) {
      return FF ? !cF : cF
    }
  },
  42781: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => KF
    });
    class KF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
        this.R7 = !1, this.N7 = !1, this.KJ = 30, this.Qv = 0, this.Y1 = 100, this.VJ = !1, this.fullscreen = !1, this.YV = function(FF) {}, this.E1 = function(FF, cF, IF) {}, this.jG = function() {}, this.GV = function() {}, this.I6 = function() {}, this.onFullscreenChanged = function() {}, this.onPointerLockError = function(FF) {}, this._data = new sF(cF),
          function(FF) {
            if ("loading" === document.readyState) {
              var cF = () => {
                document.removeEventListener("readystatechange", cF), FF()
              };
              document.addEventListener("readystatechange", cF)
            } else setTimeout(FF, 0)
          }((() => {
            ! function(FF) {
              var cF = FF._data,
                IF = cF.nowObject.now();
              cF.lastTickStarted = IF, cF.lastFrameStarted = IF, cF.lastRenderStarted = IF, cF.frameCB = () => function(FF) {
                var cF = FF._data;
                requestAnimationFrame(cF.frameCB), iF(FF);
                var IF = cF.nowObject.now(),
                  KF = IF - cF.lastFrameStarted;
                if (cF.lastFrameStarted = IF, FF.Qv > 0) {
                  cF.renderAccum += KF;
                  var sF = 1e3 / FF.Qv;
                  if (cF.renderAccum < sF) return;
                  cF.renderAccum -= sF, cF.renderAccum > sF && (cF.renderAccum = sF)
                }
                var AF = IF - cF.lastRenderStarted;
                cF.lastRenderStarted = IF;
                var uF = 1e3 / FF.KJ,
                  bF = (IF - cF.lastTickStarted) / uF;
                bF < 0 && (bF = 0);
                FF.E1(AF, bF, uF), setTimeout(iF, 0, FF, !0)
              }(FF), cF.intervalCB = () => iF(FF), requestAnimationFrame(cF.frameCB), cF.pollTime > 0 && (cF.intervalID = setInterval(cF.intervalCB, Math.max(cF.pollTime, 1e3 / FF.KJ / 2)))
            }(this),
            function(FF, cF) {
              if (!cF) return;
              var IF = !1,
                KF = !1,
                sF = FF => {
                  if (!!FF !== (IF = cF === document.pointerLockElement))
                    if (FF) {
                      var KF = cF.requestPointerLock();
                      KF && KF.catch && KF.catch((FF => {}))
                    } else document.exitPointerLock()
                },
                AF = FF => {
                  !!FF !== (KF = cF === document.fullscreenElement) && (FF ? cF.requestFullscreen ? cF.requestFullscreen() : cF.webkitRequestFullscreen && cF.webkitRequestFullscreen() : document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen && document.webkitExitFullscreen())
                };
              document.addEventListener("pointerlockchange", (KF => {
                IF = cF === document.pointerLockElement, FF.I6(IF)
              })), document.addEventListener("fullscreenchange", (IF => {
                KF = cF === document.fullscreenElement, FF.onFullscreenChanged(KF)
              })), document.addEventListener("pointerlockerror", (KF => {
                IF = cF === document.pointerLockElement, FF.onPointerLockError(KF)
              })), Object.defineProperty(FF, "VJ", {
                get: () => IF,
                set: sF
              }), Object.defineProperty(FF, "fullscreen", {
                get: () => KF,
                set: AF
              }), cF.addEventListener("click", (cF => {
                FF.R7 && sF(!0), FF.N7 && AF(!0)
              }));
              var uF = () => FF.GV();
              if (window.ResizeObserver) {
                new ResizeObserver(uF).observe(cF)
              } else window.addEventListener("resize", uF)
            }(this, FF), this.jG()
          }))
      }
    }

    function sF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      this.nowObject = performance || Date, this.pollTime = FF, this.renderAccum = 0, this.lastTickStarted = 0, this.lastFrameStarted = 0, this.lastRenderStarted = 0, this.avgTickTime = 2, this.frameCB = null, this.intervalCB = null, this.intervalID = -1
    }
    var AF = 3,
      uF = 20;

    function iF(FF) {
      for (var cF = FF._data, IF = 1e3 / FF.KJ, KF = cF.nowObject.now() + uF, sF = 0; cF.nowObject.now() >= cF.lastTickStarted + IF && cF.nowObject.now() < KF && ++sF <= AF;) FF.YV(IF), cF.lastTickStarted += IF;
      var iF = 5 * (IF + 5),
        bF = cF.nowObject.now();
      if (bF - cF.lastTickStarted > iF)
        for (; bF >= cF.lastTickStarted + IF;) cF.lastTickStarted += IF
    }
  },
  42006: (FF, cF, IF) => {
    function KF(FF, cF, IF, KF, sF) {
      var AF = {};
      return Object.keys(KF).forEach((function(FF) {
        AF[FF] = KF[FF]
      })), AF.enumerable = !!AF.enumerable, AF.configurable = !!AF.configurable, ("value" in AF || AF.initializer) && (AF.writable = !0), AF = IF.slice().reverse().reduce((function(IF, KF) {
        return KF(FF, cF, IF) || IF
      }), AF), sF && void 0 !== AF.initializer && (AF.value = AF.initializer ? AF.initializer.call(sF) : void 0, AF.initializer = void 0), void 0 === AF.initializer && (Object.defineProperty(FF, cF, AF), AF = null), AF
    }
    IF.d(cF, {
      e: () => KF
    })
  },
  42004: (FF, cF, IF) => {
    function KF(FF, cF, IF, KF) {
      IF && Object.defineProperty(FF, cF, {
        enumerable: IF.enumerable,
        configurable: IF.configurable,
        writable: IF.writable,
        value: IF.initializer ? IF.initializer.call(KF) : void 0
      })
    }
    IF.d(cF, {
      b: () => KF
    })
  },
  41713: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF
    });
    var KF = IF(41720);
    const sF = (FF, cF, IF) => FF ? FF.getClassName && "Mesh" === FF.getClassName() ? null : !FF.getClassName || "SubMesh" !== FF.getClassName() && "PhysicsBody" !== FF.getClassName() ? FF.clone ? FF.clone() : Array.isArray(FF) ? FF.slice() : IF && "object" === typeof FF ? {
      ...FF
    } : null : FF.clone(cF) : null;
    class AF {
      static DeepCopy(FF, cF, IF, AF) {
        let uF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const iF = function(FF) {
          const cF = [];
          do {
            const IF = Object.getOwnPropertyNames(FF);
            for (const FF of IF) - 1 === cF.indexOf(FF) && cF.push(FF)
          } while (FF = Object.getPrototypeOf(FF));
          return cF
        }(FF);
        for (const oF of iF) {
          if ("_" === oF[0] && (!AF || -1 === AF.indexOf(oF))) continue;
          if (oF.endsWith("Observable")) continue;
          if (IF && -1 !== IF.indexOf(oF)) continue;
          const iF = FF[oF],
            rF = typeof iF;
          if ("function" !== rF) try {
            if ("object" === rF)
              if (iF instanceof Uint8Array) cF[oF] = Uint8Array.from(iF);
              else if (iF instanceof Array) {
              if (cF[oF] = [], iF.length > 0)
                if ("object" == typeof iF[0])
                  for (let FF = 0; FF < iF.length; FF++) {
                    const IF = sF(iF[FF], cF, uF); - 1 === cF[oF].indexOf(IF) && cF[oF].push(IF)
                  } else cF[oF] = iF.slice(0)
            } else cF[oF] = sF(iF, cF, uF);
            else cF[oF] = iF
          } catch (bF) {
            KF.e.Warn(bF.message)
          }
        }
      }
    }
  },
  41742: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF,
      g: () => AF,
      j: () => uF,
      m: () => iF
    });
    var KF = IF(40184);
    class sF {
      constructor(FF, cF, IF) {
        this.gradient = FF, this.color1 = cF, this.color2 = IF
      }
      getColorToRef(FF) {
        this.color2 ? KF.e.LerpToRef(this.color1, this.color2, Math.random(), FF) : FF.vy(this.color1)
      }
    }
    class AF {
      constructor(FF, cF) {
        this.gradient = FF, this.color = cF
      }
    }
    class uF {
      constructor(FF, cF, IF) {
        this.gradient = FF, this.factor1 = cF, this.factor2 = IF
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class iF {
      static GetCurrentGradient(FF, cF, IF) {
        if (cF[0].gradient > FF) return void IF(cF[0], cF[0], 1);
        for (let sF = 0; sF < cF.length - 1; sF++) {
          const KF = cF[sF],
            AF = cF[sF + 1];
          if (FF >= KF.gradient && FF <= AF.gradient) {
            return void IF(KF, AF, (FF - KF.gradient) / (AF.gradient - KF.gradient))
          }
        }
        const KF = cF.length - 1;
        IF(cF[KF], cF[KF], 1)
      }
    }
  },
  41720: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => KF
    });
    class KF {
      static _CheckLimit(FF, cF) {
        let IF = KF._LogLimitOutputs[FF];
        return IF ? IF.current++ : (IF = {
          limit: cF,
          current: 1
        }, KF._LogLimitOutputs[FF] = IF), IF.current <= IF.limit
      }
      static _GenerateLimitMessage(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const IF = KF._LogLimitOutputs[FF];
        if (!IF || !KF.MessageLimitReached) return;
        const sF = this._Levels[cF];
        IF.current === IF.limit && KF[sF.name](KF.MessageLimitReached.replace(/%LIMIT%/g, "" + IF.limit).replace(/%TYPE%/g, sF.name ?? ""))
      }
      static _AddLogEntry(FF) {
        KF._LogCache = FF + KF._LogCache, KF.OnNewCacheEntry && KF.OnNewCacheEntry(FF)
      }
      static _FormatMessage(FF) {
        const cF = FF => FF < 10 ? "0" + FF : "" + FF,
          IF = new Date;
        return "[" + cF(IF.getHours()) + ":" + cF(IF.getMinutes()) + ":" + cF(IF.getSeconds()) + "]: " + FF
      }
      static _LogDisabled(FF, cF) {}
      static _LogEnabled() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          cF = arguments.length > 1 ? arguments[1] : void 0,
          IF = arguments.length > 2 ? arguments[2] : void 0;
        const sF = Array.isArray(cF) ? cF[0] : cF;
        if (void 0 !== IF && !KF._CheckLimit(sF, IF)) return;
        const AF = KF._FormatMessage(sF),
          uF = this._Levels[FF],
          iF = Array.isArray(cF) ? cF.slice(1) : [];
        uF.logFunc && uF.logFunc("BJS - " + AF, ...iF);
        const bF = `<div style='color:${uF.color}'>${AF}</div><br>`;
        KF._AddLogEntry(bF), KF._GenerateLimitMessage(sF, FF)
      }
      static get LogCache() {
        return KF._LogCache
      }
      static ClearLogCache() {
        KF._LogCache = "", KF._LogLimitOutputs = {}, KF.errorsCount = 0
      }
      static set LogLevels(FF) {
        KF.Log = KF._LogDisabled, KF.Warn = KF._LogDisabled, KF.Error = KF._LogDisabled;
        const cF = [KF.MessageLogLevel, KF.WarningLogLevel, KF.ErrorLogLevel];
        for (const IF of cF)
          if ((FF & IF) === IF) {
            const FF = this._Levels[IF];
            KF[FF.name] = KF._LogEnabled.bind(KF, IF)
          }
      }
    }
    KF.NoneLogLevel = 0, KF.MessageLogLevel = 1, KF.WarningLogLevel = 2, KF.ErrorLogLevel = 4, KF.AllLogLevel = 7, KF.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", KF._LogCache = "", KF._LogLimitOutputs = {}, KF._Levels = [{}, {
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
    }], KF.errorsCount = 0, KF.Log = KF._LogEnabled.bind(KF, KF.MessageLogLevel), KF.Warn = KF._LogEnabled.bind(KF, KF.WarningLogLevel), KF.Error = KF._LogEnabled.bind(KF, KF.ErrorLogLevel)
  },
  41749: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF
    });
    var KF = IF(40071),
      sF = IF(40104),
      AF = IF(41713);
    class uF {
      constructor() {
        this.direction1 = new KF.o(0, 1, 0), this.direction2 = new KF.o(0, 1, 0), this.minEmitBox = new KF.o(-.5, -.5, -.5), this.maxEmitBox = new KF.o(.5, .5, .5)
      }
      startDirectionFunction(FF, cF, IF, AF) {
        const uF = (0, sF.RandomRange)(this.direction1.x, this.direction2.x),
          iF = (0, sF.RandomRange)(this.direction1.y, this.direction2.y),
          bF = (0, sF.RandomRange)(this.direction1.z, this.direction2.z);
        if (AF) return cF.x = uF, cF.y = iF, void(cF.z = bF);
        KF.o.TransformNormalFromFloatsToRef(uF, iF, bF, FF, cF)
      }
      startPositionFunction(FF, cF, IF, AF) {
        const uF = (0, sF.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          iF = (0, sF.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          bF = (0, sF.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (AF) return cF.x = uF, cF.y = iF, void(cF.z = bF);
        KF.o.TransformCoordinatesFromFloatsToRef(uF, iF, bF, FF, cF)
      }
      clone() {
        const FF = new uF;
        return AF.d.DeepCopy(this, FF), FF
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
        return FF.type = this.getClassName(), FF.direction1 = this.direction1.fuF(), FF.direction2 = this.direction2.fuF(), FF.minEmitBox = this.minEmitBox.fuF(), FF.maxEmitBox = this.maxEmitBox.fuF(), FF
      }
      parse(FF) {
        KF.o.FromArrayToRef(FF.direction1, 0, this.direction1), KF.o.FromArrayToRef(FF.direction2, 0, this.direction2), KF.o.FromArrayToRef(FF.minEmitBox, 0, this.minEmitBox), KF.o.FromArrayToRef(FF.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  41708: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => iF,
      e: () => uF
    });
    var KF = IF(40071),
      sF = IF(40104),
      AF = IF(41713);
    class uF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = FF, this.height = cF, this.radiusRange = IF, this.directionRandomizer = sF, this._tempVector = KF.o.Zero()
      }
      startDirectionFunction(FF, cF, IF, AF, uF) {
        IF.position.subtractToRef(FF.getTranslation(), this._tempVector), this._tempVector.normalize(), KF.o.TransformNormalToRef(this._tempVector, uF, this._tempVector);
        const iF = (0, sF.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let bF = Math.atan2(this._tempVector.x, this._tempVector.z);
        bF += (0, sF.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = iF, this._tempVector.x = Math.sin(bF), this._tempVector.z = Math.cos(bF), this._tempVector.normalize(), AF ? cF.vy(this._tempVector) : KF.o.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, FF, cF)
      }
      startPositionFunction(FF, cF, IF, AF) {
        const uF = (0, sF.RandomRange)(-this.height / 2, this.height / 2),
          iF = (0, sF.RandomRange)(0, 2 * Math.PI),
          bF = (0, sF.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          oF = Math.sqrt(bF) * this.radius,
          rF = oF * Math.cos(iF),
          GF = oF * Math.sin(iF);
        AF ? cF.gIF(rF, uF, GF) : KF.o.TransformCoordinatesFromFloatsToRef(rF, uF, GF, FF, cF)
      }
      clone() {
        const FF = new uF(this.radius, this.directionRandomizer);
        return AF.d.DeepCopy(this, FF), FF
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
    class iF extends uF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          sF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new KF.o(0, 1, 0),
          AF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new KF.o(0, 1, 0);
        super(FF, cF, IF), this.direction1 = sF, this.direction2 = AF
      }
      startDirectionFunction(FF, cF, IF, AF) {
        const uF = (0, sF.RandomRange)(this.direction1.x, this.direction2.x),
          iF = (0, sF.RandomRange)(this.direction1.y, this.direction2.y),
          bF = (0, sF.RandomRange)(this.direction1.z, this.direction2.z);
        AF ? cF.gIF(uF, iF, bF) : KF.o.TransformNormalFromFloatsToRef(uF, iF, bF, FF, cF)
      }
      clone() {
        const FF = new iF(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return AF.d.DeepCopy(this, FF), FF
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
        return FF.direction1 = this.direction1.fuF(), FF.direction2 = this.direction2.fuF(), FF
      }
      parse(FF) {
        super.parse(FF), KF.o.FromArrayToRef(FF.direction1, 0, this.direction1), KF.o.FromArrayToRef(FF.direction2, 0, this.direction2)
      }
    }
  },
  41830: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => GF
    });
    const KF = .5 * (Math.sqrt(3) - 1),
      sF = (3 - Math.sqrt(3)) / 6,
      AF = 1 / 3,
      uF = 1 / 6,
      iF = (Math.sqrt(5) - 1) / 4,
      bF = (5 - Math.sqrt(5)) / 20,
      oF = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
      rF = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
    const GF = class {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        const cF = "function" == typeof FF ? FF : function(FF) {
          let cF = 0,
            IF = 0,
            KF = 0,
            sF = 1;
          const AF = function() {
            let FF = 4022871197;
            return function(cF) {
              cF = cF.toString();
              for (let IF = 0; IF < cF.length; IF++) {
                FF += cF.charCodeAt(IF);
                let KF = .02519603282416938 * FF;
                FF = KF >>> 0, KF -= FF, KF *= FF, FF = KF >>> 0, KF -= FF, FF += 4294967296 * KF
              }
              return 2.3283064365386963e-10 * (FF >>> 0)
            }
          }();
          cF = AF(" "), IF = AF(" "), KF = AF(" "), cF -= AF(FF), cF < 0 && (cF += 1);
          IF -= AF(FF), IF < 0 && (IF += 1);
          KF -= AF(FF), KF < 0 && (KF += 1);
          return function() {
            const FF = 2091639 * cF + 2.3283064365386963e-10 * sF;
            return cF = IF, IF = KF, KF = FF - (sF = 0 | FF)
          }
        }(FF);
        this.p = function(FF) {
          const cF = new Uint8Array(256);
          for (let IF = 0; IF < 256; IF++) cF[IF] = IF;
          for (let IF = 0; IF < 255; IF++) {
            const KF = IF + ~~(FF() * (256 - IF)),
              sF = cF[IF];
            cF[IF] = cF[KF], cF[KF] = sF
          }
          return cF
        }(cF), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
        for (let IF = 0; IF < 512; IF++) this.perm[IF] = this.p[255 & IF], this.permMod12[IF] = this.perm[IF] % 12
      }
      noise2D(FF, cF) {
        const IF = this.permMod12,
          AF = this.perm;
        let uF = 0,
          iF = 0,
          bF = 0;
        const rF = (FF + cF) * KF,
          GF = Math.floor(FF + rF),
          kF = Math.floor(cF + rF),
          QF = (GF + kF) * sF,
          YF = FF - (GF - QF),
          zF = cF - (kF - QF);
        let BF, JF;
        YF > zF ? (BF = 1, JF = 0) : (BF = 0, JF = 1);
        const SF = YF - BF + sF,
          VF = zF - JF + sF,
          tF = YF - 1 + 2 * sF,
          RF = zF - 1 + 2 * sF,
          pF = 255 & GF,
          fF = 255 & kF;
        let MF = .5 - YF * YF - zF * zF;
        if (MF >= 0) {
          const FF = 3 * IF[pF + AF[fF]];
          MF *= MF, uF = MF * MF * (oF[FF] * YF + oF[FF + 1] * zF)
        }
        let eF = .5 - SF * SF - VF * VF;
        if (eF >= 0) {
          const FF = 3 * IF[pF + BF + AF[fF + JF]];
          eF *= eF, iF = eF * eF * (oF[FF] * SF + oF[FF + 1] * VF)
        }
        let DF = .5 - tF * tF - RF * RF;
        if (DF >= 0) {
          const FF = 3 * IF[pF + 1 + AF[fF + 1]];
          DF *= DF, bF = DF * DF * (oF[FF] * tF + oF[FF + 1] * RF)
        }
        return 70 * (uF + iF + bF)
      }
      noise3D(FF, cF, IF) {
        const KF = this.permMod12,
          sF = this.perm;
        let iF, bF, rF, GF;
        const kF = (FF + cF + IF) * AF,
          QF = Math.floor(FF + kF),
          YF = Math.floor(cF + kF),
          zF = Math.floor(IF + kF),
          BF = (QF + YF + zF) * uF,
          JF = FF - (QF - BF),
          SF = cF - (YF - BF),
          VF = IF - (zF - BF);
        let tF, RF, pF, fF, MF, eF;
        JF >= SF ? SF >= VF ? (tF = 1, RF = 0, pF = 0, fF = 1, MF = 1, eF = 0) : JF >= VF ? (tF = 1, RF = 0, pF = 0, fF = 1, MF = 0, eF = 1) : (tF = 0, RF = 0, pF = 1, fF = 1, MF = 0, eF = 1) : SF < VF ? (tF = 0, RF = 0, pF = 1, fF = 0, MF = 1, eF = 1) : JF < VF ? (tF = 0, RF = 1, pF = 0, fF = 0, MF = 1, eF = 1) : (tF = 0, RF = 1, pF = 0, fF = 1, MF = 1, eF = 0);
        const DF = JF - tF + uF,
          LF = SF - RF + uF,
          CF = VF - pF + uF,
          xF = JF - fF + 2 * uF,
          aF = SF - MF + 2 * uF,
          qF = VF - eF + 2 * uF,
          PF = JF - 1 + .5,
          TF = SF - 1 + .5,
          dF = VF - 1 + .5,
          XF = 255 & QF,
          yF = 255 & YF,
          lF = 255 & zF;
        let HF = .6 - JF * JF - SF * SF - VF * VF;
        if (HF < 0) iF = 0;
        else {
          const FF = 3 * KF[XF + sF[yF + sF[lF]]];
          HF *= HF, iF = HF * HF * (oF[FF] * JF + oF[FF + 1] * SF + oF[FF + 2] * VF)
        }
        let OF = .6 - DF * DF - LF * LF - CF * CF;
        if (OF < 0) bF = 0;
        else {
          const FF = 3 * KF[XF + tF + sF[yF + RF + sF[lF + pF]]];
          OF *= OF, bF = OF * OF * (oF[FF] * DF + oF[FF + 1] * LF + oF[FF + 2] * CF)
        }
        let UF = .6 - xF * xF - aF * aF - qF * qF;
        if (UF < 0) rF = 0;
        else {
          const FF = 3 * KF[XF + fF + sF[yF + MF + sF[lF + eF]]];
          UF *= UF, rF = UF * UF * (oF[FF] * xF + oF[FF + 1] * aF + oF[FF + 2] * qF)
        }
        let hF = .6 - PF * PF - TF * TF - dF * dF;
        if (hF < 0) GF = 0;
        else {
          const FF = 3 * KF[XF + 1 + sF[yF + 1 + sF[lF + 1]]];
          hF *= hF, GF = hF * hF * (oF[FF] * PF + oF[FF + 1] * TF + oF[FF + 2] * dF)
        }
        return 32 * (iF + bF + rF + GF)
      }
      noise4D(FF, cF, IF, KF) {
        const sF = this.perm;
        let AF, uF, oF, GF, kF;
        const QF = (FF + cF + IF + KF) * iF,
          YF = Math.floor(FF + QF),
          zF = Math.floor(cF + QF),
          BF = Math.floor(IF + QF),
          JF = Math.floor(KF + QF),
          SF = (YF + zF + BF + JF) * bF,
          VF = FF - (YF - SF),
          tF = cF - (zF - SF),
          RF = IF - (BF - SF),
          pF = KF - (JF - SF);
        let fF = 0,
          MF = 0,
          eF = 0,
          DF = 0;
        VF > tF ? fF++ : MF++, VF > RF ? fF++ : eF++, VF > pF ? fF++ : DF++, tF > RF ? MF++ : eF++, tF > pF ? MF++ : DF++, RF > pF ? eF++ : DF++;
        const LF = fF >= 3 ? 1 : 0,
          CF = MF >= 3 ? 1 : 0,
          xF = eF >= 3 ? 1 : 0,
          aF = DF >= 3 ? 1 : 0,
          qF = fF >= 2 ? 1 : 0,
          PF = MF >= 2 ? 1 : 0,
          TF = eF >= 2 ? 1 : 0,
          dF = DF >= 2 ? 1 : 0,
          XF = fF >= 1 ? 1 : 0,
          yF = MF >= 1 ? 1 : 0,
          lF = eF >= 1 ? 1 : 0,
          HF = DF >= 1 ? 1 : 0,
          OF = VF - LF + bF,
          UF = tF - CF + bF,
          hF = RF - xF + bF,
          mF = pF - aF + bF,
          nF = VF - qF + 2 * bF,
          ZF = tF - PF + 2 * bF,
          jF = RF - TF + 2 * bF,
          NF = pF - dF + 2 * bF,
          wF = VF - XF + 3 * bF,
          EF = tF - yF + 3 * bF,
          gF = RF - lF + 3 * bF,
          WF = pF - HF + 3 * bF,
          vF = VF - 1 + 4 * bF,
          Fc = tF - 1 + 4 * bF,
          cc = RF - 1 + 4 * bF,
          Ic = pF - 1 + 4 * bF,
          Kc = 255 & YF,
          sc = 255 & zF,
          Ac = 255 & BF,
          uc = 255 & JF;
        let ic = .6 - VF * VF - tF * tF - RF * RF - pF * pF;
        if (ic < 0) AF = 0;
        else {
          const FF = sF[Kc + sF[sc + sF[Ac + sF[uc]]]] % 32 * 4;
          ic *= ic, AF = ic * ic * (rF[FF] * VF + rF[FF + 1] * tF + rF[FF + 2] * RF + rF[FF + 3] * pF)
        }
        let bc = .6 - OF * OF - UF * UF - hF * hF - mF * mF;
        if (bc < 0) uF = 0;
        else {
          const FF = sF[Kc + LF + sF[sc + CF + sF[Ac + xF + sF[uc + aF]]]] % 32 * 4;
          bc *= bc, uF = bc * bc * (rF[FF] * OF + rF[FF + 1] * UF + rF[FF + 2] * hF + rF[FF + 3] * mF)
        }
        let oc = .6 - nF * nF - ZF * ZF - jF * jF - NF * NF;
        if (oc < 0) oF = 0;
        else {
          const FF = sF[Kc + qF + sF[sc + PF + sF[Ac + TF + sF[uc + dF]]]] % 32 * 4;
          oc *= oc, oF = oc * oc * (rF[FF] * nF + rF[FF + 1] * ZF + rF[FF + 2] * jF + rF[FF + 3] * NF)
        }
        let rc = .6 - wF * wF - EF * EF - gF * gF - WF * WF;
        if (rc < 0) GF = 0;
        else {
          const FF = sF[Kc + XF + sF[sc + yF + sF[Ac + lF + sF[uc + HF]]]] % 32 * 4;
          rc *= rc, GF = rc * rc * (rF[FF] * wF + rF[FF + 1] * EF + rF[FF + 2] * gF + rF[FF + 3] * WF)
        }
        let Gc = .6 - vF * vF - Fc * Fc - cc * cc - Ic * Ic;
        if (Gc < 0) kF = 0;
        else {
          const FF = sF[Kc + 1 + sF[sc + 1 + sF[Ac + 1 + sF[uc + 1]]]] % 32 * 4;
          Gc *= Gc, kF = Gc * Gc * (rF[FF] * vF + rF[FF + 1] * Fc + rF[FF + 2] * cc + rF[FF + 3] * Ic)
        }
        return 27 * (AF + uF + oF + GF + kF)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);