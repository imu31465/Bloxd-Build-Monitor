export const id = 179;
export const ids = [179];
export const modules = {
  9279: (rr, Lr) => {
    var tr = "trophy",
      pr = [127942],
      sr = "f091",
      Kr = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l64 0 0-73.1c-16-7.7-35.9-22-55.3-48.3-18.4-4.8-38.4-12.1-57.9-23.1-54.1-30.3-102.9-87.4-109.9-189.9-1.9-28.1 21-49.7 47.1-49.7l49.6 0c-.3-5.2-.5-10.4-.7-15.8-1-26.5 20.6-48.2 47.1-48.2zM101.5 112l-52.4 0c6.2 84.7 45.1 127.1 85.2 149.6-14.4-37.3-26.3-86-32.8-149.6zM380 256.8c40.5-23.8 77.1-66.1 83.3-144.8L411 112c-6.2 60.9-17.4 108.2-31 144.8z";
    Lr.c = {
      prefix: "fas",
      iconName: tr,
      icon: [512, 512, pr, sr, Kr]
    }, Lr.d = Lr.c
  },
  42157: (rr, Lr, tr) => {
    rr.exports = sr;
    var pr = tr(397);

    function sr(rr, Lr) {
      if (!(this instanceof sr)) return new sr(rr, Lr);
      var tr = pr.create();
      pr.add(tr, rr, Lr), this.base = pr.min(pr.create(), rr, tr), this.vec = pr.clone(Lr), this.max = pr.max(pr.create(), rr, tr), this.mag = pr.length(this.vec)
    }
    var Kr = sr.prototype;
    Kr.width = function() {
      return this.vec[0]
    }, Kr.height = function() {
      return this.vec[1]
    }, Kr.depth = function() {
      return this.vec[2]
    }, Kr.x0 = function() {
      return this.base[0]
    }, Kr.y0 = function() {
      return this.base[1]
    }, Kr.z0 = function() {
      return this.base[2]
    }, Kr.x1 = function() {
      return this.max[0]
    }, Kr.y1 = function() {
      return this.max[1]
    }, Kr.z1 = function() {
      return this.max[2]
    }, Kr.translate = function(rr) {
      return pr.add(this.max, this.max, rr), pr.add(this.base, this.base, rr), this
    }, Kr.setPosition = function(rr) {
      return pr.add(this.max, rr, this.vec), pr.copy(this.base, rr), this
    }, Kr.expand = function(rr) {
      var Lr = pr.create(),
        tr = pr.create();
      return pr.max(Lr, rr.max, this.max), pr.min(tr, rr.base, this.base), pr.subtract(Lr, Lr, tr), new sr(tr, Lr)
    }, Kr.intersects = function(rr) {
      return !(rr.base[0] > this.max[0]) && (!(rr.base[1] > this.max[1]) && (!(rr.base[2] > this.max[2]) && (!(rr.max[0] < this.base[0]) && (!(rr.max[1] < this.base[1]) && !(rr.max[2] < this.base[2])))))
    }, Kr.touches = function(rr) {
      var Lr = this.union(rr);
      return null !== Lr && (0 == Lr.width() || 0 == Lr.height() || 0 == Lr.depth())
    }, Kr.union = function(rr) {
      if (!this.intersects(rr)) return null;
      var Lr = Math.max(rr.base[0], this.base[0]),
        tr = Math.max(rr.base[1], this.base[1]),
        pr = Math.max(rr.base[2], this.base[2]);
      return new sr([Lr, tr, pr], [Math.min(rr.max[0], this.max[0]) - Lr, Math.min(rr.max[1], this.max[1]) - tr, Math.min(rr.max[2], this.max[2]) - pr])
    }
  },
  42149: rr => {
    rr.exports = function(rr, Lr, tr, pr, sr, Kr) {
      var Cr = +Lr[0],
        br = +Lr[1],
        kr = +Lr[2],
        Sr = +tr[0],
        Rr = +tr[1],
        Nr = +tr[2],
        yr = Math.sqrt(Sr * Sr + Rr * Rr + Nr * Nr);
      if (0 === yr) throw new Error("Can't raycast along a zero vector");
      return function(rr, Lr, tr, pr, sr, Kr, Cr, br, kr, Sr) {
        for (var Rr = 0, Nr = Math.floor, yr = 0 | Nr(Lr), qr = 0 | Nr(tr), Br = 0 | Nr(pr), ar = sr > 0 ? 1 : -1, er = Kr > 0 ? 1 : -1, Zr = Cr > 0 ? 1 : -1, vr = Math.abs(1 / sr), wr = Math.abs(1 / Kr), xr = Math.abs(1 / Cr), jr = vr < 1 / 0 ? vr * (ar > 0 ? yr + 1 - Lr : Lr - yr) : 1 / 0, gr = wr < 1 / 0 ? wr * (er > 0 ? qr + 1 - tr : tr - qr) : 1 / 0, cr = xr < 1 / 0 ? xr * (Zr > 0 ? Br + 1 - pr : pr - Br) : 1 / 0, lr = -1; Rr <= br;) {
          var fr = rr(yr, qr, Br);
          if (fr) return kr && (kr[0] = Lr + Rr * sr, kr[1] = tr + Rr * Kr, kr[2] = pr + Rr * Cr), Sr && (Sr[0] = Sr[1] = Sr[2] = 0, 0 === lr && (Sr[0] = -ar), 1 === lr && (Sr[1] = -er), 2 === lr && (Sr[2] = -Zr)), fr;
          jr < gr ? jr < cr ? (yr += ar, Rr = jr, jr += vr, lr = 0) : (Br += Zr, Rr = cr, cr += xr, lr = 2) : gr < cr ? (qr += er, Rr = gr, gr += wr, lr = 1) : (Br += Zr, Rr = cr, cr += xr, lr = 2)
        }
        return kr && (kr[0] = Lr + Rr * sr, kr[1] = tr + Rr * Kr, kr[2] = pr + Rr * Cr), Sr && (Sr[0] = Sr[1] = Sr[2] = 0), 0
      }(rr, Cr, br, kr, Sr /= yr, Rr /= yr, Nr /= yr, pr = "undefined" === typeof pr ? 64 : +pr, sr, Kr)
    }
  },
  41452: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => br,
      h: () => Kr
    });
    var pr = tr(3034);
    let sr = null;

    function Kr(rr) {
      return null !== sr && rr === sr
    }

    function Cr() {
      this.Q_ = !1, this.stopPropagation = !1, this.U_ = !1, this.disabled = !1
    }
    class br {
      constructor(rr, Lr) {
        this.version = "0.7.0";
        var tr = Object.assign({}, new Cr, Lr || {});
        this.element = rr || document, this.Q_ = !!tr.Q_, this.stopPropagation = !!tr.stopPropagation, this.U_ = !!tr.U_, this.disabled = !!tr.disabled, this.filterEvents = (rr, Lr) => !0, this.ignoreEvent = rr => !1, this.down = new pr.EventEmitter, this.up = new pr.EventEmitter, this.state = {}, this.K9 = {
          dx: 0,
          dy: 0,
          Jpr: 0,
          Wpr: 0,
          Ppr: 0
        }, this.pressCount = {}, this.releaseCount = {}, this._keyBindmap = {}, this._keyStates = {}, this._bindPressCount = {}, this._touches = {
          lastX: 0,
          lastY: 0,
          currID: null
        }, "loading" !== document.readyState ? Sr(this) : document.addEventListener("DOMContentLoaded", (rr => {
          Sr(this)
        }), {
          once: !0
        })
      }
      bind(rr) {
        for (var Lr = arguments.length, tr = new Array(Lr > 1 ? Lr - 1 : 0), pr = 1; pr < Lr; pr++) tr[pr - 1] = arguments[pr];
        tr.forEach((Lr => {
          var tr = this._keyBindmap[Lr] || [];
          tr.includes(rr) || (tr.push(rr), this._keyBindmap[Lr] = tr)
        })), this.state[rr] = !!this.state[rr], this.pressCount[rr] = this.pressCount[rr] || 0, this.releaseCount[rr] = this.releaseCount[rr] || 0
      }
      unbind(rr) {
        for (var Lr in this._keyBindmap) {
          var tr = this._keyBindmap[Lr],
            pr = tr.indexOf(rr);
          pr > -1 && tr.splice(pr, 1)
        }
      }
      getBindings() {
        var rr = {};
        for (var Lr in this._keyBindmap) {
          this._keyBindmap[Lr].forEach((tr => {
            rr[tr] = rr[tr] || [], rr[tr].push(Lr)
          }))
        }
        return rr
      }
      ON() {
        kr(this.K9), kr(this.pressCount), kr(this.releaseCount)
      }
    }

    function kr(rr) {
      for (var Lr in rr) rr[Lr] = 0
    }

    function Sr(rr) {
      window.addEventListener("keydown", er.bind(null, rr, !0), !1), window.addEventListener("keyup", er.bind(null, rr, !1), !1);
      var Lr = {
        passive: !0
      };
      rr.element.addEventListener("touchstart", qr.bind(void 0, rr), {
        passive: !1
      }), rr.element.addEventListener("touchend", ar.bind(void 0, rr), Lr), rr.element.addEventListener("mousedown", Zr.bind(null, rr, !0), Lr), window.document.addEventListener("mouseup", Zr.bind(null, rr, !1), Lr), rr.element.addEventListener("touchmove", vr.bind(null, rr), Lr), rr.element.addEventListener("mousemove", vr.bind(null, rr), Lr), window.PointerEvent, rr.element.addEventListener("wheel", wr.bind(null, rr), Lr), rr.element.addEventListener("contextmenu", xr.bind(null, rr), !1), window.addEventListener("blur", cr.bind(null, rr), !1)
    }
    var Rr = 0,
      Nr = 0,
      yr = null;

    function qr(rr, Lr) {
      Lr.preventDefault(), Br(Lr)
    }

    function Br(rr) {
      let Lr = !1;
      for (let tr = 0; tr < rr.touches.length; ++tr)
        if (rr.touches[tr].identifier === yr) {
          Lr = !0;
          break
        } if (!Lr) {
        const Lr = rr.changedTouches[0];
        Rr = Lr.clientX, Nr = Lr.clientY, yr = Lr.identifier
      }
    }

    function ar(rr, Lr) {
      for (var tr = Lr.changedTouches, pr = 0; pr < tr.length; ++pr) tr[pr].identifier === yr && (yr = null)
    }

    function er(rr, Lr, tr) {
      if (!rr.ignoreEvent(tr)) try {
        lr(rr, tr), Lr && tr.isTrusted && !tr.repeat && rr._keyStates[tr.code] && fr(rr, tr.code)
      } finally {
        ur(tr.code, Lr, rr, tr)
      }
    }

    function Zr(rr, Lr, tr) {
      if (!rr.ignoreEvent(tr)) try {
        lr(rr, tr)
      } finally {
        ! function(rr, Lr, tr) {
          if ("pointerId" in tr)
            if (Lr) {
              if (null !== rr._touches.currID) return;
              rr._touches.currID = tr.pointerId
            } else {
              if (rr._touches.currID !== tr.pointerId) return;
              rr._touches.currID = null
            } var pr = "button" in tr ? tr.button + 1 : 1;
          ur("Mouse" + pr, Lr, rr, tr)
        }(rr, Lr, tr)
      }
    }

    function vr(rr, Lr) {
      var tr = Lr.movementX || Lr.mozMovementX || 0,
        pr = Lr.movementY || Lr.mozMovementY || 0;
      if (Lr.touches && 0 === (tr | pr)) {
        var sr = function(rr) {
          Br(rr);
          for (let Lr = 0; Lr < rr.changedTouches.length; ++Lr)
            if (rr.changedTouches[Lr].identifier == yr) {
              const tr = rr.changedTouches[Lr],
                pr = [tr.clientX - Rr, tr.clientY - Nr];
              return Rr = tr.clientX, Nr = tr.clientY, pr
            } return console.error(`Did not find touch id ${yr}`), [0, 0]
        }(Lr);
        tr = sr[0], pr = sr[1]
      }
      rr.K9.dx += tr, rr.K9.dy += pr
    }

    function wr(rr, Lr) {
      lr(rr, Lr);
      var tr = 1;
      switch (Lr.deltaMode) {
        case 0:
          tr = 1;
          break;
        case 1:
          tr = 12;
          break;
        case 2:
          tr = rr.element.clientHeight || window.innerHeight
      }
      rr.K9.Jpr += (Lr.deltaX || 0) * tr, rr.K9.Wpr += (Lr.deltaY || 0) * tr, rr.K9.Ppr += (Lr.deltaZ || 0) * tr
    }

    function xr(rr, Lr) {
      if (!rr.U_) return Lr.preventDefault(), !1
    }
    var jr = {
      AltLeft: "altKey",
      AltRight: "altKey",
      ControlLeft: "ctrlKey",
      ControlRight: "ctrlKey",
      ShiftLeft: "shiftKey",
      ShiftRight: "shiftKey",
      MetaLeft: "metaKey",
      MetaRight: "metaKey"
    };

    function gr(rr, Lr) {
      return !!rr[jr[Lr]] || ("AltRight" === Lr || "ControlLeft" === Lr) && "function" === typeof rr.getModifierState && !0 === rr.getModifierState("AltGraph")
    }

    function cr(rr, Lr) {
      for (var tr in rr._modifiersHeldThroughBlur = {}, jr) rr._keyStates[tr] && (rr._modifiersHeldThroughBlur[tr] = !0);
      Lr && Lr.isTrusted && function() {
        try {
          return window.self !== window.top
        } catch (rr) {
          return !0
        }
      }() && (clearTimeout(rr._blurRelease), rr._blurRelease = setTimeout((function() {
        if (!document.hasFocus())
          for (var Lr in rr._modifiersHeldThroughBlur = {}, rr._keyStates) rr._keyStates[Lr] && !/^Mouse\d/.test(Lr) && fr(rr, Lr)
      }), 0))
    }

    function lr(rr, Lr) {
      var tr = rr._modifiersHeldThroughBlur;
      if (tr && Lr.isTrusted && document.hasFocus())
        for (var pr in tr) delete tr[pr], rr._keyStates[pr] && pr !== Lr.code && (gr(Lr, pr) || fr(rr, pr))
    }

    function fr(rr, Lr) {
      const tr = {
          code: Lr,
          preventDefault: () => {},
          stopPropagation: () => {}
        },
        pr = sr;
      sr = tr;
      try {
        ur(Lr, !1, rr, tr)
      } finally {
        sr = pr
      }
    }

    function ur(rr, Lr, tr, pr) {
      var sr = tr._keyBindmap[rr];
      sr && (Hr(tr._keyStates[rr], Lr) && (tr._keyStates[rr] = Lr, sr.forEach((rr => {
        (!tr.filterEvents || tr.filterEvents(pr, rr)) && function(rr, Lr, tr, pr) {
          var sr = Lr ? tr.pressCount : tr.releaseCount;
          sr[rr] = (sr[rr] || 0) + 1;
          var Kr = tr._bindPressCount[rr] || 0;
          (Kr += Lr ? 1 : -1) < 0 && (Kr = 0);
          tr._bindPressCount[rr] = Kr;
          var Cr = tr.state[rr];
          if (Hr(Cr, Kr)) {
            tr.state[rr] = Kr > 0;
            var br = Lr ? tr.down : tr.up;
            tr.disabled || br.emit(rr, pr)
          }
        }(rr, Lr, tr, pr)
      }))), "button" in pr || (tr.Q_ && !pr.defaultPrevented && pr.preventDefault(), tr.stopPropagation && pr.stopPropagation()))
    }

    function Hr(rr, Lr) {
      return rr ? !Lr : Lr
    }
  },
  42138: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => pr
    });
    class pr {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
        this.cV = !1, this.lV = !1, this.LZ = 30, this.rV = 0, this.YV = 100, this.aZ = !1, this.fullscreen = !1, this.sH = function(rr) {}, this.JV = function(rr, Lr, tr) {}, this.MN = function() {}, this.vx = function() {}, this.oV = function() {}, this.onFullscreenChanged = function() {}, this.onPointerLockError = function(rr) {}, this._data = new sr(Lr),
          function(rr) {
            if ("loading" === document.readyState) {
              var Lr = () => {
                document.removeEventListener("readystatechange", Lr), rr()
              };
              document.addEventListener("readystatechange", Lr)
            } else setTimeout(rr, 0)
          }((() => {
            ! function(rr) {
              var Lr = rr._data,
                tr = Lr.nowObject.now();
              Lr.lastTickStarted = tr, Lr.lastFrameStarted = tr, Lr.lastRenderStarted = tr, Lr.frameCB = () => function(rr) {
                var Lr = rr._data;
                requestAnimationFrame(Lr.frameCB), br(rr);
                var tr = Lr.nowObject.now(),
                  pr = tr - Lr.lastFrameStarted;
                if (Lr.lastFrameStarted = tr, rr.rV > 0) {
                  Lr.renderAccum += pr;
                  var sr = 1e3 / rr.rV;
                  if (Lr.renderAccum < sr) return;
                  Lr.renderAccum -= sr, Lr.renderAccum > sr && (Lr.renderAccum = sr)
                }
                var Kr = tr - Lr.lastRenderStarted;
                Lr.lastRenderStarted = tr;
                var Cr = 1e3 / rr.LZ,
                  kr = (tr - Lr.lastTickStarted) / Cr;
                kr < 0 && (kr = 0);
                rr.JV(Kr, kr, Cr), setTimeout(br, 0, rr, !0)
              }(rr), Lr.intervalCB = () => br(rr), requestAnimationFrame(Lr.frameCB), Lr.pollTime > 0 && (Lr.intervalID = setInterval(Lr.intervalCB, Math.max(Lr.pollTime, 1e3 / rr.LZ / 2)))
            }(this),
            function(rr, Lr) {
              if (!Lr) return;
              var tr = !1,
                pr = !1,
                sr = rr => {
                  if (!!rr !== (tr = Lr === document.pointerLockElement))
                    if (rr) {
                      var pr = Lr.requestPointerLock();
                      pr && pr.catch && pr.catch((rr => {}))
                    } else document.exitPointerLock()
                },
                Kr = rr => {
                  !!rr !== (pr = Lr === document.fullscreenElement) && (rr ? Lr.requestFullscreen ? Lr.requestFullscreen() : Lr.webkitRequestFullscreen && Lr.webkitRequestFullscreen() : document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen && document.webkitExitFullscreen())
                };
              document.addEventListener("pointerlockchange", (pr => {
                tr = Lr === document.pointerLockElement, rr.oV(tr)
              })), document.addEventListener("fullscreenchange", (tr => {
                pr = Lr === document.fullscreenElement, rr.onFullscreenChanged(pr)
              })), document.addEventListener("pointerlockerror", (pr => {
                tr = Lr === document.pointerLockElement, rr.onPointerLockError(pr)
              })), Object.defineProperty(rr, "aZ", {
                get: () => tr,
                set: sr
              }), Object.defineProperty(rr, "fullscreen", {
                get: () => pr,
                set: Kr
              }), Lr.addEventListener("click", (Lr => {
                rr.cV && sr(!0), rr.lV && Kr(!0)
              }));
              var Cr = () => rr.vx();
              if (window.ResizeObserver) {
                new ResizeObserver(Cr).observe(Lr)
              } else window.addEventListener("resize", Cr)
            }(this, rr), this.MN()
          }))
      }
    }

    function sr() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      this.nowObject = performance || Date, this.pollTime = rr, this.renderAccum = 0, this.lastTickStarted = 0, this.lastFrameStarted = 0, this.lastRenderStarted = 0, this.avgTickTime = 2, this.frameCB = null, this.intervalCB = null, this.intervalID = -1
    }
    var Kr = 3,
      Cr = 20;

    function br(rr) {
      for (var Lr = rr._data, tr = 1e3 / rr.LZ, pr = Lr.nowObject.now() + Cr, sr = 0; Lr.nowObject.now() >= Lr.lastTickStarted + tr && Lr.nowObject.now() < pr && ++sr <= Kr;) rr.sH(tr), Lr.lastTickStarted += tr;
      var br = 5 * (tr + 5),
        kr = Lr.nowObject.now();
      if (kr - Lr.lastTickStarted > br)
        for (; kr >= Lr.lastTickStarted + tr;) Lr.lastTickStarted += tr
    }
  },
  41338: (rr, Lr, tr) => {
    function pr(rr, Lr, tr, pr, sr) {
      var Kr = {};
      return Object.keys(pr).forEach((function(rr) {
        Kr[rr] = pr[rr]
      })), Kr.enumerable = !!Kr.enumerable, Kr.configurable = !!Kr.configurable, ("value" in Kr || Kr.initializer) && (Kr.writable = !0), Kr = tr.slice().reverse().reduce((function(tr, pr) {
        return pr(rr, Lr, tr) || tr
      }), Kr), sr && void 0 !== Kr.initializer && (Kr.value = Kr.initializer ? Kr.initializer.call(sr) : void 0, Kr.initializer = void 0), void 0 === Kr.initializer && (Object.defineProperty(rr, Lr, Kr), Kr = null), Kr
    }
    tr.d(Lr, {
      d: () => pr
    })
  },
  41336: (rr, Lr, tr) => {
    function pr(rr, Lr, tr, pr) {
      tr && Object.defineProperty(rr, Lr, {
        enumerable: tr.enumerable,
        configurable: tr.configurable,
        writable: tr.writable,
        value: tr.initializer ? tr.initializer.call(pr) : void 0
      })
    }
    tr.d(Lr, {
      c: () => pr
    })
  },
  41024: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Kr
    });
    var pr = tr(41029);
    const sr = (rr, Lr, tr) => rr ? rr.getClassName && "Mesh" === rr.getClassName() ? null : !rr.getClassName || "SubMesh" !== rr.getClassName() && "PhysicsBody" !== rr.getClassName() ? rr.clone ? rr.clone() : Array.isArray(rr) ? rr.slice() : tr && "object" === typeof rr ? {
      ...rr
    } : null : rr.clone(Lr) : null;
    class Kr {
      static DeepCopy(rr, Lr, tr, Kr) {
        let Cr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const br = function(rr) {
          const Lr = [];
          do {
            const tr = Object.getOwnPropertyNames(rr);
            for (const rr of tr) - 1 === Lr.indexOf(rr) && Lr.push(rr)
          } while (rr = Object.getPrototypeOf(rr));
          return Lr
        }(rr);
        for (const Sr of br) {
          if ("_" === Sr[0] && (!Kr || -1 === Kr.indexOf(Sr))) continue;
          if (Sr.endsWith("Observable")) continue;
          if (tr && -1 !== tr.indexOf(Sr)) continue;
          const br = rr[Sr],
            Rr = typeof br;
          if ("function" !== Rr) try {
            if ("object" === Rr)
              if (br instanceof Uint8Array) Lr[Sr] = Uint8Array.from(br);
              else if (br instanceof Array) {
              if (Lr[Sr] = [], br.length > 0)
                if ("object" == typeof br[0])
                  for (let rr = 0; rr < br.length; rr++) {
                    const tr = sr(br[rr], Lr, Cr); - 1 === Lr[Sr].indexOf(tr) && Lr[Sr].push(tr)
                  } else Lr[Sr] = br.slice(0)
            } else Lr[Sr] = sr(br, Lr, Cr);
            else Lr[Sr] = br
          } catch (kr) {
            pr.b.Warn(kr.message)
          }
        }
      }
    }
  },
  41056: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => sr,
      c: () => Kr,
      e: () => Cr,
      g: () => br
    });
    var pr = tr(39406);
    class sr {
      constructor(rr, Lr, tr) {
        this.gradient = rr, this.color1 = Lr, this.color2 = tr
      }
      getColorToRef(rr) {
        this.color2 ? pr.f.LerpToRef(this.color1, this.color2, Math.random(), rr) : rr.gJ(this.color1)
      }
    }
    class Kr {
      constructor(rr, Lr) {
        this.gradient = rr, this.color = Lr
      }
    }
    class Cr {
      constructor(rr, Lr, tr) {
        this.gradient = rr, this.factor1 = Lr, this.factor2 = tr
      }
      getFactor() {
        return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
      }
    }
    class br {
      static GetCurrentGradient(rr, Lr, tr) {
        if (Lr[0].gradient > rr) return void tr(Lr[0], Lr[0], 1);
        for (let sr = 0; sr < Lr.length - 1; sr++) {
          const pr = Lr[sr],
            Kr = Lr[sr + 1];
          if (rr >= pr.gradient && rr <= Kr.gradient) {
            return void tr(pr, Kr, (rr - pr.gradient) / (Kr.gradient - pr.gradient))
          }
        }
        const pr = Lr.length - 1;
        tr(Lr[pr], Lr[pr], 1)
      }
    }
  },
  41029: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr
    });
    class pr {
      static _CheckLimit(rr, Lr) {
        let tr = pr._LogLimitOutputs[rr];
        return tr ? tr.current++ : (tr = {
          limit: Lr,
          current: 1
        }, pr._LogLimitOutputs[rr] = tr), tr.current <= tr.limit
      }
      static _GenerateLimitMessage(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const tr = pr._LogLimitOutputs[rr];
        if (!tr || !pr.MessageLimitReached) return;
        const sr = this._Levels[Lr];
        tr.current === tr.limit && pr[sr.name](pr.MessageLimitReached.replace(/%LIMIT%/g, "" + tr.limit).replace(/%TYPE%/g, sr.name ?? ""))
      }
      static _AddLogEntry(rr) {
        pr._LogCache = rr + pr._LogCache, pr.OnNewCacheEntry && pr.OnNewCacheEntry(rr)
      }
      static _FormatMessage(rr) {
        const Lr = rr => rr < 10 ? "0" + rr : "" + rr,
          tr = new Date;
        return "[" + Lr(tr.getHours()) + ":" + Lr(tr.getMinutes()) + ":" + Lr(tr.getSeconds()) + "]: " + rr
      }
      static _LogDisabled(rr, Lr) {}
      static _LogEnabled() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Lr = arguments.length > 1 ? arguments[1] : void 0,
          tr = arguments.length > 2 ? arguments[2] : void 0;
        const sr = Array.isArray(Lr) ? Lr[0] : Lr;
        if (void 0 !== tr && !pr._CheckLimit(sr, tr)) return;
        const Kr = pr._FormatMessage(sr),
          Cr = this._Levels[rr],
          br = Array.isArray(Lr) ? Lr.slice(1) : [];
        Cr.logFunc && Cr.logFunc("BJS - " + Kr, ...br);
        const kr = `<div style='color:${Cr.color}'>${Kr}</div><br>`;
        pr._AddLogEntry(kr), pr._GenerateLimitMessage(sr, rr)
      }
      static get LogCache() {
        return pr._LogCache
      }
      static ClearLogCache() {
        pr._LogCache = "", pr._LogLimitOutputs = {}, pr.errorsCount = 0
      }
      static set LogLevels(rr) {
        pr.Log = pr._LogDisabled, pr.Warn = pr._LogDisabled, pr.Error = pr._LogDisabled;
        const Lr = [pr.MessageLogLevel, pr.WarningLogLevel, pr.ErrorLogLevel];
        for (const tr of Lr)
          if ((rr & tr) === tr) {
            const rr = this._Levels[tr];
            pr[rr.name] = pr._LogEnabled.bind(pr, tr)
          }
      }
    }
    pr.NoneLogLevel = 0, pr.MessageLogLevel = 1, pr.WarningLogLevel = 2, pr.ErrorLogLevel = 4, pr.AllLogLevel = 7, pr.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", pr._LogCache = "", pr._LogLimitOutputs = {}, pr._Levels = [{}, {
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
    }], pr.errorsCount = 0, pr.Log = pr._LogEnabled.bind(pr, pr.MessageLogLevel), pr.Warn = pr._LogEnabled.bind(pr, pr.WarningLogLevel), pr.Error = pr._LogEnabled.bind(pr, pr.ErrorLogLevel)
  },
  41064: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Cr
    });
    var pr = tr(39282),
      sr = tr(39319),
      Kr = tr(41024);
    class Cr {
      constructor() {
        this.direction1 = new pr.r(0, 1, 0), this.direction2 = new pr.r(0, 1, 0), this.minEmitBox = new pr.r(-.5, -.5, -.5), this.maxEmitBox = new pr.r(.5, .5, .5)
      }
      startDirectionFunction(rr, Lr, tr, Kr) {
        const Cr = (0, sr.RandomRange)(this.direction1.x, this.direction2.x),
          br = (0, sr.RandomRange)(this.direction1.y, this.direction2.y),
          kr = (0, sr.RandomRange)(this.direction1.z, this.direction2.z);
        if (Kr) return Lr.x = Cr, Lr.y = br, void(Lr.z = kr);
        pr.r.TransformNormalFromFloatsToRef(Cr, br, kr, rr, Lr)
      }
      startPositionFunction(rr, Lr, tr, Kr) {
        const Cr = (0, sr.RandomRange)(this.minEmitBox.x, this.maxEmitBox.x),
          br = (0, sr.RandomRange)(this.minEmitBox.y, this.maxEmitBox.y),
          kr = (0, sr.RandomRange)(this.minEmitBox.z, this.maxEmitBox.z);
        if (Kr) return Lr.x = Cr, Lr.y = br, void(Lr.z = kr);
        pr.r.TransformCoordinatesFromFloatsToRef(Cr, br, kr, rr, Lr)
      }
      clone() {
        const rr = new Cr;
        return Kr.e.DeepCopy(this, rr), rr
      }
      applyToShader(rr) {
        rr.setVector3("direction1", this.direction1), rr.setVector3("direction2", this.direction2), rr.setVector3("minEmitBox", this.minEmitBox), rr.setVector3("maxEmitBox", this.maxEmitBox)
      }
      buildUniformLayout(rr) {
        rr.addUniform("direction1", 3), rr.addUniform("direction2", 3), rr.addUniform("minEmitBox", 3), rr.addUniform("maxEmitBox", 3)
      }
      getEffectDefines() {
        return "#define BOXEMITTER"
      }
      getClassName() {
        return "BoxParticleEmitter"
      }
      serialize() {
        const rr = {};
        return rr.type = this.getClassName(), rr.direction1 = this.direction1.VKr(), rr.direction2 = this.direction2.VKr(), rr.minEmitBox = this.minEmitBox.VKr(), rr.maxEmitBox = this.maxEmitBox.VKr(), rr
      }
      parse(rr) {
        pr.r.FromArrayToRef(rr.direction1, 0, this.direction1), pr.r.FromArrayToRef(rr.direction2, 0, this.direction2), pr.r.FromArrayToRef(rr.minEmitBox, 0, this.minEmitBox), pr.r.FromArrayToRef(rr.maxEmitBox, 0, this.maxEmitBox)
      }
    }
  },
  41020: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => br,
      g: () => Cr
    });
    var pr = tr(39282),
      sr = tr(39319),
      Kr = tr(41024);
    class Cr {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.radius = rr, this.height = Lr, this.radiusRange = tr, this.directionRandomizer = sr, this._tempVector = pr.r.Zero()
      }
      startDirectionFunction(rr, Lr, tr, Kr, Cr) {
        tr.position.subtractToRef(rr.getTranslation(), this._tempVector), this._tempVector.normalize(), pr.r.TransformNormalToRef(this._tempVector, Cr, this._tempVector);
        const br = (0, sr.RandomRange)(-this.directionRandomizer / 2, this.directionRandomizer / 2);
        let kr = Math.atan2(this._tempVector.x, this._tempVector.z);
        kr += (0, sr.RandomRange)(-Math.PI / 2, Math.PI / 2) * this.directionRandomizer, this._tempVector.y = br, this._tempVector.x = Math.sin(kr), this._tempVector.z = Math.cos(kr), this._tempVector.normalize(), Kr ? Lr.gJ(this._tempVector) : pr.r.TransformNormalFromFloatsToRef(this._tempVector.x, this._tempVector.y, this._tempVector.z, rr, Lr)
      }
      startPositionFunction(rr, Lr, tr, Kr) {
        const Cr = (0, sr.RandomRange)(-this.height / 2, this.height / 2),
          br = (0, sr.RandomRange)(0, 2 * Math.PI),
          kr = (0, sr.RandomRange)((1 - this.radiusRange) * (1 - this.radiusRange), 1),
          Sr = Math.sqrt(kr) * this.radius,
          Rr = Sr * Math.cos(br),
          Nr = Sr * Math.sin(br);
        Kr ? Lr.jtr(Rr, Cr, Nr) : pr.r.TransformCoordinatesFromFloatsToRef(Rr, Cr, Nr, rr, Lr)
      }
      clone() {
        const rr = new Cr(this.radius, this.directionRandomizer);
        return Kr.e.DeepCopy(this, rr), rr
      }
      applyToShader(rr) {
        rr.setFloat("radius", this.radius), rr.setFloat("height", this.height), rr.setFloat("radiusRange", this.radiusRange), rr.setFloat("directionRandomizer", this.directionRandomizer)
      }
      buildUniformLayout(rr) {
        rr.addUniform("radius", 1), rr.addUniform("height", 1), rr.addUniform("radiusRange", 1), rr.addUniform("directionRandomizer", 1)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderParticleEmitter"
      }
      serialize() {
        const rr = {};
        return rr.type = this.getClassName(), rr.radius = this.radius, rr.height = this.height, rr.radiusRange = this.radiusRange, rr.directionRandomizer = this.directionRandomizer, rr
      }
      parse(rr) {
        this.radius = rr.radius, this.height = rr.height, this.radiusRange = rr.radiusRange, this.directionRandomizer = rr.directionRandomizer
      }
    }
    class br extends Cr {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          sr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new pr.r(0, 1, 0),
          Kr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new pr.r(0, 1, 0);
        super(rr, Lr, tr), this.direction1 = sr, this.direction2 = Kr
      }
      startDirectionFunction(rr, Lr, tr, Kr) {
        const Cr = (0, sr.RandomRange)(this.direction1.x, this.direction2.x),
          br = (0, sr.RandomRange)(this.direction1.y, this.direction2.y),
          kr = (0, sr.RandomRange)(this.direction1.z, this.direction2.z);
        Kr ? Lr.jtr(Cr, br, kr) : pr.r.TransformNormalFromFloatsToRef(Cr, br, kr, rr, Lr)
      }
      clone() {
        const rr = new br(this.radius, this.height, this.radiusRange, this.direction1, this.direction2);
        return Kr.e.DeepCopy(this, rr), rr
      }
      applyToShader(rr) {
        rr.setFloat("radius", this.radius), rr.setFloat("height", this.height), rr.setFloat("radiusRange", this.radiusRange), rr.setVector3("direction1", this.direction1), rr.setVector3("direction2", this.direction2)
      }
      buildUniformLayout(rr) {
        rr.addUniform("radius", 1), rr.addUniform("height", 1), rr.addUniform("radiusRange", 1), rr.addUniform("direction1", 3), rr.addUniform("direction2", 3)
      }
      getEffectDefines() {
        return "#define CYLINDEREMITTER\n#define DIRECTEDCYLINDEREMITTER"
      }
      getClassName() {
        return "CylinderDirectedParticleEmitter"
      }
      serialize() {
        const rr = super.serialize();
        return rr.direction1 = this.direction1.VKr(), rr.direction2 = this.direction2.VKr(), rr
      }
      parse(rr) {
        super.parse(rr), pr.r.FromArrayToRef(rr.direction1, 0, this.direction1), pr.r.FromArrayToRef(rr.direction2, 0, this.direction2)
      }
    }
  },
  41141: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Nr
    });
    const pr = .5 * (Math.sqrt(3) - 1),
      sr = (3 - Math.sqrt(3)) / 6,
      Kr = 1 / 3,
      Cr = 1 / 6,
      br = (Math.sqrt(5) - 1) / 4,
      kr = (5 - Math.sqrt(5)) / 20,
      Sr = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
      Rr = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0, 1, 1, -1, 0, -1, -1, 1, 0, 1, -1, 1, 0, -1, -1, -1, 0, 1, -1, -1, 0, -1, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 0]);
    const Nr = class {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
        const Lr = "function" == typeof rr ? rr : function(rr) {
          let Lr = 0,
            tr = 0,
            pr = 0,
            sr = 1;
          const Kr = function() {
            let rr = 4022871197;
            return function(Lr) {
              Lr = Lr.toString();
              for (let tr = 0; tr < Lr.length; tr++) {
                rr += Lr.charCodeAt(tr);
                let pr = .02519603282416938 * rr;
                rr = pr >>> 0, pr -= rr, pr *= rr, rr = pr >>> 0, pr -= rr, rr += 4294967296 * pr
              }
              return 2.3283064365386963e-10 * (rr >>> 0)
            }
          }();
          Lr = Kr(" "), tr = Kr(" "), pr = Kr(" "), Lr -= Kr(rr), Lr < 0 && (Lr += 1);
          tr -= Kr(rr), tr < 0 && (tr += 1);
          pr -= Kr(rr), pr < 0 && (pr += 1);
          return function() {
            const rr = 2091639 * Lr + 2.3283064365386963e-10 * sr;
            return Lr = tr, tr = pr, pr = rr - (sr = 0 | rr)
          }
        }(rr);
        this.p = function(rr) {
          const Lr = new Uint8Array(256);
          for (let tr = 0; tr < 256; tr++) Lr[tr] = tr;
          for (let tr = 0; tr < 255; tr++) {
            const pr = tr + ~~(rr() * (256 - tr)),
              sr = Lr[tr];
            Lr[tr] = Lr[pr], Lr[pr] = sr
          }
          return Lr
        }(Lr), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
        for (let tr = 0; tr < 512; tr++) this.perm[tr] = this.p[255 & tr], this.permMod12[tr] = this.perm[tr] % 12
      }
      noise2D(rr, Lr) {
        const tr = this.permMod12,
          Kr = this.perm;
        let Cr = 0,
          br = 0,
          kr = 0;
        const Rr = (rr + Lr) * pr,
          Nr = Math.floor(rr + Rr),
          yr = Math.floor(Lr + Rr),
          qr = (Nr + yr) * sr,
          Br = rr - (Nr - qr),
          ar = Lr - (yr - qr);
        let er, Zr;
        Br > ar ? (er = 1, Zr = 0) : (er = 0, Zr = 1);
        const vr = Br - er + sr,
          wr = ar - Zr + sr,
          xr = Br - 1 + 2 * sr,
          jr = ar - 1 + 2 * sr,
          gr = 255 & Nr,
          cr = 255 & yr;
        let lr = .5 - Br * Br - ar * ar;
        if (lr >= 0) {
          const rr = 3 * tr[gr + Kr[cr]];
          lr *= lr, Cr = lr * lr * (Sr[rr] * Br + Sr[rr + 1] * ar)
        }
        let fr = .5 - vr * vr - wr * wr;
        if (fr >= 0) {
          const rr = 3 * tr[gr + er + Kr[cr + Zr]];
          fr *= fr, br = fr * fr * (Sr[rr] * vr + Sr[rr + 1] * wr)
        }
        let ur = .5 - xr * xr - jr * jr;
        if (ur >= 0) {
          const rr = 3 * tr[gr + 1 + Kr[cr + 1]];
          ur *= ur, kr = ur * ur * (Sr[rr] * xr + Sr[rr + 1] * jr)
        }
        return 70 * (Cr + br + kr)
      }
      noise3D(rr, Lr, tr) {
        const pr = this.permMod12,
          sr = this.perm;
        let br, kr, Rr, Nr;
        const yr = (rr + Lr + tr) * Kr,
          qr = Math.floor(rr + yr),
          Br = Math.floor(Lr + yr),
          ar = Math.floor(tr + yr),
          er = (qr + Br + ar) * Cr,
          Zr = rr - (qr - er),
          vr = Lr - (Br - er),
          wr = tr - (ar - er);
        let xr, jr, gr, cr, lr, fr;
        Zr >= vr ? vr >= wr ? (xr = 1, jr = 0, gr = 0, cr = 1, lr = 1, fr = 0) : Zr >= wr ? (xr = 1, jr = 0, gr = 0, cr = 1, lr = 0, fr = 1) : (xr = 0, jr = 0, gr = 1, cr = 1, lr = 0, fr = 1) : vr < wr ? (xr = 0, jr = 0, gr = 1, cr = 0, lr = 1, fr = 1) : Zr < wr ? (xr = 0, jr = 1, gr = 0, cr = 0, lr = 1, fr = 1) : (xr = 0, jr = 1, gr = 0, cr = 1, lr = 1, fr = 0);
        const ur = Zr - xr + Cr,
          Hr = vr - jr + Cr,
          Er = wr - gr + Cr,
          Yr = Zr - cr + 2 * Cr,
          Fr = vr - lr + 2 * Cr,
          ir = wr - fr + 2 * Cr,
          nr = Zr - 1 + .5,
          Dr = vr - 1 + .5,
          Tr = wr - 1 + .5,
          Jr = 255 & qr,
          Wr = 255 & Br,
          Pr = 255 & ar;
        let or = .6 - Zr * Zr - vr * vr - wr * wr;
        if (or < 0) br = 0;
        else {
          const rr = 3 * pr[Jr + sr[Wr + sr[Pr]]];
          or *= or, br = or * or * (Sr[rr] * Zr + Sr[rr + 1] * vr + Sr[rr + 2] * wr)
        }
        let Or = .6 - ur * ur - Hr * Hr - Er * Er;
        if (Or < 0) kr = 0;
        else {
          const rr = 3 * pr[Jr + xr + sr[Wr + jr + sr[Pr + gr]]];
          Or *= Or, kr = Or * Or * (Sr[rr] * ur + Sr[rr + 1] * Hr + Sr[rr + 2] * Er)
        }
        let Ar = .6 - Yr * Yr - Fr * Fr - ir * ir;
        if (Ar < 0) Rr = 0;
        else {
          const rr = 3 * pr[Jr + cr + sr[Wr + lr + sr[Pr + fr]]];
          Ar *= Ar, Rr = Ar * Ar * (Sr[rr] * Yr + Sr[rr + 1] * Fr + Sr[rr + 2] * ir)
        }
        let dr = .6 - nr * nr - Dr * Dr - Tr * Tr;
        if (dr < 0) Nr = 0;
        else {
          const rr = 3 * pr[Jr + 1 + sr[Wr + 1 + sr[Pr + 1]]];
          dr *= dr, Nr = dr * dr * (Sr[rr] * nr + Sr[rr + 1] * Dr + Sr[rr + 2] * Tr)
        }
        return 32 * (br + kr + Rr + Nr)
      }
      noise4D(rr, Lr, tr, pr) {
        const sr = this.perm;
        let Kr, Cr, Sr, Nr, yr;
        const qr = (rr + Lr + tr + pr) * br,
          Br = Math.floor(rr + qr),
          ar = Math.floor(Lr + qr),
          er = Math.floor(tr + qr),
          Zr = Math.floor(pr + qr),
          vr = (Br + ar + er + Zr) * kr,
          wr = rr - (Br - vr),
          xr = Lr - (ar - vr),
          jr = tr - (er - vr),
          gr = pr - (Zr - vr);
        let cr = 0,
          lr = 0,
          fr = 0,
          ur = 0;
        wr > xr ? cr++ : lr++, wr > jr ? cr++ : fr++, wr > gr ? cr++ : ur++, xr > jr ? lr++ : fr++, xr > gr ? lr++ : ur++, jr > gr ? fr++ : ur++;
        const Hr = cr >= 3 ? 1 : 0,
          Er = lr >= 3 ? 1 : 0,
          Yr = fr >= 3 ? 1 : 0,
          Fr = ur >= 3 ? 1 : 0,
          ir = cr >= 2 ? 1 : 0,
          nr = lr >= 2 ? 1 : 0,
          Dr = fr >= 2 ? 1 : 0,
          Tr = ur >= 2 ? 1 : 0,
          Jr = cr >= 1 ? 1 : 0,
          Wr = lr >= 1 ? 1 : 0,
          Pr = fr >= 1 ? 1 : 0,
          or = ur >= 1 ? 1 : 0,
          Or = wr - Hr + kr,
          Ar = xr - Er + kr,
          dr = jr - Yr + kr,
          Ir = gr - Fr + kr,
          Xr = wr - ir + 2 * kr,
          Mr = xr - nr + 2 * kr,
          hr = jr - Dr + 2 * kr,
          mr = gr - Tr + 2 * kr,
          Gr = wr - Jr + 3 * kr,
          Qr = xr - Wr + 3 * kr,
          Vr = jr - Pr + 3 * kr,
          zr = gr - or + 3 * kr,
          Ur = wr - 1 + 4 * kr,
          rL = xr - 1 + 4 * kr,
          LL = jr - 1 + 4 * kr,
          tL = gr - 1 + 4 * kr,
          pL = 255 & Br,
          sL = 255 & ar,
          KL = 255 & er,
          CL = 255 & Zr;
        let bL = .6 - wr * wr - xr * xr - jr * jr - gr * gr;
        if (bL < 0) Kr = 0;
        else {
          const rr = sr[pL + sr[sL + sr[KL + sr[CL]]]] % 32 * 4;
          bL *= bL, Kr = bL * bL * (Rr[rr] * wr + Rr[rr + 1] * xr + Rr[rr + 2] * jr + Rr[rr + 3] * gr)
        }
        let kL = .6 - Or * Or - Ar * Ar - dr * dr - Ir * Ir;
        if (kL < 0) Cr = 0;
        else {
          const rr = sr[pL + Hr + sr[sL + Er + sr[KL + Yr + sr[CL + Fr]]]] % 32 * 4;
          kL *= kL, Cr = kL * kL * (Rr[rr] * Or + Rr[rr + 1] * Ar + Rr[rr + 2] * dr + Rr[rr + 3] * Ir)
        }
        let SL = .6 - Xr * Xr - Mr * Mr - hr * hr - mr * mr;
        if (SL < 0) Sr = 0;
        else {
          const rr = sr[pL + ir + sr[sL + nr + sr[KL + Dr + sr[CL + Tr]]]] % 32 * 4;
          SL *= SL, Sr = SL * SL * (Rr[rr] * Xr + Rr[rr + 1] * Mr + Rr[rr + 2] * hr + Rr[rr + 3] * mr)
        }
        let RL = .6 - Gr * Gr - Qr * Qr - Vr * Vr - zr * zr;
        if (RL < 0) Nr = 0;
        else {
          const rr = sr[pL + Jr + sr[sL + Wr + sr[KL + Pr + sr[CL + or]]]] % 32 * 4;
          RL *= RL, Nr = RL * RL * (Rr[rr] * Gr + Rr[rr + 1] * Qr + Rr[rr + 2] * Vr + Rr[rr + 3] * zr)
        }
        let NL = .6 - Ur * Ur - rL * rL - LL * LL - tL * tL;
        if (NL < 0) yr = 0;
        else {
          const rr = sr[pL + 1 + sr[sL + 1 + sr[KL + 1 + sr[CL + 1]]]] % 32 * 4;
          NL *= NL, yr = NL * NL * (Rr[rr] * Ur + Rr[rr + 1] * rL + Rr[rr + 2] * LL + Rr[rr + 3] * tL)
        }
        return 27 * (Kr + Cr + Sr + Nr + yr)
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);