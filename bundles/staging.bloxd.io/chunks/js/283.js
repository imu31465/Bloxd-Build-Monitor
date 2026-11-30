export const id = 283;
export const ids = [283];
export const modules = {
  41870: (CC, DC, lC) => {
    CC.exports = aC;
    var oC = lC(393);

    function aC(CC, DC) {
      if (!(this instanceof aC)) return new aC(CC, DC);
      var lC = oC.create();
      oC.add(lC, CC, DC), this.base = oC.min(oC.create(), CC, lC), this.vec = oC.clone(DC), this.max = oC.max(oC.create(), CC, lC), this.mag = oC.length(this.vec)
    }
    var PC = aC.prototype;
    PC.width = function() {
      return this.vec[0]
    }, PC.height = function() {
      return this.vec[1]
    }, PC.depth = function() {
      return this.vec[2]
    }, PC.x0 = function() {
      return this.base[0]
    }, PC.y0 = function() {
      return this.base[1]
    }, PC.z0 = function() {
      return this.base[2]
    }, PC.x1 = function() {
      return this.max[0]
    }, PC.y1 = function() {
      return this.max[1]
    }, PC.z1 = function() {
      return this.max[2]
    }, PC.translate = function(CC) {
      return oC.add(this.max, this.max, CC), oC.add(this.base, this.base, CC), this
    }, PC.setPosition = function(CC) {
      return oC.add(this.max, CC, this.vec), oC.copy(this.base, CC), this
    }, PC.expand = function(CC) {
      var DC = oC.create(),
        lC = oC.create();
      return oC.max(DC, CC.max, this.max), oC.min(lC, CC.base, this.base), oC.subtract(DC, DC, lC), new aC(lC, DC)
    }, PC.intersects = function(CC) {
      return !(CC.base[0] > this.max[0]) && (!(CC.base[1] > this.max[1]) && (!(CC.base[2] > this.max[2]) && (!(CC.max[0] < this.base[0]) && (!(CC.max[1] < this.base[1]) && !(CC.max[2] < this.base[2])))))
    }, PC.touches = function(CC) {
      var DC = this.union(CC);
      return null !== DC && (0 == DC.width() || 0 == DC.height() || 0 == DC.depth())
    }, PC.union = function(CC) {
      if (!this.intersects(CC)) return null;
      var DC = Math.max(CC.base[0], this.base[0]),
        lC = Math.max(CC.base[1], this.base[1]),
        oC = Math.max(CC.base[2], this.base[2]);
      return new aC([DC, lC, oC], [Math.min(CC.max[0], this.max[0]) - DC, Math.min(CC.max[1], this.max[1]) - lC, Math.min(CC.max[2], this.max[2]) - oC])
    }
  },
  41861: CC => {
    CC.exports = function(CC, DC, lC, oC, aC, PC) {
      var AC = +DC[0],
        KC = +DC[1],
        LC = +DC[2],
        vC = +lC[0],
        bC = +lC[1],
        cC = +lC[2],
        hC = Math.sqrt(vC * vC + bC * bC + cC * cC);
      if (0 === hC) throw new Error("Can't raycast along a zero vector");
      return function(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC) {
        for (var bC = 0, cC = Math.floor, hC = 0 | cC(DC), kC = 0 | cC(lC), QC = 0 | cC(oC), rC = aC > 0 ? 1 : -1, yC = PC > 0 ? 1 : -1, iC = AC > 0 ? 1 : -1, XC = Math.abs(1 / aC), RC = Math.abs(1 / PC), EC = Math.abs(1 / AC), xC = XC < 1 / 0 ? XC * (rC > 0 ? hC + 1 - DC : DC - hC) : 1 / 0, nC = RC < 1 / 0 ? RC * (yC > 0 ? kC + 1 - lC : lC - kC) : 1 / 0, wC = EC < 1 / 0 ? EC * (iC > 0 ? QC + 1 - oC : oC - QC) : 1 / 0, uC = -1; bC <= KC;) {
          var jC = CC(hC, kC, QC);
          if (jC) return LC && (LC[0] = DC + bC * aC, LC[1] = lC + bC * PC, LC[2] = oC + bC * AC), vC && (vC[0] = vC[1] = vC[2] = 0, 0 === uC && (vC[0] = -rC), 1 === uC && (vC[1] = -yC), 2 === uC && (vC[2] = -iC)), jC;
          xC < nC ? xC < wC ? (hC += rC, bC = xC, xC += XC, uC = 0) : (QC += iC, bC = wC, wC += EC, uC = 2) : nC < wC ? (kC += yC, bC = nC, nC += RC, uC = 1) : (QC += iC, bC = wC, wC += EC, uC = 2)
        }
        return LC && (LC[0] = DC + bC * aC, LC[1] = lC + bC * PC, LC[2] = oC + bC * AC), vC && (vC[0] = vC[1] = vC[2] = 0), 0
      }(CC, AC, KC, LC, vC /= hC, bC /= hC, cC /= hC, oC = "undefined" === typeof oC ? 64 : +oC, aC, PC)
    }
  },
  41208: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => KC,
      g: () => PC
    });
    var oC = lC(3009);
    let aC = null;

    function PC(CC) {
      return null !== aC && CC === aC
    }

    function AC() {
      this.ZN = !1, this.stopPropagation = !1, this.FN = !1, this.disabled = !1
    }
    class KC {
      constructor(CC, DC) {
        this.version = "0.7.0";
        var lC = Object.assign({}, new AC, DC || {});
        this.element = CC || document, this.ZN = !!lC.ZN, this.stopPropagation = !!lC.stopPropagation, this.FN = !!lC.FN, this.disabled = !!lC.disabled, this.filterEvents = (CC, DC) => !0, this.ignoreEvent = CC => !1, this.down = new oC.EventEmitter, this.up = new oC.EventEmitter, this.state = {}, this.mN = {
          dx: 0,
          dy: 0,
          OlC: 0,
          VlC: 0,
          HlC: 0
        }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
          lastX: 0,
          lastY: 0,
          currID: null
        }, "loading" !== document.readyState ? vC(this) : document.addEventListener("DOMContentLoaded", (CC => {
          vC(this)
        }), {
          once: !0
        })
      }
      bind(CC) {
        for (var DC = arguments.length, lC = new Array(DC > 1 ? DC - 1 : 0), oC = 1; oC < DC; oC++) lC[oC - 1] = arguments[oC];
        lC.forEach((DC => {
          var lC = this._keyBindmap[DC] || [];
          lC.includes(CC) || (lC.push(CC), this._keyBindmap[DC] = lC)
        })), this.state[CC] = !!this.state[CC], this.pressCount[CC] = this.pressCount[CC] || 0, this.releaseCount[CC] = this.releaseCount[CC] || 0
      }
      unbind(CC) {
        for (var DC in this._keyBindmap) {
          var lC = this._keyBindmap[DC],
            oC = lC.indexOf(CC);
          oC > -1 && lC.splice(oC, 1)
        }
      }
      getBindings() {
        var CC = {};
        for (var DC in this._keyBindmap) {
          this._keyBindmap[DC].forEach((lC => {
            CC[lC] = CC[lC] || [], CC[lC].push(DC)
          }))
        }
        return CC
      }
      jc() {
        LC(this.mN), LC(this.pressCount), LC(this.releaseCount)
      }
    }

    function LC(CC) {
      for (var DC in CC) CC[DC] = 0
    }

    function vC(CC) {
      window.addEventListener("keydown", yC.bind(null, CC, !0), !1), window.addEventListener("keyup", yC.bind(null, CC, !1), !1);
      var DC = {
        passive: !0
      };
      CC.element.addEventListener("touchstart", kC.bind(void 0, CC), {
        passive: !1
      }), CC.element.addEventListener("touchend", rC.bind(void 0, CC), DC), CC.element.addEventListener("mousedown", iC.bind(null, CC, !0), DC), window.document.addEventListener("mouseup", iC.bind(null, CC, !1), DC), CC.element.addEventListener("touchmove", XC.bind(null, CC), DC), CC.element.addEventListener("mousemove", XC.bind(null, CC), DC), window.PointerEvent, CC.element.addEventListener("wheel", RC.bind(null, CC), DC), CC.element.addEventListener("contextmenu", EC.bind(null, CC), !1), window.addEventListener("blur", wC.bind(null, CC), !1)
    }
    var bC = 0,
      cC = 0,
      hC = null;

    function kC(CC, DC) {
      DC.preventDefault(), QC(DC)
    }

    function QC(CC) {
      let DC = !1;
      for (let lC = 0; lC < CC.touches.length; ++lC)
        if (CC.touches[lC].identifier === hC) {
          DC = !0;
          break
        } if (!DC) {
        const DC = CC.changedTouches[0];
        bC = DC.clientX, cC = DC.clientY, hC = DC.identifier
      }
    }

    function rC(CC, DC) {
      for (var lC = DC.changedTouches, oC = 0; oC < lC.length; ++oC) lC[oC].identifier === hC && (hC = null)
    }

    function yC(CC, DC, lC) {
      if (!CC.ignoreEvent(lC)) try {
        uC(CC, lC), DC && lC.isTrusted && !lC.repeat && CC._keyStates[lC.code] && jC(CC, lC.code)
      } finally {
        SC(lC.code, DC, CC, lC)
      }
    }

    function iC(CC, DC, lC) {
      if (!CC.ignoreEvent(lC)) try {
        uC(CC, lC)
      } finally {
        ! function(CC, DC, lC) {
          if ("pointerId" in lC)
            if (DC) {
              if (null !== CC._touches.currID) return;
              CC._touches.currID = lC.pointerId
            } else {
              if (CC._touches.currID !== lC.pointerId) return;
              CC._touches.currID = null
            } var oC = "button" in lC ? lC.button + 1 : 1;
          SC("Mouse" + oC, DC, CC, lC)
        }(CC, DC, lC)
      }
    }

    function XC(CC, DC) {
      var lC = DC.movementX || DC.mozMovementX || 0,
        oC = DC.movementY || DC.mozMovementY || 0;
      if (DC.touches && 0 === (lC | oC)) {
        var aC = function(CC) {
          QC(CC);
          for (let DC = 0; DC < CC.changedTouches.length; ++DC)
            if (CC.changedTouches[DC].identifier == hC) {
              const lC = CC.changedTouches[DC],
                oC = [lC.clientX - bC, lC.clientY - cC];
              return bC = lC.clientX, cC = lC.clientY, oC
            } return console.error(`Did not find touch id ${hC}`), [0, 0]
        }(DC);
        lC = aC[0], oC = aC[1]
      }
      CC.mN.dx += lC, CC.mN.dy += oC
    }

    function RC(CC, DC) {
      uC(CC, DC);
      var lC = 1;
      switch (DC.deltaMode) {
        case 0:
          lC = 1;
          break;
        case 1:
          lC = 12;
          break;
        case 2:
          lC = CC.element.clientHeight || window.innerHeight
      }
      CC.mN.OlC += (DC.deltaX || 0) * lC, CC.mN.VlC += (DC.deltaY || 0) * lC, CC.mN.HlC += (DC.deltaZ || 0) * lC
    }

    function EC(CC, DC) {
      if (!CC.FN) return DC.preventDefault(), !1
    }
    var xC = {
      AltLeft: "altKey",
      AltRight: "altKey",
      ControlLeft: "ctrlKey",
      ControlRight: "ctrlKey",
      ShiftLeft: "shiftKey",
      ShiftRight: "shiftKey",
      MetaLeft: "metaKey",
      MetaRight: "metaKey"
    };

    function nC(CC, DC) {
      return !!CC[xC[DC]] || ("AltRight" === DC || "ControlLeft" === DC) && "function" === typeof CC.getModifierState && !0 === CC.getModifierState("AltGraph")
    }

    function wC(CC, DC) {
      for (var lC in CC._modifiersHeldThroughBlur = {}, xC) CC._keyStates[lC] && (CC._modifiersHeldThroughBlur[lC] = !0);
      DC && DC.isTrusted && function() {
        try {
          return window.self !== window.top
        } catch (CC) {
          return !0
        }
      }() && (clearTimeout(CC._blurRelease), CC._blurRelease = setTimeout((function() {
        if (!document.hasFocus())
          for (var DC in CC._modifiersHeldThroughBlur = {}, CC._keyStates) CC._keyStates[DC] && !/^Mouse\d/.test(DC) && jC(CC, DC)
      }), 0))
    }

    function uC(CC, DC) {
      var lC = CC._modifiersHeldThroughBlur;
      if (lC && DC.isTrusted && document.hasFocus())
        for (var oC in lC) delete lC[oC], CC._keyStates[oC] && oC !== DC.code && (nC(DC, oC) || jC(CC, oC))
    }

    function jC(CC, DC) {
      const lC = {
          code: DC,
          preventDefault: () => {},
          stopPropagation: () => {}
        },
        oC = aC;
      aC = lC;
      try {
        SC(DC, !1, CC, lC)
      } finally {
        aC = oC
      }
    }

    function SC(CC, DC, lC, oC) {
      var aC = lC._keyBindmap[CC];
      aC && (BC(lC._keyStates[CC], DC) && (lC._keyStates[CC] = DC, aC.forEach((CC => {
        (!lC.filterEvents || lC.filterEvents(oC, CC)) && function(CC, DC, lC, oC) {
          var aC = DC ? lC.pressCount : lC.releaseCount;
          aC[CC] = (aC[CC] || 0) + 1;
          var PC = lC._bindPressCount[CC] || 0;
          (PC += DC ? 1 : -1) < 0 && (PC = 0);
          lC._bindPressCount[CC] = PC;
          var AC = lC.state[CC];
          if (BC(AC, PC)) {
            lC.state[CC] = PC > 0;
            var KC = DC ? lC.down : lC.up;
            lC.disabled || KC.emit(CC, oC)
          }
        }(CC, DC, lC, oC)
      }))), "button" in oC || (lC.ZN && !oC.defaultPrevented && oC.preventDefault(), lC.stopPropagation && oC.stopPropagation()))
    }

    function BC(CC, DC) {
      return CC ? !DC : DC
    }
  },
  41850: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => oC
    });
    class oC {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
        this.Tm = !1, this.qm = !1, this.Yy = 30, this.zW = 0, this.Jm = 100, this.ki = !1, this.fullscreen = !1, this.uE = function(CC) {}, this.Wm = function(CC, DC, lC) {}, this.sc = function() {}, this.aE = function() {}, this.lG = function() {}, this.onFullscreenChanged = function() {}, this.onPointerLockError = function(CC) {}, this._data = new aC(DC),
          function(CC) {
            if ("loading" === document.readyState) {
              var DC = () => {
                document.removeEventListener("readystatechange", DC), CC()
              };
              document.addEventListener("readystatechange", DC)
            } else setTimeout(CC, 0)
          }((() => {
            ! function(CC) {
              var DC = CC._data,
                lC = DC.nowObject.now();
              DC.lastTickStarted = lC, DC.lastFrameStarted = lC, DC.lastRenderStarted = lC, DC.frameCB = () => function(CC) {
                var DC = CC._data;
                requestAnimationFrame(DC.frameCB), KC(CC);
                var lC = DC.nowObject.now(),
                  oC = lC - DC.lastFrameStarted;
                if (DC.lastFrameStarted = lC, CC.zW > 0) {
                  DC.renderAccum += oC;
                  var aC = 1e3 / CC.zW;
                  if (DC.renderAccum < aC) return;
                  DC.renderAccum -= aC, DC.renderAccum > aC && (DC.renderAccum = aC)
                }
                var PC = lC - DC.lastRenderStarted;
                DC.lastRenderStarted = lC;
                var AC = 1e3 / CC.Yy,
                  LC = (lC - DC.lastTickStarted) / AC;
                LC < 0 && (LC = 0);
                CC.Wm(PC, LC, AC), setTimeout(KC, 0, CC, !0)
              }(CC), DC.intervalCB = () => KC(CC), requestAnimationFrame(DC.frameCB), DC.pollTime > 0 && (DC.intervalID = setInterval(DC.intervalCB, Math.max(DC.pollTime, 1e3 / CC.Yy / 2)))
            }(this),
            function(CC, DC) {
              if (!DC) return;
              var lC = !1,
                oC = !1,
                aC = CC => {
                  if (!!CC !== (lC = DC === document.pointerLockElement))
                    if (CC) {
                      var oC = DC.requestPointerLock();
                      oC && oC.catch && oC.catch((CC => {}))
                    } else document.exitPointerLock()
                },
                PC = CC => {
                  !!CC !== (oC = DC === document.fullscreenElement) && (CC ? DC.requestFullscreen ? DC.requestFullscreen() : DC.webkitRequestFullscreen && DC.webkitRequestFullscreen() : document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen && document.webkitExitFullscreen())
                };
              document.addEventListener("pointerlockchange", (oC => {
                lC = DC === document.pointerLockElement, CC.lG(lC)
              })), document.addEventListener("fullscreenchange", (lC => {
                oC = DC === document.fullscreenElement, CC.onFullscreenChanged(oC)
              })), document.addEventListener("pointerlockerror", (oC => {
                lC = DC === document.pointerLockElement, CC.onPointerLockError(oC)
              })), Object.defineProperty(CC, "ki", {
                get: () => lC,
                set: aC
              }), Object.defineProperty(CC, "fullscreen", {
                get: () => oC,
                set: PC
              }), DC.addEventListener("click", (DC => {
                CC.Tm && aC(!0), CC.qm && PC(!0)
              }));
              var AC = () => CC.aE();
              if (window.ResizeObserver) {
                new ResizeObserver(AC).observe(DC)
              } else window.addEventListener("resize", AC)
            }(this, CC), this.sc()
          }))
      }
    }

    function aC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      this.nowObject = performance || Date, this.pollTime = CC, this.renderAccum = 0, this.lastTickStarted = 0, this.lastFrameStarted = 0, this.lastRenderStarted = 0, this.avgTickTime = 2, this.frameCB = null, this.intervalCB = null, this.intervalID = -1
    }
    var PC = 3,
      AC = 20;

    function KC(CC) {
      for (var DC = CC._data, lC = 1e3 / CC.Yy, oC = DC.nowObject.now() + AC, aC = 0; DC.nowObject.now() >= DC.lastTickStarted + lC && DC.nowObject.now() < oC && ++aC <= PC;) CC.uE(lC), DC.lastTickStarted += lC;
      var KC = 5 * (lC + 5),
        LC = DC.nowObject.now();
      if (LC - DC.lastTickStarted > KC)
        for (; LC >= DC.lastTickStarted + lC;) DC.lastTickStarted += lC
    }
  },
  41104: (CC, DC, lC) => {
    function oC(CC, DC, lC, oC, aC) {
      var PC = {};
      return Object.keys(oC).forEach((function(CC) {
        PC[CC] = oC[CC]
      })), PC.enumerable = !!PC.enumerable, PC.configurable = !!PC.configurable, ("value" in PC || PC.initializer) && (PC.writable = !0), PC = lC.slice().reverse().reduce((function(lC, oC) {
        return oC(CC, DC, lC) || lC
      }), PC), aC && void 0 !== PC.initializer && (PC.value = PC.initializer ? PC.initializer.call(aC) : void 0, PC.initializer = void 0), void 0 === PC.initializer && (Object.defineProperty(CC, DC, PC), PC = null), PC
    }
    lC.d(DC, {
      d: () => oC
    })
  },
  41098: (CC, DC, lC) => {
    function oC(CC, DC, lC, oC) {
      lC && Object.defineProperty(CC, DC, {
        enumerable: lC.enumerable,
        configurable: lC.configurable,
        writable: lC.writable,
        value: lC.initializer ? lC.initializer.call(oC) : void 0
      })
    }
    lC.d(DC, {
      c: () => oC
    })
  },
  40806: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC
    });
    var oC = lC(40814);
    const aC = (CC, DC, lC) => CC ? CC.getClassName && "Mesh" === CC.getClassName() ? null : !CC.getClassName || "SubMesh" !== CC.getClassName() && "PhysicsBody" !== CC.getClassName() ? CC.clone ? CC.clone() : Array.isArray(CC) ? CC.slice() : lC && "object" === typeof CC ? {
      ...CC
    } : null : CC.clone(DC) : null;
    class PC {
      static DeepCopy(CC, DC, lC, PC) {
        let AC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const KC = function(CC) {
          const DC = [];
          do {
            const lC = Object.getOwnPropertyNames(CC);
            for (const CC of lC) - 1 === DC.indexOf(CC) && DC.push(CC)
          } while (CC = Object.getPrototypeOf(CC));
          return DC
        }(CC);
        for (const vC of KC) {
          if ("_" === vC[0] && (!PC || -1 === PC.indexOf(vC))) continue;
          if (vC.endsWith("Observable")) continue;
          if (lC && -1 !== lC.indexOf(vC)) continue;
          const KC = CC[vC],
            bC = typeof KC;
          if ("function" !== bC) try {
            if ("object" === bC)
              if (KC instanceof Uint8Array) DC[vC] = Uint8Array.from(KC);
              else if (KC instanceof Array) {
              if (DC[vC] = [], KC.length > 0)
                if ("object" == typeof KC[0])
                  for (let CC = 0; CC < KC.length; CC++) {
                    const lC = aC(KC[CC], DC, AC); - 1 === DC[vC].indexOf(lC) && DC[vC].push(lC)
                  } else DC[vC] = KC.slice(0)
            } else DC[vC] = aC(KC, DC, AC);
            else DC[vC] = KC
          } catch (LC) {
            oC.c.Warn(LC.message)
          }
        }
      }
    }
  },
  40844: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC,
      f: () => PC,
      j: () => AC,
      n: () => KC
    });
    var oC = lC(39268);
    class aC {
      constructor(CC, DC, lC) {
        this.gradient = CC, this.color1 = DC, this.color2 = lC
      }
      getColorToRef(CC) {
        this.color2 ? oC.f.LerpToRef(this.color1, this.color2, Math.random(), CC) : CC.mF(this.color1)
      }
    }
    class PC {
      constructor(CC, DC) {
        this.gradient = CC, this.color = DC
      }
    }
    class AC {
      constructor(CC, DC, lC) {
        this.gradient = CC, this.factor1 = DC, this.factor2 = lC
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class KC {
      static GetCurrentGradient(CC, DC, lC) {
        if (DC[0].gradient > CC) return void lC(DC[0], DC[0], 1);
        for (let aC = 0; aC < DC.length - 1; aC++) {
          const oC = DC[aC],
            PC = DC[aC + 1];
          if (CC >= oC.gradient && CC <= PC.gradient) {
            return void lC(oC, PC, (CC - oC.gradient) / (PC.gradient - oC.gradient))
          }
        }
        const oC = DC.length - 1;
        lC(DC[oC], DC[oC], 1)
      }
    }
  },
  40814: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => oC
    });
    class oC {
      static _CheckLimit(CC, DC) {
        let lC = oC._LogLimitOutputs[CC];
        return lC ? lC.current++ : (lC = {
          limit: DC,
          current: 1
        }, oC._LogLimitOutputs[CC] = lC), lC.current <= lC.limit
      }
      static _GenerateLimitMessage(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const lC = oC._LogLimitOutputs[CC];
        if (!lC || !oC.MessageLimitReached) return;
        const aC = this._Levels[DC];
        lC.current === lC.limit && oC[aC.name](oC.MessageLimitReached.replace(/%LIMIT%/g, "" + lC.limit).replace(/%TYPE%/g, aC.name ?? ""))
      }
      static _AddLogEntry(CC) {
        oC._LogCache = CC + oC._LogCache, oC.OnNewCacheEntry && oC.OnNewCacheEntry(CC)
      }
      static _FormatMessage(CC) {
        const DC = CC => CC < 10 ? "0" + CC : "" + CC,
          lC = new Date;
        return "[" + DC(lC.getHours()) + ":" + DC(lC.getMinutes()) + ":" + DC(lC.getSeconds()) + "]: " + CC
      }
      static _LogDisabled(CC, DC) {}
      static _LogEnabled() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          DC = arguments.length > 1 ? arguments[1] : void 0,
          lC = arguments.length > 2 ? arguments[2] : void 0;
        const aC = Array.isArray(DC) ? DC[0] : DC;
        if (void 0 !== lC && !oC._CheckLimit(aC, lC)) return;
        const PC = oC._FormatMessage(aC),
          AC = this._Levels[CC],
          KC = Array.isArray(DC) ? DC.slice(1) : [];
        AC.logFunc && AC.logFunc("BJS - " + PC, ...KC);
        const LC = `<div style='color:${AC.color}'>${PC}</div><br>`;
        oC._AddLogEntry(LC), oC._GenerateLimitMessage(aC, CC)
      }
      static get LogCache() {
        return oC._LogCache
      }
      static ClearLogCache() {
        oC._LogCache = "", oC._LogLimitOutputs = {}, oC.errorsCount = 0
      }
      static set LogLevels(CC) {
        oC.Log = oC._LogDisabled, oC.Warn = oC._LogDisabled, oC.Error = oC._LogDisabled;
        const DC = [oC.MessageLogLevel, oC.WarningLogLevel, oC.ErrorLogLevel];
        for (const lC of DC)
          if ((CC & lC) === lC) {
            const CC = this._Levels[lC];
            oC[CC.name] = oC._LogEnabled.bind(oC, lC)
          }
      }
    }
    oC.NoneLogLevel = 0, oC.MessageLogLevel = 1, oC.WarningLogLevel = 2, oC.ErrorLogLevel = 4, oC.AllLogLevel = 7, oC.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", oC._LogCache = "", oC._LogLimitOutputs = {}, oC._Levels = [{}, {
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
    }], oC.errorsCount = 0, oC.Log = oC._LogEnabled.bind(oC, oC.MessageLogLevel), oC.Warn = oC._LogEnabled.bind(oC, oC.WarningLogLevel), oC.Error = oC._LogEnabled.bind(oC, oC.ErrorLogLevel)
  },
  40851: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => AC
    });
    var oC = lC(39144),
      aC = lC(39177),
      PC = lC(40806);
    class AC {
      constructor() {
        this.direction1 = new oC.k(0, 1, 0), this.direction2 = new oC.k(0, 1, 0), this.minEmitBox = new oC.k(-.5, -.5, -.5), this.maxEmitBox = new oC.k(.5, .5, .5)
      }
      startDirectionFunction(CC, DC, lC, PC) {
        const AC = (0, aC.RandomRange)(this.direction1.x, this.direction2.x),
          KC = (0, aC.RandomRange)(this.direction1.y, this.direction2.y),
          LC = (0, aC.RandomRange)(this.direction1.z, this.direction2.z);
        if (PC) return DC.x = AC, DC.y = KC, void(DC.z = LC);
        oC.k.TransformNormalFromFloatsToRef(AC, KC, LC, CC, DC)
      }
      startPositionFunction(CC, DC, lC, PC) {
        const AC = (0, aC.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          KC = (0, aC.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          LC = (0, aC.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (PC) return DC.x = AC, DC.y = KC, void(DC.z = LC);
        oC.k.TransformCoordinatesFromFloatsToRef(AC, KC, LC, CC, DC)
      }
      clone() {
        const CC = new AC;
        return PC.c.DeepCopy(this, CC), CC
      }
      applyToShader(CC) {
        CC.setVector3("direction1", this.direction1), CC.setVector3("direction2", this.direction2), CC.setVector3("minEmitBox", this.minEmitBox), CC.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(CC) {
        CC.addUniform("direction1", 3), CC.addUniform("direction2", 3), CC.addUniform("minEmitBox", 3), CC.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const CC = {};
        return CC.type = this.getClassName(), CC.direction1 = this.direction1.OaC(), CC.direction2 = this.direction2.OaC(), CC.minEmitBox = this.minEmitBox.OaC(), CC.maxEmitBox = this.maxEmitBox.OaC(), CC
      }
      parse(CC) {
        oC.k.FromArrayToRef(CC.direction1, 0, this.direction1), oC.k.FromArrayToRef(CC.direction2, 0, this.direction2), oC.k.FromArrayToRef(CC.minEmitBox, 0, this.minEmitBox), oC.k.FromArrayToRef(CC.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  40797: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => KC,
      e: () => AC
    });
    var oC = lC(39144),
      aC = lC(39177),
      PC = lC(40806);
    class AC {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = CC, this.height = DC, this.radiusRange = lC, this.directionRandomizer = aC, this._tempVector = oC.k.Zero()
      }
      startDirectionFunction(CC, DC, lC, PC, AC) {
        lC.position.subtractToRef(CC.getTranslation(), this._tempVector), this._tempVector.normalize(), oC.k.TransformNormalToRef(this._tempVector, AC, this._tempVector);
        const KC = (0, aC.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let LC = Math.atan2(this._tempVector.x, this._tempVector.z);
        LC += (0, aC.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = KC, this._tempVector.x = Math.sin(LC), this._tempVector.z = Math.cos(LC), this._tempVector.normalize(), PC ? DC.mF(this._tempVector) : oC.k.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, CC, DC)
      }
      startPositionFunction(CC, DC, lC, PC) {
        const AC = (0, aC.RandomRange)(-this.height / 2, this.height / 2),
          KC = (0, aC.RandomRange)(0, 2 * Math.PI),
          LC = (0, aC.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          vC = Math.sqrt(LC) * this.radius,
          bC = vC * Math.cos(KC),
          cC = vC * Math.sin(KC);
        PC ? DC.ZDC(bC, AC, cC) : oC.k.TransformCoordinatesFromFloatsToRef(bC, AC, cC, CC, DC)
      }
      clone() {
        const CC = new AC(this.radius, this.directionRandomizer);
        return PC.c.DeepCopy(this, CC), CC
      }
      applyToShader(CC) {
        CC.setFloat("radius", this.radius), CC.setFloat("height", this.height), CC.setFloat("radiusRange", this.radiusRange), CC.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(CC) {
        CC.addUniform("radius", 1), CC.addUniform("height", 1), CC.addUniform("radiusRange", 1), CC.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const CC = {};
        return CC.type = this.getClassName(), CC.radius = this.radius, CC.height = this.height, CC.radiusRange = this.radiusRange, CC.directionRandomizer = this.directionRandomizer, CC
      }
      parse(CC) {
        this.radius = CC.radius, this.height = CC.height, this.radiusRange = CC.radiusRange, this.directionRandomizer = CC.directionRandomizer
      }
    }
    class KC extends AC {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new oC.k(0, 1, 0),
          PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new oC.k(0, 1, 0);
        super(CC, DC, lC), this.direction1 = aC, this.direction2 = PC
      }
      startDirectionFunction(CC, DC, lC, PC) {
        const AC = (0, aC.RandomRange)(this.direction1.x, this.direction2.x),
          KC = (0, aC.RandomRange)(this.direction1.y, this.direction2.y),
          LC = (0, aC.RandomRange)(this.direction1.z, this.direction2.z);
        PC ? DC.ZDC(AC, KC, LC) : oC.k.TransformNormalFromFloatsToRef(AC, KC, LC, CC, DC)
      }
      clone() {
        const CC = new KC(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return PC.c.DeepCopy(this, CC), CC
      }
      applyToShader(CC) {
        CC.setFloat("radius", this.radius), CC.setFloat("height", this.height), CC.setFloat("radiusRange", this.radiusRange), CC.setVector3("direction1", this.direction1), CC.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(CC) {
        CC.addUniform("radius", 1), CC.addUniform("height", 1), CC.addUniform("radiusRange", 1), CC.addUniform("direction1", 3), CC.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const CC = super.serialize();
        return CC.direction1 = this.direction1.OaC(), CC.direction2 = this.direction2.OaC(), CC
      }
      parse(CC) {
        super.parse(CC), oC.k.FromArrayToRef(CC.direction1, 0, this.direction1), oC.k.FromArrayToRef(CC.direction2, 0, this.direction2)
      }
    }
  },
  40921: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => cC
    });
    const oC = .5 * (Math.sqrt(3) - 1),
      aC = (3 - Math.sqrt(3)) / 6,
      PC = 1 / 3,
      AC = 1 / 6,
      KC = (Math.sqrt(5) - 1) / 4,
      LC = (5 - Math.sqrt(5)) / 20,
      vC = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
      bC = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
    const cC = class {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        const DC = "function" == typeof CC ? CC : function(CC) {
          let DC = 0,
            lC = 0,
            oC = 0,
            aC = 1;
          const PC = function() {
            let CC = 4022871197;
            return function(DC) {
              DC = DC.toString();
              for (let lC = 0; lC < DC.length; lC++) {
                CC += DC.charCodeAt(lC);
                let oC = .02519603282416938 * CC;
                CC = oC >>> 0, oC -= CC, oC *= CC, CC = oC >>> 0, oC -= CC, CC += 4294967296 * oC
              }
              return 2.3283064365386963e-10 * (CC >>> 0)
            }
          }();
          DC = PC(" "), lC = PC(" "), oC = PC(" "), DC -= PC(CC), DC < 0 && (DC += 1);
          lC -= PC(CC), lC < 0 && (lC += 1);
          oC -= PC(CC), oC < 0 && (oC += 1);
          return function() {
            const CC = 2091639 * DC + 2.3283064365386963e-10 * aC;
            return DC = lC, lC = oC, oC = CC - (aC = 0 | CC)
          }
        }(CC);
        this.p = function(CC) {
          const DC = new Uint8Array(256);
          for (let lC = 0; lC < 256; lC++) DC[lC] = lC;
          for (let lC = 0; lC < 255; lC++) {
            const oC = lC + ~~(CC() * (256 - lC)),
              aC = DC[lC];
            DC[lC] = DC[oC], DC[oC] = aC
          }
          return DC
        }(DC), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
        for (let lC = 0; lC < 512; lC++) this.perm[lC] = this.p[255 & lC], this.permMod12[lC] = this.perm[lC] % 12
      }
      noise2D(CC, DC) {
        const lC = this.permMod12,
          PC = this.perm;
        let AC = 0,
          KC = 0,
          LC = 0;
        const bC = (CC + DC) * oC,
          cC = Math.floor(CC + bC),
          hC = Math.floor(DC + bC),
          kC = (cC + hC) * aC,
          QC = CC - (cC - kC),
          rC = DC - (hC - kC);
        let yC, iC;
        QC > rC ? (yC = 1, iC = 0) : (yC = 0, iC = 1);
        const XC = QC - yC + aC,
          RC = rC - iC + aC,
          EC = QC - 1 + 2 * aC,
          xC = rC - 1 + 2 * aC,
          nC = 255 & cC,
          wC = 255 & hC;
        let uC = .5 - QC * QC - rC * rC;
        if (uC >= 0) {
          const CC = 3 * lC[nC + PC[wC]];
          uC *= uC, AC = uC * uC * (vC[CC] * QC + vC[CC + 1] * rC)
        }
        let jC = .5 - XC * XC - RC * RC;
        if (jC >= 0) {
          const CC = 3 * lC[nC + yC + PC[wC + iC]];
          jC *= jC, KC = jC * jC * (vC[CC] * XC + vC[CC + 1] * RC)
        }
        let SC = .5 - EC * EC - xC * xC;
        if (SC >= 0) {
          const CC = 3 * lC[nC + 1 + PC[wC + 1]];
          SC *= SC, LC = SC * SC * (vC[CC] * EC + vC[CC + 1] * xC)
        }
        return 70 * (AC + KC + LC)
      }
      noise3D(CC, DC, lC) {
        const oC = this.permMod12,
          aC = this.perm;
        let KC, LC, bC, cC;
        const hC = (CC + DC + lC) * PC,
          kC = Math.floor(CC + hC),
          QC = Math.floor(DC + hC),
          rC = Math.floor(lC + hC),
          yC = (kC + QC + rC) * AC,
          iC = CC - (kC - yC),
          XC = DC - (QC - yC),
          RC = lC - (rC - yC);
        let EC, xC, nC, wC, uC, jC;
        iC >= XC ? XC >= RC ? (EC = 1, xC = 0, nC = 0, wC = 1, uC = 1, jC = 0) : iC >= RC ? (EC = 1, xC = 0, nC = 0, wC = 1, uC = 0, jC = 1) : (EC = 0, xC = 0, nC = 1, wC = 1, uC = 0, jC = 1) : XC < RC ? (EC = 0, xC = 0, nC = 1, wC = 0, uC = 1, jC = 1) : iC < RC ? (EC = 0, xC = 1, nC = 0, wC = 0, uC = 1, jC = 1) : (EC = 0, xC = 1, nC = 0, wC = 1, uC = 1, jC = 0);
        const SC = iC - EC + AC,
          BC = XC - xC + AC,
          sC = RC - nC + AC,
          ZC = iC - wC + 2 * AC,
          UC = XC - uC + 2 * AC,
          TC = RC - jC + 2 * AC,
          dC = iC - 1 + .5,
          MC = XC - 1 + .5,
          IC = RC - 1 + .5,
          eC = 255 & kC,
          qC = 255 & QC,
          tC = 255 & rC;
        let FC = .6 - iC * iC - XC * XC - RC * RC;
        if (FC < 0) KC = 0;
        else {
          const CC = 3 * oC[eC + aC[qC + aC[tC]]];
          FC *= FC, KC = FC * FC * (vC[CC] * iC + vC[CC + 1] * XC + vC[CC + 2] * RC)
        }
        let JC = .6 - SC * SC - BC * BC - sC * sC;
        if (JC < 0) LC = 0;
        else {
          const CC = 3 * oC[eC + EC + aC[qC + xC + aC[tC + nC]]];
          JC *= JC, LC = JC * JC * (vC[CC] * SC + vC[CC + 1] * BC + vC[CC + 2] * sC)
        }
        let OC = .6 - ZC * ZC - UC * UC - TC * TC;
        if (OC < 0) bC = 0;
        else {
          const CC = 3 * oC[eC + wC + aC[qC + uC + aC[tC + jC]]];
          OC *= OC, bC = OC * OC * (vC[CC] * ZC + vC[CC + 1] * UC + vC[CC + 2] * TC)
        }
        let VC = .6 - dC * dC - MC * MC - IC * IC;
        if (VC < 0) cC = 0;
        else {
          const CC = 3 * oC[eC + 1 + aC[qC + 1 + aC[tC + 1]]];
          VC *= VC, cC = VC * VC * (vC[CC] * dC + vC[CC + 1] * MC + vC[CC + 2] * IC)
        }
        return 32 * (KC + LC + bC + cC)
      }
      noise4D(CC, DC, lC, oC) {
        const aC = this.perm;
        let PC, AC, vC, cC, hC;
        const kC = (CC + DC + lC + oC) * KC,
          QC = Math.floor(CC + kC),
          rC = Math.floor(DC + kC),
          yC = Math.floor(lC + kC),
          iC = Math.floor(oC + kC),
          XC = (QC + rC + yC + iC) * LC,
          RC = CC - (QC - XC),
          EC = DC - (rC - XC),
          xC = lC - (yC - XC),
          nC = oC - (iC - XC);
        let wC = 0,
          uC = 0,
          jC = 0,
          SC = 0;
        RC > EC ? wC++ : uC++, RC > xC ? wC++ : jC++, RC > nC ? wC++ : SC++, EC > xC ? uC++ : jC++, EC > nC ? uC++ : SC++, xC > nC ? jC++ : SC++;
        const BC = wC >= 3 ? 1 : 0,
          sC = uC >= 3 ? 1 : 0,
          ZC = jC >= 3 ? 1 : 0,
          UC = SC >= 3 ? 1 : 0,
          TC = wC >= 2 ? 1 : 0,
          dC = uC >= 2 ? 1 : 0,
          MC = jC >= 2 ? 1 : 0,
          IC = SC >= 2 ? 1 : 0,
          eC = wC >= 1 ? 1 : 0,
          qC = uC >= 1 ? 1 : 0,
          tC = jC >= 1 ? 1 : 0,
          FC = SC >= 1 ? 1 : 0,
          JC = RC - BC + LC,
          OC = EC - sC + LC,
          VC = xC - ZC + LC,
          HC = nC - UC + LC,
          WC = RC - TC + 2 * LC,
          mC = EC - dC + 2 * LC,
          fC = xC - MC + 2 * LC,
          GC = nC - IC + 2 * LC,
          gC = RC - eC + 3 * LC,
          zC = EC - qC + 3 * LC,
          YC = xC - tC + 3 * LC,
          NC = nC - FC + 3 * LC,
          pC = RC - 1 + 4 * LC,
          CD = EC - 1 + 4 * LC,
          DD = xC - 1 + 4 * LC,
          lD = nC - 1 + 4 * LC,
          oD = 255 & QC,
          aD = 255 & rC,
          PD = 255 & yC,
          AD = 255 & iC;
        let KD = .6 - RC * RC - EC * EC - xC * xC - nC * nC;
        if (KD < 0) PC = 0;
        else {
          const CC = aC[oD + aC[aD + aC[PD + aC[AD]]]] % 32 * 4;
          KD *= KD, PC = KD * KD * (bC[CC] * RC + bC[CC + 1] * EC + bC[CC + 2] * xC + bC[CC + 3] * nC)
        }
        let LD = .6 - JC * JC - OC * OC - VC * VC - HC * HC;
        if (LD < 0) AC = 0;
        else {
          const CC = aC[oD + BC + aC[aD + sC + aC[PD + ZC + aC[AD + UC]]]] % 32 * 4;
          LD *= LD, AC = LD * LD * (bC[CC] * JC + bC[CC + 1] * OC + bC[CC + 2] * VC + bC[CC + 3] * HC)
        }
        let vD = .6 - WC * WC - mC * mC - fC * fC - GC * GC;
        if (vD < 0) vC = 0;
        else {
          const CC = aC[oD + TC + aC[aD + dC + aC[PD + MC + aC[AD + IC]]]] % 32 * 4;
          vD *= vD, vC = vD * vD * (bC[CC] * WC + bC[CC + 1] * mC + bC[CC + 2] * fC + bC[CC + 3] * GC)
        }
        let bD = .6 - gC * gC - zC * zC - YC * YC - NC * NC;
        if (bD < 0) cC = 0;
        else {
          const CC = aC[oD + eC + aC[aD + qC + aC[PD + tC + aC[AD + FC]]]] % 32 * 4;
          bD *= bD, cC = bD * bD * (bC[CC] * gC + bC[CC + 1] * zC + bC[CC + 2] * YC + bC[CC + 3] * NC)
        }
        let cD = .6 - pC * pC - CD * CD - DD * DD - lD * lD;
        if (cD < 0) hC = 0;
        else {
          const CC = aC[oD + 1 + aC[aD + 1 + aC[PD + 1 + aC[AD + 1]]]] % 32 * 4;
          cD *= cD, hC = cD * cD * (bC[CC] * pC + bC[CC + 1] * CD + bC[CC + 2] * DD + bC[CC + 3] * lD)
        }
        return 27 * (PC + AC + vC + cC + hC)
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);