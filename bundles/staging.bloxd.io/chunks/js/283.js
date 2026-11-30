export const id = 283;
export const ids = [283];
export const modules = {
  41740: (ss, Qs, fs) => {
    ss.exports = ws;
    var Ts = fs(363);

    function ws(ss, Qs) {
      if (!(this instanceof ws)) return new ws(ss, Qs);
      var fs = Ts.create();
      Ts.add(fs, ss, Qs), this.base = Ts.min(Ts.create(), ss, fs), this.vec = Ts.clone(Qs), this.max = Ts.max(Ts.create(), ss, fs), this.mag = Ts.length(this.vec)
    }
    var Ds = ws.prototype;
    Ds.width = function() {
      return this.vec[0]
    }, Ds.height = function() {
      return this.vec[1]
    }, Ds.depth = function() {
      return this.vec[2]
    }, Ds.x0 = function() {
      return this.base[0]
    }, Ds.y0 = function() {
      return this.base[1]
    }, Ds.z0 = function() {
      return this.base[2]
    }, Ds.x1 = function() {
      return this.max[0]
    }, Ds.y1 = function() {
      return this.max[1]
    }, Ds.z1 = function() {
      return this.max[2]
    }, Ds.translate = function(ss) {
      return Ts.add(this.max, this.max, ss), Ts.add(this.base, this.base, ss), this
    }, Ds.setPosition = function(ss) {
      return Ts.add(this.max, ss, this.vec), Ts.copy(this.base, ss), this
    }, Ds.expand = function(ss) {
      var Qs = Ts.create(),
        fs = Ts.create();
      return Ts.max(Qs, ss.max, this.max), Ts.min(fs, ss.base, this.base), Ts.subtract(Qs, Qs, fs), new ws(fs, Qs)
    }, Ds.intersects = function(ss) {
      return !(ss.base[0] > this.max[0]) && (!(ss.base[1] > this.max[1]) && (!(ss.base[2] > this.max[2]) && (!(ss.max[0] < this.base[0]) && (!(ss.max[1] < this.base[1]) && !(ss.max[2] < this.base[2])))))
    }, Ds.touches = function(ss) {
      var Qs = this.union(ss);
      return null !== Qs && (0 == Qs.width() || 0 == Qs.height() || 0 == Qs.depth())
    }, Ds.union = function(ss) {
      if (!this.intersects(ss)) return null;
      var Qs = Math.max(ss.base[0], this.base[0]),
        fs = Math.max(ss.base[1], this.base[1]),
        Ts = Math.max(ss.base[2], this.base[2]);
      return new ws([Qs, fs, Ts], [Math.min(ss.max[0], this.max[0]) - Qs, Math.min(ss.max[1], this.max[1]) - fs, Math.min(ss.max[2], this.max[2]) - Ts])
    }
  },
  41731: ss => {
    ss.exports = function(ss, Qs, fs, Ts, ws, Ds) {
      var Ks = +Qs[0],
        ls = +Qs[1],
        Fs = +Qs[2],
        vs = +fs[0],
        Us = +fs[1],
        Hs = +fs[2],
        as = Math.sqrt(vs * vs + Us * Us + Hs * Hs);
      if (0 === as) throw new Error("Can't raycast along a zero vector");
      return function(ss, Qs, fs, Ts, ws, Ds, Ks, ls, Fs, vs) {
        for (var Us = 0, Hs = Math.floor, as = 0 | Hs(Qs), Bs = 0 | Hs(fs), Os = 0 | Hs(Ts), As = ws > 0 ? 1 : -1, Ms = Ds > 0 ? 1 : -1, ys = Ks > 0 ? 1 : -1, es = Math.abs(1 / ws), ns = Math.abs(1 / Ds), Ns = Math.abs(1 / Ks), cs = es < 1 / 0 ? es * (As > 0 ? as + 1 - Qs : Qs - as) : 1 / 0, Gs = ns < 1 / 0 ? ns * (Ms > 0 ? Bs + 1 - fs : fs - Bs) : 1 / 0, Cs = Ns < 1 / 0 ? Ns * (ys > 0 ? Os + 1 - Ts : Ts - Os) : 1 / 0, ks = -1; Us <= ls;) {
          var hs = ss(as, Bs, Os);
          if (hs) return Fs && (Fs[0] = Qs + Us * ws, Fs[1] = fs + Us * Ds, Fs[2] = Ts + Us * Ks), vs && (vs[0] = vs[1] = vs[2] = 0, 0 === ks && (vs[0] = -As), 1 === ks && (vs[1] = -Ms), 2 === ks && (vs[2] = -ys)), hs;
          cs < Gs ? cs < Cs ? (as += As, Us = cs, cs += es, ks = 0) : (Os += ys, Us = Cs, Cs += Ns, ks = 2) : Gs < Cs ? (Bs += Ms, Us = Gs, Gs += ns, ks = 1) : (Os += ys, Us = Cs, Cs += Ns, ks = 2)
        }
        return Fs && (Fs[0] = Qs + Us * ws, Fs[1] = fs + Us * Ds, Fs[2] = Ts + Us * Ks), vs && (vs[0] = vs[1] = vs[2] = 0), 0
      }(ss, Ks, ls, Fs, vs /= as, Us /= as, Hs /= as, Ts = "undefined" === typeof Ts ? 64 : +Ts, ws, Ds)
    }
  },
  41180: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ls,
      e: () => Ds
    });
    var Ts = fs(2915);
    let ws = null;

    function Ds(ss) {
      return null !== ws && ss === ws
    }

    function Ks() {
      this.Q_ = !1, this.stopPropagation = !1, this.f_ = !1, this.disabled = !1
    }
    class ls {
      constructor(ss, Qs) {
        this.version = "0.7.0";
        var fs = Object.assign({}, new Ks, Qs || {});
        this.element = ss || document, this.Q_ = !!fs.Q_, this.stopPropagation = !!fs.stopPropagation, this.f_ = !!fs.f_, this.disabled = !!fs.disabled, this.filterEvents = (ss, Qs) => !0, this.ignoreEvent = ss => !1, this.down = new Ts.EventEmitter, this.up = new Ts.EventEmitter, this.state = {}, this.T_ = {
          dx: 0,
          dy: 0,
          KTs: 0,
          FTs: 0,
          vTs: 0
        }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
          lastX: 0,
          lastY: 0,
          currID: null
        }, "loading" !== document.readyState ? vs(this) : document.addEventListener("DOMContentLoaded", (ss => {
          vs(this)
        }), {
          once: !0
        })
      }
      bind(ss) {
        for (var Qs = arguments.length, fs = new Array(Qs > 1 ? Qs - 1 : 0), Ts = 1; Ts < Qs; Ts++) fs[Ts - 1] = arguments[Ts];
        fs.forEach((Qs => {
          var fs = this._keyBindmap[Qs] || [];
          fs.includes(ss) || (fs.push(ss), this._keyBindmap[Qs] = fs)
        })), this.state[ss] = !!this.state[ss], this.pressCount[ss] = this.pressCount[ss] || 0, this.releaseCount[ss] = this.releaseCount[ss] || 0
      }
      unbind(ss) {
        for (var Qs in this._keyBindmap) {
          var fs = this._keyBindmap[Qs],
            Ts = fs.indexOf(ss);
          Ts > -1 && fs.splice(Ts, 1)
        }
      }
      getBindings() {
        var ss = {};
        for (var Qs in this._keyBindmap) {
          this._keyBindmap[Qs].forEach((fs => {
            ss[fs] = ss[fs] || [], ss[fs].push(Qs)
          }))
        }
        return ss
      }
      kH() {
        Fs(this.T_), Fs(this.pressCount), Fs(this.releaseCount)
      }
    }

    function Fs(ss) {
      for (var Qs in ss) ss[Qs] = 0
    }

    function vs(ss) {
      window.addEventListener("keydown", Ms.bind(null, ss, !0), !1), window.addEventListener("keyup", Ms.bind(null, ss, !1), !1);
      var Qs = {
        passive: !0
      };
      ss.element.addEventListener("touchstart", Bs.bind(void 0, ss), {
        passive: !1
      }), ss.element.addEventListener("touchend", As.bind(void 0, ss), Qs), ss.element.addEventListener("mousedown", ys.bind(null, ss, !0), Qs), window.document.addEventListener("mouseup", ys.bind(null, ss, !1), Qs), ss.element.addEventListener("touchmove", es.bind(null, ss), Qs), ss.element.addEventListener("mousemove", es.bind(null, ss), Qs), window.PointerEvent, ss.element.addEventListener("wheel", ns.bind(null, ss), Qs), ss.element.addEventListener("contextmenu", Ns.bind(null, ss), !1), window.addEventListener("blur", Cs.bind(null, ss), !1)
    }
    var Us = 0,
      Hs = 0,
      as = null;

    function Bs(ss, Qs) {
      Qs.preventDefault(), Os(Qs)
    }

    function Os(ss) {
      let Qs = !1;
      for (let fs = 0; fs < ss.touches.length; ++fs)
        if (ss.touches[fs].identifier === as) {
          Qs = !0;
          break
        } if (!Qs) {
        const Qs = ss.changedTouches[0];
        Us = Qs.clientX, Hs = Qs.clientY, as = Qs.identifier
      }
    }

    function As(ss, Qs) {
      for (var fs = Qs.changedTouches, Ts = 0; Ts < fs.length; ++Ts) fs[Ts].identifier === as && (as = null)
    }

    function Ms(ss, Qs, fs) {
      if (!ss.ignoreEvent(fs)) try {
        ks(ss, fs), Qs && fs.isTrusted && !fs.repeat && ss._keyStates[fs.code] && hs(ss, fs.code)
      } finally {
        Zs(fs.code, Qs, ss, fs)
      }
    }

    function ys(ss, Qs, fs) {
      if (!ss.ignoreEvent(fs)) try {
        ks(ss, fs)
      } finally {
        ! function(ss, Qs, fs) {
          if ("pointerId" in fs)
            if (Qs) {
              if (null !== ss._touches.currID) return;
              ss._touches.currID = fs.pointerId
            } else {
              if (ss._touches.currID !== fs.pointerId) return;
              ss._touches.currID = null
            } var Ts = "button" in fs ? fs.button + 1 : 1;
          Zs("Mouse" + Ts, Qs, ss, fs)
        }(ss, Qs, fs)
      }
    }

    function es(ss, Qs) {
      var fs = Qs.movementX || Qs.mozMovementX || 0,
        Ts = Qs.movementY || Qs.mozMovementY || 0;
      if (Qs.touches && 0 === (fs | Ts)) {
        var ws = function(ss) {
          Os(ss);
          for (let Qs = 0; Qs < ss.changedTouches.length; ++Qs)
            if (ss.changedTouches[Qs].identifier == as) {
              const fs = ss.changedTouches[Qs],
                Ts = [fs.clientX - Us, fs.clientY - Hs];
              return Us = fs.clientX, Hs = fs.clientY, Ts
            } return console.error(`Did not find touch id ${as}`), [0, 0]
        }(Qs);
        fs = ws[0], Ts = ws[1]
      }
      ss.T_.dx += fs, ss.T_.dy += Ts
    }

    function ns(ss, Qs) {
      ks(ss, Qs);
      var fs = 1;
      switch (Qs.deltaMode) {
        case 0:
          fs = 1;
          break;
        case 1:
          fs = 12;
          break;
        case 2:
          fs = ss.element.clientHeight || window.innerHeight
      }
      ss.T_.KTs += (Qs.deltaX || 0) * fs, ss.T_.FTs += (Qs.deltaY || 0) * fs, ss.T_.vTs += (Qs.deltaZ || 0) * fs
    }

    function Ns(ss, Qs) {
      if (!ss.f_) return Qs.preventDefault(), !1
    }
    var cs = {
      AltLeft: "altKey",
      AltRight: "altKey",
      ControlLeft: "ctrlKey",
      ControlRight: "ctrlKey",
      ShiftLeft: "shiftKey",
      ShiftRight: "shiftKey",
      MetaLeft: "metaKey",
      MetaRight: "metaKey"
    };

    function Gs(ss, Qs) {
      return !!ss[cs[Qs]] || ("AltRight" === Qs || "ControlLeft" === Qs) && "function" === typeof ss.getModifierState && !0 === ss.getModifierState("AltGraph")
    }

    function Cs(ss, Qs) {
      for (var fs in ss._modifiersHeldThroughBlur = {}, cs) ss._keyStates[fs] && (ss._modifiersHeldThroughBlur[fs] = !0);
      Qs && Qs.isTrusted && function() {
        try {
          return window.self !== window.top
        } catch (ss) {
          return !0
        }
      }() && (clearTimeout(ss._blurRelease), ss._blurRelease = setTimeout((function() {
        if (!document.hasFocus())
          for (var Qs in ss._modifiersHeldThroughBlur = {}, ss._keyStates) ss._keyStates[Qs] && !/^Mouse\d/.test(Qs) && hs(ss, Qs)
      }), 0))
    }

    function ks(ss, Qs) {
      var fs = ss._modifiersHeldThroughBlur;
      if (fs && Qs.isTrusted && document.hasFocus())
        for (var Ts in fs) delete fs[Ts], ss._keyStates[Ts] && Ts !== Qs.code && (Gs(Qs, Ts) || hs(ss, Ts))
    }

    function hs(ss, Qs) {
      const fs = {
          code: Qs,
          preventDefault: () => {},
          stopPropagation: () => {}
        },
        Ts = ws;
      ws = fs;
      try {
        Zs(Qs, !1, ss, fs)
      } finally {
        ws = Ts
      }
    }

    function Zs(ss, Qs, fs, Ts) {
      var ws = fs._keyBindmap[ss];
      ws && (Ls(fs._keyStates[ss], Qs) && (fs._keyStates[ss] = Qs, ws.forEach((ss => {
        (!fs.filterEvents || fs.filterEvents(Ts, ss)) && function(ss, Qs, fs, Ts) {
          var ws = Qs ? fs.pressCount : fs.releaseCount;
          ws[ss] = (ws[ss] || 0) + 1;
          var Ds = fs._bindPressCount[ss] || 0;
          (Ds += Qs ? 1 : -1) < 0 && (Ds = 0);
          fs._bindPressCount[ss] = Ds;
          var Ks = fs.state[ss];
          if (Ls(Ks, Ds)) {
            fs.state[ss] = Ds > 0;
            var ls = Qs ? fs.down : fs.up;
            fs.disabled || ls.emit(ss, Ts)
          }
        }(ss, Qs, fs, Ts)
      }))), "button" in Ts || (fs.Q_ && !Ts.defaultPrevented && Ts.preventDefault(), fs.stopPropagation && Ts.stopPropagation()))
    }

    function Ls(ss, Qs) {
      return ss ? !Qs : Qs
    }
  },
  41718: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ts
    });
    class Ts {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
        this.Yz = !1, this.TY = !1, this.qM = 30, this.kE = 0, this.lY = 100, this.SM = !1, this.fullscreen = !1, this.iN = function(ss) {}, this.FY = function(ss, Qs, fs) {}, this.dH = function() {}, this.hN = function() {}, this.vY = function() {}, this.onFullscreenChanged = function() {}, this.onPointerLockError = function(ss) {}, this._data = new ws(Qs),
          function(ss) {
            if ("loading" === document.readyState) {
              var Qs = () => {
                document.removeEventListener("readystatechange", Qs), ss()
              };
              document.addEventListener("readystatechange", Qs)
            } else setTimeout(ss, 0)
          }((() => {
            ! function(ss) {
              var Qs = ss._data,
                fs = Qs.nowObject.now();
              Qs.lastTickStarted = fs, Qs.lastFrameStarted = fs, Qs.lastRenderStarted = fs, Qs.frameCB = () => function(ss) {
                var Qs = ss._data;
                requestAnimationFrame(Qs.frameCB), ls(ss);
                var fs = Qs.nowObject.now(),
                  Ts = fs - Qs.lastFrameStarted;
                if (Qs.lastFrameStarted = fs, ss.kE > 0) {
                  Qs.renderAccum += Ts;
                  var ws = 1e3 / ss.kE;
                  if (Qs.renderAccum < ws) return;
                  Qs.renderAccum -= ws, Qs.renderAccum > ws && (Qs.renderAccum = ws)
                }
                var Ds = fs - Qs.lastRenderStarted;
                Qs.lastRenderStarted = fs;
                var Ks = 1e3 / ss.qM,
                  Fs = (fs - Qs.lastTickStarted) / Ks;
                Fs < 0 && (Fs = 0);
                ss.FY(Ds, Fs, Ks), setTimeout(ls, 0, ss, !0)
              }(ss), Qs.intervalCB = () => ls(ss), requestAnimationFrame(Qs.frameCB), Qs.pollTime > 0 && (Qs.intervalID = setInterval(Qs.intervalCB, Math.max(Qs.pollTime, 1e3 / ss.qM / 2)))
            }(this),
            function(ss, Qs) {
              if (!Qs) return;
              var fs = !1,
                Ts = !1,
                ws = ss => {
                  if (!!ss !== (fs = Qs === document.pointerLockElement))
                    if (ss) {
                      var Ts = Qs.requestPointerLock();
                      Ts && Ts.catch && Ts.catch((ss => {}))
                    } else document.exitPointerLock()
                },
                Ds = ss => {
                  !!ss !== (Ts = Qs === document.fullscreenElement) && (ss ? Qs.requestFullscreen ? Qs.requestFullscreen() : Qs.webkitRequestFullscreen && Qs.webkitRequestFullscreen() : document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen && document.webkitExitFullscreen())
                };
              document.addEventListener("pointerlockchange", (Ts => {
                fs = Qs === document.pointerLockElement, ss.vY(fs)
              })), document.addEventListener("fullscreenchange", (fs => {
                Ts = Qs === document.fullscreenElement, ss.onFullscreenChanged(Ts)
              })), document.addEventListener("pointerlockerror", (Ts => {
                fs = Qs === document.pointerLockElement, ss.onPointerLockError(Ts)
              })), Object.defineProperty(ss, "SM", {
                get: () => fs,
                set: ws
              }), Object.defineProperty(ss, "fullscreen", {
                get: () => Ts,
                set: Ds
              }), Qs.addEventListener("click", (Qs => {
                ss.Yz && ws(!0), ss.TY && Ds(!0)
              }));
              var Ks = () => ss.hN();
              if (window.ResizeObserver) {
                new ResizeObserver(Ks).observe(Qs)
              } else window.addEventListener("resize", Ks)
            }(this, ss), this.dH()
          }))
      }
    }

    function ws() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      this.nowObject = performance || Date, this.pollTime = ss, this.renderAccum = 0, this.lastTickStarted = 0, this.lastFrameStarted = 0, this.lastRenderStarted = 0, this.avgTickTime = 2, this.frameCB = null, this.intervalCB = null, this.intervalID = -1
    }
    var Ds = 3,
      Ks = 20;

    function ls(ss) {
      for (var Qs = ss._data, fs = 1e3 / ss.qM, Ts = Qs.nowObject.now() + Ks, ws = 0; Qs.nowObject.now() >= Qs.lastTickStarted + fs && Qs.nowObject.now() < Ts && ++ws <= Ds;) ss.iN(fs), Qs.lastTickStarted += fs;
      var ls = 5 * (fs + 5),
        Fs = Qs.nowObject.now();
      if (Fs - Qs.lastTickStarted > ls)
        for (; Fs >= Qs.lastTickStarted + fs;) Qs.lastTickStarted += fs
    }
  },
  41063: (ss, Qs, fs) => {
    function Ts(ss, Qs, fs, Ts, ws) {
      var Ds = {};
      return Object.keys(Ts).forEach((function(ss) {
        Ds[ss] = Ts[ss]
      })), Ds.enumerable = !!Ds.enumerable, Ds.configurable = !!Ds.configurable, ("value" in Ds || Ds.initializer) && (Ds.writable = !0), Ds = fs.slice().reverse().reduce((function(fs, Ts) {
        return Ts(ss, Qs, fs) || fs
      }), Ds), ws && void 0 !== Ds.initializer && (Ds.value = Ds.initializer ? Ds.initializer.call(ws) : void 0, Ds.initializer = void 0), void 0 === Ds.initializer && (Object.defineProperty(ss, Qs, Ds), Ds = null), Ds
    }
    fs.d(Qs, {
      d: () => Ts
    })
  },
  41054: (ss, Qs, fs) => {
    function Ts(ss, Qs, fs, Ts) {
      fs && Object.defineProperty(ss, Qs, {
        enumerable: fs.enumerable,
        configurable: fs.configurable,
        writable: fs.writable,
        value: fs.initializer ? fs.initializer.call(Ts) : void 0
      })
    }
    fs.d(Qs, {
      c: () => Ts
    })
  },
  40750: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds
    });
    var Ts = fs(40759);
    const ws = (ss, Qs, fs) => ss ? ss.getClassName && "Mesh" === ss.getClassName() ? null : !ss.getClassName || "SubMesh" !== ss.getClassName() && "PhysicsBody" !== ss.getClassName() ? ss.clone ? ss.clone() : Array.isArray(ss) ? ss.slice() : fs && "object" === typeof ss ? {
      ...ss
    } : null : ss.clone(Qs) : null;
    class Ds {
      static DeepCopy(ss, Qs, fs, Ds) {
        let Ks = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const ls = function(ss) {
          const Qs = [];
          do {
            const fs = Object.getOwnPropertyNames(ss);
            for (const ss of fs) - 1 === Qs.indexOf(ss) && Qs.push(ss)
          } while (ss = Object.getPrototypeOf(ss));
          return Qs
        }(ss);
        for (const vs of ls) {
          if ("_" === vs[0] && (!Ds || -1 === Ds.indexOf(vs))) continue;
          if (vs.endsWith("Observable")) continue;
          if (fs && -1 !== fs.indexOf(vs)) continue;
          const ls = ss[vs],
            Us = typeof ls;
          if ("function" !== Us) try {
            if ("object" === Us)
              if (ls instanceof Uint8Array) Qs[vs] = Uint8Array.from(ls);
              else if (ls instanceof Array) {
              if (Qs[vs] = [], ls.length > 0)
                if ("object" == typeof ls[0])
                  for (let ss = 0; ss < ls.length; ss++) {
                    const fs = ws(ls[ss], Qs, Ks); - 1 === Qs[vs].indexOf(fs) && Qs[vs].push(fs)
                  } else Qs[vs] = ls.slice(0)
            } else Qs[vs] = ws(ls, Qs, Ks);
            else Qs[vs] = ls
          } catch (Fs) {
            Ts.e.Warn(Fs.message)
          }
        }
      }
    }
  },
  40787: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => ws,
      e: () => Ds,
      h: () => Ks,
      j: () => ls
    });
    var Ts = fs(39168);
    class ws {
      constructor(ss, Qs, fs) {
        this.gradient = ss, this.color1 = Qs, this.color2 = fs
      }
      getColorToRef(ss) {
        this.color2 ? Ts.e.LerpToRef(this.color1, this.color2, Math.random(), ss) : ss.RJ(this.color1)
      }
    }
    class Ds {
      constructor(ss, Qs) {
        this.gradient = ss, this.color = Qs
      }
    }
    class Ks {
      constructor(ss, Qs, fs) {
        this.gradient = ss, this.factor1 = Qs, this.factor2 = fs
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class ls {
      static GetCurrentGradient(ss, Qs, fs) {
        if (Qs[0].gradient > ss) return void fs(Qs[0], Qs[0], 1);
        for (let ws = 0; ws < Qs.length - 1; ws++) {
          const Ts = Qs[ws],
            Ds = Qs[ws + 1];
          if (ss >= Ts.gradient && ss <= Ds.gradient) {
            return void fs(Ts, Ds, (ss - Ts.gradient) / (Ds.gradient - Ts.gradient))
          }
        }
        const Ts = Qs.length - 1;
        fs(Qs[Ts], Qs[Ts], 1)
      }
    }
  },
  40759: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ts
    });
    class Ts {
      static _CheckLimit(ss, Qs) {
        let fs = Ts._LogLimitOutputs[ss];
        return fs ? fs.current++ : (fs = {
          limit: Qs,
          current: 1
        }, Ts._LogLimitOutputs[ss] = fs), fs.current <= fs.limit
      }
      static _GenerateLimitMessage(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const fs = Ts._LogLimitOutputs[ss];
        if (!fs || !Ts.MessageLimitReached) return;
        const ws = this._Levels[Qs];
        fs.current === fs.limit && Ts[ws.name](Ts.MessageLimitReached.replace(/%LIMIT%/g, "" + fs.limit).replace(/%TYPE%/g, ws.name ?? ""))
      }
      static _AddLogEntry(ss) {
        Ts._LogCache = ss + Ts._LogCache, Ts.OnNewCacheEntry && Ts.OnNewCacheEntry(ss)
      }
      static _FormatMessage(ss) {
        const Qs = ss => ss < 10 ? "0" + ss : "" + ss,
          fs = new Date;
        return "[" + Qs(fs.getHours()) + ":" + Qs(fs.getMinutes()) + ":" + Qs(fs.getSeconds()) + "]: " + ss
      }
      static _LogDisabled(ss, Qs) {}
      static _LogEnabled() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Qs = arguments.length > 1 ? arguments[1] : void 0,
          fs = arguments.length > 2 ? arguments[2] : void 0;
        const ws = Array.isArray(Qs) ? Qs[0] : Qs;
        if (void 0 !== fs && !Ts._CheckLimit(ws, fs)) return;
        const Ds = Ts._FormatMessage(ws),
          Ks = this._Levels[ss],
          ls = Array.isArray(Qs) ? Qs.slice(1) : [];
        Ks.logFunc && Ks.logFunc("BJS - " + Ds, ...ls);
        const Fs = `<div style='color:${Ks.color}'>${Ds}</div><br>`;
        Ts._AddLogEntry(Fs), Ts._GenerateLimitMessage(ws, ss)
      }
      static get LogCache() {
        return Ts._LogCache
      }
      static ClearLogCache() {
        Ts._LogCache = "", Ts._LogLimitOutputs = {}, Ts.errorsCount = 0
      }
      static set LogLevels(ss) {
        Ts.Log = Ts._LogDisabled, Ts.Warn = Ts._LogDisabled, Ts.Error = Ts._LogDisabled;
        const Qs = [Ts.MessageLogLevel, Ts.WarningLogLevel, Ts.ErrorLogLevel];
        for (const fs of Qs)
          if ((ss & fs) === fs) {
            const ss = this._Levels[fs];
            Ts[ss.name] = Ts._LogEnabled.bind(Ts, fs)
          }
      }
    }
    Ts.NoneLogLevel = 0, Ts.MessageLogLevel = 1, Ts.WarningLogLevel = 2, Ts.ErrorLogLevel = 4, Ts.AllLogLevel = 7, Ts.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Ts._LogCache = "", Ts._LogLimitOutputs = {}, Ts._Levels = [{}, {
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
    }], Ts.errorsCount = 0, Ts.Log = Ts._LogEnabled.bind(Ts, Ts.MessageLogLevel), Ts.Warn = Ts._LogEnabled.bind(Ts, Ts.WarningLogLevel), Ts.Error = Ts._LogEnabled.bind(Ts, Ts.ErrorLogLevel)
  },
  40791: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks
    });
    var Ts = fs(39049),
      ws = fs(39085),
      Ds = fs(40750);
    class Ks {
      constructor() {
        this.direction1 = new Ts.m(0, 1, 0), this.direction2 = new Ts.m(0, 1, 0), this.minEmitBox = new Ts.m(-.5, -.5, -.5), this.maxEmitBox = new Ts.m(.5, .5, .5)
      }
      startDirectionFunction(ss, Qs, fs, Ds) {
        const Ks = (0, ws.RandomRange)(this.direction1.x, this.direction2.x),
          ls = (0, ws.RandomRange)(this.direction1.y, this.direction2.y),
          Fs = (0, ws.RandomRange)(this.direction1.z, this.direction2.z);
        if (Ds) return Qs.x = Ks, Qs.y = ls, void(Qs.z = Fs);
        Ts.m.TransformNormalFromFloatsToRef(Ks, ls, Fs, ss, Qs)
      }
      startPositionFunction(ss, Qs, fs, Ds) {
        const Ks = (0, ws.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          ls = (0, ws.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          Fs = (0, ws.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (Ds) return Qs.x = Ks, Qs.y = ls, void(Qs.z = Fs);
        Ts.m.TransformCoordinatesFromFloatsToRef(Ks, ls, Fs, ss, Qs)
      }
      clone() {
        const ss = new Ks;
        return Ds.e.DeepCopy(this, ss), ss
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
        return ss.type = this.getClassName(), ss.direction1 = this.direction1.aDs(), ss.direction2 = this.direction2.aDs(), ss.minEmitBox = this.minEmitBox.aDs(), ss.maxEmitBox = this.maxEmitBox.aDs(), ss
      }
      parse(ss) {
        Ts.m.FromArrayToRef(ss.direction1, 0, this.direction1), Ts.m.FromArrayToRef(ss.direction2, 0, this.direction2), Ts.m.FromArrayToRef(ss.minEmitBox, 0, this.minEmitBox), Ts.m.FromArrayToRef(ss.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  40741: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ls,
      g: () => Ks
    });
    var Ts = fs(39049),
      ws = fs(39085),
      Ds = fs(40750);
    class Ks {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          ws = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = ss, this.height = Qs, this.radiusRange = fs, this.directionRandomizer = ws, this._tempVector = Ts.m.Zero()
      }
      startDirectionFunction(ss, Qs, fs, Ds, Ks) {
        fs.position.subtractToRef(ss.getTranslation(), this._tempVector), this._tempVector.normalize(), Ts.m.TransformNormalToRef(this._tempVector, Ks, this._tempVector);
        const ls = (0, ws.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let Fs = Math.atan2(this._tempVector.x, this._tempVector.z);
        Fs += (0, ws.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = ls, this._tempVector.x = Math.sin(Fs), this._tempVector.z = Math.cos(Fs), this._tempVector.normalize(), Ds ? Qs.RJ(this._tempVector) : Ts.m.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, ss, Qs)
      }
      startPositionFunction(ss, Qs, fs, Ds) {
        const Ks = (0, ws.RandomRange)(-this.height / 2, this.height / 2),
          ls = (0, ws.RandomRange)(0, 2 * Math.PI),
          Fs = (0, ws.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          vs = Math.sqrt(Fs) * this.radius,
          Us = vs * Math.cos(ls),
          Hs = vs * Math.sin(ls);
        Ds ? Qs.WQs(Us, Ks, Hs) : Ts.m.TransformCoordinatesFromFloatsToRef(Us, Ks, Hs, ss, Qs)
      }
      clone() {
        const ss = new Ks(this.radius, this.directionRandomizer);
        return Ds.e.DeepCopy(this, ss), ss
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
    class ls extends Ks {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          ws = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ts.m(0, 1, 0),
          Ds = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Ts.m(0, 1, 0);
        super(ss, Qs, fs), this.direction1 = ws, this.direction2 = Ds
      }
      startDirectionFunction(ss, Qs, fs, Ds) {
        const Ks = (0, ws.RandomRange)(this.direction1.x, this.direction2.x),
          ls = (0, ws.RandomRange)(this.direction1.y, this.direction2.y),
          Fs = (0, ws.RandomRange)(this.direction1.z, this.direction2.z);
        Ds ? Qs.WQs(Ks, ls, Fs) : Ts.m.TransformNormalFromFloatsToRef(Ks, ls, Fs, ss, Qs)
      }
      clone() {
        const ss = new ls(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return Ds.e.DeepCopy(this, ss), ss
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
        return ss.direction1 = this.direction1.aDs(), ss.direction2 = this.direction2.aDs(), ss
      }
      parse(ss) {
        super.parse(ss), Ts.m.FromArrayToRef(ss.direction1, 0, this.direction1), Ts.m.FromArrayToRef(ss.direction2, 0, this.direction2)
      }
    }
  },
  40867: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Hs
    });
    const Ts = .5 * (Math.sqrt(3) - 1),
      ws = (3 - Math.sqrt(3)) / 6,
      Ds = 1 / 3,
      Ks = 1 / 6,
      ls = (Math.sqrt(5) - 1) / 4,
      Fs = (5 - Math.sqrt(5)) / 20,
      vs = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
      Us = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
    const Hs = class {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        const Qs = "function" == typeof ss ? ss : function(ss) {
          let Qs = 0,
            fs = 0,
            Ts = 0,
            ws = 1;
          const Ds = function() {
            let ss = 4022871197;
            return function(Qs) {
              Qs = Qs.toString();
              for (let fs = 0; fs < Qs.length; fs++) {
                ss += Qs.charCodeAt(fs);
                let Ts = .02519603282416938 * ss;
                ss = Ts >>> 0, Ts -= ss, Ts *= ss, ss = Ts >>> 0, Ts -= ss, ss += 4294967296 * Ts
              }
              return 2.3283064365386963e-10 * (ss >>> 0)
            }
          }();
          Qs = Ds(" "), fs = Ds(" "), Ts = Ds(" "), Qs -= Ds(ss), Qs < 0 && (Qs += 1);
          fs -= Ds(ss), fs < 0 && (fs += 1);
          Ts -= Ds(ss), Ts < 0 && (Ts += 1);
          return function() {
            const ss = 2091639 * Qs + 2.3283064365386963e-10 * ws;
            return Qs = fs, fs = Ts, Ts = ss - (ws = 0 | ss)
          }
        }(ss);
        this.p = function(ss) {
          const Qs = new Uint8Array(256);
          for (let fs = 0; fs < 256; fs++) Qs[fs] = fs;
          for (let fs = 0; fs < 255; fs++) {
            const Ts = fs + ~~(ss() * (256 - fs)),
              ws = Qs[fs];
            Qs[fs] = Qs[Ts], Qs[Ts] = ws
          }
          return Qs
        }(Qs), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
        for (let fs = 0; fs < 512; fs++) this.perm[fs] = this.p[255 & fs], this.permMod12[fs] = this.perm[fs] % 12
      }
      noise2D(ss, Qs) {
        const fs = this.permMod12,
          Ds = this.perm;
        let Ks = 0,
          ls = 0,
          Fs = 0;
        const Us = (ss + Qs) * Ts,
          Hs = Math.floor(ss + Us),
          as = Math.floor(Qs + Us),
          Bs = (Hs + as) * ws,
          Os = ss - (Hs - Bs),
          As = Qs - (as - Bs);
        let Ms, ys;
        Os > As ? (Ms = 1, ys = 0) : (Ms = 0, ys = 1);
        const es = Os - Ms + ws,
          ns = As - ys + ws,
          Ns = Os - 1 + 2 * ws,
          cs = As - 1 + 2 * ws,
          Gs = 255 & Hs,
          Cs = 255 & as;
        let ks = .5 - Os * Os - As * As;
        if (ks >= 0) {
          const ss = 3 * fs[Gs + Ds[Cs]];
          ks *= ks, Ks = ks * ks * (vs[ss] * Os + vs[ss + 1] * As)
        }
        let hs = .5 - es * es - ns * ns;
        if (hs >= 0) {
          const ss = 3 * fs[Gs + Ms + Ds[Cs + ys]];
          hs *= hs, ls = hs * hs * (vs[ss] * es + vs[ss + 1] * ns)
        }
        let Zs = .5 - Ns * Ns - cs * cs;
        if (Zs >= 0) {
          const ss = 3 * fs[Gs + 1 + Ds[Cs + 1]];
          Zs *= Zs, Fs = Zs * Zs * (vs[ss] * Ns + vs[ss + 1] * cs)
        }
        return 70 * (Ks + ls + Fs)
      }
      noise3D(ss, Qs, fs) {
        const Ts = this.permMod12,
          ws = this.perm;
        let ls, Fs, Us, Hs;
        const as = (ss + Qs + fs) * Ds,
          Bs = Math.floor(ss + as),
          Os = Math.floor(Qs + as),
          As = Math.floor(fs + as),
          Ms = (Bs + Os + As) * Ks,
          ys = ss - (Bs - Ms),
          es = Qs - (Os - Ms),
          ns = fs - (As - Ms);
        let Ns, cs, Gs, Cs, ks, hs;
        ys >= es ? es >= ns ? (Ns = 1, cs = 0, Gs = 0, Cs = 1, ks = 1, hs = 0) : ys >= ns ? (Ns = 1, cs = 0, Gs = 0, Cs = 1, ks = 0, hs = 1) : (Ns = 0, cs = 0, Gs = 1, Cs = 1, ks = 0, hs = 1) : es < ns ? (Ns = 0, cs = 0, Gs = 1, Cs = 0, ks = 1, hs = 1) : ys < ns ? (Ns = 0, cs = 1, Gs = 0, Cs = 0, ks = 1, hs = 1) : (Ns = 0, cs = 1, Gs = 0, Cs = 1, ks = 1, hs = 0);
        const Zs = ys - Ns + Ks,
          Ls = es - cs + Ks,
          ds = ns - Gs + Ks,
          ts = ys - Cs + 2 * Ks,
          rs = es - ks + 2 * Ks,
          us = ns - hs + 2 * Ks,
          Is = ys - 1 + .5,
          ps = es - 1 + .5,
          xs = ns - 1 + .5,
          qs = 255 & Bs,
          ms = 255 & Os,
          is = 255 & As;
        let Vs = .6 - ys * ys - es * es - ns * ns;
        if (Vs < 0) ls = 0;
        else {
          const ss = 3 * Ts[qs + ws[ms + ws[is]]];
          Vs *= Vs, ls = Vs * Vs * (vs[ss] * ys + vs[ss + 1] * es + vs[ss + 2] * ns)
        }
        let Es = .6 - Zs * Zs - Ls * Ls - ds * ds;
        if (Es < 0) Fs = 0;
        else {
          const ss = 3 * Ts[qs + Ns + ws[ms + cs + ws[is + Gs]]];
          Es *= Es, Fs = Es * Es * (vs[ss] * Zs + vs[ss + 1] * Ls + vs[ss + 2] * ds)
        }
        let zs = .6 - ts * ts - rs * rs - us * us;
        if (zs < 0) Us = 0;
        else {
          const ss = 3 * Ts[qs + Cs + ws[ms + ks + ws[is + hs]]];
          zs *= zs, Us = zs * zs * (vs[ss] * ts + vs[ss + 1] * rs + vs[ss + 2] * us)
        }
        let Ys = .6 - Is * Is - ps * ps - xs * xs;
        if (Ys < 0) Hs = 0;
        else {
          const ss = 3 * Ts[qs + 1 + ws[ms + 1 + ws[is + 1]]];
          Ys *= Ys, Hs = Ys * Ys * (vs[ss] * Is + vs[ss + 1] * ps + vs[ss + 2] * xs)
        }
        return 32 * (ls + Fs + Us + Hs)
      }
      noise4D(ss, Qs, fs, Ts) {
        const ws = this.perm;
        let Ds, Ks, vs, Hs, as;
        const Bs = (ss + Qs + fs + Ts) * ls,
          Os = Math.floor(ss + Bs),
          As = Math.floor(Qs + Bs),
          Ms = Math.floor(fs + Bs),
          ys = Math.floor(Ts + Bs),
          es = (Os + As + Ms + ys) * Fs,
          ns = ss - (Os - es),
          Ns = Qs - (As - es),
          cs = fs - (Ms - es),
          Gs = Ts - (ys - es);
        let Cs = 0,
          ks = 0,
          hs = 0,
          Zs = 0;
        ns > Ns ? Cs++ : ks++, ns > cs ? Cs++ : hs++, ns > Gs ? Cs++ : Zs++, Ns > cs ? ks++ : hs++, Ns > Gs ? ks++ : Zs++, cs > Gs ? hs++ : Zs++;
        const Ls = Cs >= 3 ? 1 : 0,
          ds = ks >= 3 ? 1 : 0,
          ts = hs >= 3 ? 1 : 0,
          rs = Zs >= 3 ? 1 : 0,
          us = Cs >= 2 ? 1 : 0,
          Is = ks >= 2 ? 1 : 0,
          ps = hs >= 2 ? 1 : 0,
          xs = Zs >= 2 ? 1 : 0,
          qs = Cs >= 1 ? 1 : 0,
          ms = ks >= 1 ? 1 : 0,
          is = hs >= 1 ? 1 : 0,
          Vs = Zs >= 1 ? 1 : 0,
          Es = ns - Ls + Fs,
          zs = Ns - ds + Fs,
          Ys = cs - ts + Fs,
          gs = Gs - rs + Fs,
          bs = ns - us + 2 * Fs,
          Ws = Ns - Is + 2 * Fs,
          Xs = cs - ps + 2 * Fs,
          Rs = Gs - xs + 2 * Fs,
          Ps = ns - qs + 3 * Fs,
          os = Ns - ms + 3 * Fs,
          Ss = cs - is + 3 * Fs,
          sQ = Gs - Vs + 3 * Fs,
          QQ = ns - 1 + 4 * Fs,
          fQ = Ns - 1 + 4 * Fs,
          TQ = cs - 1 + 4 * Fs,
          wQ = Gs - 1 + 4 * Fs,
          DQ = 255 & Os,
          KQ = 255 & As,
          lQ = 255 & Ms,
          FQ = 255 & ys;
        let vQ = .6 - ns * ns - Ns * Ns - cs * cs - Gs * Gs;
        if (vQ < 0) Ds = 0;
        else {
          const ss = ws[DQ + ws[KQ + ws[lQ + ws[FQ]]]] % 32 * 4;
          vQ *= vQ, Ds = vQ * vQ * (Us[ss] * ns + Us[ss + 1] * Ns + Us[ss + 2] * cs + Us[ss + 3] * Gs)
        }
        let UQ = .6 - Es * Es - zs * zs - Ys * Ys - gs * gs;
        if (UQ < 0) Ks = 0;
        else {
          const ss = ws[DQ + Ls + ws[KQ + ds + ws[lQ + ts + ws[FQ + rs]]]] % 32 * 4;
          UQ *= UQ, Ks = UQ * UQ * (Us[ss] * Es + Us[ss + 1] * zs + Us[ss + 2] * Ys + Us[ss + 3] * gs)
        }
        let HQ = .6 - bs * bs - Ws * Ws - Xs * Xs - Rs * Rs;
        if (HQ < 0) vs = 0;
        else {
          const ss = ws[DQ + us + ws[KQ + Is + ws[lQ + ps + ws[FQ + xs]]]] % 32 * 4;
          HQ *= HQ, vs = HQ * HQ * (Us[ss] * bs + Us[ss + 1] * Ws + Us[ss + 2] * Xs + Us[ss + 3] * Rs)
        }
        let aQ = .6 - Ps * Ps - os * os - Ss * Ss - sQ * sQ;
        if (aQ < 0) Hs = 0;
        else {
          const ss = ws[DQ + qs + ws[KQ + ms + ws[lQ + is + ws[FQ + Vs]]]] % 32 * 4;
          aQ *= aQ, Hs = aQ * aQ * (Us[ss] * Ps + Us[ss + 1] * os + Us[ss + 2] * Ss + Us[ss + 3] * sQ)
        }
        let BQ = .6 - QQ * QQ - fQ * fQ - TQ * TQ - wQ * wQ;
        if (BQ < 0) as = 0;
        else {
          const ss = ws[DQ + 1 + ws[KQ + 1 + ws[lQ + 1 + ws[FQ + 1]]]] % 32 * 4;
          BQ *= BQ, as = BQ * BQ * (Us[ss] * QQ + Us[ss + 1] * fQ + Us[ss + 2] * TQ + Us[ss + 3] * wQ)
        }
        return 27 * (Ds + Ks + vs + Hs + as)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);