export const id = 31;
export const ids = [31];
export const modules = {
  40312: (ff, tf, If) => {
    If.d(tf, {
      d: () => Yf,
      f: () => lf,
      h: () => Bf,
      l: () => kf,
      p: () => Kf
    });
    var bf = If(77),
      ef = If(1293),
      Lf = If.n(ef),
      nf = If(4531),
      Ef = If(440),
      af = If(3952),
      df = If(5780),
      sf = If(28),
      Df = If(2439),
      zf = If(36),
      uf = If(2455),
      Xf = If(22),
      of = If(2375),
      Cf = If(1708),
      wf = If(11342),
      Uf = If(2399),
      Jf = If(1379),
      rf = If(40320),
      Tf = If(1474);
    const Of = 7e3;

    function kf() {
      const {
        loadingOverlayVisible: ff,
        openInGameMenuName: tf,
        openEverythingMenuName: If
      } = (0, Xf.m)(["loadingOverlayVisible", "openInGameMenuName", "openEverythingMenuName"]), bf = (0, df.f)();
      return ff || null !== tf || null !== If || bf
    }

    function Kf(ff, tf, If) {
      const ef = (0, bf.useRef)(If);
      ef.current = If;
      const Lf = (0, bf.useRef)({
        card: ff,
        ms: 0
      });
      (0, bf.useEffect)((() => {
        if (tf || null === ff) return;
        Lf.current.card !== ff && (Lf.current = {
          card: ff,
          ms: 0
        });
        const If = Lf.current,
          bf = performance.now(),
          nf = setTimeout((() => {
            ef.current()
          }), Of - If.ms);
        return () => {
          clearTimeout(nf), If.ms += performance.now() - bf
        }
      }), [tf, ff])
    }
    const lf = (0, bf.memo)((function() {
      const {
        isTouchScreen: ff
      } = (0, Xf.m)(["isTouchScreen"]), tf = (0, Cf.u)();
      (0, nf.b)();
      const If = (0, af.j)("showBasicMovementControls"),
        [ef, df] = (0, bf.useState)("movement"),
        Df = "movement" === ef,
        uf = tf && !1 !== If;
      (0, bf.useEffect)((() => {
        "padActions" !== ef || uf || df("done")
      }), [ef, uf]);
      const of = kf();
      Kf("done" === ef ? null : ef, of, (() => {
        df("movement" === ef && (0, Cf.i)() ? "padActions" : "done")
      }));
      const wf = zf.l.getItem(Ef.Pb) > 2,
        Uf = (!ff || tf) && Df && !1 !== If,
        Jf = "padActions" === ef && uf,
        Of = (0, bf.useRef)(null);
      (0, rf.d)(!wf && !of && Uf, Of), (0, rf.d)(!wf && !of && Jf);
      const lf = !wf && Uf;
      return (0, bf.useEffect)((() => {
        lf && !of && sf.f.Os("controlsTutorialShown", "movement")
      }), [lf, of]), wf ? (0, Tf.jsx)(Af, {
        showingMovementControls: !1
      }) : (0, Tf.jsxs)(Tf.Fragment, {
        children: [Uf ? (0, Tf.jsxs)("div", {
          ref: Of,
          className: Lf()("ControlsTutorialDiv", {
            Covered: of
          }),
          children: [(0, Tf.jsx)(Bf, {}), (0, Tf.jsx)(Yf, {
            header: "Sprint",
            noaAction: "sprint"
          }), (0, Tf.jsx)(Yf, {
            header: "Jump",
            noaAction: "jump"
          })]
        }) : null, Jf && (0, Tf.jsx)(Qf, {
          covered: of
        }), (0, Tf.jsx)(Af, {
          showingMovementControls: "done" !== ef
        })]
      })
    }));

    function Bf() {
      const ff = (0, Cf.u)();
      return (0, Tf.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Tf.jsx)("div", {
          className: "KeyHeader",
          children: "Move"
        }), ff && (0, Tf.jsx)(of.b, {
          noaAction: "forward"
        }), !ff && (0, Tf.jsxs)(Tf.Fragment, {
          children: [(0, Tf.jsx)("div", {
            className: "WasdKeysTopRow",
            children: (0, Tf.jsx)(of.b, {
              noaAction: "forward"
            })
          }), (0, Tf.jsxs)("div", {
            className: "WasdKeysBottomRow",
            children: [(0, Tf.jsx)(of.b, {
              noaAction: "left"
            }), (0, Tf.jsx)(of.b, {
              noaAction: "backward"
            }), (0, Tf.jsx)(of.b, {
              noaAction: "right"
            })]
          })]
        })]
      })
    }

    function Qf(ff) {
      let {
        covered: tf
      } = ff;
      const {
        t: If
      } = (0, Jf.B)(), bf = (0, af.j)("useInventory");
      return (0, Tf.jsxs)("div", {
        className: Lf()("ControlsTutorialDiv", {
          Covered: tf
        }),
        children: [(0, Tf.jsx)(Yf, {
          header: If("controller:tutorialMine"),
          noaAction: "primary-fire"
        }), (0, Tf.jsx)(Yf, {
          header: If("controller:tutorialPlace"),
          noaAction: "alt-fire"
        }), !1 !== bf && (0, Tf.jsx)(Yf, {
          header: If("controller:tutorialInventory"),
          noaAction: "OpenInventory"
        }), (0, Tf.jsx)(Yf, {
          header: If("controller:tutorialPause"),
          noaAction: "OpenSettings"
        })]
      })
    }

    function Yf(ff) {
      let {
        header: tf,
        noaAction: If
      } = ff;
      return (0, Tf.jsxs)("div", {
        className: "KeyControlDiv",
        children: [(0, Tf.jsx)("div", {
          className: "KeyHeader",
          children: tf
        }), (0, Tf.jsx)(of.b, {
          noaAction: If
        })]
      })
    }

    function Af(ff) {
      let {
        showingMovementControls: tf
      } = ff;
      const {
        isTouchScreen: If
      } = (0, Xf.m)(["isTouchScreen"]), ef = (0, Cf.u)(), Lf = (0, Uf.b)("OpenShop"), [nf, Ef] = (0, bf.useState)(!1), df = `SeenShopControls|${(0,uf.g)("connectedGame",(ff=>ff.gameNameWithVariation))}`, of = () => (!(0, Cf.i)() || null !== (0, wf.e)("OpenShop")) && !zf.l.getItem(df) && Df.d.get("shopInfo") && !tf, Jf = () => (Ef(!0), zf.l.setItem(df, !0), (0, Cf.i)() || sf.f.Os("showShopTouchTutorial"), setTimeout((() => {
        Ef(!1)
      }), 7e3));
      (0, bf.useEffect)((() => {
        let ff;
        const tf = sf.f.subscribe("showShopTutorial", (() => {
          of() && (ff = Jf())
        }));
        return () => {
          clearTimeout(ff), sf.f.unsubscribe(tf)
        }
      }), [tf]);
      const rf = (0, bf.useRef)();
      return (0, af.i)("currencyAmounts", (ff => {
        if (of()) {
          let If = !1;
          const bf = Df.d.get("shopInfo");
          for (const ef in bf) {
            for (const Lf in bf[ef].items) {
              var tf;
              const nf = bf[ef].items[Lf];
              if (void 0 !== nf.currency && ff[nf.currency] && nf.cost <= ff[nf.currency].amount && (null === (tf = nf.hidden) || void 0 === tf || !tf)) {
                If = !0;
                break
              }
            }
            if (If) break
          }
          If && (rf.current = Jf())
        }
      })), (0, bf.useEffect)((() => () => {
        clearTimeout(rf.current)
      }), [tf]), !nf || ef && !Lf ? null : (0, Tf.jsx)("div", {
        className: "ControlsTutorialDiv",
        children: If && !ef ? null : (0, Tf.jsx)(Yf, {
          header: "Shop",
          noaAction: "OpenShop"
        })
      })
    }
  },
  40482: (ff, tf, If) => {
    If.d(tf, {
      d: () => of,
      f: () => Xf,
      i: () => Jf,
      k: () => wf,
      o: () => Uf,
      r: () => Cf,
      s: () => uf
    });
    var bf = If(77),
      ef = If(1293),
      Lf = If.n(ef),
      nf = If(40475),
      Ef = If(28),
      af = If(3927),
      df = If(1788),
      sf = If(5711),
      Df = If(40487),
      zf = If(1474);

    function uf(ff, tf) {
      const If = (0, bf.useRef)(null);
      return (0, bf.useLayoutEffect)((() => (nf.i.set(ff, If.current, tf), () => {
        nf.i.set(ff, null)
      })), [ff, tf]), If
    }
    const Xf = {
        Crouch: "C",
        Jump: "J",
        Use: "U",
        Primary: "P",
        Attack: "A",
        Game: "G",
        Context: "X",
        Zoom: "Z",
        Drop: "D"
      },
      of = (0, bf.forwardRef)((function(ff, tf) {
        let {
          slot: If,
          canvasZone: ef = !1,
          lit: nf = !1,
          label: af,
          className: df,
          children: Df,
          ...uf
        } = ff;
        return (0, bf.useEffect)((() => (Ef.f.Os(sf.e), () => {
          Ef.f.Os(sf.e)
        })), []), (0, zf.jsx)("div", {
          ref: tf,
          className: Lf()("TouchKeyHit", `TouchSlot${If}`, df, {
            CanvasZone: ef
          }),
          ...uf,
          children: (0, zf.jsxs)("div", {
            className: Lf()("TouchKey", {
              Lit: nf,
              Labelled: void 0 !== af
            }),
            children: [Df, void 0 !== af && (0, zf.jsx)("span", {
              className: "TouchKeyLabel",
              children: af
            })]
          })
        })
      }));

    function Cf(ff, tf) {
      (0, bf.useEffect)((() => () => {
        tf.current && (tf.current = !1, (0, af.w)(ff, !1, {
          isTrusted: !0,
          timeStamp: performance.now()
        }))
      }), [])
    }

    function wf(ff) {
      const tf = tf => If => {
        (0, df.g)(If.currentTarget, tf), ff(tf, If.nativeEvent)
      };
      return {
        onPointerDown: tf(!0),
        onPointerUp: tf(!1),
        onPointerCancel: tf(!1)
      }
    }

    function Uf(ff, tf) {
      const If = (0, bf.useRef)(!1);
      Cf(ff, If);
      const ef = (0, bf.useRef)(null),
        Lf = (tf, bf) => {
          tf && If.current && (0, af.w)(ff, !1, bf), If.current = tf, (0, af.w)(ff, tf, bf)
        },
        nf = () => {
          If.current && (ef.current && (0, df.g)(ef.current, !1), Lf(!1, {
            isTrusted: !0,
            timeStamp: performance.now()
          }))
        };
      (0, bf.useEffect)((() => {
        tf || nf()
      }), [tf]);
      const Ef = (0, Df.e)(nf, {
        pressesOnPointerDown: !0
      });
      return {
        keyRef: ef,
        handlers: {
          ...Ef,
          ...wf(Lf)
        }
      }
    }

    function Jf(ff, tf) {
      return ff.filter((ff => null !== ff)).slice(0, tf.length).map(((ff, If) => {
        const ef = tf[If];
        return (0, zf.jsx)(bf.Fragment, {
          children: ff.render(ef)
        }, `${ff.id}:${ef}`)
      }))
    }
  },
  40320: (ff, tf, If) => {
    If.d(tf, {
      c: () => af,
      d: () => Ef,
      g: () => df
    });
    var bf = If(77);
    const ef = new Set,
      Lf = new Set;

    function nf() {
      for (const ff of Lf) ff()
    }

    function Ef(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      (0, bf.useEffect)((() => ff ? function() {
        const ff = {
          element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
        };
        return ef.add(ff), nf(), () => {
          ef.delete(ff) && nf()
        }
      }(tf) : void 0), [ff, tf]), (0, bf.useEffect)((() => {
        ff && nf()
      }), [ff, If])
    }

    function af() {
      const ff = [];
      for (const {
          element: If
        }
        of ef) {
        var tf;
        if (null === If) return {
          anywhere: !0,
          boxes: []
        };
        const bf = null === (tf = If.current) || void 0 === tf ? void 0 : tf.getBoundingClientRect();
        bf && bf.width > 0 && ff.push(bf)
      }
      return {
        anywhere: !1,
        boxes: ff
      }
    }

    function df(ff) {
      return Lf.add(ff), () => {
        Lf.delete(ff)
      }
    }
  },
  40487: (ff, tf, If) => {
    If.d(tf, {
      e: () => nf
    });
    var bf = If(77);
    const ef = new Set;

    function Lf(ff) {
      const tf = new Set(Array.from(ff.touches, (ff => ff.identifier)));
      for (const If of ef) {
        for (const ff of If.ids) tf.has(ff) || If.ids.delete(ff);
        if (0 === If.ids.size) {
          ef.delete(If);
          If.pressesOnPointerDown && "touchstart" === ff.type && Array.from(ff.changedTouches).some((ff => ff.target instanceof Node && If.element.contains(ff.target))) || If.release()
        }
      }
    }
    if ("undefined" !== typeof window)
      for (const Ef of ["touchstart", "touchmove"]) window.addEventListener(Ef, Lf, {
        capture: !0,
        passive: !0
      });

    function nf(ff) {
      let {
        pressesOnPointerDown: tf = !1
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const If = (0, bf.useRef)(ff);
      If.current = ff;
      const Lf = (0, bf.useRef)({
        ids: new Set,
        element: null,
        pressesOnPointerDown: tf,
        release: () => {
          If.current()
        }
      });
      (0, bf.useEffect)((() => {
        const ff = Lf.current;
        return () => {
          ef.delete(ff), ff.ids.clear()
        }
      }), []);
      const nf = ff => {
        const tf = Lf.current;
        for (const If of Array.from(ff.changedTouches)) tf.ids.delete(If.identifier);
        0 === tf.ids.size && ef.delete(tf)
      };
      return {
        onTouchStart: ff => {
          const tf = Lf.current;
          tf.element = ff.currentTarget;
          for (const If of Array.from(ff.changedTouches)) If.target instanceof Node && ff.currentTarget.contains(If.target) && tf.ids.add(If.identifier);
          tf.ids.size > 0 && ef.add(tf)
        },
        onTouchEnd: nf,
        onTouchCancel: nf
      }
    }
  },
  11342: (ff, tf, If) => {
    If.d(tf, {
      e: () => nf,
      f: () => af,
      j: () => Ef
    });
    If(28);
    var bf = If(2408),
      ef = If(1720),
      Lf = If(1708);
    const nf = ff => {
        var tf, If;
        return (0, Lf.i)() && null !== (tf = null === (If = (0, ef.d)()) || void 0 === If ? void 0 : If.getGlyphForNoaAction(ff)) && void 0 !== tf ? tf : null
      },
      Ef = "controllerGlyph:",
      af = ff => ff.startsWith(Ef);
    Lf.c, bf.i, bf.e
  },
  64724: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => xI
    });
    const bf = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
    var ef = If(77),
      Lf = If(3982),
      nf = If(1293),
      Ef = If.n(nf),
      af = If(22),
      df = If(1708),
      sf = If(36),
      Df = If(1379),
      zf = If(40312),
      uf = If(1761),
      Xf = If(28);
    var of = If(64726), Cf = If(64731);
    const wf = 2 * Math.PI * 17;

    function Uf(ff, tf, If) {
      const {
        santaMarketMinX: bf,
        santaMarketMinZ: ef,
        santaMarketSize: Lf
      } = ff;
      return (0, Cf.b)(tf, If, {
        mapMinX: bf,
        mapMaxX: bf + Lf,
        mapMinZ: ef,
        mapMaxZ: ef + Lf
      })
    }

    function Jf(ff) {
      const tf = 100 / 3;
      return [ff % 3 * tf, Math.floor(ff / 3) * tf]
    }

    function rf(ff, tf, If) {
      return function(ff, tf, If, bf, ef) {
        const Lf = If / 3,
          nf = ff => Math.min(2, Math.max(0, Math.floor(ff / Lf)));
        return 3 * nf(ef - tf) + 2 - nf(bf - ff)
      }(ff.santaMarketMinX, ff.santaMarketMinZ, ff.santaMarketSize, tf, If)
    }
    const Tf = "secretSantaDistrictEntered",
      Of = "data-here";
    class kf {
      constructor() {
        this.here = -1, this.lastLeft = 0, this.lastTop = 0, this.lastAt = 0, this.drawnHere = -1, this.drawnCell = null, this.bannerAt = [], this.banner = null, this.bannerSeq = 0
      }
      reset() {
        this.here = -1, this.bannerAt = [], this.setBanner(null)
      }
      unbind() {
        this.drawnHere = -1, this.drawnCell = null
      }
      getBanner() {
        return this.banner && performance.now() - this.banner.at < 2200 ? this.banner : null
      }
      update(ff, tf, If, bf, ef) {
        const Lf = performance.now(),
          nf = 100 / ff.santaMarketSize,
          Ef = 4 + .008 * Math.min(1e3, Lf - this.lastAt),
          af = Math.hypot(tf - this.lastLeft, If - this.lastTop) > Ef * nf;
        this.lastLeft = tf, this.lastTop = If, this.lastAt = Lf;
        const df = af ? -1 : this.here,
          sf = function(ff, tf, If, bf, ef) {
            if (ff >= 0) {
              const tf = 100 / 3,
                [Lf, nf] = Jf(ff);
              if (If >= Lf - ef && If <= Lf + tf + ef && bf >= nf - ef && bf <= nf + tf + ef) return ff
            }
            return tf
          }(df, bf, tf, If, 1.5 * nf);
        if (sf !== this.here) {
          var Df, zf;
          this.here = sf;
          const tf = ff.santaMarketDistricts[sf];
          df >= 0 && Lf - (null !== (Df = this.bannerAt[sf]) && void 0 !== Df ? Df : -1 / 0) >= 8e3 ? (this.bannerAt[sf] = Lf, this.bannerSeq++, this.setBanner({
            key: tf,
            seq: this.bannerSeq,
            at: Lf
          })) : (null === (zf = this.getBanner()) || void 0 === zf ? void 0 : zf.key) !== tf && this.setBanner(null)
        }
        var uf, Xf;
        this.here !== this.drawnHere && (null === (uf = this.drawnCell) || void 0 === uf || uf.removeAttribute(Of), this.drawnCell = ef.querySelector(`[data-district="${this.here}"]`), null === (Xf = this.drawnCell) || void 0 === Xf || Xf.setAttribute(Of, ""), this.drawnHere = this.here)
      }
      dispose() {
        this.unbind(), this.reset()
      }
      setBanner(ff) {
        null === ff && null === this.banner || (this.banner = ff, Xf.f.Os(Tf, ff))
      }
    }
    const Kf = {
        blend: "person-walking",
        clues: "magnifying-glass",
        bells: "bells",
        tree: "tree-christmas",
        coal: "coins",
        caught: "eyes",
        coaled: "user-secret",
        give: "gift"
      },
      lf = ["blend", "clues", "bells", "tree", "coal"],
      Bf = "secretSantaGiftedTipNext";
    const Qf = "secretSantaTipChanged";
    class Yf {
      constructor() {
        this.shown = null, this.count = 0, this.Qe = null, this.hideTimer = null
      }
      Fs(ff) {
        this.clearTimers(), this.Qe = setTimeout((() => {
          var tf;
          this.Qe = null;
          const {
            tip: If,
            next: bf
          } = function(ff, tf) {
            if ("caught" === ff || "coaled" === ff) return {
              tip: ff,
              next: tf
            };
            const If = tf % lf.length;
            return {
              tip: lf[If],
              next: If + 1
            }
          }(ff, null !== (tf = sf.l.getItem(Bf)) && void 0 !== tf ? tf : 0);
          "gifted" === ff && sf.l.setItem(Bf, bf), this.showNow(If)
        }), 700)
      }
      show(ff) {
        this.clearTimers(), this.showNow(ff)
      }
      clear() {
        this.clearTimers(), this.set(null)
      }
      showNow(ff) {
        this.set({
          tip: ff,
          id: ++this.count
        }), this.hideTimer = setTimeout((() => {
          this.hideTimer = null, this.set(null)
        }), 6e3)
      }
      getShown() {
        return this.shown
      }
      set(ff) {
        ff !== this.shown && (this.shown = ff, Xf.f.Os(Qf, ff))
      }
      clearTimers() {
        this.Qe && (clearTimeout(this.Qe), this.Qe = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
      }
    }
    class Af {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.at = ff, this.minSpanMs = tf, this.element = null, this.animation = null
      }
      bind(ff, tf, If) {
        this.element = ff, this.run(tf, If)
      }
      run(ff) {
        var tf;
        let If = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e4;
        if (null === (tf = this.animation) || void 0 === tf || tf.cancel(), this.animation = null, !this.element || null === ff) return;
        const bf = Math.max(1, If, this.minSpanMs),
          ef = bf - If,
          Lf = ff => Math.max(0, Math.min(1, ff / bf));
        this.animation = this.element.animate([this.at(Lf(Math.max(0, ff) + ef)), this.at(Lf(ef))], {
          duration: Math.max(1, ff),
          fill: "forwards"
        })
      }
    }

    function Sf() {
      return new Af((ff => ({
        opacity: .5 + .5 * ff
      })), 5e3)
    }
    class Vf {
      constructor() {
        this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
      }
      press(ff, tf, If) {
        var bf, ef;
        this.forgetOldRoundTrips(ff);
        const Lf = ff - this.lastPressAt;
        if (this.lastPressAt = ff, Lf < this.quietMs() || this.awaitingTimedOut(ff) || "idle" !== this.state || If || ff < this.cooldownUntil || null === tf) return 0;
        const nf = Math.max(0, tf.awaySpeed) * ((null !== (bf = this.averageRoundTrip) && void 0 !== bf ? bf : 300) / 1e3);
        return tf.UD + nf > 5 ? 0 : (this.state = "predicted", this.predictedAt = ff, 500 + (null !== (ef = this.averageRoundTrip) && void 0 !== ef ? ef : 0))
      }
      Fs(ff, tf, If) {
        const bf = tf > 0 || !If,
          ef = "predicted" === this.state;
        return If && (this.cooldownUntil = ff + 1e3), bf && ef ? this.learnRoundTrip(ff, ff - this.predictedAt) : bf && this.awaitingTimedOut(ff) && (this.timedOutPressAt = null), tf > 0 ? (this.state = "confirmed", ef ? null : {
          kind: "start",
          ms: tf
        }) : "idle" === this.state ? null : (this.state = "idle", {
          kind: "end",
          done: If
        })
      }
      expired(ff) {
        var tf;
        return !("predicted" !== this.state || ff - this.predictedAt < 1200 + (null !== (tf = this.averageRoundTrip) && void 0 !== tf ? tf : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(ff, ff - this.predictedAt), !0)
      }
      stop() {
        this.state = "idle", this.cooldownUntil = 0, this.timedOutPressAt = null
      }
      quietMs() {
        var ff;
        const tf = this.recentRoundTrips.reduce(((ff, tf) => {
          let {
            ms: If
          } = tf;
          return Math.max(ff, If)
        }), null !== (ff = this.averageRoundTrip) && void 0 !== ff ? ff : 0);
        return Math.max(300, tf > 0 ? 1.5 * tf + 300 : 1e3)
      }
      awaitingTimedOut(ff) {
        return null !== this.timedOutPressAt && ff - this.timedOutPressAt >= 3500 && (this.timedOutPressAt = null), null !== this.timedOutPressAt
      }
      forgetOldRoundTrips(ff) {
        for (; this.recentRoundTrips.length > 0 && ff - this.recentRoundTrips[0].at > 3e4;) this.recentRoundTrips.shift()
      }
      learnRoundTrip(ff, tf) {
        const If = Math.min(2e3, Math.max(0, tf));
        this.averageRoundTrip = null === this.averageRoundTrip ? If : this.averageRoundTrip + .3 * (If - this.averageRoundTrip), this.recentRoundTrips.push({
          at: ff,
          ms: If
        })
      }
    }
    const jf = "secretSantaHudChanged",
      Rf = "SecretSantaHudShown",
      Pf = "SecretSantaMatchOrFinish",
      yf = "SecretSantaNaughtyLock",
      mf = ["Wrapping", "Naughty", "Cancelled"],
      hf = {
        shown: !1,
        market: null,
        hint: null,
        status: null,
        endsAt: 0,
        naughtyEndsAt: 0,
        treeLitAt: 0,
        nextHintAt: 0,
        pulse: 0,
        bells: 0,
        rush: !1,
        rushBannerAt: 0
      };
    class vf {
      constructor(ff) {
        this.onWrapStart = ff, this.view = hf, this.endTimer = null, this.finishEndTimer = null, this.map = null, this.arrow = null, this.countdown = new Af((ff => ({
          strokeDashoffset: 1 - ff
        }))), this.targetGlow = Sf(), this.circleFade = Sf(), this.targetFreshAt = 0, this.ring = null, this.ringFill = null, this.ringAnimation = null, this.ringEndAnimation = null, this.flash = null, this.flashAnimation = null, this.wrap = new Vf, this.district = new kf, this.tips = new Yf, this.drawnArrow = "", this.drawnInCircle = !1, this.bindMap = ff => {
          this.map = ff, this.drawnInCircle = !1, this.district.unbind()
        }, this.bindArrow = ff => {
          this.arrow = ff, this.drawnArrow = ""
        }, this.bindCountdown = ff => {
          this.countdown.bind(ff, this.hintMsLeft())
        }, this.bindTargetGlow = ff => {
          this.targetGlow.bind(ff, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindCircleFade = ff => {
          this.circleFade.bind(ff, this.hintMsLeft(), this.targetFadeMs())
        }, this.bindRing = ff => {
          var tf;
          this.stopRing(), this.ring = ff, this.ringFill = null !== (tf = null === ff || void 0 === ff ? void 0 : ff.querySelector(".SecretSantaRingFill")) && void 0 !== tf ? tf : null;
          const If = this.view.naughtyEndsAt - performance.now();
          ff && If > 0 && this.runRing("Naughty", If)
        }, this.bindFlash = ff => {
          var tf;
          null === (tf = this.flashAnimation) || void 0 === tf || tf.cancel(), this.flashAnimation = null, this.flash = ff
        }
      }
      getView() {
        return this.view
      }
      receiveMarket(ff) {
        this.district.reset(), this.tips.clear(), this.Os({
          ...this.view,
          market: ff,
          bells: 0,
          rush: !1,
          rushBannerAt: 0
        })
      }
      receiveBells(ff) {
        ff !== this.view.bells && this.Os({
          ...this.view,
          bells: ff
        })
      }
      receiveHint(ff) {
        const tf = this.view.hint,
          If = Nf(this.view.nextHintAt, performance.now() + ff.santaHintNextInMs, 1e3),
          bf = If > this.view.nextHintAt,
          ef = !tf || tf.santaHintContract !== ff.santaHintContract || tf.santaHintDistrict !== ff.santaHintDistrict || tf.santaHintCircleX !== ff.santaHintCircleX || tf.santaHintCircleZ !== ff.santaHintCircleZ,
          Lf = "hunting" === ff.santaHintState && (bf || ef) ? this.view.pulse + 1 : this.view.pulse;
        Lf !== this.view.pulse && (this.targetFreshAt = performance.now()), this.Os({
          ...this.view,
          hint: ff,
          nextHintAt: If,
          pulse: Lf
        }), this.restartCountdown()
      }
      receiveStatus(ff) {
        var tf, If;
        const bf = performance.now(),
          ef = Nf(this.view.endsAt, bf + ff.santaStatusMsLeft),
          Lf = ff.santaStatusNaughtyMs > 0 ? Nf(this.view.naughtyEndsAt, bf + ff.santaStatusNaughtyMs) : 0,
          nf = 0 !== Lf && 0 === this.view.naughtyEndsAt,
          Ef = null !== (tf = ff.santaStatusTreeLitInMs) && void 0 !== tf ? tf : null,
          af = null === Ef ? 0 : Nf(this.view.treeLitAt, bf + Ef),
          df = !0 === ff.santaStatusRush,
          sf = df && 0 === this.view.rushBannerAt ? bf : this.view.rushBannerAt;
        this.Os({
          ...this.view,
          status: ff,
          endsAt: ef,
          naughtyEndsAt: Lf,
          treeLitAt: af,
          rush: df,
          rushBannerAt: sf,
          shown: ff.santaStatusMsLeft > 0
        }), this.scheduleEnd(ef - bf), nf ? this.runRing("Naughty", ff.santaStatusNaughtyMs) : 0 === Lf && null !== (If = this.ring) && void 0 !== If && If.classList.contains("Naughty") && this.stopRing()
      }
      pressGift(ff, tf) {
        if (!this.view.shown) return;
        const If = this.wrap.press(ff, tf, this.view.naughtyEndsAt > ff);
        If > 0 && this.startWrapRing(Math.max(1, If - (performance.now() - ff)))
      }
      receiveWrap(ff, tf) {
        const If = this.wrap.Fs(performance.now(), ff, tf);
        "start" === (null === If || void 0 === If ? void 0 : If.kind) ? this.startWrapRing(If.ms): "end" === (null === If || void 0 === If ? void 0 : If.kind) && this.endWrapRing(If.done)
      }
      snowBlink() {
        var ff, tf, If;
        null === (ff = this.flashAnimation) || void 0 === ff || ff.cancel();
        this.flashAnimation = null !== (tf = null === (If = this.flash) || void 0 === If ? void 0 : If.animate([{
          opacity: 1
        }, {
          opacity: 1,
          offset: .24,
          easing: "ease-in"
        }, {
          opacity: 0
        }], {
          duration: 500
        })) && void 0 !== tf ? tf : null
      }
      frame(ff, tf) {
        this.wrap.expired(performance.now()) && this.endWrapRing(!1);
        const {
          market: If,
          hint: bf
        } = this.view;
        if (!this.view.shown || !If || !tf || !this.arrow || !this.map) return;
        const [ef, Lf] = Uf(If, tf[0], tf[2]), nf = Math.min(100, Math.max(0, ef)), Ef = Math.min(100, Math.max(0, Lf)), af = Math.min(95, Math.max(5, nf)), df = Math.min(95, Math.max(5, Ef)), sf = Math.round(180 * function(ff) {
          return ff - of.g
        }(ff) / Math.PI), Df = `${af.toFixed(1)}% ${df.toFixed(1)}% ${sf}`;
        Df !== this.drawnArrow && (this.drawnArrow = Df, this.arrow.style.left = `${af.toFixed(1)}%`, this.arrow.style.top = `${df.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${sf}deg)`), this.district.update(If, nf, Ef, rf(If, tf[0], tf[2]), this.map);
        const zf = "hunting" === (null === bf || void 0 === bf ? void 0 : bf.santaHintState) ? bf : null,
          uf = null !== zf && function(ff, tf) {
            let [If, , bf] = tf;
            const {
              santaHintCircleX: ef,
              santaHintCircleZ: Lf,
              santaHintCircleR: nf
            } = ff;
            return null !== ef && null !== Lf && nf > 0 && Math.hypot(If - ef, bf - Lf) <= nf
          }(zf, tf);
        uf !== this.drawnInCircle && (this.drawnInCircle = uf, this.map.toggleAttribute("data-in-circle", uf))
      }
      dispose() {
        var ff;
        null !== this.endTimer && (window.clearTimeout(this.endTimer), this.endTimer = null), this.clearFinishEnd(), document.body.classList.remove(Pf), this.countdown.bind(null, null), this.targetGlow.bind(null, null), this.circleFade.bind(null, null), this.stopRing(), null === (ff = this.flashAnimation) || void 0 === ff || ff.cancel(), this.flashAnimation = null, this.map = this.arrow = this.ring = this.flash = null, this.ringFill = null, this.district.dispose(), this.tips.clear(), document.body.classList.remove(Rf, yf), this.view = hf
      }
      Os(ff) {
        this.view = ff, document.body.classList.toggle(Rf, ff.shown), document.body.classList.toggle(yf, ff.shown && 0 !== ff.naughtyEndsAt), ff.shown && (this.clearFinishEnd(), document.body.classList.add(Pf)), Xf.f.Os(jf, ff, !0)
      }
      scheduleEnd(ff) {
        null !== this.endTimer && window.clearTimeout(this.endTimer), this.endTimer = window.setTimeout((() => {
          this.endTimer = null, this.wrap.stop(), this.Os({
            ...this.view,
            shown: !1,
            endsAt: 0,
            naughtyEndsAt: 0,
            treeLitAt: 0,
            bells: 0,
            rush: !1
          }), this.stopRing(), this.clearFinishEnd(), this.finishEndTimer = window.setTimeout((() => {
            this.finishEndTimer = null, document.body.classList.remove(Pf)
          }), 13e3)
        }), ff)
      }
      clearFinishEnd() {
        null !== this.finishEndTimer && (window.clearTimeout(this.finishEndTimer), this.finishEndTimer = null)
      }
      targetFadeMs() {
        return this.view.nextHintAt - this.targetFreshAt
      }
      hintMsLeft() {
        var ff;
        return "hunting" === (null === (ff = this.view.hint) || void 0 === ff ? void 0 : ff.santaHintState) ? this.view.nextHintAt - performance.now() : null
      }
      restartCountdown() {
        const ff = this.hintMsLeft();
        this.countdown.run(ff), this.targetGlow.run(ff, this.targetFadeMs()), this.circleFade.run(ff, this.targetFadeMs())
      }
      runRing(ff, tf) {
        if (this.stopRing(), !this.ring || !this.ringFill) return;
        this.ring.classList.add(ff);
        const [If, bf] = "Wrapping" === ff ? [wf, 0] : [0, wf], ef = [{
          strokeDashoffset: If
        }, {
          strokeDashoffset: bf
        }], Lf = this.ringFill.animate(ef, {
          duration: tf,
          fill: "forwards"
        });
        this.ringAnimation = Lf, "Naughty" === ff && (Lf.onfinish = () => {
          this.ringAnimation === Lf && this.stopRing()
        })
      }
      startWrapRing(ff) {
        this.runRing("Wrapping", ff), this.onWrapStart()
      }
      endWrapRing(ff) {
        const tf = this.ring;
        if (null === tf || void 0 === tf || !tf.classList.contains("Wrapping")) return;
        var If, bf;
        ff ? null === (If = this.ringAnimation) || void 0 === If || If.finish() : null === (bf = this.ringAnimation) || void 0 === bf || bf.pause();
        tf.classList.toggle("Cancelled", !ff);
        const ef = tf.animate([{
          opacity: 1,
          scale: 1
        }, {
          opacity: 0,
          scale: ff ? 1.6 : .8
        }], {
          duration: ff ? 350 : 300,
          easing: ff ? "ease-out" : "ease-in",
          fill: "forwards"
        });
        this.ringEndAnimation = ef, ef.onfinish = () => {
          this.ringEndAnimation === ef && this.stopRing()
        }
      }
      stopRing() {
        var ff, tf, If;
        null === (ff = this.ringAnimation) || void 0 === ff || ff.cancel(), null === (tf = this.ringEndAnimation) || void 0 === tf || tf.cancel(), this.ringAnimation = this.ringEndAnimation = null, null === (If = this.ring) || void 0 === If || If.classList.remove(...mf)
      }
    }

    function Nf(ff, tf) {
      return 0 === ff || tf - ff > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? tf : Math.min(ff, tf)
    }
    var Gf = If(1474);
    const Zf = "secretSantaControlsShown",
      xf = (0, ef.memo)((function(ff) {
        let {
          controller: tf
        } = ff;
        const {
          isTouchScreen: If
        } = (0, af.m)(["isTouchScreen"]), bf = (0, df.u)(), {
          t: Lf
        } = (0, Df.B)(), nf = (0, uf.f)(jf, tf.getView()).shown, Xf = (0, zf.l)(), [of] = (0, ef.useState)((() => {
          var ff;
          return null !== (ff = sf.l.getItem(Zf)) && void 0 !== ff ? ff : 0
        })), [Cf, wf] = (0, ef.useState)(of >= 2), [Uf, Jf] = (0, ef.useState)(!1), rf = (0, ef.useRef)(!1), Tf = If && !bf, Of = !Cf && Uf && nf && !Tf;
        return (0, ef.useEffect)((() => {
          if (!nf || Uf || Cf) return;
          const ff = setTimeout((() => {
            Jf(!0)
          }), 16500);
          return () => {
            clearTimeout(ff)
          }
        }), [nf, Uf, Cf]), (0, ef.useEffect)((() => {
          !Of || Xf || rf.current || (rf.current = !0, sf.l.setItem(Zf, of + 1))
        }), [Of, Xf, of]), (0, ef.useEffect)((() => {
          !Cf && Uf && nf && Tf && (tf.tips.show("give"), sf.l.setItem(Zf, of + 1), wf(!0))
        }), [Cf, Uf, nf, Tf, tf, of]), (0, zf.p)(Of ? "secretSanta" : null, Xf, (() => {
          wf(!0)
        })), Of ? (0, Gf.jsxs)("div", {
          className: Ef()("ControlsTutorialDiv", {
            Covered: Xf
          }),
          children: [(0, Gf.jsx)(zf.h, {}), (0, Gf.jsx)(zf.d, {
            header: "Jump",
            noaAction: "jump"
          }), (0, Gf.jsx)(zf.d, {
            header: Lf("secretSantaHud:givePresent"),
            noaAction: "alt-fire"
          }), bf && (0, Gf.jsx)(zf.d, {
            header: Lf("controller:tutorialPause"),
            noaAction: "OpenSettings"
          })]
        }) : null
      }));
    var Mf = If(88),
      Wf = If(1686),
      qf = If(40482),
      gf = If(5711);

    function pf() {
      return document.querySelector(".TouchComponentsButtons")
    }
    const Ff = (0, ef.memo)((function(ff) {
      let {
        controller: tf,
        aim: If
      } = ff;
      const bf = (0, uf.f)(jf, tf.getView()).shown,
        {
          clientEscMenuOptions: Lf
        } = (0, af.m)(["clientEscMenuOptions"]),
        nf = Lf.touchActionButtons ? qf.f.Context : qf.f.Primary,
        [Ef, df] = (0, ef.useState)(pf);
      return (0, uf.e)(gf.e, (() => {
        df(pf())
      })), bf && null !== Ef && void 0 !== Ef && Ef.isConnected ? (0, Mf.createPortal)((0, Gf.jsx)(Hf, {
        aim: If,
        slot: nf
      }, nf), Ef) : null
    }));

    function Hf(ff) {
      let {
        aim: tf,
        slot: If
      } = ff;
      const {
        t: bf
      } = (0, Df.B)();
      return (0, Gf.jsx)(qf.d, {
        ref: tf.bindKey,
        slot: If,
        className: "SecretSantaGiveKey",
        label: bf("secretSantaHud:giveKey"),
        ...(0, qf.k)((ff => {
          ff && tf.press()
        })),
        children: (0, Gf.jsx)(Wf.b, {
          name: "gift"
        })
      })
    }
    var ft = If(876);

    function tt(ff, tf, If) {
      const bf = If[0] - ff[0],
        ef = If[2] - ff[2],
        Lf = Math.hypot(tf[0], tf[2]);
      let nf = ff[1];
      const Ef = Lf > 0 ? (bf * tf[0] + ef * tf[2]) / Lf : 0;
      Ef > 0 && (nf += tf[1] / Lf * Ef), nf = Math.max(If[1], Math.min(If[1] + 1.8, nf));
      const af = [bf, nf - ff[1], ef],
        df = Math.hypot(af[0], af[1], af[2]),
        sf = Math.hypot(tf[0], tf[1], tf[2]);
      if (0 === df || 0 === sf) return 0;
      const Df = (af[0] * tf[0] + af[1] * tf[1] + af[2] * tf[2]) / (df * sf);
      return 180 * Math.acos(Math.max(-1, Math.min(1, Df))) / Math.PI
    }
    const It = [1, .82, .3],
      bt = ft.d.Dz * ft.d.playerEyeToHeightRatio;
    class et {
      constructor(ff, tf) {
        this.api = ff, this.give = tf, this.key = null, this.picked = null, this.ring = 0, this.lastSentAt = -1 / 0, this.shown = !1, this.shownCheckedAt = -1 / 0, this.candidates = [], this.feet = [], this.drawn = [0, 0, 0], this.eye = [0, 0, 0], this.anchor = [0, 0, 0], this.ringScale = [1, 1, 1], this.bindKey = ff => {
          this.key = ff, this.shownCheckedAt = -1 / 0, ff || (this.setShown(!1), this.setPicked(null))
        }
      }
      frame(ff, tf, If) {
        this.refreshShown();
        const bf = this.shown && tf && !If ? this.wz(ff, tf) : null;
        this.setPicked(bf), null !== bf && this.drawRing(bf)
      }
      press() {
        const ff = performance.now();
        null === this.picked || ff - this.lastSentAt < 300 || (this.lastSentAt = ff, this.give(this.picked))
      }
      dispose() {
        this.setShown(!1), this.setPicked(null), 0 !== this.ring && (this.api.disposeGameMesh(this.ring), this.ring = 0), this.key = null
      }
      refreshShown() {
        const ff = performance.now();
        if (ff - this.shownCheckedAt >= 250) {
          this.shownCheckedAt = ff;
          const tf = this.key;
          this.setShown(null !== tf && null !== tf.offsetParent && "visible" === getComputedStyle(tf).visibility)
        }
      }
      setShown(ff) {
        ff !== this.shown && (this.shown = ff, document.body.classList.toggle("SecretSantaGiveKeyOn", ff))
      }
      wz(ff, tf) {
        const {
          api: If,
          drawn: bf,
          eye: ef
        } = this;
        return ef[0] = tf[0], ef[1] = tf[1] + bt, ef[2] = tf[2], this.candidates.length = 0, If.forEachEntity((Lf => {
            if (If.isLocalPlayer(Lf) || !If.isEntityInteractable(Lf) || !If.isEntityDrawn(Lf) || !If.readDrawnPosition(Lf, bf)) return;
            const nf = Math.hypot(bf[0] - tf[0], bf[1] - tf[1], bf[2] - tf[2]);
            if (nf > 5 || tt(ef, ff.cameraDirection, bf) > 90) return;
            const Ef = this.feet[this.candidates.length] ??= [0, 0, 0];
            Ef[0] = bf[0], Ef[1] = bf[1], Ef[2] = bf[2], this.candidates.push({
              id: Lf,
              feet: Ef,
              UD: nf
            })
          })),
          function(ff, tf, If, bf) {
            var ef, Lf;
            let nf = null,
              Ef = 1 / 0;
            for (const af of If) {
              const If = tt(ff, tf, af.feet);
              If > 20 || (If < Ef || If === Ef && null !== nf && af.UD < nf.UD) && bf(af) && (nf = af, Ef = If)
            }
            return null !== (ef = null === (Lf = nf) || void 0 === Lf ? void 0 : Lf.id) && void 0 !== ef ? ef : null
          }(ff.cameraPosition, ff.cameraDirection, this.candidates, (ff => this.canSee(ef, ff.feet)))
      }
      canSee(ff, tf) {
        const {
          api: If
        } = this, bf = tf[0] - ff[0], ef = tf[1] + 1.2 - ff[1], Lf = tf[2] - ff[2], nf = Math.ceil(Math.hypot(bf, ef, Lf) / .25);
        for (let Ef = 1; Ef < nf; Ef++) {
          const tf = Ef / nf;
          if (If.isSolidToPlayerBlockId(If.getBlockId(Math.floor(ff[0] + bf * tf), Math.floor(ff[1] + ef * tf), Math.floor(ff[2] + Lf * tf)))) return !1
        }
        return !0
      }
      setPicked(ff) {
        var tf, If;
        ff !== this.picked && (this.picked = ff, null === (tf = this.key) || void 0 === tf || null === (If = tf.firstElementChild) || void 0 === If || If.classList.toggle("Lit", null !== ff), null === ff && 0 !== this.ring && this.api.setGameMesh(this.ring, {
          visible: !1
        }))
      }
      drawRing(ff) {
        const {
          anchor: tf
        } = this;
        if (!this.api.readDrawnPosition(ff, tf)) return;
        tf[1] += .06, 0 === this.ring && (this.ring = this.api.createGameMesh(function() {
          const ff = [],
            tf = [];
          for (let If = 0; If < 40; If++) {
            const bf = If / 40 * Math.PI * 2,
              [ef, Lf] = [Math.cos(bf), Math.sin(bf)];
            ff.push(.48 * ef, 0, .48 * Lf, .66 * ef, 0, .66 * Lf);
            const [nf, Ef] = [2 * If, 2 * If + 1], [af, df] = [(If + 1) % 40 * 2, (If + 1) % 40 * 2 + 1];
            tf.push(nf, Ef, df, nf, df, af, nf, df, Ef, nf, af, df)
          }
          return {
            positions: ff,
            indices: tf
          }
        }(), {
          rgb: It,
          alpha: .9
        }, tf));
        const If = 1 + .08 * Math.sin(performance.now() / 900 * Math.PI * 2);
        this.ringScale[0] = If, this.ringScale[2] = If, this.api.setGameMesh(this.ring, {
          anchor: tf,
          visible: !0,
          scale: this.ringScale
        })
      }
    }
    var Lt = If(40495),
      nt = If(37571),
      Et = If(1297),
      dt = If(40519);
    const ct = (0, ef.memo)((function(ff) {
      let {
        controller: tf,
        naughtyEndsAt: If
      } = ff;
      return (0, Gf.jsxs)("div", {
        ref: tf.bindRing,
        className: "SecretSantaRing",
        children: [(0, Gf.jsxs)("svg", {
          viewBox: "0 0 40 40",
          "aria-hidden": "true",
          children: [(0, Gf.jsx)("circle", {
            className: "SecretSantaRingTrack",
            cx: "20",
            cy: "20",
            r: 17
          }), (0, Gf.jsx)("circle", {
            className: "SecretSantaRingFill",
            cx: "20",
            cy: "20",
            r: 17,
            style: {
              strokeDasharray: wf,
              strokeDashoffset: wf
            }
          })]
        }), If > 0 && (0, Gf.jsx)(st, {
          endsAt: If
        })]
      })
    }));

    function st(ff) {
      let {
        endsAt: tf
      } = ff;
      const {
        t: If
      } = (0, Df.B)(), bf = (0, dt.f)(tf);
      return bf <= 0 ? null : (0, Gf.jsxs)("div", {
        className: "SecretSantaNaughty SmallTextBold",
        children: [(0, Gf.jsxs)("span", {
          className: "SecretSantaNaughtyTitle",
          children: [(0, Gf.jsx)(Wf.b, {
            name: "ban",
            "aria-hidden": "true"
          }), " ", If("secretSantaHud:naughty")]
        }), (0, Gf.jsx)("span", {
          children: If("secretSantaHud:naughtyWait", {
            seconds: bf
          })
        })]
      })
    }
    const Dt = "user-magnifying-glass",
      zt = "eyes",
      ut = "tree-christmas",
      Xt = {
        gingerbreadLane: "gingerbread-man",
        toyRow: "teddy-bear",
        iceRink: "ice-skate",
        carousel: "horse-saddle",
        greatTree: "tree-christmas",
        cocoaCorner: "mug-hot",
        lanternWalk: "lamp-street",
        marketGate: "archway",
        santasGrotto: "hat-santa"
      };

    function ot(ff) {
      return ff && Xt[ff] || "snowflake"
    }
    const Ct = "SecretSantaDistrictBanner",
      wt = {
        animationDuration: "2200ms"
      },
      Ut = (0, ef.memo)((function(ff) {
        let {
          controller: tf
        } = ff;
        const {
          t: If
        } = (0, Df.B)(), bf = (0, uf.f)(Tf, tf.district.getBanner());
        return bf ? (0, Gf.jsxs)("div", {
          className: Ef()(Ct, `District-${bf.key}`),
          style: wt,
          children: [(0, Gf.jsx)("span", {
            className: "SecretSantaDistrictBannerIcon",
            children: (0, Gf.jsx)(Wf.b, {
              name: ot(bf.key)
            })
          }), If(`secretSantaHud:district_${bf.key}`)]
        }, bf.seq) : null
      }));
    var Jt = If(2455),
      rt = If(1440);
    const Tt = "\x01",
      Ot = "\x02";

    function kt(ff) {
      let {
        scarf: tf,
        className: If
      } = ff;
      const {
        t: bf
      } = (0, Df.B)();
      return (0, Gf.jsxs)("span", {
        className: Ef()("SecretSantaScarf", `Scarf-${tf}`, If),
        children: [(0, Gf.jsx)("span", {
          className: "SecretSantaScarfSwatch"
        }), bf(`secretSantaHud:scarfName_${tf}`)]
      })
    }
    const Kt = {
      santa: "data:image/png;base64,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",
      elf: "data:image/png;base64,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",
      bobble: "data:image/png;base64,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",
      antlers: "data:image/png;base64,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"
    };

    function lt(ff) {
      let {
        hat: tf,
        className: If
      } = ff;
      const {
        t: bf
      } = (0, Df.B)();
      return (0, Gf.jsxs)("span", {
        className: Ef()("SecretSantaHat", `Hat-${tf}`, If),
        children: [(0, Gf.jsx)("img", {
          className: "SecretSantaHatIcon",
          src: Kt[tf],
          alt: "",
          draggable: !1
        }), bf(`secretSantaHud:hatName_${tf}`)]
      })
    }

    function Bt(ff) {
      let {
        scarf: tf,
        hat: If
      } = ff;
      const {
        t: bf
      } = (0, Df.B)();
      return (0, Gf.jsx)(Gf.Fragment, {
        children: Qt(bf("secretSantaHud:lookName", {
          scarf: Tt,
          hat: Ot
        }), (0, Gf.jsx)(kt, {
          scarf: tf
        }), (0, Gf.jsx)(lt, {
          hat: If
        }))
      })
    }

    function Qt(ff) {
      for (var tf = arguments.length, If = new Array(tf > 1 ? tf - 1 : 0), bf = 1; bf < tf; bf++) If[bf - 1] = arguments[bf];
      const Lf = [];
      return ff.split(Tt).forEach(((ff, tf) => {
        tf > 0 && Lf.push(If[0]), ff.split(Ot).forEach(((ff, tf) => {
          tf > 0 && Lf.push(If[1]), Lf.push(ff)
        }))
      })), Lf.map(((ff, tf) => (0, Gf.jsx)(ef.Fragment, {
        children: ff
      }, tf)))
    }
    const Yt = {
        circle: {
          icon: Dt,
          text: "secretSantaHud:circleNote"
        },
        catchUp: {
          icon: Dt,
          text: "secretSantaHud:catchUpNote"
        },
        lit: {
          icon: ut,
          text: "secretSantaHud:targetLit"
        }
      },
      At = (0, ef.memo)((function(ff) {
        var tf, If, bf;
        let {
          controller: Lf,
          market: nf,
          hint: af,
          nextHintAt: df,
          pulse: sf,
          rush: zf
        } = ff;
        const {
          t: uf
        } = (0, Df.B)(), Xf = (0, Jt.i)("hiddenPlayerNames"), of = null !== (tf = null === af || void 0 === af ? void 0 : af.santaHintState) && void 0 !== tf ? tf : "none", Cf = null !== (If = null === af || void 0 === af ? void 0 : af.santaHintTargetName) && void 0 !== If ? If : null, wf = null !== Cf && (0, Gf.jsx)("span", {
          className: "SecretSantaTargetName",
          children: (0, rt.f)(Cf, Xf)
        }), Uf = "hunting" === of && null !== af, Jf = Uf && !0 === af.santaHintTreeLit, rf = function(ff, tf) {
          const [If, bf] = (0, ef.useState)(null);
          tf && (null === If || void 0 === If ? void 0 : If.contract) !== ff && bf({
            contract: ff,
            until: performance.now() + 1e4
          });
          const Lf = (null === If || void 0 === If ? void 0 : If.contract) === ff ? If.until : 0,
            nf = (0, dt.f)(Lf);
          0 !== Lf && 0 === nf && bf({
            contract: ff,
            until: 0
          });
          return tf && nf > 0
        }(null !== (bf = null === af || void 0 === af ? void 0 : af.santaHintContract) && void 0 !== bf ? bf : 0, Uf && af.santaHintCircleR > 0 && !Jf && !zf), Tf = Uf && !0 === af.santaHintCatchUp;
        let Of, kf = `${of}-${null!==Cf&&void 0!==Cf?Cf:""}`;
        if (af && "none" !== of && wf)
          if ("lost" === of) Of = (0, Gf.jsxs)(Gf.Fragment, {
            children: [(0, Gf.jsx)(Wf.b, {
              name: "snowflake",
              className: "SecretSantaLostLineIcon"
            }), " ", Qt(uf("secretSantaHud:lostLine", {
              name: Tt
            }), wf)]
          });
          else if (null !== af.santaHintScarf) {
          var Kf, lf;
          kf += `-scarf-${af.santaHintScarf}-${null!==(Kf=af.santaHintHat)&&void 0!==Kf?Kf:""}`, Of = Qt(uf("secretSantaHud:lookingFor", {
            name: Tt,
            clue: Ot
          }), wf, (0, Gf.jsx)(Vt, {
            scarf: af.santaHintScarf,
            hat: null !== (lf = af.santaHintHat) && void 0 !== lf ? lf : null
          }))
        } else {
          const ff = null === nf || void 0 === nf ? void 0 : nf.santaMarketDistricts[af.santaHintDistrict];
          kf += `-district-${null!==ff&&void 0!==ff?ff:"?"}`, Of = Qt(uf("secretSantaHud:findIn", {
            name: Tt,
            district: Ot
          }), wf, (0, Gf.jsxs)("span", {
            className: Ef()("SecretSantaClueChip", "SecretSantaDistrictName", void 0 !== ff && `District-${ff}`),
            children: [(0, Gf.jsx)(Wf.b, {
              name: ot(ff)
            }), " ", void 0 !== ff ? uf(`secretSantaHud:district_${ff}`) : "?"]
          }))
        } else Of = uf("secretSantaHud:finding");
        const [Bf, Qf] = (0, ef.useState)({
          key: kf,
          pulse: sf
        });
        Bf.key !== kf && Qf({
          key: kf,
          pulse: sf
        });
        const Yf = Bf.key === kf && sf !== Bf.pulse;
        return (0, Gf.jsxs)("div", {
          className: Ef()("SecretSantaTarget", `State-${of}`),
          children: [Of, "hunting" === of && (0, Gf.jsxs)(Gf.Fragment, {
            children: [(0, Gf.jsx)(St, {
              controller: Lf,
              nextHintAt: df,
              note: Jf ? "lit" : rf ? Tf ? "catchUp" : "circle" : null
            }), Yf && (0, Gf.jsx)("div", {
              className: "SecretSantaClueFlash",
              "aria-hidden": "true"
            }, sf)]
          })]
        }, kf)
      }));

    function St(ff) {
      let {
        controller: tf,
        nextHintAt: If,
        note: bf
      } = ff;
      const {
        t: Lf
      } = (0, Df.B)(), nf = (0, dt.f)(If), [Ef, af] = (0, ef.useState)(null), [df, sf] = (0, ef.useState)(null);
      (0, ef.useLayoutEffect)((() => {
        if (!Ef) return;
        const ff = () => {
          const ff = Ef.offsetWidth,
            tf = Ef.offsetHeight;
          sf((If => If && If.width === ff && If.height === tf ? If : {
            width: ff,
            height: tf
          }))
        };
        ff();
        const tf = new ResizeObserver(ff);
        return tf.observe(Ef), () => {
          tf.disconnect()
        }
      }), [Ef]);
      return (0, Gf.jsxs)(Gf.Fragment, {
        children: [(0, Gf.jsx)("div", {
          ref: af,
          className: "SecretSantaClueCountdown",
          "aria-hidden": "true",
          children: df && df.width > 8 && df.height > 8 && (0, Gf.jsx)("svg", {
            viewBox: `0 0 ${df.width} ${df.height}`,
            children: (0, Gf.jsx)("path", {
              ref: tf.bindCountdown,
              d: `M${df.width/2} 2H${df.width-2}V${df.height-2}H2V2Z`,
              pathLength: 1,
              strokeWidth: 4,
              style: {
                strokeDasharray: 1,
                strokeDashoffset: 1
              }
            })
          })
        }), null === bf ? (0, Gf.jsxs)("div", {
          className: "SecretSantaClueTimer",
          children: [(0, Gf.jsx)(Wf.b, {
            name: "arrows-rotate"
          }), " ", Lf("secretSantaHud:mapUpdateIn", {
            seconds: Math.max(1, nf)
          })]
        }) : (0, Gf.jsx)(jt, {
          kind: bf
        }, bf)]
      })
    }

    function Vt(ff) {
      let {
        scarf: tf,
        hat: If
      } = ff;
      return (0, Gf.jsxs)(Gf.Fragment, {
        children: [(0, Gf.jsx)(kt, {
          scarf: tf,
          className: "SecretSantaClueChip"
        }), null !== If && (0, Gf.jsxs)(Gf.Fragment, {
          children: [(0, Gf.jsx)("span", {
            className: "SecretSantaClueJoin",
            children: "+"
          }), (0, Gf.jsx)(lt, {
            hat: If,
            className: "SecretSantaClueChip"
          })]
        })]
      })
    }

    function jt(ff) {
      let {
        kind: tf
      } = ff;
      const {
        t: If
      } = (0, Df.B)(), {
        icon: bf,
        text: ef
      } = Yt[tf];
      return (0, Gf.jsxs)("div", {
        className: Ef()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${tf}`),
        children: [(0, Gf.jsx)("span", {
          className: "SecretSantaClueNoteIcon",
          children: (0, Gf.jsx)(Wf.b, {
            name: bf
          })
        }), " ", If(ef)]
      })
    }
    const Rt = "SecretSantaTip",
      Pt = (0, ef.memo)((function(ff) {
        let {
          controller: tf
        } = ff;
        const {
          t: If
        } = (0, Df.B)(), bf = (0, uf.f)(Qf, tf.tips.getShown());
        return bf ? (0, Gf.jsxs)("div", {
          className: Rt,
          style: {
            animationDuration: "6000ms"
          },
          children: [(0, Gf.jsx)("span", {
            className: "SecretSantaTipIcon",
            children: (0, Gf.jsx)(Wf.b, {
              name: Kf[bf.tip]
            })
          }), (0, Gf.jsxs)("span", {
            className: "SecretSantaTipText",
            children: [(0, Gf.jsxs)("span", {
              className: "SecretSantaTipTitle",
              children: [(0, Gf.jsx)(Wf.b, {
                name: "lightbulb"
              }), " ", If("secretSantaHud:tipTitle")]
            }), (0, Gf.jsx)("span", {
              className: "SecretSantaTipLine",
              children: If(`secretSantaHud:tip_${bf.tip}`)
            })]
          })]
        }, bf.id) : null
      })),
      yt = "SecretSantaRushBanner",
      mt = {
        animationDuration: "4500ms"
      },
      ht = (0, ef.memo)((function(ff) {
        let {
          shownAt: tf
        } = ff;
        const {
          t: If
        } = (0, Df.B)(), bf = (0, dt.f)(0 === tf ? 0 : tf + 4500);
        return 0 === tf || 0 === bf ? null : (0, Gf.jsxs)("div", {
          className: yt,
          style: mt,
          children: [(0, Gf.jsx)("span", {
            className: "SecretSantaRushIcon",
            children: (0, Gf.jsx)(Wf.b, {
              name: "bells"
            })
          }), (0, Gf.jsxs)("span", {
            className: "SecretSantaRushText",
            children: [(0, Gf.jsx)("span", {
              className: "SecretSantaRushTitle",
              children: If("secretSantaHud:rushTitle")
            }), (0, Gf.jsx)("span", {
              className: "SecretSantaRushLine",
              children: If("secretSantaHud:rushLine", {
                points: 150
              })
            })]
          })]
        })
      }));

    function vt(ff) {
      let {
        litAt: tf,
        hunters: If
      } = ff;
      const {
        t: bf
      } = (0, Df.B)(), ef = (0, dt.f)(tf);
      return (0, Gf.jsxs)("span", {
        className: Ef()("SecretSantaHuntedBanner", "SecretSantaTreeLights", {
          Lit: ef <= 0
        }),
        children: [(0, Gf.jsx)("span", {
          className: "SecretSantaTreeLightsIcon",
          children: (0, Gf.jsx)(Wf.b, {
            name: ut
          })
        }), " ", ef > 0 ? bf("secretSantaHud:treeLightsOn", {
          seconds: ef
        }) : bf(If > 1 ? "secretSantaHud:treeLit2" : "secretSantaHud:treeLit")]
      })
    }

    function Nt(ff) {
      let {
        on: tf
      } = ff;
      return (0, Gf.jsx)("span", {
        className: Ef()("SecretSantaTreeLightString", {
          On: tf
        }),
        "aria-hidden": "true"
      })
    }
    const Gt = (0, ef.memo)((function(ff) {
      var tf, If;
      let {
        controller: ef,
        market: Lf,
        hint: nf,
        pulse: af,
        treeLightsOn: df,
        santaDistricts: sf
      } = ff;
      const {
        t: zf
      } = (0, Df.B)(), uf = null !== (tf = null === nf || void 0 === nf ? void 0 : nf.santaHintState) && void 0 !== tf ? tf : "none", Xf = "hunting" === uf && nf ? nf.santaHintDistrict : -1, of = null !== (If = null === Lf || void 0 === Lf ? void 0 : Lf.santaMarketDistricts) && void 0 !== If ? If : bf, Cf = "hunting" === uf && Lf && nf ? function(ff, tf) {
        const {
          santaHintCircleX: If,
          santaHintCircleZ: bf,
          santaHintCircleR: ef,
          santaHintContract: Lf
        } = tf;
        if (null === If || null === bf || ef <= 0) return null;
        const [nf, Ef] = Uf(ff, If, bf), af = 200 * ef / ff.santaMarketSize, df = xt(nf), sf = Math.sqrt(Math.max(0, (af / 2) ** 2 - (df - nf) ** 2)), Df = xt(Ef - sf >= 9 ? Ef - sf : Ef + sf);
        return {
          left: nf,
          top: Ef,
          size: af,
          contract: Lf,
          badgeLeft: df,
          badgeTop: Df
        }
      }(Lf, nf) : null;
      return (0, Gf.jsxs)("div", {
        ref: ef.bindMap,
        className: Ef()("SecretSantaMinimap", `State-${uf}`, {
          WithCircle: null !== Cf
        }),
        children: [(0, Gf.jsx)("img", {
          className: "SecretSantaMinimapTerrain",
          src: "data:image/png;base64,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",
          alt: "",
          draggable: !1
        }), (0, Gf.jsx)("div", {
          className: "SecretSantaMinimapGrid",
          children: of.map(((ff, tf) => (0, Gf.jsxs)("div", {
            className: Ef()("SecretSantaDistrict", `District-${ff}`, {
              Target: tf === Xf
            }),
            "data-district": tf,
            children: [(0, Gf.jsx)("span", {
              className: "SecretSantaDistrictIcon",
              children: (0, Gf.jsx)(Wf.b, {
                name: ot(ff)
              })
            }), (0, Gf.jsx)("span", {
              className: "SecretSantaDistrictLabel",
              children: zf(`secretSantaHud:district_${ff}`)
            }), "greatTree" === ff && (0, Gf.jsx)(Nt, {
              on: df
            })]
          }, ff)))
        }), Xf >= 0 && (0, Gf.jsxs)("div", {
          className: "SecretSantaTargetCell",
          style: Zt(Xf),
          children: [(0, Gf.jsx)("div", {
            ref: ef.bindTargetGlow,
            className: "SecretSantaTargetGlow"
          }), (0, Gf.jsx)("div", {
            className: "SecretSantaDistrictPulse"
          }, af)]
        }), sf.map((ff => (0, Gf.jsx)("div", {
          className: "SecretSantaSantaCell",
          style: Zt(ff),
          "aria-label": zf("secretSantaHud:santaArea"),
          children: (0, Gf.jsx)("span", {
            className: "SecretSantaSantaBadge",
            children: (0, Gf.jsx)(Wf.b, {
              name: zt
            })
          })
        }, ff))), Cf && (0, Gf.jsxs)("div", {
          ref: ef.bindCircleFade,
          className: "SecretSantaCircleClip",
          children: [(0, Gf.jsx)("div", {
            className: "SecretSantaCircle",
            style: {
              left: `${Cf.left}%`,
              top: `${Cf.top}%`,
              width: `${Cf.size}%`,
              height: `${Cf.size}%`
            }
          }, Cf.contract), (0, Gf.jsx)("span", {
            className: "SecretSantaCircleBadge",
            style: {
              left: `${Cf.badgeLeft}%`,
              top: `${Cf.badgeTop}%`
            },
            children: (0, Gf.jsx)(Wf.b, {
              name: Dt
            })
          }, `badge-${Cf.contract}`)]
        }), (0, Gf.jsx)("div", {
          className: "SecretSantaMinimapArrowClip",
          children: (0, Gf.jsx)("div", {
            ref: ef.bindArrow,
            className: "SecretSantaMinimapArrow",
            children: (0, Gf.jsxs)("svg", {
              viewBox: "0 2 20 20",
              children: [(0, Gf.jsx)("path", {
                className: "SecretSantaMinimapArrowBody",
                d: "M10 1.5 14.2 6.4H5.8Z"
              }), (0, Gf.jsx)("circle", {
                className: "SecretSantaMinimapArrowBody",
                cx: "10",
                cy: "12",
                r: "5"
              }), (0, Gf.jsx)("circle", {
                className: "SecretSantaMinimapArrowDot",
                cx: "10",
                cy: "12",
                r: "1.8"
              })]
            })
          })
        }), "lost" === uf && (0, Gf.jsxs)("div", {
          className: "SecretSantaLost",
          children: [(0, Gf.jsx)("span", {
            className: "SecretSantaLostIcon",
            children: (0, Gf.jsx)(Wf.b, {
              name: "snowflake"
            })
          }), (0, Gf.jsx)("span", {
            className: "SmallTextBold",
            children: zf("secretSantaHud:lost")
          })]
        })]
      })
    }));

    function Zt(ff) {
      const [tf, If] = Jf(ff);
      return {
        left: `${tf}%`,
        top: `${If}%`
      }
    }

    function xt(ff) {
      return Math.min(91, Math.max(9, ff))
    }

    function it(ff) {
      let {
        bells: tf
      } = ff;
      return (0, Gf.jsx)("div", {
        className: Ef()("SecretSantaFrost", `Bells-${tf}`),
        "aria-hidden": "true",
        children: (0, Gf.jsx)("div", {
          className: "SecretSantaFrostPulse"
        })
      })
    }

    function Mt(ff) {
      let {
        bells: tf
      } = ff;
      const {
        t: If
      } = (0, Df.B)();
      return (0, Gf.jsxs)("span", {
        className: Ef()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${tf}`),
        children: [(0, Gf.jsx)("span", {
          className: "SecretSantaBell",
          children: (0, Gf.jsx)(Wf.b, {
            name: "bell"
          })
        }), " ", If(2 === tf ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
      })
    }
    const Wt = [],
      qt = [Ct, yt, Rt];

    function gt(ff) {
      var tf, If;
      let {
        controller: bf
      } = ff;
      const ef = (0, uf.f)(jf, bf.getView());
      return (0, Gf.jsxs)(Gf.Fragment, {
        children: [ef.shown && (0, Gf.jsx)(it, {
          bells: ef.bells
        }), (0, Gf.jsx)("div", {
          ref: bf.bindFlash,
          className: "SecretSantaFlash",
          "aria-hidden": "true"
        }), (0, Gf.jsx)(ct, {
          controller: bf,
          naughtyEndsAt: ef.naughtyEndsAt
        }), ef.shown && (0, Gf.jsxs)(Gf.Fragment, {
          children: [(0, Gf.jsx)(II, {
            controller: bf,
            status: ef.status,
            endsAt: ef.endsAt,
            bells: ef.bells,
            treeLitAt: ef.treeLitAt,
            rush: ef.rush,
            rushBannerAt: ef.rushBannerAt
          }), (0, Gf.jsx)(pt, {
            controller: bf,
            market: ef.market,
            hint: ef.hint,
            pulse: ef.pulse,
            treeLightsOn: 0 !== ef.treeLitAt,
            rush: ef.rush,
            santaDistricts: null !== (tf = null === (If = ef.status) || void 0 === If ? void 0 : If.santaStatusSantaDistricts) && void 0 !== tf ? tf : Wt
          }), (0, Gf.jsx)(Lt.i, {
            children: (0, Gf.jsx)(At, {
              controller: bf,
              market: ef.market,
              hint: ef.hint,
              nextHintAt: ef.nextHintAt,
              pulse: ef.pulse,
              rush: ef.rush
            })
          })]
        })]
      })
    }

    function pt(ff) {
      let {
        controller: tf,
        market: If,
        hint: bf,
        pulse: Lf,
        treeLightsOn: nf,
        rush: af,
        santaDistricts: df
      } = ff;
      const {
        t: sf
      } = (0, Df.B)(), [zf, uf] = (0, ef.useState)(null);
      (0, gf.t)(zf, Ft);
      const Xf = af ? df : Wt;
      return (0, Gf.jsx)("div", {
        ref: uf,
        className: Ef()("SecretSantaMapPanel", {
          WithLegendRoom: af
        }),
        children: (0, Gf.jsxs)("div", {
          className: "SecretSantaMapStack",
          children: [(0, Gf.jsx)(Gt, {
            controller: tf,
            market: If,
            hint: bf,
            pulse: Lf,
            treeLightsOn: nf,
            santaDistricts: Xf
          }), af && (0, Gf.jsxs)("div", {
            className: Ef()("SecretSantaMapLegend", {
              Empty: 0 === Xf.length
            }),
            children: [(0, Gf.jsx)("span", {
              className: "SecretSantaMapLegendSwatch",
              "aria-hidden": "true",
              children: (0, Gf.jsx)(Wf.b, {
                name: zt
              })
            }), (0, Gf.jsx)("span", {
              children: sf("secretSantaHud:santaArea")
            })]
          })]
        })
      })
    }

    function Ft(ff) {
      const tf = () => {
        const tf = ff.getBoundingClientRect();
        let If = 0;
        for (const ff of tI()) ff.left < tf.right && ff.right > tf.left && (If = Math.max(If, ff.bottom));
        const bf = (0, gf.n)(tf.left, tf.right, If);
        Ht(ff, "--ss-map-top", If + 6), Ht(ff, "--ss-map-bottom", null === bf ? null : (0, gf.k)(ff) - bf + 6)
      };
      tf();
      const If = fI(tf);
      return {
        layout: tf,
        clear: () => {
          If(), ff.style.removeProperty("--ss-map-top"), ff.style.removeProperty("--ss-map-bottom")
        }
      }
    }

    function Ht(ff, tf, If) {
      const bf = null === If ? "" : `${Math.ceil(If)}px`;
      ff.style.getPropertyValue(tf) !== bf && ff.style.setProperty(tf, bf)
    }

    function fI(ff) {
      const tf = document.querySelector(`.${nt.q}`),
        If = new ResizeObserver(ff);
      for (const Lf of [document.querySelector(`.${nt.n}`), tf]) Lf && If.observe(Lf);
      const bf = new MutationObserver(ff),
        ef = null === tf || void 0 === tf ? void 0 : tf.querySelector(".TopRightElementsRight");
      return ef && bf.observe(ef, {
        childList: !0,
        subtree: !0,
        characterData: !0
      }), () => {
        If.disconnect(), bf.disconnect()
      }
    }

    function tI() {
      const ff = `.${nt.q}`,
        tf = document.querySelectorAll(`.${nt.n}, ${ff} .TopRightIcon:not(.TopRightTray *), ${ff} .CondensedSocialBarInner`);
      return Array.from(tf, (ff => ff.getBoundingClientRect())).filter((ff => ff.width > 0 && ff.height > 0))
    }
    const II = (0, ef.memo)((function(ff) {
      let {
        controller: tf,
        status: If,
        endsAt: bf,
        bells: Lf,
        treeLitAt: nf,
        rush: Ef,
        rushBannerAt: af
      } = ff;
      const {
        t: df
      } = (0, Df.B)(), [sf, zf] = (0, ef.useState)(null);
      return function(ff) {
        (0, ef.useLayoutEffect)((() => {
          if (!ff) return;
          const tf = document.documentElement;
          let If = 0,
            bf = window.innerWidth;
          const ef = () => {
              ff.style.removeProperty("top");
              const bf = tI(),
                ef = Array.from(ff.children).filter((ff => ff instanceof HTMLElement && !qt.some((tf => ff.classList.contains(tf))))),
                Lf = ff.getBoundingClientRect(),
                nf = ef.map((ff => {
                  const tf = Lf.left + ff.offsetLeft,
                    If = Lf.top + ff.offsetTop;
                  return {
                    left: tf,
                    right: tf + ff.offsetWidth,
                    top: If,
                    bottom: If + ff.offsetHeight
                  }
                }));
              let Ef = 0;
              for (let ff = 0; ff < bf.length; ff++) {
                let ff = Ef;
                for (const tf of nf)
                  for (const If of bf) {
                    tf.left < If.right + nt.m && tf.right > If.left - nt.m && tf.top + Ef < If.bottom + 4 && tf.bottom + Ef > If.top && (ff = Math.max(ff, Math.ceil(If.bottom + 4 - tf.top)))
                  }
                if (ff === Ef) break;
                Ef = ff
              }
              Ef > 0 && (ff.style.top = `${ff.getBoundingClientRect().top+Ef}px`);
              const af = Math.max(0, ...nf.map((ff => ff.bottom - Lf.top)));
              (0, Et.l)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (If = Math.max(If, Math.ceil(ff.getBoundingClientRect().top + af)), tf.style.setProperty("--ss-top-bar-bottom", `${If}px`))
            },
            Lf = () => {
              window.innerWidth !== bf && (bf = window.innerWidth, If = 0), ef()
            };
          ef();
          const nf = new ResizeObserver(ef);
          nf.observe(ff);
          const Ef = fI(ef),
            af = new MutationObserver((ff => {
              ff.some((ff => {
                const tf = ff.target instanceof Element ? ff.target : ff.target.parentElement;
                return !(null !== tf && void 0 !== tf && tf.closest(".SecretSantaClock"))
              })) && ef()
            }));
          af.observe(ff, {
            childList: !0,
            subtree: !0,
            characterData: !0
          });
          const df = new MutationObserver((ff => {
              ff.some((ff => ff.target instanceof Element && ff.target.classList.contains("Chat"))) && ef()
            })),
            sf = document.querySelector(".TopLeftElements");
          return sf && df.observe(sf, {
            attributes: !0,
            attributeFilter: ["class"],
            subtree: !0
          }), window.addEventListener("resize", Lf), () => {
            nf.disconnect(), Ef(), af.disconnect(), df.disconnect(), window.removeEventListener("resize", Lf), tf.style.removeProperty("--ss-top-bar-bottom")
          }
        }), [ff])
      }(sf), (0, Gf.jsxs)("div", {
        ref: zf,
        className: "SecretSantaTop",
        children: [(0, Gf.jsxs)("div", {
          className: "SecretSantaTopBar",
          children: [(0, Gf.jsx)(bI, {
            endsAt: bf,
            rush: Ef
          }), If && (0, Gf.jsxs)("span", {
            className: "SecretSantaScore",
            children: [(0, Gf.jsxs)("span", {
              className: "SecretSantaPoints",
              children: [(0, Gf.jsx)(Wf.b, {
                name: "star"
              }), " ", If.santaStatusPoints]
            }, If.santaStatusPoints), (0, Gf.jsx)("span", {
              className: "SecretSantaRank",
              children: df("secretSantaHud:rank", {
                rank: If.santaStatusRank,
                players: If.santaStatusPlayers
              })
            })]
          })]
        }), If && (0, Gf.jsx)(eI, {
          status: If,
          bells: Lf,
          treeLitAt: nf
        }), (0, Gf.jsx)(Ut, {
          controller: tf
        }), (0, Gf.jsx)(ht, {
          shownAt: af
        }), (0, Gf.jsx)(Pt, {
          controller: tf
        })]
      })
    }));

    function bI(ff) {
      let {
        endsAt: tf,
        rush: If
      } = ff;
      const bf = (0, dt.f)(tf);
      return 0 === tf ? (0, Gf.jsx)("span", {
        className: "SecretSantaClock"
      }) : (0, Gf.jsxs)("span", {
        className: Ef()("SecretSantaClock", {
          Rush: If,
          Urgent: bf <= 30
        }),
        children: [(0, Gf.jsx)(Wf.b, {
          name: "stopwatch",
          className: "SecretSantaClockIcon",
          "aria-hidden": "true"
        }), (0, Gf.jsx)("span", {
          className: "SecretSantaClockBeat",
          children: (0, dt.b)(bf)
        }, If ? bf : void 0)]
      })
    }
    const eI = (0, ef.memo)((function(ff) {
      let {
        status: tf,
        bells: If,
        treeLitAt: bf
      } = ff;
      const {
        t: ef
      } = (0, Df.B)(), Lf = Math.min(2, Math.max(0, tf.santaStatusHunters)), nf = tf.santaStatusScarf, Ef = (0, Gf.jsx)(Bt, {
        scarf: nf,
        hat: tf.santaStatusHat
      });
      let af = (0, Gf.jsx)("span", {
        children: Qt(ef("secretSantaHud:youWearLook", {
          look: Tt
        }), Ef)
      });
      if (tf.santaStatusKnown) {
        const ff = tf.santaStatusHatKnown ? Qt(ef("secretSantaHud:spottedLook", {
          look: Tt
        }), Ef) : Qt(ef("secretSantaHud:spottedScarf", {
          scarf: Tt
        }), (0, Gf.jsx)(kt, {
          scarf: nf
        }));
        af = (0, Gf.jsxs)("span", {
          className: "SecretSantaSpotted",
          children: [(0, Gf.jsx)(Wf.b, {
            name: "eye"
          }), " ", ff]
        })
      }
      let df = null;
      return 0 !== bf ? df = (0, Gf.jsx)(vt, {
        litAt: bf,
        hunters: Lf
      }) : 0 !== If ? df = (0, Gf.jsx)(Mt, {
        bells: If
      }) : Lf > 0 && (df = (0, Gf.jsxs)("span", {
        className: "SecretSantaHuntedBanner",
        children: [(0, Gf.jsx)(Wf.b, {
          name: "eyes",
          "aria-hidden": "true"
        }), " ", ef(1 === Lf ? "secretSantaHud:hunters1" : "secretSantaHud:hunters2")]
      })), (0, Gf.jsxs)("div", {
        className: "SecretSantaYouTab",
        children: [df, af]
      }, Lf)
    }));
    var LI = If(3658);
    const nI = [226, 36, 52],
      EI = [246, 250, 255],
      aI = [168, 214, 255],
      dI = [24, 24, 28],
      cI = [44, 44, 50],
      sI = [112, 112, 122],
      DI = [255, 112, 36];

    function zI(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return [{
        timeFraction: 0,
        minColor: [ff[0], ff[1], ff[2], If],
        maxColor: [tf[0], tf[1], tf[2], If]
      }, {
        timeFraction: 1,
        minColor: [ff[0], ff[1], ff[2], 0],
        maxColor: [tf[0], tf[1], tf[2], 0]
      }]
    }

    function uI(ff, tf, If) {
      let [bf, ef, Lf] = ff;
      return {
        pos1: [bf - tf, ef, Lf - tf],
        pos2: [bf + tf, ef + If, Lf + tf]
      }
    }

    function XI(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const If = .45 * tf;
      return [{
        texture: "square_particle",
        ...uI(ff, If, 1.4 * tf),
        dir1: [-.7, .5, -.7],
        dir2: [.7, 1.4, .7],
        minEmitPower: .5,
        maxEmitPower: 1,
        minLifeTime: .8,
        maxLifeTime: 1.4,
        minSize: .18 * tf,
        maxSize: .34 * tf,
        manualEmitCount: Math.round(26 * tf),
        gravity: [0, .6, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }, {
          timeFraction: 1,
          factor: .2,
          factor2: .3
        }],
        colorGradients: zI(cI, sI, .95),
        hideDist: 48,
        blendMode: LI.f.Standard
      }, {
        texture: "square_particle",
        ...uI(ff, .6 * If, 1.2 * tf),
        dir1: [-1.4, 1.2, -1.4],
        dir2: [1.4, 2.6, 1.4],
        minEmitPower: 1.2,
        maxEmitPower: 2,
        minLifeTime: .6,
        maxLifeTime: 1,
        minSize: .1,
        maxSize: .18,
        manualEmitCount: Math.round(14 * tf),
        gravity: [0, -14, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: [{
          timeFraction: 0,
          minColor: [dI[0], dI[1], dI[2], 1],
          maxColor: [58, 52, 48, 1]
        }, {
          timeFraction: 1,
          minColor: [dI[0], dI[1], dI[2], 1],
          maxColor: [58, 52, 48, 1]
        }],
        hideDist: 48,
        blendMode: LI.f.Standard
      }, {
        texture: "glint",
        ...uI(ff, .7 * If, 1.2 * tf),
        dir1: [-.8, .8, -.8],
        dir2: [.8, 2, .8],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .4,
        maxLifeTime: .8,
        minSize: .06,
        maxSize: .14,
        manualEmitCount: Math.round(6 * tf),
        gravity: [0, 1, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: zI(DI, nI),
        hideDist: 48,
        blendMode: LI.f.Add
      }]
    }

    function oI(ff, tf) {
      return {
        texture: "glint",
        ...uI(ff, .9, 1.9),
        dir1: [-.5, .6, -.5],
        dir2: [.5, 1.6, .5],
        minEmitPower: .6,
        maxEmitPower: 1.2,
        minLifeTime: .8,
        maxLifeTime: 1.5,
        minSize: .05,
        maxSize: .13,
        manualEmitCount: tf,
        gravity: [0, .4, 0],
        velocityGradients: [{
          timeFraction: 0,
          factor: 1,
          factor2: 1
        }],
        colorGradients: zI(EI, aI),
        hideDist: 16,
        blendMode: LI.f.Add
      }
    }
    var CI = If(99);
    const wI = "harp_pling",
      UI = "cloth1",
      JI = [
        [0, .55, 1],
        [110, .55, 1.5]
      ],
      rI = [
        [0, .5, 1],
        [85, .5, 1.26],
        [170, .5, 1.5],
        [255, .45, 2]
      ],
      TI = [
        [0, .5, 1.5],
        [85, .45, 2]
      ],
      OI = [
        [0, .4, .75],
        [170, .4, .63]
      ],
      kI = "keysJingle",
      KI = [
        [],
        [
          [.45, 1]
        ],
        [
          [.7, 1.25],
          [.4, 1.6]
        ]
      ],
      lI = [.6, 1.35],
      BI = [
        [0, .5, 1],
        [70, .5, 1.26],
        [140, .5, 1.5],
        [210, .5, 2],
        [280, .45, 2.52]
      ];

    function QI(ff, tf) {
      return 1 === tf ? ff : {
        ...ff,
        manualEmitCount: Math.max(1, Math.round(ff.manualEmitCount * tf))
      }
    }
    class YI {
      constructor(ff, tf) {
        this.api = ff, this.localPlayerId = tf, this.layers = [{
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }, {
          sound: null,
          volume: 0,
          target: 0,
          rate: 1
        }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, CI.isMobile)() ? .6 : 1, ff.preloadSounds([wI, kI, UI])
      }
      reset() {
        this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
      }
      receiveHint(ff) {
        const tf = this.hint;
        this.hint = ff, "none" !== ff.santaHintState && (tf && tf.santaHintContract === ff.santaHintContract ? null === tf.santaHintScarf && null !== ff.santaHintScarf ? this.play(rI) : null === tf.santaHintHat && null !== ff.santaHintHat && this.play(TI) : this.play(JI))
      }
      receiveStatus(ff) {
        (ff.santaStatusKnown && !this.spotted || ff.santaStatusHatKnown && !this.hatSpotted) && this.play(OI), this.spotted = ff.santaStatusKnown, this.hatSpotted = ff.santaStatusHatKnown;
        const tf = !0 === ff.santaStatusRush;
        if (tf !== this.rush) {
          if (this.rush = tf, tf) {
            const [ff, tf] = lI;
            this.api.playSound(this.localPlayerId, kI, ff, tf), this.play(BI)
          }
          this.setBells(this.bells)
        }
      }
      wrapStarted() {
        this.api.playSound(this.localPlayerId, UI, .5, 1.2)
      }
      setBells(ff) {
        this.bells = ff;
        const tf = KI[ff],
          [If, bf] = this.rush ? [1.25, 1.2] : [1, 1];
        this.layers.forEach(((ff, ef) => {
          var Lf;
          const [nf, Ef] = null !== (Lf = tf[ef]) && void 0 !== Lf ? Lf : [0, 1], af = Math.min(1, nf * If), df = Ef * bf;
          var sf;
          (0 === af && ff.target > 0 && ff.sound && this.stopLater(ff), ff.target = af, af > 0 && df !== ff.rate) && (ff.rate = df, null === (sf = ff.sound) || void 0 === sf || sf.rate(df))
        }))
      }
      receiveFx(ff) {
        let {
          santaFxKind: tf,
          santaFxAt: If
        } = ff;
        if (this.api.particlesEnabled())
          if ("caughtSanta" === tf) If && this.burst(XI(If));
          else if ("toTunnel" === tf) this.later(300, (() => {
          const [ff, tf, If] = this.ahead();
          this.burst([oI([ff, tf - 1, If], 36)])
        }));
        else {
          const [ff, tf, If] = this.ahead();
          this.burst(XI([ff, tf - .6, If], .8))
        }
      }
      frame(ff) {
        const {
          cameraPosition: tf,
          cameraDirection: If
        } = ff;
        this.camera[0] = tf[0], this.camera[1] = tf[1], this.camera[2] = tf[2], this.look[0] = If[0], this.look[1] = If[1], this.look[2] = If[2];
        const bf = performance.now(),
          ef = Math.min(.1, (bf - (this.lastFrameAt || bf)) / 1e3);
        this.lastFrameAt = bf;
        for (const nf of this.layers) {
          if (0 === nf.volume && 0 === nf.target && !nf.sound) continue;
          nf.target > 0 && !nf.sound && (nf.sound = this.api.playSound(this.localPlayerId, kI, 0, nf.rate, void 0, !0));
          const ff = (nf.target > nf.volume ? 3 : 1.2) * ef;
          var Lf;
          if (nf.volume = nf.target > nf.volume ? Math.min(nf.target, nf.volume + ff) : Math.max(nf.target, nf.volume - ff), nf.volume <= 0 && 0 === nf.target) this.silence(nf);
          else null === (Lf = nf.sound) || void 0 === Lf || Lf.setRelativeVolume(nf.volume)
        }
      }
      dispose() {
        for (const ff of this.timers) window.clearTimeout(ff);
        this.timers.clear();
        for (const ff of this.layers) ff.target = 0, this.silence(ff)
      }
      silence(ff) {
        var tf;
        null === (tf = ff.sound) || void 0 === tf || tf.stop(), ff.sound = null, ff.volume = 0
      }
      stopLater(ff) {
        const tf = ff.sound,
          If = window.setTimeout((() => {
            this.timers.delete(If), ff.sound === tf && 0 === ff.target && this.silence(ff)
          }), ff.volume / 1.2 * 1e3 + 150);
        this.timers.add(If)
      }
      ahead() {
        const [ff, tf, If] = this.camera, [bf, ef, Lf] = this.look;
        return [ff + 1.8 * bf, tf + 1.8 * ef - .35, If + 1.8 * Lf]
      }
      later(ff, tf) {
        const If = window.setTimeout((() => {
          this.timers.delete(If), tf()
        }), ff);
        this.timers.add(If)
      }
      play(ff) {
        for (const [tf, If, bf] of ff) 0 === tf ? this.api.playSound(this.localPlayerId, wI, If, bf) : this.later(tf, (() => {
          this.api.playSound(this.localPlayerId, wI, If, bf)
        }))
      }
      burst(ff) {
        for (const tf of ff) this.api.playParticleEffect(QI(tf, this.particleShare))
      }
    }
    class AI {
      constructor(ff) {
        this.api = ff, this.wait = null
      }
      Fs(ff) {
        const tf = performance.now();
        this.wait = {
          min: ff.santaFlyoverMin,
          max: ff.santaFlyoverMax,
          start: ff.santaFlyoverStart,
          until: tf + ff.santaFlyoverWaitMs,
          loadedAt: null,
          settledFrames: 0,
          lastFrameAt: tf
        }
      }
      frame(ff) {
        const tf = this.wait;
        if (!tf) return;
        const If = performance.now(),
          bf = If - tf.lastFrameAt;
        tf.lastFrameAt = If, If > tf.until ? this.wait = null : null !== tf.loadedAt ? (tf.settledFrames = bf <= 60 ? tf.settledFrames + 1 : 0, tf.settledFrames >= 6 && If - tf.loadedAt >= 300 && (this.wait = null, this.api.sendMessageToServer("secretSantaFlyoverReady", null))) : ff && this.isLoaded(tf, ff) && (tf.loadedAt = If)
      }
      isLoaded(ff, tf) {
        let {
          min: If,
          max: bf,
          start: ef
        } = ff;
        if (tf[0] < If[0] || tf[0] > bf[0] || tf[2] < If[2] || tf[2] > bf[2]) return !1;
        const Lf = ft.d.Gs,
          nf = ff => ff.map((ff => Math.floor(ff / Lf))),
          Ef = [nf(tf), nf(ef)],
          [af, df] = [nf(If), nf(bf)];
        for (let sf = af[0]; sf <= df[0]; sf++)
          for (let ff = af[1]; ff <= df[1]; ff++)
            for (let tf = af[2]; tf <= df[2]; tf++) {
              if (Ef.some((If => {
                  let [bf, ef, Lf] = If;
                  return (sf - bf) ** 2 + (ff - ef) ** 2 + (tf - Lf) ** 2 <= 4
                })) && !this.api.isBlockInLoadedChunk(sf * Lf, ff * Lf, tf * Lf)) return !1
            }
        return !0
      }
    }
    var SI = If(1490);
    class VI {
      constructor(ff) {
        this.api = ff, this.sent = null, this.timer = null, this.recheck = setInterval((() => {
          this.Vs()
        }), 5e3), this.resized = () => {
          null !== this.timer && clearTimeout(this.timer), this.timer = setTimeout((() => {
            this.timer = null, this.Vs()
          }), 400)
        }, window.addEventListener("resize", this.resized), this.Vs()
      }
      resend() {
        this.sent = null, this.Vs()
      }
      dispose() {
        window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
      }
      Vs() {
        var ff, tf, If;
        const bf = (0, SI.R)().gameRender(),
          ef = null !== (ff = null === bf || void 0 === bf ? void 0 : bf.backing) && void 0 !== ff ? ff : null === bf || void 0 === bf ? void 0 : bf.canvas,
          Lf = null !== (tf = null === ef || void 0 === ef ? void 0 : ef.width) && void 0 !== tf ? tf : 0,
          nf = null !== (If = null === ef || void 0 === ef ? void 0 : ef.height) && void 0 !== If ? If : 0;
        if (Lf <= 0 || nf <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
        const Ef = window.innerWidth / window.innerHeight,
          af = function(ff, tf) {
            const If = Math.max(ff, tf);
            return If < 1400 ? Math.pow(1400 / If, .45) : 1
          }(Lf, nf),
          df = this.sent;
        if (df && Math.abs(Ef / df.aspect - 1) < .02 && Math.abs(af / df.tagScale - 1) < .02) return;
        this.sent = {
          aspect: Ef,
          tagScale: af
        };
        const sf = {
          santaViewAspect: Ef,
          santaTagScale: af
        };
        this.api.sendMessageToServer("secretSantaView", sf)
      }
    }
    var jI = If(64607),
      RI = If(64612),
      PI = If(40357);
    const yI = [{
        icon: "user-secret",
        title: "secretSantaHud:introHideTitle",
        line: "secretSantaHud:introHide"
      }, {
        icon: "gift",
        title: "secretSantaHud:introFindTitle",
        line: "secretSantaHud:introFind"
      }, {
        icon: "eyes",
        title: "secretSantaHud:introWatchTitle",
        line: "secretSantaHud:introWatch",
        points: 100
      }],
      mI = (0, ef.memo)((function() {
        const {
          t: ff
        } = (0, Df.B)();
        return (0, Gf.jsxs)("div", {
          className: "SecretSantaIntroSteps",
          children: [yI.map((tf => {
            let {
              icon: If,
              title: bf,
              line: ef,
              points: Lf
            } = tf;
            return (0, Gf.jsxs)("div", {
              className: "SecretSantaIntroStep",
              children: [(0, Gf.jsx)("span", {
                className: "SecretSantaIntroBadge",
                children: (0, Gf.jsx)(Wf.b, {
                  name: If
                })
              }), (0, Gf.jsxs)("span", {
                className: "SecretSantaIntroText",
                children: [(0, Gf.jsx)("span", {
                  className: "SecretSantaIntroTitle",
                  children: ff(bf)
                }), (0, Gf.jsx)("span", {
                  className: "SecretSantaIntroLine",
                  children: ff(ef, {
                    points: Lf
                  })
                })]
              })]
            }, bf)
          })), (0, Gf.jsxs)("div", {
            className: "SecretSantaIntroCoal",
            children: [(0, Gf.jsx)(Wf.b, {
              name: "coins",
              fixedWidth: !0
            }), (0, Gf.jsx)("span", {
              children: ff("secretSantaHud:introCoal")
            })]
          })]
        })
      })),
      hI = "secretSantaIntroShown";
    class vI {
      constructor() {
        this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = ff => {
          this.element = ff, this.drawn = -1, this.drawnClosable = !1
        }
      }
      isFirstMatches() {
        return this.introCount() < 3
      }
      receiveFlyover(ff) {
        this.armedUntil = performance.now() + ff + 3e3
      }
      close() {
        const ff = performance.now();
        this.closable(ff) && this.fadeOut(ff, 1)
      }
      frame(ff) {
        const tf = performance.now(),
          If = this.snowAlpha(tf);
        if ("off" === this.stage) {
          if (!(If >= 1 && (!ff || tf < this.armedUntil))) return void this.draw(0);
          this.setStage("hold", tf)
        }
        const bf = Math.min(1, (tf - this.stageAt) / 300);
        if ("hold" === this.stage) {
          if (If >= 1) return void this.draw(bf);
          if (!(tf < this.armedUntil)) return If > 0 ? void this.draw(bf * If) : (this.setStage("off", tf), void this.draw(0));
          this.armedUntil = 0, this.startIntro(tf, bf)
        }
        if ("intro" === this.stage) {
          if (this.drawClosable(this.closable(tf)), this.snowCleared ||= If <= 0, !(tf >= this.introUntil || this.snowCleared && If > 0)) return void this.draw(bf);
          this.fadeOut(tf, this.drawn)
        }
        const ef = this.outFrom * (1 - (tf - this.stageAt) / 200);
        ef <= 0 && this.setStage("off", tf), this.draw(Math.max(0, ef))
      }
      closable(ff) {
        return "intro" === this.stage && ff - this.stageAt >= 1e3
      }
      setStage(ff, tf) {
        this.stage = ff, this.stageAt = tf, this.drawClosable(!1)
      }
      startIntro(ff, tf) {
        const If = this.introCount();
        sf.l.setItem(hI, If + 1), this.introUntil = ff + (If < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", ff), this.stageAt = ff - 300 * tf
      }
      fadeOut(ff, tf) {
        this.outFrom = Math.max(0, tf), this.setStage("out", ff)
      }
      introCount() {
        var ff;
        return null !== (ff = sf.l.getItem(hI)) && void 0 !== ff ? ff : 0
      }
      snowAlpha(ff) {
        var tf, If, bf, ef;
        (null === (tf = this.fade) || void 0 === tf || !tf.isConnected) && ff - this.fadeLookedAt >= 250 && (this.fadeLookedAt = ff, this.fade = document.querySelector(`[${PI.c}]`));
        const Lf = null === (If = this.fade) || void 0 === If ? void 0 : If.style;
        if (!Lf || "none" === Lf.display) return 0;
        const nf = null !== (bf = null === (ef = Lf.backgroundColor.match(/\d+/g)) || void 0 === ef ? void 0 : ef.slice(0, 3).map(Number)) && void 0 !== bf ? bf : [];
        return 3 === nf.length && nf.every((ff => ff >= 200)) && Number(Lf.opacity) || 0
      }
      draw(ff) {
        const tf = Math.round(100 * ff) / 100;
        this.element && tf !== this.drawn && (this.drawn = tf, this.element.style.opacity = String(tf), this.element.style.display = tf > 0 ? "flex" : "none")
      }
      drawClosable(ff) {
        this.element && ff !== this.drawnClosable && (this.drawnClosable = ff, this.element.classList.toggle("Closable", ff))
      }
    }
    const NI = (0, ef.memo)((function(ff) {
        let {
          controller: tf
        } = ff;
        const {
          t: If
        } = (0, Df.B)(), {
          isTouchScreen: bf
        } = (0, af.m)(["isTouchScreen"]), Lf = (0, df.u)();
        return (0, ef.useEffect)((() => {
          const ff = () => {
            tf.close()
          };
          return window.addEventListener("pointerdown", ff, !0), () => {
            window.removeEventListener("pointerdown", ff, !0)
          }
        }), [tf]), (0, Gf.jsx)("div", {
          ref: tf.bind,
          className: "SecretSantaSnowTitle",
          "data-camera-keeper": "",
          "aria-hidden": "true",
          children: (0, Gf.jsxs)("div", {
            className: "SecretSantaSnowTitleCard",
            children: [(0, Gf.jsxs)("div", {
              className: "SecretSantaSnowTitleName",
              children: [(0, Gf.jsx)(Wf.b, {
                name: "hat-santa",
                className: "SecretSantaSnowTitleIcon"
              }), If("secretSantaHud:titleName")]
            }), (0, Gf.jsx)(mI, {}), !Lf && (0, Gf.jsxs)("div", {
              className: "SecretSantaSnowTitleClose",
              children: [(0, Gf.jsx)(Wf.b, {
                name: bf ? "hand-back-point-up" : "computer-mouse"
              }), If(bf ? "secretSantaHud:cardCloseTouch" : "secretSantaHud:cardClose")]
            })]
          })
        })
      })),
      GI = "SecretSantaMode";

    function ZI(ff) {
      document.body.classList.toggle("SecretSantaPodium", ff)
    }
    const xI = function(ff, tf, If, bf) {
      let {
        localPlayerId: nf
      } = bf;
      const Ef = new vf((() => {
          var ff;
          null === (ff = zf) || void 0 === ff || ff.wrapStarted()
        })),
        af = new vI,
        df = [0, 0, 0];
      let sf = null,
        Df = null,
        zf = null,
        uf = null,
        Xf = null,
        of = null,
        Cf = null,
        wf = null;
      const Uf = ff => {
          sf && null !== ff && ff !== nf && !wf && (wf = {
            target: ff,
            at: performance.now(),
            first: null
          })
        },
        Jf = (ff, tf) => {
          wf = null, Ef.pressGift(ff.at, tf)
        },
        rf = (ff, tf, If) => {
          const bf = [0, 0, 0];
          If && ff.readDrawnPosition(tf.target, bf) ? tf.first ? Jf(tf, function(ff, tf, If, bf) {
            const ef = If[0] - ff[0],
              Lf = If[1] - ff[1],
              nf = If[2] - ff[2],
              Ef = Math.hypot(ef, Lf, nf);
            return 0 === Ef || bf <= 0 ? {
              UD: Ef,
              awaySpeed: 0
            } : {
              UD: Ef,
              awaySpeed: (ef * (If[0] - tf[0]) + Lf * (If[1] - tf[1]) + nf * (If[2] - tf[2])) / Ef / bf
            }
          }(If, tf.first.pos, bf, (performance.now() - tf.first.at) / 1e3)) : tf.first = {
            pos: bf,
            at: performance.now()
          } : Jf(tf, null)
        };
      return {
        onCreate: ff => {
          sf = ff, document.body.classList.add(GI), zf = new YI(ff, nf), uf = new jI.c(ff, RI.d), Xf = new AI(ff), of = new VI(ff);
          const tf = new et(ff, (tf => {
            const If = {
              santaGiveTarget: tf
            };
            ff.sendMessageToServer("secretSantaGive", If), Uf(tf)
          }));
          Cf = tf, Df = (0, Lf.R)((0, ef.createElement)(ef.Fragment, null, (0, ef.createElement)(gt, {
            controller: Ef
          }), (0, ef.createElement)(Ff, {
            controller: Ef,
            aim: tf
          }), (0, ef.createElement)(xf, {
            controller: Ef
          }), (0, ef.createElement)(NI, {
            controller: af
          })))
        },
        onClose: () => {
          var ff, tf, If, bf, ef;
          document.body.classList.remove(GI), ZI(!1), null === (ff = Df) || void 0 === ff || ff(), Df = null, Ef.dispose(), null === (tf = zf) || void 0 === tf || tf.dispose(), zf = null, null === (If = uf) || void 0 === If || If.dispose(), uf = null, Xf = null, null === (bf = of) || void 0 === bf || bf.dispose(), of = null, null === (ef = Cf) || void 0 === ef || ef.dispose(), Cf = null, sf = null
        },
        onPlayerAltAction: (ff, tf, If, bf, ef, Lf) => {
          Uf(Lf)
        },
        onPlayerAttackEntity: (ff, tf) => {
          Uf(tf)
        },
        onAfterRender: (ff, tf) => {
          var If, bf, ef, Lf, Df;
          const of = null !== (If = sf) && void 0 !== If && If.readDrawnPosition(nf, df) ? df : null;
          wf && sf && rf(sf, wf, of), null === (bf = Cf) || void 0 === bf || bf.frame(tf, of, Ef.getView().naughtyEndsAt > performance.now()), Ef.frame(tf.cameraHeading, of), null === (ef = zf) || void 0 === ef || ef.frame(tf), null === (Lf = uf) || void 0 === Lf || Lf.onAfterRender(tf.cameraPosition), null === (Df = Xf) || void 0 === Df || Df.frame(of), af.frame(Ef.getView().shown)
        },
        onReceivedMessageFromServer: (ff, tf) => {
          var If;
          if ("secretSantaHint" === ff) Ef.receiveHint(tf), null === (If = zf) || void 0 === If || If.receiveHint(tf);
          else if ("secretSantaStatus" === ff) {
            var bf;
            Ef.receiveStatus(tf), null === (bf = zf) || void 0 === bf || bf.receiveStatus(tf)
          } else if ("secretSantaWrap" === ff) {
            wf && Jf(wf, null);
            const {
              santaWrapMs: ff,
              santaWrapDone: If
            } = tf;
            Ef.receiveWrap(ff, If)
          } else if ("secretSantaMarket" === ff) {
            var ef;
            null === (ef = zf) || void 0 === ef || ef.reset(), Ef.receiveMarket(tf)
          } else if ("secretSantaBells" === ff) {
            var Lf;
            const {
              santaBellsLevel: ff
            } = tf;
            Ef.receiveBells(ff), null === (Lf = zf) || void 0 === Lf || Lf.setBells(ff)
          } else if ("secretSantaFx" === ff) {
            var nf;
            const ff = tf;
            "toTunnel" === ff.santaFxKind && Ef.snowBlink(), null === (nf = zf) || void 0 === nf || nf.receiveFx(ff)
          } else if ("secretSantaTip" === ff) Ef.tips.Fs(tf.santaTipMoment);
          else if ("secretSantaFlyover" === ff) {
            var df, Df;
            if (null === (df = Xf) || void 0 === df || df.Fs(tf), af.receiveFlyover(tf.santaFlyoverWaitMs), af.isFirstMatches()) null === (Df = sf) || void 0 === Df || Df.sendMessageToServer("secretSantaLongIntro", null)
          } else if ("secretSantaPodium" === ff) {
            const {
              santaPodiumShown: ff
            } = tf;
            var uf;
            if (ZI(ff), !ff) null === (uf = of) || void 0 === uf || uf.resend()
          }
        }
      }
    }
  },
  64726: (ff, tf, If) => {
    If.d(tf, {
      e: () => Lf,
      g: () => ef
    });
    var bf = If(452);
    const ef = (0, bf.Eb)([0, 0, -1]),
      Lf = [{
        name: "S",
        bearing: (0, bf.Eb)([0, 0, 1])
      }, {
        name: "E",
        bearing: (0, bf.Eb)([-1, 0, 0])
      }, {
        name: "N",
        bearing: ef
      }, {
        name: "W",
        bearing: (0, bf.Eb)([1, 0, 0])
      }]
  },
  64731: (ff, tf, If) => {
    If.d(tf, {
      b: () => ef,
      d: () => Lf
    });
    var bf = If(64726);

    function ef(ff, tf, If) {
      return [100 * (If.mapMaxX - ff) / (If.mapMaxX - If.mapMinX), 100 * (tf - If.mapMinZ) / (If.mapMaxZ - If.mapMinZ)]
    }

    function Lf(ff, tf, If, Lf) {
      const [nf, Ef] = ef(ff, tf, Lf), af = bf.g - If;
      return {
        rotation: af,
        transform: `rotate(${af}rad) translate(-${nf}%, -${Ef}%)`
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);