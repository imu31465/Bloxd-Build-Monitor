export const id = 192;
export const ids = [192];
export const modules = {
  11483: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => gr,
      i: () => Rr,
      m: () => Er,
      n: () => Xr
    });
    var mr = or(11442),
      xr = or(4074);
    const Vr = [{
        id: "shop",
        key: ".TouchInventoryKey.ShopKey",
        x: "--touch-shop-onscreen-x",
        y: "--touch-shop-onscreen-y",
        on: "--touch-shop-onscreen-on"
      }, {
        id: "bag",
        key: ".TouchInventoryKey.BagKey",
        x: "--touch-bag-onscreen-x",
        y: "--touch-bag-onscreen-y",
        on: null
      }],
      Zr = ".HotBarContainer.Touch .TouchInventoryKeys";

    function dr(rr) {
      return Vr.find((Wr => rr.matches(Wr.key)))
    }

    function Rr(rr) {
      var Wr, or;
      return null !== (Wr = null === (or = dr(rr)) || void 0 === or ? void 0 : or.id) && void 0 !== Wr ? Wr : null
    }

    function gr(rr) {
      const Wr = rr.getBoundingClientRect(),
        or = function(rr) {
          var Wr;
          const or = dr(rr),
            mr = null === (Wr = rr.parentElement) || void 0 === Wr ? void 0 : Wr.style;
          return or && mr ? {
            x: parseFloat(mr.getPropertyValue(or.x)) || 0,
            y: parseFloat(mr.getPropertyValue(or.y)) || 0
          } : {
            x: 0,
            y: 0
          }
        }(rr);
      return {
        left: Wr.left - or.x,
        top: Wr.top - or.y,
        right: Wr.right - or.x,
        bottom: Wr.bottom - or.y,
        width: Wr.width,
        height: Wr.height,
        move: or
      }
    }

    function Xr(rr, Wr) {
      return rr.classList.contains((0, xr.H)(Wr))
    }

    function nr(rr, Wr) {
      return ["hotbar", "inventory", Wr].some((Wr => rr.classList.contains((0, xr.H)(Wr)) || "" !== rr.style.getPropertyValue((0, xr.K)(Wr))))
    }

    function Sr(rr) {
      return Math.abs(rr) < 1 ? 0 : Math.round(rr)
    }

    function Er(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(rr) {
        var Wr;
        const or = rr.defaultView;
        if (!or || !rr.body) return null;
        let mr = Br.get(rr);
        null !== (Wr = mr) && void 0 !== Wr && Wr.isConnected || (mr = rr.createElement("div"), mr.setAttribute("aria-hidden", "true"), mr.style.cssText = "position: fixed; inset: var(--hud-inset-top) var(--hud-inset-right) var(--hud-inset-bottom) var(--hud-inset-left); visibility: hidden; pointer-events: none", rr.body.appendChild(mr), Br.set(rr, mr));
        const xr = mr.getBoundingClientRect();
        if (xr.width <= 0 || xr.height <= 0) return null;
        return {
          top: xr.top,
          right: or.innerWidth - xr.right,
          bottom: or.innerHeight - xr.bottom,
          left: xr.left
        }
      }(rr);
      const or = rr.querySelector(Zr),
        xr = rr.defaultView;
      if (!or || !xr || null === Wr || or.classList.contains("InventoryOpen") || or.closest(".TouchInventoryOpen") || or.querySelector("[data-pressing]")) return;
      const dr = (0, mr.E)(xr.innerWidth, xr.innerHeight, Wr),
        Rr = Vr.map((Wr => {
          var mr;
          const xr = or.querySelector(Wr.key),
            Vr = xr ? gr(xr) : null;
          return {
            vars: Wr,
            was: null !== (mr = null === Vr || void 0 === Vr ? void 0 : Vr.move) && void 0 !== mr ? mr : {
              x: 0,
              y: 0
            },
            box: Vr && Vr.width > 0 && Vr.height > 0 ? Vr : null,
            placed: nr(rr.documentElement, Wr.id),
            ownMove: Xr(rr.documentElement, Wr.id)
          }
        })),
        [Er, Nr] = Rr,
        Ur = Er.box && Nr.box && !Er.ownMove && !Nr.ownMove && (Er.placed || Nr.placed) && Er.box.left < Nr.box.right && Nr.box.left < Er.box.right ? (0, mr.I)([Er.box, Nr.box]) : null;
      for (const {
          vars: Vr,
          was: Zr,
          box: gr,
          placed: Xr
        }
        of Rr) {
        let rr = {
          x: 0,
          y: 0
        };
        if (Xr && !gr) continue;
        const Wr = null !== Ur && void 0 !== Ur ? Ur : Xr ? gr : null;
        if (Wr) {
          const or = (0, mr.F)(Wr, dr);
          rr = {
            x: Sr(or.x),
            y: Sr(or.y)
          }
        }
        rr.x === Zr.x && rr.y === Zr.y || (0 === rr.x && 0 === rr.y ? (or.style.removeProperty(Vr.x), or.style.removeProperty(Vr.y), Vr.on && or.style.removeProperty(Vr.on)) : (or.style.setProperty(Vr.x, `${rr.x}px`), or.style.setProperty(Vr.y, `${rr.y}px`), Vr.on && or.style.setProperty(Vr.on, "1")))
      }
    }
    const Br = new WeakMap
  },
  11469: (rr, Wr, or) => {
    or.d(Wr, {
      B: () => Sr,
      C: () => Rr,
      G: () => Er,
      H: () => lr,
      L: () => Qr,
      M: () => gr,
      c: () => xr,
      g: () => Vr,
      j: () => Nr,
      m: () => Zr,
      p: () => pr,
      t: () => Xr,
      u: () => Lr,
      w: () => dr,
      x: () => Dr,
      z: () => Br
    });
    var mr = or(11474);
    const xr = 6,
      Vr = 4,
      Zr = ["HudMove-inventory", "HudLocked-inventory"];

    function dr(rr) {
      return rr.contains("TouchHotbar") && !rr.contains("TouchHotbarKeysAbove") && !Zr.some((Wr => rr.contains(Wr)))
    }

    function Rr(rr) {
      let {
        left: Wr,
        right: or,
        height: mr,
        rowTop: Zr,
        besideBottom: dr,
        obstacles: Rr
      } = rr;
      const gr = Rr.filter((rr => rr.left < or + xr && rr.right > Wr - xr));
      let Xr = dr;
      for (let xr = 0; xr <= gr.length; xr++) {
        const rr = gr.filter((rr => rr.top < Xr + Vr && rr.bottom > Xr - mr - Vr));
        if (0 === rr.length) break;
        Xr = Math.min(...rr.map((rr => rr.top))) - Vr
      }
      return Xr === dr ? null : Math.ceil(Zr - Xr)
    }

    function gr(rr) {
      let {
        start: Wr,
        end: or,
        width: mr,
        zoneRight: Vr
      } = rr;
      const Zr = Math.max(0, Math.floor(or - Wr - mr));
      return null === Vr ? 0 : Math.min(Zr, Math.max(0, Math.ceil(Vr + xr - Wr)))
    }

    function Xr(rr) {
      var Wr;
      const or = rr.querySelector(".JoystickZone"),
        mr = null === or || void 0 === or ? void 0 : or.getBoundingClientRect();
      if (!or || !mr || 0 === mr.width) return null;
      const xr = null === (Wr = or.parentElement) || void 0 === Wr ? void 0 : Wr.getBoundingClientRect();
      return xr && xr.width > 0 ? Math.min(mr.right, xr.left + xr.width * nr) : mr.right
    }
    const nr = .35;

    function Sr(rr) {
      return Array.from(rr.children).filter((rr => !rr.classList.contains("HotBarRow")))
    }

    function Er(rr, Wr, or, mr) {
      let xr = rr;
      for (let Vr = 0; Vr < Wr.length; Vr++) {
        const rr = or(xr),
          Vr = Wr.filter((Wr => Wr.left < rr.right && Wr.right > rr.left && Wr.top < rr.bottom && Wr.bottom > rr.top));
        if (0 === Vr.length) break;
        xr = mr(Math.min(...Vr.map((rr => rr.top))))
      }
      return xr
    }

    function Br(rr) {
      return function(rr) {
        const Wr = [],
          or = (rr, mr) => {
            const xr = rr.getBoundingClientRect();
            if (xr.width > 0 && xr.height > 0) Wr.push(rr);
            else if (mr < 2)
              for (const Wr of Array.from(rr.children)) or(Wr, mr + 1)
          };
        for (const mr of rr) or(mr, 0);
        return Wr
      }(Sr(rr).flatMap((rr => rr.classList.contains("AuraBarWrapper") ? [] : rr.classList.contains("BottomScreenStatBarList") ? Array.from(rr.children) : [rr]))).filter((rr => !rr.matches(Nr)))
    }
    const Nr = "[data-over-keys]",
      Ur = 8;

    function zr(rr, Wr, or) {
      const mr = (rr.top + rr.bottom) / 2;
      let xr = rr.bottom;
      for (let Zr = 0; Zr <= Wr.length; Zr++) {
        const or = xr - (rr.bottom - rr.top),
          Vr = Wr.filter((Wr => Wr.left < rr.right && Wr.right > rr.left && Wr.top < xr + Ur && Wr.bottom > or));
        if (0 === Vr.length) break;
        const Zr = Vr.reduce(((rr, Wr) => Wr.top < rr.top ? Wr : rr));
        if (Zr.top < mr && Zr.bottom < rr.bottom) return 0;
        xr = Zr.top - Ur
      }
      const Vr = Math.ceil(rr.bottom - xr);
      return rr.top - Vr < or ? 0 : Vr
    }

    function Dr(rr) {
      const Wr = rr.querySelector(".BottomMiddleElements"),
        or = Wr ? Array.from(Wr.querySelectorAll(Nr)) : [];
      if (0 === or.length || rr.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const xr = Array.from(rr.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(mr.g).filter((rr => null !== rr));
      for (const mr of or) {
        const rr = mr.getBoundingClientRect(),
          Wr = parseFloat(mr.style.getPropertyValue("--over-keys-lift")) || 0,
          or = rr.width > 0 ? zr({
            left: rr.left,
            top: rr.top + Wr,
            right: rr.right,
            bottom: rr.bottom + Wr
          }, xr, 0) : 0;
        or !== Wr && (0 === or ? mr.style.removeProperty("--over-keys-lift") : mr.style.setProperty("--over-keys-lift", `${or}px`))
      }
    }

    function pr(rr, Wr) {
      var or;
      const mr = null === (or = rr.querySelector(":scope > .AuraBarWrapper")) || void 0 === or ? void 0 : or.getBoundingClientRect();
      return (mr && mr.height > 0 ? mr.top : Wr) - Vr
    }
    const Kr = ".BottomScreenMessage, [data-passing-over-row]";

    function Lr(rr, Wr, or, mr, xr) {
      const Vr = rr => rr.map((rr => rr.getBoundingClientRect())),
        Zr = Rr({
          ...or,
          obstacles: Vr(or.obstacles.filter((rr => !rr.matches(Kr))))
        }),
        dr = Wr.ownerDocument.defaultView,
        gr = `${null===dr||void 0===dr?void 0:dr.innerWidth}x${null===dr||void 0===dr?void 0:dr.innerHeight}:${mr}:${Math.round(or.rowTop)}`,
        Xr = rr.get(Wr),
        nr = (null === Xr || void 0 === Xr ? void 0 : Xr.at) === gr ? (Sr = Xr.rise, Er = Zr, null === Sr ? Er : null === Er ? Sr : Math.max(Sr, Er)) : Zr;
      var Sr, Er;
      const Br = Rr({
        ...or,
        besideBottom: null === nr ? or.besideBottom : or.rowTop - nr,
        obstacles: Vr(or.obstacles)
      });
      return xr && rr.set(Wr, {
        at: gr,
        rise: nr
      }), null !== Br && void 0 !== Br ? Br : nr
    }

    function lr(rr, Wr, or, mr) {
      var xr;
      return (null === Wr || void 0 === Wr ? void 0 : Wr.shift) !== or.shift && rr.style.setProperty(mr.shift, `${or.shift}px`), (null === Wr || void 0 === Wr ? void 0 : Wr.rise) !== or.rise && Qr(rr, mr.riseClass, mr.rise, or.rise), (null !== (xr = null === Wr || void 0 === Wr ? void 0 : Wr.shift) && void 0 !== xr ? xr : 0) !== or.shift
    }

    function Qr(rr, Wr, or, mr) {
      rr.classList.toggle(Wr, null !== mr), null === mr ? rr.style.removeProperty(or) : rr.style.setProperty(or, `${mr}px`)
    }
  },
  11460: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Xr,
      i: () => nr
    });
    var mr = or(11469),
      xr = or(4074),
      Vr = or(11483);
    const Zr = new WeakMap,
      dr = new WeakMap,
      Rr = new WeakMap,
      gr = 1.9,
      Xr = "(orientation: portrait) and (max-width: 600px)";

    function nr(rr) {
      Sr(rr) && Sr(rr)
    }

    function Sr(rr) {
      var Wr, or, nr;
      const Sr = rr.documentElement,
        Er = Sr.classList;
      if (!Er.contains("TouchHotbar") || !Er.contains("TouchHotbarKeysAbove") || mr.m.some((rr => Er.contains(rr))) || !1 !== (null === (Wr = rr.defaultView) || void 0 === Wr || null === (or = Wr.matchMedia) || void 0 === or ? void 0 : or.call(Wr, Xr).matches)) return !1;
      const Br = rr.querySelector(".HotBarContainer.Touch.KeysAbove .TouchInventoryKeys"),
        Nr = null === Br || void 0 === Br ? void 0 : Br.closest(".BottomMiddleElements"),
        Ur = null === Br || void 0 === Br ? void 0 : Br.parentElement,
        zr = null === Ur || void 0 === Ur ? void 0 : Ur.querySelector(".HotBarGameItemsContainer");
      if (!Br || !Nr || !Ur || !zr || Nr.classList.contains("TouchInventoryOpen") || Br.querySelector("[data-pressing]")) return !1;
      const Dr = function(rr, Wr) {
          const or = rr.getBoundingClientRect();
          if (0 === or.width) return null;
          const mr = [or, ...Array.from(rr.children).filter((rr => {
            const or = (0, Vr.i)(rr);
            return null !== or && !(0, Vr.n)(Wr, or)
          })).map((rr => (0, Vr.e)(rr))).filter((rr => rr.width > 0))];
          return {
            left: Math.min(...mr.map((rr => rr.left))),
            top: Math.min(...mr.map((rr => rr.top))),
            right: Math.max(...mr.map((rr => rr.right))),
            bottom: Math.max(...mr.map((rr => rr.bottom)))
          }
        }(Br, Sr),
        pr = dr.get(Nr),
        Kr = {
          shift: 0,
          rise: null
        };
      let Lr = 0;
      if (Dr) {
        var lr;
        const Wr = zr.getBoundingClientRect(),
          or = Dr.right - Dr.left,
          dr = Dr.bottom - Dr.top;
        Kr.shift = (0, mr.M)({
          start: Wr.left,
          end: Wr.right,
          width: or,
          zoneRight: (0, mr.t)(rr)
        });
        const Rr = Ur.getBoundingClientRect().top,
          Xr = (0, mr.p)(Nr, Rr),
          nr = (0, mr.z)(Nr).filter((rr => !rr.classList.contains("BottomScreenMessage"))),
          Er = Wr.left + Kr.shift;
        if (Kr.rise = (0, mr.u)(Zr, Nr, {
            left: Er,
            right: Er + or,
            height: dr,
            rowTop: Rr,
            besideBottom: Xr,
            obstacles: nr
          }, `${Math.round(Wr.left)}+${Kr.shift}:${Math.round(or)}x${Math.round(dr)}`, (null !== (lr = null === pr || void 0 === pr ? void 0 : pr.shift) && void 0 !== lr ? lr : 0) === Kr.shift), (0, Vr.n)(Sr, "shop") || (0, Vr.n)(Sr, "bag")) {
          const Wr = gr * (0, xr.S)(rr),
            or = null !== Kr.rise ? Rr - Kr.rise : Rr - mr.g - (Br.classList.contains("NoAuraBar") ? 0 : Wr);
          Lr = Math.round(Rr - mr.g - Wr - or)
        }
      }
      return dr.set(Nr, Kr), (null !== (nr = Rr.get(Nr)) && void 0 !== nr ? nr : 0) !== Lr && (0 === Lr ? Nr.style.removeProperty("--touch-keys-above-moved-drop") : Nr.style.setProperty("--touch-keys-above-moved-drop", `${Lr}px`), Rr.set(Nr, Lr)), (0, mr.H)(Nr, pr, Kr, {
        shift: "--touch-keys-above-shift",
        riseClass: "KeysAboveUp",
        rise: "--touch-keys-above-rise"
      })
    }
  },
  11491: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Cr,
      f: () => kr
    });
    var mr = or(68),
      xr = or(25),
      Vr = or(11442),
      Zr = or(4074),
      dr = or(11474),
      Rr = or(5728),
      gr = or(1259),
      Xr = or(11469),
      nr = or(11483),
      Sr = or(11460);
    const Er = 8,
      Br = 10,
      Nr = 6.5;

    function Ur(rr) {
      var Wr, or, mr, xr;
      const Vr = rr.querySelector(".BottomMiddleElements"),
        Zr = null === Vr || void 0 === Vr || null === (Wr = Vr.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer")) || void 0 === Wr ? void 0 : Wr.getBoundingClientRect();
      if (!Vr || !Zr || 0 === Zr.width || Vr.classList.contains("TouchInventoryOpen")) return;
      const Rr = null === (or = Vr.querySelector(":scope > .AuraBarWrapper")) || void 0 === or ? void 0 : or.getBoundingClientRect(),
        gr = parseFloat(null !== (mr = null === (xr = rr.defaultView) || void 0 === xr ? void 0 : xr.getComputedStyle(rr.documentElement).fontSize) && void 0 !== mr ? mr : "") || 16,
        nr = [...(0, Xr.z)(Vr), ...Array.from(Vr.querySelectorAll(Xr.j)), ...Array.from(Vr.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey"))].map((rr => rr.classList.contains("TouchInventoryKey") ? (0, dr.g)(rr) : rr.getBoundingClientRect())).filter((rr => null !== rr && rr.right > rr.left && rr.bottom > rr.top)),
        Sr = Rr && Rr.height > 0 ? null : function(rr) {
          let {
            slotsLeft: Wr,
            slotsRight: or,
            slotsTop: mr,
            reach: xr,
            minRoom: Vr,
            boxes: Zr
          } = rr, dr = or + Er;
          for (const gr of Zr) gr.left < or && gr.right > Wr && gr.top < mr && gr.bottom > mr - xr && (dr = Math.min(dr, gr.left));
          const Rr = Math.floor(dr - Er - Wr);
          return Rr >= Vr ? Rr : null
        }({
          slotsLeft: Zr.left,
          slotsRight: Zr.right,
          slotsTop: Zr.top,
          reach: Nr * gr,
          minRoom: Br * gr,
          boxes: nr
        }),
        Ur = null === Sr ? "" : `${Sr}px`;
      Vr.style.getPropertyValue("--selected-name-room") !== Ur && (0, Xr.L)(Vr, "NameOverSlots", "--selected-name-room", Sr)
    }
    var zr = or(11493);

    function Dr(rr) {
      var Wr, or, mr, xr;
      let Vr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wr => (0, Xr.C)({
        ...rr,
        ...Wr
      });
      if (rr.shopMoved) return {
        overSlots: !0,
        shift: (0, Xr.M)({
          start: rr.slotsLeft,
          end: rr.slotsRight,
          width: rr.width,
          zoneRight: rr.zoneRight
        }),
        rise: null
      };
      const Zr = null !== (Wr = rr.endLift) && void 0 !== Wr ? Wr : 0,
        dr = Math.min(null !== (or = rr.roomWidth) && void 0 !== or ? or : rr.width, rr.width),
        Rr = Math.min(null !== (mr = rr.roomHeight) && void 0 !== mr ? mr : rr.height, rr.height),
        gr = Zr > 0 || dr !== rr.width || Rr !== rr.height,
        nr = {
          left: rr.endRight - dr,
          right: rr.endRight,
          height: Rr,
          besideBottom: rr.endBottom,
          judge: gr
        },
        Sr = function(rr, Wr, or, mr) {
          const xr = Xr.c;
          return Lr(rr, Wr, or, mr, rr.touchKeys, xr, (rr => ({
            left: Wr.left - xr,
            top: rr - Wr.height - xr,
            right: Wr.right + xr,
            bottom: rr + xr
          })))
        }(rr, nr, Vr(nr), Vr);
      if (!gr) return {
        overSlots: !1,
        shift: 0,
        rise: pr(rr, Kr(rr, nr, Sr, Vr))
      };
      const Er = rr.endBottom - Zr,
        Br = null === Sr ? Er : Math.min(Er, rr.rowTop - Sr),
        Nr = {
          left: rr.endRight - rr.width,
          right: rr.endRight,
          height: rr.height,
          besideBottom: Br
        },
        Ur = Br === Er ? Vr(Nr) : null !== (xr = Vr(Nr)) && void 0 !== xr ? xr : Math.ceil(rr.rowTop - Br);
      return {
        overSlots: !1,
        shift: 0,
        rise: pr(rr, Kr(rr, Nr, Ur, Vr))
      }
    }

    function pr(rr, Wr) {
      return null === Wr ? null : Math.min(Wr, Math.max(0, Math.floor(rr.rowTop - rr.height)))
    }

    function Kr(rr, Wr, or, mr) {
      var xr;
      const Vr = Wr.right - Math.max(rr.width, lr);
      return Lr(rr, Wr, or, mr, null !== (xr = rr.keyFaces) && void 0 !== xr ? xr : [], Xr.g, (or => ({
        left: Vr,
        top: or - Math.max(rr.height, lr),
        right: Wr.right,
        bottom: or
      })))
    }

    function Lr(rr, Wr, or, mr, xr, Vr, Zr) {
      return (0, Xr.G)(or, xr, (or => Zr(null === or ? Wr.besideBottom : rr.rowTop - or)), (or => {
        var xr;
        const Zr = or - Vr;
        return null !== (xr = mr({
          ...Wr,
          besideBottom: Zr,
          judge: !0
        })) && void 0 !== xr ? xr : Math.ceil(rr.rowTop - Zr)
      }))
    }
    const lr = 36,
      Qr = 6,
      Fr = new WeakMap,
      ar = new WeakMap;

    function Cr(rr) {
      let {
        inGame: Wr = !0
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      Ar(rr) && Ar(rr), (0, Sr.i)(rr), (0, zr.e)(rr), Wr && (0, nr.m)(rr), (0, Xr.x)(rr), Ur(rr)
    }

    function Ar(rr) {
      var Wr, or, mr;
      const xr = rr.documentElement.classList,
        Vr = (0, nr.n)(rr.documentElement, "shop");
      if (!(0, Xr.w)(xr) || Vr && (null === (Wr = rr.defaultView) || void 0 === Wr || null === (or = Wr.matchMedia) || void 0 === or || !or.call(Wr, gr.d).matches)) return !1;
      const Zr = rr.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        dr = null === Zr || void 0 === Zr ? void 0 : Zr.parentElement,
        Rr = null === Zr || void 0 === Zr ? void 0 : Zr.closest(".BottomMiddleElements"),
        Sr = null === Rr || void 0 === Rr ? void 0 : Rr.querySelector(".HotBarContainer.Touch .HotBarGameItemsContainer");
      if (!Zr || !dr || !Rr || !Sr || Rr.classList.contains("TouchInventoryOpen")) return !1;
      const Er = Zr.getBoundingClientRect(),
        Br = function(rr) {
          const Wr = rr.querySelector(".BagKey"),
            or = Wr.offsetHeight;
          if (0 === or) return null;
          const mr = rr.getBoundingClientRect(),
            xr = Math.max(0, Wr.getBoundingClientRect().height - or);
          return {
            right: mr.right,
            bottom: mr.bottom - or - Qr,
            lift: xr
          }
        }(dr);
      if (0 === Er.width || null === Br) return !1;
      const Nr = Sr.getBoundingClientRect(),
        Ur = dr.getBoundingClientRect().top,
        zr = Fr.get(Rr),
        pr = (0, Xr.z)(Rr),
        Kr = Dr({
          slotsLeft: Nr.left,
          slotsRight: Nr.right,
          width: Er.width,
          height: Er.height,
          roomWidth: Zr.offsetWidth || Er.width,
          roomHeight: Zr.offsetHeight || Er.height,
          zoneRight: (0, Xr.t)(rr),
          rowTop: Ur,
          obstacles: [],
          endRight: Br.right,
          endBottom: Br.bottom,
          endLift: Br.lift,
          touchKeys: Or(rr),
          keyFaces: fr(rr),
          shopMoved: Vr
        }, (rr => {
          var Wr, or;
          return (0, Xr.u)(ar, Rr, {
            ...rr,
            rowTop: Ur,
            obstacles: pr
          }, `end ${Math.round(Br.bottom-rr.besideBottom)}:${Math.round(rr.right-rr.left)}x${Math.round(rr.height)}`, !(null !== (Wr = rr.judge) && void 0 !== Wr && Wr) && !(null !== (or = null === zr || void 0 === zr ? void 0 : zr.overSlots) && void 0 !== or && or))
        }));
      Fr.set(Rr, Kr), (null === zr || void 0 === zr ? void 0 : zr.overSlots) !== Kr.overSlots && Rr.classList.toggle("ShopOverSlots", Kr.overSlots);
      return (0, Xr.H)(Rr, zr, Kr, {
        shift: "--touch-shop-above-shift",
        riseClass: "ShopAboveUp",
        rise: "--touch-shop-above-rise"
      }) || (null !== (mr = null === zr || void 0 === zr ? void 0 : zr.overSlots) && void 0 !== mr && mr) !== Kr.overSlots
    }

    function fr(rr) {
      return Array.from(rr.querySelectorAll(wr)).flatMap((rr => {
        const Wr = rr.firstElementChild ? (0, dr.d)(rr) : null;
        return Wr && Wr.right > Wr.left && Wr.bottom > Wr.top ? [Wr] : []
      }))
    }
    const wr = ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)";

    function Or(rr) {
      return Array.from(rr.querySelectorAll(wr)).flatMap((rr => {
        const Wr = rr.getBoundingClientRect();
        return Wr.width > 0 && Wr.height > 0 ? [(0, Vr.g)(Wr)] : []
      }))
    }

    function kr(rr, Wr, or) {
      (0, mr.useLayoutEffect)((() => {
        var Wr;
        const mr = null === (Wr = rr.current) || void 0 === Wr ? void 0 : Wr.closest(".BottomMiddleElements");
        if (!mr || or) return;
        const Vr = new ResizeObserver((() => {
          Br(!1)
        }));
        let dr = "";
        const gr = new MutationObserver((rr => {
            const Wr = (0, zr.h)(rr[0].target);
            Wr !== dr && (dr = Wr, Br(!1))
          })),
          nr = () => {
            Vr.disconnect(), gr.disconnect();
            const rr = document.querySelector(".JoystickZone"),
              Wr = null === rr || void 0 === rr ? void 0 : rr.querySelector(".Joystick");
            Wr && (dr = (0, zr.h)(Wr), gr.observe(Wr, {
              attributes: !0,
              attributeFilter: ["class", "style"]
            }));
            for (const or of [rr, document.querySelector(".BottomRightElements"), mr, mr.querySelector(".HotBarGameItemsContainer"), ...(0, Xr.z)(mr), ...mr.querySelectorAll(Xr.j)]) or && Vr.observe(or)
          };
        let Sr = null,
          Er = !1;
        const Br = rr => {
            Er ||= rr, Sr ??= requestAnimationFrame((() => {
              Sr = null, Er && (Er = !1, nr()), Cr(document)
            }))
          },
          Nr = new MutationObserver((() => {
            Br(!0)
          }));
        Nr.observe(mr, {
          childList: !0
        });
        for (const rr of (0, Xr.B)(mr)) Nr.observe(rr, {
          childList: !0,
          subtree: !0
        });
        Cr(document), nr();
        const Ur = () => {
            Br(!0)
          },
          Dr = [(0, xr.m)(Zr.c, Ur), (0, xr.m)(Rr.d, Ur)],
          pr = new MutationObserver((() => {
            Br(!1)
          }));
        return rr.current && pr.observe(rr.current, {
          attributes: !0,
          attributeFilter: ["data-pressing"],
          subtree: !0
        }), () => {
          pr.disconnect(), null !== Sr && cancelAnimationFrame(Sr), Vr.disconnect(), gr.disconnect(), Nr.disconnect();
          for (const rr of Dr) rr()
        }
      }), [rr, Wr, or])
    }
  },
  11493: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Ur,
      h: () => Nr
    });
    var mr = or(11442),
      xr = or(11469),
      Vr = or(11483),
      Zr = or(11460),
      dr = or(6205);
    const Rr = 36;

    function gr(rr, Wr, or, Vr) {
      var Zr, dr;
      let Rr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xr.c;
      if (!Wr) return {
        x: 0,
        y: 0
      };
      const gr = {
        left: Wr.left - Rr,
        top: Wr.top - Rr,
        right: Wr.right + Rr,
        bottom: Wr.bottom + Rr
      };
      if (!(0, mr.l)(rr, gr, 0)) return {
        x: 0,
        y: 0
      };
      const Xr = [{
          x: 0,
          y: gr.top - rr.bottom
        }, {
          x: 0,
          y: gr.bottom - rr.top
        }, {
          x: gr.left - rr.right,
          y: 0
        }, {
          x: gr.right - rr.left,
          y: 0
        }].sort(((rr, Wr) => Math.abs(rr.x) + Math.abs(rr.y) - (Math.abs(Wr.x) + Math.abs(Wr.y)))),
        nr = Wr => ({
          left: rr.left + Wr.x,
          top: rr.top + Wr.y,
          right: rr.right + Wr.x,
          bottom: rr.bottom + Wr.y
        }),
        Sr = rr => {
          const Wr = nr(rr);
          return Wr.left >= or.left && Wr.top >= or.top && Wr.right <= or.right && Wr.bottom <= or.bottom
        },
        Er = null !== (Zr = null !== (dr = Xr.find((rr => Sr(rr) && (rr => !Vr.some((Wr => (0, mr.l)(nr(rr), Wr, 0))))(rr)))) && void 0 !== dr ? dr : Xr.find(Sr)) && void 0 !== Zr ? Zr : Xr[0];
      return {
        x: Math.round(Er.x),
        y: Math.round(Er.y)
      }
    }

    function Xr(rr, Wr, or, Vr) {
      let Zr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xr.c;
      if (!Wr || !(0, mr.l)(rr, {
          left: Wr.left - Zr,
          top: Wr.top - Zr,
          right: Wr.right + Zr,
          bottom: Wr.bottom + Zr
        }, 0)) return {
        x: 0,
        y: 0
      };
      const dr = (0, xr.G)(Math.floor(Wr.top - Zr - rr.bottom), Vr, (Wr => ({
        left: rr.left,
        top: rr.top + Wr,
        right: rr.right,
        bottom: rr.bottom + Wr
      })), (Wr => Math.floor(Wr - Zr - rr.bottom)));
      return rr.top + dr >= or.top ? {
        x: 0,
        y: dr
      } : {
        x: 0,
        y: 0
      }
    }
    const nr = new WeakMap,
      Sr = ["--shop-ring-clear-x", "--shop-ring-clear-y", "--shop-ring-clear-on"];

    function Er(rr, Wr) {
      var or;
      const mr = `${Wr.x},${Wr.y}`;
      if ((null !== (or = nr.get(rr)) && void 0 !== or ? or : "0,0") !== mr) {
        nr.set(rr, mr);
        for (const [or, xr] of [
            [Sr[0], 0 === Wr.x ? "" : `${Wr.x}px`],
            [Sr[1], 0 === Wr.y ? "" : `${Wr.y}px`],
            [Sr[2], "0,0" === mr ? "" : "1"]
          ]) "" === xr ? rr.style.removeProperty(or) : rr.style.setProperty(or, xr)
      }
    }
    const Br = [".HotBarContainer.Touch .HotBarGameItemsContainer", ".TouchComponentsButtons .TouchKeyHit:not(.HudPreviewGhost):not(.HudPreviewContextSlot)", ".TouchSprintHit:not(.HudPreviewGhost)"].join(", ");

    function Nr(rr) {
      const {
        classList: Wr,
        style: or
      } = rr, mr = Wr.contains("Resting") || Wr.contains("AutorunHome");
      return [Wr.contains("Resting"), mr, or.display, or.width, mr ? or.transform : "" !== or.transform].join("|")
    }

    function Ur(rr) {
      var Wr;
      const or = rr.documentElement.classList,
        mr = rr.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
        nr = null === mr || void 0 === mr ? void 0 : mr.closest(".BottomMiddleElements"),
        Sr = null !== nr && void 0 !== nr ? nr : rr.querySelector(".BottomMiddleElements"),
        Nr = rr.defaultView,
        Ur = (0, Vr.n)(rr.documentElement, "shop"),
        zr = (0, xr.w)(or) && !Ur;
      if (!mr || !nr || !Nr || !or.contains("TouchHotbar") || Ur || !zr && (!or.contains("TouchHotbarKeysAbove") || !0 !== (null === (Wr = Nr.matchMedia) || void 0 === Wr ? void 0 : Wr.call(Nr, Zr.e).matches)) || "hidden" === getComputedStyle(mr).visibility) return void(Sr && Er(Sr, {
        x: 0,
        y: 0
      }));
      if (mr.closest(".InventoryOpen") || rr.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
      const Dr = function(rr, Wr) {
        const or = rr.querySelector(".JoystickZone .Joystick"),
          mr = null === or || void 0 === or ? void 0 : or.closest(".JoystickZone");
        if (!or || !mr) return null;
        const xr = or.classList.contains("Resting"),
          Vr = xr && rr.documentElement.classList.contains(dr.d),
          Zr = function(rr) {
            let {
              resting: Wr,
              shown: or,
              placed: mr
            } = rr;
            return Wr ? or ? "drawn" : "none" : or ? mr ? "hold" : "drawn" : "placeholder"
          }({
            resting: xr || or.classList.contains("AutorunHome"),
            shown: !Vr && "none" !== Wr.getComputedStyle(or).display,
            placed: "" !== or.style.transform
          });
        if ("hold" === Zr || "none" === Zr) return "hold" === Zr ? "hold" : null;
        const Rr = mr.getBoundingClientRect();
        if (0 === Rr.width || 0 === Rr.height) return null;
        const gr = "drawn" === Zr && (xr || or.classList.contains("AutorunHome")) ? function(rr, Wr) {
          const or = /^translate\((-?[\d.]+)px, (-?[\d.]+)px\)$/.exec(rr.style.transform),
            mr = parseFloat(rr.style.width);
          if (!or || !(mr > 0)) return null;
          const xr = Wr.left + Number(or[1]),
            Vr = Wr.top + Number(or[2]);
          return {
            left: xr,
            top: Vr,
            right: xr + mr,
            bottom: Vr + mr
          }
        }(or, Rr) : null;
        if (gr) return gr;
        if ("drawn" === Zr) {
          var Xr;
          const rr = (null !== (Xr = or.querySelector(".JoystickBase")) && void 0 !== Xr ? Xr : or).getBoundingClientRect();
          return rr.width > 0 ? {
            left: rr.left,
            top: rr.top,
            right: rr.right,
            bottom: rr.bottom
          } : null
        }
        const nr = parseFloat(or.style.width);
        if (!(nr > 0)) return null;
        const Sr = Rr.left + .15 * Wr.innerWidth,
          Er = Rr.top + .5 * Wr.innerHeight;
        return {
          left: Sr,
          top: Er,
          right: Sr + nr,
          bottom: Er + nr
        }
      }(rr, Nr);
      if ("hold" === Dr) return;
      Er(nr, {
        x: 0,
        y: 0
      });
      const pr = (0, Vr.e)(mr);
      if (0 === pr.width) return;
      const Kr = {
          left: Math.min(pr.left, pr.right - Rr),
          top: Math.min(pr.top, pr.bottom - Rr),
          right: pr.right,
          bottom: pr.bottom
        },
        Lr = rr.querySelector(".HotBarContainer.Touch .TouchInventoryKey.BagKey"),
        lr = Lr && "hidden" !== getComputedStyle(Lr).visibility ? (0, Vr.e)(Lr) : null,
        Qr = lr && lr.width > 0 && lr.height > 0 ? [{
          left: lr.left,
          top: Math.min(lr.top, lr.bottom - Rr),
          right: Math.max(lr.right, lr.left + Rr),
          bottom: lr.bottom
        }] : [],
        Fr = zr ? (0, xr.z)(nr) : [],
        ar = Qr.concat(Array.from(rr.querySelectorAll(Br)).concat(Fr).flatMap((rr => {
          const Wr = rr.getBoundingClientRect();
          return Wr.width > 0 && Wr.height > 0 ? [{
            left: Wr.left,
            top: Wr.top,
            right: Wr.right,
            bottom: Wr.bottom
          }] : []
        })));
      Er(nr, (zr ? Xr : gr)(Kr, Dr, {
        left: 0,
        top: 0,
        right: Nr.innerWidth,
        bottom: Nr.innerHeight
      }, ar))
    }
  },
  11474: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Sr,
      g: () => nr,
      i: () => Nr
    });
    var mr = or(68),
      xr = or(25),
      Vr = or(11442),
      Zr = or(4074),
      dr = or(11457),
      Rr = or(11448),
      gr = or(5728);

    function Xr(rr) {
      const Wr = rr.getBoundingClientRect();
      return Wr.width > 0 && Wr.height > 0 ? (0, Vr.g)(Wr) : null
    }

    function nr(rr) {
      if (rr.classList.contains("TouchInventoryKey") && rr.classList.contains("Hidden")) return null;
      const Wr = rr.ownerDocument.documentElement.classList,
        or = rr.classList.contains("ShopKey") ? "HudHide-shop" : rr.classList.contains("BagKey") ? "HudHide-bag" : null;
      return null !== or && (Wr.contains(or) || Wr.contains("HudHide-inventory")) ? null : Xr(rr)
    }

    function Sr(rr) {
      const Wr = Xr(rr),
        or = rr.firstElementChild;
      if (null === Wr) return null;
      const {
        x: mr,
        y: xr
      } = (0, Vr.c)(Wr), Zr = or.offsetWidth / 2, dr = or.offsetHeight / 2;
      return {
        left: mr - Zr,
        top: xr - dr,
        right: mr + Zr,
        bottom: xr + dr
      }
    }
    const Er = `.TouchInventoryKey, .TouchSprintKey, ${Zr.b}`;

    function Br(rr, Wr) {
      const or = Wr.map((Wr => {
        const or = rr.ownerDocument.createElement("div");
        return or.className = `TouchSlotProbe TouchSlot${Wr}`, {
          slot: Wr,
          probe: or
        }
      }));
      rr.append(...or.map((rr => {
        let {
          probe: Wr
        } = rr;
        return Wr
      })));
      try {
        const mr = or.map((rr => {
          let {
            slot: Wr,
            probe: or
          } = rr;
          return {
            slot: Wr,
            face: Xr(or)
          }
        }));
        if (mr.every((rr => {
            let {
              face: Wr
            } = rr;
            return null === Wr
          }))) return null;
        const xr = [...rr.querySelectorAll(":scope > .TouchKeyHit")].filter((rr => rr.classList.contains("BoostKey") || !Wr.some((Wr => rr.classList.contains(`TouchSlot${Wr}`))))).map(Sr),
          Zr = [...rr.ownerDocument.querySelectorAll(Er)].map(nr);
        return function(rr, Wr) {
          const or = [...Wr],
            mr = [],
            xr = [];
          for (const {
              face: dr,
              slot: gr
            }
            of rr) null !== dr && (or.some((rr => (0, Vr.l)(dr, rr, Rr.b))) ? xr.push(gr) : (mr.push(gr), or.push(dr)));
          const Zr = [...mr, ...xr];
          return rr.map((rr => {
            let {
              slot: Wr,
              face: or
            } = rr;
            return null === or ? Wr : Zr.shift()
          }))
        }(mr, [...xr, ...Zr].filter((rr => null !== rr)))
      } finally {
        for (const {
            probe: rr
          }
          of or) rr.remove()
      }
    }

    function Nr(rr, Wr) {
      const [or, Vr] = (0, mr.useState)((() => (0, dr.n)(rr)));
      return (0, mr.useLayoutEffect)((() => {
        var or;
        const mr = Wr.current;
        if (!mr) return;
        const Rr = (0, dr.n)(rr),
          Xr = () => {
            const rr = Br(mr, Rr);
            Vr((Wr => {
              const or = null !== rr && void 0 !== rr ? rr : Wr.length === Rr.length ? Wr : Rr;
              return or.join() === Wr.join() ? Wr : or
            }))
          };
        Xr(), window.addEventListener("resize", Xr);
        const nr = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Xr);
        null === nr || void 0 === nr || nr.observe(null !== (or = mr.closest(".BottomRightElements")) && void 0 !== or ? or : mr);
        const Sr = [(0, xr.m)(Zr.c, Xr), (0, xr.m)(gr.d, Xr), (0, xr.m)(Zr.q, Xr)];
        return () => {
          window.removeEventListener("resize", Xr), null === nr || void 0 === nr || nr.disconnect();
          for (const rr of Sr) rr()
        }
      }), [rr, Wr]), or.length === (0, dr.n)(rr).length ? or : (0, dr.n)(rr)
    }
  },
  11442: (rr, Wr, or) => {
    or.d(Wr, {
      B: () => Sr,
      E: () => gr,
      F: () => Br,
      I: () => Vr,
      c: () => xr,
      f: () => dr,
      g: () => mr,
      j: () => Nr,
      l: () => Er,
      n: () => Xr,
      r: () => Zr,
      s: () => Ur,
      v: () => nr,
      z: () => Rr
    });
    const mr = rr => ({
      left: rr.left,
      top: rr.top,
      right: rr.right,
      bottom: rr.bottom
    });

    function xr(rr) {
      return {
        x: (rr.left + rr.right) / 2,
        y: (rr.top + rr.bottom) / 2
      }
    }

    function Vr(rr) {
      return 0 === rr.length ? null : rr.reduce(((rr, Wr) => ({
        left: Math.min(rr.left, Wr.left),
        top: Math.min(rr.top, Wr.top),
        right: Math.max(rr.right, Wr.right),
        bottom: Math.max(rr.bottom, Wr.bottom)
      })))
    }

    function Zr(rr, Wr) {
      const or = Math.max(0, (Wr - (rr.right - rr.left)) / 2),
        mr = Math.max(0, (Wr - (rr.bottom - rr.top)) / 2);
      return {
        left: rr.left - or,
        top: rr.top - mr,
        right: rr.right + or,
        bottom: rr.bottom + mr
      }
    }

    function dr(rr, Wr) {
      return Wr.x >= rr.left && Wr.x <= rr.right && Wr.y >= rr.top && Wr.y <= rr.bottom
    }

    function Rr(rr, Wr, or) {
      let mr = null,
        Vr = 1 / 0;
      for (const {
          id: xr,
          box: Zr
        }
        of Wr) {
        const Wr = (Zr.right - Zr.left) * (Zr.bottom - Zr.top);
        dr(Zr, rr) && Wr < Vr && (Vr = Wr, mr = xr)
      }
      if (null !== mr) return mr;
      let Rr = 1 / 0;
      for (const {
          id: gr,
          box: Xr
        }
        of Wr) {
        if (!dr(Zr(Xr, or), rr)) continue;
        const Wr = xr(Xr),
          Vr = Math.hypot(rr.x - Wr.x, rr.y - Wr.y);
        Vr < Rr && (Rr = Vr, mr = gr)
      }
      return mr
    }

    function gr(rr, Wr, or) {
      return {
        left: or.left,
        top: or.top,
        right: rr - or.right,
        bottom: Wr - or.bottom
      }
    }

    function Xr(rr, Wr, or, mr) {
      const xr = (rr, Wr, or) => Math.max(Math.min(Wr, 0), Math.min(Math.max(or, 0), rr));
      return {
        x: xr(Wr, mr.left - rr.left, mr.right - rr.right),
        y: xr(or, mr.top - rr.top, mr.bottom - rr.bottom)
      }
    }

    function nr(rr, Wr, or, mr, xr) {
      const Vr = rr.dx * mr + Wr,
        Zr = rr.dy * xr + or,
        dr = rr => Math.max(-1, Math.min(1, rr));
      return {
        dx: dr(Vr / mr),
        dy: dr(Zr / xr)
      }
    }

    function Sr(rr, Wr, or, mr) {
      return Wr <= 0 || or <= 0 ? 1 : Math.max(.05, Math.min(1, rr / Wr, mr / or))
    }

    function Er(rr, Wr, or) {
      return Math.min(rr.right, Wr.right) - Math.max(rr.left, Wr.left) > or && Math.min(rr.bottom, Wr.bottom) - Math.max(rr.top, Wr.top) > or
    }

    function Br(rr, Wr) {
      const or = (rr, Wr, or, mr) => Wr - rr > mr - or ? or - rr > Wr - mr ? mr - Wr : or - rr : rr < or ? or - rr : Wr > mr ? mr - Wr : 0;
      return {
        x: or(rr.left, rr.right, Wr.left, Wr.right),
        y: or(rr.top, rr.bottom, Wr.top, Wr.bottom)
      }
    }

    function Nr(rr, Wr, or) {
      return Er(rr, {
        left: 0,
        top: 0,
        right: Wr,
        bottom: or
      }, 0)
    }

    function Ur(rr, Wr) {
      let {
        avoid: or = null,
        bounds: mr = null
      } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, xr = 0, Vr = 1 / 0;
      return rr.forEach(((rr, Zr) => {
        const dr = Wr.filter((Wr => Er(rr, Wr, 0))).length,
          Rr = null !== mr && (rr.left < mr.left || rr.top < mr.top || rr.right > mr.right || rr.bottom > mr.bottom),
          gr = dr + (or && Er(rr, or, 0) ? 1e3 : 0) + (Rr ? 1e6 : 0);
        gr < Vr && (xr = Zr, Vr = gr)
      })), xr
    }
  },
  11437: (rr, Wr, or) => {
    or.d(Wr, {
      A: () => gr,
      D: () => Er,
      H: () => Sr,
      I: () => nr,
      d: () => dr,
      f: () => Kr,
      h: () => pr,
      l: () => Dr,
      o: () => Rr,
      s: () => Br,
      v: () => Xr,
      w: () => lr,
      x: () => Lr
    });
    var mr = or(11442),
      xr = or(4004);
    const Vr = {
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
        ...Object.fromEntries(xr.E.map((rr => [rr, "menu"])))
      },
      Zr = rr => xr.x.filter((Wr => Vr[Wr] === rr)),
      dr = new Set(Zr("cluster")),
      Rr = new Set(Zr("inventory")),
      gr = rr => "inventory" === rr || Rr.has(rr),
      Xr = rr => {
        const Wr = Vr[rr];
        return void 0 === Wr ? [] : [Wr, ...Xr(Wr)]
      },
      nr = rr => [rr, ...Xr(rr)],
      Sr = (rr, Wr, or) => "bag" === rr && Wr ? or("inventory") ? ["inventory"] : or("shop") ? [rr, "shop"] : [rr] : [rr],
      Er = (rr, Wr, or, xr) => {
        const Vr = rr => {
          const Vr = Wr[rr],
            {
              x: Zr,
              y: dr
            } = Vr && xr(rr) ? (0, mr.F)(Vr, or) : {
              x: 0,
              y: 0
            };
          return Vr && {
            left: Vr.left + Zr,
            top: Vr.top + dr,
            right: Vr.right + Zr,
            bottom: Vr.bottom + dr
          }
        };
        return rr.flatMap((rr => {
          const Zr = Wr[rr];
          if ("inventory" !== rr || !Zr || Zr.right - Zr.left <= or.right - or.left && Zr.bottom - Zr.top <= or.bottom - or.top) return [rr];
          const [dr, Rr] = [Vr("shop"), Vr("bag")];
          return dr && Rr && !(0, mr.l)(dr, Rr, 0) ? ["shop", "bag"].filter(xr) : [rr]
        }))
      },
      Br = new Map([
        ["cluster", dr],
        ["inventory", Rr]
      ]),
      Nr = ["cluster"],
      Ur = [...Nr, ...xr.x.filter((rr => !Nr.includes(rr) && !Vr[rr]))],
      zr = rr => [rr, ...Zr(rr).flatMap(zr)],
      Dr = Ur.flatMap(zr).map((rr => ({
        id: rr,
        label: `hudLayout:${rr}`,
        ...xr.v[rr],
        parent: Vr[rr]
      }))),
      pr = Object.fromEntries(Dr.map((rr => [rr.id, rr]))),
      Kr = "data-hud-el";

    function Lr(rr, Wr, or, mr) {
      const xr = or(function(rr, Wr) {
          return "attack" !== rr || Wr ? pr[rr].label : "hudLayout:attackContext"
        }(rr, Wr)),
        Vr = mr[rr];
      return Vr ? or("hudLayout:slotWithKey", {
        slot: xr,
        key: Vr
      }) : xr
    }

    function lr(rr, Wr, or, mr) {
      return rr.map((rr => Lr(rr, Wr, or, mr))).join(", ")
    }
  },
  11457: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => dr,
      f: () => Vr,
      j: () => xr,
      n: () => Zr,
      q: () => Sr,
      s: () => gr,
      t: () => nr,
      u: () => Xr,
      x: () => Rr
    });
    var mr = or(4004);
    const xr = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
      Vr = {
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

    function Zr(rr) {
      return rr ? ["X"] : ["P", "X"]
    }
    const dr = Object.freeze({
      faces: null,
      names: Object.freeze({}),
      shop: !0,
      bag: !0,
      sprint: !0,
      items: null,
      rowIcons: mr.E,
      pinnedIcons: Object.freeze({
        rightOfCamera: null,
        leftEnd: null
      })
    });

    function Rr(rr, Wr, or) {
      const mr = rr.querySelector(".InGameUi .TouchComponentsButtons");
      if (!mr) return dr;
      const Vr = {},
        Zr = {};
      for (const dr of xr) {
        const rr = mr.querySelector(`.TouchSlot${dr} > .TouchKey`);
        if (rr) {
          var Rr, gr;
          Vr[dr] = rr.cloneNode(!0);
          const Wr = (null !== (Rr = null === (gr = rr.querySelector(".TouchKeyLabel")) || void 0 === gr ? void 0 : gr.textContent) && void 0 !== Rr ? Rr : "").split(/\s+/).filter((rr => !/[\d\xd7]/.test(rr))).join(" ");
          Wr && (Zr[dr] = Wr)
        }
      }
      const Xr = Wr => {
          const or = rr.querySelector(`.InGameUi ${Wr}`);
          return null !== or && !or.classList.contains("Hidden")
        },
        nr = [...rr.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((rr => rr.cloneNode(!0)));
      return {
        faces: Object.keys(Vr).length > 0 ? Vr : null,
        names: Zr,
        shop: Xr(".TouchInventoryKey.ShopKey"),
        bag: Xr(".TouchInventoryKey.BagKey"),
        sprint: Xr(".TouchSprintHit"),
        items: nr.length > 0 ? nr : null,
        rowIcons: Wr,
        pinnedIcons: or
      }
    }

    function gr(rr, Wr) {
      const {
        faces: or
      } = rr;
      return null === or || xr.some((rr => Vr[rr] === Wr && void 0 !== or[rr]))
    }

    function Xr(rr, Wr) {
      const or = {};
      for (const mr of [...Zr(Wr), "G"]) {
        const Wr = rr.names[mr];
        Wr && (or[Vr[mr]] = Wr)
      }
      return or
    }

    function nr(rr, Wr) {
      const {
        faces: or
      } = rr;
      if (null === or) return [];
      const mr = new Set(Object.keys(or).map((rr => Vr[rr])));
      return Zr(Wr).filter((rr => !mr.has(Vr[rr])))
    }

    function Sr(rr, Wr) {
      rr.replaceChildren(...[...Wr.childNodes].map((rr => rr.cloneNode(!0))))
    }
  },
  11448: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => dr,
      c: () => Xr
    });
    var mr = or(11442),
      xr = or(11437),
      Vr = or(4004),
      Zr = or(4061);
    const dr = 2,
      Rr = new Set(["effects"]),
      gr = (rr, Wr, or) => {
        const mr = (0, xr.v)(Wr).includes(rr) ? rr : (0, xr.v)(rr).includes(Wr) ? Wr : null;
        if (null === mr || "joystick" === mr || "chat" === mr) return !1;
        const dr = mr === rr ? Wr : rr;
        if ("menu" === mr) return (0, Zr.y)(dr, or.hudElements[dr]);
        if ("hotbar" !== mr || !(0, xr.A)(dr)) return !0;
        if ((0, Vr.J)(or.hudElements[dr]) || (0, Vr.J)(or.hudElements.inventory)) return !1;
        return !(or.hudLocked.includes(dr) || or.hudLocked.includes("inventory")) || (0, Vr.G)(or.hudElements.hotbar)
      };

    function Xr(rr, Wr, or, Xr) {
      const nr = rr => (0, xr.I)(rr).some((rr => (0, Vr.s)(or.hudElements, rr) || (0, Zr.w)(rr, or, Xr)));
      if (nr(rr) || Rr.has(rr)) return [];
      const Sr = rr => {
          var Wr, mr;
          return "shop" === rr && 1 !== (null !== (Wr = null === (mr = or.hudElements.bag) || void 0 === mr ? void 0 : mr[2]) && void 0 !== Wr ? Wr : 1) || (0, xr.I)(rr).some((rr => void 0 !== or.hudElements[rr]))
        },
        Er = xr.s.get(rr),
        Br = Wr.filter((Wr => {
          let {
            id: or
          } = Wr;
          return Er ? Er.has(or) && !nr(or) : or === rr
        })),
        Nr = new Set;
      for (const xr of Wr) xr.id === rr || null !== Er && void 0 !== Er && Er.has(xr.id) || Nr.has(xr.id) || nr(xr.id) || Rr.has(xr.id) || Br.some((rr => {
        let {
          id: Wr,
          box: Vr
        } = rr;
        return !gr(Wr, xr.id, or) && (Sr(Wr) || Sr(xr.id)) && (0, mr.l)(Vr, xr.box, dr)
      })) && Nr.add(xr.id);
      return [...Nr]
    }
  },
  11188: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => xr,
      f: () => mr
    });
    const mr = "controllerOpenKeyboard",
      xr = "controllerKeyboardVisible"
  },
  11305: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => zr,
      g: () => Lr,
      h: () => Kr,
      i: () => pr,
      m: () => lr,
      q: () => Qr
    });
    var mr = or(423),
      xr = or(68),
      Vr = or(1725),
      Zr = or(1329),
      dr = or(25),
      Rr = or(37),
      gr = or(11300);
    const Xr = "quickChatPhrases",
      nr = "quickChatCustomPhrasesChanged",
      Sr = {
        "quickChat:gg": "gg",
        "quickChat:hi": "hi",
        "quickChat:thanks": "thanks",
        "quickChat:gl": "gl",
        "quickChat:brb": "brb",
        "quickChat:yes": "yes",
        "quickChat:no": "no",
        "quickChat:help": "help"
      },
      Er = rr => {
        if ("string" !== typeof rr) return null;
        const Wr = rr.trim().slice(0, mr.Vc).trim();
        return "" === Wr || Wr.startsWith("/") ? null : Wr
      },
      Br = rr => {
        const Wr = {};
        if (!Array.isArray(rr)) return Wr;
        for (const or of rr) {
          if (!Array.isArray(or)) continue;
          const rr = gr.f.find((rr => Sr[rr] === or[0])),
            mr = Er(or[1]);
          void 0 !== rr && null !== mr && (Wr[rr] = mr)
        }
        return Wr
      };
    let Nr = Br(Rr.g.getItem(Xr));
    const Ur = () => {
      Nr = Br(Rr.g.getItem(Xr))
    };
    "undefined" !== typeof window && window.addEventListener("storage", (rr => {
      rr.key !== Rr.g.userKeyToStorageKey(Xr) && null !== rr.key || (Ur(), dr.l.Un(nr, Nr))
    }));
    const zr = () => Nr,
      Dr = rr => {
        Nr = rr;
        const Wr = (rr => gr.f.flatMap((Wr => {
          const or = rr[Wr];
          return void 0 === or ? [] : [
            [Sr[Wr], or]
          ]
        })))(rr);
        0 === Wr.length ? Rr.g.removeItem(Xr) : Rr.g.setItem(Xr, Wr), dr.l.Un(nr, rr)
      },
      pr = (rr, Wr, or) => {
        const mr = Er(Wr),
          xr = {
            ...Nr
          };
        null === mr || mr === or ? delete xr[rr] : xr[rr] = mr, xr[rr] !== Nr[rr] && Dr(xr)
      },
      Kr = rr => {
        if (void 0 !== Nr[rr]) {
          const Wr = {
            ...Nr
          };
          delete Wr[rr], Dr(Wr)
        }
      },
      Lr = () => {
        Object.keys(Nr).length > 0 && Dr({})
      },
      lr = () => (0, Vr.i)(nr, Nr),
      Qr = () => {
        const {
          t: rr
        } = (0, Zr.v)(), Wr = lr();
        return (0, xr.useMemo)((() => gr.f.map((or => {
          var mr;
          return null !== (mr = Wr[or]) && void 0 !== mr ? mr : rr(or)
        }))), [rr, Wr])
      }
  },
  11300: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr,
      f: () => mr,
      i: () => xr
    });
    const mr = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
    const xr = new class {
        constructor() {
          this.lastSendMs = -1 / 0
        }
        claim(rr) {
          return !(rr - this.lastSendMs < 2e3) && (this.lastSendMs = rr, !0)
        }
        nextClaimMs() {
          return this.lastSendMs + 2e3
        }
      },
      Vr = (rr, Wr, or) => {
        if (!rr.startsWith("/")) return [];
        const mr = [];
        for (let xr = Wr.length - 1; xr >= 0 && mr.length < or; xr--) {
          const or = Wr[xr].trim();
          or.startsWith(rr) && or !== rr && !mr.includes(or) && mr.push(or)
        }
        return mr
      }
  },
  11425: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => dr,
      f: () => Rr
    });
    var mr = or(20),
      xr = or(1587),
      Vr = or(103);
    const Zr = {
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

    function dr() {
      return (0, Vr.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Rr = new class {
      constructor(rr) {
        this.deps = rr, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(rr, Wr) {
        var or;
        if (!this.deps.enabled()) return;
        const mr = Zr[rr],
          xr = null !== Wr && void 0 !== Wr ? Wr : mr.pattern;
        if (null === xr) return void console.warn("No vibration pattern for", rr);
        const Vr = this.deps.now();
        Vr - this.lastAnyAt < 40 && mr.priority < this.playingPriority || Vr - (null !== (or = this.lastAt.get(rr)) && void 0 !== or ? or : -1 / 0) < mr.minGapMs || Vr < this.playingUntil && mr.priority < this.playingPriority || (this.lastAt.set(rr, Vr), this.lastAnyAt = Vr, this.playingUntil = Vr + xr.reduce(((rr, Wr) => rr + Wr), 0), this.playingPriority = mr.priority, this.deps.vibrate(xr))
      }
    }({
      vibrate: rr => {
        navigator.vibrate([...rr])
      },
      now: () => performance.now(),
      enabled: () => dr() && mr.d.get("isTouchScreen") && mr.d.get("clientEscMenuOptions").vibration && !(0, xr.f)()
    })
  },
  11417: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => xr,
      g: () => Zr,
      i: () => dr,
      l: () => Rr
    });
    var mr = or(25);
    const xr = "touchSprintChanged";
    let Vr = !0;

    function Zr() {
      return Vr
    }

    function dr(rr) {
      rr !== Vr && (Vr = rr, mr.l.Un(xr, rr))
    }

    function Rr(rr, Wr) {
      return null !== rr && null !== Wr && rr > Wr
    }
  },
  11297: (rr, Wr, or) => {
    function mr(rr, Wr) {
      return !rr.hidden && (Wr || !rr.isRewardedAd)
    }

    function xr(rr) {
      return "object" === typeof rr ? rr.option : rr
    }

    function Vr(rr, Wr) {
      var or;
      if ("dropdown" === (null === (or = rr.userInput) || void 0 === or ? void 0 : or.type) && "object" === typeof rr.userInput.dropdownOptions[0]) {
        for (const or of rr.userInput.dropdownOptions)
          if (xr(or) === Wr) return "object" === typeof or ? or.cost : rr.cost;
        console.error("Didn't find matching option for dropdown item. Item:", rr, "input:", Wr)
      }
      return rr.cost
    }

    function Zr(rr, Wr, or) {
      var mr;
      const xr = null !== (mr = or.excludedPlayers) && void 0 !== mr ? mr : [Wr];
      return rr.filter((rr => !xr.includes(rr)))
    }
    or.d(Wr, {
      b: () => Vr,
      c: () => xr,
      d: () => Zr,
      e: () => mr
    })
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);