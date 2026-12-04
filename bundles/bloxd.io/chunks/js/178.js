export const id = 178;
export const ids = [178];
export const modules = {
  9728: (ss, Ms) => {
    var qs = "trophy",
      Ps = [127942],
      as = "f091",
      Ys = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l64 0 0-73.1c-16-7.7-35.9-22-55.3-48.3-18.4-4.8-38.4-12.1-57.9-23.1-54.1-30.3-102.9-87.4-109.9-189.9-1.9-28.1 21-49.7 47.1-49.7l49.6 0c-.3-5.2-.5-10.4-.7-15.8-1-26.5 20.6-48.2 47.1-48.2zM101.5 112l-52.4 0c6.2 84.7 45.1 127.1 85.2 149.6-14.4-37.3-26.3-86-32.8-149.6zM380 256.8c40.5-23.8 77.1-66.1 83.3-144.8L411 112c-6.2 60.9-17.4 108.2-31 144.8z";
    Ms.e = {
      prefix: "fas",
      iconName: qs,
      icon: [512, 512, Ps, as, Ys]
    }, Ms.f = Ms.e
  },
  42863: (ss, Ms, qs) => {
    ss.exports = as;
    var Ps = qs(462);

    function as(ss, Ms) {
      if (!(this instanceof as)) return new as(ss, Ms);
      var qs = Ps.create();
      Ps.add(qs, ss, Ms), this.base = Ps.min(Ps.create(), ss, qs), this.vec = Ps.clone(Ms), this.max = Ps.max(Ps.create(), ss, qs), this.mag = Ps.length(this.vec)
    }
    var Ys = as.prototype;
    Ys.width = function() {
      return this.vec[0]
    }, Ys.height = function() {
      return this.vec[1]
    }, Ys.depth = function() {
      return this.vec[2]
    }, Ys.x0 = function() {
      return this.base[0]
    }, Ys.y0 = function() {
      return this.base[1]
    }, Ys.z0 = function() {
      return this.base[2]
    }, Ys.x1 = function() {
      return this.max[0]
    }, Ys.y1 = function() {
      return this.max[1]
    }, Ys.z1 = function() {
      return this.max[2]
    }, Ys.translate = function(ss) {
      return Ps.add(this.max, this.max, ss), Ps.add(this.base, this.base, ss), this
    }, Ys.setPosition = function(ss) {
      return Ps.add(this.max, ss, this.vec), Ps.copy(this.base, ss), this
    }, Ys.expand = function(ss) {
      var Ms = Ps.create(),
        qs = Ps.create();
      return Ps.max(Ms, ss.max, this.max), Ps.min(qs, ss.base, this.base), Ps.subtract(Ms, Ms, qs), new as(qs, Ms)
    }, Ys.intersects = function(ss) {
      return !(ss.base[0] > this.max[0]) && (!(ss.base[1] > this.max[1]) && (!(ss.base[2] > this.max[2]) && (!(ss.max[0] < this.base[0]) && (!(ss.max[1] < this.base[1]) && !(ss.max[2] < this.base[2])))))
    }, Ys.touches = function(ss) {
      var Ms = this.union(ss);
      return null !== Ms && (0 == Ms.width() || 0 == Ms.height() || 0 == Ms.depth())
    }, Ys.union = function(ss) {
      if (!this.intersects(ss)) return null;
      var Ms = Math.max(ss.base[0], this.base[0]),
        qs = Math.max(ss.base[1], this.base[1]),
        Ps = Math.max(ss.base[2], this.base[2]);
      return new as([Ms, qs, Ps], [Math.min(ss.max[0], this.max[0]) - Ms, Math.min(ss.max[1], this.max[1]) - qs, Math.min(ss.max[2], this.max[2]) - Ps])
    }
  },
  42859: ss => {
    ss.exports = function(ss, Ms, qs, Ps, as, Ys) {
      var bs = +Ms[0],
        gs = +Ms[1],
        vs = +Ms[2],
        Fs = +qs[0],
        zs = +qs[1],
        Xs = +qs[2],
        ds = Math.sqrt(Fs * Fs + zs * zs + Xs * Xs);
      if (0 === ds) throw new Error("Can't raycast along a zero vector");
      return function(ss, Ms, qs, Ps, as, Ys, bs, gs, vs, Fs) {
        for (var zs = 0, Xs = Math.floor, ds = 0 | Xs(Ms), os = 0 | Xs(qs), Bs = 0 | Xs(Ps), Os = as > 0 ? 1 : -1, is = Ys > 0 ? 1 : -1, Ds = bs > 0 ? 1 : -1, ts = Math.abs(1 / as), Gs = Math.abs(1 / Ys), Zs = Math.abs(1 / bs), Us = ts < 1 / 0 ? ts * (Os > 0 ? ds + 1 - Ms : Ms - ds) : 1 / 0, Qs = Gs < 1 / 0 ? Gs * (is > 0 ? os + 1 - qs : qs - os) : 1 / 0, Ws = Zs < 1 / 0 ? Zs * (Ds > 0 ? Bs + 1 - Ps : Ps - Bs) : 1 / 0, Es = -1; zs <= gs;) {
          var cs = ss(ds, os, Bs);
          if (cs) return vs && (vs[0] = Ms + zs * as, vs[1] = qs + zs * Ys, vs[2] = Ps + zs * bs), Fs && (Fs[0] = Fs[1] = Fs[2] = 0, 0 === Es && (Fs[0] = -Os), 1 === Es && (Fs[1] = -is), 2 === Es && (Fs[2] = -Ds)), cs;
          Us < Qs ? Us < Ws ? (ds += Os, zs = Us, Us += ts, Es = 0) : (Bs += Ds, zs = Ws, Ws += Zs, Es = 2) : Qs < Ws ? (os += is, zs = Qs, Qs += Gs, Es = 1) : (Bs += Ds, zs = Ws, Ws += Zs, Es = 2)
        }
        return vs && (vs[0] = Ms + zs * as, vs[1] = qs + zs * Ys, vs[2] = Ps + zs * bs), Fs && (Fs[0] = Fs[1] = Fs[2] = 0), 0
      }(ss, bs, gs, vs, Fs /= ds, zs /= ds, Xs /= ds, Ps = "undefined" === typeof Ps ? 64 : +Ps, as, Ys)
    }
  },
  42208: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => gs,
      f: () => Ys
    });
    var Ps = qs(3220);
    let as = null;

    function Ys(ss) {
      return null !== as && ss === as
    }

    function bs() {
      this.vss = !1, this.stopPropagation = !1, this.Fss = !1, this.disabled = !1
    }
    class gs {
      constructor(ss, Ms) {
        this.version = "0.7.0";
        var qs = Object.assign({}, new bs, Ms || {});
        this.element = ss || document, this.vss = !!qs.vss, this.stopPropagation = !!qs.stopPropagation, this.Fss = !!qs.Fss, this.disabled = !!qs.disabled, this.filterEvents = (ss, Ms) => !0, this.ignoreEvent = ss => !1, this.down = new Ps.EventEmitter, this.up = new Ps.EventEmitter, this.state = {}, this.zss = {
          dx: 0,
          dy: 0,
          cas: 0,
          Sas: 0,
          Kas: 0
        }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
          lastX: 0,
          lastY: 0,
          currID: null
        }, "loading" !== document.readyState ? Fs(this) : document.addEventListener("DOMContentLoaded", (ss => {
          Fs(this)
        }), {
          once: !0
        })
      }
      bind(ss) {
        for (var Ms = arguments.length, qs = new Array(Ms > 1 ? Ms - 1 : 0), Ps = 1; Ps < Ms; Ps++) qs[Ps - 1] = arguments[Ps];
        qs.forEach((Ms => {
          var qs = this._keyBindmap[Ms] || [];
          qs.includes(ss) || (qs.push(ss), this._keyBindmap[Ms] = qs)
        })), this.state[ss] = !!this.state[ss], this.pressCount[ss] = this.pressCount[ss] || 0, this.releaseCount[ss] = this.releaseCount[ss] || 0
      }
      unbind(ss) {
        for (var Ms in this._keyBindmap) {
          var qs = this._keyBindmap[Ms],
            Ps = qs.indexOf(ss);
          Ps > -1 && qs.splice(Ps, 1)
        }
      }
      getBindings() {
        var ss = {};
        for (var Ms in this._keyBindmap) {
          this._keyBindmap[Ms].forEach((qs => {
            ss[qs] = ss[qs] || [], ss[qs].push(Ms)
          }))
        }
        return ss
      }
      iX() {
        vs(this.zss), vs(this.pressCount), vs(this.releaseCount)
      }
    }

    function vs(ss) {
      for (var Ms in ss) ss[Ms] = 0
    }

    function Fs(ss) {
      window.addEventListener("keydown", is.bind(null, ss, !0), !1), window.addEventListener("keyup", is.bind(null, ss, !1), !1);
      var Ms = {
        passive: !0
      };
      ss.element.addEventListener("touchstart", os.bind(void 0, ss), {
        passive: !1
      }), ss.element.addEventListener("touchend", Os.bind(void 0, ss), Ms), ss.element.addEventListener("mousedown", Ds.bind(null, ss, !0), Ms), window.document.addEventListener("mouseup", Ds.bind(null, ss, !1), Ms), ss.element.addEventListener("touchmove", ts.bind(null, ss), Ms), ss.element.addEventListener("mousemove", ts.bind(null, ss), Ms), window.PointerEvent, ss.element.addEventListener("wheel", Gs.bind(null, ss), Ms), ss.element.addEventListener("contextmenu", Zs.bind(null, ss), !1), window.addEventListener("blur", Ws.bind(null, ss), !1)
    }
    var zs = 0,
      Xs = 0,
      ds = null;

    function os(ss, Ms) {
      Ms.preventDefault(), Bs(Ms)
    }

    function Bs(ss) {
      let Ms = !1;
      for (let qs = 0; qs < ss.touches.length; ++qs)
        if (ss.touches[qs].identifier === ds) {
          Ms = !0;
          break
        } if (!Ms) {
        const Ms = ss.changedTouches[0];
        zs = Ms.clientX, Xs = Ms.clientY, ds = Ms.identifier
      }
    }

    function Os(ss, Ms) {
      for (var qs = Ms.changedTouches, Ps = 0; Ps < qs.length; ++Ps) qs[Ps].identifier === ds && (ds = null)
    }

    function is(ss, Ms, qs) {
      if (!ss.ignoreEvent(qs)) try {
        Es(ss, qs), Ms && qs.isTrusted && !qs.repeat && ss._keyStates[qs.code] && cs(ss, qs.code)
      } finally {
        Ss(qs.code, Ms, ss, qs)
      }
    }

    function Ds(ss, Ms, qs) {
      if (!ss.ignoreEvent(qs)) try {
        Es(ss, qs)
      } finally {
        ! function(ss, Ms, qs) {
          if ("pointerId" in qs)
            if (Ms) {
              if (null !== ss._touches.currID) return;
              ss._touches.currID = qs.pointerId
            } else {
              if (ss._touches.currID !== qs.pointerId) return;
              ss._touches.currID = null
            } var Ps = "button" in qs ? qs.button + 1 : 1;
          Ss("Mouse" + Ps, Ms, ss, qs)
        }(ss, Ms, qs)
      }
    }

    function ts(ss, Ms) {
      var qs = Ms.movementX || Ms.mozMovementX || 0,
        Ps = Ms.movementY || Ms.mozMovementY || 0;
      if (Ms.touches && 0 === (qs | Ps)) {
        var as = function(ss) {
          Bs(ss);
          for (let Ms = 0; Ms < ss.changedTouches.length; ++Ms)
            if (ss.changedTouches[Ms].identifier == ds) {
              const qs = ss.changedTouches[Ms],
                Ps = [qs.clientX - zs, qs.clientY - Xs];
              return zs = qs.clientX, Xs = qs.clientY, Ps
            } return console.error(`Did not find touch id ${ds}`), [0, 0]
        }(Ms);
        qs = as[0], Ps = as[1]
      }
      ss.zss.dx += qs, ss.zss.dy += Ps
    }

    function Gs(ss, Ms) {
      Es(ss, Ms);
      var qs = 1;
      switch (Ms.deltaMode) {
        case 0:
          qs = 1;
          break;
        case 1:
          qs = 12;
          break;
        case 2:
          qs = ss.element.clientHeight || window.innerHeight
      }
      ss.zss.cas += (Ms.deltaX || 0) * qs, ss.zss.Sas += (Ms.deltaY || 0) * qs, ss.zss.Kas += (Ms.deltaZ || 0) * qs
    }

    function Zs(ss, Ms) {
      if (!ss.Fss) return Ms.preventDefault(), !1
    }
    var Us = {
      AltLeft: "altKey",
      AltRight: "altKey",
      ControlLeft: "ctrlKey",
      ControlRight: "ctrlKey",
      ShiftLeft: "shiftKey",
      ShiftRight: "shiftKey",
      MetaLeft: "metaKey",
      MetaRight: "metaKey"
    };

    function Qs(ss, Ms) {
      return !!ss[Us[Ms]] || ("AltRight" === Ms || "ControlLeft" === Ms) && "function" === typeof ss.getModifierState && !0 === ss.getModifierState("AltGraph")
    }

    function Ws(ss, Ms) {
      for (var qs in ss._modifiersHeldThroughBlur = {}, Us) ss._keyStates[qs] && (ss._modifiersHeldThroughBlur[qs] = !0);
      Ms && Ms.isTrusted && function() {
        try {
          return window.self !== window.top
        } catch (ss) {
          return !0
        }
      }() && (clearTimeout(ss._blurRelease), ss._blurRelease = setTimeout((function() {
        if (!document.hasFocus())
          for (var Ms in ss._modifiersHeldThroughBlur = {}, ss._keyStates) ss._keyStates[Ms] && !/^Mouse\d/.test(Ms) && cs(ss, Ms)
      }), 0))
    }

    function Es(ss, Ms) {
      var qs = ss._modifiersHeldThroughBlur;
      if (qs && Ms.isTrusted && document.hasFocus())
        for (var Ps in qs) delete qs[Ps], ss._keyStates[Ps] && Ps !== Ms.code && (Qs(Ms, Ps) || cs(ss, Ps))
    }

    function cs(ss, Ms) {
      const qs = {
          code: Ms,
          preventDefault: () => {},
          stopPropagation: () => {}
        },
        Ps = as;
      as = qs;
      try {
        Ss(Ms, !1, ss, qs)
      } finally {
        as = Ps
      }
    }

    function Ss(ss, Ms, qs, Ps) {
      var as = qs._keyBindmap[ss];
      as && (ps(qs._keyStates[ss], Ms) && (qs._keyStates[ss] = Ms, as.forEach((ss => {
        (!qs.filterEvents || qs.filterEvents(Ps, ss)) && function(ss, Ms, qs, Ps) {
          var as = Ms ? qs.pressCount : qs.releaseCount;
          as[ss] = (as[ss] || 0) + 1;
          var Ys = qs._bindPressCount[ss] || 0;
          (Ys += Ms ? 1 : -1) < 0 && (Ys = 0);
          qs._bindPressCount[ss] = Ys;
          var bs = qs.state[ss];
          if (ps(bs, Ys)) {
            qs.state[ss] = Ys > 0;
            var gs = Ms ? qs.down : qs.up;
            qs.disabled || gs.emit(ss, Ps)
          }
        }(ss, Ms, qs, Ps)
      }))), "button" in Ps || (qs.vss && !Ps.defaultPrevented && Ps.preventDefault(), qs.stopPropagation && Ps.stopPropagation()))
    }

    function ps(ss, Ms) {
      return ss ? !Ms : Ms
    }
  },
  42848: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps
    });
    class Ps {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
        this.f4 = !1, this.o9 = !1, this.uJ = 30, this.K8 = 0, this.J9 = 100, this.Fi = !1, this.fullscreen = !1, this.nG = function(ss) {}, this.W9 = function(ss, Ms, qs) {}, this.GX = function() {}, this.pG = function() {}, this.K9 = function() {}, this.onFullscreenChanged = function() {}, this.onPointerLockError = function(ss) {}, this._data = new as(Ms),
          function(ss) {
            if ("loading" === document.readyState) {
              var Ms = () => {
                document.removeEventListener("readystatechange", Ms), ss()
              };
              document.addEventListener("readystatechange", Ms)
            } else setTimeout(ss, 0)
          }((() => {
            ! function(ss) {
              var Ms = ss._data,
                qs = Ms.nowObject.now();
              Ms.lastTickStarted = qs, Ms.lastFrameStarted = qs, Ms.lastRenderStarted = qs, Ms.frameCB = () => function(ss) {
                var Ms = ss._data;
                requestAnimationFrame(Ms.frameCB), gs(ss);
                var qs = Ms.nowObject.now(),
                  Ps = qs - Ms.lastFrameStarted;
                if (Ms.lastFrameStarted = qs, ss.K8 > 0) {
                  Ms.renderAccum += Ps;
                  var as = 1e3 / ss.K8;
                  if (Ms.renderAccum < as) return;
                  Ms.renderAccum -= as, Ms.renderAccum > as && (Ms.renderAccum = as)
                }
                var Ys = qs - Ms.lastRenderStarted;
                Ms.lastRenderStarted = qs;
                var bs = 1e3 / ss.uJ,
                  vs = (qs - Ms.lastTickStarted) / bs;
                vs < 0 && (vs = 0);
                ss.W9(Ys, vs, bs), setTimeout(gs, 0, ss, !0)
              }(ss), Ms.intervalCB = () => gs(ss), requestAnimationFrame(Ms.frameCB), Ms.pollTime > 0 && (Ms.intervalID = setInterval(Ms.intervalCB, Math.max(Ms.pollTime, 1e3 / ss.uJ / 2)))
            }(this),
            function(ss, Ms) {
              if (!Ms) return;
              var qs = !1,
                Ps = !1,
                as = ss => {
                  if (!!ss !== (qs = Ms === document.pointerLockElement))
                    if (ss) {
                      var Ps = Ms.requestPointerLock();
                      Ps && Ps.catch && Ps.catch((ss => {}))
                    } else document.exitPointerLock()
                },
                Ys = ss => {
                  !!ss !== (Ps = Ms === document.fullscreenElement) && (ss ? Ms.requestFullscreen ? Ms.requestFullscreen() : Ms.webkitRequestFullscreen && Ms.webkitRequestFullscreen() : document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen && document.webkitExitFullscreen())
                };
              document.addEventListener("pointerlockchange", (Ps => {
                qs = Ms === document.pointerLockElement, ss.K9(qs)
              })), document.addEventListener("fullscreenchange", (qs => {
                Ps = Ms === document.fullscreenElement, ss.onFullscreenChanged(Ps)
              })), document.addEventListener("pointerlockerror", (Ps => {
                qs = Ms === document.pointerLockElement, ss.onPointerLockError(Ps)
              })), Object.defineProperty(ss, "Fi", {
                get: () => qs,
                set: as
              }), Object.defineProperty(ss, "fullscreen", {
                get: () => Ps,
                set: Ys
              }), Ms.addEventListener("click", (Ms => {
                ss.f4 && as(!0), ss.o9 && Ys(!0)
              }));
              var bs = () => ss.pG();
              if (window.ResizeObserver) {
                new ResizeObserver(bs).observe(Ms)
              } else window.addEventListener("resize", bs)
            }(this, ss), this.GX()
          }))
      }
    }

    function as() {
      let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      this.nowObject = performance || Date, this.pollTime = ss, this.renderAccum = 0, this.lastTickStarted = 0, this.lastFrameStarted = 0, this.lastRenderStarted = 0, this.avgTickTime = 2, this.frameCB = null, this.intervalCB = null, this.intervalID = -1
    }
    var Ys = 3,
      bs = 20;

    function gs(ss) {
      for (var Ms = ss._data, qs = 1e3 / ss.uJ, Ps = Ms.nowObject.now() + bs, as = 0; Ms.nowObject.now() >= Ms.lastTickStarted + qs && Ms.nowObject.now() < Ps && ++as <= Ys;) ss.nG(qs), Ms.lastTickStarted += qs;
      var gs = 5 * (qs + 5),
        vs = Ms.nowObject.now();
      if (vs - Ms.lastTickStarted > gs)
        for (; vs >= Ms.lastTickStarted + qs;) Ms.lastTickStarted += qs
    }
  },
  42088: (ss, Ms, qs) => {
    function Ps(ss, Ms, qs, Ps, as) {
      var Ys = {};
      return Object.keys(Ps).forEach((function(ss) {
        Ys[ss] = Ps[ss]
      })), Ys.enumerable = !!Ys.enumerable, Ys.configurable = !!Ys.configurable, ("value" in Ys || Ys.initializer) && (Ys.writable = !0), Ys = qs.slice().reverse().reduce((function(qs, Ps) {
        return Ps(ss, Ms, qs) || qs
      }), Ys), as && void 0 !== Ys.initializer && (Ys.value = Ys.initializer ? Ys.initializer.call(as) : void 0, Ys.initializer = void 0), void 0 === Ys.initializer && (Object.defineProperty(ss, Ms, Ys), Ys = null), Ys
    }
    qs.d(Ms, {
      e: () => Ps
    })
  },
  42080: (ss, Ms, qs) => {
    function Ps(ss, Ms, qs, Ps) {
      qs && Object.defineProperty(ss, Ms, {
        enumerable: qs.enumerable,
        configurable: qs.configurable,
        writable: qs.writable,
        value: qs.initializer ? qs.initializer.call(Ps) : void 0
      })
    }
    qs.d(Ms, {
      e: () => Ps
    })
  },
  41785: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys
    });
    var Ps = qs(41789);
    const as = (ss, Ms, qs) => ss ? ss.getClassName && "Mesh" === ss.getClassName() ? null : !ss.getClassName || "SubMesh" !== ss.getClassName() && "PhysicsBody" !== ss.getClassName() ? ss.clone ? ss.clone() : Array.isArray(ss) ? ss.slice() : qs && "object" === typeof ss ? {
      ...ss
    } : null : ss.clone(Ms) : null;
    class Ys {
      static DeepCopy(ss, Ms, qs, Ys) {
        let bs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const gs = function(ss) {
          const Ms = [];
          do {
            const qs = Object.getOwnPropertyNames(ss);
            for (const ss of qs) - 1 === Ms.indexOf(ss) && Ms.push(ss)
          } while (ss = Object.getPrototypeOf(ss));
          return Ms
        }(ss);
        for (const Fs of gs) {
          if ("_" === Fs[0] && (!Ys || -1 === Ys.indexOf(Fs))) continue;
          if (Fs.endsWith("Observable")) continue;
          if (qs && -1 !== qs.indexOf(Fs)) continue;
          const gs = ss[Fs],
            zs = typeof gs;
          if ("function" !== zs) try {
            if ("object" === zs)
              if (gs instanceof Uint8Array) Ms[Fs] = Uint8Array.from(gs);
              else if (gs instanceof Array) {
              if (Ms[Fs] = [], gs.length > 0)
                if ("object" == typeof gs[0])
                  for (let ss = 0; ss < gs.length; ss++) {
                    const qs = as(gs[ss], Ms, bs); - 1 === Ms[Fs].indexOf(qs) && Ms[Fs].push(qs)
                  } else Ms[Fs] = gs.slice(0)
            } else Ms[Fs] = as(gs, Ms, bs);
            else Ms[Fs] = gs
          } catch (vs) {
            Ps.e.Warn(vs.message)
          }
        }
      }
    }
  },
  41815: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => as,
      f: () => Ys,
      h: () => bs,
      k: () => gs
    });
    var Ps = qs(40196);
    class as {
      constructor(ss, Ms, qs) {
        this.gradient = ss, this.color1 = Ms, this.color2 = qs
      }
      getColorToRef(ss) {
        this.color2 ? Ps.f.LerpToRef(this.color1, this.color2, Math.random(), ss) : ss.uL(this.color1)
      }
    }
    class Ys {
      constructor(ss, Ms) {
        this.gradient = ss, this.color = Ms
      }
    }
    class bs {
      constructor(ss, Ms, qs) {
        this.gradient = ss, this.factor1 = Ms, this.factor2 = qs
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class gs {
      static GetCurrentGradient(ss, Ms, qs) {
        if (Ms[0].gradient > ss) return void qs(Ms[0], Ms[0], 1);
        for (let as = 0; as < Ms.length - 1; as++) {
          const Ps = Ms[as],
            Ys = Ms[as + 1];
          if (ss >= Ps.gradient && ss <= Ys.gradient) {
            return void qs(Ps, Ys, (ss - Ps.gradient) / (Ys.gradient - Ps.gradient))
          }
        }
        const Ps = Ms.length - 1;
        qs(Ms[Ps], Ms[Ps], 1)
      }
    }
  },
  41789: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ps
    });
    class Ps {
      static _CheckLimit(ss, Ms) {
        let qs = Ps._LogLimitOutputs[ss];
        return qs ? qs.current++ : (qs = {
          limit: Ms,
          current: 1
        }, Ps._LogLimitOutputs[ss] = qs), qs.current <= qs.limit
      }
      static _GenerateLimitMessage(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const qs = Ps._LogLimitOutputs[ss];
        if (!qs || !Ps.MessageLimitReached) return;
        const as = this._Levels[Ms];
        qs.current === qs.limit && Ps[as.name](Ps.MessageLimitReached.replace(/%LIMIT%/g, "" + qs.limit).replace(/%TYPE%/g, as.name ?? ""))
      }
      static _AddLogEntry(ss) {
        Ps._LogCache = ss + Ps._LogCache, Ps.OnNewCacheEntry && Ps.OnNewCacheEntry(ss)
      }
      static _FormatMessage(ss) {
        const Ms = ss => ss < 10 ? "0" + ss : "" + ss,
          qs = new Date;
        return "[" + Ms(qs.getHours()) + ":" + Ms(qs.getMinutes()) + ":" + Ms(qs.getSeconds()) + "]: " + ss
      }
      static _LogDisabled(ss, Ms) {}
      static _LogEnabled() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Ms = arguments.length > 1 ? arguments[1] : void 0,
          qs = arguments.length > 2 ? arguments[2] : void 0;
        const as = Array.isArray(Ms) ? Ms[0] : Ms;
        if (void 0 !== qs && !Ps._CheckLimit(as, qs)) return;
        const Ys = Ps._FormatMessage(as),
          bs = this._Levels[ss],
          gs = Array.isArray(Ms) ? Ms.slice(1) : [];
        bs.logFunc && bs.logFunc("BJS - " + Ys, ...gs);
        const vs = `<div style='color:${bs.color}'>${Ys}</div><br>`;
        Ps._AddLogEntry(vs), Ps._GenerateLimitMessage(as, ss)
      }
      static get LogCache() {
        return Ps._LogCache
      }
      static ClearLogCache() {
        Ps._LogCache = "", Ps._LogLimitOutputs = {}, Ps.errorsCount = 0
      }
      static set LogLevels(ss) {
        Ps.Log = Ps._LogDisabled, Ps.Warn = Ps._LogDisabled, Ps.Error = Ps._LogDisabled;
        const Ms = [Ps.MessageLogLevel, Ps.WarningLogLevel, Ps.ErrorLogLevel];
        for (const qs of Ms)
          if ((ss & qs) === qs) {
            const ss = this._Levels[qs];
            Ps[ss.name] = Ps._LogEnabled.bind(Ps, qs)
          }
      }
    }
    Ps.NoneLogLevel = 0, Ps.MessageLogLevel = 1, Ps.WarningLogLevel = 2, Ps.ErrorLogLevel = 4, Ps.AllLogLevel = 7, Ps.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Ps._LogCache = "", Ps._LogLimitOutputs = {}, Ps._Levels = [{}, {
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
    }], Ps.errorsCount = 0, Ps.Log = Ps._LogEnabled.bind(Ps, Ps.MessageLogLevel), Ps.Warn = Ps._LogEnabled.bind(Ps, Ps.WarningLogLevel), Ps.Error = Ps._LogEnabled.bind(Ps, Ps.ErrorLogLevel)
  },
  41820: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => bs
    });
    var Ps = qs(40067),
      as = qs(40101),
      Ys = qs(41785);
    class bs {
      constructor() {
        this.direction1 = new Ps.l(0, 1, 0), this.direction2 = new Ps.l(0, 1, 0), this.minEmitBox = new Ps.l(-.5, -.5, -.5), this.maxEmitBox = new Ps.l(.5, .5, .5)
      }
      startDirectionFunction(ss, Ms, qs, Ys) {
        const bs = (0, as.RandomRange)(this.direction1.x, this.direction2.x),
          gs = (0, as.RandomRange)(this.direction1.y, this.direction2.y),
          vs = (0, as.RandomRange)(this.direction1.z, this.direction2.z);
        if (Ys) return Ms.x = bs, Ms.y = gs, void(Ms.z = vs);
        Ps.l.TransformNormalFromFloatsToRef(bs, gs, vs, ss, Ms)
      }
      startPositionFunction(ss, Ms, qs, Ys) {
        const bs = (0, as.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          gs = (0, as.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          vs = (0, as.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (Ys) return Ms.x = bs, Ms.y = gs, void(Ms.z = vs);
        Ps.l.TransformCoordinatesFromFloatsToRef(bs, gs, vs, ss, Ms)
      }
      clone() {
        const ss = new bs;
        return Ys.d.DeepCopy(this, ss), ss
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
        return ss.type = this.getClassName(), ss.direction1 = this.direction1.mbs(), ss.direction2 = this.direction2.mbs(), ss.minEmitBox = this.minEmitBox.mbs(), ss.maxEmitBox = this.maxEmitBox.mbs(), ss
      }
      parse(ss) {
        Ps.l.FromArrayToRef(ss.direction1, 0, this.direction1), Ps.l.FromArrayToRef(ss.direction2, 0, this.direction2), Ps.l.FromArrayToRef(ss.minEmitBox, 0, this.minEmitBox), Ps.l.FromArrayToRef(ss.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  41778: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => gs,
      i: () => bs
    });
    var Ps = qs(40067),
      as = qs(40101),
      Ys = qs(41785);
    class bs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = ss, this.height = Ms, this.radiusRange = qs, this.directionRandomizer = as, this._tempVector = Ps.l.Zero()
      }
      startDirectionFunction(ss, Ms, qs, Ys, bs) {
        qs.position.subtractToRef(ss.getTranslation(), this._tempVector), this._tempVector.normalize(), Ps.l.TransformNormalToRef(this._tempVector, bs, this._tempVector);
        const gs = (0, as.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let vs = Math.atan2(this._tempVector.x, this._tempVector.z);
        vs += (0, as.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = gs, this._tempVector.x = Math.sin(vs), this._tempVector.z = Math.cos(vs), this._tempVector.normalize(), Ys ? Ms.uL(this._tempVector) : Ps.l.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, ss, Ms)
      }
      startPositionFunction(ss, Ms, qs, Ys) {
        const bs = (0, as.RandomRange)(-this.height / 2, this.height / 2),
          gs = (0, as.RandomRange)(0, 2 * Math.PI),
          vs = (0, as.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          Fs = Math.sqrt(vs) * this.radius,
          zs = Fs * Math.cos(gs),
          Xs = Fs * Math.sin(gs);
        Ys ? Ms.BPs(zs, bs, Xs) : Ps.l.TransformCoordinatesFromFloatsToRef(zs, bs, Xs, ss, Ms)
      }
      clone() {
        const ss = new bs(this.radius, this.directionRandomizer);
        return Ys.d.DeepCopy(this, ss), ss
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
    class gs extends bs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          as = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new Ps.l(0, 1, 0),
          Ys = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new Ps.l(0, 1, 0);
        super(ss, Ms, qs), this.direction1 = as, this.direction2 = Ys
      }
      startDirectionFunction(ss, Ms, qs, Ys) {
        const bs = (0, as.RandomRange)(this.direction1.x, this.direction2.x),
          gs = (0, as.RandomRange)(this.direction1.y, this.direction2.y),
          vs = (0, as.RandomRange)(this.direction1.z, this.direction2.z);
        Ys ? Ms.BPs(bs, gs, vs) : Ps.l.TransformNormalFromFloatsToRef(bs, gs, vs, ss, Ms)
      }
      clone() {
        const ss = new gs(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return Ys.d.DeepCopy(this, ss), ss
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
        return ss.direction1 = this.direction1.mbs(), ss.direction2 = this.direction2.mbs(), ss
      }
      parse(ss) {
        super.parse(ss), Ps.l.FromArrayToRef(ss.direction1, 0, this.direction1), Ps.l.FromArrayToRef(ss.direction2, 0, this.direction2)
      }
    }
  },
  41887: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Xs
    });
    const Ps = .5 * (Math.sqrt(3) - 1),
      as = (3 - Math.sqrt(3)) / 6,
      Ys = 1 / 3,
      bs = 1 / 6,
      gs = (Math.sqrt(5) - 1) / 4,
      vs = (5 - Math.sqrt(5)) / 20,
      Fs = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
      zs = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
    const Xs = class {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        const Ms = "function" == typeof ss ? ss : function(ss) {
          let Ms = 0,
            qs = 0,
            Ps = 0,
            as = 1;
          const Ys = function() {
            let ss = 4022871197;
            return function(Ms) {
              Ms = Ms.toString();
              for (let qs = 0; qs < Ms.length; qs++) {
                ss += Ms.charCodeAt(qs);
                let Ps = .02519603282416938 * ss;
                ss = Ps >>> 0, Ps -= ss, Ps *= ss, ss = Ps >>> 0, Ps -= ss, ss += 4294967296 * Ps
              }
              return 2.3283064365386963e-10 * (ss >>> 0)
            }
          }();
          Ms = Ys(" "), qs = Ys(" "), Ps = Ys(" "), Ms -= Ys(ss), Ms < 0 && (Ms += 1);
          qs -= Ys(ss), qs < 0 && (qs += 1);
          Ps -= Ys(ss), Ps < 0 && (Ps += 1);
          return function() {
            const ss = 2091639 * Ms + 2.3283064365386963e-10 * as;
            return Ms = qs, qs = Ps, Ps = ss - (as = 0 | ss)
          }
        }(ss);
        this.p = function(ss) {
          const Ms = new Uint8Array(256);
          for (let qs = 0; qs < 256; qs++) Ms[qs] = qs;
          for (let qs = 0; qs < 255; qs++) {
            const Ps = qs + ~~(ss() * (256 - qs)),
              as = Ms[qs];
            Ms[qs] = Ms[Ps], Ms[Ps] = as
          }
          return Ms
        }(Ms), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
        for (let qs = 0; qs < 512; qs++) this.perm[qs] = this.p[255 & qs], this.permMod12[qs] = this.perm[qs] % 12
      }
      noise2D(ss, Ms) {
        const qs = this.permMod12,
          Ys = this.perm;
        let bs = 0,
          gs = 0,
          vs = 0;
        const zs = (ss + Ms) * Ps,
          Xs = Math.floor(ss + zs),
          ds = Math.floor(Ms + zs),
          os = (Xs + ds) * as,
          Bs = ss - (Xs - os),
          Os = Ms - (ds - os);
        let is, Ds;
        Bs > Os ? (is = 1, Ds = 0) : (is = 0, Ds = 1);
        const ts = Bs - is + as,
          Gs = Os - Ds + as,
          Zs = Bs - 1 + 2 * as,
          Us = Os - 1 + 2 * as,
          Qs = 255 & Xs,
          Ws = 255 & ds;
        let Es = .5 - Bs * Bs - Os * Os;
        if (Es >= 0) {
          const ss = 3 * qs[Qs + Ys[Ws]];
          Es *= Es, bs = Es * Es * (Fs[ss] * Bs + Fs[ss + 1] * Os)
        }
        let cs = .5 - ts * ts - Gs * Gs;
        if (cs >= 0) {
          const ss = 3 * qs[Qs + is + Ys[Ws + Ds]];
          cs *= cs, gs = cs * cs * (Fs[ss] * ts + Fs[ss + 1] * Gs)
        }
        let Ss = .5 - Zs * Zs - Us * Us;
        if (Ss >= 0) {
          const ss = 3 * qs[Qs + 1 + Ys[Ws + 1]];
          Ss *= Ss, vs = Ss * Ss * (Fs[ss] * Zs + Fs[ss + 1] * Us)
        }
        return 70 * (bs + gs + vs)
      }
      noise3D(ss, Ms, qs) {
        const Ps = this.permMod12,
          as = this.perm;
        let gs, vs, zs, Xs;
        const ds = (ss + Ms + qs) * Ys,
          os = Math.floor(ss + ds),
          Bs = Math.floor(Ms + ds),
          Os = Math.floor(qs + ds),
          is = (os + Bs + Os) * bs,
          Ds = ss - (os - is),
          ts = Ms - (Bs - is),
          Gs = qs - (Os - is);
        let Zs, Us, Qs, Ws, Es, cs;
        Ds >= ts ? ts >= Gs ? (Zs = 1, Us = 0, Qs = 0, Ws = 1, Es = 1, cs = 0) : Ds >= Gs ? (Zs = 1, Us = 0, Qs = 0, Ws = 1, Es = 0, cs = 1) : (Zs = 0, Us = 0, Qs = 1, Ws = 1, Es = 0, cs = 1) : ts < Gs ? (Zs = 0, Us = 0, Qs = 1, Ws = 0, Es = 1, cs = 1) : Ds < Gs ? (Zs = 0, Us = 1, Qs = 0, Ws = 0, Es = 1, cs = 1) : (Zs = 0, Us = 1, Qs = 0, Ws = 1, Es = 1, cs = 0);
        const Ss = Ds - Zs + bs,
          ps = ts - Us + bs,
          Hs = Gs - Qs + bs,
          Ks = Ds - Ws + 2 * bs,
          ns = ts - Es + 2 * bs,
          Is = Gs - cs + 2 * bs,
          ks = Ds - 1 + .5,
          xs = ts - 1 + .5,
          Ls = Gs - 1 + .5,
          Ts = 255 & os,
          ls = 255 & Bs,
          As = 255 & Os;
        let fs = .6 - Ds * Ds - ts * ts - Gs * Gs;
        if (fs < 0) gs = 0;
        else {
          const ss = 3 * Ps[Ts + as[ls + as[As]]];
          fs *= fs, gs = fs * fs * (Fs[ss] * Ds + Fs[ss + 1] * ts + Fs[ss + 2] * Gs)
        }
        let Rs = .6 - Ss * Ss - ps * ps - Hs * Hs;
        if (Rs < 0) vs = 0;
        else {
          const ss = 3 * Ps[Ts + Zs + as[ls + Us + as[As + Qs]]];
          Rs *= Rs, vs = Rs * Rs * (Fs[ss] * Ss + Fs[ss + 1] * ps + Fs[ss + 2] * Hs)
        }
        let ys = .6 - Ks * Ks - ns * ns - Is * Is;
        if (ys < 0) zs = 0;
        else {
          const ss = 3 * Ps[Ts + Ws + as[ls + Es + as[As + cs]]];
          ys *= ys, zs = ys * ys * (Fs[ss] * Ks + Fs[ss + 1] * ns + Fs[ss + 2] * Is)
        }
        let Cs = .6 - ks * ks - xs * xs - Ls * Ls;
        if (Cs < 0) Xs = 0;
        else {
          const ss = 3 * Ps[Ts + 1 + as[ls + 1 + as[As + 1]]];
          Cs *= Cs, Xs = Cs * Cs * (Fs[ss] * ks + Fs[ss + 1] * xs + Fs[ss + 2] * Ls)
        }
        return 32 * (gs + vs + zs + Xs)
      }
      noise4D(ss, Ms, qs, Ps) {
        const as = this.perm;
        let Ys, bs, Fs, Xs, ds;
        const os = (ss + Ms + qs + Ps) * gs,
          Bs = Math.floor(ss + os),
          Os = Math.floor(Ms + os),
          is = Math.floor(qs + os),
          Ds = Math.floor(Ps + os),
          ts = (Bs + Os + is + Ds) * vs,
          Gs = ss - (Bs - ts),
          Zs = Ms - (Os - ts),
          Us = qs - (is - ts),
          Qs = Ps - (Ds - ts);
        let Ws = 0,
          Es = 0,
          cs = 0,
          Ss = 0;
        Gs > Zs ? Ws++ : Es++, Gs > Us ? Ws++ : cs++, Gs > Qs ? Ws++ : Ss++, Zs > Us ? Es++ : cs++, Zs > Qs ? Es++ : Ss++, Us > Qs ? cs++ : Ss++;
        const ps = Ws >= 3 ? 1 : 0,
          Hs = Es >= 3 ? 1 : 0,
          Ks = cs >= 3 ? 1 : 0,
          ns = Ss >= 3 ? 1 : 0,
          Is = Ws >= 2 ? 1 : 0,
          ks = Es >= 2 ? 1 : 0,
          xs = cs >= 2 ? 1 : 0,
          Ls = Ss >= 2 ? 1 : 0,
          Ts = Ws >= 1 ? 1 : 0,
          ls = Es >= 1 ? 1 : 0,
          As = cs >= 1 ? 1 : 0,
          fs = Ss >= 1 ? 1 : 0,
          Rs = Gs - ps + vs,
          ys = Zs - Hs + vs,
          Cs = Us - Ks + vs,
          es = Qs - ns + vs,
          hs = Gs - Is + 2 * vs,
          Ns = Zs - ks + 2 * vs,
          us = Us - xs + 2 * vs,
          Vs = Qs - Ls + 2 * vs,
          ws = Gs - Ts + 3 * vs,
          rs = Zs - ls + 3 * vs,
          ms = Us - As + 3 * vs,
          sM = Qs - fs + 3 * vs,
          MM = Gs - 1 + 4 * vs,
          qM = Zs - 1 + 4 * vs,
          PM = Us - 1 + 4 * vs,
          aM = Qs - 1 + 4 * vs,
          YM = 255 & Bs,
          bM = 255 & Os,
          gM = 255 & is,
          vM = 255 & Ds;
        let FM = .6 - Gs * Gs - Zs * Zs - Us * Us - Qs * Qs;
        if (FM < 0) Ys = 0;
        else {
          const ss = as[YM + as[bM + as[gM + as[vM]]]] % 32 * 4;
          FM *= FM, Ys = FM * FM * (zs[ss] * Gs + zs[ss + 1] * Zs + zs[ss + 2] * Us + zs[ss + 3] * Qs)
        }
        let zM = .6 - Rs * Rs - ys * ys - Cs * Cs - es * es;
        if (zM < 0) bs = 0;
        else {
          const ss = as[YM + ps + as[bM + Hs + as[gM + Ks + as[vM + ns]]]] % 32 * 4;
          zM *= zM, bs = zM * zM * (zs[ss] * Rs + zs[ss + 1] * ys + zs[ss + 2] * Cs + zs[ss + 3] * es)
        }
        let XM = .6 - hs * hs - Ns * Ns - us * us - Vs * Vs;
        if (XM < 0) Fs = 0;
        else {
          const ss = as[YM + Is + as[bM + ks + as[gM + xs + as[vM + Ls]]]] % 32 * 4;
          XM *= XM, Fs = XM * XM * (zs[ss] * hs + zs[ss + 1] * Ns + zs[ss + 2] * us + zs[ss + 3] * Vs)
        }
        let dM = .6 - ws * ws - rs * rs - ms * ms - sM * sM;
        if (dM < 0) Xs = 0;
        else {
          const ss = as[YM + Ts + as[bM + ls + as[gM + As + as[vM + fs]]]] % 32 * 4;
          dM *= dM, Xs = dM * dM * (zs[ss] * ws + zs[ss + 1] * rs + zs[ss + 2] * ms + zs[ss + 3] * sM)
        }
        let oM = .6 - MM * MM - qM * qM - PM * PM - aM * aM;
        if (oM < 0) ds = 0;
        else {
          const ss = as[YM + 1 + as[bM + 1 + as[gM + 1 + as[vM + 1]]]] % 32 * 4;
          oM *= oM, ds = oM * oM * (zs[ss] * MM + zs[ss + 1] * qM + zs[ss + 2] * PM + zs[ss + 3] * aM)
        }
        return 27 * (Ys + bs + Fs + Xs + ds)
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);