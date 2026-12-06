export const id = 178;
export const ids = [178];
export const modules = {
  10026: (ss, Cs) => {
    var ts = "trophy",
      ks = [127942],
      os = "f091",
      Es = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l64 0 0-73.1c-16-7.7-35.9-22-55.3-48.3-18.4-4.8-38.4-12.1-57.9-23.1-54.1-30.3-102.9-87.4-109.9-189.9-1.9-28.1 21-49.7 47.1-49.7l49.6 0c-.3-5.2-.5-10.4-.7-15.8-1-26.5 20.6-48.2 47.1-48.2zM101.5 112l-52.4 0c6.2 84.7 45.1 127.1 85.2 149.6-14.4-37.3-26.3-86-32.8-149.6zM380 256.8c40.5-23.8 77.1-66.1 83.3-144.8L411 112c-6.2 60.9-17.4 108.2-31 144.8z";
    Cs.c = {
      prefix: "fas",
      iconName: ts,
      icon: [512, 512, ks, os, Es]
    }, Cs.d = Cs.c
  },
  42950: (ss, Cs, ts) => {
    ss.exports = os;
    var ks = ts(416);

    function os(ss, Cs) {
      if (!(this instanceof os)) return new os(ss, Cs);
      var ts = ks.create();
      ks.add(ts, ss, Cs), this.base = ks.min(ks.create(), ss, ts), this.vec = ks.clone(Cs), this.max = ks.max(ks.create(), ss, ts), this.mag = ks.length(this.vec)
    }
    var Es = os.prototype;
    Es.width = function() {
      return this.vec[0]
    }, Es.height = function() {
      return this.vec[1]
    }, Es.depth = function() {
      return this.vec[2]
    }, Es.x0 = function() {
      return this.base[0]
    }, Es.y0 = function() {
      return this.base[1]
    }, Es.z0 = function() {
      return this.base[2]
    }, Es.x1 = function() {
      return this.max[0]
    }, Es.y1 = function() {
      return this.max[1]
    }, Es.z1 = function() {
      return this.max[2]
    }, Es.translate = function(ss) {
      return ks.add(this.max, this.max, ss), ks.add(this.base, this.base, ss), this
    }, Es.setPosition = function(ss) {
      return ks.add(this.max, ss, this.vec), ks.copy(this.base, ss), this
    }, Es.expand = function(ss) {
      var Cs = ks.create(),
        ts = ks.create();
      return ks.max(Cs, ss.max, this.max), ks.min(ts, ss.base, this.base), ks.subtract(Cs, Cs, ts), new os(ts, Cs)
    }, Es.intersects = function(ss) {
      return !(ss.base[0] > this.max[0]) && (!(ss.base[1] > this.max[1]) && (!(ss.base[2] > this.max[2]) && (!(ss.max[0] < this.base[0]) && (!(ss.max[1] < this.base[1]) && !(ss.max[2] < this.base[2])))))
    }, Es.touches = function(ss) {
      var Cs = this.union(ss);
      return null !== Cs && (0 == Cs.width() || 0 == Cs.height() || 0 == Cs.depth())
    }, Es.union = function(ss) {
      if (!this.intersects(ss)) return null;
      var Cs = Math.max(ss.base[0], this.base[0]),
        ts = Math.max(ss.base[1], this.base[1]),
        ks = Math.max(ss.base[2], this.base[2]);
      return new os([Cs, ts, ks], [Math.min(ss.max[0], this.max[0]) - Cs, Math.min(ss.max[1], this.max[1]) - ts, Math.min(ss.max[2], this.max[2]) - ks])
    }
  },
  42943: ss => {
    ss.exports = function(ss, Cs, ts, ks, os, Es) {
      var Ps = +Cs[0],
        Os = +Cs[1],
        zs = +Cs[2],
        hs = +ts[0],
        ps = +ts[1],
        xs = +ts[2],
        Ds = Math.sqrt(hs * hs + ps * ps + xs * xs);
      if (0 === Ds) throw new Error("Can't raycast along a zero vector");
      return function(ss, Cs, ts, ks, os, Es, Ps, Os, zs, hs) {
        for (var ps = 0, xs = Math.floor, Ds = 0 | xs(Cs), qs = 0 | xs(ts), fs = 0 | xs(ks), Hs = os > 0 ? 1 : -1, Ts = Es > 0 ? 1 : -1, Ms = Ps > 0 ? 1 : -1, ws = Math.abs(1 / os), Xs = Math.abs(1 / Es), As = Math.abs(1 / Ps), Ss = ws < 1 / 0 ? ws * (Hs > 0 ? Ds + 1 - Cs : Cs - Ds) : 1 / 0, us = Xs < 1 / 0 ? Xs * (Ts > 0 ? qs + 1 - ts : ts - qs) : 1 / 0, ns = As < 1 / 0 ? As * (Ms > 0 ? fs + 1 - ks : ks - fs) : 1 / 0, vs = -1; ps <= Os;) {
          var ls = ss(Ds, qs, fs);
          if (ls) return zs && (zs[0] = Cs + ps * os, zs[1] = ts + ps * Es, zs[2] = ks + ps * Ps), hs && (hs[0] = hs[1] = hs[2] = 0, 0 === vs && (hs[0] = -Hs), 1 === vs && (hs[1] = -Ts), 2 === vs && (hs[2] = -Ms)), ls;
          Ss < us ? Ss < ns ? (Ds += Hs, ps = Ss, Ss += ws, vs = 0) : (fs += Ms, ps = ns, ns += As, vs = 2) : us < ns ? (qs += Ts, ps = us, us += Xs, vs = 1) : (fs += Ms, ps = ns, ns += As, vs = 2)
        }
        return zs && (zs[0] = Cs + ps * os, zs[1] = ts + ps * Es, zs[2] = ks + ps * Ps), hs && (hs[0] = hs[1] = hs[2] = 0), 0
      }(ss, Ps, Os, zs, hs /= Ds, ps /= Ds, xs /= Ds, ks = "undefined" === typeof ks ? 64 : +ks, os, Es)
    }
  },
  42277: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Os,
      f: () => Es
    });
    var ks = ts(3226);
    let os = null;

    function Es(ss) {
      return null !== os && ss === os
    }

    function Ps() {
      this.Hss = !1, this.stopPropagation = !1, this.Tss = !1, this.disabled = !1
    }
    class Os {
      constructor(ss, Cs) {
        this.version = "0.7.0";
        var ts = Object.assign({}, new Ps, Cs || {});
        this.element = ss || document, this.Hss = !!ts.Hss, this.stopPropagation = !!ts.stopPropagation, this.Tss = !!ts.Tss, this.disabled = !!ts.disabled, this.filterEvents = (ss, Cs) => !0, this.ignoreEvent = ss => !1, this.down = new ks.EventEmitter, this.up = new ks.EventEmitter, this.state = {}, this.Mss = {
          dx: 0,
          dy: 0,
          Nos: 0,
          jos: 0,
          sEs: 0
        }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
          lastX: 0,
          lastY: 0,
          currID: null
        }, "loading" !== document.readyState ? hs(this) : document.addEventListener("DOMContentLoaded", (ss => {
          hs(this)
        }), {
          once: !0
        })
      }
      bind(ss) {
        for (var Cs = arguments.length, ts = new Array(Cs > 1 ? Cs - 1 : 0), ks = 1; ks < Cs; ks++) ts[ks - 1] = arguments[ks];
        ts.forEach((Cs => {
          var ts = this._keyBindmap[Cs] || [];
          ts.includes(ss) || (ts.push(ss), this._keyBindmap[Cs] = ts)
        })), this.state[ss] = !!this.state[ss], this.pressCount[ss] = this.pressCount[ss] || 0, this.releaseCount[ss] = this.releaseCount[ss] || 0
      }
      unbind(ss) {
        for (var Cs in this._keyBindmap) {
          var ts = this._keyBindmap[Cs],
            ks = ts.indexOf(ss);
          ks > -1 && ts.splice(ks, 1)
        }
      }
      getBindings() {
        var ss = {};
        for (var Cs in this._keyBindmap) {
          this._keyBindmap[Cs].forEach((ts => {
            ss[ts] = ss[ts] || [], ss[ts].push(Cs)
          }))
        }
        return ss
      }
      kD() {
        zs(this.Mss), zs(this.pressCount), zs(this.releaseCount)
      }
    }

    function zs(ss) {
      for (var Cs in ss) ss[Cs] = 0
    }

    function hs(ss) {
      window.addEventListener("keydown", Ts.bind(null, ss, !0), !1), window.addEventListener("keyup", Ts.bind(null, ss, !1), !1);
      var Cs = {
        passive: !0
      };
      ss.element.addEventListener("touchstart", qs.bind(void 0, ss), {
        passive: !1
      }), ss.element.addEventListener("touchend", Hs.bind(void 0, ss), Cs), ss.element.addEventListener("mousedown", Ms.bind(null, ss, !0), Cs), window.document.addEventListener("mouseup", Ms.bind(null, ss, !1), Cs), ss.element.addEventListener("touchmove", ws.bind(null, ss), Cs), ss.element.addEventListener("mousemove", ws.bind(null, ss), Cs), window.PointerEvent, ss.element.addEventListener("wheel", Xs.bind(null, ss), Cs), ss.element.addEventListener("contextmenu", As.bind(null, ss), !1), window.addEventListener("blur", ns.bind(null, ss), !1)
    }
    var ps = 0,
      xs = 0,
      Ds = null;

    function qs(ss, Cs) {
      Cs.preventDefault(), fs(Cs)
    }

    function fs(ss) {
      let Cs = !1;
      for (let ts = 0; ts < ss.touches.length; ++ts)
        if (ss.touches[ts].identifier === Ds) {
          Cs = !0;
          break
        } if (!Cs) {
        const Cs = ss.changedTouches[0];
        ps = Cs.clientX, xs = Cs.clientY, Ds = Cs.identifier
      }
    }

    function Hs(ss, Cs) {
      for (var ts = Cs.changedTouches, ks = 0; ks < ts.length; ++ks) ts[ks].identifier === Ds && (Ds = null)
    }

    function Ts(ss, Cs, ts) {
      if (!ss.ignoreEvent(ts)) try {
        vs(ss, ts), Cs && ts.isTrusted && !ts.repeat && ss._keyStates[ts.code] && ls(ss, ts.code)
      } finally {
        Vs(ts.code, Cs, ss, ts)
      }
    }

    function Ms(ss, Cs, ts) {
      if (!ss.ignoreEvent(ts)) try {
        vs(ss, ts)
      } finally {
        ! function(ss, Cs, ts) {
          if ("pointerId" in ts)
            if (Cs) {
              if (null !== ss._touches.currID) return;
              ss._touches.currID = ts.pointerId
            } else {
              if (ss._touches.currID !== ts.pointerId) return;
              ss._touches.currID = null
            } var ks = "button" in ts ? ts.button + 1 : 1;
          Vs("Mouse" + ks, Cs, ss, ts)
        }(ss, Cs, ts)
      }
    }

    function ws(ss, Cs) {
      var ts = Cs.movementX || Cs.mozMovementX || 0,
        ks = Cs.movementY || Cs.mozMovementY || 0;
      if (Cs.touches && 0 === (ts | ks)) {
        var os = function(ss) {
          fs(ss);
          for (let Cs = 0; Cs < ss.changedTouches.length; ++Cs)
            if (ss.changedTouches[Cs].identifier == Ds) {
              const ts = ss.changedTouches[Cs],
                ks = [ts.clientX - ps, ts.clientY - xs];
              return ps = ts.clientX, xs = ts.clientY, ks
            } return console.error(`Did not find touch id ${Ds}`), [0, 0]
        }(Cs);
        ts = os[0], ks = os[1]
      }
      ss.Mss.dx += ts, ss.Mss.dy += ks
    }

    function Xs(ss, Cs) {
      vs(ss, Cs);
      var ts = 1;
      switch (Cs.deltaMode) {
        case 0:
          ts = 1;
          break;
        case 1:
          ts = 12;
          break;
        case 2:
          ts = ss.element.clientHeight || window.innerHeight
      }
      ss.Mss.Nos += (Cs.deltaX || 0) * ts, ss.Mss.jos += (Cs.deltaY || 0) * ts, ss.Mss.sEs += (Cs.deltaZ || 0) * ts
    }

    function As(ss, Cs) {
      if (!ss.Tss) return Cs.preventDefault(), !1
    }
    var Ss = {
      AltLeft: "altKey",
      AltRight: "altKey",
      ControlLeft: "ctrlKey",
      ControlRight: "ctrlKey",
      ShiftLeft: "shiftKey",
      ShiftRight: "shiftKey",
      MetaLeft: "metaKey",
      MetaRight: "metaKey"
    };

    function us(ss, Cs) {
      return !!ss[Ss[Cs]] || ("AltRight" === Cs || "ControlLeft" === Cs) && "function" === typeof ss.getModifierState && !0 === ss.getModifierState("AltGraph")
    }

    function ns(ss, Cs) {
      for (var ts in ss._modifiersHeldThroughBlur = {}, Ss) ss._keyStates[ts] && (ss._modifiersHeldThroughBlur[ts] = !0);
      Cs && Cs.isTrusted && function() {
        try {
          return window.self !== window.top
        } catch (ss) {
          return !0
        }
      }() && (clearTimeout(ss._blurRelease), ss._blurRelease = setTimeout((function() {
        if (!document.hasFocus())
          for (var Cs in ss._modifiersHeldThroughBlur = {}, ss._keyStates) ss._keyStates[Cs] && !/^Mouse\d/.test(Cs) && ls(ss, Cs)
      }), 0))
    }

    function vs(ss, Cs) {
      var ts = ss._modifiersHeldThroughBlur;
      if (ts && Cs.isTrusted && document.hasFocus())
        for (var ks in ts) delete ts[ks], ss._keyStates[ks] && ks !== Cs.code && (us(Cs, ks) || ls(ss, ks))
    }

    function ls(ss, Cs) {
      const ts = {
          code: Cs,
          preventDefault: () => {},
          stopPropagation: () => {}
        },
        ks = os;
      os = ts;
      try {
        Vs(Cs, !1, ss, ts)
      } finally {
        os = ks
      }
    }

    function Vs(ss, Cs, ts, ks) {
      var os = ts._keyBindmap[ss];
      os && (Gs(ts._keyStates[ss], Cs) && (ts._keyStates[ss] = Cs, os.forEach((ss => {
        (!ts.filterEvents || ts.filterEvents(ks, ss)) && function(ss, Cs, ts, ks) {
          var os = Cs ? ts.pressCount : ts.releaseCount;
          os[ss] = (os[ss] || 0) + 1;
          var Es = ts._bindPressCount[ss] || 0;
          (Es += Cs ? 1 : -1) < 0 && (Es = 0);
          ts._bindPressCount[ss] = Es;
          var Ps = ts.state[ss];
          if (Gs(Ps, Es)) {
            ts.state[ss] = Es > 0;
            var Os = Cs ? ts.down : ts.up;
            ts.disabled || Os.emit(ss, ks)
          }
        }(ss, Cs, ts, ks)
      }))), "button" in ks || (ts.Hss && !ks.defaultPrevented && ks.preventDefault(), ts.stopPropagation && ks.stopPropagation()))
    }

    function Gs(ss, Cs) {
      return ss ? !Cs : Cs
    }
  },
  42927: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks
    });
    class ks {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
        this.y_ = !1, this.i_ = !1, this.zM = 30, this.v_ = 0, this.r_ = 100, this.bM = !1, this.fullscreen = !1, this.VV = function(ss) {}, this.Q_ = function(ss, Cs, ts) {}, this.PD = function() {}, this.lV = function() {}, this.J_ = function() {}, this.onFullscreenChanged = function() {}, this.onPointerLockError = function(ss) {}, this._data = new os(Cs),
          function(ss) {
            if ("loading" === document.readyState) {
              var Cs = () => {
                document.removeEventListener("readystatechange", Cs), ss()
              };
              document.addEventListener("readystatechange", Cs)
            } else setTimeout(ss, 0)
          }((() => {
            ! function(ss) {
              var Cs = ss._data,
                ts = Cs.nowObject.now();
              Cs.lastTickStarted = ts, Cs.lastFrameStarted = ts, Cs.lastRenderStarted = ts, Cs.frameCB = () => function(ss) {
                var Cs = ss._data;
                requestAnimationFrame(Cs.frameCB), Os(ss);
                var ts = Cs.nowObject.now(),
                  ks = ts - Cs.lastFrameStarted;
                if (Cs.lastFrameStarted = ts, ss.v_ > 0) {
                  Cs.renderAccum += ks;
                  var os = 1e3 / ss.v_;
                  if (Cs.renderAccum < os) return;
                  Cs.renderAccum -= os, Cs.renderAccum > os && (Cs.renderAccum = os)
                }
                var Es = ts - Cs.lastRenderStarted;
                Cs.lastRenderStarted = ts;
                var Ps = 1e3 / ss.zM,
                  zs = (ts - Cs.lastTickStarted) / Ps;
                zs < 0 && (zs = 0);
                ss.Q_(Es, zs, Ps), setTimeout(Os, 0, ss, !0)
              }(ss), Cs.intervalCB = () => Os(ss), requestAnimationFrame(Cs.frameCB), Cs.pollTime > 0 && (Cs.intervalID = setInterval(Cs.intervalCB, Math.max(Cs.pollTime, 1e3 / ss.zM / 2)))
            }(this),
            function(ss, Cs) {
              if (!Cs) return;
              var ts = !1,
                ks = !1,
                os = ss => {
                  if (!!ss !== (ts = Cs === document.pointerLockElement))
                    if (ss) {
                      var ks = Cs.requestPointerLock();
                      ks && ks.catch && ks.catch((ss => {}))
                    } else document.exitPointerLock()
                },
                Es = ss => {
                  !!ss !== (ks = Cs === document.fullscreenElement) && (ss ? Cs.requestFullscreen ? Cs.requestFullscreen() : Cs.webkitRequestFullscreen && Cs.webkitRequestFullscreen() : document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen && document.webkitExitFullscreen())
                };
              document.addEventListener("pointerlockchange", (ks => {
                ts = Cs === document.pointerLockElement, ss.J_(ts)
              })), document.addEventListener("fullscreenchange", (ts => {
                ks = Cs === document.fullscreenElement, ss.onFullscreenChanged(ks)
              })), document.addEventListener("pointerlockerror", (ks => {
                ts = Cs === document.pointerLockElement, ss.onPointerLockError(ks)
              })), Object.defineProperty(ss, "bM", {
                get: () => ts,
                set: os
              }), Object.defineProperty(ss, "fullscreen", {
                get: () => ks,
                set: Es
              }), Cs.addEventListener("click", (Cs => {
                ss.y_ && os(!0), ss.i_ && Es(!0)
              }));
              var Ps = () => ss.lV();
              if (window.ResizeObserver) {
                new ResizeObserver(Ps).observe(Cs)
              } else window.addEventListener("resize", Ps)
            }(this, ss), this.PD()
          }))
      }
    }

    function os() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      this.nowObject = performance || Date, this.pollTime = ss, this.renderAccum = 0, this.lastTickStarted = 0, this.lastFrameStarted = 0, this.lastRenderStarted = 0, this.avgTickTime = 2, this.frameCB = null, this.intervalCB = null, this.intervalID = -1
    }
    var Es = 3,
      Ps = 20;

    function Os(ss) {
      for (var Cs = ss._data, ts = 1e3 / ss.zM, ks = Cs.nowObject.now() + Ps, os = 0; Cs.nowObject.now() >= Cs.lastTickStarted + ts && Cs.nowObject.now() < ks && ++os <= Es;) ss.VV(ts), Cs.lastTickStarted += ts;
      var Os = 5 * (ts + 5),
        zs = Cs.nowObject.now();
      if (zs - Cs.lastTickStarted > Os)
        for (; zs >= Cs.lastTickStarted + ts;) Cs.lastTickStarted += ts
    }
  },
  42167: (ss, Cs, ts) => {
    function ks(ss, Cs, ts, ks, os) {
      var Es = {};
      return Object.keys(ks).forEach((function(ss) {
        Es[ss] = ks[ss]
      })), Es.enumerable = !!Es.enumerable, Es.configurable = !!Es.configurable, ("value" in Es || Es.initializer) && (Es.writable = !0), Es = ts.slice().reverse().reduce((function(ts, ks) {
        return ks(ss, Cs, ts) || ts
      }), Es), os && void 0 !== Es.initializer && (Es.value = Es.initializer ? Es.initializer.call(os) : void 0, Es.initializer = void 0), void 0 === Es.initializer && (Object.defineProperty(ss, Cs, Es), Es = null), Es
    }
    ts.d(Cs, {
      c: () => ks
    })
  },
  42163: (ss, Cs, ts) => {
    function ks(ss, Cs, ts, ks) {
      ts && Object.defineProperty(ss, Cs, {
        enumerable: ts.enumerable,
        configurable: ts.configurable,
        writable: ts.writable,
        value: ts.initializer ? ts.initializer.call(ks) : void 0
      })
    }
    ts.d(Cs, {
      b: () => ks
    })
  },
  41868: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es
    });
    var ks = ts(41872);
    const os = (ss, Cs, ts) => ss ? ss.getClassName && "Mesh" === ss.getClassName() ? null : !ss.getClassName || "SubMesh" !== ss.getClassName() && "PhysicsBody" !== ss.getClassName() ? ss.clone ? ss.clone() : Array.isArray(ss) ? ss.slice() : ts && "object" === typeof ss ? {
      ...ss
    } : null : ss.clone(Cs) : null;
    class Es {
      static DeepCopy(ss, Cs, ts, Es) {
        let Ps = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Os = function(ss) {
          const Cs = [];
          do {
            const ts = Object.getOwnPropertyNames(ss);
            for (const ss of ts) - 1 === Cs.indexOf(ss) && Cs.push(ss)
          } while (ss = Object.getPrototypeOf(ss));
          return Cs
        }(ss);
        for (const hs of Os) {
          if ("_" === hs[0] && (!Es || -1 === Es.indexOf(hs))) continue;
          if (hs.endsWith("Observable")) continue;
          if (ts && -1 !== ts.indexOf(hs)) continue;
          const Os = ss[hs],
            ps = typeof Os;
          if ("function" !== ps) try {
            if ("object" === ps)
              if (Os instanceof Uint8Array) Cs[hs] = Uint8Array.from(Os);
              else if (Os instanceof Array) {
              if (Cs[hs] = [], Os.length > 0)
                if ("object" == typeof Os[0])
                  for (let ss = 0; ss < Os.length; ss++) {
                    const ts = os(Os[ss], Cs, Ps); - 1 === Cs[hs].indexOf(ts) && Cs[hs].push(ts)
                  } else Cs[hs] = Os.slice(0)
            } else Cs[hs] = os(Os, Cs, Ps);
            else Cs[hs] = Os
          } catch (zs) {
            ks.e.Warn(zs.message)
          }
        }
      }
    }
  },
  41907: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => os,
      g: () => Es,
      j: () => Ps,
      m: () => Os
    });
    var ks = ts(40282);
    class os {
      constructor(ss, Cs, ts) {
        this.gradient = ss, this.color1 = Cs, this.color2 = ts
      }
      getColorToRef(ss) {
        this.color2 ? ks.f.LerpToRef(this.color1, this.color2, Math.random(), ss) : ss.UW(this.color1)
      }
    }
    class Es {
      constructor(ss, Cs) {
        this.gradient = ss, this.color = Cs
      }
    }
    class Ps {
      constructor(ss, Cs, ts) {
        this.gradient = ss, this.factor1 = Cs, this.factor2 = ts
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class Os {
      static GetCurrentGradient(ss, Cs, ts) {
        if (Cs[0].gradient > ss) return void ts(Cs[0], Cs[0], 1);
        for (let os = 0; os < Cs.length - 1; os++) {
          const ks = Cs[os],
            Es = Cs[os + 1];
          if (ss >= ks.gradient && ss <= Es.gradient) {
            return void ts(ks, Es, (ss - ks.gradient) / (Es.gradient - ks.gradient))
          }
        }
        const ks = Cs.length - 1;
        ts(Cs[ks], Cs[ks], 1)
      }
    }
  },
  41872: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks
    });
    class ks {
      static _CheckLimit(ss, Cs) {
        let ts = ks._LogLimitOutputs[ss];
        return ts ? ts.current++ : (ts = {
          limit: Cs,
          current: 1
        }, ks._LogLimitOutputs[ss] = ts), ts.current <= ts.limit
      }
      static _GenerateLimitMessage(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const ts = ks._LogLimitOutputs[ss];
        if (!ts || !ks.MessageLimitReached) return;
        const os = this._Levels[Cs];
        ts.current === ts.limit && ks[os.name](ks.MessageLimitReached.replace(/%LIMIT%/g, "" + ts.limit).replace(/%TYPE%/g, os.name ?? ""))
      }
      static _AddLogEntry(ss) {
        ks._LogCache = ss + ks._LogCache, ks.OnNewCacheEntry && ks.OnNewCacheEntry(ss)
      }
      static _FormatMessage(ss) {
        const Cs = ss => ss < 10 ? "0" + ss : "" + ss,
          ts = new Date;
        return "[" + Cs(ts.getHours()) + ":" + Cs(ts.getMinutes()) + ":" + Cs(ts.getSeconds()) + "]: " + ss
      }
      static _LogDisabled(ss, Cs) {}
      static _LogEnabled() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Cs = arguments.length > 1 ? arguments[1] : void 0,
          ts = arguments.length > 2 ? arguments[2] : void 0;
        const os = Array.isArray(Cs) ? Cs[0] : Cs;
        if (void 0 !== ts && !ks._CheckLimit(os, ts)) return;
        const Es = ks._FormatMessage(os),
          Ps = this._Levels[ss],
          Os = Array.isArray(Cs) ? Cs.slice(1) : [];
        Ps.logFunc && Ps.logFunc("BJS - " + Es, ...Os);
        const zs = `<div style='color:${Ps.color}'>${Es}</div><br>`;
        ks._AddLogEntry(zs), ks._GenerateLimitMessage(os, ss)
      }
      static get LogCache() {
        return ks._LogCache
      }
      static ClearLogCache() {
        ks._LogCache = "", ks._LogLimitOutputs = {}, ks.errorsCount = 0
      }
      static set LogLevels(ss) {
        ks.Log = ks._LogDisabled, ks.Warn = ks._LogDisabled, ks.Error = ks._LogDisabled;
        const Cs = [ks.MessageLogLevel, ks.WarningLogLevel, ks.ErrorLogLevel];
        for (const ts of Cs)
          if ((ss & ts) === ts) {
            const ss = this._Levels[ts];
            ks[ss.name] = ks._LogEnabled.bind(ks, ts)
          }
      }
    }
    ks.NoneLogLevel = 0, ks.MessageLogLevel = 1, ks.WarningLogLevel = 2, ks.ErrorLogLevel = 4, ks.AllLogLevel = 7, ks.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", ks._LogCache = "", ks._LogLimitOutputs = {}, ks._Levels = [{}, {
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
    }], ks.errorsCount = 0, ks.Log = ks._LogEnabled.bind(ks, ks.MessageLogLevel), ks.Warn = ks._LogEnabled.bind(ks, ks.WarningLogLevel), ks.Error = ks._LogEnabled.bind(ks, ks.ErrorLogLevel)
  },
  41910: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ps
    });
    var ks = ts(40170),
      os = ts(40206),
      Es = ts(41868);
    class Ps {
      constructor() {
        this.direction1 = new ks.r(0, 1, 0), this.direction2 = new ks.r(0, 1, 0), this.minEmitBox = new ks.r(-.5, -.5, -.5), this.maxEmitBox = new ks.r(.5, .5, .5)
      }
      startDirectionFunction(ss, Cs, ts, Es) {
        const Ps = (0, os.RandomRange)(this.direction1.x, this.direction2.x),
          Os = (0, os.RandomRange)(this.direction1.y, this.direction2.y),
          zs = (0, os.RandomRange)(this.direction1.z, this.direction2.z);
        if (Es) return Cs.x = Ps, Cs.y = Os, void(Cs.z = zs);
        ks.r.TransformNormalFromFloatsToRef(Ps, Os, zs, ss, Cs)
      }
      startPositionFunction(ss, Cs, ts, Es) {
        const Ps = (0, os.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          Os = (0, os.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          zs = (0, os.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (Es) return Cs.x = Ps, Cs.y = Os, void(Cs.z = zs);
        ks.r.TransformCoordinatesFromFloatsToRef(Ps, Os, zs, ss, Cs)
      }
      clone() {
        const ss = new Ps;
        return Es.c.DeepCopy(this, ss), ss
      }
      applyToShader(ss) {
        ss.setVector3("direction1", this.direction1), ss.setVector3("direction2", this.direction2), ss.setVector3("minEmitBox", this.minEmitBox), ss.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(ss) {
        ss.addUniform("direction1", 3), ss.addUniform("direction2", 3), ss.addUniform("minEmitBox", 3), ss.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const ss = {};
        return ss.type = this.getClassName(), ss.direction1 = this.direction1.xOs(), ss.direction2 = this.direction2.xOs(), ss.minEmitBox = this.minEmitBox.xOs(), ss.maxEmitBox = this.maxEmitBox.xOs(), ss
      }
      parse(ss) {
        ks.r.FromArrayToRef(ss.direction1, 0, this.direction1), ks.r.FromArrayToRef(ss.direction2, 0, this.direction2), ks.r.FromArrayToRef(ss.minEmitBox, 0, this.minEmitBox), ks.r.FromArrayToRef(ss.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  41863: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os,
      h: () => Ps
    });
    var ks = ts(40170),
      os = ts(40206),
      Es = ts(41868);
    class Ps {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = ss, this.height = Cs, this.radiusRange = ts, this.directionRandomizer = os, this._tempVector = ks.r.Zero()
      }
      startDirectionFunction(ss, Cs, ts, Es, Ps) {
        ts.position.subtractToRef(ss.getTranslation(), this._tempVector), this._tempVector.normalize(), ks.r.TransformNormalToRef(this._tempVector, Ps, this._tempVector);
        const Os = (0, os.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let zs = Math.atan2(this._tempVector.x, this._tempVector.z);
        zs += (0, os.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = Os, this._tempVector.x = Math.sin(zs), this._tempVector.z = Math.cos(zs), this._tempVector.normalize(), Es ? Cs.UW(this._tempVector) : ks.r.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, ss, Cs)
      }
      startPositionFunction(ss, Cs, ts, Es) {
        const Ps = (0, os.RandomRange)(-this.height / 2, this.height / 2),
          Os = (0, os.RandomRange)(0, 2 * Math.PI),
          zs = (0, os.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          hs = Math.sqrt(zs) * this.radius,
          ps = hs * Math.cos(Os),
          xs = hs * Math.sin(Os);
        Es ? Cs.Bks(ps, Ps, xs) : ks.r.TransformCoordinatesFromFloatsToRef(ps, Ps, xs, ss, Cs)
      }
      clone() {
        const ss = new Ps(this.radius, this.directionRandomizer);
        return Es.c.DeepCopy(this, ss), ss
      }
      applyToShader(ss) {
        ss.setFloat("radius", this.radius), ss.setFloat("height", this.height), ss.setFloat("radiusRange", this.radiusRange), ss.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(ss) {
        ss.addUniform("radius", 1), ss.addUniform("height", 1), ss.addUniform("radiusRange", 1), ss.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const ss = {};
        return ss.type = this.getClassName(), ss.radius = this.radius, ss.height = this.height, ss.radiusRange = this.radiusRange, ss.directionRandomizer = this.directionRandomizer, ss
      }
      parse(ss) {
        this.radius = ss.radius, this.height = ss.height, this.radiusRange = ss.radiusRange, this.directionRandomizer = ss.directionRandomizer
      }
    }
    class Os extends Ps {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          os = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new ks.r(0, 1, 0),
          Es = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new ks.r(0, 1, 0);
        super(ss, Cs, ts), this.direction1 = os, this.direction2 = Es
      }
      startDirectionFunction(ss, Cs, ts, Es) {
        const Ps = (0, os.RandomRange)(this.direction1.x, this.direction2.x),
          Os = (0, os.RandomRange)(this.direction1.y, this.direction2.y),
          zs = (0, os.RandomRange)(this.direction1.z, this.direction2.z);
        Es ? Cs.Bks(Ps, Os, zs) : ks.r.TransformNormalFromFloatsToRef(Ps, Os, zs, ss, Cs)
      }
      clone() {
        const ss = new Os(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return Es.c.DeepCopy(this, ss), ss
      }
      applyToShader(ss) {
        ss.setFloat("radius", this.radius), ss.setFloat("height", this.height), ss.setFloat("radiusRange", this.radiusRange), ss.setVector3("direction1", this.direction1), ss.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(ss) {
        ss.addUniform("radius", 1), ss.addUniform("height", 1), ss.addUniform("radiusRange", 1), ss.addUniform("direction1", 3), ss.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const ss = super.serialize();
        return ss.direction1 = this.direction1.xOs(), ss.direction2 = this.direction2.xOs(), ss
      }
      parse(ss) {
        super.parse(ss), ks.r.FromArrayToRef(ss.direction1, 0, this.direction1), ks.r.FromArrayToRef(ss.direction2, 0, this.direction2)
      }
    }
  },
  41981: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => xs
    });
    const ks = .5 * (Math.sqrt(3) - 1),
      os = (3 - Math.sqrt(3)) / 6,
      Es = 1 / 3,
      Ps = 1 / 6,
      Os = (Math.sqrt(5) - 1) / 4,
      zs = (5 - Math.sqrt(5)) / 20,
      hs = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
      ps = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
    const xs = class {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        const Cs = "function" == typeof ss ? ss : function(ss) {
          let Cs = 0,
            ts = 0,
            ks = 0,
            os = 1;
          const Es = function() {
            let ss = 4022871197;
            return function(Cs) {
              Cs = Cs.toString();
              for (let ts = 0; ts < Cs.length; ts++) {
                ss += Cs.charCodeAt(ts);
                let ks = .02519603282416938 * ss;
                ss = ks >>> 0, ks -= ss, ks *= ss, ss = ks >>> 0, ks -= ss, ss += 4294967296 * ks
              }
              return 2.3283064365386963e-10 * (ss >>> 0)
            }
          }();
          Cs = Es(" "), ts = Es(" "), ks = Es(" "), Cs -= Es(ss), Cs < 0 && (Cs += 1);
          ts -= Es(ss), ts < 0 && (ts += 1);
          ks -= Es(ss), ks < 0 && (ks += 1);
          return function() {
            const ss = 2091639 * Cs + 2.3283064365386963e-10 * os;
            return Cs = ts, ts = ks, ks = ss - (os = 0 | ss)
          }
        }(ss);
        this.p = function(ss) {
          const Cs = new Uint8Array(256);
          for (let ts = 0; ts < 256; ts++) Cs[ts] = ts;
          for (let ts = 0; ts < 255; ts++) {
            const ks = ts + ~~(ss() * (256 - ts)),
              os = Cs[ts];
            Cs[ts] = Cs[ks], Cs[ks] = os
          }
          return Cs
        }(Cs), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
        for (let ts = 0; ts < 512; ts++) this.perm[ts] = this.p[255 & ts], this.permMod12[ts] = this.perm[ts] % 12
      }
      noise2D(ss, Cs) {
        const ts = this.permMod12,
          Es = this.perm;
        let Ps = 0,
          Os = 0,
          zs = 0;
        const ps = (ss + Cs) * ks,
          xs = Math.floor(ss + ps),
          Ds = Math.floor(Cs + ps),
          qs = (xs + Ds) * os,
          fs = ss - (xs - qs),
          Hs = Cs - (Ds - qs);
        let Ts, Ms;
        fs > Hs ? (Ts = 1, Ms = 0) : (Ts = 0, Ms = 1);
        const ws = fs - Ts + os,
          Xs = Hs - Ms + os,
          As = fs - 1 + 2 * os,
          Ss = Hs - 1 + 2 * os,
          us = 255 & xs,
          ns = 255 & Ds;
        let vs = .5 - fs * fs - Hs * Hs;
        if (vs >= 0) {
          const ss = 3 * ts[us + Es[ns]];
          vs *= vs, Ps = vs * vs * (hs[ss] * fs + hs[ss + 1] * Hs)
        }
        let ls = .5 - ws * ws - Xs * Xs;
        if (ls >= 0) {
          const ss = 3 * ts[us + Ts + Es[ns + Ms]];
          ls *= ls, Os = ls * ls * (hs[ss] * ws + hs[ss + 1] * Xs)
        }
        let Vs = .5 - As * As - Ss * Ss;
        if (Vs >= 0) {
          const ss = 3 * ts[us + 1 + Es[ns + 1]];
          Vs *= Vs, zs = Vs * Vs * (hs[ss] * As + hs[ss + 1] * Ss)
        }
        return 70 * (Ps + Os + zs)
      }
      noise3D(ss, Cs, ts) {
        const ks = this.permMod12,
          os = this.perm;
        let Os, zs, ps, xs;
        const Ds = (ss + Cs + ts) * Es,
          qs = Math.floor(ss + Ds),
          fs = Math.floor(Cs + Ds),
          Hs = Math.floor(ts + Ds),
          Ts = (qs + fs + Hs) * Ps,
          Ms = ss - (qs - Ts),
          ws = Cs - (fs - Ts),
          Xs = ts - (Hs - Ts);
        let As, Ss, us, ns, vs, ls;
        Ms >= ws ? ws >= Xs ? (As = 1, Ss = 0, us = 0, ns = 1, vs = 1, ls = 0) : Ms >= Xs ? (As = 1, Ss = 0, us = 0, ns = 1, vs = 0, ls = 1) : (As = 0, Ss = 0, us = 1, ns = 1, vs = 0, ls = 1) : ws < Xs ? (As = 0, Ss = 0, us = 1, ns = 0, vs = 1, ls = 1) : Ms < Xs ? (As = 0, Ss = 1, us = 0, ns = 0, vs = 1, ls = 1) : (As = 0, Ss = 1, us = 0, ns = 1, vs = 1, ls = 0);
        const Vs = Ms - As + Ps,
          Gs = ws - Ss + Ps,
          as = Xs - us + Ps,
          Fs = Ms - ns + 2 * Ps,
          Bs = ws - vs + 2 * Ps,
          bs = Xs - ls + 2 * Ps,
          cs = Ms - 1 + .5,
          Ks = ws - 1 + .5,
          Rs = Xs - 1 + .5,
          Ls = 255 & qs,
          gs = 255 & fs,
          Us = 255 & Hs;
        let ys = .6 - Ms * Ms - ws * ws - Xs * Xs;
        if (ys < 0) Os = 0;
        else {
          const ss = 3 * ks[Ls + os[gs + os[Us]]];
          ys *= ys, Os = ys * ys * (hs[ss] * Ms + hs[ss + 1] * ws + hs[ss + 2] * Xs)
        }
        let Ws = .6 - Vs * Vs - Gs * Gs - as * as;
        if (Ws < 0) zs = 0;
        else {
          const ss = 3 * ks[Ls + As + os[gs + Ss + os[Us + us]]];
          Ws *= Ws, zs = Ws * Ws * (hs[ss] * Vs + hs[ss + 1] * Gs + hs[ss + 2] * as)
        }
        let is = .6 - Fs * Fs - Bs * Bs - bs * bs;
        if (is < 0) ps = 0;
        else {
          const ss = 3 * ks[Ls + ns + os[gs + vs + os[Us + ls]]];
          is *= is, ps = is * is * (hs[ss] * Fs + hs[ss + 1] * Bs + hs[ss + 2] * bs)
        }
        let rs = .6 - cs * cs - Ks * Ks - Rs * Rs;
        if (rs < 0) xs = 0;
        else {
          const ss = 3 * ks[Ls + 1 + os[gs + 1 + os[Us + 1]]];
          rs *= rs, xs = rs * rs * (hs[ss] * cs + hs[ss + 1] * Ks + hs[ss + 2] * Rs)
        }
        return 32 * (Os + zs + ps + xs)
      }
      noise4D(ss, Cs, ts, ks) {
        const os = this.perm;
        let Es, Ps, hs, xs, Ds;
        const qs = (ss + Cs + ts + ks) * Os,
          fs = Math.floor(ss + qs),
          Hs = Math.floor(Cs + qs),
          Ts = Math.floor(ts + qs),
          Ms = Math.floor(ks + qs),
          ws = (fs + Hs + Ts + Ms) * zs,
          Xs = ss - (fs - ws),
          As = Cs - (Hs - ws),
          Ss = ts - (Ts - ws),
          us = ks - (Ms - ws);
        let ns = 0,
          vs = 0,
          ls = 0,
          Vs = 0;
        Xs > As ? ns++ : vs++, Xs > Ss ? ns++ : ls++, Xs > us ? ns++ : Vs++, As > Ss ? vs++ : ls++, As > us ? vs++ : Vs++, Ss > us ? ls++ : Vs++;
        const Gs = ns >= 3 ? 1 : 0,
          as = vs >= 3 ? 1 : 0,
          Fs = ls >= 3 ? 1 : 0,
          Bs = Vs >= 3 ? 1 : 0,
          bs = ns >= 2 ? 1 : 0,
          cs = vs >= 2 ? 1 : 0,
          Ks = ls >= 2 ? 1 : 0,
          Rs = Vs >= 2 ? 1 : 0,
          Ls = ns >= 1 ? 1 : 0,
          gs = vs >= 1 ? 1 : 0,
          Us = ls >= 1 ? 1 : 0,
          ys = Vs >= 1 ? 1 : 0,
          Ws = Xs - Gs + zs,
          is = As - as + zs,
          rs = Ss - Fs + zs,
          Zs = us - Bs + zs,
          Qs = Xs - bs + 2 * zs,
          Is = As - cs + 2 * zs,
          Ys = Ss - Ks + 2 * zs,
          ds = us - Rs + 2 * zs,
          es = Xs - Ls + 3 * zs,
          Ns = As - gs + 3 * zs,
          ms = Ss - Us + 3 * zs,
          sC = us - ys + 3 * zs,
          CC = Xs - 1 + 4 * zs,
          tC = As - 1 + 4 * zs,
          kC = Ss - 1 + 4 * zs,
          oC = us - 1 + 4 * zs,
          EC = 255 & fs,
          PC = 255 & Hs,
          OC = 255 & Ts,
          zC = 255 & Ms;
        let hC = .6 - Xs * Xs - As * As - Ss * Ss - us * us;
        if (hC < 0) Es = 0;
        else {
          const ss = os[EC + os[PC + os[OC + os[zC]]]] % 32 * 4;
          hC *= hC, Es = hC * hC * (ps[ss] * Xs + ps[ss + 1] * As + ps[ss + 2] * Ss + ps[ss + 3] * us)
        }
        let pC = .6 - Ws * Ws - is * is - rs * rs - Zs * Zs;
        if (pC < 0) Ps = 0;
        else {
          const ss = os[EC + Gs + os[PC + as + os[OC + Fs + os[zC + Bs]]]] % 32 * 4;
          pC *= pC, Ps = pC * pC * (ps[ss] * Ws + ps[ss + 1] * is + ps[ss + 2] * rs + ps[ss + 3] * Zs)
        }
        let xC = .6 - Qs * Qs - Is * Is - Ys * Ys - ds * ds;
        if (xC < 0) hs = 0;
        else {
          const ss = os[EC + bs + os[PC + cs + os[OC + Ks + os[zC + Rs]]]] % 32 * 4;
          xC *= xC, hs = xC * xC * (ps[ss] * Qs + ps[ss + 1] * Is + ps[ss + 2] * Ys + ps[ss + 3] * ds)
        }
        let DC = .6 - es * es - Ns * Ns - ms * ms - sC * sC;
        if (DC < 0) xs = 0;
        else {
          const ss = os[EC + Ls + os[PC + gs + os[OC + Us + os[zC + ys]]]] % 32 * 4;
          DC *= DC, xs = DC * DC * (ps[ss] * es + ps[ss + 1] * Ns + ps[ss + 2] * ms + ps[ss + 3] * sC)
        }
        let qC = .6 - CC * CC - tC * tC - kC * kC - oC * oC;
        if (qC < 0) Ds = 0;
        else {
          const ss = os[EC + 1 + os[PC + 1 + os[OC + 1 + os[zC + 1]]]] % 32 * 4;
          qC *= qC, Ds = qC * qC * (ps[ss] * CC + ps[ss + 1] * tC + ps[ss + 2] * kC + ps[ss + 3] * oC)
        }
        return 27 * (Es + Ps + hs + xs + Ds)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);