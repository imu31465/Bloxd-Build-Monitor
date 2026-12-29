export const id = 28;
export const ids = [28];
export const modules = {
  39864: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => pk,
      f: () => Rk,
      h: () => lk,
      j: () => Qk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(62),
      wk = Ck(83),
      ik = Ck(1893),
      Gk = Ck(2007),
      Vk = Ck(1884),
      Yk = Ck(1596),
      dk = Ck(1510),
      uk = Ck(39870),
      Kk = Ck(1402);

    function Qk(kk) {
      const [ek, Ck] = (0, Tk.useState)((() => (0, uk.k)(kk)));
      return (0, Tk.useEffect)((() => (Ck((0, uk.k)(kk)), (0, uk.G)((() => {
        Ck((0, uk.k)(kk))
      })))), [kk]), ek
    }

    function Jk(kk, ek) {
      "function" === typeof kk ? kk(ek) : kk && (kk.current = ek)
    }

    function Pk(kk) {
      let {
        tutorial: ek,
        step: Ck,
        enabled: Xk = !0
      } = kk;
      const Sk = Qk(ek);
      return Xk && Sk === Ck
    }

    function xk(kk, ek) {
      const Ck = (0, uk.l)(kk),
        Xk = Ck.indexOf(ek);
      return !Ck.slice(Xk + 1).some((ek => (0, uk.r)(kk, ek)))
    }

    function ck(kk, ek, Ck, Xk) {
      let {
        tutorial: Sk,
        step: Tk,
        waitForClick: wk = !1,
        onPrevious: ik
      } = kk;
      const Gk = ek && (0, uk.q)(Sk, Tk),
        Vk = ek && !xk(Sk, Tk),
        dk = wk ? Xk : Ck;
      let Kk = null;
      Gk ? Kk = () => {
        null === ik || void 0 === ik || ik(), (0, uk.p)(Sk, Tk)
      } : Vk && (Kk = () => {
        (0, uk.h)(Sk)
      }), (0, Yk.n)("popup", null !== dk && void 0 !== dk ? dk : Ck, Kk, ek && null !== dk, null, Gk ? void 0 : "controller:menusSkipTutorial")
    }

    function Ak(kk) {
      let {
        tutorial: ek,
        step: Ck,
        text: Xk,
        waitForClick: Sk = !1,
        onPrevious: Tk
      } = kk;
      const {
        t: wk
      } = (0, dk.D)(), ik = xk(ek, Ck);
      return (0, Kk.jsxs)(Kk.Fragment, {
        children: [(0, Kk.jsx)("div", {
          className: "TutorialStepText",
          children: Xk
        }), (0, Kk.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, uk.q)(ek, Ck) && (0, Kk.jsx)(Gk.g, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Tk || void 0 === Tk || Tk(), (0, uk.p)(ek, Ck)
            },
            children: wk("tutorial:back")
          }), !Sk && (0, Kk.jsx)(Gk.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, uk.f)(Ck)
            },
            padDefaultFocus: !0,
            children: wk(ik ? "tutorial:done" : "tutorial:next")
          }), !ik && (0, Kk.jsx)(Gk.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, uk.h)(ek)
            },
            children: wk("tutorial:skip")
          })]
        })]
      })
    }
    const yk = 6;

    function Uk(kk) {
      let {
        rect: ek,
        margin: Ck
      } = kk;
      const Xk = Math.max(0, ek.top - Ck),
        Sk = ek.bottom + Ck,
        Tk = Math.max(0, ek.left - Ck),
        wk = ek.right + Ck;
      return (0, Kk.jsxs)(Kk.Fragment, {
        children: [(0, Kk.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: Xk
          }
        }), (0, Kk.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Sk,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Kk.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Xk,
            left: 0,
            width: Tk,
            height: Sk - Xk
          }
        }), (0, Kk.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Xk,
            left: wk,
            right: 0,
            height: Sk - Xk
          }
        })]
      })
    }

    function Rk(kk) {
      let {
        target: ek,
        placement: Ck,
        boxRef: Xk,
        className: Gk,
        spotlight: Yk = !0,
        spotlightMargin: dk = yk,
        children: uk
      } = kk;
      const {
        getArrowProps: Qk,
        getTooltipProps: Jk,
        setTooltipRef: Pk,
        setTriggerRef: xk,
        update: ck
      } = (0, ik.b)({
        placement: Ck,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, dk]
      });
      (0, Tk.useLayoutEffect)((() => {
        xk(ek)
      }), [ek, xk]);
      const Ak = function(kk, ek) {
        const [Ck, Xk] = (0, Tk.useState)(null);
        return (0, Tk.useEffect)((() => {
          if (!ek || !kk) return void Xk(null);
          let Ck = 0,
            Sk = null;
          const Tk = () => {
            const ek = kk.getBoundingClientRect();
            Sk && ek.left === Sk.left && ek.top === Sk.top && ek.width === Sk.width && ek.height === Sk.height || (Sk = ek, Xk(ek)), Ck = requestAnimationFrame(Tk)
          };
          return Tk(), () => {
            cancelAnimationFrame(Ck)
          }
        }), [kk, ek]), Ck
      }(ek, Yk);
      (0, Tk.useEffect)((() => {
        null === ck || void 0 === ck || ck()
      }), [Ak, ck]), (0, Tk.useEffect)((() => {
        if (Yk || !ek || !ck) return;
        const kk = new ResizeObserver((() => {
          ck()
        }));
        return kk.observe(ek), ek.parentElement && kk.observe(ek.parentElement), () => {
          kk.disconnect()
        }
      }), [ek, Yk, ck]), (0, Tk.useEffect)((() => {
        Yk && (null === ek || void 0 === ek || ek.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [ek, Yk]);
      const Rk = (0, Tk.useCallback)((kk => {
        Pk(kk), Xk && (Xk.current = kk)
      }), [Pk, Xk]);
      return (0, wk.createPortal)((0, Kk.jsxs)(Kk.Fragment, {
        children: [Ak && (0, Kk.jsx)(Uk, {
          rect: Ak,
          margin: dk
        }), (0, Kk.jsxs)("div", {
          ref: Rk,
          ...Jk({
            className: Sk()("tooltip-container SmallTextLight TutorialStep", Gk)
          }),
          children: [uk, (0, Kk.jsx)("div", {
            ...Qk({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Vk.n)())
    }
    const lk = (0, Tk.forwardRef)((function(kk, ek) {
      let {
        placement: Ck = "right",
        children: Xk,
        ...Sk
      } = kk;
      const wk = Pk(Sk),
        ik = (0, Tk.useRef)(null),
        Gk = (0, Tk.useRef)(null);
      ck(Sk, wk, ik, Gk);
      const [Vk, Yk] = (0, Tk.useState)(null), dk = Xk.ref, uk = (0, Tk.useCallback)((kk => {
        Gk.current = kk, Yk(kk), Jk(ek, kk), Jk(dk, kk)
      }), [ek, dk]);
      return (0, Kk.jsxs)(Kk.Fragment, {
        children: [(0, Tk.cloneElement)(Xk, {
          ref: uk
        }), wk && (0, Kk.jsx)(Rk, {
          target: Vk,
          placement: Ck,
          boxRef: ik,
          children: (0, Kk.jsx)(Ak, {
            ...Sk
          })
        })]
      })
    }));

    function pk(kk) {
      const ek = Pk(kk),
        Ck = (0, Tk.useRef)(null);
      return ck(kk, ek, Ck, null), ek ? (0, wk.createPortal)((0, Kk.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Kk.jsx)("div", {
          ref: Ck,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Kk.jsx)(Ak, {
            ...kk
          })
        })
      }), (0, Vk.n)()) : null
    }
  },
  66152: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Vk,
      c: () => Xk,
      g: () => ik,
      k: () => Sk,
      l: () => wk
    });
    const Xk = 1.001,
      Sk = .501,
      Tk = .025,
      wk = .75;
    const ik = .08,
      Gk = 4;

    function Vk() {
      const kk = Sk,
        ek = Tk,
        Ck = kk - ek / 2,
        Xk = (2 * kk - 2 * ek) / (2 * Gk - 1),
        wk = [];
      for (const Sk of [-Ck, Ck])
        for (const Tk of [-Ck, Ck])
          for (let Ck = 0; Ck < Gk; Ck++) {
            const ik = -kk + ek + Xk * (2 * Ck + .5);
            wk.push([Xk, ek, ek, ik, Sk, Tk]), wk.push([ek, Xk, ek, Sk, ik, Tk]), wk.push([ek, ek, Xk, Sk, Tk, ik])
          }
      for (const Sk of [-Ck, Ck])
        for (const kk of [-Ck, Ck])
          for (const Xk of [-Ck, Ck]) wk.push([ek, ek, ek, Sk, kk, Xk]);
      return wk
    }
  },
  66740: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => ik,
      c: () => Gk,
      f: () => wk,
      h: () => Vk,
      l: () => Yk
    });
    var Xk = Ck(66748),
      Sk = Ck(66154);
    const Tk = .35,
      wk = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      ik = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      Gk = [.95, .2, .15];
    class Vk {
      constructor() {
        this.groups = []
      }
      add(kk, ek, Ck, Sk, Tk) {
        let wk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Xk.c;
        for (const Xk of this.groups)
          if (uk(Xk, Sk, Tk)) return Xk.cells.push(kk, ek, Ck), void Xk.boxes.push(wk);
        this.groups.push({
          rgb: Sk,
          look: Tk,
          cells: [kk, ek, Ck],
          boxes: [wk]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class Yk {
      constructor(kk) {
        this.api = kk, this.shown = []
      }
      show(kk) {
        const ek = [];
        for (const Ck of kk) {
          const kk = this.shown.findIndex((kk => {
            let {
              group: ek
            } = kk;
            return uk(ek, Ck.rgb, Ck.look) && Kk(ek, Ck)
          })); - 1 === kk ? ek.push(this.build(Ck)) : (ek.push(this.shown[kk]), this.shown.splice(kk, 1))
        }
        this.dispose(), this.shown = ek
      }
      dispose() {
        for (const {
            meshes: kk
          }
          of this.shown)
          for (const ek of kk) this.api.disposeGameMesh(ek);
        this.shown = []
      }
      build(kk) {
        const {
          rgb: ek,
          look: Ck,
          boxes: Xk
        } = kk, wk = [ek[0] + (1 - ek[0]) * Tk, ek[1] + (1 - ek[1]) * Tk, ek[2] + (1 - ek[2]) * Tk], ik = [this.buildMesh(kk.cells, ek, Ck.alpha, ((kk, ek, Sk, Tk) => {
          dk(kk, ek, Sk, Xk[Tk], Ck.size, !1)
        })), this.buildMesh(kk.cells, wk, Ck.alpha, ((kk, ek, Sk, Tk) => {
          dk(kk, ek, Sk, Xk[Tk], Ck.size, !0)
        }))];
        return Ck.crossed && ik.push(this.buildMesh(kk.cells, ek, .9, ((kk, ek, Xk) => {
          (0, Sk.k)(kk, ek, Xk, Ck.size + .01, .12)
        }))), {
          group: kk,
          meshes: ik
        }
      }
      buildMesh(kk, ek, Ck, Xk) {
        const Sk = [kk[0], kk[1], kk[2]],
          Tk = [],
          wk = [];
        for (let ik = 0; ik < kk.length; ik += 3) Xk(Tk, wk, [kk[ik] - Sk[0] + .5, kk[ik + 1] - Sk[1] + .5, kk[ik + 2] - Sk[2] + .5], ik / 3);
        return this.api.createGameMesh({
          positions: Tk,
          indices: wk
        }, {
          rgb: [ek[0], ek[1], ek[2]],
          alpha: Ck
        }, Sk)
      }
    }

    function dk(kk, ek, Ck, Xk, Tk, wk) {
      for (let ik = 0; ik < Xk.length; ik += 6) {
        const Gk = [0, 0, 0],
          Vk = [0, 0, 0];
        for (let kk = 0; kk < 3; kk++) Gk[kk] = Ck[kk] + ((Xk[ik + kk] + Xk[ik + kk + 3]) / 2 - .5) * Tk, Vk[kk] = (Xk[ik + kk + 3] - Xk[ik + kk]) * Tk;
        (0, Sk.f)(kk, ek, Gk, Vk, wk)
      }
    }

    function uk(kk, ek, Ck) {
      return kk.rgb[0] === ek[0] && kk.rgb[1] === ek[1] && kk.rgb[2] === ek[2] && kk.look === Ck
    }

    function Kk(kk, ek) {
      if (kk.cells.length !== ek.cells.length) return !1;
      for (let Ck = 0; Ck < kk.cells.length; Ck++)
        if (kk.cells[Ck] !== ek.cells[Ck]) return !1;
      return kk.boxes.every(((kk, Ck) => kk === ek.boxes[Ck]))
    }
  },
  66754: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => PS
    });
    const Xk = [0, 90, 180, 270],
      Sk = "plotsBlueprintRequest";
    var Tk = Ck(62),
      wk = Ck(4791),
      ik = Ck(21),
      Gk = Ck(1994),
      Vk = Ck(2728),
      Yk = Ck(1510),
      dk = Ck(1363),
      uk = Ck.n(dk),
      Kk = Ck(2251),
      Qk = Ck(43549),
      Jk = Ck(43062),
      Pk = Ck(1917),
      xk = Ck(2921),
      ck = Ck(2725),
      Ak = Ck(6745),
      yk = Ck(2501);

    function Uk() {}
    const Rk = (0, Tk.createContext)({
      hint: null,
      journalRef: Uk,
      placementCardRef: Uk,
      buildRef: Uk
    });
    var lk = Ck(26);
    const pk = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      nk = {
        farm_hut: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmHut"
          },
          tier: "small"
        },
        farm_house: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmHouse"
          },
          tier: "medium"
        },
        farm_barn: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmBarn"
          },
          tier: "large"
        },
        rusticHome_tent: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeTent"
          },
          tier: "small"
        },
        rusticHome_cabin: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeCabin"
          },
          tier: "medium"
        },
        rusticHome_house: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeHouse"
          },
          tier: "large"
        },
        market_stand: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketStand"
          },
          tier: "small"
        },
        market_stall: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketStall"
          },
          tier: "medium"
        },
        market_shop: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketShop"
          },
          tier: "large"
        },
        castle_wall: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleWall"
          },
          tier: "small"
        },
        castle_gate: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleGate"
          },
          tier: "large"
        },
        castle_tower: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleTower"
          },
          tier: "large"
        }
      },
      fk = ["small", "medium", "large"].flatMap((kk => pk.flat().filter((ek => nk[ek].tier === kk))));

    function Zk(kk) {
      return nk[kk]
    }
    const ak = new Map(pk.flatMap((kk => kk.slice(1).map(((ek, Ck) => [ek, kk[Ck]])))));

    function qk(kk) {
      var ek;
      return null !== (ek = ak.get(kk)) && void 0 !== ek ? ek : null
    }
    const bk = {
      farm_hut: {
        key: "plotsGame:journalNoteFarmHut",
        firstBuild: !0
      },
      rusticHome_tent: {
        key: "plotsGame:journalNoteRusticHomeTent",
        firstBuild: !1
      },
      castle_tower: {
        key: "plotsGame:journalNoteCastleTower",
        firstBuild: !1
      },
      farm_house: {
        key: "plotsGame:journalNoteFarmHouse",
        firstBuild: !1
      },
      farm_barn: {
        key: "plotsGame:journalNoteFarmBarn",
        firstBuild: !1
      }
    };

    function rk(kk, ek) {
      const Ck = new Set(kk),
        Xk = function(kk) {
          const ek = new Set(kk);
          return new Set(fk.filter((kk => {
            const Ck = qk(kk);
            return null === Ck || ek.has(Ck)
          })))
        }(Ck);
      return fk.map((kk => {
        const Sk = kk === ek;
        if (Ck.has(kk)) return {
          id: kk,
          active: Sk,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const Tk = bk[kk],
          wk = void 0 === Tk || Tk.firstBuild && Ck.size > 0 ? null : Tk.key;
        return Xk.has(kk) ? {
          id: kk,
          active: Sk,
          note: wk,
          state: "open",
          unlockedBy: null
        } : {
          id: kk,
          active: Sk,
          note: wk,
          state: "locked",
          unlockedBy: qk(kk)
        }
      }))
    }
    const Mk = "plotsJournalChanged";
    class jk {
      constructor(kk, ek) {
        this.api = kk, this.placement = ek, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.report(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = kk => {
          this.placement.start(kk), (0, wk.m)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(Sk, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      Rd(kk) {
        let [, ek, Ck] = kk;
        this.pages = rk(ek, Ck), lk.k.Xd(Mk, this.pages, !0)
      }
      openFromServer(kk) {
        let [, ek] = kk;
        this.openRequested = ek, this.pd()
      }
      pd() {
        const kk = this.openRequested;
        null === kk || ik.b.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, Kk.t)() || (0, yk.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = kk, (0, wk.A)()))
      }
      report(kk) {
        this.reported.has(kk) || (this.reported.add(kk), this.api.sendMessageToServer(Sk, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: kk
        }))
      }
    }
    var Lk = Ck(1402);
    const zk = "KeyJ";

    function hk(kk) {
      let {
        journal: ek
      } = kk;
      const Ck = (0, Gk.i)(Mk, ek.getPages()),
        {
          isTouchScreen: Xk
        } = (0, ik.r)(["isTouchScreen"]),
        {
          t: Sk
        } = (0, Yk.D)(),
        Vk = (0, Tk.useContext)(Rk),
        dk = null !== Ck;
      return (0, Tk.useEffect)((() => dk ? (0, Qk.d)(zk) : void 0), [dk]), (0, Ak.d)((kk => dk && kk.code === zk && !kk.repeat && !(0, yk.isTypingInInput)()), (kk => {
        (0, Kk.T)(kk, !0, wk.A)
      })), null === Ck ? null : (0, Lk.jsx)(Jk.f, {
        placement: "topRight",
        children: (0, Lk.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, Lk.jsxs)("button", {
            ref: Vk.journalRef,
            type: "button",
            className: uk()("PlotsJournalButton SmallTextBold", {
              Touch: Xk
            }),
            onClick: wk.A,
            children: [(0, Lk.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, Lk.jsx)(xk.d, {
                itemName: "Book",
                amount: 0
              })
            }), Sk("plotsGame:journalButton"), !Xk && (0, Lk.jsx)(ck.c, {
              className: "PlotsJournalButtonKey",
              keyCode: zk
            }), "openJournal" === Vk.hint && (0, Lk.jsx)(Pk.c, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var Dk = Ck(10567);
    const Ek = [0, 90, 180, 270],
      sk = /^(meta\|rot\d)\|([lrud]+)$/,
      Ik = "nesw",
      tk = /^meta\|([nesw]*)\|?(Stacked)?$/,
      Wk = ["nx", "px", "ny", "py", "nz", "pz"],
      Hk = [
        [-1, 0, 0],
        [1, 0, 0],
        [0, -1, 0],
        [0, 1, 0],
        [0, 0, -1],
        [0, 0, 1]
      ],
      vk = /^meta\|conn\|([a-z_]+)$/;

    function mk(kk, ek, Ck) {
      const Xk = new Set(kk.split("_").map((kk => {
        const [Xk, Sk, Tk] = Hk[Wk.indexOf(kk)];
        let [wk, ik] = [Xk, Tk];
        Ck && ([wk, ik] = [ik, wk]);
        for (let Ck = 0; Ck < ek; Ck++)[wk, ik] = [-ik, wk];
        return Hk.findIndex((kk => kk[0] === wk && kk[1] === Sk && kk[2] === ik))
      })));
      return Wk.filter(((kk, ek) => Xk.has(ek))).join("_")
    }
    const Ok = /^(meta\|rot\d(?:\|Up|\|Down)?)\|conn\|([a-z_]+)$/,
      gk = /(?:^| )Glass Pane$/,
      Nk = /^Patterned .+ Glass Pane$/,
      Bk = /^meta\|([xz])(?:\|([a-z_]+))?$/,
      Fk = /^meta\|arms\|([a-z_]+)(?:\|([xz]))?$/,
      ke = {
        x: "ny_py_nz_pz",
        z: "nx_px_ny_py"
      };

    function ee(kk) {
      const ek = kk.split("_").filter((kk => !kk.endsWith("y")));
      return 2 !== ek.length ? void 0 : ek[0][0] === ek[1][0] ? "z" : "x"
    }
    const Ce = function(kk) {
      const ek = new WeakMap;
      return (Ck, Xk) => {
        let Sk = ek.get(Ck);
        return void 0 === Sk && (Sk = kk(Ck, Xk), ek.set(Ck, Sk)), Sk
      }
    }((kk => new Xe(kk)));
    class Xe {
      constructor(kk) {
        this.blockMetadata = kk, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const ek = new Set(Object.keys(kk).map((ek => kk[ek].id)));
        ek.add(0), this.maxBlockId = Math.max(...ek)
      }
      static
      for (kk) {
        return Ce(kk)
      }
      getBlockIdMapping(kk, ek) {
        const Ck = this.getBlockIdMappingKey(kk, ek);
        let Xk = this.blockIdMappings.get(Ck);
        return void 0 === Xk && Ek.includes(kk) && (Xk = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, kk, ek), this.blockIdMappings.set(Ck, Xk)), Xk
      }
      turnBlockId(kk, ek, Ck) {
        return this.mapBlockId(this.blockMetadata[kk], ek, this.getRotationMapping(ek, Ck), Ck)
      }
      getBlockIdMappingKey(kk, ek) {
        return `r${kk}|m${Number(ek)}`
      }
      createBlockIdMapping(kk, ek, Ck, Xk) {
        const Sk = new Uint16Array(ek + 1),
          Tk = this.getRotationMapping(Ck, Xk);
        for (const wk in kk) {
          const ek = kk[wk];
          Sk[ek.id] = this.mapBlockId(ek, Ck, Tk, Xk)
        }
        return Sk
      }
      getRotationMapping(kk, ek) {
        const Ck = Math.round(kk / 90),
          Xk = new Uint8Array(4);
        for (let Sk = 0; Sk < 4; Sk++) Xk[Sk] = (4 + Sk - Ck) % 4;
        if (ek) {
          let kk = Xk[0];
          Xk[0] = Xk[1], Xk[1] = kk, kk = Xk[2], Xk[2] = Xk[3], Xk[3] = kk
        }
        return Xk
      }
      mapBlockId(kk, ek, Ck, Xk) {
        var Sk, Tk, wk, ik;
        const {
          blockMetadata: Gk
        } = this, Vk = Math.round(ek / 90), {
          id: Yk,
          meta: dk
        } = kk, {
          rot: uk,
          rootName: Kk,
          metaStr: Qk
        } = dk;
        let Jk;
        const [, Pk, xk] = null !== (Sk = tk.exec(Qk)) && void 0 !== Sk ? Sk : [], ck = !0 === (null === (Tk = Gk[Kk]) || void 0 === Tk ? void 0 : Tk.connectedTexture) ? null === (wk = vk.exec(Qk)) || void 0 === wk ? void 0 : wk[1] : void 0, Ak = !0 === (null === (ik = Gk[Kk]) || void 0 === ik ? void 0 : ik.connectedTexture) ? Ok.exec(Qk) : null;
        if (null !== Ak) {
          var yk, Uk, Rk;
          const [, kk, Sk] = Ak, Tk = `${Kk}|${kk}`, wk = Gk[Kk], ik = null !== (yk = Gk[Tk]) && void 0 !== yk ? yk : wk.rootMetaDesc === Tk ? wk : void 0, dk = void 0 === ik ? void 0 : Gk[this.mapBlockId(ik, ek, Ck, Xk)], uk = null === dk || void 0 === dk ? void 0 : dk.name;
          Jk = null !== (Uk = null === (Rk = Gk[`${void 0===uk||uk.includes("|meta|")?uk:`${uk}|meta|rot1`}|conn|${mk(Sk,Vk,Xk)}`]) || void 0 === Rk ? void 0 : Rk.id) && void 0 !== Uk ? Uk : Yk
        } else if (gk.test(Kk)) {
          var lk, pk;
          Jk = null !== (lk = null === (pk = Gk[function(kk, ek, Ck, Xk) {
            var Sk, Tk;
            const wk = kk => (Number(Xk) + Ck) % 2 === 0 ? kk : "x" === kk ? "z" : "x",
              [, ik, Gk] = null !== (Sk = Fk.exec(ek)) && void 0 !== Sk ? Sk : [];
            if (void 0 !== ik) {
              const ek = mk(ik, Ck, Xk),
                Sk = null !== Gk && void 0 !== Gk ? Gk : ee(ik),
                Tk = Sk && wk(Sk);
              return `${kk}|meta|arms|${ek}${Tk===ee(ek)?"":`|${Tk}`}`
            }
            const [, Vk = "z", Yk] = null !== (Tk = Bk.exec(ek)) && void 0 !== Tk ? Tk : [], dk = wk(Vk);
            if (Nk.test(kk)) return "z" === dk ? kk : `${kk}|meta|x`;
            const uk = null !== Yk && void 0 !== Yk ? Yk : ke[Vk],
              Kk = "none" === uk ? "" : mk(uk, Ck, Xk);
            return "z" === dk && Kk === ke.z ? kk : `${kk}|meta|${dk}|${""===Kk?"none":Kk}`
          }(Kk, Qk, Vk, Xk)]) || void 0 === pk ? void 0 : pk.id) && void 0 !== lk ? lk : Yk
        } else if (void 0 !== ck) {
          var nk, fk;
          Jk = null !== (nk = null === (fk = Gk[`${Kk}|meta|conn|${mk(ck,Vk,Xk)}`]) || void 0 === fk ? void 0 : fk.id) && void 0 !== nk ? nk : Yk
        } else if (void 0 !== Pk) {
          var Zk, ak;
          Jk = null !== (Zk = null === (ak = Gk[`${Kk}|meta|${[Ik.split("").filter(((kk,ek)=>Pk.split("").some((kk=>{const Ck=Ik.indexOf(kk);return((Xk?3-Ck:Ck)+Vk)%4===ek})))).join(""),xk].filter(Boolean).join("|")}`]) || void 0 === ak ? void 0 : ak.id) && void 0 !== Zk ? Zk : Yk
        } else if (null === uk) Jk = Yk;
        else {
          var qk, bk, rk;
          const kk = Ck[uk - 1] + 1;
          let ek = Qk.replace(`rot${uk}`, `rot${kk}`);
          Xk && dk.stairsCorner && (ek = ek.replace(/(Left|Right)$/, (kk => "Left" === kk ? "Right" : "Left"))), Xk && "Chest" === Kk && (ek = ek.replace(/\|(left|right)$/, ((kk, ek) => "left" === ek ? "|right" : "|left"))), Xk && "door" === (null === (qk = Gk[Kk]) || void 0 === qk ? void 0 : qk.model) && (ek = ek.endsWith("|right") ? ek.slice(0, -6) : `${ek}|right`);
          const Sk = sk.exec(ek);
          if (Xk && null !== Sk) {
            const kk = "lrud".split("").filter((kk => Sk[2].includes("l" === kk ? "r" : "r" === kk ? "l" : kk)));
            ek = `${Sk[1]}|${kk.join("")}`
          }
          const Tk = `${Kk}|${ek}`;
          if (Jk = null !== (bk = null === (rk = Gk[Tk]) || void 0 === rk ? void 0 : rk.id) && void 0 !== bk ? bk : null, null === Jk) {
            const kk = Gk[Kk];
            Jk = kk.rootMetaDesc === Tk ? kk.id : Yk
          }
        }
        return Jk
      }
    }

    function Se(kk, ek, Ck) {
      let {
        xRotationMappedOrigin: Xk,
        shouldSwapXZ: Sk
      } = Ck;
      const Tk = Sk ? ek : kk;
      return null === Xk ? Tk : Xk - Tk
    }

    function oe(kk, ek, Ck) {
      let {
        zRotationMappedOrigin: Xk,
        shouldSwapXZ: Sk
      } = Ck;
      const Tk = Sk ? kk : ek;
      return null === Xk ? Tk : Xk - Tk
    }
    const Te = {
        farm_hut: {
          size: [7, 7, 7],
          palette: ["Aspen Wood Planks", "Messy Stone", "Barkless Aspen Log", "Red Planks", "Glass", "Barkless Pine Log", "Maple Wood Planks", "Smooth Stone"],
          layers: ["....... .cbhbc. .bgggb. .bgggb. .bgggb. .cbbbc. .......", "....... .cd.dc. .d...d. .d...d. .d...d. .cdddc. .......", "....... .cd.dc. .d...d. .e...d. .d...d. .cdddc. .......", "aa...aa bfdadfb bd...db bd...db bd...db bfdddfb aa...aa", ".aa.aa. .bbdbb. .bb.bb. .bb.bb. .bb.bb. .bbdbb. .aa.aa.", "..aaa.. ..bbb.. ..bbb.. ..bbb.. ..bbb.. ..bbb.. ..aaa..", "...a... ...b... ...b... ...b... ...b... ...b... ...a..."]
        },
        rusticHome_tent: {
          size: [7, 6, 7],
          palette: ["Barkless Pine Log", "White Wool", "Pine Wood Planks"],
          layers: ["a..a..a b.....b b.....b b.....b b.....b b.....b a..a..a", "a..a..a b.....b b.....b b.....b b.....b b.....b a..a..a", "cc.a.cc b.....b b.....b b.....b b.....b b.....b cc.a.cc", ".ccacc. .b...b. .b...b. .b...b. .b...b. .b...b. .ccacc.", "..ccc.. ..b.b.. ..b.b.. ..b.b.. ..b.b.. ..b.b.. ..ccc..", "...c... ...b... ...b... ...b... ...b... ...b... ...c..."]
        },
        market_stand: {
          size: [7, 4, 4],
          palette: ["Barkless Pine Log", "Pine Wood Planks", "White Wool", "Green Wool"],
          layers: ["a.bbbba ....... ....... acdcdca", "a.....a ....... ....... acdcdca", "a.....a ....... ....... acdcdca", "bcdcdcb bcdcdcb bcdcdcb bcdcdcb"]
        },
        castle_wall: {
          size: [8, 7, 2],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks"],
          layers: ["aaaaaaaa aaaaaaaa", "bbbbbbbb bbbbbbbb", "bbbbbbbb bbbbbbbb", "bbbbbbbb bbbbbbbb", "cccccccc bbbbbbbb", "........ bbbbbbbb", "........ bb.bb.bb"]
        },
        farm_house: {
          size: [13, 10, 11],
          palette: ["Aspen Wood Planks", "Messy Stone", "Stone Bricks", "Smooth Stone", "Barkless Aspen Log", "Red Planks", "Maple Wood Planks", "Glass"],
          layers: ["............. .cbbdbbc..dcd .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .cbbbbbcccccd .............", "............. .dbb.bbd..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b........... .b.....b..... .dbbbbbd..... .............", "............. .eff.ffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f........... .f.....f..... .effhffe..... .............", "............. .effaffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....a..... .f.....f..... .effhffe..... .............", "............. .efffffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .effaffe..... .............", "aa.....aa.... beaaaaaeb.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... beaaaaaeb.... aa.....aa....", ".aa...aa..... .bfffffb..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .bfffffb..... .aa...aa.....", "..aa.aa...... ..bfffb...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..bfffb...... ..aa.aa......", "...aaa....... ...bfb....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...bfb....... ...aaa.......", "....a........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....a........"]
        },
        rusticHome_cabin: {
          size: [11, 10, 11],
          palette: ["Pine Wood Planks", "Messy Stone", "Barkless Pine Log", "Maple Wood Planks", "Glass"],
          layers: ["........... .cbbbcbbbc. .bdddddddb. .bdddddddb. .bdddddddb. .cdddddddc. .bdddddddb. .bdddddddb. .bdddddddb. .cbbbcbbbc. ...........", "........... .cb.bcbbbc. .b.......b. .b.......b. .b.......b. .c.......c. .b.......b. .b.......b. .b.......b. .cbbbcbbbc. ...........", "........... .cd.dcdedc. .d.......d. .d.......d. .d.......d. .c.......c. .d.......d. .d.......d. .d.......d. .cdedcdedc. ...........", "........... .cdddcdddc. .d.......d. .d.......d. .d.......d. .c.......c. .d.......d. .d.......d. .d.......d. .cdddcdddc. ...........", "aa.......aa baaaaaaaaab ba.......ab ba.......ab ba.......ab aa.......aa ba.......ab ba.......ab ba.......ab baaaaaaaaab aa.......aa", ".aa.....aa. .bdddcdddb. .b.......b. .b.......b. .b.......b. .a.......a. .b.......b. .b.......b. .b.......b. .bdddcdddb. .aa.....aa.", "..aa...aa.. ..bddcddb.. ..b.....b.. ..b.....b.. ..b.....b.. ..a.....a.. ..b.....b.. ..b.....b.. ..b.....b.. ..bddcddb.. ..aa...aa..", "...aa.aa... ...bdcdb... ...b...b... ...b...b... ...b...b... ...a...a... ...b...b... ...b...b... ...b...b... ...bdcdb... ...aa.aa...", "....aaa.... ....bcb.... ....b.b.... ....b.b.... ....b.b.... ....a.a.... ....b.b.... ....b.b.... ....b.b.... ....bcb.... ....aaa....", ".....a..... .....b..... .....b..... .....b..... .....b..... .....a..... .....b..... .....b..... .....b..... .....b..... .....a....."]
        },
        market_stall: {
          size: [11, 8, 9],
          palette: ["Pine Wood Planks", "Barkless Pine Log", "Messy Stone", "Maple Wood Planks", "Orange Planks", "White Wool", "Orange Wool"],
          layers: ["..bcccccb.. ..cdddddc.. ..cdddddc.. .bcdddddcb. .cdddddddc. .cdddddddc. .cdddddddc. .bcccccccb. ...........", "..b.....b.. ........... ........... .bdddddddb. .d.......d. .d......... .d.......d. .bdddddddb. ...........", "..b.....b.. ........... ........... .bd.....db. .d.......d. .d......... .d.......d. .bdddddddb. ...........", "..b.....b.. ........... ........... .bdaaaaadb. .d.......d. .d.......a. .d.......d. .bdddddddb. ...........", "..afgfgfa.. ..afgfgfa.. aeafgfgfaea abdddddddba .ddddddddd. .ddddddddd. .ddddddddd. abdddddddba aeeeeeeeeea", "........... ........... ........... aeeeeeeeeea ad.......da .d.......d. ad.......da aeeeeeeeeea ...........", "........... ........... ........... ........... aeeeeeeeeea ad.......da aeeeeeeeeea ........... ...........", "........... ........... ........... ........... ........... aeeeeeeeeea ........... ........... ..........."]
        },
        farm_barn: {
          size: [21, 13, 17],
          palette: ["Smooth Stone", "Stone Bricks", "Aspen Wood Planks", "Messy Stone", "Barkless Aspen Log", "Red Planks", "Glass", "Maple Wood Planks", "Maple Ladder|meta|rot3"],
          layers: ["..................... aba..bbbbbabbbbb..aba b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b aba..bbbbbbbbbbb..aba .....................", "..................... .....aaaaa.aaaaa..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a....i....a..... .....aaaaaaaaaaa..... .....................", "..................... .....effef.feffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....g.........g..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefcfeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....g.........g..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefffeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....c.........c..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefffeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....ecccccccccc..... .....f.........f..... .....f.........f..... .....f.........f..... .....eccccccccce..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "....cc.........cc.... ....deccecccecced.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....cecccccccccec.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....cecccccccccec.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhihhhhcd.... ....deccecccecced.... ....cc.........cc....", ".....c.........c..... .....dffefffeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d....i....d..... .....dffefffeffd..... .....c.........c.....", ".....c.........c..... .....dffefgfeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....dffefgfeffd..... .....c.........c.....", ".....cc.......cc..... .....dffefgfeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....dffefgfeffd..... .....cc.......cc.....", "......cc.....cc...... ......dfefcfefd...... ......d.......d...... ......d.......d...... ......d.......d...... ......d.......d...... ......c.......c...... ......d.......d...... ......d.......d...... ......d.......d...... ......c.......c...... ......d.......d...... ......d.......d...... ......d.......d...... ......d.......d...... ......dfefcfefd...... ......cc.....cc......", ".......ccc.ccc....... .......ddfffdd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......cc...cc....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......cc...cc....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......ddfffdd....... .......ccc.ccc.......", ".........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ccc........."]
        },
        rusticHome_house: {
          size: [17, 14, 15],
          palette: ["Pine Wood Planks", "Stone Bricks", "Smooth Stone", "Barkless Pine Log", "Maple Wood Planks", "Glass"],
          layers: ["................. .....cbbbbbc..... .....beeeeeb..... .....beeeeeb..... .cbbbbeeeeebbbbc. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .cbbbeeeeeeebbbc. .....beeeeeb..... .....beeeeeb..... .....cbbbbbc..... .................", "................. .....cbb.bbc..... .....b.....b..... .....b.....b..... .cbbbd.....dbbbc. .b.............b. .b.............b. .b.............b. .b.............b. .b.............b. .cbbbdeed..dbbbc. .....b.....b..... .....b.....b..... .....cbbbbbc..... .................", "................. .....dee.eed..... .....e.....e..... .....e.....e..... .defed.....defed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .defed..d..defed. .....eee...e..... .....eee...e..... .....deeeeed..... .................", "................. .....deeaeed..... .....e.....e..... .....e.....e..... .defed.....defed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .defed..d..defed. .....e..e..e..... .....e..e..e..... .....deeeeed..... .................", "................. .....deeeeed..... .....e.....e..... .....e.....e..... .deeed.....deeed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .deeed..d..deeed. .....e...eee..... .....e...eee..... .....deeeeed..... .................", "................. .....aaaaaaa..... .....aeeeeea..... aa...aeeeeea...aa baaaaaaaaaaaaaaab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baaaaaaadaaaaaaab aa...a.....a...aa .....a.....a..... .....aaaaaaa..... .................", "................. .....deeeeed..... .....e.....e..... .aa..e.....e..aa. .beeed.....deeeb. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .beeed..d..deeeb. .aa..e.....e..aa. .....e.....e..... .....deeeeed..... .................", "................. .....defefed..... .....e.....e..... ..aa.e.....e.aa.. ..beed.....deeb.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..beed.....deeb.. ..aa.e.....e.aa.. .....e.....e..... .....defefed..... .................", "................. .....deeeeed..... .....e.....e..... ...aae.....eaa... ...bed.....deb... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...bed.....deb... ...aae.....eaa... .....e.....e..... .....deeeeed..... .................", "....aa.....aa.... ....baaaaaaab.... ....ba.....ab.... ....aa.....aa.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....aa.....aa.... ....ba.....ab.... ....baaaaaaab.... ....aa.....aa....", ".....aa...aa..... .....beeeeeb..... .....b.....b..... .....a.....a..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....a.....a..... .....b.....b..... .....beeeeeb..... .....aa...aa.....", "......aa.aa...... ......beeeb...... ......b...b...... ......a...a...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......a...a...... ......b...b...... ......beeeb...... ......aa.aa......", ".......aaa....... .......beb....... .......b.b....... .......a.a....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......a.a....... .......b.b....... .......beb....... .......aaa.......", "........a........ ........b........ ........b........ ........a........ ........b........ ........b........ ........b........ ........b........ ........b........ ........b........ ........b........ ........a........ ........b........ ........b........ ........a........"]
        },
        market_shop: {
          size: [17, 16, 12],
          palette: ["Pine Wood Planks", "Smooth Stone", "Stone Bricks", "Barkless Pine Log", "Maple Wood Planks", "Blue Planks", "Glass", "White Wool", "Blue Wool", "Maple Ladder|meta|rot3"],
          layers: [".....bcccccb..... .....ccccccc..... .....ccccccc..... .....ccccccc..... .bcccbcccccbcccb. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ccccbcccccbcccb. .................", ".....d.....d..... ................. ................. ................. .bc.cbcccccbc.cb. .c.............c. .c.............c. .c.............c. .c.............c. .c.......j.....c. .bcccbcccccbcccb. .................", ".....d.....d..... ................. ................. ................. .de.ed.....de.ed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .degedeeeeedeged. .................", ".....d.....d..... ................. ................. ................. .deaedaaaaadeaed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .deaedeeeeedeaed. .................", ".....ahihiha..... .....ahihiha..... .....ahihiha..... .....ahihiha..... .deeedeeeeedeeed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .deeedeeeeedeeed. .................", "................. ................. ................. afffffffffffffffa aaaaaaaaaaaaaaaaa .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeejeaeeea. aaaaaaaaaaaaaaaaa affffa.....affffa", "................. ................. ................. ................. affffdeeeeedffffa ae...e.....e...ea .e...e.....e...e. .e...e.....e...e. .e...e.....e...e. ae...e...j.e...ea affffdeeeeedffffa .................", "................. ................. ................. ................. .....degeged..... affffe.....effffa ae...e.....e...ea .e...e.....e...e. ae...e.....e...ea affffe.....effffa .....degeged..... .................", "................. ................. ................. ................. .....degeged..... .....e.....e..... affffe.....effffa ae...e.....e...ea affffe.....effffa .....e.....e..... .....degeged..... .................", "................. ................. ................. ................. .....deaeaed..... .....e.....e..... .....e.....e..... affffe.....effffa .....e.....e..... .....e.....e..... .....deaeaed..... .................", "................. ................. ................. ................. .....deeeeed..... .....e.....e..... .....e.....e..... .....e.....e..... .....e.....e..... .....e.....e..... .....deeeeed..... .................", "................. ................. ................. ....aa.....aa.... ....faaaaaaaf.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....faaaaaaaf.... ....aa.....aa....", "................. ................. ................. .....aa...aa..... .....feeeeef..... .....f.....f..... .....f.....f..... .....f.....f..... .....f.....f..... .....f.....f..... .....feeeeef..... .....aa...aa.....", "................. ................. ................. ......aa.aa...... ......feeef...... ......f...f...... ......f...f...... ......f...f...... ......f...f...... ......f...f...... ......feeef...... ......aa.aa......", "................. ................. ................. .......aaa....... .......fef....... .......f.f....... .......f.f....... .......f.f....... .......f.f....... .......f.f....... .......fef....... .......aaa.......", "................. ................. ................. ........a........ ........f........ ........f........ ........f........ ........f........ ........f........ ........f........ ........f........ ........a........"]
        },
        castle_gate: {
          size: [17, 11, 5],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks", "Maple Ladder|meta|rot3"],
          layers: ["...aaa.....aaa... .d.a.a.....a.a.d. aaaa.a.....a.aaaa aaaa.a.....a.aaaa ...aaa.....aaa...", "...bbb.....bbb... .d.b.b.....b.b.d. bbbb.b.....b.bbbb bbbb.b.....b.bbbb ...bbb.....bbb...", "...abb.....bba... .d.b.b.....b.b.d. bbbb.b.....b.bbbb bbbb.b.....b.bbbb ...abb.....bba...", "...bbbb...bbbb... .d.b.bc...cb.b.d. bbbb.bc...cb.bbbb bbbb.bc...cb.bbbb ...bbbb...bbbb...", "...abbbbbbbbba... .d.bcccccccccb.d. ccccccccccccccccc bbbbcccccccccbbbb ...abbbbbbbbba...", "...bbabbabbabb... ...b.........b... ................. bbbb.........bbbb ...bbabbabbabb...", "...ab.bb.bb.ba... ...b.........b... ................. bb.b.........b.bb ...ab.bb.bb.ba...", "...bbabbabbabb... ...b.........b... ...a.........a... ...b.........b... ...bbabbabbabb...", "...abbbbbbbbba... ...bcccccccccb... ...bcccccccccb... ...bcccccccccb... ...abbbbbbbbba...", "...bbbbbbbbbbb... ...b.........b... ...b.........b... ...b.........b... ...bbbbbbbbbbb...", "...ab.bb.bb.ba... ...b.........b... ................. ...b.........b... ...ab.bb.bb.ba..."]
        },
        castle_tower: {
          size: [9, 20, 9],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks", "Barkless Pine Log", "Red Wool", "Maple Ladder|meta|rot3"],
          layers: ["aaaaaaaaa accccccca accccccca accccccca accccccca accccccca accccccca accccccca aaaaaaaaa", "bbbb.bbbb b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b bbbbbbbbb", "abbb.bbba b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b abbbbbbba", "bbbbabbbb b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b bbbbbbbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbb.bbba b.......b b.......b b.......b ......... b.......b b.......b b.....f.b abbb.bbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbb.bbba b.......b b.......b b.......b ......... b.......b b.......b b.....f.b abbb.bbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbbbbbb b.......b b.......b b.......b b...d...b b.......b b.......b b.......b bbbbbbbbb", "ab.bbb.ba b.......b ......... b.......b b...d...b b.......b ......... b.......b ab.bbb.ba", "......... ......... ......... ......... ....d.... ......... ......... ......... .........", "......... ......... ......... ......... ....d.... ......... ......... ......... .........", "......... ......... ......... ......... ....deee. ......... ......... ......... .........", "......... ......... ......... ......... ....deee. ......... ......... ......... .........", "......... ......... ......... ......... ....a.... ......... ......... ......... ........."]
        }
      },
      we = new Map;

    function ie(kk, ek) {
      const Ck = `${kk}|${ek}`;
      let Xk = we.get(Ck);
      if (void 0 === Xk) {
        const {
          size: Sk,
          palette: Tk,
          layers: wk
        } = Te[kk], ik = 90 === ek || 270 === ek, [Gk, Vk] = ik ? [Sk[2], Sk[0]] : [Sk[0], Sk[2]], Yk = function(kk, ek, Ck) {
          let Xk = null,
            Sk = null,
            Tk = !1;
          switch (kk) {
            case 0:
              break;
            case 90:
              Xk = ek - 1, Tk = !0;
              break;
            case 180:
              Xk = ek - 1, Sk = Ck - 1;
              break;
            case 270:
              Sk = Ck - 1, Tk = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${kk}`)
          }
          return {
            xRotationMappedOrigin: Xk,
            zRotationMappedOrigin: Sk,
            shouldSwapXZ: Tk
          }
        }(ek, Gk, Vk), dk = Xe.for(Dk.h), uk = Tk.map((kk => (0, Dk.f)(dk.turnBlockId((0, Dk.k)(kk), ek, !1)))), Kk = [];
        wk.forEach(((kk, ek) => {
          kk.split(" ").forEach(((kk, Ck) => {
            for (let Xk = 0; Xk < kk.length; Xk++)
              if ("." !== kk[Xk]) {
                const Sk = [Se(Xk, Ck, Yk), ek, oe(Xk, Ck, Yk)];
                Kk.push({
                  offset: Sk,
                  block: uk[kk.charCodeAt(Xk) - "a".charCodeAt(0)]
                })
              }
          }))
        })), Xk = {
          size: [Gk, Sk[1], Vk],
          cells: Kk
        }, we.set(Ck, Xk)
      }
      return Xk
    }
    const Ge = "plotsBuildProgressChanged",
      Ve = new Map;

    function Ye(kk, ek, Ck) {
      let Xk = 0,
        Sk = 0;
      return function(kk) {
        let ek = Ve.get(kk);
        if (void 0 === ek) {
          const Xk = [];
          for (const {
              offset: ek
            }
            of ie(kk, 0).cells) {
            var Ck;
            Xk[ek[1]] = (null !== (Ck = Xk[ek[1]]) && void 0 !== Ck ? Ck : 0) + 1
          }
          ek = Xk, Ve.set(kk, ek)
        }
        return ek
      }(kk).forEach(((kk, Ck) => {
        Xk += kk, Ck > ek && (Sk += kk)
      })), {
        id: kk,
        filled: Xk - Sk - Ck,
        total: Xk
      }
    }
    class de {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(kk) {
        this.shown = kk, this.topOpen = 0, null === kk && this.Xd(null)
      }
      update(kk, ek, Ck) {
        const Xk = this.shown;
        null !== Xk && (kk >= ek && (this.topOpen = Ck), this.Xd(Ye(Xk.id, ek - Xk.y, kk >= ek ? Ck : this.topOpen + Ck)))
      }
      Xd(kk) {
        const ek = this.progress;
        (null === kk || void 0 === kk ? void 0 : kk.id) === (null === ek || void 0 === ek ? void 0 : ek.id) && (null === kk || void 0 === kk ? void 0 : kk.filled) === (null === ek || void 0 === ek ? void 0 : ek.filled) && (null === kk || void 0 === kk ? void 0 : kk.total) === (null === ek || void 0 === ek ? void 0 : ek.total) || (this.progress = kk, lk.k.Xd(Ge, kk, !0))
      }
    }
    const ue = "plotsPlotChanged",
      Ke = "plotsGuideChanged",
      Qe = "plotsGuideDone";
    class Je {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(kk) {
        this.plot = kk, lk.k.Xd(ue, kk, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(kk) {
        this.guide = kk, lk.k.Xd(Ke, kk, !0)
      }
      receiveGuideDone() {
        lk.k.Xd(Qe, void 0, !0)
      }
    }
    var Pe = Ck(1596),
      xe = Ck(66687),
      ce = Ck(39864),
      Ae = Ck(2036);

    function ye(kk) {
      let {
        onSkip: ek,
        className: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Yk.D)();
      return (0, Lk.jsx)("button", {
        type: "button",
        className: uk()("PlotsGuideSkipButton", Ck),
        ...(0, Ae.f)(ek, "pointerup"),
        children: Xk("tutorial:skip")
      })
    }

    function Ue(kk) {
      let {
        target: ek,
        placement: Ck,
        spotlight: Xk = null,
        children: Sk
      } = kk;
      const {
        t: wk
      } = (0, Yk.D)(), ik = (0, Tk.useRef)(ek);
      return ik.current = ek, (0, Pe.n)("popup", ik, null === Xk ? null : Xk.onSkip, null !== Xk, null, "controller:menusSkipTutorial"), (0, Lk.jsxs)(ce.f, {
        target: ek,
        placement: Ck,
        className: uk()("PlotsGuideBubble", {
          Passive: null === Xk
        }),
        spotlight: null !== Xk,
        spotlightMargin: 30,
        children: [(0, Lk.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, Lk.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: xe,
            alt: "",
            draggable: !1
          }), (0, Lk.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: wk("plotsGame:maverickName")
          }), null !== Xk && (0, Lk.jsx)(ye, {
            onSkip: Xk.onSkip
          })]
        }), (0, Lk.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: Sk
        })]
      })
    }

    function Re(kk) {
      let {
        className: ek,
        icon: Ck,
        title: Xk,
        children: Sk
      } = kk;
      return (0, Lk.jsxs)("div", {
        className: uk()("PlotsCard", ek),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, Lk.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, Lk.jsx)(Pk.c, {
            name: Ck
          })
        }), (0, Lk.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, Lk.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: Xk
          }), Sk]
        })]
      })
    }

    function le(kk) {
      let {
        progress: ek,
        goal: Ck
      } = kk;
      const Xk = Math.min(ek, Ck);
      return (0, Lk.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, Lk.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Ck,
          "aria-valuenow": Xk,
          children: (0, Lk.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${Xk/Ck})`
            }
          })
        }), (0, Lk.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [Xk, "/", Ck]
        })]
      })
    }

    function pe(kk) {
      let {
        progress: ek,
        guide: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Yk.D)(), {
        isTouchScreen: Sk
      } = (0, ik.r)(["isTouchScreen"]), Tk = ek.filled < 5;
      return (0, Lk.jsxs)(Lk.Fragment, {
        children: [(Tk || ek.total - ek.filled <= 5) && (0, Lk.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, Lk.jsx)("div", {
            ref: Ck.bindHand,
            className: "PlotsGuideHand",
            children: (0, Lk.jsx)(Pk.c, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, Lk.jsx)(Jk.f, {
          placement: "bottom",
          children: (0, Lk.jsxs)(Re, {
            icon: "hammer",
            title: Xk(Zk(ek.id).displayName.translationKey),
            children: [Tk && (0, Lk.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: Sk ? Xk("plotsGame:guideBuildTouch") : ne(Xk)
            }), (0, Lk.jsx)(le, {
              progress: ek.filled,
              goal: ek.total
            })]
          })
        })]
      })
    }

    function ne(kk) {
      const ek = Vk.t["alt-fire"][0];
      return "Mouse3" === ek ? kk("plotsGame:guideBuildRightClick") : kk("plotsGame:guideBuildKeys", {
        key: (0, Vk.l)(ek)
      })
    }

    function fe() {
      return (0, Lk.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, Lk.jsx)(Pk.c, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var Ze = Ck(1369),
      ae = Ck(1386),
      qe = Ck(1627),
      be = Ck(6002),
      re = Ck(46041),
      Me = Ck(10593);
    const je = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var Le = Ck(10606),
      ze = Ck(66150),
      he = Ck(10602);
    const De = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function Ee(kk) {
      let [ek, Ck] = kk;
      return [-Ck, ek]
    }

    function se(kk, ek) {
      return kk[0] === ek[0] && kk[1] === ek[1]
    }

    function Ie(kk, ek) {
      return kk[0] * ek[0] + kk[1] * ek[1] === 0
    }
    const te = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var We = Ck(10639);

    function He(kk, ek, Ck, Xk, Sk) {
      return ek < We.j || ek >= We.j + We.n || Math.floor(kk / We.s) === Math.floor(Xk / We.s) && Math.floor(Ck / We.s) === Math.floor(Sk / We.s)
    }
    const ve = "Splitter",
      me = "Sorting Gate",
      Oe = new Set(We.H),
      ge = new Set([...We.H, "Belt Loader", "Fast Loader", me]),
      Ne = new Set(We.r),
      Be = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function Fe(kk) {
      var ek, Ck;
      return null !== (ek = null === (Ck = Dk.h[kk]) || void 0 === Ck ? void 0 : Ck.meta.rootName) && void 0 !== ek ? ek : ""
    }

    function kC(kk) {
      return Fe(kk) === We.e && (0, We.P)(Dk.h[kk].name)
    }
    var eC = Ck(10595),
      CC = Ck(10622);
    const XC = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function SC(kk) {
      var ek, Ck;
      const Xk = null === (ek = Dk.h[kk]) || void 0 === ek ? void 0 : ek.meta;
      return (null === Xk || void 0 === Xk ? void 0 : Xk.rootName) !== CC.n ? null : {
        rot: null !== (Ck = Xk.rot) && void 0 !== Ck ? Ck : 1,
        half: (0, CC.h)(Xk.rootName, Xk.metaStr)
      }
    }

    function oC(kk, ek, Ck, Xk) {
      return SC(kk(ek, Ck, Xk))
    }

    function TC(kk, ek) {
      return null !== ek ? (0, CC.e)(CC.n, kk, ek) : 1 === kk ? CC.n : `${CC.n}|meta|rot${kk}`
    }

    function wC(kk, ek, Ck, Xk, Sk) {
      let {
        rot: Tk,
        half: wk
      } = Sk;
      const [ik, Gk] = (0, CC.j)(Tk, wk), Vk = oC(kk, ek + ik, Ck, Xk + Gk);
      return null !== Vk && Vk.rot === Tk && Vk.half === CC.o[wk]
    }

    function iC(kk, ek, Ck, Xk, Sk) {
      return null === Sk.half || !wC(kk, ek, Ck, Xk, Sk)
    }
    var GC = Ck(10657),
      VC = Ck(66139),
      YC = Ck(10665);
    const dC = [0, 1, 4, 5];

    function uC(kk, ek, Ck, Xk) {
      return 0 !== ek && (Ck ? function(kk, ek) {
        return ek === YC.n || void 0 === (0, VC.u)(kk) || (0, VC.g)(kk) === (0, YC.M)(ek)
      }(kk, ek) : !Xk || void 0 === (0, VC.u)(kk) || ek === YC.n)
    }

    function KC(kk, ek, Ck, Xk, Sk, Tk) {
      let wk = 0;
      for (const ik of dC) {
        const [Gk, Vk, Yk] = GC.j[ik], dk = kk(ek + Gk, Ck + Vk, Xk + Yk), uk = (0, VC.j)(dk);
        if (0 === uk || (0, VC.m)(dk) !== Sk) continue;
        const Kk = 1 << (1 ^ ik),
          Qk = uk === YC.n ? (0, VC.l)(dk) : (0, YC.J)(uk, 0),
          Jk = uk === YC.n || void 0 === (0, VC.u)(dk) || 0 !== ((0, VC.g)(dk) & Kk),
          Pk = uk !== YC.n || 0 !== (Tk & 1 << ik);
        Qk & Kk && Jk && Pk && (wk |= 1 << ik)
      }
      return wk
    }

    function QC(kk, ek, Ck, Xk) {
      return kk.find((kk => {
        let {
          pos: Sk
        } = kk;
        return Sk[0] === ek && Sk[1] === Ck && Sk[2] === Xk
      }))
    }

    function JC(kk, ek, Ck, Xk, Sk) {
      const Tk = (0, VC.g)(Sk),
        wk = (0, VC.h)(Sk);
      if ((Tk & wk) === wk) return Sk;
      let ik = Tk;
      return GC.j.forEach(((Tk, Gk) => {
        let [Vk, Yk, dk] = Tk;
        if (0 === (ik & wk & 1 << Gk)) return;
        const uk = kk(ek + Vk, Ck + Yk, Xk + dk);
        (0, VC.C)(uk, Sk) || function(kk, ek, Ck) {
          const Xk = (0, VC.m)(kk);
          return 0 === (YC.r & 1 << Ck) && void 0 !== Xk && (0, VC.m)(ek) === Xk && 0 !== ((0, VC.l)(ek) & 1 << (0, GC.r)(Ck))
        }(Sk, uk, Gk) || (ik &= ~(1 << Gk))
      })), ik === Tk ? Sk : (0, VC.y)(Sk, ik)
    }
    var PC = Ck(66395),
      xC = Ck(6840);

    function cC(kk) {
      const ek = Dk.h[kk];
      if (void 0 === ek || 0 === kk) return null;
      const {
        rootName: Ck,
        rot: Xk,
        open: Sk,
        metaStr: Tk
      } = ek.meta;
      return "door" !== Dk.h[Ck].model || Ck.startsWith("_") || null === Xk || null === Sk ? null : {
        root: Ck,
        rot: Xk,
        open: Sk,
        hingeRight: (0, xC.f)(Tk)
      }
    }

    function AC(kk) {
      let {
        root: ek,
        rot: Ck,
        open: Xk,
        hingeRight: Sk
      } = kk;
      return Sk ? (0, Dk.k)((0, xC.l)(ek, Ck, Xk)) : 1 !== Ck || Xk ? (0, Dk.k)(`${ek}|meta|rot${Ck}|${Xk?"open":"closed"}`) : (0, Dk.k)(ek)
    }
    const yC = [new class {
      constructor() {
        this.reshapeOffsets = te
      }
      handles(kk) {
        var ek;
        return "Stairs" === (null === (ek = Dk.h[kk]) || void 0 === ek ? void 0 : ek.model)
      }
      affects(kk) {
        return this.handles(kk)
      }
      shape(kk, ek, Ck, Xk, Sk) {
        const Tk = this.stairsOf(Sk),
          wk = this.cornerAt(kk, ek, Ck, Xk, Tk),
          ik = Tk.half === he.d.top ? "top" : "bot";
        return (0, Dk.k)(`${Dk.h[Sk].meta.rootName}|meta|rot${Tk.rot}|${ik}${null===wk?"":`|${wk}`}`)
      }
      stairsOf(kk) {
        const {
          rot: ek,
          halfblockPlacement: Ck
        } = Dk.h[kk].meta;
        return {
          rot: ek,
          half: Ck
        }
      }
      stairsAt(kk, ek, Ck, Xk) {
        const Sk = kk(ek, Ck, Xk);
        return this.handles(Sk) ? this.stairsOf(Sk) : null
      }
      cornerAt(kk, ek, Ck, Xk, Sk) {
        let {
          rot: Tk,
          half: wk
        } = Sk;
        const ik = De[Tk],
          Gk = Sk => {
            let [ik, Gk] = Sk;
            const Vk = this.stairsAt(kk, ek + ik, Ck, Xk + Gk);
            return null !== Vk && Vk.rot === Tk && Vk.half === wk
          },
          Vk = this.stairsAt(kk, ek + ik[0], Ck, Xk + ik[1]);
        if (null !== Vk && Vk.half === wk) {
          const kk = De[Vk.rot];
          if (Ie(ik, kk) && !Gk([-kk[0], -kk[1]])) return se(kk, Ee(ik)) ? "outerLeft" : "outerRight"
        }
        const Yk = this.stairsAt(kk, ek - ik[0], Ck, Xk - ik[1]);
        if (null !== Yk && Yk.half === wk) {
          const kk = De[Yk.rot];
          if (Ie(ik, kk) && !Gk(kk)) return se(kk, Ee(ik)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = je, this.rootIds = new Set(Me.k.map((kk => (0, Dk.k)(kk))))
      }
      handles(kk) {
        var ek;
        const Ck = null === (ek = Dk.h[kk]) || void 0 === ek ? void 0 : ek.meta;
        return void 0 !== Ck && this.rootIds.has(Ck.rootId)
      }
      affects(kk) {
        return this.handles(kk)
      }
      placedBy(kk) {
        return Dk.h[kk].meta.rootName === Me.p ? null : Me.p
      }
      shape(kk, ek, Ck, Xk, Sk) {
        const {
          rootId: Tk,
          rootName: wk,
          rot: ik
        } = Dk.h[Sk].meta;
        let Gk = 0;
        return Me.v[ik].forEach(((Sk, wk) => {
          var Vk;
          let [Yk, dk, uk] = Sk;
          const Kk = null === (Vk = Dk.h[kk(ek + Yk, Ck + dk, Xk + uk)]) || void 0 === Vk ? void 0 : Vk.meta;
          (null === Kk || void 0 === Kk ? void 0 : Kk.rootId) === Tk && Kk.rot === ik && (Gk |= 1 << wk)
        })), (0, Dk.k)((0, Me.g)(wk, ik, Gk))
      }
    }, ...Le.e.map((kk => new ze.d(kk))), new class {
      constructor() {
        this.reshapeOffsets = Be
      }
      handles(kk) {
        const ek = Fe(kk);
        return Oe.has(ek) || ek === We.e
      }
      affects(kk) {
        const ek = Fe(kk);
        return ge.has(ek) || Ne.has(ek) || ek === ve || ek === We.e || void 0 !== We.b[ek]
      }
      shape(kk, ek, Ck, Xk, Sk, Tk) {
        const {
          rootName: wk,
          rot: ik
        } = Dk.h[Sk].meta;
        return wk === We.e ? Tk ? Sk : function(kk, ek, Ck, Xk, Sk) {
          const [Tk, wk] = We.d[Sk - 1];
          for (let ik = 1; ik <= We.D; ik++) {
            const [Gk, Vk] = [ek - Tk * ik, Xk - wk * ik], Yk = kk(Gk, Ck, Vk);
            if (Fe(Yk) === We.e && Dk.h[Yk].meta.rot === Sk && He(ek, Ck, Xk, Gk, Vk)) return (0, Dk.k)((0, We.W)(Sk, !kC(Yk)))
          }
          return (0, Dk.k)((0, We.W)(Sk, !1))
        }(kk, ek, Ck, Xk, ik) : (0, Dk.k)((0, We.J)(wk, ik, function(kk, ek, Ck, Xk, Sk) {
          const [Tk, wk] = We.d[Sk - 1], ik = (Sk, Tk) => function(kk, ek, Ck) {
            var Xk;
            const Sk = null === (Xk = Dk.h[kk]) || void 0 === Xk ? void 0 : Xk.meta;
            if (!Sk) return !1;
            const Tk = Sk.rootName,
              wk = ge.has(Tk) || kC(kk);
            if (!wk && !Ne.has(Tk) && Tk !== ve) return !1;
            const [ik, Gk] = We.d[Sk.rot - 1];
            if (wk && ik === -ek && Gk === -Ck) return !0;
            if (Ne.has(Tk)) return ik === ek && Gk === Ck;
            const Vk = Dk.h[kk].name;
            return (Tk === ve ? (0, We.T)(Vk, ik, Gk) : Tk === me ? [(0, We.L)(Vk, ik, Gk)] : []).some((kk => {
              let [Xk, Sk] = kk;
              return Xk === -ek && Sk === -Ck
            }))
          }(kk(ek + Sk, Ck, Xk + Tk), Sk, Tk), Gk = kk(ek - Tk, Ck, Xk - wk), Vk = Fe(Gk) === ve && Dk.h[Gk].meta.rot === Sk, Yk = 1 === We.b[Fe(kk(ek, Ck - 1, Xk))] || -1 === We.b[Fe(kk(ek, Ck + 1, Xk))];
          if (Yk || Vk || ik(-Tk, -wk)) return null;
          const dk = ik(-wk, Tk),
            uk = ik(wk, -Tk);
          if (dk === uk) return null;
          return dk ? "turnLeft" : "turnRight"
        }(kk, ek, Ck, Xk, ik)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = XC, this.rootId = (0, Dk.k)(CC.n)
      }
      handles(kk) {
        var ek;
        return (null === (ek = Dk.h[kk]) || void 0 === ek ? void 0 : ek.meta.rootId) === this.rootId
      }
      affects(kk) {
        return this.handles(kk)
      }
      shape(kk, ek, Ck, Xk, Sk, Tk, wk) {
        const ik = SC(Sk);
        return Tk ? (0, Dk.k)(TC(ik.rot, this.reshapedHalf(kk, ek, Ck, Xk, ik))) : (0, Dk.k)(TC(ik.rot, wk ? null : this.placedHalf(kk, ek, Ck, Xk, ik.rot)))
      }
      placedHalf(kk, ek, Ck, Xk, Sk) {
        const [Tk, wk] = eC.c[Sk];
        for (const [ik, Gk] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const Vk = ek + Gk * Tk,
            Yk = Xk + Gk * wk,
            dk = oC(kk, Vk, Ck, Yk);
          if (null !== dk && dk.rot === Sk && iC(kk, Vk, Ck, Yk, dk)) return ik
        }
        return null
      }
      reshapedHalf(kk, ek, Ck, Xk, Sk) {
        if (null !== Sk.half && wC(kk, ek, Ck, Xk, Sk)) return Sk.half;
        for (const Tk of ["right", "left"]) {
          const [wk, ik] = (0, CC.j)(Sk.rot, Tk), Gk = oC(kk, ek + wk, Ck, Xk + ik);
          if (null !== Gk && Gk.rot === Sk.rot && Gk.half === CC.o[Tk]) return Tk
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = GC.j
      }
      handles(kk) {
        return void 0 !== (0, VC.u)(kk) || 0 !== (0, VC.j)(kk)
      }
      affects(kk) {
        return this.handles(kk)
      }
      shape(kk, ek, Ck, Xk, Sk, Tk, wk, ik) {
        if (uC(Sk, (0, VC.j)(Sk), Tk, wk)) return Tk && void 0 !== ik && ! function(kk, ek, Ck, Xk) {
          return kk.some((kk => {
            let {
              pos: [Sk, Tk, wk]
            } = kk;
            return Tk === Ck && Math.abs(Sk - ek) + Math.abs(wk - Xk) <= 1
          }))
        }(ik, ek, Ck, Xk) ? Sk : this.standingPane(kk, ek, Ck, Xk, Sk, Tk, ik);
        if (Tk) return JC(kk, ek, Ck, Xk, Sk);
        const Gk = (0, VC.e)(Sk);
        return (0, VC.y)(Sk, wk ? Gk : Gk | (0, VC.h)(Sk))
      }
      standingPane(kk, ek, Ck, Xk, Sk, Tk, wk) {
        const ik = (0, VC.m)(Sk);
        if (void 0 === ik) return Sk;
        const Gk = void 0 === (0, VC.u)(Sk),
          Vk = (0, VC.j)(Sk),
          Yk = 0 === Vk ? 0 : Vk === YC.n ? (0, VC.l)(Sk) : (0, YC.J)(Vk, 0),
          dk = Tk && void 0 !== wk && !Gk ? function(kk, ek, Ck, Xk, Sk, Tk, wk, ik) {
            const Gk = (0, VC.q)(Sk),
              Vk = void 0 === Gk ? 0 : (0, YC.J)(Gk, 0);
            if (0 === Vk || (wk & Vk) !== Vk || void 0 !== QC(ik, ek, Ck, Xk)) return 0;
            const Yk = KC(((ek, Ck, Xk) => {
              var Sk, Tk;
              return null !== (Sk = null === (Tk = QC(ik, ek, Ck, Xk)) || void 0 === Tk ? void 0 : Tk.fromBlock) && void 0 !== Sk ? Sk : kk(ek, Ck, Xk)
            }), ek, Ck, Xk, Tk, wk);
            return (Yk & Vk) === Vk ? Yk & ~wk : 0
          }(kk, ek, Ck, Xk, Sk, ik, Yk, wk) : 0,
          uk = KC(kk, ek, Ck, Xk, ik, Yk) & ~dk,
          {
            kind: Kk,
            arms: Qk,
            sheet: Jk
          } = (0, YC.U)((0, VC.q)(Sk), uk, function(kk) {
            return (0, VC.j)(kk) === YC.n ? (0, VC.l)(kk) : 0
          }(Sk), function(kk, ek, Ck, Xk, Sk) {
            let Tk = 0;
            for (const wk of dC) {
              if (0 === (Sk & 1 << wk)) continue;
              const [ik, Gk, Vk] = GC.j[wk], Yk = kk(ek + ik, Ck + Gk, Xk + Vk), dk = (0, VC.j)(Yk);
              0 !== dk && (0 === ((dk === YC.n ? (0, VC.l)(Yk) : (0, YC.J)(dk, 0)) & 1 << (1 ^ wk)) && (Tk |= 1 << wk))
            }
            return Tk
          }(kk, ek, Ck, Xk, Yk)),
          Pk = Gk ? 0 : Tk ? (0, VC.g)(Sk) & YC.r : YC.r;
        if (Kk === YC.n) return (0, VC.s)(ik, Kk, Qk | Pk, Jk);
        const xk = 0 !== dk && Kk === (0, VC.q)(Sk) ? Qk & uk : Qk;
        return (0, VC.s)(ik, Kk, Gk ? 0 : xk | Pk)
      }
    }, new PC.d, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(kk) {
        return null !== cC(kk)
      }
      affects() {
        return !1
      }
      shape(kk, ek, Ck, Xk, Sk, Tk, wk) {
        const ik = cC(Sk);
        if (Tk || null === ik) return Sk;
        const [Gk, Vk] = eC.c[ik.rot], Yk = cC(kk(ek + Gk, Ck, Xk + Vk)), dk = !wk && null !== Yk && Yk.root === ik.root && Yk.rot === ik.rot && !Yk.hingeRight;
        return AC({
          ...ik,
          hingeRight: dk
        })
      }
    }];

    function UC(kk) {
      for (const Xk of yC) {
        var ek, Ck;
        if (Xk.handles(kk)) return null !== (ek = null === (Ck = Xk.placedBy) || void 0 === Ck ? void 0 : Ck.call(Xk, kk)) && void 0 !== ek ? ek : null
      }
      return null
    }
    const RC = ["Chest", "Loot Chest", "Moonstone Chest"],
      lC = [{
        name: "Workbench",
        exactMatch: !0
      }, {
        name: "Furnace",
        exactMatch: !0
      }, {
        name: "Artisan Bench",
        exactMatch: !0
      }, {
        name: "Potion Table",
        exactMatch: !0
      }, {
        name: "Salvaging Table",
        exactMatch: !0
      }, {
        name: "Enchanting Table",
        exactMatch: !1
      }];

    function pC(kk) {
      return lC.find((ek => ek.exactMatch ? kk === ek.name : kk.includes(ek.name)))
    }
    var nC = Ck(43349),
      fC = Ck(156),
      ZC = Ck(54915);
    const aC = new Map([
        ["Aspen Wood Planks", [.78, .706, .502]],
        ["Barkless Aspen Log", [.792, .718, .518]],
        ["Barkless Pine Log", [.49, .353, .275]],
        ["Blue Planks", [.247, .267, .588]],
        ["Blue Wool", [.227, .267, .651]],
        ["Glass", [.702, .902, .882]],
        ["Green Wool", [.373, .467, .125]],
        ["Maple Ladder", [.612, .471, .29]],
        ["Maple Wood Planks", [.682, .561, .353]],
        ["Messy Stone", [.557, .58, .608]],
        ["Orange Planks", [.949, .549, .231]],
        ["Orange Wool", [.988, .522, .129]],
        ["Pine Wood Planks", [.475, .341, .263]],
        ["Red Planks", [.608, .2, .184]],
        ["Red Wool", [.69, .173, .145]],
        ["Smooth Stone", [.627, .651, .678]],
        ["Stone Bricks", [.522, .545, .573]],
        ["White Wool", [.98, .98, .98]]
      ]),
      qC = [...nC.c.blockRemoveActionRoots, ...RC, ...Me.k, "Board", "Code Block", "Custom Lobby Block"],
      bC = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full|Lit)$/;
    let rC = null;

    function MC() {
      return rC ??= function() {
        const kk = jC(),
          ek = Math.max(...kk.map((kk => Dk.h[kk].id))) + 1,
          Ck = new Int32Array(ek),
          Xk = new Int32Array(ek),
          Sk = new Uint8Array(ek).fill(1),
          Tk = new Uint8Array(ek),
          wk = new Uint8Array(ek),
          ik = new Array(ek).fill("Air"),
          Gk = new Map,
          Vk = kk => {
            let ek = Gk.get(kk);
            return void 0 === ek && (ek = Gk.size + 1, Gk.set(kk, ek)), ek
          },
          Yk = new Set(qC);
        for (const uk of kk) {
          var dk;
          const {
            id: kk,
            meta: ek,
            altActionable: Gk,
            canBePlacedOver: Kk
          } = Dk.h[uk];
          Ck[kk] = Vk(LC(uk));
          const Qk = ek.stairsCorner;
          if (null === Qk) Xk[kk] = Ck[kk];
          else {
            const Ck = Qk.endsWith("Right");
            Xk[kk] = Vk(`${ek.rootName}|rot${Ck?ek.rot%4+1:ek.rot}|${ek.halfblockPlacement}|${Qk.replace("Right","Left")}`)
          }
          Sk[kk] = Kk ? 1 : 0, Tk[kk] = Gk || null !== ek.open || uk in ZC.b || Yk.has(ek.rootName) || void 0 !== pC(ek.rootName) ? 1 : 0;
          const {
            rootName: Jk
          } = ek;
          wk[kk] = null !== ek.open || RC.includes(Jk) || Jk.includes("Bookshelf") || Jk.includes("Mailbox") ? 1 : 0, ik[kk] = null !== (dk = UC(kk)) && void 0 !== dk ? dk : Jk
        }
        return {
          kinds: Ck,
          shapes: Xk,
          empty: Sk,
          inUse: Tk,
          ownAltActionMessage: wk,
          placingItems: ik
        }
      }(), rC
    }

    function jC() {
      return Object.keys(Dk.h).filter((kk => Dk.h[kk].name === kk))
    }

    function LC(kk) {
      var ek;
      const Ck = Dk.h[kk],
        {
          rootName: Xk,
          rot: Sk
        } = Ck.meta,
        Tk = (0, VC.u)(Ck.id);
      if (0 !== (0, VC.e)(Ck.id)) {
        if (void 0 !== Tk && Tk !== Ck.id) return LC(Dk.h[Tk].name)
      } else if (void 0 !== Tk || 0 !== (0, VC.j)(Ck.id)) return Xk;
      const [, ...wk] = (null !== (ek = Ck.rootMetaDesc) && void 0 !== ek ? ek : kk).split("|"), ik = wk.filter((kk => !("meta" === kk || bC.test(kk) || (0, Le.s)(Ck) && /^[nesw]+$/.test(kk) || Me.k.includes(Xk) && /^[lrud]+$/.test(kk) || fC.t.includes(Xk) && /^(left|right)$/.test(kk))));
      return [Xk, ...ik].map((kk => "fenceGate" === Ck.model && kk === `rot${Sk}` ? "rot" + ((Sk - 1) % 2 + 1) : kk)).join("|")
    }

    function zC(kk, ek) {
      const {
        kinds: Ck,
        shapes: Xk
      } = MC();
      return Ck[kk] === Ck[ek] || Xk[kk] === Xk[ek]
    }

    function hC(kk) {
      return 1 === MC().empty[kk]
    }

    function DC(kk) {
      return MC().placingItems[kk]
    }

    function EC(kk) {
      return aC.get(Dk.h[kk].meta.rootName)
    }
    var sC = Ck(66748),
      IC = Ck(900);
    class tC {
      constructor(kk) {
        this.api = kk, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(kk) {
        const ek = IC.k.Jd;
        this.chunks = [];
        for (let Ck = 0; Ck < kk.length; Ck += 3) {
          const Xk = Math.floor(kk[Ck] / ek),
            Sk = Math.floor(kk[Ck + 1] / ek),
            Tk = Math.floor(kk[Ck + 2] / ek);
          this.watches(Xk, Sk, Tk) || this.chunks.push(Xk, Sk, Tk)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const kk = performance.now();
        if (kk - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = kk;
        let ek = !1;
        for (let Ck = 0; Ck < this.chunks.length; Ck += 3) {
          const kk = this.api.getChunkVersion(this.chunks[Ck], this.chunks[Ck + 1], this.chunks[Ck + 2]);
          this.versions[Ck / 3] !== kk && (this.versions[Ck / 3] = kk, ek = !0)
        }
        return ek
      }
      watches(kk, ek, Ck) {
        for (let Xk = 0; Xk < this.chunks.length; Xk += 3)
          if (this.chunks[Xk] === kk && this.chunks[Xk + 1] === ek && this.chunks[Xk + 2] === Ck) return !0;
        return !1
      }
    }
    var WC = Ck(66740);

    function HC(kk, ek, Ck, Xk, Sk) {
      if (!kk.isBlockInLoadedChunk(ek, Xk - 6, Ck) || !kk.isBlockInLoadedChunk(ek, Xk + 6 + Sk, Ck) || !kk.canModifyBlockAt(ek, Xk, Ck)) return NaN;
      let Tk = Xk - 1;
      if (0 !== kk.getBlockId(ek, Tk, Ck)) {
        for (; Tk < Xk + 6 && 0 !== kk.getBlockId(ek, Tk + 1, Ck);) Tk++;
        return Tk
      }
      for (; Tk > Xk - 6;)
        if (Tk--, 0 !== kk.getBlockId(ek, Tk, Ck)) return Tk;
      return NaN
    }

    function vC(kk, ek, Ck, Xk, Sk) {
      let Tk = 0;
      for (let wk = Xk + 1; wk <= Xk + Sk; wk++) 0 !== kk.getBlockId(ek, wk, Ck) && Tk++;
      return Tk
    }

    function mC(kk) {
      const ek = new Map;
      for (const wk of kk) {
        var Ck;
        if (Number.isNaN(wk)) return null;
        ek.set(wk, (null !== (Ck = ek.get(wk)) && void 0 !== Ck ? Ck : 0) + 1)
      }
      let Xk = NaN,
        Sk = 0;
      for (const [wk, ik] of ek)(ik > Sk || ik === Sk && wk < Xk) && (Xk = wk, Sk = ik);
      let Tk = 0;
      for (const wk of kk) Tk += Math.abs(wk - Xk);
      return Tk
    }

    function OC(kk, ek, Ck, Xk) {
      const {
        eye: Sk,
        forward: Tk,
        tanHalfFovX: wk,
        tanHalfFovY: ik
      } = kk, [Gk, Vk] = function(kk) {
        let [ek, Ck, Xk] = kk;
        const Sk = Math.hypot(ek, Xk),
          [Tk, wk] = [Xk / Sk, -ek / Sk];
        return [
          [Tk, 0, wk],
          [Ck * wk, Xk * Tk - ek * wk, -Ck * Tk]
        ]
      }(Tk), [Yk, dk] = [ek * wk, Ck * ik], uk = Tk[0] + Yk * Gk[0] + dk * Vk[0], Kk = Tk[1] + dk * Vk[1], Qk = Tk[2] + Yk * Gk[2] + dk * Vk[2], Jk = (Xk - Sk[1]) / Kk;
      return Jk > 0 && Jk < 1 / 0 ? [Sk[0] + Jk * uk, Sk[2] + Jk * Qk] : null
    }
    const gC = "plotsBlueprintPlacementChanged",
      NC = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class BC {
      constructor(kk, ek) {
        this.api = kk, this.localPlayerId = ek, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = kk => {
          var ek, Ck, Xk, Tk;
          const wk = null !== (ek = null === (Ck = this.placing) || void 0 === Ck ? void 0 : Ck.rotation) && void 0 !== ek ? ek : 0,
            {
              size: ik
            } = ie(kk, wk),
            Gk = this.api.Fy(this.localPlayerId),
            [Vk, Yk] = null !== (Xk = null !== (Tk = function(kk, ek, Ck, Xk) {
              const [Sk, Tk, wk] = ek, [ik, Gk, Vk] = [Math.floor(Ck[0]), Math.floor(Ck[1]), Math.floor(Ck[2])], Yk = 6 + Math.max(Sk, wk) / 2, [dk, uk] = [Math.ceil(Yk + Sk / 2), Math.ceil(Yk + wk / 2)], [Kk, Qk] = [ik - dk, Vk - uk], [Jk, Pk] = [2 * dk + 1, 2 * uk + 1], xk = new Float64Array(Jk * Pk), ck = new Uint16Array(Jk * Pk);
              for (let lk = 0; lk < Jk; lk++)
                for (let ek = 0; ek < Pk; ek++) {
                  const Ck = HC(kk, Kk + lk, Qk + ek, Gk, Tk);
                  xk[lk * Pk + ek] = Ck, Number.isNaN(Ck) || (ck[lk * Pk + ek] = vC(kk, Kk + lk, Qk + ek, Ck, Tk))
                }
              const Ak = Math.hypot(Xk[0], Xk[2]),
                yk = [];
              let Uk = null,
                Rk = 1 / 0;
              for (let lk = 0; lk + Sk <= Jk; lk++)
                for (let kk = 0; kk + wk <= Pk; kk++) {
                  const [ek, Tk] = [Kk + lk, Qk + kk], [Gk, dk] = [ek + Sk / 2 - Ck[0], Tk + wk / 2 - Ck[2]], uk = Math.hypot(Gk, dk);
                  if (uk > Yk || ik >= ek - 2 && ik < ek + Sk + 2 && Vk >= Tk - 2 && Vk < Tk + wk + 2) continue;
                  yk.length = 0;
                  let Jk = 0;
                  for (let Ck = 0; Ck < Sk; Ck++)
                    for (let ek = 0; ek < wk; ek++) yk.push(xk[(lk + Ck) * Pk + kk + ek]), Jk += ck[(lk + Ck) * Pk + kk + ek];
                  const pk = mC(yk);
                  if (null === pk) continue;
                  const nk = uk + 3 * (pk + Jk) + (1 - (0 === Ak ? 1 : (Gk * Xk[0] + dk * Xk[2]) / (uk * Ak))) / 2 * 6;
                  nk < Rk && (Rk = nk, Uk = [ek, Tk])
                }
              return Uk
            }(this.api, ik, Gk, this.camera.forward)) && void 0 !== Tk ? Tk : this.cornerOnTarget(ik)) && void 0 !== Xk ? Xk : [Math.floor(Gk[0]) + 2, Math.floor(Gk[2])];
          this.placing = {
            id: kk,
            rotation: wk,
            corner: [Vk, this.playerLevel(), Yk],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(Sk, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: kk,
            rotation: ek,
            corner: Ck
          } = this.placing, Sk = Xk[(Xk.indexOf(ek) + 1) % Xk.length], [Tk, , wk] = ie(kk, ek).size, [ik, , Gk] = ie(kk, Sk).size;
          this.moveTo(Ck[0] + Math.floor(Tk / 2) - Math.floor(ik / 2), Ck[2] + Math.floor(wk / 2) - Math.floor(Gk / 2), Sk)
        }, this.hoverAt = (kk, ek) => {
          this.placing.hover = [kk, ek], this.moveCentreTo(this.camera, kk, ek)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (kk, ek) => {
          const Ck = this.placing,
            {
              eye: Xk,
              forward: Sk,
              tanHalfFovX: Tk,
              tanHalfFovY: wk
            } = this.camera,
            ik = {
              eye: [Xk[0], Xk[1], Xk[2]],
              forward: [Sk[0], Sk[1], Sk[2]],
              tanHalfFovX: Tk,
              tanHalfFovY: wk
            },
            Gk = Ck.corner[1],
            Vk = OC(ik, kk, ek, Gk);
          Ck.hover = null, Ck.drag = Vk && {
            view: ik,
            ground: Vk,
            corner: [Ck.corner[0], Ck.corner[2]],
            level: Gk
          }
        }, this.dragTo = (kk, ek) => {
          const Ck = this.placing.drag,
            Xk = Ck && OC(Ck.view, kk, ek, Ck.level);
          null !== Ck && null !== Xk && this.moveTo(Ck.corner[0] + Math.round(Xk[0] - Ck.ground[0]), Ck.corner[1] + Math.round(Xk[1] - Ck.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const kk = this.view;
          kk.waiting || (kk.blocked ? this.Xd({
            ...kk,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const kk = this.placing,
            {
              id: ek,
              rotation: Ck,
              corner: Xk
            } = kk;
          this.api.sendMessageToServer(Sk, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: ek,
            plotsCornerX: Xk[0],
            plotsCornerY: Xk[1],
            plotsCornerZ: Xk[2],
            plotsRotation: Ck
          }), kk.sent = {
            atMs: performance.now(),
            corner: [...Xk],
            rotation: Ck,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(Sk, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new tC(kk), this.meshes = new WC.l(kk)
      }
      getView() {
        return this.view
      }
      pd() {
        const kk = this.placing;
        null !== kk && (null !== kk.sent && !kk.sent.timedOut && performance.now() - kk.sent.atMs > re.c ? (kk.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(kk) || this.chunkWatch.changed() || this.view.settled !== FC(kk, this.view.blocked)) && this.update())
      }
      afterRender(kk) {
        ! function(kk, ek) {
          for (let Ck = 0; Ck < 3; Ck++) ek.eye[Ck] = kk.cameraPosition[Ck], ek.forward[Ck] = kk.cameraDirection[Ck];
          ek.tanHalfFovX = kk.tanHalfFovX, ek.tanHalfFovY = kk.tanHalfFovY
        }(kk, this.camera);
        const ek = this.placing;
        null !== ek && null !== ek.hover && this.moveCentreTo(this.camera, ek.hover[0], ek.hover[1])
      }
      Rd(kk) {
        const ek = this.placing;
        if (null === ek || null === ek.sent || "active" !== kk[0]) return;
        const {
          sent: Ck
        } = ek, [, Xk, Sk, Tk, wk, ik, Gk] = kk;
        Sk && Xk === ek.id && Gk === Ck.rotation && Tk === Ck.corner[0] && wk === Ck.corner[1] && ik === Ck.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(kk) {
        let [ek, , Ck] = kk;
        const Xk = this.api.getTargetedBlock();
        if (null === Xk) return null;
        const [Sk, , Tk] = Xk.position;
        return [Sk - Math.floor(ek / 2), Tk - Math.floor(Ck / 2)]
      }
      playerLevel() {
        var kk;
        const [ek, Ck, Xk] = this.api.Fy(this.localPlayerId);
        if (null !== (kk = this.api.getLocalPlayerMovement()) && void 0 !== kk && kk.onGround) return Math.ceil(Ck - .01);
        const [Sk, Tk, wk] = [Math.floor(ek), Math.floor(Ck), Math.floor(Xk)];
        for (let ik = Tk; ik >= Tk - 2; ik--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(Sk, ik, wk))) return ik + 1;
        return Tk
      }
      followPlayerLevel(kk) {
        if (kX(kk)) return !1;
        const ek = this.playerLevel();
        return ek !== kk.corner[1] && (kk.corner[1] = ek, !0)
      }
      moveCentreTo(kk, ek, Ck) {
        const Xk = this.placing,
          Sk = OC(kk, ek, Ck, Xk.corner[1]);
        if (null !== Sk) {
          const [kk, , ek] = ie(Xk.id, Xk.rotation).size;
          this.moveTo(Math.round(Sk[0] - kk / 2), Math.round(Sk[1] - ek / 2))
        }
      }
      moveTo(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const Xk = this.placing;
        if (kX(Xk)) return;
        const [Sk, Tk, wk] = Xk.corner;
        if (this.centreOnPlot(Sk, wk) && !this.centreOnPlot(kk, ek, Ck))
          if (this.centreOnPlot(kk, wk, Ck)) ek = wk;
          else {
            if (!this.centreOnPlot(Sk, ek, Ck)) return;
            kk = Sk
          } kk === Sk && ek === wk && Ck === Xk.rotation || (Xk.rotation = Ck, Xk.corner = [kk, Tk, ek], Xk.moved = !0, Xk.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: Xk,
          corner: Sk
        } = this.placing, [Tk, , wk] = ie(Xk, Ck).size;
        return this.api.canModifyBlockAt(kk + Math.floor(Tk / 2), Sk[1], ek + Math.floor(wk / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.Xd(null)
      }
      update() {
        const {
          id: kk,
          rotation: ek,
          corner: Ck,
          refusals: Xk
        } = this.placing, Sk = new WC.h, Tk = [];
        let wk = !1,
          ik = 0;
        for (const {
            offset: dk,
            block: uk
          }
          of ie(kk, ek).cells) {
          const [kk, ek, Xk] = [Ck[0] + dk[0], Ck[1] + dk[1], Ck[2] + dk[2]];
          Tk.push(kk, ek, Xk);
          const Gk = !this.api.canModifyBlockAt(kk, ek, Xk),
            Vk = this.api.getBlockId(kk, ek, Xk),
            Yk = !hC(Vk) && !zC(this.api.blockNameToBlockId(uk), Vk);
          wk ||= Gk, ik += Yk ? 1 : 0, Gk || Yk ? Sk.add(kk, ek, Xk, WC.c, WC.b) : Sk.add(kk, ek, Xk, EC(uk), NC, (0, sC.e)(uk))
        }
        this.chunkWatch.watch(Tk), this.meshes.show(Sk.toArray());
        const Gk = this.view,
          Vk = kX(this.placing),
          Yk = FC(this.placing, wk);
        (null === Gk || void 0 === Gk ? void 0 : Gk.id) === kk && Gk.blocked === wk && Gk.toClear === ik && Gk.waiting === Vk && Gk.refusals === Xk && Gk.settled === Yk || this.Xd({
          id: kk,
          blocked: wk,
          toClear: ik,
          waiting: Vk,
          refusals: Xk,
          settled: Yk
        })
      }
      Xd(kk) {
        this.view = kk, lk.k.Xd(gC, kk, !0)
      }
    }

    function FC(kk, ek) {
      let {
        moved: Ck,
        stillSinceMs: Xk
      } = kk;
      return !ek && performance.now() - Xk >= (Ck ? 1500 : 6e3)
    }

    function kX(kk) {
      let {
        sent: ek
      } = kk;
      return null !== ek && !ek.timedOut
    }
    var eX = Ck(7706);
    class CX {
      constructor(kk) {
        this.placement = kk, this.press = null
      }
      down(kk) {
        if (null !== this.press) return !1;
        const {
          id: ek,
          mouse: Ck,
          x: Xk,
          y: Sk,
          atMs: Tk
        } = kk;
        return this.press = {
          id: ek,
          mouse: Ck,
          x: Xk,
          y: Sk,
          atMs: Tk,
          moved: !1
        }, Ck || this.placement.beginDrag(kk.ndcX, kk.ndcY), !0
      }
      move(kk) {
        const ek = this.press;
        null !== ek && ek.id === kk.id && (ek.moved ||= Math.hypot(kk.x - ek.x, kk.y - ek.y) > 8), kk.mouse ? this.placement.hoverAt(kk.ndcX, kk.ndcY) : (null === ek || void 0 === ek ? void 0 : ek.id) === kk.id && this.placement.dragTo(kk.ndcX, kk.ndcY)
      }
      up(kk) {
        const ek = this.press;
        (null === ek || void 0 === ek ? void 0 : ek.id) === kk.id && (this.move(kk), this.end(), !ek.moved && (ek.mouse || kk.atMs - ek.atMs <= 250) && this.placement.tap())
      }
      cancel(kk) {
        var ek;
        (null === (ek = this.press) || void 0 === ek ? void 0 : ek.id) === kk && this.end()
      }
      leave(kk) {
        let {
          id: ek,
          mouse: Ck
        } = kk;
        Ck && this.placement.endHover(), this.cancel(ek)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const XX = "PlotsPlacementLayer";

    function SX(kk) {
      let {
        placement: ek
      } = kk;
      return null === (0, Gk.i)(gC, ek.getView()) ? null : (0, Lk.jsx)(oX, {
        placement: ek
      })
    }

    function oX(kk) {
      let {
        placement: ek
      } = kk;
      (0, eX.e)(!0, !0, XX);
      const Ck = (0, Tk.useMemo)((() => new CX(ek)), [ek]);
      return (0, Lk.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: kk => {
          "mouse" === kk.pointerType && 0 !== kk.button || !Ck.down(TX(kk)) || kk.currentTarget.setPointerCapture(kk.pointerId)
        },
        onPointerMove: kk => {
          Ck.move(TX(kk))
        },
        onPointerUp: kk => {
          Ck.up(TX(kk))
        },
        onPointerCancel: kk => {
          Ck.cancel(kk.pointerId)
        },
        onLostPointerCapture: kk => {
          Ck.cancel(kk.pointerId)
        },
        onPointerLeave: kk => {
          Ck.leave(TX(kk))
        },
        "aria-hidden": !0
      })
    }

    function TX(kk) {
      const {
        left: ek,
        top: Ck,
        width: Xk,
        height: Sk
      } = kk.currentTarget.getBoundingClientRect();
      return {
        id: kk.pointerId,
        mouse: "mouse" === kk.pointerType,
        x: kk.clientX,
        y: kk.clientY,
        ndcX: (kk.clientX - ek) / Xk * 2 - 1,
        ndcY: 1 - (kk.clientY - Ck) / Sk * 2,
        atMs: kk.timeStamp
      }
    }

    function wX() {
      return (0, qe.m)().some((kk => kk !== qe.c && kk !== XX))
    }
    const iX = 2500;

    function GX(kk) {
      let {
        hud: ek,
        guide: Ck,
        tracker: Xk,
        placement: Sk,
        children: wk
      } = kk;
      const {
        t: dk
      } = (0, Yk.D)(), {
        isTouchScreen: uk
      } = (0, ik.r)(["isTouchScreen"]), Kk = (0, Gk.i)(Ke, ek.getGuide()), Qk = (0, Gk.i)(ue, ek.getPlot()), Jk = (0, Gk.i)(Ge, Xk.get()), Pk = function(kk) {
        const {
          loadingOverlayVisible: ek
        } = (0, ik.r)(["loadingOverlayVisible"]), Ck = (0, Ze.m)(), Xk = (0, be.d)(), [Sk, wk] = (0, Tk.useState)(wX);
        (0, Tk.useEffect)((() => {
          const kk = () => {
            wk(wX())
          };
          kk();
          const ek = (0, qe.k)(kk),
            Ck = (0, qe.j)(kk);
          return () => {
            ek(), Ck()
          }
        }), []);
        const Vk = (0, Gk.i)(gC, kk.getView()),
          Yk = "clientGame" === (0, ae.x)(Ck);
        return {
          hudHidden: Xk || ek,
          journalOpen: Yk,
          covered: Sk || Ck.length > 0 && !Yk,
          placing: null === Vk ? null : Vk.settled ? "placeBuild" : "placeSpot"
        }
      }(Sk), xk = function(kk, ek, Ck) {
        return "none" === kk[0] || Ck.hudHidden || Ck.journalOpen || Ck.covered ? null : null !== Ck.placing ? Ck.placing : null !== ek ? "build" : "choose" === kk[1] ? "openJournal" : null
      }(Kk, null === Jk ? null : Jk.id, Pk), ck = function() {
        const [kk, ek] = (0, Tk.useState)(null), [Ck, Xk] = (0, Tk.useState)(!1);
        return (0, Gk.h)(Qe, (() => {
          ek(performance.now())
        })), (0, Tk.useEffect)((() => {
          if (null === kk) return;
          const ek = window.setTimeout((() => {
              Xk(!0)
            }), iX),
            Ck = window.setTimeout((() => {
              Xk(!1)
            }), 7500);
          return () => {
            window.clearTimeout(ek), window.clearTimeout(Ck)
          }
        }), [kk]), Ck
      }() && !Pk.hudHidden && !Pk.covered && !Pk.journalOpen && null === Pk.placing, [Ak, yk] = (0, Tk.useState)(!1);
      (0, Tk.useEffect)((() => {
        Pk.journalOpen && yk(!0)
      }), [Pk.journalOpen]);
      const [Uk, lk] = (0, Tk.useState)(null), [pk, nk] = (0, Tk.useState)(null), [fk, Zk] = (0, Tk.useState)(null), ak = (0, Tk.useMemo)((() => ({
        hint: xk,
        journalRef: lk,
        placementCardRef: nk,
        buildRef: Zk
      })), [xk]), qk = "plot" === Qk[0] && "own" === Qk[5], bk = uk && !Ak && qk ? {
        onSkip: Ck.skip
      } : null;
      return (0, Lk.jsxs)(Rk.Provider, {
        value: ak,
        children: [wk, "openJournal" === xk && null !== Uk && (0, Lk.jsx)(Ue, {
          target: Uk,
          placement: "left",
          spotlight: bk,
          children: uk ? dk("plotsGame:guideOpenJournal") : dk("plotsGame:guideOpenJournalKeys", {
            key: (0, Vk.l)(zk)
          })
        }), "placeSpot" === xk && null !== pk && (0, Lk.jsxs)(Lk.Fragment, {
          children: [uk && (0, Lk.jsx)(fe, {}), (0, Lk.jsx)(Ue, {
            target: pk,
            placement: "top",
            children: dk(uk ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === xk && null !== fk && null !== pk && (0, Lk.jsx)(Ue, {
          target: uk ? fk : pk,
          placement: "top",
          children: dk(uk ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === xk && null !== Jk && (0, Lk.jsx)(pe, {
          progress: Jk,
          guide: Ck
        }), ck && null !== Uk && (0, Lk.jsx)(Ue, {
          target: Uk,
          placement: "left",
          children: dk("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var VX = Ck(66359),
      YX = Ck(66366);
    class dX {
      constructor(kk, ek, Ck) {
        this.api = kk, this.localPlayerId = ek, this.nextCell = Ck, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = kk => {
          this.hand = kk
        }
      }
      afterRender(kk) {
        const ek = this.hand;
        if (null === ek) return;
        const Ck = this.nextCell.get();
        if (null === Ck) return void(0, VX.g)(ek, !0);
        const Xk = (0, YX.d)(ek, kk, this.api.getPositionView(this.localPlayerId), Ck, 1, 40);
        null !== Xk && (0, VX.d)(ek, Math.round(100 * Xk.x) / 100, Math.round(100 * Xk.y) / 100)
      }
    }
    var uX = Ck(2007),
      KX = Ck(7714),
      QX = Ck(1168);
    const JX = {
        farm_hut: Ck.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: Ck.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: Ck.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: Ck.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: Ck.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: Ck.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: Ck.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: Ck.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: Ck.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: Ck.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: Ck.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: Ck.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      PX = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      xX = ["market_stand", "rusticHome_tent", "farm_hut"].map((kk => ({
        id: kk,
        blocks: ie(kk, 0).cells.length
      }))).sort(((kk, ek) => kk.blocks - ek.blocks)).map(((kk, ek) => ({
        ...kk,
        effortKey: PX[ek]
      })));

    function cX(kk) {
      let {
        onBuild: ek
      } = kk;
      const {
        t: Ck
      } = (0, Yk.D)();
      return (0, Lk.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, Lk.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, Lk.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: Ck("plotsGame:guidePickTitle")
          }), (0, Lk.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, Lk.jsx)("img", {
              src: xe,
              alt: "",
              draggable: !1
            }), Ck("plotsGame:guidePickNote")]
          }), (0, Lk.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: xX.map((kk => {
              let {
                id: Xk,
                blocks: Sk,
                effortKey: Tk
              } = kk;
              return (0, Lk.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, Lk.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    ek(Xk)
                  },
                  children: (0, Lk.jsx)("img", {
                    src: JX[Xk],
                    alt: "",
                    draggable: !1
                  })
                }), (0, Lk.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, Lk.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, Lk.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: Ck(Zk(Xk).displayName.translationKey)
                    }), (0, Lk.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: Ck(Tk)
                    }), (0, Lk.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: Ck("plotsGame:journalBlocks", {
                        blocks: String(Sk)
                      })
                    })]
                  }), (0, Lk.jsx)(uX.i, {
                    onClick: () => {
                      ek(Xk)
                    },
                    children: Ck("plotsGame:placementBuild")
                  })]
                })]
              }, Xk)
            }))
          })]
        })
      })
    }

    function AX(kk) {
      let {
        direction: ek,
        disabled: Ck,
        onTurn: Xk
      } = kk;
      const {
        t: Sk
      } = (0, Yk.D)();
      return (0, Lk.jsx)("div", {
        className: uk()("PlotsJournalArrow", ek),
        children: (0, Lk.jsx)(uX.d, {
          disabled: Ck,
          ariaLabel: Sk("Forward" === ek ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            Xk(ek)
          },
          children: (0, Lk.jsx)(Pk.c, {
            name: "angle-up"
          })
        })
      })
    }
    var yX = Ck(6373);
    const UX = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function RX(kk) {
      let {
        page: ek,
        building: Ck,
        onBuild: Xk,
        onPutAway: Sk
      } = kk;
      const {
        t: Tk
      } = (0, Yk.D)(), {
        displayName: wk,
        tier: ik
      } = Zk(ek.id), Gk = ie(ek.id, 0).cells.length, Vk = "locked" === ek.state, dk = Ck ? uX.d : uX.i;
      return (0, Lk.jsxs)("article", {
        className: uk()("PlotsJournalPage", {
          Locked: Vk
        }),
        children: [(0, Lk.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: Tk(wk.translationKey)
        }), (0, Lk.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [Tk(UX[ik]), " \xb7 ", Tk("plotsGame:journalBlocks", {
            blocks: String(Gk)
          })]
        }), (0, Lk.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [fk.map((kk => (0, Lk.jsx)("img", {
            className: uk()({
              Shown: kk === ek.id
            }),
            src: JX[kk],
            alt: "",
            draggable: !1
          }, kk))), "completed" === ek.state && (0, Lk.jsx)("span", {
            className: "PlotsJournalStamp",
            children: Tk("plotsGame:journalBuilt")
          }), Vk && (0, Lk.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, Lk.jsx)(Pk.c, {
              name: "lock"
            })
          })]
        }), null !== ek.note && (0, Lk.jsx)("p", {
          className: "PlotsJournalNote",
          children: Tk(ek.note)
        }), (0, Lk.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === ek.state && (0, Lk.jsx)("p", {
            className: "PlotsJournalHint",
            children: Tk("plotsGame:journalLocked", {
              name: Tk(Zk(ek.unlockedBy).displayName.translationKey)
            })
          }), ek.active && (0, Lk.jsxs)(Lk.Fragment, {
            children: [(0, Lk.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: Tk("plotsGame:journalBuilding")
            }), (0, Lk.jsx)(uX.g, {
              onClick: Sk,
              children: Tk("plotsGame:journalPutAway")
            })]
          }), !Vk && !ek.active && (0, Lk.jsx)(dk, {
            onClick: () => {
              Xk(ek.id)
            },
            children: Tk("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function lX(kk) {
      let {
        className: ek,
        page: Ck,
        hidden: Xk,
        building: Sk,
        journal: wk
      } = kk;
      const ik = (0, Tk.useRef)(null);
      return (0, yX.d)(ik, Xk), (0, Lk.jsxs)("div", {
        ref: ik,
        className: uk()("PlotsJournalSide", ek),
        children: [void 0 !== Ck && (0, Lk.jsx)(RX, {
          page: Ck,
          building: Sk,
          onBuild: wk.build,
          onPutAway: wk.putAway
        }), void 0 === Ck && (0, Lk.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var pX = Ck(2713);

    function nX(kk) {
      return Math.cos((0, pX.h)(kk))
    }

    function fX(kk) {
      return (0, pX.r)(Math.acos(fC.e.clamp(kk, -1, 1)))
    }

    function ZX(kk, ek, Ck, Xk, Sk) {
      const Tk = Math.abs(ek - kk),
        wk = (0, pX.r)(Sk / (Ck * Math.abs(Math.sin((0, pX.h)(kk))))),
        ik = 450 * Math.min(1, Tk / Xk),
        Gk = wk > 0 ? 3 * Tk / wk : 1 / 0;
      return Math.round(Math.max(120, Math.min(ik, Gk)))
    }
    class aX {
      constructor() {
        this.samples = []
      }
      add(kk, ek) {
        for (this.samples.push({
            x: kk,
            at: ek
          }); ek - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const kk = this.samples[0],
          ek = this.samples[this.samples.length - 1];
        return ek.at > kk.at ? (ek.x - kk.x) / (ek.at - kk.at) : 0
      }
    }
    var qX = Ck(5044);

    function bX(kk) {
      return fX(new DOMMatrixReadOnly(getComputedStyle(kk).transform).m11)
    }

    function rX(kk, ek) {
      kk.style.transform = `rotateY(${-ek}deg)`, kk.classList.add("Turning")
    }

    function MX(kk, ek, Ck) {
      const [Xk, Sk] = (0, Tk.useState)(Ck), wk = (0, Tk.useRef)(null), ik = (0, Tk.useRef)(null), Gk = (0, Tk.useRef)({
        Forward: null,
        Back: null
      }), Vk = ek ? 2 : 1, Yk = ek ? 180 : 90, dk = Xk - Xk % Vk, uk = dk > 0, Kk = dk + Vk < kk, Qk = (0, Tk.useCallback)((() => {
        const kk = ik.current;
        return null === kk ? dk : (ik.current = null, kk.animation.cancel(), (ek = Gk.current[kk.direction]).style.transform = "", ek.classList.remove("Turning"), null === kk.next ? dk : (Sk(kk.next), kk.next));
        var ek
      }), [dk]), Jk = (0, Tk.useCallback)(((kk, ek, Ck, Xk) => {
        const Sk = Gk.current[kk],
          Tk = bX(Sk),
          wk = ek === ("Forward" === kk) ? Yk : 0;
        rX(Sk, wk);
        const dk = Sk.animate([{
          transform: `rotateY(${-Tk}deg)`
        }, {
          transform: `rotateY(${-wk}deg)`
        }], {
          duration: (0, qX.b)() ? 0 : ZX(Tk, wk, Sk.offsetWidth, Yk, wk > Tk ? -Ck : Ck),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        ik.current = {
          direction: kk,
          animation: dk,
          next: ek ? Xk + ("Forward" === kk ? Vk : -Vk) : null
        }, dk.onfinish = () => {
          var kk;
          (null === (kk = ik.current) || void 0 === kk ? void 0 : kk.animation) === dk && Qk()
        }
      }), [Vk, Yk, Qk]), Pk = (0, Tk.useCallback)((ek => {
        if (null !== wk.current) return;
        const Ck = Qk();
        ("Forward" === ek ? Ck + Vk < kk : Ck > 0) && Jk(ek, !0, 0, Ck)
      }), [Qk, Jk, Vk, kk]);
      (0, Tk.useEffect)((() => () => {
        var kk;
        null === (kk = ik.current) || void 0 === kk || kk.animation.cancel()
      }), []), (0, Tk.useEffect)((() => {
        const kk = kk => {
          var ek;
          kk.pointerId !== (null === (ek = wk.current) || void 0 === ek ? void 0 : ek.pointerId) || wk.current.following || (wk.current = null)
        };
        return window.addEventListener("pointerup", kk), () => {
          window.removeEventListener("pointerup", kk)
        }
      }), []);
      const xk = (kk, ek, Ck) => {
          const Xk = function(kk, ek, Ck, Xk) {
            return (kk < 0 ? Ck : Xk) ? fC.e.clampAbs(kk, ek) : Math.sign(kk) * ek * (1 - 1 / (.55 * Math.abs(kk) / ek + 1))
          }(kk.base + Ck, Vk * kk.width, Kk, uk);
          return "Forward" === ek ? Math.min(Xk, 0) : Math.max(Xk, 0)
        },
        ck = (kk, ek) => {
          const Ck = wk.current;
          if (wk.current = null, null === Ck.direction) return;
          Ck.speed.add(kk, ek);
          const Xk = Ck.speed.get(),
            Sk = xk(Ck, Ck.direction, kk - Ck.x);
          Jk(Ck.direction, null !== function(kk, ek, Ck, Xk, Sk) {
            if (Math.abs(ek) >= .3 ? Math.sign(ek) !== Math.sign(kk) : Math.abs(kk) < .5 * Ck) return null;
            const Tk = kk < 0 ? "Forward" : "Back";
            return ("Forward" === Tk ? Xk : Sk) ? Tk : null
          }(Sk, Xk, Vk * Ck.width, Kk, uk), Xk, dk)
        },
        Ak = {
          onPointerDown: kk => {
            var ek;
            if (!kk.isPrimary || 0 !== kk.button || null !== ik.current && null !== kk.target.closest("button")) return;
            const Ck = new aX;
            Ck.add(kk.clientX, kk.timeStamp);
            const Xk = Gk.current.Forward.offsetWidth,
              Sk = ik.current;
            ik.current = null;
            let Tk = 0;
            if (null !== Sk) {
              const ek = Gk.current[Sk.direction],
                Ck = bX(ek);
              Sk.animation.cancel(), rX(ek, Ck), Tk = function(kk, ek, Ck, Xk) {
                return (kk < 0 ? Ck : Xk) ? kk : Math.sign(kk) * ek * (1 / (1 - Math.min(Math.abs(kk) / ek, .99)) - 1) / .55
              }(function(kk, ek, Ck, Xk) {
                return Ck * (nX(ek) - nX("Forward" === kk ? 0 : Xk))
              }(Sk.direction, Ck, Xk, Yk), Vk * Xk, Kk, uk), kk.currentTarget.setPointerCapture(kk.pointerId)
            }
            wk.current = {
              pointerId: kk.pointerId,
              x: kk.clientX,
              y: kk.clientY,
              base: Tk,
              width: Xk,
              following: null !== Sk,
              direction: null !== (ek = null === Sk || void 0 === Sk ? void 0 : Sk.direction) && void 0 !== ek ? ek : null,
              speed: Ck
            }
          },
          onPointerMove: kk => {
            const ek = wk.current;
            if (null === ek || kk.pointerId !== ek.pointerId) return;
            if (0 === kk.buttons) return void ck(kk.clientX, kk.timeStamp);
            const Ck = kk.clientX - ek.x;
            !ek.following && function(kk, ek) {
              return Math.abs(kk) > 8 && Math.abs(kk) > Math.abs(ek)
            }(Ck, kk.clientY - ek.y) && (ek.following = !0, ek.direction = Ck < 0 ? "Forward" : "Back", kk.currentTarget.setPointerCapture(kk.pointerId)), null !== ek.direction && (ek.speed.add(kk.clientX, kk.timeStamp), rX(Gk.current[ek.direction], function(kk, ek, Ck, Xk) {
              const Sk = Ck * nX("Forward" === kk ? 0 : Xk) + ek;
              return fC.e.clamp(fX(Sk / Ck), 0, Xk)
            }(ek.direction, xk(ek, ek.direction, Ck), ek.width, Yk)))
          },
          onPointerUp: kk => {
            var ek;
            kk.pointerId === (null === (ek = wk.current) || void 0 === ek ? void 0 : ek.pointerId) && ck(kk.clientX, kk.timeStamp)
          },
          onPointerCancel: kk => {
            const ek = wk.current;
            kk.pointerId === (null === ek || void 0 === ek ? void 0 : ek.pointerId) && (wk.current = null, null !== ek.direction && Jk(ek.direction, !1, 0, dk))
          }
        };
      return {
        first: dk,
        step: Vk,
        canGoBack: uk,
        canGoForward: Kk,
        turnPage: Pk,
        leaves: Gk,
        pagesHandlers: Ak
      }
    }

    function jX(kk, ek) {
      return kk > ek && kk >= 600
    }

    function LX(kk) {
      let {
        journal: ek,
        hud: Ck,
        guide: Xk
      } = kk;
      const {
        t: Sk
      } = (0, Yk.D)(), ik = (0, Gk.i)(Mk, ek.getPages()), Vk = (0, Gk.i)(Ke, Ck.getGuide()), dk = ik.find((kk => kk.active)), Kk = (Qk = Vk, Jk = void 0 === dk ? null : dk.id, "active" === Qk[0] && null === Jk);
      var Qk, Jk;
      const Pk = (0, QX.m)(jX),
        {
          first: xk,
          step: ck,
          canGoBack: Uk,
          canGoForward: Rk,
          turnPage: lk,
          leaves: pk,
          pagesHandlers: nk
        } = MX(ik.length, Pk, (() => function(kk) {
          const ek = kk.findIndex((kk => kk.active));
          return -1 !== ek ? ek : Math.max(0, kk.findIndex((kk => "open" === kk.state)))
        }(ik)));
      (0, Tk.useEffect)((() => {
        ek.onOpened()
      }), [ek]), (0, Ak.d)((kk => !Kk && ("ArrowLeft" === kk.code || "ArrowRight" === kk.code) && !(0, yk.isTypingInInput)()), (kk => {
        kk.stopPropagation(), lk("ArrowLeft" === kk.code ? "Back" : "Forward")
      }));
      const fk = void 0 !== dk,
        Zk = (kk, Ck, Xk) => (0, Lk.jsx)(lX, {
          className: kk,
          page: Ck >= 0 && Ck < ik.length ? ik[Ck] : void 0,
          hidden: Xk,
          building: fk,
          journal: ek
        });
      return (0, Lk.jsx)(KX.e, {
        close: wk.p,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, Lk.jsxs)("section", {
          className: uk()("PlotsJournal", {
            Spread: Pk
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": Sk("plotsGame:journalTitle"),
          children: [(0, Lk.jsx)(uX.h, {
            className: "PlotsJournalClose",
            onClick: wk.p
          }), "active" === Vk[0] && (0, Lk.jsx)(ye, {
            className: "PlotsJournalGuideSkip",
            onSkip: Xk.skip
          }), Kk && (0, Lk.jsx)(cX, {
            onBuild: ek.build
          }), !Kk && (0, Lk.jsx)(AX, {
            direction: "Back",
            disabled: !Uk,
            onTurn: lk
          }), (0, Lk.jsx)("div", {
            hidden: Kk,
            className: "PlotsJournalBookPages",
            ...nk,
            children: (0, Lk.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [Pk && Zk("Left", xk - 2, !0), Zk("Right", xk + 2 * ck - 1, !0), (0, Lk.jsxs)("div", {
                ref: kk => {
                  pk.current.Back = kk
                },
                className: "PlotsJournalLeaf Back",
                children: [Zk("Recto", xk - 1, !0), Pk && Zk("Verso", xk, !1)]
              }), (0, Lk.jsxs)("div", {
                ref: kk => {
                  pk.current.Forward = kk
                },
                className: "PlotsJournalLeaf Forward",
                children: [Zk("Recto", xk + ck - 1, !1), Pk && Zk("Verso", xk + ck, !0)]
              })]
            })
          }), !Kk && (0, Lk.jsx)(AX, {
            direction: "Forward",
            disabled: !Rk,
            onTurn: lk
          })]
        })
      })
    }

    function zX(kk, ek, Ck, Xk, Sk) {
      const Tk = Math.hypot(...ek.dir);
      if (!Number.isFinite(Tk) || 0 === Tk) return -1;
      const {
        from: wk,
        reach: ik,
        solid: Gk
      } = ek, Vk = [ek.dir[0] / Tk, ek.dir[1] / Tk, ek.dir[2] / Tk], Yk = null === Gk ? ik : Math.min(ik, function(kk, ek, Ck) {
        const Xk = hX(kk, ek, Ck);
        if (Xk !== 1 / 0) return Xk;
        return (Ck[0] + .5 - kk[0]) * ek[0] + (Ck[1] + .5 - kk[1]) * ek[1] + (Ck[2] + .5 - kk[2]) * ek[2]
      }(wk, Vk, Gk) + .75);
      let dk = -1,
        uk = 1 / 0,
        Kk = 1 / 0;
      for (let Qk = 0; Qk < kk.length; Qk += 4) {
        const ek = [kk[Qk], kk[Qk + 1], kk[Qk + 2]],
          Tk = Sk(Qk) ? ik : Yk;
        let Gk = -1,
          Jk = hX(wk, Vk, ek);
        if (Jk > Tk) {
          const kk = [ek[0] + .5 - wk[0], ek[1] + .5 - wk[1], ek[2] + .5 - wk[2]];
          if (Jk = kk[0] * Vk[0] + kk[1] * Vk[1] + kk[2] * Vk[2], Jk <= 0 || Jk > Tk) continue;
          if (Gk = Math.hypot(kk[0] - Jk * Vk[0], kk[1] - Jk * Vk[1], kk[2] - Jk * Vk[2]), Gk > .7 || !Xk(Qk)) continue
        }(Gk < uk || Gk === uk && Jk < Kk) && Ck(Qk) && (dk = Qk, uk = Gk, Kk = Jk)
      }
      return dk
    }

    function hX(kk, ek, Ck) {
      let Xk = 0,
        Sk = 1 / 0;
      for (let Tk = 0; Tk < 3; Tk++) {
        const wk = Ck[Tk] - kk[Tk];
        if (0 === ek[Tk]) {
          if (wk > 0 || wk + 1 < 0) return 1 / 0;
          continue
        }
        const ik = wk / ek[Tk],
          Gk = (wk + 1) / ek[Tk];
        Xk = Math.max(Xk, Math.min(ik, Gk)), Sk = Math.min(Sk, Math.max(ik, Gk))
      }
      return Xk <= Sk ? Xk : 1 / 0
    }
    var DX = Ck(43284),
      EX = Ck(66152),
      sX = Ck(66154);
    const IX = [1, 1, 1];
    class tX {
      constructor(kk) {
        this.api = kk, this.meshes = null, this.shown = null
      }
      show(kk) {
        if (!(0, DX.i)(kk, this.shown))
          if (this.shown = null === kk ? null : [kk[0], kk[1], kk[2]], null !== this.meshes)
            for (const ek of this.meshes) this.api.setGameMesh(ek, null === kk ? {
              visible: !1
            } : {
              anchor: kk,
              visible: !0
            });
          else if (null !== kk) {
          const ek = [EX.c, EX.c, EX.c, 0, 0, 0];
          this.meshes = [this.build([ek], EX.g, kk), this.build((0, EX.b)(), EX.l, kk)]
        }
      }
      dispose() {
        for (const ek of null !== (kk = this.meshes) && void 0 !== kk ? kk : []) {
          var kk;
          this.api.disposeGameMesh(ek)
        }
        this.meshes = null, this.shown = null
      }
      build(kk, ek, Ck) {
        return (0, sX.q)(this.api, kk, {
          rgb: IX,
          alpha: ek,
          onTop: !0
        }, Ck)
      }
    }

    function WX(kk, ek) {
      const Ck = IC.k.cK / 2;
      return kk[0] < ek[0] + Ck && kk[0] + 1 > ek[0] - Ck && kk[1] < ek[1] + IC.k.AK && kk[1] + 1 > ek[1] && kk[2] < ek[2] + Ck && kk[2] + 1 > ek[2] - Ck
    }

    function HX(kk, ek) {
      return kk.getClientOption(ek, "blockReach") + 1
    }
    class vX {
      constructor(kk, ek, Ck) {
        this.api = kk, this.localPlayerId = ek, this.foreseen = Ck, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(kk) {
        this.cells = kk
      }
      playerMoved() {
        return mX(this.api.getPositionView(this.localPlayerId)).some(((kk, ek) => kk !== this.playerCells[ek]))
      }
      nK(kk) {
        const ek = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...mX(ek)), this.next = this.pickFrom(null === kk ? [ek[0], ek[1] + 1, ek[2]] : (0, DX.e)(kk), (() => !1)), this.next
      }
      pickFrom(kk, ek) {
        const Ck = this.api.getPositionView(this.localPlayerId),
          Xk = [Ck[0], Ck[1] + IC.k.AK * IC.k.playerEyeToHeightRatio, Ck[2]],
          Sk = HX(this.api, this.localPlayerId),
          {
            cells: Tk
          } = this,
          wk = kk => [Tk[kk], Tk[kk + 1], Tk[kk + 2]],
          ik = function(kk, ek, Ck, Xk, Sk, Tk) {
            let wk = -1,
              ik = -1,
              Gk = 1 / 0;
            for (let Vk = 0; Vk < kk.length; Vk += ek) {
              const ek = (Tk(Vk) ? 2 : 0) + (Xk(Vk) ? 1 : 0);
              if (ek < ik || Sk(Vk)) continue;
              const Yk = (kk[Vk] + .5 - Ck[0]) ** 2 + (kk[Vk + 1] + .5 - Ck[1]) ** 2 + (kk[Vk + 2] + .5 - Ck[2]) ** 2;
              (ek > ik || Yk < Gk) && (wk = Vk, ik = ek, Gk = Yk)
            }
            return wk
          }(Tk, 4, kk, (kk => 1 === Tk[kk + 3]), (kk => {
            const Xk = wk(kk);
            return WX(Xk, Ck) || this.foreseen.has(Xk.join()) || ek(Xk)
          }), (kk => function(kk, ek, Ck) {
            return (ek[0] + .5 - kk[0]) ** 2 + (ek[1] + .5 - kk[1]) ** 2 + (ek[2] + .5 - kk[2]) ** 2 <= Ck ** 2
          }(Xk, wk(kk), Sk)));
        return -1 === ik ? null : wk(ik)
      }
    }

    function mX(kk) {
      let [ek, Ck, Xk] = kk;
      const Sk = IC.k.cK / 2;
      return [Math.floor(ek), Math.floor(Ck), Math.floor(Xk), Math.floor(ek - Sk), Math.floor(ek + Sk), Math.floor(Ck + IC.k.AK), Math.floor(Xk - Sk), Math.floor(Xk + Sk)]
    }
    class OX {
      constructor(kk, ek, Ck) {
        this.api = kk, this.localPlayerId = ek, this.pickNext = Ck, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(kk) {
        const [ek, , Ck] = kk.cameraDirection, Xk = Math.hypot(ek, Ck);
        Xk > .001 && (this.heading = [ek / Xk, Ck / Xk])
      }
      tapped(kk, ek, Ck) {
        const Xk = HX(this.api, this.localPlayerId),
          {
            origin: Sk,
            direction: Tk
          } = this.api.getActionRay(),
          wk = [...Sk],
          ik = [
            [wk, [wk[0] + Tk[0] * Xk, wk[1] + Tk[1] * Xk, wk[2] + Tk[2] * Xk]]
          ];
        null !== kk && ik.push([wk, (0, DX.e)(kk)]), this.tap = {
          lines: ik,
          next: ek,
          ms: Ck
        }
      }
      filled(kk, ek) {
        this.tap = null, this.turnFrom(kk, ek), this.retry(ek)
      }
      arrived(kk, ek) {
        const {
          tap: Ck
        } = this;
        if (null === Ck || ek - Ck.ms > 1500) return null;
        const Xk = (0, DX.e)(kk);
        return (0, DX.i)(Ck.next, kk) || Ck.lines.some((kk => {
          let [ek, Ck] = kk;
          return function(kk, ek, Ck) {
            const Xk = [Ck[0] - ek[0], Ck[1] - ek[1], Ck[2] - ek[2]],
              Sk = [kk[0] - ek[0], kk[1] - ek[1], kk[2] - ek[2]],
              Tk = Xk[0] ** 2 + Xk[1] ** 2 + Xk[2] ** 2,
              wk = 0 === Tk ? 0 : Math.min(1, Math.max(0, (Sk[0] * Xk[0] + Sk[1] * Xk[1] + Sk[2] * Xk[2]) / Tk));
            return Math.hypot(Sk[0] - Xk[0] * wk, Sk[1] - Xk[1] * wk, Sk[2] - Xk[2] * wk)
          }(Xk, ek, Ck) <= .9
        })) ? (this.tap = null, this.turnFrom(kk, ek), Ck.ms) : null
      }
      turnFrom(kk, ek) {
        this.pending = {
          from: kk,
          ms: ek,
          turnMs: Math.max(50, Math.min(250, ek - this.lastFillMs))
        }, this.lastFillMs = ek
      }
      retry(kk) {
        const {
          pending: ek
        } = this;
        if (null === ek) return;
        if (kk - ek.ms > 1500) return void(this.pending = null);
        const Ck = this.pickNext((0, DX.e)(ek.from), (kk => (0, DX.i)(kk, ek.from)));
        if (null === Ck) return;
        this.pending = null;
        const {
          turning: Xk
        } = this;
        if (null !== Xk && kk < Xk.endMs && (0, DX.i)(Xk.to, Ck)) return;
        const Sk = this.api.getActionRay().origin,
          Tk = [Ck[0] + .5 - Sk[0], Ck[1] + .5 - Sk[1], Ck[2] + .5 - Sk[2]],
          wk = Math.hypot(Tk[0], Tk[2]);
        if (wk < .3) {
          const kk = Math.max(wk, .001);
          Tk[0] = this.heading[0] * kk, Tk[2] = this.heading[1] * kk
        }
        this.api.turnCamera(Tk, ek.turnMs), this.turning = {
          to: Ck,
          endMs: kk + ek.turnMs
        }
      }
    }
    class gX {
      constructor(kk, ek, Ck, Xk) {
        this.api = kk, this.localPlayerId = ek, this.juice = Ck, this.tracker = Xk, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new tC(kk), this.meshes = new WC.l(kk), this.outline = new tX(kk), this.nextCell = new vX(kk, ek, this.foreseen), this.turn = new OX(kk, ek, ((kk, ek) => this.nextCell.pickFrom(kk, ek)))
      }
      Rd(kk) {
        const ek = "active" === kk[0] ? `${kk[1]}|${kk[3]}|${kk[4]}|${kk[5]}|${kk[6]}` : "";
        if ("active" !== kk[0]) "built" === kk[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , Ck, Xk, Sk, Tk] = kk;
          ek !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = Ck) : Ck === this.layerY ? this.burstUnlisted(Xk) : Ck > this.layerY && this.finishLayer(Ck), this.layerY = Ck, this.layerCells.has(Ck) || this.layerCells.set(Ck, Xk.filter(NX)), this.ghostCells = Xk, this.palette = Sk, this.occupiedCells = Tk
        }
        ek !== this.blueprint && (this.tracker.show("active" === kk[0] && kk[2] ? {
          id: kk[1],
          y: kk[4]
        } : null), this.blueprint = ek, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((kk => this.api.blockNameToBlockId(kk))), this.chunkWatch.watch([...this.ghostCells.filter(NX), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(kk) {
        this.burstUnlisted([]), kk > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = kk)
      }
      pd() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const kk = performance.now();
        let ek = !1;
        for (const [Xk, Sk] of this.foreseen) {
          var Ck;
          if (kk - Sk > 1e3) this.foreseen.delete(Xk), ek = !0, (null === (Ck = this.lastFilled) || void 0 === Ck ? void 0 : Ck.join()) === Xk && (this.lastFilled = this.lastSeenFilled)
        }(ek || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(kk) {
        const ek = new Set;
        for (let Sk = 0; Sk < kk.length; Sk += 4) ek.add(`${kk[Sk]},${kk[Sk+1]},${kk[Sk+2]}`);
        const Ck = [],
          {
            ghostCells: Xk
          } = this;
        for (let Sk = 0; Sk < Xk.length; Sk += 4) {
          const kk = `${Xk[Sk]},${Xk[Sk+1]},${Xk[Sk+2]}`;
          !ek.has(kk) && this.open.delete(kk) && Ck.push(this.filledCell(Sk))
        }
        this.burst(Ck)
      }
      refresh() {
        const {
          ghostCells: kk,
          palette: ek,
          occupiedCells: Ck
        } = this, Xk = new WC.h, Sk = new Set, Tk = [], wk = [];
        let ik = 0;
        for (let Gk = 0; Gk < kk.length; Gk += 4) {
          const [Ck, Vk, Yk, dk] = [kk[Gk], kk[Gk + 1], kk[Gk + 2], kk[Gk + 3]], uk = this.api.getBlockId(Ck, Vk, Yk), Kk = `${Ck},${Vk},${Yk}`, Qk = zC(this.blockIds[dk], uk);
          !Qk && hC(uk) ? Xk.add(Ck, Vk, Yk, EC(ek[dk]), WC.f, (0, sC.e)(ek[dk])) : Qk ? this.open.has(Kk) && Tk.push(this.filledCell(Gk)) : Xk.add(Ck, Vk, Yk, WC.c, WC.b), Qk || ik++, !Qk && this.api.isBlockInLoadedChunk(Ck, Vk, Yk) && (Sk.add(Kk), wk.push(Ck, Vk, Yk, hC(uk) ? 0 : 1))
        }
        this.open = Sk, this.nextCell.setCells(wk), this.tracker.update(this.layerY, this.topLayerY, ik);
        for (let Gk = 0; Gk < Ck.length; Gk += 3) {
          const [kk, ek, Sk] = [Ck[Gk], Ck[Gk + 1], Ck[Gk + 2]];
          hC(this.api.getBlockId(kk, ek, Sk)) || Xk.add(kk, ek, Sk, WC.c, WC.b)
        }
        this.meshes.show(Xk.toArray()), this.burst(Tk), this.showNext(), this.turn.retry(performance.now())
      }
      burst(kk) {
        const ek = performance.now(),
          Ck = [];
        for (const [Sk, Tk, wk] of kk) {
          const kk = [Sk, Tk, wk];
          this.lastSeenFilled = kk, this.foreseen.delete(kk.join()) || Ck.push(kk)
        }
        const Xk = this.isHolding(ek);
        for (const Sk of Ck) {
          if (this.lastFilled = Sk, Xk && this.pressFilled) {
            this.turn.filled(Sk, ek);
            continue
          }
          const kk = this.turn.arrived(Sk, ek);
          if (null !== kk) {
            this.pressFilled = Xk;
            for (const [ek, Ck] of this.foreseen) Ck <= kk && this.foreseen.delete(ek)
          }
        }
        this.juice.filled(kk)
      }
      showNext() {
        var kk;
        this.outline.show(null !== (kk = this.aimed) && void 0 !== kk ? kk : this.nextCell.nK(this.lastFilled))
      }
      afterRender(kk) {
        var ek;
        this.turn.look(kk);
        const Ck = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === Ck ? null : Ck.position), this.outline.show(null !== (ek = this.aimed) && void 0 !== ek ? ek : this.nextCell.get())
      }
      isHolding(kk) {
        return null !== this.altMs && kk - this.altMs <= 500
      }
      attemptAltAction(kk) {
        const ek = performance.now();
        if (this.isHolding(ek) || (this.pressFilled = !1), this.altMs = ek, this.pressFilled) return "preventPlacement";
        const Ck = this.findAimed(kk);
        if (null !== Ck) return this.foreseen.set(Ck.join(), ek), this.lastFilled = Ck, this.aimed = null, this.showNext(), this.turn.filled(Ck, ek), this.pressFilled = !0, "preventPlacement";
        {
          const Ck = this.nextCell.get();
          null !== Ck && this.turn.tapped(kk, Ck, ek)
        }
      }
      holdPressOnEntity() {
        const kk = performance.now();
        this.pressFilled && this.isHolding(kk) && (this.altMs = kk)
      }
      findAimed(kk) {
        return function(kk, ek, Ck, Xk, Sk, Tk, wk) {
          const ik = kk.zW(ek),
            Gk = null === ik || null === kk.blockNameToBlockId(ik.name, !0) ? null : ik.name,
            Vk = kk.getPositionView(ek),
            {
              origin: Yk,
              direction: dk
            } = kk.getActionRay(),
            uk = zX(Xk, {
              from: Yk,
              dir: dk,
              reach: HX(kk, ek),
              solid: Ck
            }, (ek => {
              const Ck = [Xk[ek], Xk[ek + 1], Xk[ek + 2]];
              return !zC(Sk[Xk[ek + 3]], kk.getBlockId(...Ck)) && !wk.has(Ck.join()) && kk.isBlockInLoadedChunk(...Ck) && !WX(Ck, Vk)
            }), (kk => null === Gk || Gk === DC(Sk[Xk[kk + 3]])), (kk => null !== Tk && Xk[kk] === Tk[0] && Xk[kk + 1] === Tk[1] && Xk[kk + 2] === Tk[2]));
          return -1 === uk ? null : [Xk[uk], Xk[uk + 1], Xk[uk + 2]]
        }(this.api, this.localPlayerId, kk, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(kk) {
        const {
          ghostCells: ek
        } = this, [Ck, Xk, Sk] = EC(this.palette[ek[kk + 3]]);
        return [ek[kk], ek[kk + 1], ek[kk + 2], Ck, Xk, Sk]
      }
    }

    function NX(kk, ek) {
      return ek % 4 !== 3
    }
    class BX {
      constructor(kk) {
        this.api = kk, this.sent = !1
      }
      pd() {
        this.sent || ik.b.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var FX = Ck(4162),
      kS = Ck(66135);

    function eS(kk, ek, Ck) {
      const Xk = [255 * kk, 255 * ek, 255 * Ck],
        [Sk, Tk, wk] = Xk.map((kk => kk + .4 * (255 - kk)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / kS.b,
        maxLifeTime: .55 / kS.b,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * kS.b * kS.b, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...Xk, 1],
          maxColor: [Sk, Tk, wk, 1]
        }, {
          timeFraction: 1,
          minColor: [...Xk, 0],
          maxColor: [Sk, Tk, wk, 0]
        }],
        blendMode: FX.c.Standard
      }
    }
    const CS = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / kS.b,
      maxLifeTime: .9 / kS.b,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * kS.b * kS.b, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: FX.c.OneOne
    };
    class XS {
      constructor(kk, ek) {
        this.api = kk, this.localPlayerId = ek, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(kk) {
        if (this.api.particlesEnabled())
          for (const [ek, Ck, Xk, Sk, Tk, wk] of kk.slice(0, 3)) {
            const kk = `${Sk},${Tk},${wk}`;
            let ik = this.chips.get(kk);
            void 0 === ik && (ik = this.api.createParticles(eS(Sk, Tk, wk), {
              pos: [ek + .5, Ck + .5, Xk + .5]
            }), this.chips.set(kk, ik));
            for (let ek = 0; ek < 8; ek++) this.setPoint(ek, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            ik.emitPoints([ek + .5, Ck + .5, Xk + .5], this.points, 8)
          }
      }
      layerDone(kk) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const ek = kk.length / 3;
        if (0 === ek || !this.api.particlesEnabled()) return;
        const Ck = Math.min(ek, 48),
          [Xk, Sk, Tk] = [kk[0] + .5, kk[1] + 1, kk[2] + .5];
        let wk = 0;
        for (let ik = 0; ik < Ck; ik++) {
          const Gk = 3 * Math.floor(ik * ek / Ck);
          for (let ek = 0; ek < 2; ek++) this.setPoint(wk++, kk[Gk] + Math.random() - Xk, kk[Gk + 1] + 1 - Sk, kk[Gk + 2] + Math.random() - Tk, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(CS, {
          pos: [Xk, Sk, Tk]
        }), this.sparkles.emitPoints([Xk, Sk, Tk], this.points, wk)
      }
      dispose() {
        var kk;
        for (const ek of this.chips.values()) ek.stop();
        this.chips.clear(), null === (kk = this.sparkles) || void 0 === kk || kk.stop(), this.sparkles = null
      }
      setPoint(kk, ek, Ck, Xk, Sk) {
        const Tk = 4 * kk;
        this.points[Tk] = ek, this.points[Tk + 1] = Ck, this.points[Tk + 2] = Xk, this.points[Tk + 3] = Sk
      }
    }
    const SS = "SpecialAction1",
      oS = "KeyY",
      TS = "KeyX";

    function wS(kk) {
      let {
        placement: ek
      } = kk;
      const Ck = (0, Gk.i)(gC, ek.getView()),
        {
          t: Xk
        } = (0, Yk.D)(),
        {
          isTouchScreen: Sk
        } = (0, ik.r)(["isTouchScreen"]),
        wk = (0, Tk.useContext)(Rk),
        dk = null !== Ck,
        Qk = dk && !Ck.blocked && !Ck.waiting;
      if ((0, Ak.d)((kk => dk && !kk.repeat && !(0, yk.isTypingInInput)() && !(0, Kk.t)() && !Sk), (kk => {
          const Ck = function(kk, ek, Ck) {
            if (kk === TS) return ek.stop;
            if (kk === oS) return Ck ? ek.build : GS;
            return Vk.t[SS].includes(kk) ? ek.rotate : null
          }(kk.code, ek, Qk);
          null !== Ck && (kk.stopPropagation(), Ck())
        })), !dk) return null;
      let Pk = Sk ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return Ck.blocked ? Pk = "plotsGame:placementOffPlot" : Ck.toClear > 0 ? Pk = "plotsGame:placementClear" : "placeSpot" !== wk.hint && "placeBuild" !== wk.hint || (Pk = null), (0, Lk.jsx)(Jk.f, {
        placement: "bottom",
        children: (0, Lk.jsxs)("div", {
          ref: wk.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, Lk.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: Xk(Zk(Ck.id).displayName.translationKey)
          }), null !== Pk && (0, Lk.jsx)("div", {
            className: uk()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: Ck.refusals > 0
            }),
            children: Xk(Pk)
          }, Ck.refusals), (0, Lk.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, Lk.jsxs)(uX.d, {
              onClick: ek.rotate,
              children: [(0, Lk.jsx)(iS, {
                noaAction: SS
              }), Xk("plotsGame:placementRotate")]
            }), (0, Lk.jsxs)(uX.S, {
              onClick: ek.stop,
              children: [(0, Lk.jsx)(iS, {
                keyCode: TS
              }), Xk("general:cancel")]
            }), (0, Lk.jsx)("span", {
              ref: wk.buildRef,
              className: uk()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === wk.hint && Qk && Sk
              }),
              children: (0, Lk.jsxs)(uX.i, {
                disabled: !Qk,
                onClick: ek.build,
                children: [(0, Lk.jsx)(iS, {
                  keyCode: oS
                }), Xk("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function iS(kk) {
      return (0, Lk.jsx)(ck.c, {
        className: "PlotsPlacementKey",
        ...kk
      })
    }

    function GS() {}
    var VS = Ck(4689),
      YS = Ck(7323),
      dS = Ck(2816),
      uS = Ck(1566);
    const KS = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function QS(kk) {
      let {
        hud: ek
      } = kk;
      const Ck = (0, Gk.i)(ue, ek.getPlot()),
        [Xk, Sk] = (0, Tk.useState)(null),
        wk = (0, YS.M)(Xk);
      if ("none" === Ck[0]) return null;
      const [, ik, Vk, Yk, dk, Kk] = Ck;
      return (0, Lk.jsx)("div", {
        className: uk()("PlotsPlotBannerContainer", {
          Below: wk
        }),
        children: (0, Lk.jsx)(JS, {
          plotX: ik,
          plotZ: Vk,
          ownerName: Yk,
          ownerId: dk,
          relation: Kk,
          plaqueRef: Sk
        }, `${ik},${Vk}`)
      })
    }

    function JS(kk) {
      var ek, Ck;
      let {
        plotX: Xk,
        plotZ: Sk,
        ownerName: Tk,
        ownerId: wk,
        relation: ik,
        plaqueRef: Gk
      } = kk;
      const {
        t: Vk
      } = (0, Yk.D)(), dk = (0, dS.i)("hiddenPlayerNames"), Kk = (0, dS.i)("players"), Qk = null === wk ? null : null !== (ek = null === (Ck = Kk.byId[wk]) || void 0 === Ck ? void 0 : Ck.cosmetics) && void 0 !== ek ? ek : null, Jk = Vk("plotsGame:plotBannerCoords", {
        x: Xk,
        z: Sk
      }), xk = "own" === ik || null !== Tk;
      return (0, Lk.jsxs)("div", {
        ref: Gk,
        className: uk()("PlotsPlotBanner", {
          Own: "own" === ik,
          Shared: "shared" === ik
        }),
        role: "status",
        children: [(0, Lk.jsxs)("span", {
          className: uk()("PlotsPlotBannerSeal", {
            Face: null !== Qk
          }),
          children: [null !== Qk && (0, Lk.jsx)(VS.e, {
            cosmetics: Qk
          }), null === Qk && (0, Lk.jsx)(Pk.c, {
            name: KS[ik]
          })]
        }), (0, Lk.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, Lk.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === ik && Vk("plotsGame:plotBannerYours"), "own" !== ik && null !== Tk && Vk("plotsGame:plotBannerOwner", {
              name: (0, uS.e)(Tk, dk)
            }), !xk && Jk]
          }), xk && (0, Lk.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [Jk, "shared" === ik && (0, Lk.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: Vk("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const PS = function(kk, ek, Ck, Xk) {
      let {
        localPlayerId: Sk
      } = Xk;
      const ik = new Je;
      let Gk = null,
        Vk = null,
        Yk = null,
        dk = null,
        uk = null,
        Kk = null;
      const Qk = [];
      return {
        onCreate: kk => {
          Gk = new XS(kk, Sk);
          const ek = new de;
          Vk = new gX(kk, Sk, Gk, ek), Yk = new BC(kk, Sk), dk = new jk(kk, Yk), uk = new dX(kk, Sk, Vk.nextCell), Kk = new BX(kk), Qk.push((0, wk.P)((0, Tk.createElement)(GX, {
            hud: ik,
            guide: uk,
            tracker: ek,
            placement: Yk
          }, (0, Tk.createElement)(QS, {
            hud: ik
          }), (0, Tk.createElement)(hk, {
            journal: dk
          }), (0, Tk.createElement)(SX, {
            placement: Yk
          }), (0, Tk.createElement)(wS, {
            placement: Yk
          })), {
            content: (0, Tk.createElement)(LX, {
              journal: dk,
              hud: ik,
              guide: uk
            })
          }))
        },
        pd: () => {
          Kk.pd(), Vk.pd(), Yk.pd(), dk.pd()
        },
        onPlayerAttemptAltAction: (kk, ek, Ck, Xk, Sk, Tk) => {
          if (null !== Tk) return void Vk.holdPressOnEntity();
          const wk = void 0 === ek ? null : [ek, Ck, Xk];
          return Vk.attemptAltAction(wk)
        },
        onPlayerClickUp: () => {
          Vk.endPress()
        },
        onAfterRender: (kk, ek) => {
          Yk.afterRender(ek), Vk.afterRender(ek), uk.afterRender(ek)
        },
        onClose: () => {
          for (const kk of Qk) kk();
          Gk.dispose(), Vk.dispose(), Yk.dispose(), Gk = null, Vk = null, Yk = null, dk = null, uk = null, Kk = null
        },
        onReceivedMessageFromServer: (kk, ek) => {
          if ("plotsPlot" === kk) ik.receivePlot(ek);
          else if ("plotsBlueprint" === kk) {
            const kk = ek;
            Vk.Rd(kk), Yk.Rd(kk)
          } else "plotsJournal" === kk ? dk.Rd(ek) : "plotsJournalOpen" === kk ? dk.openFromServer(ek) : "plotsPreviewEnd" === kk ? Yk.endFromServer() : "plotsGuide" === kk ? ik.receiveGuide(ek) : "plotsGuideDone" === kk && ik.receiveGuideDone()
        }
      }
    }
  },
  66135: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Xk,
      e: () => ik,
      g: () => Sk
    });
    const Xk = 1 / .6;

    function Sk(kk, ek, Ck) {
      return {
        at: kk,
        colours: [ek, Ck],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const Tk = {
      kind: "smokePuff"
    };

    function wk(kk) {
      const [
        [ek, Ck, Xk],
        [Sk, Tk, wk]
      ] = kk.colours, [ik, Gk] = "number" === typeof kk.alpha ? [kk.alpha, kk.alpha] : kk.alpha, Vk = {
        minColor: [ek, Ck, Xk, ik],
        maxColor: [Sk, Tk, wk, Gk]
      }, Yk = [{
        timeFraction: 0,
        ...Vk
      }];
      return kk.hold && Yk.push({
        timeFraction: kk.hold,
        ...Vk
      }), Yk.push({
        timeFraction: 1,
        minColor: [ek, Ck, Xk, 0],
        maxColor: [Sk, Tk, wk, 0]
      }), Yk
    }
    class ik {
      constructor(kk, ek, Ck) {
        this.style = kk, this.capacity = ek, this.half = Ck, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(kk, ek, Ck) {
        var Xk;
        let Sk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Ck === this.lastFrame) return !1;
        if (this.lastFrame = Ck, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const Tk = null !== (Xk = this.particles) && void 0 !== Xk ? Xk : this.make(kk, ek, Ck);
        return Tk && (Tk.moveTo(ek, this.half), Tk.emit(Sk)), !0
      }
      make(kk, ek, Ck) {
        if (Ck - this.failedFrame < this.retryFrames && Ck >= this.failedFrame) return null;
        const Sk = kk.createParticles(function(kk, ek) {
          var Ck, Sk;
          return {
            texture: null !== (Ck = kk.texture) && void 0 !== Ck ? Ck : kk.soft ? Tk : "square_particle",
            capacity: ek,
            minLifeTime: kk.life[0] / Xk,
            maxLifeTime: kk.life[1] / Xk,
            minEmitPower: kk.power[0] * Xk,
            maxEmitPower: kk.power[1] * Xk,
            minSize: kk.size[0],
            maxSize: kk.size[1],
            emitRate: 0,
            gravity: [0, kk.lift * Xk * Xk, 0],
            dir1: [-kk.spread, 1, -kk.spread],
            dir2: [kk.spread, 1, kk.spread],
            colorGradients: kk.ramp ? (Sk = kk.ramp, Sk.map((kk => {
              let {
                at: ek,
                colours: [
                  [Ck, Xk, Sk],
                  [Tk, wk, ik]
                ],
                alpha: Gk
              } = kk;
              return {
                timeFraction: ek,
                minColor: [Ck, Xk, Sk, Gk],
                maxColor: [Tk, wk, ik, Gk]
              }
            }))) : wk(kk),
            blendMode: kk.blendMode,
            shrinkFrom: kk.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: ek,
          half: this.half
        });
        return Sk.isLive() ? (this.retryFrames = 0, this.particles = Sk, Sk) : (Sk.dispose(), this.failedFrame = Ck, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var kk;
        null === (kk = this.particles) || void 0 === kk || kk.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  43549: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk,
      g: () => ik,
      h: () => Gk
    });
    const Xk = new Map,
      Sk = [];

    function Tk() {
      for (const kk of Sk) kk()
    }

    function wk(kk) {
      var ek;
      return Xk.set(kk, (null !== (ek = Xk.get(kk)) && void 0 !== ek ? ek : 0) + 1), Tk(), () => {
        const ek = Xk.get(kk) - 1;
        0 === ek ? Xk.delete(kk) : Xk.set(kk, ek), Tk()
      }
    }

    function ik() {
      return [...Xk.keys()]
    }

    function Gk(kk) {
      Sk.push(kk)
    }
  },
  39870: (kk, ek, Ck) => {
    Ck.d(ek, {
      B: () => hk,
      D: () => jk,
      G: () => Dk,
      b: () => Gk,
      f: () => ak,
      g: () => ik,
      h: () => Mk,
      k: () => fk,
      l: () => Rk,
      p: () => rk,
      q: () => bk,
      r: () => nk,
      u: () => Lk,
      y: () => zk
    });
    var Xk = Ck(34);
    const Sk = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Tk = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      wk = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      ik = Tk.filter((kk => "docsButton" !== kk)),
      Gk = wk.filter((kk => "aiHelperButton" !== kk)),
      Vk = "codeEditorTutorials",
      Yk = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      dk = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let uk = null,
      Kk = null;
    const Qk = new Set,
      Jk = new Set;
    let Pk = null;
    const xk = new Set,
      ck = new Set;

    function Ak() {
      ck.forEach((kk => {
        kk()
      }))
    }

    function yk() {
      if (!uk) {
        const kk = Xk.f.getItem(Vk);
        uk = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof kk && null !== kk ? kk : {}
        }
      }
      return uk
    }

    function Uk(kk) {
      const ek = yk();
      ek[kk] || (uk = {
        ...ek,
        [kk]: !0
      }, Xk.f.setItem(Vk, uk))
    }

    function Rk(kk) {
      return "docsOverview" === kk ? Tk : "aiHelperOverview" === kk ? wk : Kk ? Sk[Kk] : []
    }

    function lk(kk) {
      return ("worldCodeButton" !== kk || !yk().worldCodeIntroShown) && !xk.has(kk)
    }

    function pk(kk) {
      var ek;
      return (null === (ek = Pk) || void 0 === ek ? void 0 : ek.name) === kk ? Pk.stepsDone : Qk
    }

    function nk(kk, ek) {
      if (! function(kk) {
          return Pk ? Pk.name === kk : "welcome" === kk
        }(kk) || !lk(ek) || pk(kk).has(ek)) return !1;
      if (Pk) return !0;
      const Ck = Yk[ek];
      return Ck ? !yk()[Ck] || Jk.has(ek) : !yk()[dk[kk]]
    }

    function fk(kk) {
      var ek;
      return null !== (ek = Rk(kk).find((ek => nk(kk, ek)))) && void 0 !== ek ? ek : null
    }

    function Zk(kk) {
      var ek;
      Uk(dk[kk]), (null === (ek = Pk) || void 0 === ek ? void 0 : ek.name) === kk && (Pk = null)
    }

    function ak(kk) {
      const ek = (Pk ? [Pk.name] : ["welcome", "docsOverview"]).find((ek => fk(ek) === kk));
      if (!ek) return;
      pk(ek).add(kk);
      const Ck = Yk[kk];
      Ck && (Uk(Ck), Pk || Jk.add(kk)), null === fk(ek) && Zk(ek), Ak()
    }

    function qk(kk, ek) {
      const Ck = Rk(kk),
        Xk = pk(kk);
      for (let Sk = Ck.indexOf(ek) - 1; Sk >= 0; Sk--)
        if (Xk.has(Ck[Sk]) && lk(Ck[Sk])) return Ck[Sk];
      return null
    }

    function bk(kk, ek) {
      return null !== qk(kk, ek)
    }

    function rk(kk, ek) {
      const Ck = qk(kk, ek);
      Ck && (pk(kk).delete(Ck), Ak())
    }

    function Mk(kk) {
      Zk(kk), "welcome" === kk && Rk("welcome").forEach((kk => {
        const ek = Yk[kk];
        ek && Uk(ek)
      })), Ak()
    }

    function jk(kk) {
      Pk = {
        name: kk,
        stepsDone: new Set
      }, Ak()
    }

    function Lk() {
      (Pk || 0 !== Qk.size || 0 !== Jk.size) && (Pk = null, Qk.clear(), Jk.clear(), Ak())
    }

    function zk(kk, ek) {
      const Ck = ek ? kk : Kk === kk ? null : Kk;
      Ck !== Kk && (Kk = Ck, Ak())
    }

    function hk(kk, ek) {
      xk.has(kk) === ek && (ek ? xk.delete(kk) : xk.add(kk), Ak())
    }

    function Dk(kk) {
      return ck.add(kk), () => {
        ck.delete(kk)
      }
    }
  },
  66748: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => wk,
      e: () => dk
    });
    var Xk = Ck(10567),
      Sk = Ck(10589),
      Tk = Ck(10602);
    const wk = [0, 0, 0, 1, 1, 1],
      ik = (0, Sk.b)([
        [2, 0, 2, 6, 6, 6]
      ]),
      Gk = (0, Sk.b)([
        [3, 0, 3, 5, 5, 5]
      ]),
      Vk = (0, Sk.b)([
        [3, 3, 3, 5, 8, 5]
      ]),
      Yk = [0, 1, 2, 3].map((kk => (0, Sk.b)((0, Sk.o)([
        [3, 2, 0, 5, 7, 3]
      ], kk))));

    function dk(kk) {
      const {
        Tm: ek,
        model: Ck,
        blockModel: Sk,
        meta: dk
      } = Xk.h[kk];
      return void 0 !== ek ? ek : "CentreCross" === Ck ? ik : null !== Sk && void 0 !== Sk && Sk.startsWith("torch") ? dk.halfblockPlacement === Tk.d.side ? Yk[dk.rot - 1] : dk.halfblockPlacement === Tk.d.top ? Vk : Gk : wk
    }
  },
  66150: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Gk,
      h: () => ik
    });
    var Xk = Ck(10567),
      Sk = Ck(10606),
      Tk = Ck(10614);
    const wk = Sk.m.map((kk => {
      let {
        dx: ek,
        dz: Ck
      } = kk;
      return [ek, 0, Ck]
    }));

    function ik(kk) {
      const ek = Xk.h[kk];
      return !!ek && kk !== Xk.c && !ek.model && !ek.Md && !1 !== ek.solid && !ek.Tm
    }
    class Gk {
      constructor(kk) {
        this.model = kk, this.reshapeOffsets = [...wk, [0, -1, 0]]
      }
      handles(kk) {
        const ek = Xk.h[kk];
        return (null === ek || void 0 === ek ? void 0 : ek.model) === this.model && void 0 !== ek.attachedTop
      }
      affects(kk) {
        return this.handles(kk) || ik(kk) || (0, Tk.t)(Xk.h[kk])
      }
      shape(kk, ek, Ck, wk, Gk) {
        let Vk = this.handles(kk(ek, Ck + 1, wk)) ? Sk.i : 0;
        return Sk.m.forEach(((Gk, Yk) => {
          let {
            dx: dk,
            dz: uk
          } = Gk;
          const Kk = kk(ek + dk, Ck, wk + uk);
          (this.handles(Kk) || ik(Kk) || function(kk, ek) {
            const Ck = Xk.h[kk];
            return (0, Tk.t)(Ck) && (0, Tk.o)(Ck.meta.rot) === (0 !== Sk.m[ek].dx)
          }(Kk, Yk)) && (Vk |= 1 << Yk)
        })), (0, Xk.k)((0, Sk.k)(Xk.h[Gk].meta.rootName, Vk))
      }
    }
  },
  43284: (kk, ek, Ck) => {
    function Xk(kk, ek) {
      return null === kk || null === ek ? kk === ek : kk[0] === ek[0] && kk[1] === ek[1] && kk[2] === ek[2]
    }

    function Sk(kk) {
      return [kk[0] + .5, kk[1] + .5, kk[2] + .5]
    }
    Ck.d(ek, {
      e: () => Sk,
      i: () => Xk
    })
  },
  43355: (kk, ek, Ck) => {
    function Xk(kk) {
      return kk.includes("Leaf Bed")
    }

    function Sk(kk) {
      return / Bed(?: Head)?(?:\||$)/.test(kk) && !Xk(kk)
    }

    function Tk(kk) {
      return kk.includes(" Strongbed")
    }

    function wk(kk) {
      return Xk(kk) || Sk(kk) || Tk(kk)
    }
    Ck.d(ek, {
      e: () => wk,
      g: () => Xk,
      i: () => Tk,
      j: () => Sk
    })
  },
  43349: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => ik
    });
    var Xk = Ck(43355),
      Sk = Ck(10567);
    let Tk = null;

    function wk() {
      if (null !== Tk) return Tk;
      const kk = [],
        ek = [],
        Ck = [],
        wk = [];
      for (const Tk of Object.keys(Sk.n))(0, Xk.g)(Tk) ? kk.push(Tk) : (0, Xk.j)(Tk) && ek.push(Tk), (0, Xk.i)(Tk) && Ck.push(Tk), (Tk.includes(" Bed Head") || Tk.includes(" Strongbed Head")) && wk.push(Tk);
      return Tk = {
        leafBeds: kk,
        woolBeds: ek,
        strongBeds: Ck,
        beds: [...kk, ...ek, ...Ck],
        bedHeads: wk
      }, Tk
    }
    const ik = {
      get leafBeds() {
        return wk().leafBeds
      },
      get woolBeds() {
        return wk().woolBeds
      },
      get strongBeds() {
        return wk().strongBeds
      },
      get beds() {
        return wk().beds
      },
      get bedHeads() {
        return wk().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  66139: (kk, ek, Ck) => {
    Ck.d(ek, {
      C: () => yk,
      e: () => Kk,
      g: () => dk,
      h: () => uk,
      j: () => Qk,
      l: () => Pk,
      m: () => Jk,
      q: () => xk,
      s: () => ck,
      u: () => Yk,
      y: () => Ak
    });
    var Xk = Ck(10567),
      Sk = Ck(10657),
      Tk = Ck(10665),
      wk = Ck(10668);
    let ik;

    function Gk(kk, ek, Ck) {
      return 64 * (kk - 1 + Number(kk === Tk.n && void 0 !== Ck && (0, Tk.Z)(ek, Ck))) + ek
    }

    function Vk() {
      if (ik) return ik;
      let kk = 0;
      for (const Sk of Object.keys(Xk.h)) kk = Math.max(kk, Xk.h[Sk].id);
      const ek = {
          rootOf: new Uint16Array(kk + 1),
          maskOf: new Int8Array(kk + 1).fill(-1),
          variants: new Map,
          joinableOf: new Uint8Array(kk + 1),
          fixedOf: new Uint8Array(kk + 1),
          paneAxisOf: new Uint8Array(kk + 1),
          paneRootOf: new Uint16Array(kk + 1),
          paneArmsOf: new Uint8Array(kk + 1),
          paneSheetOf: new Uint8Array(kk + 1),
          paneVariants: new Map,
          lookOf: new Uint16Array(kk + 1)
        },
        Ck = (kk, Ck, Sk, wk, ik, Vk, Yk) => {
          const dk = (0, Xk.k)(ik);
          ek.paneAxisOf[dk] = Sk, ek.paneRootOf[dk] = kk, Sk === Tk.n && (ek.paneArmsOf[dk] = wk & Tk.c), ek.paneSheetOf[dk] = null !== Yk && void 0 !== Yk ? Yk : 0, ek.lookOf[dk] = Ck, Vk && (ek.rootOf[dk] = kk, ek.maskOf[dk] = wk, ek.joinableOf[dk] = Sk === Tk.n ? 0 : (0, Tk.M)(Sk));
          let uk = ek.paneVariants.get(kk);
          uk || (uk = [], ek.paneVariants.set(kk, uk)), uk[Gk(Sk, wk, Yk)] = dk
        },
        Vk = (kk, ek, Xk, Sk, wk) => {
          const ik = (0, Tk.P)(Xk);
          for (const Gk of (0, Tk.bb)(Xk) ? [ik, (0, Tk.hb)(ik)] : [(0, Tk.L)(Xk)]) Ck(kk, ek, Tk.n, Xk, (0, Tk.Y)(Sk, Tk.n, Xk, Gk), wk, Gk)
        };
      for (const wk of Object.keys(Xk.h)) {
        const kk = Xk.h[wk];
        if (Number.isNaN(Number(wk)) && "" === kk.meta.metaStr)
          if ((0, Sk.y)(wk, Xk.h)) {
            const ik = [];
            for (let Ck = 0; Ck <= Sk.e; Ck++) {
              const Tk = (0, Xk.k)((0, Sk.v)(wk, Ck));
              ik.push(Tk), ek.rootOf[Tk] = kk.id, ek.maskOf[Tk] = Ck, ek.joinableOf[Tk] = Sk.e, Tk !== kk.id && 0 !== Ck && (ek.lookOf[Tk] = kk.id)
            }
            ek.variants.set(kk.id, ik);
            const Gk = (0, Xk.k)((0, Tk.S)(wk), !0);
            if (null !== Gk) {
              for (const ek of [Tk.i, Tk.f])
                for (const Xk of (0, Tk.Q)(ek)) Ck(Gk, kk.id, ek, Xk, (0, Tk.Y)((0, Tk.S)(wk), ek, Xk), !0, ek);
              for (const ek of Tk.m)
                for (const Ck of Tk.t) Vk(Gk, kk.id, ek | Ck, (0, Tk.S)(wk), !0)
            }
          } else if ((0, Tk.fb)(wk)) {
          const ek = (0, Tk.S)(wk),
            Sk = (0, Xk.k)(ek, !0);
          if (null !== Sk) {
            for (const Xk of [Tk.i, Tk.f]) Ck(Sk, kk.id, Xk, 0, (0, Tk.jb)(ek, Xk), !1, Xk);
            for (const Ck of Tk.m) Vk(Sk, kk.id, Ck, ek, !1)
          }
        }
      }
      for (const Tk of Object.keys(Xk.h)) {
        var Yk;
        const kk = Xk.h[Tk];
        if (!Number.isNaN(Number(Tk)) || !0 !== kk.connectedTexture || !((0, wk.v)(Tk) in Xk.h)) continue;
        const Ck = (0, wk.r)(null !== (Yk = kk.texturePerSide) && void 0 !== Yk ? Yk : []),
          ik = [];
        for (let Gk = 0; Gk < 16; Gk++) {
          const Vk = (0, wk.u)(Ck, Gk),
            Yk = (0, Xk.k)((0, wk.x)(Tk, Vk, Ck));
          ik[Vk] = Yk, ek.rootOf[Yk] = kk.id, ek.maskOf[Yk] = Vk, ek.joinableOf[Yk] = Sk.e & ~Ck, ek.fixedOf[Yk] = Ck
        }
        ek.variants.set(kk.id, ik)
      }
      return ik = ek, ek
    }

    function Yk(kk) {
      return Vk().rootOf[kk] || void 0
    }

    function dk(kk) {
      var ek;
      return null !== (ek = Vk().maskOf[kk]) && void 0 !== ek ? ek : -1
    }

    function uk(kk) {
      var ek;
      return null !== (ek = Vk().joinableOf[kk]) && void 0 !== ek ? ek : 0
    }

    function Kk(kk) {
      var ek;
      return null !== (ek = Vk().fixedOf[kk]) && void 0 !== ek ? ek : 0
    }

    function Qk(kk) {
      var ek;
      return null !== (ek = Vk().paneAxisOf[kk]) && void 0 !== ek ? ek : 0
    }

    function Jk(kk) {
      return Vk().paneRootOf[kk] || void 0
    }

    function Pk(kk) {
      var ek;
      return null !== (ek = Vk().paneArmsOf[kk]) && void 0 !== ek ? ek : 0
    }

    function xk(kk) {
      return Vk().paneSheetOf[kk] || void 0
    }

    function ck(kk, ek, Ck, Xk) {
      var Sk;
      if (ek === Tk.n && (0, Tk.bb)(Ck) && void 0 === Xk) throw new Error(`The L of ${kk} with joins ${Ck} needs its sheet`);
      const wk = 0 === (Ck & ~(ek === Tk.n ? 63 : (0, Tk.M)(ek))) ? null === (Sk = Vk().paneVariants.get(kk)) || void 0 === Sk ? void 0 : Sk[Gk(ek, Ck, Xk)] : void 0;
      if (void 0 === wk) throw new Error(`No glass pane variant of ${kk} across ${ek} with joins ${Ck}`);
      return wk
    }

    function Ak(kk, ek) {
      const Ck = Yk(kk),
        Xk = Qk(kk);
      if (void 0 === Ck) throw new Error(`${kk} is no connected glass`);
      return 0 === Xk ? function(kk, ek) {
        var Ck;
        const Xk = null === (Ck = Vk().variants.get(kk)) || void 0 === Ck ? void 0 : Ck[ek];
        if (void 0 === Xk) throw new Error(`No connected glass variant of ${kk} with joins ${ek}`);
        return Xk
      }(Ck, ek) : ck(Ck, Xk, ek, xk(kk))
    }

    function yk(kk, ek) {
      const Ck = Yk(kk),
        Xk = Qk(kk);
      return void 0 !== Ck && Xk !== Tk.n && Yk(ek) === Ck && Qk(ek) === Xk
    }
  },
  66687: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);