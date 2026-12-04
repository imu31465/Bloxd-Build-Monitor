export const id = 243;
export const ids = [243];
export const modules = {
  42508: (ss, Ms, qs) => {
    var Ps = {
      "./breach-zero-uncaught.webp": 42514,
      "./breach-zero.webp": 42522,
      "./brood-father-uncaught.webp": 42530,
      "./brood-father.webp": 42534,
      "./carousel-uncaught.webp": 42536,
      "./carousel.webp": 42538,
      "./deadlock-uncaught.webp": 42544,
      "./deadlock.webp": 42546,
      "./doom-warlord-uncaught.webp": 42553,
      "./doom-warlord.webp": 42558,
      "./frost-revenant-uncaught.webp": 42563,
      "./frost-revenant.webp": 42568,
      "./hollow-choir-uncaught.webp": 42570,
      "./hollow-choir.webp": 42575,
      "./magma-warden-uncaught.webp": 42580,
      "./magma-warden.webp": 42585,
      "./patient-zero-uncaught.webp": 42590,
      "./patient-zero.webp": 42599,
      "./siege-engine-uncaught.webp": 42608,
      "./siege-engine.webp": 42610,
      "./warp-stalker-uncaught.webp": 42612,
      "./warp-stalker.webp": 42616
    };

    function as(ss) {
      var Ms = Ys(ss);
      return qs(Ms)
    }

    function Ys(ss) {
      if (!qs.o(Ps, ss)) {
        var Ms = new Error("Cannot find module '" + ss + "'");
        throw Ms.code = "MODULE_NOT_FOUND", Ms
      }
      return Ps[ss]
    }
    as.keys = function() {
      return Object.keys(Ps)
    }, as.resolve = Ys, ss.exports = as, as.id = 42508
  },
  36476: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => bs
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(1552);

    function bs(ss) {
      let {
        owned: Ms,
        total: qs
      } = ss;
      return qs <= 1 ? null : (0, Ys.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: qs
        }, ((ss, qs) => (0, Ys.jsx)("span", {
          className: as()("TierPip", {
            Filled: qs < Ms
          })
        }, qs)))
      })
    }
  },
  42504: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => dq
    });
    var Ps = qs(60);
    var as = qs(25),
      Ys = qs(2495),
      bs = qs(28),
      gs = qs(3841),
      vs = qs(1345),
      Fs = qs.n(vs),
      zs = qs(1777),
      Xs = qs(1467),
      ds = qs(5876),
      os = qs(1800),
      Bs = qs(1785),
      Os = qs(2500),
      is = qs(1679),
      Ds = qs(2334),
      ts = qs(2431),
      Gs = qs(110);
    const Zs = qs(42508),
      Us = Object.fromEntries(Zs.keys().map((ss => [ss.replace(/^\.\/(.*)\.webp$/, "$1"), Zs(ss)]))),
      Qs = new Set;

    function Ws(ss, Ms) {
      const qs = Ms ? ss : `${ss}-uncaught`,
        Ps = (0, Gs.b)(Us, qs);
      return void 0 !== Ps || Qs.has(qs) || (Qs.add(qs), console.warn(`Containment Breach has no mugshot ${qs}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), Ps
    }
    var Es = qs(1552);
    const cs = "containmentBreach",
      Ss = "Gold Coin";

    function ps(ss) {
      let {
        open: Ms,
        onDismiss: qs,
        title: Ps,
        className: as,
        decor: Ys,
        headerExtra: bs,
        status: gs,
        statusRefused: vs = !1,
        children: zs
      } = ss;
      const Xs = `${as}Title`;
      return (0, Es.jsx)(ds.b, {
        show: Ms,
        close: qs,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, Es.jsxs)("section", {
          className: Fs()("ContainmentBoardPanel", as),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Xs,
          children: [Ys && (0, Es.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: Ys
          }), (0, Es.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, Es.jsx)("h2", {
              id: Xs,
              className: "VisuallyHidden",
              children: Ps
            }), bs, (0, Es.jsx)(Bs.f, {
              onClick: qs
            })]
          }), (0, Es.jsx)("div", {
            className: "BoardBody",
            children: zs
          }), void 0 !== gs && (0, Es.jsx)("footer", {
            className: Fs()("BoardStatus", {
              Refused: vs
            }),
            children: gs
          })]
        })
      })
    }

    function Hs(ss) {
      let {
        itemName: Ms
      } = ss;
      return (0, Es.jsx)(Os.b, {
        itemName: Ms,
        amount: 0
      })
    }

    function Ks(ss) {
      let {
        anomalyId: Ms,
        caught: qs
      } = ss;
      const as = (0, Ps.useRef)(null);
      return (0, os.b)(as, !qs), (0, Es.jsx)("span", {
        ref: as,
        className: Fs()("BoardMugshot", {
          Uncaught: !qs
        }),
        children: (0, Es.jsx)("img", {
          src: Ws(Ms, qs),
          alt: "",
          draggable: !1
        })
      })
    }

    function ns(ss) {
      let {
        itemName: Ms,
        amount: qs,
        fb: Ps,
        inTile: as = !1
      } = ss;
      return (0, Es.jsx)(is.f, {
        delayShow: 200,
        hoverOnly: as,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, Es.jsx)(ks, {
          itemName: Ms,
          amount: qs,
          fb: Ps
        }),
        children: (0, Es.jsxs)("span", {
          className: Fs()("BoardChip", {
            Short: void 0 !== Ps && Ps < qs
          }),
          children: [(0, Es.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, Es.jsx)(Hs, {
              itemName: Ms
            })
          }), qs.toLocaleString()]
        })
      })
    }
    const Is = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function ks(ss) {
      var Ms;
      let {
        itemName: qs,
        amount: Ps,
        fb: as
      } = ss;
      const {
        t: Ys
      } = (0, Xs.H)(), bs = (0, ts.f)("itemInfo", (ss => ss[qs])), {
        lore: gs,
        droppedBy: vs
      } = function(ss) {
        if ("string" !== typeof ss) return {
          lore: ss,
          droppedBy: null
        };
        const Ms = Is.exec(ss);
        return null === Ms ? {
          lore: ss,
          droppedBy: null
        } : {
          lore: "" === Ms[1] ? void 0 : Ms[1],
          droppedBy: Ms[2]
        }
      }(null === bs || void 0 === bs ? void 0 : bs.description);
      return (0, Es.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, Es.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, Es.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, Es.jsx)(Hs, {
              itemName: qs
            })
          }), (0, Es.jsx)(Ds.c, {
            text: null !== (Ms = null === bs || void 0 === bs ? void 0 : bs.displayName) && void 0 !== Ms ? Ms : qs,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== gs || null !== vs) && (0, Es.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== gs && (0, Es.jsx)(Ds.c, {
            text: gs,
            className: "BoardChipTooltipDescription"
          }), null !== vs && (0, Es.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, Es.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: Ys(`${cs}:chipDroppedBy`)
            }), vs]
          })]
        }), void 0 !== as && (0, Es.jsxs)("div", {
          className: Fs()("BoardChipTooltipHeld", {
            Short: as < Ps
          }),
          children: [(0, Es.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: Ys(`${cs}:chipYouHave`)
          }), (0, Es.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, Es.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: as.toLocaleString()
            }), ` / ${Ps.toLocaleString()}`]
          }), (0, Es.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, Es.jsx)("span", {
              style: {
                width: (Ps > 0 ? 100 * Math.min(1, as / Ps) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function xs(ss) {
      let {
        icon: Ms,
        name: qs,
        selected: Ps,
        locked: as,
        className: Ys,
        buttonRef: bs,
        onSelect: gs,
        children: vs
      } = ss;
      return (0, Es.jsxs)("button", {
        ref: bs,
        type: "button",
        className: Fs()("BoardTile", Ys, {
          Selected: Ps,
          Locked: as
        }),
        onClick: gs,
        children: [(0, Es.jsx)("span", {
          className: "BoardTileIcon",
          children: Ms
        }), (0, Es.jsx)("span", {
          className: "BoardTileName",
          children: qs
        }), vs]
      })
    }

    function Ls(ss) {
      let {
        icon: Ms,
        name: qs,
        children: Ps
      } = ss;
      return (0, Es.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, Es.jsx)("span", {
          className: "BoardDetailIcon",
          children: Ms
        }), (0, Es.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, Es.jsx)("h3", {
            children: qs
          }), (0, Es.jsx)("span", {
            className: "BoardDetailStatus",
            children: Ps
          })]
        })]
      })
    }

    function Ts(ss) {
      let {
        coins: Ms,
        children: qs
      } = ss;
      return (0, Es.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, Es.jsx)(ns, {
          itemName: Ss,
          amount: Ms
        }), qs]
      })
    }
    var ls = qs(41592);
    const As = "containmentCodexView";
    class fs extends ls.b {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = ss => {
          this.selectedId = ss, this.emit()
        }
      }
      BX(ss) {
        this.entries = ss.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const Rs = {
        codexAnyDifficulty: `${cs}:codexNeedsAny`,
        codexNormalOnly: `${cs}:codexNeedsNormal`,
        codexHardOnly: `${cs}:codexNeedsHard`
      },
      ys = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      Cs = {
        codexContained: `${cs}:codexContainedBadge`,
        codexEncountered: `${cs}:codexEncounteredBadge`,
        codexUnidentified: `${cs}:codexUnidentifiedBadge`
      },
      es = ["94%", "81%", "88%", "46%", "72%"];

    function hs(ss) {
      let {
        entry: Ms
      } = ss;
      const {
        t: qs
      } = (0, Xs.H)();
      return (0, Es.jsx)("span", {
        className: Fs()("BoardBadge", ys[Ms.codexEntryState]),
        children: qs(Cs[Ms.codexEntryState])
      })
    }

    function Ns(ss) {
      const {
        t: Ms
      } = (0, Xs.H)();
      return "codexUnidentified" === ss.codexEntryState ? Ms(`${cs}:codexUnidentifiedName`) : ss.codexEntryName
    }

    function us(ss) {
      let {
        entry: Ms
      } = ss;
      return "codexUnidentified" === Ms.codexEntryState ? (0, Es.jsx)(Hs, {
        itemName: "Book"
      }) : (0, Es.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, Es.jsx)(Ks, {
          anomalyId: Ms.codexEntryId,
          caught: "codexContained" === Ms.codexEntryState
        }), (0, Es.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function Vs(ss) {
      let {
        entry: Ms,
        selected: qs,
        onSelect: Ps
      } = ss;
      const as = "codexUnidentified" === Ms.codexEntryState;
      return (0, Es.jsxs)(xs, {
        icon: (0, Es.jsx)(us, {
          entry: Ms
        }),
        name: Ns(Ms),
        selected: qs,
        locked: as,
        className: Fs()("CodexFolder", ys[Ms.codexEntryState]),
        onSelect: () => {
          Ps(Ms.codexEntryId)
        },
        children: [!as && (0, Es.jsx)(hs, {
          entry: Ms
        }), as && (0, Es.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function ws(ss) {
      let {
        count: Ms
      } = ss;
      const qs = [];
      for (let Ps = Math.min(Ms, 25); Ps > 0; Ps -= 5) qs.push(Math.min(Ps, 5));
      return (0, Es.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: qs.map(((ss, Ms) => (0, Es.jsx)("span", {
          className: Fs()("CodexTallyGroup", {
            Gate: 5 === ss
          }),
          children: Array.from({
            length: Math.min(ss, 4)
          }, ((ss, Ms) => (0, Es.jsx)("span", {
            className: "CodexTallyMark"
          }, Ms)))
        }, Ms)))
      })
    }

    function rs(ss) {
      let {
        contained: Ms,
        total: qs
      } = ss;
      const {
        t: Ps
      } = (0, Xs.H)();
      return (0, Es.jsxs)("div", {
        className: "CodexProgress",
        children: [Ps(`${cs}:codexProgress`, {
          contained: String(Ms),
          total: String(qs)
        }), (0, Es.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, Es.jsx)("span", {
            style: {
              width: Ms / qs * 100 + "%"
            }
          })
        })]
      })
    }

    function ms(ss) {
      let {
        entry: Ms,
        fileNumber: qs
      } = ss;
      const {
        t: Ps
      } = (0, Xs.H)(), as = "codexContained" === Ms.codexEntryState;
      return (0, Es.jsx)("section", {
        className: "BoardDetail",
        children: (0, Es.jsxs)("article", {
          className: Fs()("CodexDossier", ys[Ms.codexEntryState]),
          children: [(0, Es.jsx)("span", {
            className: "CodexFileNumber",
            children: Ps(`${cs}:codexFileNumber`, {
              number: String(qs).padStart(3, "0")
            })
          }), (0, Es.jsx)(Ls, {
            icon: (0, Es.jsx)(us, {
              entry: Ms
            }),
            name: Ns(Ms),
            children: (0, Es.jsx)(hs, {
              entry: Ms
            })
          }), as && (0, Es.jsxs)(Es.Fragment, {
            children: [(0, Es.jsx)("p", {
              className: "BoardDescription",
              children: Ms.codexEntryLore
            }), (0, Es.jsxs)("p", {
              className: "CodexTally",
              children: [Ps(`${cs}:codexContainments`, {
                count: String(Ms.codexEntryContainedCount)
              }), (0, Es.jsx)(ws, {
                count: Ms.codexEntryContainedCount
              })]
            }), (0, Es.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: Ps(`${cs}:codexContainedBadge`)
            })]
          }), !as && (0, Es.jsxs)(Es.Fragment, {
            children: [(0, Es.jsxs)("div", {
              className: "CodexRedaction",
              children: [es.map((ss => (0, Es.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: ss
                }
              }, ss))), (0, Es.jsx)("p", {
                className: "CodexRedacted",
                children: Ps(`${cs}:codexRedacted`)
              })]
            }), "" !== Ms.codexEntryHint && (0, Es.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, Es.jsx)("h4", {
                children: Ps(`${cs}:codexHintLabel`)
              }), (0, Es.jsx)("p", {
                children: Ms.codexEntryHint
              })]
            }), (0, Es.jsx)("p", {
              className: "CodexClearance",
              children: Ps(Rs[Ms.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function sM(ss) {
      let {
        controller: Ms
      } = ss;
      const qs = (0, zs.i)(As, Ms.getSnapshot()),
        {
          t: Ps
        } = (0, Xs.H)();
      if (0 === qs.entries.length) return null;
      const as = qs.entries.find((ss => ss.codexEntryId === qs.selectedId)),
        Ys = qs.entries.filter((ss => "codexContained" === ss.codexEntryState)).length,
        bs = qs.entries.map((ss => ss.codexEntryId)).sort().indexOf(as.codexEntryId) + 1;
      return (0, Es.jsxs)(ps, {
        open: qs.open,
        onDismiss: Ms.dismiss,
        title: Ps(`${cs}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, Es.jsx)(rs, {
          contained: Ys,
          total: qs.entries.length
        }),
        children: [(0, Es.jsx)("div", {
          className: "BoardTiles",
          children: qs.entries.map((ss => (0, Es.jsx)(Vs, {
            entry: ss,
            selected: ss === as,
            onSelect: Ms.select
          }, ss.codexEntryId)))
        }), (0, Es.jsx)(ms, {
          entry: as,
          fileNumber: bs
        })]
      })
    }
    var MM = qs(450),
      qM = qs(36476);
    class PM extends ls.b {
      constructor(ss, Ms, qs, Ps, as, Ys) {
        super(ss, Ms, qs), this.requests = Ps, this.toRequest = as, this.predict = Ys, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = ss => {
          this.selectedId = ss, this.emit()
        }, this.act = (ss, Ms) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(ss, Ms), this.rollBack)) return;
          const qs = this.predict(this.board, ss, Ms);
          null !== qs && (this.board = qs.board, this.notice = qs.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = Ps.subscribe((() => {
          this.emit()
        }))
      }
      BX(ss) {
        const Ms = this.messageOpens(ss);
        if (Ms && this.open) return this.board === this.confirmed && (this.board = ss), this.confirmed = ss, void this.emit();
        this.board = ss, this.confirmed = ss;
        const qs = this.requests.settle();
        if (Ms) return this.notice = null, this.selectedId = this.openingSelection(ss), void this.show();
        const Ps = this.messageNotice(ss);
        (null !== Ps || qs) && (this.notice = Ps), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function aM(ss, Ms) {
      return ss.loadoutCoins >= Ms.loadoutCostCoins && Ms.loadoutCostParts.every((Ms => function(ss, Ms) {
        return YM(ss, Ms).loadoutHeldPartAmount
      }(ss, Ms.loadoutPartCurrency) >= Ms.loadoutPartAmount))
    }

    function YM(ss, Ms) {
      return ss.loadoutHeldParts.find((ss => ss.loadoutHeldPartCurrency === Ms))
    }

    function bM(ss, Ms) {
      return ss.loadoutSlots.find((ss => ss.loadoutSlotKind === Ms))
    }

    function gM(ss) {
      return ss.loadoutPerks.filter((ss => ss.loadoutPerkEquipped)).length >= ss.loadoutMaxPerks
    }

    function vM(ss, Ms, qs) {
      for (const as of ss.loadoutSlots) {
        const Ps = as.loadoutSlotOptions.find((ss => ss.loadoutOptionId === qs));
        if (Ps) return "loadoutArmour" === as.loadoutSlotKind ? zM(ss, as, Ps, Ms) : FM(ss, as, Ps, Ms)
      }
      const Ps = ss.loadoutPerks.find((ss => ss.loadoutPerkId === qs));
      return Ps ? function(ss, Ms, qs) {
        const Ps = Ms.loadoutPerkOwned,
          as = Ms.loadoutPerkEquipped,
          Ys = Ms.loadoutPerkName,
          bs = gM(ss);
        if ("loadoutUnlock" === qs) {
          if (Ps || !aM(ss, Ms.loadoutPerkCost)) return null;
          const qs = {
            ...Ms,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !bs
          };
          return {
            board: dM(oM(ss, Ms.loadoutPerkCost), qs),
            notice: BM(bs ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", Ys)
          }
        }
        if ("loadoutUpgrade" === qs || !Ps || "loadoutEquip" === qs === as || !as && bs) return null;
        return {
          board: dM(ss, {
            ...Ms,
            loadoutPerkEquipped: !as
          }),
          notice: BM(as ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", Ys)
        }
      }(ss, Ps, Ms) : null
    }

    function FM(ss, Ms, qs, Ps) {
      const as = qs.loadoutOptionOwnedTier,
        Ys = qs.loadoutOptionName;
      if ("loadoutEquip" === Ps) return 0 === as ? null : {
        board: XM(ss, Ms, qs.loadoutOptionId, null),
        notice: BM("loadoutNoticeEquipped", Ys)
      };
      const bs = "loadoutUnlock" === Ps;
      if (bs && 0 !== as || "loadoutUpgrade" === Ps && (0 === as || as >= qs.loadoutOptionTiers.length) || "loadoutUnequip" === Ps) return null;
      const gs = qs.loadoutOptionTiers[as].loadoutTierCost;
      if (!aM(ss, gs)) return null;
      const vs = {
          ...qs,
          loadoutOptionOwnedTier: as + 1
        },
        Fs = bs ? qs.loadoutOptionId : Ms.loadoutSlotEquippedId;
      return {
        board: XM(oM(ss, gs), Ms, Fs, vs),
        notice: bs ? BM("loadoutNoticeUnlocked", Ys) : BM("loadoutNoticeUpgraded", Ys, as + 1)
      }
    }

    function zM(ss, Ms, qs, Ps) {
      const as = qs.loadoutOptionOwnedTier > 0,
        Ys = qs.loadoutOptionName;
      if ("loadoutEquip" === Ps && as) return {
        board: XM(ss, Ms, qs.loadoutOptionId, null),
        notice: BM("loadoutNoticeEquipped", Ys)
      };
      const bs = qs.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== Ps || as || !aM(ss, bs) ? null : {
        board: XM(oM(ss, bs), Ms, qs.loadoutOptionId, {
          ...qs,
          loadoutOptionOwnedTier: 1
        }),
        notice: BM("loadoutNoticeUnlocked", Ys)
      }
    }

    function XM(ss, Ms, qs, Ps) {
      const as = {
        ...Ms,
        loadoutSlotEquippedId: qs,
        loadoutSlotOptions: Ms.loadoutSlotOptions.map((ss => null !== Ps && ss.loadoutOptionId === Ps.loadoutOptionId ? Ps : ss))
      };
      return {
        ...ss,
        loadoutSlots: ss.loadoutSlots.map((ss => ss === Ms ? as : ss))
      }
    }

    function dM(ss, Ms) {
      return {
        ...ss,
        loadoutPerks: ss.loadoutPerks.map((ss => ss.loadoutPerkId === Ms.loadoutPerkId ? Ms : ss))
      }
    }

    function oM(ss, Ms) {
      return {
        ...ss,
        loadoutCoins: ss.loadoutCoins - Ms.loadoutCostCoins,
        loadoutHeldParts: ss.loadoutHeldParts.map((ss => {
          const qs = Ms.loadoutCostParts.find((Ms => Ms.loadoutPartCurrency === ss.loadoutHeldPartCurrency));
          return qs ? {
            ...ss,
            loadoutHeldPartAmount: ss.loadoutHeldPartAmount - qs.loadoutPartAmount
          } : ss
        }))
      }
    }

    function BM(ss, Ms) {
      return {
        loadoutNoticeKey: ss,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: Ms,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const OM = "containmentLoadoutView";
    class JM extends PM {
      constructor(ss, Ms, qs, Ps) {
        super(ss, Ms, qs, Ps, ((ss, Ms) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: ss,
            loadoutOptionId: Ms
          }
        })), vM), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = ss => {
          this.slot = ss, this.selectedId = iM(this.board, ss), this.emit()
        }
      }
      messageOpens(ss) {
        return ss.loadoutMessageOpens
      }
      messageNotice(ss) {
        return ss.loadoutNotice
      }
      openingSelection(ss) {
        return iM(ss, this.slot)
      }
      buildSnapshot() {
        return {
          open: this.open,
          loadout: this.board,
          slot: this.slot,
          selectedId: this.selectedId,
          pending: this.requests.isPending(),
          notice: this.notice
        }
      }
    }

    function iM(ss, Ms) {
      if ("loadoutPerks" === Ms) {
        var qs;
        const Ms = ss.loadoutPerks;
        return (null !== (qs = Ms.find((ss => ss.loadoutPerkEquipped))) && void 0 !== qs ? qs : Ms[0]).loadoutPerkId
      }
      return bM(ss, Ms).loadoutSlotEquippedId
    }
    const DM = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var tM = qs(39869),
      GM = qs(1534);
    const ZM = {
        loadoutPrimary: `${cs}:loadoutSlotPrimary`,
        loadoutSecondary: `${cs}:loadoutSlotSecondary`,
        loadoutOffensive: `${cs}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${cs}:loadoutSlotSelfHelp`,
        loadoutArmour: `${cs}:loadoutSlotArmour`,
        loadoutPerks: `${cs}:loadoutSlotPerks`
      },
      UM = {
        section: "right",
        Jo: "bottom",
        act: "top"
      },
      QM = (0, Ps.createContext)({
        step: null,
        targetRef: () => {}
      });

    function WM() {
      const {
        step: ss,
        targetRef: Ms
      } = (0, Ps.useContext)(QM);
      return (qs, Ps) => (null === ss || void 0 === ss ? void 0 : ss.kind) === qs && ss.id === Ps ? Ms : void 0
    }

    function EM(ss, Ms) {
      const qs = Ms.loadoutTargetId;
      if ("loadoutPerks" === Ms.loadoutTargetSection) {
        const Ms = ss.loadoutPerks.find((ss => ss.loadoutPerkId === qs));
        return {
          name: Ms.loadoutPerkName,
          owned: Ms.loadoutPerkOwned,
          equipped: Ms.loadoutPerkEquipped
        }
      }
      const Ps = bM(ss, Ms.loadoutTargetSection),
        as = Ps.loadoutSlotOptions.find((ss => ss.loadoutOptionId === qs));
      return {
        name: as.loadoutOptionName,
        owned: as.loadoutOptionOwnedTier > 0,
        equipped: Ps.loadoutSlotEquippedId === qs
      }
    }

    function cM(ss, Ms, qs, Ps) {
      const [as, Ys] = ss(`${cs}:${Ms}`, {
        [qs]: "\x01"
      }).split("\x01");
      return (0, Es.jsxs)(Es.Fragment, {
        children: [as, (0, Es.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: Ps
        }), Ys]
      })
    }

    function SM(ss) {
      let {
        view: Ms,
        onDismiss: qs,
        children: as
      } = ss;
      const {
        t: Ys
      } = (0, Xs.H)(), bs = Ms.loadout, gs = Ms.open ? bs.loadoutWalkthrough.map((ss => ({
        target: ss,
        info: EM(bs, ss)
      }))).find((ss => {
        let {
          info: Ms
        } = ss;
        return !Ms.equipped
      })) : void 0;
      let vs = null,
        Fs = null;
      if (void 0 !== gs) {
        const {
          target: ss,
          info: qs
        } = gs;
        Ms.slot !== ss.loadoutTargetSection ? (vs = {
          kind: "section",
          id: ss.loadoutTargetSection
        }, Fs = cM(Ys, "loadoutWalkthroughSection", "section", Ys(ZM[ss.loadoutTargetSection]))) : Ms.selectedId !== ss.loadoutTargetId ? (vs = {
          kind: "Jo",
          id: ss.loadoutTargetId
        }, Fs = cM(Ys, "loadoutWalkthroughPick", "name", qs.name)) : (vs = {
          kind: "act",
          id: ss.loadoutTargetId
        }, Fs = cM(Ys, qs.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", qs.name))
      }
      const zs = null === vs ? null : function(ss) {
          return `${ss.kind}:${ss.id}`
        }(vs),
        [ds, os] = (0, Ps.useState)(null),
        Bs = (0, Ps.useCallback)((ss => {
          os((Ms => null !== ss ? {
            key: zs,
            node: ss
          } : (null === Ms || void 0 === Ms ? void 0 : Ms.key) === zs ? null : Ms))
        }), [zs]),
        Os = null !== zs && (null === ds || void 0 === ds ? void 0 : ds.key) === zs ? ds.node : null;
      return (0, Es.jsxs)(QM.Provider, {
        value: {
          step: vs,
          targetRef: Bs
        },
        children: [as, null !== vs && null !== Os && (0, Es.jsx)(pM, {
          target: Os,
          placement: UM[vs.kind],
          onDismiss: qs,
          children: Fs
        }, zs)]
      })
    }

    function pM(ss) {
      let {
        target: Ms,
        placement: qs,
        onDismiss: as,
        children: Ys
      } = ss;
      const {
        t: bs
      } = (0, Xs.H)(), gs = (0, Ps.useRef)(Ms);
      return gs.current = Ms, (0, GM.r)("popup", gs, as), (0, Es.jsxs)(tM.f, {
        target: Ms,
        placement: qs,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, Es.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, Es.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: DM,
            alt: "",
            draggable: !1
          }), (0, Es.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: bs(`${cs}:operatorName`)
          }), (0, Es.jsx)(Bs.f, {
            onClick: as,
            ariaLabel: bs(`${cs}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, Es.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: Ys
        })]
      })
    }
    const HM = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function KM(ss) {
      let {
        cost: Ms,
        loadout: qs
      } = ss;
      const {
        t: Ps
      } = (0, Xs.H)();
      return Ms.loadoutCostCoins <= 0 && 0 === Ms.loadoutCostParts.length ? (0, Es.jsx)("span", {
        className: "LoadoutCost",
        children: Ps(`${cs}:loadoutFree`)
      }) : (0, Es.jsxs)("span", {
        className: "LoadoutCost",
        children: [Ms.loadoutCostCoins > 0 && (0, Es.jsx)(ns, {
          itemName: Ss,
          amount: Ms.loadoutCostCoins,
          fb: qs.loadoutCoins
        }), Ms.loadoutCostParts.map((ss => {
          const Ms = YM(qs, ss.loadoutPartCurrency);
          return (0, Es.jsx)(ns, {
            itemName: Ms.loadoutHeldPartItem,
            amount: ss.loadoutPartAmount,
            fb: Ms.loadoutHeldPartAmount
          }, ss.loadoutPartCurrency)
        }))]
      })
    }
    const nM = {
      loadoutStatFireRate: `${cs}:loadoutUnitPerMinute`,
      loadoutStatReload: `${cs}:loadoutUnitSeconds`,
      loadoutStatResupply: `${cs}:loadoutUnitSeconds`
    };

    function IM(ss) {
      return "loadoutStatPotency" === ss.loadoutStatKind ? (0, MM.R)(ss.loadoutStatValue) : String(ss.loadoutStatValue)
    }

    function kM(ss) {
      var Ms;
      let {
        option: qs
      } = ss;
      const {
        t: Ps
      } = (0, Xs.H)(), as = qs.loadoutOptionTiers, Ys = null === (Ms = as[0]) || void 0 === Ms ? void 0 : Ms.loadoutTierStats.map((ss => ss.loadoutStatKind));
      if (!Ys || 0 === Ys.length) return null;
      const bs = qs.loadoutOptionOwnedTier,
        gs = (ss, Ms) => {
          var qs;
          return null === (qs = as[ss]) || void 0 === qs ? void 0 : qs.loadoutTierStats.find((ss => ss.loadoutStatKind === Ms))
        };
      return (0, Es.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, Es.jsx)("thead", {
          children: (0, Es.jsxs)("tr", {
            children: [(0, Es.jsx)("th", {}), as.map(((ss, Ms) => (0, Es.jsx)("th", {
              className: Fs()({
                Current: Ms + 1 === bs,
                Next: Ms === bs
              }),
              children: Ps(`${cs}:loadoutTier`, {
                tier: (0, MM.R)(Ms + 1)
              })
            }, Ms)))]
          })
        }), (0, Es.jsx)("tbody", {
          children: Ys.map((ss => {
            const Ms = nM[ss];
            return (0, Es.jsxs)("tr", {
              children: [(0, Es.jsxs)("th", {
                scope: "row",
                children: [Ps(`${cs}:${ss}`), Ms && (0, Es.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: Ps(Ms)
                })]
              }), as.map(((Ms, qs) => {
                const Ps = gs(qs, ss),
                  as = qs > 0 ? gs(qs - 1, ss) : void 0,
                  Ys = Ps && as ? Ps.loadoutStatValue - as.loadoutStatValue : 0,
                  vs = HM.has(ss) ? Ys < 0 : Ys > 0,
                  zs = qs === bs;
                return (0, Es.jsxs)("td", {
                  className: Fs()({
                    Current: qs + 1 === bs,
                    Next: zs,
                    Gain: vs,
                    Owned: qs < bs
                  }),
                  children: [zs && vs && (0, Es.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: Ys < 0 ? "\u25bc" : "\u25b2"
                  }), Ps ? IM(Ps) : "-"]
                }, qs)
              }))]
            }, ss)
          }))
        })]
      })
    }

    function xM(ss) {
      let {
        view: Ms,
        controller: qs,
        slot: Ps,
        option: as
      } = ss;
      const {
        t: Ys
      } = (0, Xs.H)(), bs = Ms.loadout, gs = as.loadoutOptionOwnedTier, vs = as.loadoutOptionTiers.length, Fs = Ps.loadoutSlotEquippedId === as.loadoutOptionId, zs = gs < vs ? as.loadoutOptionTiers[gs].loadoutTierCost : null, ds = null !== zs && aM(bs, zs), os = as.loadoutOptionId, Os = WM();
      return (0, Es.jsxs)(Es.Fragment, {
        children: [(0, Es.jsx)(TM, {
          icon: as.loadoutOptionIcon,
          name: as.loadoutOptionName,
          status: 0 === gs ? Ys(`${cs}:loadoutLocked`) : vs > 1 ? Ys(`${cs}:loadoutTier`, {
            tier: (0, MM.R)(gs)
          }) : null,
          locked: 0 === gs,
          equipped: Fs
        }), (0, Es.jsx)("p", {
          className: "BoardDescription",
          children: as.loadoutOptionDescription
        }), (0, Es.jsx)(kM, {
          option: as
        }), (0, Es.jsxs)("div", {
          ref: Os("act", os),
          className: "BoardActions",
          children: [null !== zs && (0, Es.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, Es.jsx)(KM, {
              cost: zs,
              loadout: bs
            }), (0, Es.jsx)(Bs.j, {
              disabled: !ds || Ms.pending,
              onClick: () => {
                qs.act(0 === gs ? "loadoutUnlock" : "loadoutUpgrade", os)
              },
              children: 0 === gs ? Ys(`${cs}:loadoutUnlock`) : Ys(`${cs}:loadoutUpgrade`, {
                tier: (0, MM.R)(gs + 1)
              })
            })]
          }), null === zs && vs > 1 && (0, Es.jsx)("span", {
            className: "BoardHint",
            children: Ys(`${cs}:loadoutMaxed`)
          }), gs > 0 && !Fs && (0, Es.jsx)(Bs.c, {
            disabled: Ms.pending,
            onClick: () => {
              qs.act("loadoutEquip", os)
            },
            children: Ys(`${cs}:loadoutEquip`)
          })]
        })]
      })
    }

    function LM(ss) {
      let {
        view: Ms,
        controller: qs,
        perk: Ps
      } = ss;
      const {
        t: as
      } = (0, Xs.H)(), Ys = Ms.loadout, bs = gM(Ys), gs = Ps.loadoutPerkId, vs = WM();
      return (0, Es.jsxs)(Es.Fragment, {
        children: [(0, Es.jsx)(TM, {
          icon: Ps.loadoutPerkIcon,
          name: Ps.loadoutPerkName,
          status: Ps.loadoutPerkOwned ? null : as(`${cs}:loadoutLocked`),
          locked: !Ps.loadoutPerkOwned,
          equipped: Ps.loadoutPerkEquipped
        }), (0, Es.jsx)("p", {
          className: "BoardDescription",
          children: Ps.loadoutPerkDescription
        }), (0, Es.jsxs)("div", {
          ref: vs("act", gs),
          className: "BoardActions",
          children: [!Ps.loadoutPerkOwned && (0, Es.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, Es.jsx)(KM, {
              cost: Ps.loadoutPerkCost,
              loadout: Ys
            }), (0, Es.jsx)(Bs.j, {
              disabled: !aM(Ys, Ps.loadoutPerkCost) || Ms.pending,
              onClick: () => {
                qs.act("loadoutUnlock", gs)
              },
              children: as(`${cs}:loadoutUnlock`)
            })]
          }), Ps.loadoutPerkOwned && !Ps.loadoutPerkEquipped && (0, Es.jsx)(Bs.c, {
            disabled: bs || Ms.pending,
            onClick: () => {
              qs.act("loadoutEquip", gs)
            },
            children: as(`${cs}:loadoutEquip`)
          }), Ps.loadoutPerkOwned && !Ps.loadoutPerkEquipped && bs && (0, Es.jsx)("span", {
            className: "BoardHint",
            children: as(`${cs}:loadoutSocketsFullHint`)
          }), Ps.loadoutPerkEquipped && (0, Es.jsx)(Bs.P, {
            disabled: Ms.pending,
            onClick: () => {
              qs.act("loadoutUnequip", gs)
            },
            children: as(`${cs}:loadoutUnequip`)
          })]
        })]
      })
    }

    function TM(ss) {
      let {
        icon: Ms,
        name: qs,
        status: Ps,
        locked: as,
        equipped: Ys
      } = ss;
      const {
        t: bs
      } = (0, Xs.H)();
      return (0, Es.jsxs)(Ls, {
        icon: (0, Es.jsx)(Hs, {
          itemName: Ms
        }),
        name: qs,
        children: [null !== Ps && (0, Es.jsx)("span", {
          className: Fs()("LoadoutStatusText", {
            Locked: as
          }),
          children: Ps
        }), Ys && (0, Es.jsx)("span", {
          className: "BoardBadge",
          children: bs(`${cs}:loadoutEquippedBadge`)
        })]
      })
    }

    function lM(ss) {
      let {
        view: Ms,
        controller: qs
      } = ss;
      const Ps = Ms.loadout;
      if ("loadoutPerks" === Ms.slot) {
        const ss = Ps.loadoutPerks.find((ss => ss.loadoutPerkId === Ms.selectedId));
        return (0, Es.jsx)("section", {
          className: "BoardDetail",
          children: ss && (0, Es.jsx)(LM, {
            view: Ms,
            controller: qs,
            perk: ss
          })
        })
      }
      const as = bM(Ps, Ms.slot),
        Ys = as.loadoutSlotOptions.find((ss => ss.loadoutOptionId === Ms.selectedId));
      return (0, Es.jsx)("section", {
        className: "BoardDetail",
        children: Ys && (0, Es.jsx)(xM, {
          view: Ms,
          controller: qs,
          slot: as,
          option: Ys
        })
      })
    }

    function AM(ss) {
      let {
        view: Ms,
        controller: qs
      } = ss;
      const {
        t: Ps
      } = (0, Xs.H)(), as = Ms.loadout, Ys = WM();
      return (0, Es.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": Ps(`${cs}:loadoutKit`),
        children: [as.loadoutSlots.map((ss => {
          const as = ss.loadoutSlotOptions.find((Ms => Ms.loadoutOptionId === ss.loadoutSlotEquippedId));
          return (0, Es.jsxs)("button", {
            ref: Ys("section", ss.loadoutSlotKind),
            type: "button",
            className: Fs()("LoadoutKitSlot", {
              Selected: Ms.slot === ss.loadoutSlotKind
            }),
            onClick: () => {
              qs.selectSlot(ss.loadoutSlotKind)
            },
            children: [(0, Es.jsx)("span", {
              className: "LoadoutKitIcon",
              children: as && (0, Es.jsx)(Hs, {
                itemName: as.loadoutOptionIcon
              })
            }), (0, Es.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, Es.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, Es.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: Ps(ZM[ss.loadoutSlotKind])
                }), as && (0, Es.jsx)(qM.b, {
                  owned: as.loadoutOptionOwnedTier,
                  total: as.loadoutOptionTiers.length
                })]
              }), (0, Es.jsx)("span", {
                className: "LoadoutKitName",
                children: null === as || void 0 === as ? void 0 : as.loadoutOptionName
              })]
            })]
          }, ss.loadoutSlotKind)
        })), (0, Es.jsx)(fM, {
          view: Ms,
          controller: qs
        })]
      })
    }

    function fM(ss) {
      let {
        view: Ms,
        controller: qs
      } = ss;
      const {
        t: Ps
      } = (0, Xs.H)(), as = Ms.loadout, Ys = as.loadoutPerks.filter((ss => ss.loadoutPerkEquipped)), bs = WM();
      return (0, Es.jsxs)("button", {
        ref: bs("section", "loadoutPerks"),
        type: "button",
        className: Fs()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === Ms.slot
        }),
        onClick: () => {
          qs.selectSlot("loadoutPerks")
        },
        children: [(0, Es.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, Es.jsx)("span", {
            className: "LoadoutKitLabel",
            children: Ps(ZM.loadoutPerks)
          }), (0, Es.jsx)("span", {
            className: "LoadoutPerkCount",
            children: Ps(`${cs}:loadoutPerkCount`, {
              equipped: String(Ys.length),
              max: String(as.loadoutMaxPerks)
            })
          })]
        }), (0, Es.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: as.loadoutMaxPerks
          }, ((ss, Ms) => {
            const qs = Ys[Ms];
            return (0, Es.jsxs)("span", {
              className: Fs()("LoadoutSocket", {
                Filled: qs,
                Empty: !qs
              }),
              children: [(0, Es.jsx)("span", {
                className: "LoadoutSocketWell",
                children: qs && (0, Es.jsx)(Hs, {
                  itemName: qs.loadoutPerkIcon
                })
              }), (0, Es.jsx)("span", {
                className: "LoadoutSocketName",
                children: qs ? qs.loadoutPerkName : Ps(`${cs}:loadoutPerkSocketEmpty`)
              })]
            }, Ms)
          }))
        })]
      })
    }

    function RM(ss) {
      let {
        icon: Ms,
        name: qs,
        selected: Ps,
        equipped: as,
        locked: Ys,
        ownedTier: bs,
        tiers: gs,
        buttonRef: vs,
        onSelect: Fs
      } = ss;
      const {
        t: zs
      } = (0, Xs.H)();
      return (0, Es.jsxs)(xs, {
        icon: (0, Es.jsx)(Hs, {
          itemName: Ms
        }),
        name: qs,
        selected: Ps,
        locked: Ys,
        buttonRef: vs,
        onSelect: Fs,
        children: [as && (0, Es.jsx)("span", {
          className: "BoardBadge",
          children: zs(`${cs}:loadoutEquippedBadge`)
        }), Ys && (0, Es.jsx)("span", {
          className: "BoardBadge Muted",
          children: zs(`${cs}:loadoutLocked`)
        }), !Ys && (0, Es.jsx)(qM.b, {
          owned: bs,
          total: gs
        })]
      })
    }

    function yM(ss) {
      let {
        view: Ms,
        controller: qs
      } = ss;
      const Ps = Ms.loadout,
        as = WM();
      if ("loadoutPerks" === Ms.slot) return (0, Es.jsx)("div", {
        className: "BoardTiles",
        children: Ps.loadoutPerks.map((ss => (0, Es.jsx)(RM, {
          icon: ss.loadoutPerkIcon,
          name: ss.loadoutPerkName,
          selected: Ms.selectedId === ss.loadoutPerkId,
          equipped: ss.loadoutPerkEquipped,
          locked: !ss.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: as("Jo", ss.loadoutPerkId),
          onSelect: () => {
            qs.select(ss.loadoutPerkId)
          }
        }, ss.loadoutPerkId)))
      });
      const Ys = bM(Ps, Ms.slot);
      return (0, Es.jsx)("div", {
        className: "BoardTiles",
        children: Ys.loadoutSlotOptions.map((ss => (0, Es.jsx)(RM, {
          icon: ss.loadoutOptionIcon,
          name: ss.loadoutOptionName,
          selected: Ms.selectedId === ss.loadoutOptionId,
          equipped: Ys.loadoutSlotEquippedId === ss.loadoutOptionId,
          locked: 0 === ss.loadoutOptionOwnedTier,
          ownedTier: ss.loadoutOptionOwnedTier,
          tiers: ss.loadoutOptionTiers.length,
          buttonRef: as("Jo", ss.loadoutOptionId),
          onSelect: () => {
            qs.select(ss.loadoutOptionId)
          }
        }, ss.loadoutOptionId)))
      })
    }

    function CM(ss) {
      let {
        loadout: Ms
      } = ss;
      return (0, Es.jsx)(Ts, {
        coins: Ms.loadoutCoins,
        children: Ms.loadoutHeldParts.filter((ss => ss.loadoutHeldPartAmount > 0)).map((ss => (0, Es.jsx)(ns, {
          itemName: ss.loadoutHeldPartItem,
          amount: ss.loadoutHeldPartAmount
        }, ss.loadoutHeldPartCurrency)))
      })
    }

    function eM(ss) {
      let {
        controller: Ms
      } = ss;
      const qs = (0, zs.i)(OM, Ms.getSnapshot()),
        {
          t: Ps
        } = (0, Xs.H)();
      if (null === qs.loadout) return null;
      const as = qs.notice;
      return (0, Es.jsx)(SM, {
        view: qs,
        onDismiss: Ms.dismiss,
        children: (0, Es.jsxs)(ps, {
          open: qs.open,
          onDismiss: Ms.dismiss,
          title: Ps(`${cs}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, Es.jsx)(CM, {
            loadout: qs.loadout
          }),
          statusRefused: null === as || void 0 === as ? void 0 : as.loadoutNoticeRefused,
          status: (0, Es.jsxs)(Es.Fragment, {
            children: [(0, Es.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: Ps(`${cs}:loadoutRadioBadge`)
            }), null !== as && Ps(`${cs}:${as.loadoutNoticeKey}`, {
              name: as.loadoutNoticeName,
              tier: (0, MM.R)(as.loadoutNoticeTier),
              max: String(qs.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, Es.jsx)(AM, {
            view: qs,
            controller: Ms
          }), (0, Es.jsx)(yM, {
            view: qs,
            controller: Ms
          }), (0, Es.jsx)(lM, {
            view: qs,
            controller: Ms
          })]
        })
      })
    }

    function hM(ss, Ms, qs) {
      const Ps = ss.locatorEntries.find((ss => ss.locatorEntryId === qs));
      if (!Ps) return null;
      const as = Ps.locatorEntryName;
      if ("locatorDisarm" === Ms) return Ps.locatorEntryArmed ? {
        board: NM(ss, null),
        notice: uM("locatorNoticeDisarmed", as)
      } : null;
      if ("locatorArm" === Ms) return Ps.locatorEntryOwned && !Ps.locatorEntryArmed ? {
        board: NM(ss, qs),
        notice: uM("locatorNoticeArmed", as)
      } : null;
      if (Ps.locatorEntryOwned || ss.locatorCoins < Ps.locatorEntryPrice) return null;
      const Ys = NM({
        ...ss,
        locatorCoins: ss.locatorCoins - Ps.locatorEntryPrice
      }, qs);
      return {
        board: {
          ...Ys,
          locatorEntries: Ys.locatorEntries.map((ss => ss.locatorEntryId === qs ? {
            ...ss,
            locatorEntryOwned: !0
          } : ss))
        },
        notice: uM("locatorNoticeBought", as)
      }
    }

    function NM(ss, Ms) {
      return {
        ...ss,
        locatorEntries: ss.locatorEntries.map((ss => {
          const qs = ss.locatorEntryId === Ms;
          return ss.locatorEntryArmed === qs ? ss : {
            ...ss,
            locatorEntryArmed: qs
          }
        }))
      }
    }

    function uM(ss, Ms) {
      return {
        locatorNoticeKey: ss,
        locatorNoticeRefused: !1,
        locatorNoticeName: Ms
      }
    }
    const VM = "containmentLocatorView";
    class wM extends PM {
      constructor(ss, Ms, qs, Ps) {
        super(ss, Ms, qs, Ps, ((ss, Ms) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: ss,
            locatorAnomalyId: Ms
          }
        })), hM), this.snapshot = this.buildSnapshot()
      }
      messageOpens(ss) {
        return ss.locatorMessageOpens
      }
      messageNotice(ss) {
        return ss.locatorNotice
      }
      openingSelection(ss) {
        var Ms;
        const qs = ss.locatorEntries;
        return (null !== (Ms = qs.find((ss => ss.locatorEntryArmed))) && void 0 !== Ms ? Ms : qs[0]).locatorEntryId
      }
      buildSnapshot() {
        return {
          open: this.open,
          locators: this.board,
          selectedId: this.selectedId,
          pending: this.requests.isPending(),
          notice: this.notice
        }
      }
    }
    const rM = {
        locatorContained: `${cs}:locatorFlavourContained`,
        locatorEncountered: `${cs}:locatorFlavourEncountered`,
        locatorUnseen: `${cs}:locatorFlavourUnseen`
      },
      jM = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${cs}:locatorAttunedNormal`,
        codexHardOnly: `${cs}:locatorAttunedHard`
      };

    function mM() {
      return (0, Es.jsx)(Es.Fragment, {
        children: Array.from({
          length: 5
        }, ((ss, Ms) => (0, Es.jsx)("span", {
          className: "LocatorFly",
          children: (0, Es.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, Ms)))
      })
    }

    function sq(ss) {
      let {
        entry: Ms
      } = ss;
      const {
        t: qs
      } = (0, Xs.H)();
      return Ms.locatorEntryArmed ? (0, Es.jsx)("span", {
        className: "BoardBadge Armed",
        children: qs(`${cs}:locatorArmedBadge`)
      }) : Ms.locatorEntryOwned ? (0, Es.jsx)("span", {
        className: "BoardBadge",
        children: qs(`${cs}:locatorOwnedBadge`)
      }) : null
    }

    function Mq(ss) {
      let {
        entry: Ms,
        coins: qs,
        inTile: Ps = !1
      } = ss;
      return (0, Es.jsx)(ns, {
        itemName: Ss,
        amount: Ms.locatorEntryPrice,
        fb: qs,
        inTile: Ps
      })
    }

    function qq(ss) {
      let {
        view: Ms,
        controller: qs,
        entry: Ps
      } = ss;
      const {
        t: as
      } = (0, Xs.H)(), Ys = Ps.locatorEntryId, bs = Ms.locators.locatorEntries.find((ss => ss.locatorEntryArmed && ss !== Ps));
      return (0, Es.jsxs)("div", {
        className: "BoardActions",
        children: [Ps.locatorEntryArmed && (0, Es.jsx)(Bs.P, {
          disabled: Ms.pending,
          onClick: () => {
            qs.act("locatorDisarm", Ys)
          },
          children: as(`${cs}:locatorDisarm`)
        }), Ps.locatorEntryOwned && !Ps.locatorEntryArmed && (0, Es.jsx)(Bs.c, {
          disabled: Ms.pending,
          onClick: () => {
            qs.act("locatorArm", Ys)
          },
          children: as(`${cs}:locatorArm`)
        }), !Ps.locatorEntryOwned && (0, Es.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, Es.jsx)(Mq, {
            entry: Ps,
            coins: Ms.locators.locatorCoins
          }), (0, Es.jsx)(Bs.j, {
            disabled: Ms.locators.locatorCoins < Ps.locatorEntryPrice || Ms.pending,
            onClick: () => {
              qs.act("locatorBuy", Ys)
            },
            children: as(`${cs}:locatorBuy`)
          })]
        }), bs && !Ps.locatorEntryArmed && (0, Es.jsx)("span", {
          className: "BoardHint",
          children: as(`${cs}:locatorReplacesHint`, {
            name: bs.locatorEntryName
          })
        })]
      })
    }

    function Pq(ss) {
      let {
        entry: Ms
      } = ss;
      return "locatorUnseen" === Ms.locatorEntryStanding ? (0, Es.jsx)(Hs, {
        itemName: "Compass"
      }) : (0, Es.jsx)(Ks, {
        anomalyId: Ms.locatorEntryId,
        caught: "locatorContained" === Ms.locatorEntryStanding
      })
    }

    function aq(ss) {
      let {
        view: Ms,
        controller: qs,
        entry: Ps
      } = ss;
      const {
        t: as
      } = (0, Xs.H)(), Ys = jM[Ps.locatorEntryDifficulty];
      return (0, Es.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, Es.jsxs)("div", {
          className: Fs()("LocatorLabel", {
            Armed: Ps.locatorEntryArmed
          }),
          children: [(0, Es.jsx)(Ls, {
            icon: (0, Es.jsx)(Pq, {
              entry: Ps
            }),
            name: as(`${cs}:locatorName`, {
              name: Ps.locatorEntryName
            }),
            children: (0, Es.jsx)(sq, {
              entry: Ps
            })
          }), (0, Es.jsx)("p", {
            className: "BoardDescription",
            children: as(Ps.locatorEntryArmed ? `${cs}:locatorFlavourArmed` : rM[Ps.locatorEntryStanding])
          }), null !== Ys && (0, Es.jsx)("p", {
            className: "LocatorAttuned",
            children: as(Ys)
          }), (0, Es.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: as(`${cs}:locatorUsage`)
          })]
        }), (0, Es.jsx)(qq, {
          view: Ms,
          controller: qs,
          entry: Ps
        })]
      })
    }

    function Yq(ss) {
      let {
        controller: Ms
      } = ss;
      const qs = (0, zs.i)(VM, Ms.getSnapshot()),
        {
          t: Ps
        } = (0, Xs.H)(),
        as = qs.locators;
      if (null === as) return null;
      const Ys = as.locatorEntries.find((ss => ss.locatorEntryId === qs.selectedId)),
        bs = qs.notice;
      return (0, Es.jsxs)(ps, {
        open: qs.open,
        onDismiss: Ms.dismiss,
        title: Ps(`${cs}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, Es.jsx)(mM, {}),
        headerExtra: (0, Es.jsx)(Ts, {
          coins: as.locatorCoins
        }),
        statusRefused: null === bs || void 0 === bs ? void 0 : bs.locatorNoticeRefused,
        status: (0, Es.jsxs)(Es.Fragment, {
          children: [(0, Es.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: Ps(`${cs}:locatorKeeperName`)
          }), null !== bs && Ps(`${cs}:${bs.locatorNoticeKey}`, {
            name: bs.locatorNoticeName
          })]
        }),
        children: [(0, Es.jsx)("div", {
          className: "BoardTiles",
          children: as.locatorEntries.map((ss => (0, Es.jsxs)(xs, {
            icon: (0, Es.jsx)(Pq, {
              entry: ss
            }),
            name: ss.locatorEntryName,
            selected: ss === Ys,
            locked: !1,
            className: Fs()("LocatorTag", {
              Armed: ss.locatorEntryArmed
            }),
            onSelect: () => {
              Ms.select(ss.locatorEntryId)
            },
            children: [(0, Es.jsx)(sq, {
              entry: ss
            }), !ss.locatorEntryOwned && (0, Es.jsx)(Mq, {
              entry: ss,
              coins: as.locatorCoins,
              inTile: !0
            })]
          }, ss.locatorEntryId)))
        }), (0, Es.jsx)(aq, {
          view: qs,
          controller: Ms,
          entry: Ys
        })]
      })
    }

    function bq(ss) {
      let {
        loadout: Ms,
        codex: qs,
        locator: Ps
      } = ss;
      return (0, Es.jsxs)(Es.Fragment, {
        children: [(0, Es.jsx)(eM, {
          controller: Ms
        }), (0, Es.jsx)(sM, {
          controller: qs
        }), (0, Es.jsx)(Yq, {
          controller: Ps
        })]
      })
    }
    var gq = qs(41539);
    class vq {
      constructor(ss) {
        this.sendMessageToServer = ss, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(ss, Ms) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, Ms(), this.notify()
        }), gq.b), this.sendMessageToServer(ss), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const ss of this.listeners) ss()
      }
    }
    var Fq = qs(41617);
    const zq = new Map([
      ["npc_general", DM],
      ["npc_tentacle_guy", Fq]
    ]);

    function Xq(ss) {
      const Ms = zq.get(ss);
      if (void 0 === Ms) return null;
      const qs = document.createElement("img");
      return qs.src = Ms, qs.alt = "", qs.draggable = !1, qs.style.imageRendering = "pixelated", qs
    }
    const dq = function() {
      let ss, Ms = !1,
        qs = null,
        vs = null;
      const Fs = [],
        zs = ss => {
          for (const Ms of Fs) Ms !== ss && Ms.close();
          (0, gs.A)()
        },
        Xs = ss => {
          ss && (0, gs.o)()
        },
        ds = new vq((Ms => {
          ss.sendMessageToServer(Ms.messageType, Ms.data)
        })),
        os = new JM((ss => {
          bs.l.ez(OM, ss, !0)
        }), zs, Xs, ds),
        Bs = new fs((ss => {
          bs.l.ez(As, ss, !0)
        }), zs, Xs),
        Os = new wM((ss => {
          bs.l.ez(VM, ss, !0)
        }), zs, Xs, ds);
      Fs.push(os, Bs, Os);
      return {
        onCreate: Ms => {
          ss = Ms, qs = (0, gs.L)(null, {
            content: (0, Ps.createElement)(bq, {
              loadout: os,
              codex: Bs,
              locator: Os
            }),
            onClose: () => {
              for (const ss of Fs) ss.close()
            }
          }), vs = (0, Ys.e)(Xq)
        },
        onReceivedMessageFromServer: (ss, Ms) => {
          "containmentLoadout" === ss ? os.BX(Ms) : "containmentLoadoutClose" === ss ? os.isOpen() && (os.close(), (0, gs.n)()) : "containmentCodex" === ss ? Bs.BX(Ms) : "containmentLocator" === ss && Os.BX(Ms)
        },
        iX: () => {
          Ms || as.d.get("loadingOverlayVisible") || (Ms = !0, ss.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var ss, Ms;
          null === (ss = qs) || void 0 === ss || ss(), qs = null, null === (Ms = vs) || void 0 === Ms || Ms(), vs = null;
          for (const qs of Fs) qs.dispose();
          ds.dispose()
        }
      }
    }
  },
  42514: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  42522: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  42530: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  42534: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  42536: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  42538: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  42544: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  42546: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  42553: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  42558: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  42563: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  42568: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  42570: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  42575: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  42580: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  42585: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  42590: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  42599: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  42608: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  42610: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  42612: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  42616: (ss, Ms, qs) => {
    ss.exports = qs.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);