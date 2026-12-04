export const id = 178;
export const ids = [178];
export const modules = {
  9890: (ss, ds) => {
    var xs = "trophy",
      fs = [127942],
      Bs = "f091",
      Gs = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l64 0 0-73.1c-16-7.7-35.9-22-55.3-48.3-18.4-4.8-38.4-12.1-57.9-23.1-54.1-30.3-102.9-87.4-109.9-189.9-1.9-28.1 21-49.7 47.1-49.7l49.6 0c-.3-5.2-.5-10.4-.7-15.8-1-26.5 20.6-48.2 47.1-48.2zM101.5 112l-52.4 0c6.2 84.7 45.1 127.1 85.2 149.6-14.4-37.3-26.3-86-32.8-149.6zM380 256.8c40.5-23.8 77.1-66.1 83.3-144.8L411 112c-6.2 60.9-17.4 108.2-31 144.8z";
    ds.d = {
      prefix: "fas",
      iconName: xs,
      icon: [512, 512, fs, Bs, Gs]
    }, ds.f = ds.d
  },
  43090: (ss, ds, xs) => {
    ss.exports = Bs;
    var fs = xs(467);

    function Bs(ss, ds) {
      if (!(this instanceof Bs)) return new Bs(ss, ds);
      var xs = fs.create();
      fs.add(xs, ss, ds), this.base = fs.min(fs.create(), ss, xs), this.vec = fs.clone(ds), this.max = fs.max(fs.create(), ss, xs), this.mag = fs.length(this.vec)
    }
    var Gs = Bs.prototype;
    Gs.width = function() {
      return this.vec[0]
    }, Gs.height = function() {
      return this.vec[1]
    }, Gs.depth = function() {
      return this.vec[2]
    }, Gs.x0 = function() {
      return this.base[0]
    }, Gs.y0 = function() {
      return this.base[1]
    }, Gs.z0 = function() {
      return this.base[2]
    }, Gs.x1 = function() {
      return this.max[0]
    }, Gs.y1 = function() {
      return this.max[1]
    }, Gs.z1 = function() {
      return this.max[2]
    }, Gs.translate = function(ss) {
      return fs.add(this.max, this.max, ss), fs.add(this.base, this.base, ss), this
    }, Gs.setPosition = function(ss) {
      return fs.add(this.max, ss, this.vec), fs.copy(this.base, ss), this
    }, Gs.expand = function(ss) {
      var ds = fs.create(),
        xs = fs.create();
      return fs.max(ds, ss.max, this.max), fs.min(xs, ss.base, this.base), fs.subtract(ds, ds, xs), new Bs(xs, ds)
    }, Gs.intersects = function(ss) {
      return !(ss.base[0] > this.max[0]) && (!(ss.base[1] > this.max[1]) && (!(ss.base[2] > this.max[2]) && (!(ss.max[0] < this.base[0]) && (!(ss.max[1] < this.base[1]) && !(ss.max[2] < this.base[2])))))
    }, Gs.touches = function(ss) {
      var ds = this.union(ss);
      return null !== ds && (0 == ds.width() || 0 == ds.height() || 0 == ds.depth())
    }, Gs.union = function(ss) {
      if (!this.intersects(ss)) return null;
      var ds = Math.max(ss.base[0], this.base[0]),
        xs = Math.max(ss.base[1], this.base[1]),
        fs = Math.max(ss.base[2], this.base[2]);
      return new Bs([ds, xs, fs], [Math.min(ss.max[0], this.max[0]) - ds, Math.min(ss.max[1], this.max[1]) - xs, Math.min(ss.max[2], this.max[2]) - fs])
    }
  },
  43083: ss => {
    ss.exports = function(ss, ds, xs, fs, Bs, Gs) {
      var Ys = +ds[0],
        Xs = +ds[1],
        rs = +ds[2],
        Es = +xs[0],
        qs = +xs[1],
        Ns = +xs[2],
        Ks = Math.sqrt(Es * Es + qs * qs + Ns * Ns);
      if (0 === Ks) throw new Error("Can't raycast along a zero vector");
      return function(ss, ds, xs, fs, Bs, Gs, Ys, Xs, rs, Es) {
        for (var qs = 0, Ns = Math.floor, Ks = 0 | Ns(ds), ws = 0 | Ns(xs), Ls = 0 | Ns(fs), Vs = Bs > 0 ? 1 : -1, Fs = Gs > 0 ? 1 : -1, is = Ys > 0 ? 1 : -1, Os = Math.abs(1 / Bs), ps = Math.abs(1 / Gs), us = Math.abs(1 / Ys), gs = Os < 1 / 0 ? Os * (Vs > 0 ? Ks + 1 - ds : ds - Ks) : 1 / 0, es = ps < 1 / 0 ? ps * (Fs > 0 ? ws + 1 - xs : xs - ws) : 1 / 0, Rs = us < 1 / 0 ? us * (is > 0 ? Ls + 1 - fs : fs - Ls) : 1 / 0, Ss = -1; qs <= Xs;) {
          var bs = ss(Ks, ws, Ls);
          if (bs) return rs && (rs[0] = ds + qs * Bs, rs[1] = xs + qs * Gs, rs[2] = fs + qs * Ys), Es && (Es[0] = Es[1] = Es[2] = 0, 0 === Ss && (Es[0] = -Vs), 1 === Ss && (Es[1] = -Fs), 2 === Ss && (Es[2] = -is)), bs;
          gs < es ? gs < Rs ? (Ks += Vs, qs = gs, gs += Os, Ss = 0) : (Ls += is, qs = Rs, Rs += us, Ss = 2) : es < Rs ? (ws += Fs, qs = es, es += ps, Ss = 1) : (Ls += is, qs = Rs, Rs += us, Ss = 2)
        }
        return rs && (rs[0] = ds + qs * Bs, rs[1] = xs + qs * Gs, rs[2] = fs + qs * Ys), Es && (Es[0] = Es[1] = Es[2] = 0), 0
      }(ss, Ys, Xs, rs, Es /= Ks, qs /= Ks, Ns /= Ks, fs = "undefined" === typeof fs ? 64 : +fs, Bs, Gs)
    }
  },
  42429: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Xs,
      e: () => Gs
    });
    var fs = xs(3266);
    let Bs = null;

    function Gs(ss) {
      return null !== Bs && ss === Bs
    }

    function Ys() {
      this.djs = !1, this.stopPropagation = !1, this.xjs = !1, this.disabled = !1
    }
    class Xs {
      constructor(ss, ds) {
        this.version = "0.7.0";
        var xs = Object.assign({}, new Ys, ds || {});
        this.element = ss || document, this.djs = !!xs.djs, this.stopPropagation = !!xs.stopPropagation, this.xjs = !!xs.xjs, this.disabled = !!xs.disabled, this.filterEvents = (ss, ds) => !0, this.ignoreEvent = ss => !1, this.down = new fs.EventEmitter, this.up = new fs.EventEmitter, this.state = {}, this.fjs = {
          dx: 0,
          dy: 0,
          LJs: 0,
          VJs: 0,
          FJs: 0
        }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
          lastX: 0,
          lastY: 0,
          currID: null
        }, "loading" !== document.readyState ? Es(this) : document.addEventListener("DOMContentLoaded", (ss => {
          Es(this)
        }), {
          once: !0
        })
      }
      bind(ss) {
        for (var ds = arguments.length, xs = new Array(ds > 1 ? ds - 1 : 0), fs = 1; fs < ds; fs++) xs[fs - 1] = arguments[fs];
        xs.forEach((ds => {
          var xs = this._keyBindmap[ds] || [];
          xs.includes(ss) || (xs.push(ss), this._keyBindmap[ds] = xs)
        })), this.state[ss] = !!this.state[ss], this.pressCount[ss] = this.pressCount[ss] || 0, this.releaseCount[ss] = this.releaseCount[ss] || 0
      }
      unbind(ss) {
        for (var ds in this._keyBindmap) {
          var xs = this._keyBindmap[ds],
            fs = xs.indexOf(ss);
          fs > -1 && xs.splice(fs, 1)
        }
      }
      getBindings() {
        var ss = {};
        for (var ds in this._keyBindmap) {
          this._keyBindmap[ds].forEach((xs => {
            ss[xs] = ss[xs] || [], ss[xs].push(ds)
          }))
        }
        return ss
      }
      zE() {
        rs(this.fjs), rs(this.pressCount), rs(this.releaseCount)
      }
    }

    function rs(ss) {
      for (var ds in ss) ss[ds] = 0
    }

    function Es(ss) {
      window.addEventListener("keydown", Fs.bind(null, ss, !0), !1), window.addEventListener("keyup", Fs.bind(null, ss, !1), !1);
      var ds = {
        passive: !0
      };
      ss.element.addEventListener("touchstart", ws.bind(void 0, ss), {
        passive: !1
      }), ss.element.addEventListener("touchend", Vs.bind(void 0, ss), ds), ss.element.addEventListener("mousedown", is.bind(null, ss, !0), ds), window.document.addEventListener("mouseup", is.bind(null, ss, !1), ds), ss.element.addEventListener("touchmove", Os.bind(null, ss), ds), ss.element.addEventListener("mousemove", Os.bind(null, ss), ds), window.PointerEvent, ss.element.addEventListener("wheel", ps.bind(null, ss), ds), ss.element.addEventListener("contextmenu", us.bind(null, ss), !1), window.addEventListener("blur", Rs.bind(null, ss), !1)
    }
    var qs = 0,
      Ns = 0,
      Ks = null;

    function ws(ss, ds) {
      ds.preventDefault(), Ls(ds)
    }

    function Ls(ss) {
      let ds = !1;
      for (let xs = 0; xs < ss.touches.length; ++xs)
        if (ss.touches[xs].identifier === Ks) {
          ds = !0;
          break
        } if (!ds) {
        const ds = ss.changedTouches[0];
        qs = ds.clientX, Ns = ds.clientY, Ks = ds.identifier
      }
    }

    function Vs(ss, ds) {
      for (var xs = ds.changedTouches, fs = 0; fs < xs.length; ++fs) xs[fs].identifier === Ks && (Ks = null)
    }

    function Fs(ss, ds, xs) {
      if (!ss.ignoreEvent(xs)) try {
        Ss(ss, xs), ds && xs.isTrusted && !xs.repeat && ss._keyStates[xs.code] && bs(ss, xs.code)
      } finally {
        Ws(xs.code, ds, ss, xs)
      }
    }

    function is(ss, ds, xs) {
      if (!ss.ignoreEvent(xs)) try {
        Ss(ss, xs)
      } finally {
        ! function(ss, ds, xs) {
          if ("pointerId" in xs)
            if (ds) {
              if (null !== ss._touches.currID) return;
              ss._touches.currID = xs.pointerId
            } else {
              if (ss._touches.currID !== xs.pointerId) return;
              ss._touches.currID = null
            } var fs = "button" in xs ? xs.button + 1 : 1;
          Ws("Mouse" + fs, ds, ss, xs)
        }(ss, ds, xs)
      }
    }

    function Os(ss, ds) {
      var xs = ds.movementX || ds.mozMovementX || 0,
        fs = ds.movementY || ds.mozMovementY || 0;
      if (ds.touches && 0 === (xs | fs)) {
        var Bs = function(ss) {
          Ls(ss);
          for (let ds = 0; ds < ss.changedTouches.length; ++ds)
            if (ss.changedTouches[ds].identifier == Ks) {
              const xs = ss.changedTouches[ds],
                fs = [xs.clientX - qs, xs.clientY - Ns];
              return qs = xs.clientX, Ns = xs.clientY, fs
            } return console.error(`Did not find touch id ${Ks}`), [0, 0]
        }(ds);
        xs = Bs[0], fs = Bs[1]
      }
      ss.fjs.dx += xs, ss.fjs.dy += fs
    }

    function ps(ss, ds) {
      Ss(ss, ds);
      var xs = 1;
      switch (ds.deltaMode) {
        case 0:
          xs = 1;
          break;
        case 1:
          xs = 12;
          break;
        case 2:
          xs = ss.element.clientHeight || window.innerHeight
      }
      ss.fjs.LJs += (ds.deltaX || 0) * xs, ss.fjs.VJs += (ds.deltaY || 0) * xs, ss.fjs.FJs += (ds.deltaZ || 0) * xs
    }

    function us(ss, ds) {
      if (!ss.xjs) return ds.preventDefault(), !1
    }
    var gs = {
      AltLeft: "altKey",
      AltRight: "altKey",
      ControlLeft: "ctrlKey",
      ControlRight: "ctrlKey",
      ShiftLeft: "shiftKey",
      ShiftRight: "shiftKey",
      MetaLeft: "metaKey",
      MetaRight: "metaKey"
    };

    function es(ss, ds) {
      return !!ss[gs[ds]] || ("AltRight" === ds || "ControlLeft" === ds) && "function" === typeof ss.getModifierState && !0 === ss.getModifierState("AltGraph")
    }

    function Rs(ss, ds) {
      for (var xs in ss._modifiersHeldThroughBlur = {}, gs) ss._keyStates[xs] && (ss._modifiersHeldThroughBlur[xs] = !0);
      ds && ds.isTrusted && function() {
        try {
          return window.self !== window.top
        } catch (ss) {
          return !0
        }
      }() && (clearTimeout(ss._blurRelease), ss._blurRelease = setTimeout((function() {
        if (!document.hasFocus())
          for (var ds in ss._modifiersHeldThroughBlur = {}, ss._keyStates) ss._keyStates[ds] && !/^Mouse\d/.test(ds) && bs(ss, ds)
      }), 0))
    }

    function Ss(ss, ds) {
      var xs = ss._modifiersHeldThroughBlur;
      if (xs && ds.isTrusted && document.hasFocus())
        for (var fs in xs) delete xs[fs], ss._keyStates[fs] && fs !== ds.code && (es(ds, fs) || bs(ss, fs))
    }

    function bs(ss, ds) {
      const xs = {
          code: ds,
          preventDefault: () => {},
          stopPropagation: () => {}
        },
        fs = Bs;
      Bs = xs;
      try {
        Ws(ds, !1, ss, xs)
      } finally {
        Bs = fs
      }
    }

    function Ws(ss, ds, xs, fs) {
      var Bs = xs._keyBindmap[ss];
      Bs && (cs(xs._keyStates[ss], ds) && (xs._keyStates[ss] = ds, Bs.forEach((ss => {
        (!xs.filterEvents || xs.filterEvents(fs, ss)) && function(ss, ds, xs, fs) {
          var Bs = ds ? xs.pressCount : xs.releaseCount;
          Bs[ss] = (Bs[ss] || 0) + 1;
          var Gs = xs._bindPressCount[ss] || 0;
          (Gs += ds ? 1 : -1) < 0 && (Gs = 0);
          xs._bindPressCount[ss] = Gs;
          var Ys = xs.state[ss];
          if (cs(Ys, Gs)) {
            xs.state[ss] = Gs > 0;
            var Xs = ds ? xs.down : xs.up;
            xs.disabled || Xs.emit(ss, fs)
          }
        }(ss, ds, xs, fs)
      }))), "button" in fs || (xs.djs && !fs.defaultPrevented && fs.preventDefault(), xs.stopPropagation && fs.stopPropagation()))
    }

    function cs(ss, ds) {
      return ss ? !ds : ds
    }
  },
  43071: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs
    });
    class fs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
        this.w6 = !1, this.H6 = !1, this.dV = 30, this.h_ = 0, this.I6 = 100, this.FV = !1, this.fullscreen = !1, this.jR = function(ss) {}, this.sss = function(ss, ds, xs) {}, this.oE = function() {}, this.Qp = function() {}, this.jss = function() {}, this.onFullscreenChanged = function() {}, this.onPointerLockError = function(ss) {}, this._data = new Bs(ds),
          function(ss) {
            if ("loading" === document.readyState) {
              var ds = () => {
                document.removeEventListener("readystatechange", ds), ss()
              };
              document.addEventListener("readystatechange", ds)
            } else setTimeout(ss, 0)
          }((() => {
            ! function(ss) {
              var ds = ss._data,
                xs = ds.nowObject.now();
              ds.lastTickStarted = xs, ds.lastFrameStarted = xs, ds.lastRenderStarted = xs, ds.frameCB = () => function(ss) {
                var ds = ss._data;
                requestAnimationFrame(ds.frameCB), Xs(ss);
                var xs = ds.nowObject.now(),
                  fs = xs - ds.lastFrameStarted;
                if (ds.lastFrameStarted = xs, ss.h_ > 0) {
                  ds.renderAccum += fs;
                  var Bs = 1e3 / ss.h_;
                  if (ds.renderAccum < Bs) return;
                  ds.renderAccum -= Bs, ds.renderAccum > Bs && (ds.renderAccum = Bs)
                }
                var Gs = xs - ds.lastRenderStarted;
                ds.lastRenderStarted = xs;
                var Ys = 1e3 / ss.dV,
                  rs = (xs - ds.lastTickStarted) / Ys;
                rs < 0 && (rs = 0);
                ss.sss(Gs, rs, Ys), setTimeout(Xs, 0, ss, !0)
              }(ss), ds.intervalCB = () => Xs(ss), requestAnimationFrame(ds.frameCB), ds.pollTime > 0 && (ds.intervalID = setInterval(ds.intervalCB, Math.max(ds.pollTime, 1e3 / ss.dV / 2)))
            }(this),
            function(ss, ds) {
              if (!ds) return;
              var xs = !1,
                fs = !1,
                Bs = ss => {
                  if (!!ss !== (xs = ds === document.pointerLockElement))
                    if (ss) {
                      var fs = ds.requestPointerLock();
                      fs && fs.catch && fs.catch((ss => {}))
                    } else document.exitPointerLock()
                },
                Gs = ss => {
                  !!ss !== (fs = ds === document.fullscreenElement) && (ss ? ds.requestFullscreen ? ds.requestFullscreen() : ds.webkitRequestFullscreen && ds.webkitRequestFullscreen() : document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen && document.webkitExitFullscreen())
                };
              document.addEventListener("pointerlockchange", (fs => {
                xs = ds === document.pointerLockElement, ss.jss(xs)
              })), document.addEventListener("fullscreenchange", (xs => {
                fs = ds === document.fullscreenElement, ss.onFullscreenChanged(fs)
              })), document.addEventListener("pointerlockerror", (fs => {
                xs = ds === document.pointerLockElement, ss.onPointerLockError(fs)
              })), Object.defineProperty(ss, "FV", {
                get: () => xs,
                set: Bs
              }), Object.defineProperty(ss, "fullscreen", {
                get: () => fs,
                set: Gs
              }), ds.addEventListener("click", (ds => {
                ss.w6 && Bs(!0), ss.H6 && Gs(!0)
              }));
              var Ys = () => ss.Qp();
              if (window.ResizeObserver) {
                new ResizeObserver(Ys).observe(ds)
              } else window.addEventListener("resize", Ys)
            }(this, ss), this.oE()
          }))
      }
    }

    function Bs() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      this.nowObject = performance || Date, this.pollTime = ss, this.renderAccum = 0, this.lastTickStarted = 0, this.lastFrameStarted = 0, this.lastRenderStarted = 0, this.avgTickTime = 2, this.frameCB = null, this.intervalCB = null, this.intervalID = -1
    }
    var Gs = 3,
      Ys = 20;

    function Xs(ss) {
      for (var ds = ss._data, xs = 1e3 / ss.dV, fs = ds.nowObject.now() + Ys, Bs = 0; ds.nowObject.now() >= ds.lastTickStarted + xs && ds.nowObject.now() < fs && ++Bs <= Gs;) ss.jR(xs), ds.lastTickStarted += xs;
      var Xs = 5 * (xs + 5),
        rs = ds.nowObject.now();
      if (rs - ds.lastTickStarted > Xs)
        for (; rs >= ds.lastTickStarted + xs;) ds.lastTickStarted += xs
    }
  },
  42316: (ss, ds, xs) => {
    function fs(ss, ds, xs, fs, Bs) {
      var Gs = {};
      return Object.keys(fs).forEach((function(ss) {
        Gs[ss] = fs[ss]
      })), Gs.enumerable = !!Gs.enumerable, Gs.configurable = !!Gs.configurable, ("value" in Gs || Gs.initializer) && (Gs.writable = !0), Gs = xs.slice().reverse().reduce((function(xs, fs) {
        return fs(ss, ds, xs) || xs
      }), Gs), Bs && void 0 !== Gs.initializer && (Gs.value = Gs.initializer ? Gs.initializer.call(Bs) : void 0, Gs.initializer = void 0), void 0 === Gs.initializer && (Object.defineProperty(ss, ds, Gs), Gs = null), Gs
    }
    xs.d(ds, {
      d: () => fs
    })
  },
  42312: (ss, ds, xs) => {
    function fs(ss, ds, xs, fs) {
      xs && Object.defineProperty(ss, ds, {
        enumerable: xs.enumerable,
        configurable: xs.configurable,
        writable: xs.writable,
        value: xs.initializer ? xs.initializer.call(fs) : void 0
      })
    }
    xs.d(ds, {
      e: () => fs
    })
  },
  42002: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs
    });
    var fs = xs(42004);
    const Bs = (ss, ds, xs) => ss ? ss.getClassName && "Mesh" === ss.getClassName() ? null : !ss.getClassName || "SubMesh" !== ss.getClassName() && "PhysicsBody" !== ss.getClassName() ? ss.clone ? ss.clone() : Array.isArray(ss) ? ss.slice() : xs && "object" === typeof ss ? {
      ...ss
    } : null : ss.clone(ds) : null;
    class Gs {
      static DeepCopy(ss, ds, xs, Gs) {
        let Ys = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Xs = function(ss) {
          const ds = [];
          do {
            const xs = Object.getOwnPropertyNames(ss);
            for (const ss of xs) - 1 === ds.indexOf(ss) && ds.push(ss)
          } while (ss = Object.getPrototypeOf(ss));
          return ds
        }(ss);
        for (const Es of Xs) {
          if ("_" === Es[0] && (!Gs || -1 === Gs.indexOf(Es))) continue;
          if (Es.endsWith("Observable")) continue;
          if (xs && -1 !== xs.indexOf(Es)) continue;
          const Xs = ss[Es],
            qs = typeof Xs;
          if ("function" !== qs) try {
            if ("object" === qs)
              if (Xs instanceof Uint8Array) ds[Es] = Uint8Array.from(Xs);
              else if (Xs instanceof Array) {
              if (ds[Es] = [], Xs.length > 0)
                if ("object" == typeof Xs[0])
                  for (let ss = 0; ss < Xs.length; ss++) {
                    const xs = Bs(Xs[ss], ds, Ys); - 1 === ds[Es].indexOf(xs) && ds[Es].push(xs)
                  } else ds[Es] = Xs.slice(0)
            } else ds[Es] = Bs(Xs, ds, Ys);
            else ds[Es] = Xs
          } catch (rs) {
            fs.d.Warn(rs.message)
          }
        }
      }
    }
  },
  42036: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs,
      e: () => Gs,
      g: () => Ys,
      i: () => Xs
    });
    var fs = xs(40390);
    class Bs {
      constructor(ss, ds, xs) {
        this.gradient = ss, this.color1 = ds, this.color2 = xs
      }
      getColorToRef(ss) {
        this.color2 ? fs.d.LerpToRef(this.color1, this.color2, Math.random(), ss) : ss.Xk(this.color1)
      }
    }
    class Gs {
      constructor(ss, ds) {
        this.gradient = ss, this.color = ds
      }
    }
    class Ys {
      constructor(ss, ds, xs) {
        this.gradient = ss, this.factor1 = ds, this.factor2 = xs
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class Xs {
      static GetCurrentGradient(ss, ds, xs) {
        if (ds[0].gradient > ss) return void xs(ds[0], ds[0], 1);
        for (let Bs = 0; Bs < ds.length - 1; Bs++) {
          const fs = ds[Bs],
            Gs = ds[Bs + 1];
          if (ss >= fs.gradient && ss <= Gs.gradient) {
            return void xs(fs, Gs, (ss - fs.gradient) / (Gs.gradient - fs.gradient))
          }
        }
        const fs = ds.length - 1;
        xs(ds[fs], ds[fs], 1)
      }
    }
  },
  42004: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => fs
    });
    class fs {
      static _CheckLimit(ss, ds) {
        let xs = fs._LogLimitOutputs[ss];
        return xs ? xs.current++ : (xs = {
          limit: ds,
          current: 1
        }, fs._LogLimitOutputs[ss] = xs), xs.current <= xs.limit
      }
      static _GenerateLimitMessage(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const xs = fs._LogLimitOutputs[ss];
        if (!xs || !fs.MessageLimitReached) return;
        const Bs = this._Levels[ds];
        xs.current === xs.limit && fs[Bs.name](fs.MessageLimitReached.replace(/%LIMIT%/g, "" + xs.limit).replace(/%TYPE%/g, Bs.name ?? ""))
      }
      static _AddLogEntry(ss) {
        fs._LogCache = ss + fs._LogCache, fs.OnNewCacheEntry && fs.OnNewCacheEntry(ss)
      }
      static _FormatMessage(ss) {
        const ds = ss => ss < 10 ? "0" + ss : "" + ss,
          xs = new Date;
        return "[" + ds(xs.getHours()) + ":" + ds(xs.getMinutes()) + ":" + ds(xs.getSeconds()) + "]: " + ss
      }
      static _LogDisabled(ss, ds) {}
      static _LogEnabled() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ds = arguments.length > 1 ? arguments[1] : void 0,
          xs = arguments.length > 2 ? arguments[2] : void 0;
        const Bs = Array.isArray(ds) ? ds[0] : ds;
        if (void 0 !== xs && !fs._CheckLimit(Bs, xs)) return;
        const Gs = fs._FormatMessage(Bs),
          Ys = this._Levels[ss],
          Xs = Array.isArray(ds) ? ds.slice(1) : [];
        Ys.logFunc && Ys.logFunc("BJS - " + Gs, ...Xs);
        const rs = `<div style='color:${Ys.color}'>${Gs}</div><br>`;
        fs._AddLogEntry(rs), fs._GenerateLimitMessage(Bs, ss)
      }
      static get LogCache() {
        return fs._LogCache
      }
      static ClearLogCache() {
        fs._LogCache = "", fs._LogLimitOutputs = {}, fs.errorsCount = 0
      }
      static set LogLevels(ss) {
        fs.Log = fs._LogDisabled, fs.Warn = fs._LogDisabled, fs.Error = fs._LogDisabled;
        const ds = [fs.MessageLogLevel, fs.WarningLogLevel, fs.ErrorLogLevel];
        for (const xs of ds)
          if ((ss & xs) === xs) {
            const ss = this._Levels[xs];
            fs[ss.name] = fs._LogEnabled.bind(fs, xs)
          }
      }
    }
    fs.NoneLogLevel = 0, fs.MessageLogLevel = 1, fs.WarningLogLevel = 2, fs.ErrorLogLevel = 4, fs.AllLogLevel = 7, fs.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", fs._LogCache = "", fs._LogLimitOutputs = {}, fs._Levels = [{}, {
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
    }], fs.errorsCount = 0, fs.Log = fs._LogEnabled.bind(fs, fs.MessageLogLevel), fs.Warn = fs._LogEnabled.bind(fs, fs.WarningLogLevel), fs.Error = fs._LogEnabled.bind(fs, fs.ErrorLogLevel)
  },
  42044: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ys
    });
    var fs = xs(40273),
      Bs = xs(40301),
      Gs = xs(42002);
    class Ys {
      constructor() {
        this.direction1 = new fs.o(0, 1, 0), this.direction2 = new fs.o(0, 1, 0), this.minEmitBox = new fs.o(-.5, -.5, -.5), this.maxEmitBox = new fs.o(.5, .5, .5)
      }
      startDirectionFunction(ss, ds, xs, Gs) {
        const Ys = (0, Bs.RandomRange)(this.direction1.x, this.direction2.x),
          Xs = (0, Bs.RandomRange)(this.direction1.y, this.direction2.y),
          rs = (0, Bs.RandomRange)(this.direction1.z, this.direction2.z);
        if (Gs) return ds.x = Ys, ds.y = Xs, void(ds.z = rs);
        fs.o.TransformNormalFromFloatsToRef(Ys, Xs, rs, ss, ds)
      }
      startPositionFunction(ss, ds, xs, Gs) {
        const Ys = (0, Bs.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          Xs = (0, Bs.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          rs = (0, Bs.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (Gs) return ds.x = Ys, ds.y = Xs, void(ds.z = rs);
        fs.o.TransformCoordinatesFromFloatsToRef(Ys, Xs, rs, ss, ds)
      }
      clone() {
        const ss = new Ys;
        return Gs.b.DeepCopy(this, ss), ss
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
        return ss.type = this.getClassName(), ss.direction1 = this.direction1.cGs(), ss.direction2 = this.direction2.cGs(), ss.minEmitBox = this.minEmitBox.cGs(), ss.maxEmitBox = this.maxEmitBox.cGs(), ss
      }
      parse(ss) {
        fs.o.FromArrayToRef(ss.direction1, 0, this.direction1), fs.o.FromArrayToRef(ss.direction2, 0, this.direction2), fs.o.FromArrayToRef(ss.minEmitBox, 0, this.minEmitBox), fs.o.FromArrayToRef(ss.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  41998: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Xs,
      f: () => Ys
    });
    var fs = xs(40273),
      Bs = xs(40301),
      Gs = xs(42002);
    class Ys {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = ss, this.height = ds, this.radiusRange = xs, this.directionRandomizer = Bs, this._tempVector = fs.o.Zero()
      }
      startDirectionFunction(ss, ds, xs, Gs, Ys) {
        xs.position.subtractToRef(ss.getTranslation(), this._tempVector), this._tempVector.normalize(), fs.o.TransformNormalToRef(this._tempVector, Ys, this._tempVector);
        const Xs = (0, Bs.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let rs = Math.atan2(this._tempVector.x, this._tempVector.z);
        rs += (0, Bs.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = Xs, this._tempVector.x = Math.sin(rs), this._tempVector.z = Math.cos(rs), this._tempVector.normalize(), Gs ? ds.Xk(this._tempVector) : fs.o.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, ss, ds)
      }
      startPositionFunction(ss, ds, xs, Gs) {
        const Ys = (0, Bs.RandomRange)(-this.height / 2, this.height / 2),
          Xs = (0, Bs.RandomRange)(0, 2 * Math.PI),
          rs = (0, Bs.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          Es = Math.sqrt(rs) * this.radius,
          qs = Es * Math.cos(Xs),
          Ns = Es * Math.sin(Xs);
        Gs ? ds.Bfs(qs, Ys, Ns) : fs.o.TransformCoordinatesFromFloatsToRef(qs, Ys, Ns, ss, ds)
      }
      clone() {
        const ss = new Ys(this.radius, this.directionRandomizer);
        return Gs.b.DeepCopy(this, ss), ss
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
    class Xs extends Ys {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          Bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new fs.o(0, 1, 0),
          Gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new fs.o(0, 1, 0);
        super(ss, ds, xs), this.direction1 = Bs, this.direction2 = Gs
      }
      startDirectionFunction(ss, ds, xs, Gs) {
        const Ys = (0, Bs.RandomRange)(this.direction1.x, this.direction2.x),
          Xs = (0, Bs.RandomRange)(this.direction1.y, this.direction2.y),
          rs = (0, Bs.RandomRange)(this.direction1.z, this.direction2.z);
        Gs ? ds.Bfs(Ys, Xs, rs) : fs.o.TransformNormalFromFloatsToRef(Ys, Xs, rs, ss, ds)
      }
      clone() {
        const ss = new Xs(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return Gs.b.DeepCopy(this, ss), ss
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
        return ss.direction1 = this.direction1.cGs(), ss.direction2 = this.direction2.cGs(), ss
      }
      parse(ss) {
        super.parse(ss), fs.o.FromArrayToRef(ss.direction1, 0, this.direction1), fs.o.FromArrayToRef(ss.direction2, 0, this.direction2)
      }
    }
  },
  42116: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ns
    });
    const fs = .5 * (Math.sqrt(3) - 1),
      Bs = (3 - Math.sqrt(3)) / 6,
      Gs = 1 / 3,
      Ys = 1 / 6,
      Xs = (Math.sqrt(5) - 1) / 4,
      rs = (5 - Math.sqrt(5)) / 20,
      Es = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
      qs = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
    const Ns = class {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        const ds = "function" == typeof ss ? ss : function(ss) {
          let ds = 0,
            xs = 0,
            fs = 0,
            Bs = 1;
          const Gs = function() {
            let ss = 4022871197;
            return function(ds) {
              ds = ds.toString();
              for (let xs = 0; xs < ds.length; xs++) {
                ss += ds.charCodeAt(xs);
                let fs = .02519603282416938 * ss;
                ss = fs >>> 0, fs -= ss, fs *= ss, ss = fs >>> 0, fs -= ss, ss += 4294967296 * fs
              }
              return 2.3283064365386963e-10 * (ss >>> 0)
            }
          }();
          ds = Gs(" "), xs = Gs(" "), fs = Gs(" "), ds -= Gs(ss), ds < 0 && (ds += 1);
          xs -= Gs(ss), xs < 0 && (xs += 1);
          fs -= Gs(ss), fs < 0 && (fs += 1);
          return function() {
            const ss = 2091639 * ds + 2.3283064365386963e-10 * Bs;
            return ds = xs, xs = fs, fs = ss - (Bs = 0 | ss)
          }
        }(ss);
        this.p = function(ss) {
          const ds = new Uint8Array(256);
          for (let xs = 0; xs < 256; xs++) ds[xs] = xs;
          for (let xs = 0; xs < 255; xs++) {
            const fs = xs + ~~(ss() * (256 - xs)),
              Bs = ds[xs];
            ds[xs] = ds[fs], ds[fs] = Bs
          }
          return ds
        }(ds), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
        for (let xs = 0; xs < 512; xs++) this.perm[xs] = this.p[255 & xs], this.permMod12[xs] = this.perm[xs] % 12
      }
      noise2D(ss, ds) {
        const xs = this.permMod12,
          Gs = this.perm;
        let Ys = 0,
          Xs = 0,
          rs = 0;
        const qs = (ss + ds) * fs,
          Ns = Math.floor(ss + qs),
          Ks = Math.floor(ds + qs),
          ws = (Ns + Ks) * Bs,
          Ls = ss - (Ns - ws),
          Vs = ds - (Ks - ws);
        let Fs, is;
        Ls > Vs ? (Fs = 1, is = 0) : (Fs = 0, is = 1);
        const Os = Ls - Fs + Bs,
          ps = Vs - is + Bs,
          us = Ls - 1 + 2 * Bs,
          gs = Vs - 1 + 2 * Bs,
          es = 255 & Ns,
          Rs = 255 & Ks;
        let Ss = .5 - Ls * Ls - Vs * Vs;
        if (Ss >= 0) {
          const ss = 3 * xs[es + Gs[Rs]];
          Ss *= Ss, Ys = Ss * Ss * (Es[ss] * Ls + Es[ss + 1] * Vs)
        }
        let bs = .5 - Os * Os - ps * ps;
        if (bs >= 0) {
          const ss = 3 * xs[es + Fs + Gs[Rs + is]];
          bs *= bs, Xs = bs * bs * (Es[ss] * Os + Es[ss + 1] * ps)
        }
        let Ws = .5 - us * us - gs * gs;
        if (Ws >= 0) {
          const ss = 3 * xs[es + 1 + Gs[Rs + 1]];
          Ws *= Ws, rs = Ws * Ws * (Es[ss] * us + Es[ss + 1] * gs)
        }
        return 70 * (Ys + Xs + rs)
      }
      noise3D(ss, ds, xs) {
        const fs = this.permMod12,
          Bs = this.perm;
        let Xs, rs, qs, Ns;
        const Ks = (ss + ds + xs) * Gs,
          ws = Math.floor(ss + Ks),
          Ls = Math.floor(ds + Ks),
          Vs = Math.floor(xs + Ks),
          Fs = (ws + Ls + Vs) * Ys,
          is = ss - (ws - Fs),
          Os = ds - (Ls - Fs),
          ps = xs - (Vs - Fs);
        let us, gs, es, Rs, Ss, bs;
        is >= Os ? Os >= ps ? (us = 1, gs = 0, es = 0, Rs = 1, Ss = 1, bs = 0) : is >= ps ? (us = 1, gs = 0, es = 0, Rs = 1, Ss = 0, bs = 1) : (us = 0, gs = 0, es = 1, Rs = 1, Ss = 0, bs = 1) : Os < ps ? (us = 0, gs = 0, es = 1, Rs = 0, Ss = 1, bs = 1) : is < ps ? (us = 0, gs = 1, es = 0, Rs = 0, Ss = 1, bs = 1) : (us = 0, gs = 1, es = 0, Rs = 1, Ss = 1, bs = 0);
        const Ws = is - us + Ys,
          cs = Os - gs + Ys,
          Hs = ps - es + Ys,
          vs = is - Rs + 2 * Ys,
          Us = Os - Ss + 2 * Ys,
          Ts = ps - bs + 2 * Ys,
          ys = is - 1 + .5,
          Zs = Os - 1 + .5,
          Cs = ps - 1 + .5,
          As = 255 & ws,
          zs = 255 & Ls,
          as = 255 & Vs;
        let ls = .6 - is * is - Os * Os - ps * ps;
        if (ls < 0) Xs = 0;
        else {
          const ss = 3 * fs[As + Bs[zs + Bs[as]]];
          ls *= ls, Xs = ls * ls * (Es[ss] * is + Es[ss + 1] * Os + Es[ss + 2] * ps)
        }
        let os = .6 - Ws * Ws - cs * cs - Hs * Hs;
        if (os < 0) rs = 0;
        else {
          const ss = 3 * fs[As + us + Bs[zs + gs + Bs[as + es]]];
          os *= os, rs = os * os * (Es[ss] * Ws + Es[ss + 1] * cs + Es[ss + 2] * Hs)
        }
        let ms = .6 - vs * vs - Us * Us - Ts * Ts;
        if (ms < 0) qs = 0;
        else {
          const ss = 3 * fs[As + Rs + Bs[zs + Ss + Bs[as + bs]]];
          ms *= ms, qs = ms * ms * (Es[ss] * vs + Es[ss + 1] * Us + Es[ss + 2] * Ts)
        }
        let Is = .6 - ys * ys - Zs * Zs - Cs * Cs;
        if (Is < 0) Ns = 0;
        else {
          const ss = 3 * fs[As + 1 + Bs[zs + 1 + Bs[as + 1]]];
          Is *= Is, Ns = Is * Is * (Es[ss] * ys + Es[ss + 1] * Zs + Es[ss + 2] * Cs)
        }
        return 32 * (Xs + rs + qs + Ns)
      }
      noise4D(ss, ds, xs, fs) {
        const Bs = this.perm;
        let Gs, Ys, Es, Ns, Ks;
        const ws = (ss + ds + xs + fs) * Xs,
          Ls = Math.floor(ss + ws),
          Vs = Math.floor(ds + ws),
          Fs = Math.floor(xs + ws),
          is = Math.floor(fs + ws),
          Os = (Ls + Vs + Fs + is) * rs,
          ps = ss - (Ls - Os),
          us = ds - (Vs - Os),
          gs = xs - (Fs - Os),
          es = fs - (is - Os);
        let Rs = 0,
          Ss = 0,
          bs = 0,
          Ws = 0;
        ps > us ? Rs++ : Ss++, ps > gs ? Rs++ : bs++, ps > es ? Rs++ : Ws++, us > gs ? Ss++ : bs++, us > es ? Ss++ : Ws++, gs > es ? bs++ : Ws++;
        const cs = Rs >= 3 ? 1 : 0,
          Hs = Ss >= 3 ? 1 : 0,
          vs = bs >= 3 ? 1 : 0,
          Us = Ws >= 3 ? 1 : 0,
          Ts = Rs >= 2 ? 1 : 0,
          ys = Ss >= 2 ? 1 : 0,
          Zs = bs >= 2 ? 1 : 0,
          Cs = Ws >= 2 ? 1 : 0,
          As = Rs >= 1 ? 1 : 0,
          zs = Ss >= 1 ? 1 : 0,
          as = bs >= 1 ? 1 : 0,
          ls = Ws >= 1 ? 1 : 0,
          os = ps - cs + rs,
          ms = us - Hs + rs,
          Is = gs - vs + rs,
          Qs = es - Us + rs,
          ks = ps - Ts + 2 * rs,
          Ps = us - ys + 2 * rs,
          ns = gs - Zs + 2 * rs,
          Ms = es - Cs + 2 * rs,
          ts = ps - As + 3 * rs,
          hs = us - zs + 3 * rs,
          Ds = gs - as + 3 * rs,
          sj = es - ls + 3 * rs,
          jj = ps - 1 + 4 * rs,
          dj = us - 1 + 4 * rs,
          xj = gs - 1 + 4 * rs,
          fj = es - 1 + 4 * rs,
          Jj = 255 & Ls,
          Bj = 255 & Vs,
          Gj = 255 & Fs,
          Yj = 255 & is;
        let Xj = .6 - ps * ps - us * us - gs * gs - es * es;
        if (Xj < 0) Gs = 0;
        else {
          const ss = Bs[Jj + Bs[Bj + Bs[Gj + Bs[Yj]]]] % 32 * 4;
          Xj *= Xj, Gs = Xj * Xj * (qs[ss] * ps + qs[ss + 1] * us + qs[ss + 2] * gs + qs[ss + 3] * es)
        }
        let rj = .6 - os * os - ms * ms - Is * Is - Qs * Qs;
        if (rj < 0) Ys = 0;
        else {
          const ss = Bs[Jj + cs + Bs[Bj + Hs + Bs[Gj + vs + Bs[Yj + Us]]]] % 32 * 4;
          rj *= rj, Ys = rj * rj * (qs[ss] * os + qs[ss + 1] * ms + qs[ss + 2] * Is + qs[ss + 3] * Qs)
        }
        let Ej = .6 - ks * ks - Ps * Ps - ns * ns - Ms * Ms;
        if (Ej < 0) Es = 0;
        else {
          const ss = Bs[Jj + Ts + Bs[Bj + ys + Bs[Gj + Zs + Bs[Yj + Cs]]]] % 32 * 4;
          Ej *= Ej, Es = Ej * Ej * (qs[ss] * ks + qs[ss + 1] * Ps + qs[ss + 2] * ns + qs[ss + 3] * Ms)
        }
        let qj = .6 - ts * ts - hs * hs - Ds * Ds - sj * sj;
        if (qj < 0) Ns = 0;
        else {
          const ss = Bs[Jj + As + Bs[Bj + zs + Bs[Gj + as + Bs[Yj + ls]]]] % 32 * 4;
          qj *= qj, Ns = qj * qj * (qs[ss] * ts + qs[ss + 1] * hs + qs[ss + 2] * Ds + qs[ss + 3] * sj)
        }
        let Nj = .6 - jj * jj - dj * dj - xj * xj - fj * fj;
        if (Nj < 0) Ks = 0;
        else {
          const ss = Bs[Jj + 1 + Bs[Bj + 1 + Bs[Gj + 1 + Bs[Yj + 1]]]] % 32 * 4;
          Nj *= Nj, Ks = Nj * Nj * (qs[ss] * jj + qs[ss + 1] * dj + qs[ss + 2] * xj + qs[ss + 3] * fj)
        }
        return 27 * (Gs + Ys + Es + Ns + Ks)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);