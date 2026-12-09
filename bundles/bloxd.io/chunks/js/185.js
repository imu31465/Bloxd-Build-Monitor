export const id = 185;
export const ids = [185];
export const modules = {
  11571: (tt, pt, ht) => {
    ht.d(pt, {
      B: () => Tt,
      C: () => Gt,
      E: () => Ot,
      H: () => Yt,
      K: () => Bt,
      N: () => et,
      c: () => Rt,
      f: () => At,
      i: () => ft,
      k: () => bt,
      m: () => ot,
      o: () => kt,
      s: () => Qt,
      t: () => Ut,
      v: () => qt,
      y: () => rt
    });
    var Lt = ht(11565);
    const Rt = 6,
      At = 4,
      bt = ["HudMove-inventory", "HudLocked-inventory"];

    function Ut(tt) {
      return tt.contains("TouchHotbar") && !tt.contains("TouchHotbarKeysAbove") && !bt.some((pt => tt.contains(pt)))
    }

    function Gt(tt) {
      let {
        left: pt,
        right: ht,
        height: Lt,
        rowTop: bt,
        besideBottom: Ut,
        obstacles: Gt
      } = tt;
      const et = Gt.filter((tt => tt.left < ht + Rt && tt.right > pt - Rt));
      let kt = Ut;
      for (let Rt = 0; Rt <= et.length; Rt++) {
        const tt = et.filter((tt => tt.top < kt + At && tt.bottom > kt - Lt - At));
        if (0 === tt.length) break;
        kt = Math.min(...tt.map((tt => tt.top))) - At
      }
      return kt === Ut ? null : Math.ceil(bt - kt)
    }

    function et(tt) {
      let {
        start: pt,
        end: ht,
        width: Lt,
        zoneRight: At
      } = tt;
      const bt = Math.max(0, Math.floor(ht - pt - Lt));
      return null === At ? 0 : Math.min(bt, Math.max(0, Math.ceil(At + Rt - pt)))
    }

    function kt(tt) {
      var pt;
      const ht = tt.querySelector(".JoystickZone"),
        Lt = null === ht || void 0 === ht ? void 0 : ht.getBoundingClientRect();
      if (!ht || !Lt || 0 === Lt.width) return null;
      const Rt = null === (pt = ht.parentElement) || void 0 === pt ? void 0 : pt.getBoundingClientRect();
      return Rt && Rt.width > 0 ? Math.min(Lt.right, Rt.left + Rt.width * mt) : Lt.right
    }
    const mt = .35;

    function Tt(tt) {
      return Array.from(tt.children).filter((tt => !tt.classList.contains("HotBarRow")))
    }

    function Ot(tt, pt, ht, Lt) {
      let Rt = tt;
      for (let At = 0; At < pt.length; At++) {
        const tt = ht(Rt),
          At = pt.filter((pt => pt.left < tt.right && pt.right > tt.left && pt.top < tt.bottom && pt.bottom > tt.top));
        if (0 === At.length) break;
        Rt = Lt(Math.min(...At.map((tt => tt.top))))
      }
      return Rt
    }

    function rt(tt) {
      return function(tt) {
        const pt = [],
          ht = (tt, Lt) => {
            const Rt = tt.getBoundingClientRect();
            if (Rt.width > 0 && Rt.height > 0) pt.push(tt);
            else if (Lt < 2)
              for (const pt of Array.from(tt.children)) ht(pt, Lt + 1)
          };
        for (const Lt of tt) ht(Lt, 0);
        return pt
      }(Tt(tt).flatMap((tt => tt.classList.contains("AuraBarWrapper") ? [] : tt.classList.contains("BottomScreenStatBarList") ? Array.from(tt.children) : [tt]))).filter((tt => !tt.matches(ft)))
    }
    const ft = "[data-over-keys]",
      Kt = 8;

    function it(tt, pt, ht) {
      const Lt = (tt.top + tt.bottom) / 2;
      let Rt = tt.bottom;
      for (let bt = 0; bt <= pt.length; bt++) {
        const ht = Rt - (tt.bottom - tt.top),
          At = pt.filter((pt => pt.left < tt.right && pt.right > tt.left && pt.top < Rt + Kt && pt.bottom > ht));
        if (0 === At.length) break;
        const bt = At.reduce(((tt, pt) => pt.top < tt.top ? pt : tt));
        if (bt.top < Lt && bt.bottom < tt.bottom) return 0;
        Rt = bt.top - Kt
      }
      const At = Math.ceil(tt.bottom - Rt);
      return tt.top - At < ht ? 0 : At
    }

    function qt(tt) {
      const pt = tt.querySelector(".BottomMiddleElements"),
        ht = pt ? Array.from(pt.querySelectorAll(ft)) : [];
      if (0 === ht.length || tt.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const Rt = Array.from(tt.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(Lt.e).filter((tt => null !== tt));
      for (const Lt of ht) {
        const tt = Lt.getBoundingClientRect(),
          pt = parseFloat(Lt.style.getPropertyValue("--over-keys-lift")) || 0,
          ht = tt.width > 0 ? it({
            left: tt.left,
            top: tt.top + pt,
            right: tt.right,
            bottom: tt.bottom + pt
          }, Rt, 0) : 0;
        ht !== pt && (0 === ht ? Lt.style.removeProperty("--over-keys-lift") : Lt.style.setProperty("--over-keys-lift", `${ht}px`))
      }
    }

    function ot(tt, pt) {
      var ht;
      const Lt = null === (ht = tt.querySelector(":scope > .AuraBarWrapper")) || void 0 === ht ? void 0 : ht.getBoundingClientRect();
      return (Lt && Lt.height > 0 ? Lt.top : pt) - At
    }
    const It = ".BottomScreenMessage, [data-passing-over-row]";

    function Qt(tt, pt, ht, Lt, Rt) {
      const At = tt => tt.map((tt => tt.getBoundingClientRect())),
        bt = Gt({
          ...ht,
          obstacles: At(ht.obstacles.filter((tt => !tt.matches(It))))
        }),
        Ut = pt.ownerDocument.defaultView,
        et = `${null===Ut||void 0===Ut?void 0:Ut.innerWidth}x${null===Ut||void 0===Ut?void 0:Ut.innerHeight}:${Lt}:${Math.round(ht.rowTop)}`,
        kt = tt.get(pt),
        mt = (null === kt || void 0 === kt ? void 0 : kt.at) === et ? (Tt = kt.rise, Ot = bt, null === Tt ? Ot : null === Ot ? Tt : Math.max(Tt, Ot)) : bt;
      var Tt, Ot;
      const rt = Gt({
        ...ht,
        besideBottom: null === mt ? ht.besideBottom : ht.rowTop - mt,
        obstacles: At(ht.obstacles)
      });
      return Rt && tt.set(pt, {
        at: et,
        rise: mt
      }), null !== rt && void 0 !== rt ? rt : mt
    }

    function Yt(tt, pt, ht, Lt) {
      var Rt;
      return (null === pt || void 0 === pt ? void 0 : pt.shift) !== ht.shift && tt.style.setProperty(Lt.shift, `${ht.shift}px`), (null === pt || void 0 === pt ? void 0 : pt.rise) !== ht.rise && Bt(tt, Lt.riseClass, Lt.rise, ht.rise), (null !== (Rt = null === pt || void 0 === pt ? void 0 : pt.shift) && void 0 !== Rt ? Rt : 0) !== ht.shift
    }

    function Bt(tt, pt, ht, Lt) {
      tt.classList.toggle(pt, null !== Lt), null === Lt ? tt.style.removeProperty(ht) : tt.style.setProperty(ht, `${Lt}px`)
    }
  },
  11577: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Gt,
      g: () => kt
    });
    var Lt = ht(11571);
    const Rt = new WeakMap,
      At = new WeakMap,
      bt = new WeakMap,
      Ut = new WeakMap,
      Gt = "(orientation: portrait) and (max-width: 600px)";

    function et(tt, pt) {
      const ht = tt.getBoundingClientRect();
      if (0 === ht.width) return null;
      const Lt = [ht, ...Array.from(tt.children).filter((tt => !(tt => pt.contains(tt.classList.contains("ShopKey") ? "HudMove-shop" : "HudMove-bag"))(tt))).map((tt => tt.getBoundingClientRect())).filter((tt => tt.width > 0))];
      return {
        left: Math.min(...Lt.map((tt => tt.left))),
        top: Math.min(...Lt.map((tt => tt.top))),
        right: Math.max(...Lt.map((tt => tt.right))),
        bottom: Math.max(...Lt.map((tt => tt.bottom)))
      }
    }

    function kt(tt) {
      mt(tt) && mt(tt)
    }

    function mt(tt) {
      var pt, ht, kt;
      const mt = tt.documentElement.classList;
      if (!mt.contains("TouchHotbar") || !mt.contains("TouchHotbarKeysAbove") || Lt.k.some((tt => mt.contains(tt))) || !1 !== (null === (pt = tt.defaultView) || void 0 === pt || null === (ht = pt.matchMedia) || void 0 === ht ? void 0 : ht.call(pt, Gt).matches)) return !1;
      const Tt = tt.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        Ot = null === Tt || void 0 === Tt ? void 0 : Tt.closest(".BottomMiddleElements"),
        rt = null === Tt || void 0 === Tt ? void 0 : Tt.parentElement,
        ft = null === rt || void 0 === rt ? void 0 : rt.querySelector(".HotBarGameItemsContainer");
      if (!Tt || !Ot || !rt || !ft || Ot.classList.contains("TouchInventoryOpen") || Tt.querySelector("[data-pressing]")) return !1;
      const Kt = et(Tt, mt),
        it = bt.get(Ot),
        qt = {
          shift: 0,
          rise: null
        };
      let ot = 0;
      if (Kt) {
        var It;
        const pt = ft.getBoundingClientRect(),
          ht = Kt.right - Kt.left,
          bt = Kt.bottom - Kt.top;
        qt.shift = (0, Lt.N)({
          start: pt.left,
          end: pt.right,
          width: ht,
          zoneRight: (0, Lt.o)(tt)
        });
        const Ut = rt.getBoundingClientRect().top,
          Gt = (0, Lt.m)(Ot, Ut),
          et = (0, Lt.y)(Ot).filter((tt => !tt.classList.contains("BottomScreenMessage"))),
          kt = (null !== (It = null === it || void 0 === it ? void 0 : it.shift) && void 0 !== It ? It : 0) === qt.shift,
          Tt = (tt, Rt) => {
            const At = pt.left + Rt;
            return (0, Lt.s)(tt, Ot, {
              left: At,
              right: At + ht,
              height: bt,
              rowTop: Ut,
              besideBottom: Gt,
              obstacles: et
            }, `${Math.round(pt.left)}+${Rt}:${Math.round(ht)}x${Math.round(bt)}`, kt)
          };
        if (qt.rise = Tt(Rt, qt.shift), 0 !== qt.shift && (mt.contains("HudMove-shop") || mt.contains("HudMove-bag"))) {
          const tt = tt => null === tt ? Gt : Ut - tt;
          ot = Math.round(tt(Tt(At, 0)) - tt(qt.rise))
        }
      }
      return bt.set(Ot, qt), (null !== (kt = Ut.get(Ot)) && void 0 !== kt ? kt : 0) !== ot && (0 === ot ? Ot.style.removeProperty("--touch-keys-above-moved-drop") : Ot.style.setProperty("--touch-keys-above-moved-drop", `${ot}px`), Ut.set(Ot, ot)), (0, Lt.H)(Ot, it, qt, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  11556: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Mt,
      g: () => st
    });
    var Lt = ht(64),
      Rt = ht(26),
      At = ht(11541),
      bt = ht(4079),
      Ut = ht(11565),
      Gt = ht(5789),
      et = ht(1339),
      kt = ht(11571),
      mt = ht(11577);
    const Tt = 8,
      Ot = 10,
      rt = 6.5;

    function ft(tt) {
      var pt, ht, Lt, Rt;
      const At = tt.querySelector(".BottomMiddleElements"),
        bt = null === At || void 0 === At || null === (pt = At.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === pt ? void 0 : pt.getBoundingClientRect();
      if (!At || !bt || 0 === bt.width || At.classList.contains("TouchInventoryOpen")) return;
      const Gt = null === (ht = At.querySelector(":scope > .AuraBarWrapper")) || void 0 === ht ? void 0 : ht.getBoundingClientRect(),
        et = parseFloat(null !== (Lt = null === (Rt = tt.defaultView) || void 0 === Rt ? void 0 : Rt.getComputedStyle(tt.documentElement).fontSize) && void 0 !== Lt ? Lt : "") || 16,
        mt = [...(0, kt.y)(At), ...Array.from(At.querySelectorAll(kt.i)), ...Array.from(At.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((tt => tt.classList.contains("TouchInventoryKey") ? (0, Ut.e)(tt) : tt.getBoundingClientRect())).filter((tt => null !== tt && tt.right > tt.left && tt.bottom > tt.top)),
        ft = Gt && Gt.height > 0 ? null : function(tt) {
          let {
            slotsLeft: pt,
            slotsRight: ht,
            slotsTop: Lt,
            reach: Rt,
            minRoom: At,
            boxes: bt
          } = tt, Ut = ht + Tt;
          for (const et of bt) et.left < ht && et.right > pt && et.top < Lt && et.bottom > Lt - Rt && (Ut = Math.min(Ut, et.left));
          const Gt = Math.floor(Ut - Tt - pt);
          return Gt >= At ? Gt : null
        }({
          slotsLeft: bt.left,
          slotsRight: bt.right,
          slotsTop: bt.top,
          reach: rt * et,
          minRoom: Ot * et,
          boxes: mt
        }),
        Kt = null === ft ? "" : `${ft}px`;
      At.style.getPropertyValue("--selected-name-room") !== Kt && (0, kt.K)(At, "NameOverSlots", "--selected-name-room", ft)
    }
    var Kt = ht(11585);

    function it(tt) {
      var pt, ht, Lt, Rt;
      let At = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pt => (0, kt.C)({
        ...tt,
        ...pt
      });
      if (tt.shopMoved) {
        const pt = (0, kt.N)({
            start: tt.slotsLeft,
            end: tt.slotsRight,
            width: tt.width,
            zoneRight: tt.zoneRight
          }),
          ht = tt.slotsLeft + pt;
        return {
          overSlots: !0,
          shift: pt,
          rise: At({
            overSlots: !0,
            left: ht,
            right: ht + tt.width,
            height: tt.height,
            besideBottom: tt.besideBottom
          })
        }
      }
      const bt = null !== (pt = tt.endLift) && void 0 !== pt ? pt : 0,
        Ut = Math.min(null !== (ht = tt.roomWidth) && void 0 !== ht ? ht : tt.width, tt.width),
        Gt = Math.min(null !== (Lt = tt.roomHeight) && void 0 !== Lt ? Lt : tt.height, tt.height),
        et = bt > 0 || Ut !== tt.width || Gt !== tt.height,
        mt = {
          overSlots: !1,
          left: tt.endRight - Ut,
          right: tt.endRight,
          height: Gt,
          besideBottom: tt.endBottom,
          judge: et
        },
        Tt = function(tt, pt, ht, Lt) {
          const Rt = kt.c;
          return It(tt, pt, ht, Lt, tt.touchKeys, Rt, (tt => ({
            left: pt.left - Rt,
            top: tt - pt.height - Rt,
            right: pt.right + Rt,
            bottom: tt + Rt
          })))
        }(tt, mt, At(mt), At);
      if (!et) return {
        overSlots: !1,
        shift: 0,
        rise: qt(tt, ot(tt, mt, Tt, At))
      };
      const Ot = tt.endBottom - bt,
        rt = null === Tt ? Ot : Math.min(Ot, tt.rowTop - Tt),
        ft = {
          overSlots: !1,
          left: tt.endRight - tt.width,
          right: tt.endRight,
          height: tt.height,
          besideBottom: rt
        },
        Kt = rt === Ot ? At(ft) : null !== (Rt = At(ft)) && void 0 !== Rt ? Rt : Math.ceil(tt.rowTop - rt);
      return {
        overSlots: !1,
        shift: 0,
        rise: qt(tt, ot(tt, ft, Kt, At))
      }
    }

    function qt(tt, pt) {
      return null === pt ? null : Math.min(pt, Math.max(0, Math.floor(tt.rowTop - tt.height)))
    }

    function ot(tt, pt, ht, Lt) {
      var Rt;
      const At = pt.right - Math.max(tt.width, Qt);
      return It(tt, pt, ht, Lt, null !== (Rt = tt.keyFaces) && void 0 !== Rt ? Rt : [], kt.f, (ht => ({
        left: At,
        top: ht - Math.max(tt.height, Qt),
        right: pt.right,
        bottom: ht
      })))
    }

    function It(tt, pt, ht, Lt, Rt, At, bt) {
      return (0, kt.E)(ht, Rt, (ht => bt(null === ht ? pt.besideBottom : tt.rowTop - ht)), (ht => {
        var Rt;
        const bt = ht - At;
        return null !== (Rt = Lt({
          ...pt,
          besideBottom: bt,
          judge: !0
        })) && void 0 !== Rt ? Rt : Math.ceil(tt.rowTop - bt)
      }))
    }
    const Qt = 36,
      Yt = 6,
      Bt = new WeakMap,
      Dt = new WeakMap;

    function Mt(tt) {
      Ct(tt) && Ct(tt), (0, mt.g)(tt), (0, Kt.e)(tt), (0, kt.v)(tt), ft(tt)
    }

    function Ct(tt) {
      var pt, ht, Lt;
      const Rt = tt.documentElement.classList;
      if (!(0, kt.t)(Rt) || Rt.contains("HudMove-shop") && (null === (pt = tt.defaultView) || void 0 === pt || null === (ht = pt.matchMedia) || void 0 === ht || !ht.call(pt, et.i).matches)) return !1;
      const At = tt.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        bt = null === At || void 0 === At ? void 0 : At.parentElement,
        Ut = null === At || void 0 === At ? void 0 : At.closest(".BottomMiddleElements"),
        Gt = null === Ut || void 0 === Ut ? void 0 : Ut.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!At || !bt || !Ut || !Gt || Ut.classList.contains("TouchInventoryOpen")) return !1;
      const mt = At.getBoundingClientRect(),
        Tt = function(tt) {
          const pt = tt.querySelector(".BagKey"),
            ht = pt.offsetHeight;
          if (0 === ht) return null;
          const Lt = tt.getBoundingClientRect(),
            Rt = Math.max(0, pt.getBoundingClientRect().height - ht);
          return {
            right: Lt.right,
            bottom: Lt.bottom - ht - Yt,
            lift: Rt
          }
        }(bt);
      if (0 === mt.width || null === Tt) return !1;
      const Ot = Gt.getBoundingClientRect(),
        rt = bt.getBoundingClientRect().top,
        ft = Bt.get(Ut),
        Kt = (0, kt.y)(Ut),
        qt = it({
          slotsLeft: Ot.left,
          slotsRight: Ot.right,
          width: mt.width,
          height: mt.height,
          roomWidth: At.offsetWidth || mt.width,
          roomHeight: At.offsetHeight || mt.height,
          zoneRight: (0, kt.o)(tt),
          rowTop: rt,
          besideBottom: (0, kt.m)(Ut, rt),
          obstacles: [],
          endRight: Tt.right,
          endBottom: Tt.bottom,
          endLift: Tt.lift,
          touchKeys: Xt(tt),
          keyFaces: jt(tt),
          shopMoved: Rt.contains("HudMove-shop")
        }, (tt => {
          var pt;
          const {
            overSlots: ht,
            judge: Lt = !1
          } = tt, Rt = Math.round(tt.left - Ot.left);
          return (0, kt.s)(Dt, Ut, {
            ...tt,
            rowTop: rt,
            obstacles: Kt
          }, `${ht?`slots ${Rt}`:`end ${Math.round(Tt.bottom-tt.besideBottom)}`}:${Math.round(tt.right-tt.left)}x${Math.round(tt.height)}`, !Lt && (null !== (pt = null === ft || void 0 === ft ? void 0 : ft.overSlots) && void 0 !== pt && pt) === ht && (!ht || (null === ft || void 0 === ft ? void 0 : ft.shift) === Rt))
        }));
      Bt.set(Ut, qt), (null === ft || void 0 === ft ? void 0 : ft.overSlots) !== qt.overSlots && Ut.classList.toggle("ShopOverSlots", qt.overSlots);
      return (0, kt.H)(Ut, ft, qt, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (Lt = null === ft || void 0 === ft ? void 0 : ft.overSlots) && void 0 !== Lt && Lt) !== qt.overSlots
    }

    function jt(tt) {
      return Array.from(tt.querySelectorAll(lt)).flatMap((tt => {
        const pt = tt.firstElementChild ? (0, Ut.d)(tt) : null;
        return pt && pt.right > pt.left && pt.bottom > pt.top ? [pt] : []
      }))
    }
    const lt = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)";

    function Xt(tt) {
      return Array.from(tt.querySelectorAll(lt)).flatMap((tt => {
        const pt = tt.getBoundingClientRect();
        return pt.width > 0 && pt.height > 0 ? [(0, At.j)(pt)] : []
      }))
    }

    function st(tt, pt, ht) {
      (0, Lt.useLayoutEffect)((() => {
        var pt;
        const Lt = null === (pt = tt.current) || void 0 === pt ? void 0 : pt.closest(".BottomMiddleElements");
        if (!Lt || ht) return;
        const At = new ResizeObserver((() => {
          rt(!1)
        }));
        let Ut = "";
        const et = new MutationObserver((tt => {
            const pt = (0, Kt.g)(tt[0].target);
            pt !== Ut && (Ut = pt, rt(!1))
          })),
          mt = () => {
            At.disconnect(), et.disconnect();
            const tt = document.querySelector(".JoystickZone"),
              pt = null === tt || void 0 === tt ? void 0 : tt.querySelector(".Joystick");
            pt && (Ut = (0, Kt.g)(pt), et.observe(pt, {
              attributes: !0,
              attributeFilter: ["class", "style"]
            }));
            for (const ht of [tt, document.querySelector(".BottomRightElements"), Lt, Lt.querySelector(".HotBarGameItemsContainer"), ...(0, kt.y)(Lt), ...Lt.querySelectorAll(kt.i)]) ht && At.observe(ht)
          };
        let Tt = null,
          Ot = !1;
        const rt = tt => {
            Ot ||= tt, Tt ??= requestAnimationFrame((() => {
              Tt = null, Ot && (Ot = !1, mt()), Mt(document)
            }))
          },
          ft = new MutationObserver((() => {
            rt(!0)
          }));
        ft.observe(Lt, {
          childList: !0
        });
        for (const tt of (0, kt.B)(Lt)) ft.observe(tt, {
          childList: !0,
          subtree: !0
        });
        Mt(document), mt();
        const it = () => {
            rt(!0)
          },
          qt = [(0, Rt.o)(bt.f, it), (0, Rt.o)(Gt.c, it)],
          ot = new MutationObserver((() => {
            rt(!1)
          }));
        return tt.current && ot.observe(tt.current, {
          attributes: !0,
          attributeFilter: ["data-pressing"],
          subtree: !0
        }), () => {
          ot.disconnect(), null !== Tt && cancelAnimationFrame(Tt), At.disconnect(), et.disconnect(), ft.disconnect();
          for (const tt of qt) tt()
        }
      }), [tt, pt, ht])
    }
  },
  11585: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => ft,
      g: () => rt
    });
    var Lt = ht(11541),
      Rt = ht(11571),
      At = ht(11577),
      bt = ht(6271);
    const Ut = 36;

    function Gt(tt, pt, ht, At) {
      var bt, Ut;
      let Gt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Rt.c;
      if (!pt) return {
        x: 0,
        y: 0
      };
      const et = {
        left: pt.left - Gt,
        top: pt.top - Gt,
        right: pt.right + Gt,
        bottom: pt.bottom + Gt
      };
      if (!(0, Lt.l)(tt, et, 0)) return {
        x: 0,
        y: 0
      };
      const kt = [{
          x: 0,
          y: et.top - tt.bottom
        }, {
          x: 0,
          y: et.bottom - tt.top
        }, {
          x: et.left - tt.right,
          y: 0
        }, {
          x: et.right - tt.left,
          y: 0
        }].sort(((tt, pt) => Math.abs(tt.x) + Math.abs(tt.y) - (Math.abs(pt.x) + Math.abs(pt.y)))),
        mt = pt => ({
          left: tt.left + pt.x,
          top: tt.top + pt.y,
          right: tt.right + pt.x,
          bottom: tt.bottom + pt.y
        }),
        Tt = tt => {
          const pt = mt(tt);
          return pt.left >= ht.left && pt.top >= ht.top && pt.right <= ht.right && pt.bottom <= ht.bottom
        },
        Ot = null !== (bt = null !== (Ut = kt.find((tt => Tt(tt) && (tt => !At.some((pt => (0, Lt.l)(mt(tt), pt, 0))))(tt)))) && void 0 !== Ut ? Ut : kt.find(Tt)) && void 0 !== bt ? bt : kt[0];
      return {
        x: Math.round(Ot.x),
        y: Math.round(Ot.y)
      }
    }

    function et(tt, pt, ht, At) {
      let bt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Rt.c;
      if (!pt || !(0, Lt.l)(tt, {
          left: pt.left - bt,
          top: pt.top - bt,
          right: pt.right + bt,
          bottom: pt.bottom + bt
        }, 0)) return {
        x: 0,
        y: 0
      };
      const Ut = (0, Rt.E)(Math.floor(pt.top - bt - tt.bottom), At, (pt => ({
        left: tt.left,
        top: tt.top + pt,
        right: tt.right,
        bottom: tt.bottom + pt
      })), (pt => Math.floor(pt - bt - tt.bottom)));
      return tt.top + Ut >= ht.top ? {
        x: 0,
        y: Ut
      } : {
        x: 0,
        y: 0
      }
    }
    const kt = new WeakMap,
      mt = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function Tt(tt, pt) {
      var ht;
      const Lt = `${pt.x},${pt.y}`;
      if ((null !== (ht = kt.get(tt)) && void 0 !== ht ? ht : "0,0") !== Lt) {
        kt.set(tt, Lt);
        for (const [ht, Rt] of [
            [mt[0], 0 === pt.x ? "" : `${pt.x}px`],
            [mt[1], 0 === pt.y ? "" : `${pt.y}px`],
            [mt[2], "0,0" === Lt ? "" : "1"]
          ]) "" === Rt ? tt.style.removeProperty(ht) : tt.style.setProperty(ht, Rt)
      }
    }
    const Ot = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", ");

    function rt(tt) {
      const {
        classList: pt,
        style: ht
      } = tt, Lt = pt.contains("Resting") || pt.contains("AutorunHome");
      return [pt.contains("Resting"), Lt, ht.display, ht.width, Lt ? ht.transform : "" !== ht.transform].join("|")
    }

    function ft(tt) {
      var pt;
      const ht = tt.documentElement.classList,
        Lt = tt.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        kt = null === Lt || void 0 === Lt ? void 0 : Lt.closest(".BottomMiddleElements"),
        mt = null !== kt && void 0 !== kt ? kt : tt.querySelector(".BottomMiddleElements"),
        rt = tt.defaultView,
        ft = (0, Rt.t)(ht) && !ht.contains("HudMove-shop");
      if (!Lt || !kt || !rt || !ht.contains("TouchHotbar") || !ft && (!ht.contains("TouchHotbarKeysAbove") || !0 !== (null === (pt = rt.matchMedia) || void 0 === pt ? void 0 : pt.call(rt, At.c).matches)) || "hidden" === getComputedStyle(Lt).visibility) return void(mt && Tt(mt, {
        x: 0,
        y: 0
      }));
      if (Lt.closest(".InventoryOpen") || tt.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const Kt = function(tt, pt) {
        const ht = tt.querySelector(".JoystickZone .Joystick"),
          Lt = null === ht || void 0 === ht ? void 0 : ht.closest(".JoystickZone");
        if (!ht || !Lt) return null;
        const Rt = ht.classList.contains("Resting"),
          At = Rt && tt.documentElement.classList.contains(bt.c),
          Ut = function(tt) {
            let {
              resting: pt,
              shown: ht,
              placed: Lt
            } = tt;
            return pt ? ht ? "drawn" : "none" : ht ? Lt ? "hold" : "drawn" : "placeholder"
          }({
            resting: Rt || ht.classList.contains("AutorunHome"),
            shown: !At && "none" !== pt.getComputedStyle(ht).display,
            placed: "" !== ht.style.transform
          });
        if ("hold" === Ut || "none" === Ut) return "hold" === Ut ? "hold" : null;
        const Gt = Lt.getBoundingClientRect();
        if (0 === Gt.width || 0 === Gt.height) return null;
        const et = "drawn" === Ut && (Rt || ht.classList.contains("AutorunHome")) ? function(tt, pt) {
          const ht = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(tt.style.transform),
            Lt = parseFloat(tt.style.width);
          if (!ht || !(Lt > 0)) return null;
          const Rt = pt.left + Number(ht[1]),
            At = pt.top + Number(ht[2]);
          return {
            left: Rt,
            top: At,
            right: Rt + Lt,
            bottom: At + Lt
          }
        }(ht, Gt) : null;
        if (et) return et;
        if ("drawn" === Ut) {
          var kt;
          const tt = (null !== (kt = ht.querySelector(".JoystickBase")) && void 0 !== kt ? kt : ht).getBoundingClientRect();
          return tt.width > 0 ? {
            left: tt.left,
            top: tt.top,
            right: tt.right,
            bottom: tt.bottom
          } : null
        }
        const mt = parseFloat(ht.style.width);
        if (!(mt > 0)) return null;
        const Tt = Gt.left + .15 * pt.innerWidth,
          Ot = Gt.top + .5 * pt.innerHeight;
        return {
          left: Tt,
          top: Ot,
          right: Tt + mt,
          bottom: Ot + mt
        }
      }(tt, rt);
      if ("hold" === Kt) return;
      Tt(kt, {
        x: 0,
        y: 0
      });
      const it = Lt.getBoundingClientRect();
      if (0 === it.width) return;
      const qt = {
          left: Math.min(it.left, it.right - Ut),
          top: Math.min(it.top, it.bottom - Ut),
          right: it.right,
          bottom: it.bottom
        },
        ot = tt.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        It = ot && "hidden" !== getComputedStyle(ot).visibility ? ot.getBoundingClientRect() : null,
        Qt = It && It.width > 0 && It.height > 0 ? [{
          left: It.left,
          top: Math.min(It.top, It.bottom - Ut),
          right: Math.max(It.right, It.left + Ut),
          bottom: It.bottom
        }] : [],
        Yt = ft ? (0, Rt.y)(kt) : [],
        Bt = Qt.concat(Array.from(tt.querySelectorAll(Ot)).concat(Yt).flatMap((tt => {
          const pt = tt.getBoundingClientRect();
          return pt.width > 0 && pt.height > 0 ? [{
            left: pt.left,
            top: pt.top,
            right: pt.right,
            bottom: pt.bottom
          }] : []
        })));
      Tt(kt, (ft ? et : Gt)(qt, Kt, {
        left: 0,
        top: 0,
        right: rt.innerWidth,
        bottom: rt.innerHeight
      }, Bt))
    }
  },
  11565: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Tt,
      e: () => mt,
      f: () => ft
    });
    var Lt = ht(64),
      Rt = ht(26),
      At = ht(11541),
      bt = ht(4079),
      Ut = ht(11549),
      Gt = ht(11544),
      et = ht(5789);

    function kt(tt) {
      const pt = tt.getBoundingClientRect();
      return pt.width > 0 && pt.height > 0 ? (0, At.j)(pt) : null
    }

    function mt(tt) {
      if (tt.classList.contains("TouchInventoryKey") && tt.classList.contains("Hidden")) return null;
      const pt = tt.ownerDocument.documentElement.classList,
        ht = tt.classList.contains("ShopKey") ? "HudHide-shop" : tt.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== ht && (pt.contains(ht) || pt.contains("HudHide-inventory")) ? null : kt(tt)
    }

    function Tt(tt) {
      const pt = kt(tt),
        ht = tt.firstElementChild;
      if (null === pt) return null;
      const {
        x: Lt,
        y: Rt
      } = (0, At.c)(pt), bt = ht.offsetWidth / 2, Ut = ht.offsetHeight / 2;
      return {
        left: Lt - bt,
        top: Rt - Ut,
        right: Lt + bt,
        bottom: Rt + Ut
      }
    }
    const Ot = `.TouchInventoryKey, .TouchSprintKey, ${bt.b}`;

    function rt(tt, pt) {
      const ht = pt.map((pt => {
        const ht = tt.ownerDocument.createElement("div");
        return ht.className = `TouchSlotProbe TouchSlot${pt}`, {
          slot: pt,
          probe: ht
        }
      }));
      tt.append(...ht.map((tt => {
        let {
          probe: pt
        } = tt;
        return pt
      })));
      try {
        const Lt = ht.map((tt => {
          let {
            slot: pt,
            probe: ht
          } = tt;
          return {
            slot: pt,
            face: kt(ht)
          }
        }));
        if (Lt.every((tt => {
            let {
              face: pt
            } = tt;
            return null === pt
          }))) return null;
        const Rt = [...tt.querySelectorAll(":scope > .TouchKeyHit")].filter((tt => tt.classList.contains("BoostKey") || !pt.some((pt => tt.classList.contains(`TouchSlot${pt}`))))).map(Tt),
          bt = [...tt.ownerDocument.querySelectorAll(Ot)].map(mt);
        return function(tt, pt) {
          const ht = [...pt],
            Lt = [],
            Rt = [];
          for (const {
              face: Ut,
              slot: et
            }
            of tt) null !== Ut && (ht.some((tt => (0, At.l)(Ut, tt, Gt.e))) ? Rt.push(et) : (Lt.push(et), ht.push(Ut)));
          const bt = [...Lt, ...Rt];
          return tt.map((tt => {
            let {
              slot: pt,
              face: ht
            } = tt;
            return null === ht ? pt : bt.shift()
          }))
        }(Lt, [...Rt, ...bt].filter((tt => null !== tt)))
      } finally {
        for (const {
            probe: tt
          }
          of ht) tt.remove()
      }
    }

    function ft(tt, pt) {
      const [ht, At] = (0, Lt.useState)((() => (0, Ut.m)(tt)));
      return (0, Lt.useLayoutEffect)((() => {
        var ht;
        const Lt = pt.current;
        if (!Lt) return;
        const Gt = (0, Ut.m)(tt),
          kt = () => {
            const tt = rt(Lt, Gt);
            At((pt => {
              const ht = null !== tt && void 0 !== tt ? tt : pt.length === Gt.length ? pt : Gt;
              return ht.join() === pt.join() ? pt : ht
            }))
          };
        kt(), window.addEventListener("resize", kt);
        const mt = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(kt);
        null === mt || void 0 === mt || mt.observe(null !== (ht = Lt.closest(".BottomRightElements")) && void 0 !== ht ? ht : Lt);
        const Tt = [(0, Rt.o)(bt.f, kt), (0, Rt.o)(et.c, kt), (0, Rt.o)(bt.w, kt)];
        return () => {
          window.removeEventListener("resize", kt), null === mt || void 0 === mt || mt.disconnect();
          for (const tt of Tt) tt()
        }
      }), [tt, pt]), ht.length === (0, Ut.m)(tt).length ? ht : (0, Ut.m)(tt)
    }
  },
  11541: (tt, pt, ht) => {
    ht.d(pt, {
      B: () => rt,
      C: () => At,
      c: () => Rt,
      f: () => Ut,
      j: () => Lt,
      k: () => ft,
      l: () => Ot,
      m: () => kt,
      o: () => bt,
      p: () => Kt,
      q: () => mt,
      t: () => Gt,
      x: () => Tt,
      z: () => et
    });
    const Lt = tt => ({
      left: tt.left,
      top: tt.top,
      right: tt.right,
      bottom: tt.bottom
    });

    function Rt(tt) {
      return {
        x: (tt.left + tt.right) / 2,
        y: (tt.top + tt.bottom) / 2
      }
    }

    function At(tt) {
      return 0 === tt.length ? null : tt.reduce(((tt, pt) => ({
        left: Math.min(tt.left, pt.left),
        top: Math.min(tt.top, pt.top),
        right: Math.max(tt.right, pt.right),
        bottom: Math.max(tt.bottom, pt.bottom)
      })))
    }

    function bt(tt, pt) {
      const ht = Math.max(0, (pt - (tt.right - tt.left)) / 2),
        Lt = Math.max(0, (pt - (tt.bottom - tt.top)) / 2);
      return {
        left: tt.left - ht,
        top: tt.top - Lt,
        right: tt.right + ht,
        bottom: tt.bottom + Lt
      }
    }

    function Ut(tt, pt) {
      return pt.x >= tt.left && pt.x <= tt.right && pt.y >= tt.top && pt.y <= tt.bottom
    }

    function Gt(tt, pt, ht) {
      let Lt = null,
        At = 1 / 0;
      for (const {
          id: Rt,
          box: bt
        }
        of pt) {
        const pt = (bt.right - bt.left) * (bt.bottom - bt.top);
        Ut(bt, tt) && pt < At && (At = pt, Lt = Rt)
      }
      if (null !== Lt) return Lt;
      let Gt = 1 / 0;
      for (const {
          id: et,
          box: kt
        }
        of pt) {
        if (!Ut(bt(kt, ht), tt)) continue;
        const pt = Rt(kt),
          At = Math.hypot(tt.x - pt.x, tt.y - pt.y);
        At < Gt && (Gt = At, Lt = et)
      }
      return Lt
    }

    function et(tt, pt, ht) {
      return {
        left: ht.left,
        top: ht.top,
        right: tt - ht.right,
        bottom: pt - ht.bottom
      }
    }

    function kt(tt, pt, ht, Lt) {
      const Rt = (tt, pt, ht) => Math.max(Math.min(pt, 0), Math.min(Math.max(ht, 0), tt));
      return {
        x: Rt(pt, Lt.left - tt.left, Lt.right - tt.right),
        y: Rt(ht, Lt.top - tt.top, Lt.bottom - tt.bottom)
      }
    }

    function mt(tt, pt, ht, Lt, Rt) {
      const At = tt.dx * Lt + pt,
        bt = tt.dy * Rt + ht,
        Ut = tt => Math.max(-1, Math.min(1, tt));
      return {
        dx: Ut(At / Lt),
        dy: Ut(bt / Rt)
      }
    }

    function Tt(tt, pt, ht, Lt) {
      return pt <= 0 || ht <= 0 ? 1 : Math.max(.05, Math.min(1, tt / pt, Lt / ht))
    }

    function Ot(tt, pt, ht) {
      return Math.min(tt.right, pt.right) - Math.max(tt.left, pt.left) > ht && Math.min(tt.bottom, pt.bottom) - Math.max(tt.top, pt.top) > ht
    }

    function rt(tt, pt) {
      const ht = (tt, pt, ht, Lt) => pt - tt > Lt - ht ? ht - tt > pt - Lt ? Lt - pt : ht - tt : tt < ht ? ht - tt : pt > Lt ? Lt - pt : 0;
      return {
        x: ht(tt.left, tt.right, pt.left, pt.right),
        y: ht(tt.top, tt.bottom, pt.top, pt.bottom)
      }
    }

    function ft(tt, pt, ht) {
      return Ot(tt, {
        left: 0,
        top: 0,
        right: pt,
        bottom: ht
      }, 0)
    }

    function Kt(tt, pt) {
      let {
        avoid: ht = null,
        bounds: Lt = null
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, Rt = 0, At = 1 / 0;
      return tt.forEach(((tt, bt) => {
        const Ut = pt.filter((pt => Ot(tt, pt, 0))).length,
          Gt = null !== Lt && (tt.left < Lt.left || tt.top < Lt.top || tt.right > Lt.right || tt.bottom > Lt.bottom),
          et = Ut + (ht && Ot(tt, ht, 0) ? 1e3 : 0) + (Gt ? 1e6 : 0);
        et < At && (Rt = bt, At = et)
      })), Rt
    }
  },
  11537: (tt, pt, ht) => {
    ht.d(pt, {
      B: () => mt,
      c: () => Ut,
      e: () => It,
      h: () => ot,
      k: () => qt,
      n: () => Gt,
      o: () => rt,
      p: () => kt,
      r: () => Yt,
      t: () => Qt,
      v: () => et,
      w: () => Ot,
      x: () => Tt
    });
    var Lt = ht(11541),
      Rt = ht(4e3);
    const At = {
        sprint: "joystick",
        quickChat: "chat",
        jump: "cluster",
        crouch: "cluster",
        attack: "cluster",
        use: "cluster",
        extra: "cluster",
        game: "cluster",
        zoom: "cluster",
        drop: "cluster",
        inventory: "hotbar",
        shop: "inventory",
        bag: "inventory",
        ...Object.fromEntries(Rt.I.map((tt => [tt, "menu"])))
      },
      bt = tt => Rt.A.filter((pt => At[pt] === tt)),
      Ut = new Set(bt("cluster")),
      Gt = new Set(bt("inventory")),
      et = tt => "inventory" === tt || Gt.has(tt),
      kt = tt => {
        const pt = At[tt];
        return void 0 === pt ? [] : [pt, ...kt(pt)]
      },
      mt = tt => [tt, ...kt(tt)],
      Tt = (tt, pt, ht) => "bag" === tt && pt ? ht("inventory") ? ["inventory"] : ht("shop") ? [tt, "shop"] : [tt] : [tt],
      Ot = (tt, pt, ht, Rt) => {
        const At = tt => {
          const At = pt[tt],
            {
              x: bt,
              y: Ut
            } = At && Rt(tt) ? (0, Lt.B)(At, ht) : {
              x: 0,
              y: 0
            };
          return At && {
            left: At.left + bt,
            top: At.top + Ut,
            right: At.right + bt,
            bottom: At.bottom + Ut
          }
        };
        return tt.flatMap((tt => {
          const bt = pt[tt];
          if ("inventory" !== tt || !bt || bt.right - bt.left <= ht.right - ht.left && bt.bottom - bt.top <= ht.bottom - ht.top) return [tt];
          const [Ut, Gt] = [At("shop"), At("bag")];
          return Ut && Gt && !(0, Lt.l)(Ut, Gt, 0) ? ["shop", "bag"].filter(Rt) : [tt]
        }))
      },
      rt = new Map([
        ["cluster", Ut],
        ["inventory", Gt]
      ]),
      ft = ["cluster"],
      Kt = [...ft, ...Rt.A.filter((tt => !ft.includes(tt) && !At[tt]))],
      it = tt => [tt, ...bt(tt).flatMap(it)],
      qt = Kt.flatMap(it).map((tt => ({
        id: tt,
        label: `hudLayout:${tt}`,
        ...Rt.x[tt],
        parent: At[tt]
      }))),
      ot = Object.fromEntries(qt.map((tt => [tt.id, tt]))),
      It = "data-hud-el";

    function Qt(tt, pt, ht, Lt) {
      const Rt = ht(function(tt, pt) {
          return "attack" !== tt || pt ? ot[tt].label : "hudLayout:attackContext"
        }(tt, pt)),
        At = Lt[tt];
      return At ? ht("hudLayout:slotWithKey", {
        slot: Rt,
        key: At
      }) : Rt
    }

    function Yt(tt, pt, ht, Lt) {
      return tt.map((tt => Qt(tt, pt, ht, Lt))).join(", ")
    }
  },
  11549: (tt, pt, ht) => {
    ht.d(pt, {
      B: () => Gt,
      e: () => Ut,
      h: () => At,
      i: () => Rt,
      m: () => bt,
      q: () => Tt,
      r: () => et,
      v: () => mt,
      x: () => kt
    });
    var Lt = ht(4e3);
    const Rt = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      At = {
        J: "jump",
        C: "crouch",
        A: "attack",
        P: "attack",
        U: "use",
        X: "extra",
        G: "game",
        Z: "zoom",
        D: "drop"
      };

    function bt(tt) {
      return tt ? ["X"] : ["P", "X"]
    }
    const Ut = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null,
      rowIcons: Lt.I,
      pinnedIcons: Object.freeze({
        rightOfCamera: null,
        leftEnd: null
      })
    });

    function Gt(tt, pt, ht) {
      const Lt = tt.querySelector(".InGameUi .TouchComponentsButtons");
      if (!Lt) return Ut;
      const At = {},
        bt = {};
      for (const Ut of Rt) {
        const tt = Lt.querySelector(`.TouchSlot${Ut} > .TouchKey`);
        if (tt) {
          var Gt, et;
          At[Ut] = tt.cloneNode(!0);
          const pt = (null !== (Gt = null === (et = tt.querySelector(".TouchKeyLabel")) || void 0 === et ? void 0 : et.textContent) && void 0 !== Gt ? Gt : "").split(/\s+/).filter((tt => !/[\d\xd7]/.test(tt))).join(" ");
          pt && (bt[Ut] = pt)
        }
      }
      const kt = pt => {
          const ht = tt.querySelector(`.InGameUi ${pt}`);
          return null !== ht && !ht.classList.contains("Hidden")
        },
        mt = [...tt.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((tt => tt.cloneNode(!0)));
      return {
        faces: Object.keys(At).length > 0 ? At : null,
        names: bt,
        shop: kt(".TouchInventoryKey.ShopKey"),
        bag: kt(".TouchInventoryKey.BagKey"),
        sprint: kt(".TouchSprintHit"),
        items: mt.length > 0 ? mt : null,
        rowIcons: pt,
        pinnedIcons: ht
      }
    }

    function et(tt, pt) {
      const {
        faces: ht
      } = tt;
      return null === ht || Rt.some((tt => At[tt] === pt && void 0 !== ht[tt]))
    }

    function kt(tt, pt) {
      const ht = {};
      for (const Lt of [...bt(pt), "G"]) {
        const pt = tt.names[Lt];
        pt && (ht[At[Lt]] = pt)
      }
      return ht
    }

    function mt(tt, pt) {
      const {
        faces: ht
      } = tt;
      if (null === ht) return [];
      const Lt = new Set(Object.keys(ht).map((tt => At[tt])));
      return bt(pt).filter((tt => !Lt.has(At[tt])))
    }

    function Tt(tt, pt) {
      tt.replaceChildren(...[...pt.childNodes].map((tt => tt.cloneNode(!0))))
    }
  },
  11544: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Ut,
      g: () => kt
    });
    var Lt = ht(11541),
      Rt = ht(11537),
      At = ht(4e3),
      bt = ht(4066);
    const Ut = 2,
      Gt = new Set(["effects"]),
      et = (tt, pt, ht) => {
        const Lt = (0, Rt.p)(pt).includes(tt) ? tt : (0, Rt.p)(tt).includes(pt) ? pt : null;
        if (null === Lt || "joystick" === Lt || "chat" === Lt) return !1;
        const Ut = Lt === tt ? pt : tt;
        if ("menu" === Lt) return (0, bt.w)(Ut, ht.hudElements[Ut]);
        if ("hotbar" !== Lt || !(0, Rt.v)(Ut)) return !0;
        if ((0, At.R)(ht.hudElements[Ut]) || (0, At.R)(ht.hudElements.inventory)) return !1;
        return !(ht.hudLocked.includes(Ut) || ht.hudLocked.includes("inventory")) || (0, At.P)(ht.hudElements.hotbar)
      };

    function kt(tt, pt, ht, kt) {
      const mt = tt => (0, Rt.B)(tt).some((tt => (0, At.w)(ht.hudElements, tt) || (0, bt.v)(tt, ht, kt)));
      if (mt(tt) || Gt.has(tt)) return [];
      const Tt = tt => {
          var pt, Lt;
          return "shop" === tt && 1 !== (null !== (pt = null === (Lt = ht.hudElements.bag) || void 0 === Lt ? void 0 : Lt[2]) && void 0 !== pt ? pt : 1) || (0, Rt.B)(tt).some((tt => void 0 !== ht.hudElements[tt]))
        },
        Ot = Rt.o.get(tt),
        rt = pt.filter((pt => {
          let {
            id: ht
          } = pt;
          return Ot ? Ot.has(ht) && !mt(ht) : ht === tt
        })),
        ft = new Set;
      for (const Rt of pt) Rt.id === tt || null !== Ot && void 0 !== Ot && Ot.has(Rt.id) || ft.has(Rt.id) || mt(Rt.id) || Gt.has(Rt.id) || rt.some((tt => {
        let {
          id: pt,
          box: At
        } = tt;
        return !et(pt, Rt.id, ht) && (Tt(pt) || Tt(Rt.id)) && (0, Lt.l)(At, Rt.box, Ut)
      })) && ft.add(Rt.id);
      return [...ft]
    }
  },
  11280: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt,
      f: () => Lt
    });
    const Lt = "controllerOpenKeyboard",
      Rt = "controllerKeyboardVisible"
  },
  11403: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => it,
      f: () => Qt,
      i: () => It,
      j: () => ot,
      l: () => Yt,
      p: () => Bt
    });
    var Lt = ht(432),
      Rt = ht(64),
      At = ht(1760),
      bt = ht(1418),
      Ut = ht(26),
      Gt = ht(39),
      et = ht(11397);
    const kt = "quickChatPhrases",
      mt = "quickChatCustomPhrasesChanged",
      Tt = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      Ot = tt => {
        if ("string" !== typeof tt) return null;
        const pt = tt.trim().slice(0, Lt.td).trim();
        return "" === pt || pt.startsWith("/") ? null : pt
      },
      rt = tt => {
        const pt = {};
        if (!Array.isArray(tt)) return pt;
        for (const ht of tt) {
          if (!Array.isArray(ht)) continue;
          const tt = et.f.find((tt => Tt[tt] === ht[0])),
            Lt = Ot(ht[1]);
          void 0 !== tt && null !== Lt && (pt[tt] = Lt)
        }
        return pt
      };
    let ft = rt(Gt.g.getItem(kt));
    const Kt = () => {
      ft = rt(Gt.g.getItem(kt))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (tt => {
      tt.key !== Gt.g.userKeyToStorageKey(kt) && null !== tt.key || (Kt(), Ut.m.bm(mt, ft))
    }));
    const it = () => ft,
      qt = tt => {
        ft = tt;
        const pt = (tt => et.f.flatMap((pt => {
          const ht = tt[pt];
          return void 0 === ht ? [] : [
            [Tt[pt], ht]
          ]
        })))(tt);
        0 === pt.length ? Gt.g.removeItem(kt) : Gt.g.setItem(kt, pt), Ut.m.bm(mt, tt)
      },
      ot = (tt, pt, ht) => {
        const Lt = Ot(pt),
          Rt = {
            ...ft
          };
        null === Lt || Lt === ht ? delete Rt[tt] : Rt[tt] = Lt, Rt[tt] !== ft[tt] && qt(Rt)
      },
      It = tt => {
        if (void 0 !== ft[tt]) {
          const pt = {
            ...ft
          };
          delete pt[tt], qt(pt)
        }
      },
      Qt = () => {
        Object.keys(ft).length > 0 && qt({})
      },
      Yt = () => (0, At.i)(mt, ft),
      Bt = () => {
        const {
          t: tt
        } = (0, bt.A)(), pt = Yt();
        return (0, Rt.useMemo)((() => et.f.map((ht => {
          var Lt;
          return null !== (Lt = pt[ht]) && void 0 !== Lt ? Lt : tt(ht)
        }))), [tt, pt])
      }
  },
  11397: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At,
      f: () => Lt,
      i: () => Rt
    });
    const Lt = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const Rt = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(tt) {
          return !(tt - this.lastSendMs < 2e3) && (this.lastSendMs = tt, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      At = (tt, pt, ht) => {
        if (!tt.startsWith("/")) return [];
        const Lt = [];
        for (let Rt = pt.length - 1; Rt >= 0 && Lt.length < ht; Rt--) {
          const ht = pt[Rt].trim();
          ht.startsWith(tt) && ht !== tt && !Lt.includes(ht) && Lt.push(ht)
        }
        return Lt
      }
  },
  11528: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Ut,
      g: () => Gt
    });
    var Lt = ht(22),
      Rt = ht(1613),
      At = ht(97);
    const bt = {
      blockMined: {
        pattern: [18],
        priority: 1,
        minGapMs: 120
      },
      hitLanded: {
        pattern: [20],
        priority: 2,
        minGapMs: 80
      },
      damageTaken: {
        pattern: [45],
        priority: 3,
        minGapMs: 250
      },
      fishBite: {
        pattern: null,
        priority: 3,
        minGapMs: 0
      },
      death: {
        pattern: [60, 70, 120],
        priority: 4,
        minGapMs: 0
      },
      lockReady: {
        pattern: [8],
        priority: 2,
        minGapMs: 0
      },
      lockLocked: {
        pattern: [15, 50, 15],
        priority: 2,
        minGapMs: 0
      },
      autorunLedgeStop: {
        pattern: [40],
        priority: 3,
        minGapMs: 0
      },
      badgePickedUp: {
        pattern: [10],
        priority: 1,
        minGapMs: 0
      }
    };

    function Ut() {
      return (0, At.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Gt = new class {
      constructor(tt) {
        this.deps = tt, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(tt, pt) {
        var ht;
        if (!this.deps.enabled()) return;
        const Lt = bt[tt],
          Rt = null !== pt && void 0 !== pt ? pt : Lt.pattern;
        if (null === Rt) return void console.warn("No vibration pattern for", tt);
        const At = this.deps.now();
        At - this.lastAnyAt < 40 && Lt.priority < this.playingPriority || At - (null !== (ht = this.lastAt.get(tt)) && void 0 !== ht ? ht : -1 / 0) < Lt.minGapMs || At < this.playingUntil && Lt.priority < this.playingPriority || (this.lastAt.set(tt, At), this.lastAnyAt = At, this.playingUntil = At + Rt.reduce(((tt, pt) => tt + pt), 0), this.playingPriority = Lt.priority, this.deps.vibrate(Rt))
      }
    }({
      vibrate: tt => {
        navigator.vibrate([...tt])
      },
      now: () => performance.now(),
      enabled: () => Ut() && Lt.b.get("isTouchScreen") && Lt.b.get("clientEscMenuOptions").vibration && !(0, Rt.e)()
    })
  },
  11523: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Rt,
      f: () => bt,
      g: () => Ut,
      i: () => Gt
    });
    var Lt = ht(26);
    const Rt = "touchSprintChanged";
    let At = !0;

    function bt() {
      return At
    }

    function Ut(tt) {
      tt !== At && (At = tt, Lt.m.bm(Rt, tt))
    }

    function Gt(tt, pt) {
      return null !== tt && null !== pt && tt > pt
    }
  },
  11389: (tt, pt, ht) => {
    function Lt(tt, pt) {
      return !tt.hidden && (pt || !tt.isRewardedAd)
    }

    function Rt(tt) {
      return "object" === typeof tt ? tt.option : tt
    }

    function At(tt, pt) {
      var ht;
      if ("dropdown" === (null === (ht = tt.userInput) || void 0 === ht ? void 0 : ht.type) && "object" === typeof tt.userInput.dropdownOptions[0]) {
        for (const ht of tt.userInput.dropdownOptions)
          if (Rt(ht) === pt) return "object" === typeof ht ? ht.cost : tt.cost;
        console.error("Didn't find matching option for dropdown item. Item:", tt, "input:", pt)
      }
      return tt.cost
    }

    function bt(tt, pt, ht) {
      var Lt;
      const Rt = null !== (Lt = ht.excludedPlayers) && void 0 !== Lt ? Lt : [pt];
      return tt.filter((tt => !Rt.includes(tt)))
    }
    ht.d(pt, {
      c: () => At,
      f: () => Rt,
      g: () => bt,
      k: () => Lt
    })
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);