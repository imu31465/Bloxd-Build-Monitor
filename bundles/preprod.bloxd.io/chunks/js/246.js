export const id = 246;
export const ids = [246];
export const modules = {
  43098: (bb, Lb, Qb) => {
    var Yb = {
      "./breach-zero-uncaught.webp": 43103,
      "./breach-zero.webp": 43106,
      "./brood-father-uncaught.webp": 43115,
      "./brood-father.webp": 43122,
      "./carousel-uncaught.webp": 43125,
      "./carousel.webp": 43128,
      "./deadlock-uncaught.webp": 43133,
      "./deadlock.webp": 43138,
      "./doom-warlord-uncaught.webp": 43146,
      "./doom-warlord.webp": 43153,
      "./frost-revenant-uncaught.webp": 43160,
      "./frost-revenant.webp": 43162,
      "./hollow-choir-uncaught.webp": 43169,
      "./hollow-choir.webp": 43176,
      "./magma-warden-uncaught.webp": 43185,
      "./magma-warden.webp": 43188,
      "./patient-zero-uncaught.webp": 43194,
      "./patient-zero.webp": 43196,
      "./siege-engine-uncaught.webp": 43202,
      "./siege-engine.webp": 43205,
      "./warp-stalker-uncaught.webp": 43212,
      "./warp-stalker.webp": 43219
    };

    function Vb(bb) {
      var Lb = Hb(bb);
      return Qb(Lb)
    }

    function Hb(bb) {
      if (!Qb.o(Yb, bb)) {
        var Lb = new Error("Cannot find module '" + bb + "'");
        throw Lb.code = "MODULE_NOT_FOUND", Lb
      }
      return Yb[bb]
    }
    Vb.keys = function() {
      return Object.keys(Yb)
    }, Vb.resolve = Hb, bb.exports = Vb, Vb.id = 43098
  },
  36852: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Sb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(1569);

    function Sb(bb) {
      let {
        owned: Lb,
        total: Qb
      } = bb;
      return Qb <= 1 ? null : (0, Hb.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: Qb
        }, ((bb, Qb) => (0, Hb.jsx)("span", {
          className: Vb()("TierPip", {
            Filled: Qb < Lb
          })
        }, Qb)))
      })
    }
  },
  43096: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => AQ
    });
    var Yb = Qb(73);
    var Vb = Qb(23),
      Hb = Qb(2551),
      Sb = Qb(30),
      rb = Qb(3852),
      fb = Qb(1385),
      mb = Qb.n(fb),
      Ab = Qb(1804),
      Fb = Qb(1477),
      wb = Qb(6106),
      Xb = Qb(1830),
      Gb = Qb(1811),
      Tb = Qb(2556),
      kb = Qb(1710),
      ib = Qb(2367),
      ab = Qb(2476),
      lb = Qb(134);
    const Nb = Qb(43098),
      sb = Object.fromEntries(Nb.keys().map((bb => [bb.replace(/^\.\/(.*)\.webp$/, "$1"), Nb(bb)]))),
      xb = new Set;

    function zb(bb, Lb) {
      const Qb = Lb ? bb : `${bb}-uncaught`,
        Yb = (0, lb.b)(sb, Qb);
      return void 0 !== Yb || xb.has(Qb) || (xb.add(Qb), console.warn(`Containment Breach has no mugshot ${Qb}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), Yb
    }
    var Pb = Qb(1569);
    const gb = "containmentBreach",
      Jb = "Gold Coin";

    function eb(bb) {
      let {
        open: Lb,
        onDismiss: Qb,
        title: Yb,
        className: Vb,
        decor: Hb,
        headerExtra: Sb,
        status: rb,
        statusRefused: fb = !1,
        children: Ab
      } = bb;
      const Fb = `${Vb}Title`;
      return (0, Pb.jsx)(wb.d, {
        show: Lb,
        close: Qb,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, Pb.jsxs)("section", {
          className: mb()("ContainmentBoardPanel", Vb),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Fb,
          children: [Hb && (0, Pb.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: Hb
          }), (0, Pb.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, Pb.jsx)("h2", {
              id: Fb,
              className: "VisuallyHidden",
              children: Yb
            }), Sb, (0, Pb.jsx)(Gb.j, {
              onClick: Qb
            })]
          }), (0, Pb.jsx)("div", {
            className: "BoardBody",
            children: Ab
          }), void 0 !== rb && (0, Pb.jsx)("footer", {
            className: mb()("BoardStatus", {
              Refused: fb
            }),
            children: rb
          })]
        })
      })
    }

    function Kb(bb) {
      let {
        itemName: Lb
      } = bb;
      return (0, Pb.jsx)(Tb.c, {
        itemName: Lb,
        amount: 0
      })
    }

    function pb(bb) {
      let {
        anomalyId: Lb,
        caught: Qb
      } = bb;
      const Vb = (0, Yb.useRef)(null);
      return (0, Xb.e)(Vb, !Qb), (0, Pb.jsx)("span", {
        ref: Vb,
        className: mb()("BoardMugshot", {
          Uncaught: !Qb
        }),
        children: (0, Pb.jsx)("img", {
          src: zb(Lb, Qb),
          alt: "",
          draggable: !1
        })
      })
    }

    function Mb(bb) {
      let {
        itemName: Lb,
        amount: Qb,
        zA: Yb,
        inTile: Vb = !1
      } = bb;
      return (0, Pb.jsx)(kb.d, {
        delayShow: 200,
        hoverOnly: Vb,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, Pb.jsx)(jb, {
          itemName: Lb,
          amount: Qb,
          zA: Yb
        }),
        children: (0, Pb.jsxs)("span", {
          className: mb()("BoardChip", {
            Short: void 0 !== Yb && Yb < Qb
          }),
          children: [(0, Pb.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, Pb.jsx)(Kb, {
              itemName: Lb
            })
          }), Qb.toLocaleString()]
        })
      })
    }
    const ob = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function jb(bb) {
      var Lb;
      let {
        itemName: Qb,
        amount: Yb,
        zA: Vb
      } = bb;
      const {
        t: Hb
      } = (0, Fb.F)(), Sb = (0, ab.f)("itemInfo", (bb => bb[Qb])), {
        lore: rb,
        droppedBy: fb
      } = function(bb) {
        if ("string" !== typeof bb) return {
          lore: bb,
          droppedBy: null
        };
        const Lb = ob.exec(bb);
        return null === Lb ? {
          lore: bb,
          droppedBy: null
        } : {
          lore: "" === Lb[1] ? void 0 : Lb[1],
          droppedBy: Lb[2]
        }
      }(null === Sb || void 0 === Sb ? void 0 : Sb.description);
      return (0, Pb.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, Pb.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, Pb.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, Pb.jsx)(Kb, {
              itemName: Qb
            })
          }), (0, Pb.jsx)(ib.d, {
            text: null !== (Lb = null === Sb || void 0 === Sb ? void 0 : Sb.displayName) && void 0 !== Lb ? Lb : Qb,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== rb || null !== fb) && (0, Pb.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== rb && (0, Pb.jsx)(ib.d, {
            text: rb,
            className: "BoardChipTooltipDescription"
          }), null !== fb && (0, Pb.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, Pb.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: Hb(`${gb}:chipDroppedBy`)
            }), fb]
          })]
        }), void 0 !== Vb && (0, Pb.jsxs)("div", {
          className: mb()("BoardChipTooltipHeld", {
            Short: Vb < Yb
          }),
          children: [(0, Pb.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: Hb(`${gb}:chipYouHave`)
          }), (0, Pb.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, Pb.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: Vb.toLocaleString()
            }), ` / ${Yb.toLocaleString()}`]
          }), (0, Pb.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, Pb.jsx)("span", {
              style: {
                width: (Yb > 0 ? 100 * Math.min(1, Vb / Yb) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function Ib(bb) {
      let {
        icon: Lb,
        name: Qb,
        selected: Yb,
        locked: Vb,
        className: Hb,
        buttonRef: Sb,
        onSelect: rb,
        children: fb
      } = bb;
      return (0, Pb.jsxs)("button", {
        ref: Sb,
        type: "button",
        className: mb()("BoardTile", Hb, {
          Selected: Yb,
          Locked: Vb
        }),
        onClick: rb,
        children: [(0, Pb.jsx)("span", {
          className: "BoardTileIcon",
          children: Lb
        }), (0, Pb.jsx)("span", {
          className: "BoardTileName",
          children: Qb
        }), fb]
      })
    }

    function Eb(bb) {
      let {
        icon: Lb,
        name: Qb,
        children: Yb
      } = bb;
      return (0, Pb.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, Pb.jsx)("span", {
          className: "BoardDetailIcon",
          children: Lb
        }), (0, Pb.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, Pb.jsx)("h3", {
            children: Qb
          }), (0, Pb.jsx)("span", {
            className: "BoardDetailStatus",
            children: Yb
          })]
        })]
      })
    }

    function Ob(bb) {
      let {
        coins: Lb,
        children: Qb
      } = bb;
      return (0, Pb.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, Pb.jsx)(Mb, {
          itemName: Jb,
          amount: Lb
        }), Qb]
      })
    }
    var Bb = Qb(42166);
    const hb = "containmentCodexView";
    class tb extends Bb.c {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = bb => {
          this.selectedId = bb, this.emit()
        }
      }
      JF(bb) {
        this.entries = bb.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const Cb = {
        codexAnyDifficulty: `${gb}:codexNeedsAny`,
        codexNormalOnly: `${gb}:codexNeedsNormal`,
        codexHardOnly: `${gb}:codexNeedsHard`
      },
      qb = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      ub = {
        codexContained: `${gb}:codexContainedBadge`,
        codexEncountered: `${gb}:codexEncounteredBadge`,
        codexUnidentified: `${gb}:codexUnidentifiedBadge`
      },
      cb = ["94%", "81%", "88%", "46%", "72%"];

    function yb(bb) {
      let {
        entry: Lb
      } = bb;
      const {
        t: Qb
      } = (0, Fb.F)();
      return (0, Pb.jsx)("span", {
        className: mb()("BoardBadge", qb[Lb.codexEntryState]),
        children: Qb(ub[Lb.codexEntryState])
      })
    }

    function Wb(bb) {
      const {
        t: Lb
      } = (0, Fb.F)();
      return "codexUnidentified" === bb.codexEntryState ? Lb(`${gb}:codexUnidentifiedName`) : bb.codexEntryName
    }

    function Db(bb) {
      let {
        entry: Lb
      } = bb;
      return "codexUnidentified" === Lb.codexEntryState ? (0, Pb.jsx)(Kb, {
        itemName: "Book"
      }) : (0, Pb.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, Pb.jsx)(pb, {
          anomalyId: Lb.codexEntryId,
          caught: "codexContained" === Lb.codexEntryState
        }), (0, Pb.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function Ub(bb) {
      let {
        entry: Lb,
        selected: Qb,
        onSelect: Yb
      } = bb;
      const Vb = "codexUnidentified" === Lb.codexEntryState;
      return (0, Pb.jsxs)(Ib, {
        icon: (0, Pb.jsx)(Db, {
          entry: Lb
        }),
        name: Wb(Lb),
        selected: Qb,
        locked: Vb,
        className: mb()("CodexFolder", qb[Lb.codexEntryState]),
        onSelect: () => {
          Yb(Lb.codexEntryId)
        },
        children: [!Vb && (0, Pb.jsx)(yb, {
          entry: Lb
        }), Vb && (0, Pb.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function Zb(bb) {
      let {
        count: Lb
      } = bb;
      const Qb = [];
      for (let Yb = Math.min(Lb, 25); Yb > 0; Yb -= 5) Qb.push(Math.min(Yb, 5));
      return (0, Pb.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: Qb.map(((bb, Lb) => (0, Pb.jsx)("span", {
          className: mb()("CodexTallyGroup", {
            Gate: 5 === bb
          }),
          children: Array.from({
            length: Math.min(bb, 4)
          }, ((bb, Lb) => (0, Pb.jsx)("span", {
            className: "CodexTallyMark"
          }, Lb)))
        }, Lb)))
      })
    }

    function nb(bb) {
      let {
        contained: Lb,
        total: Qb
      } = bb;
      const {
        t: Yb
      } = (0, Fb.F)();
      return (0, Pb.jsxs)("div", {
        className: "CodexProgress",
        children: [Yb(`${gb}:codexProgress`, {
          contained: String(Lb),
          total: String(Qb)
        }), (0, Pb.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, Pb.jsx)("span", {
            style: {
              width: Lb / Qb * 100 + "%"
            }
          })
        })]
      })
    }

    function vb(bb) {
      let {
        entry: Lb,
        fileNumber: Qb
      } = bb;
      const {
        t: Yb
      } = (0, Fb.F)(), Vb = "codexContained" === Lb.codexEntryState;
      return (0, Pb.jsx)("section", {
        className: "BoardDetail",
        children: (0, Pb.jsxs)("article", {
          className: mb()("CodexDossier", qb[Lb.codexEntryState]),
          children: [(0, Pb.jsx)("span", {
            className: "CodexFileNumber",
            children: Yb(`${gb}:codexFileNumber`, {
              number: String(Qb).padStart(3, "0")
            })
          }), (0, Pb.jsx)(Eb, {
            icon: (0, Pb.jsx)(Db, {
              entry: Lb
            }),
            name: Wb(Lb),
            children: (0, Pb.jsx)(yb, {
              entry: Lb
            })
          }), Vb && (0, Pb.jsxs)(Pb.Fragment, {
            children: [(0, Pb.jsx)("p", {
              className: "BoardDescription",
              children: Lb.codexEntryLore
            }), (0, Pb.jsxs)("p", {
              className: "CodexTally",
              children: [Yb(`${gb}:codexContainments`, {
                count: String(Lb.codexEntryContainedCount)
              }), (0, Pb.jsx)(Zb, {
                count: Lb.codexEntryContainedCount
              })]
            }), (0, Pb.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: Yb(`${gb}:codexContainedBadge`)
            })]
          }), !Vb && (0, Pb.jsxs)(Pb.Fragment, {
            children: [(0, Pb.jsxs)("div", {
              className: "CodexRedaction",
              children: [cb.map((bb => (0, Pb.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: bb
                }
              }, bb))), (0, Pb.jsx)("p", {
                className: "CodexRedacted",
                children: Yb(`${gb}:codexRedacted`)
              })]
            }), "" !== Lb.codexEntryHint && (0, Pb.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, Pb.jsx)("h4", {
                children: Yb(`${gb}:codexHintLabel`)
              }), (0, Pb.jsx)("p", {
                children: Lb.codexEntryHint
              })]
            }), (0, Pb.jsx)("p", {
              className: "CodexClearance",
              children: Yb(Cb[Lb.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function Rb(bb) {
      let {
        controller: Lb
      } = bb;
      const Qb = (0, Ab.h)(hb, Lb.getSnapshot()),
        {
          t: Yb
        } = (0, Fb.F)();
      if (0 === Qb.entries.length) return null;
      const Vb = Qb.entries.find((bb => bb.codexEntryId === Qb.selectedId)),
        Hb = Qb.entries.filter((bb => "codexContained" === bb.codexEntryState)).length,
        Sb = Qb.entries.map((bb => bb.codexEntryId)).sort().indexOf(Vb.codexEntryId) + 1;
      return (0, Pb.jsxs)(eb, {
        open: Qb.open,
        onDismiss: Lb.dismiss,
        title: Yb(`${gb}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, Pb.jsx)(nb, {
          contained: Hb,
          total: Qb.entries.length
        }),
        children: [(0, Pb.jsx)("div", {
          className: "BoardTiles",
          children: Qb.entries.map((bb => (0, Pb.jsx)(Ub, {
            entry: bb,
            selected: bb === Vb,
            onSelect: Lb.select
          }, bb.codexEntryId)))
        }), (0, Pb.jsx)(vb, {
          entry: Vb,
          fileNumber: Sb
        })]
      })
    }
    var db = Qb(445),
      bL = Qb(36852);
    class LL extends Bb.c {
      constructor(bb, Lb, Qb, Yb, Vb, Hb) {
        super(bb, Lb, Qb), this.requests = Yb, this.toRequest = Vb, this.predict = Hb, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = bb => {
          this.selectedId = bb, this.emit()
        }, this.act = (bb, Lb) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(bb, Lb), this.rollBack)) return;
          const Qb = this.predict(this.board, bb, Lb);
          null !== Qb && (this.board = Qb.board, this.notice = Qb.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = Yb.subscribe((() => {
          this.emit()
        }))
      }
      JF(bb) {
        const Lb = this.messageOpens(bb);
        if (Lb && this.open) return this.board === this.confirmed && (this.board = bb), this.confirmed = bb, void this.emit();
        this.board = bb, this.confirmed = bb;
        const Qb = this.requests.settle();
        if (Lb) return this.notice = null, this.selectedId = this.openingSelection(bb), void this.show();
        const Yb = this.messageNotice(bb);
        (null !== Yb || Qb) && (this.notice = Yb), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function QL(bb, Lb) {
      return bb.loadoutCoins >= Lb.loadoutCostCoins && Lb.loadoutCostParts.every((Lb => function(bb, Lb) {
        return YL(bb, Lb).loadoutHeldPartAmount
      }(bb, Lb.loadoutPartCurrency) >= Lb.loadoutPartAmount))
    }

    function YL(bb, Lb) {
      return bb.loadoutHeldParts.find((bb => bb.loadoutHeldPartCurrency === Lb))
    }

    function VL(bb, Lb) {
      return bb.loadoutSlots.find((bb => bb.loadoutSlotKind === Lb))
    }

    function HL(bb) {
      return bb.loadoutPerks.filter((bb => bb.loadoutPerkEquipped)).length >= bb.loadoutMaxPerks
    }

    function SL(bb, Lb, Qb) {
      for (const Vb of bb.loadoutSlots) {
        const Yb = Vb.loadoutSlotOptions.find((bb => bb.loadoutOptionId === Qb));
        if (Yb) return "loadoutArmour" === Vb.loadoutSlotKind ? fL(bb, Vb, Yb, Lb) : rL(bb, Vb, Yb, Lb)
      }
      const Yb = bb.loadoutPerks.find((bb => bb.loadoutPerkId === Qb));
      return Yb ? function(bb, Lb, Qb) {
        const Yb = Lb.loadoutPerkOwned,
          Vb = Lb.loadoutPerkEquipped,
          Hb = Lb.loadoutPerkName,
          Sb = HL(bb);
        if ("loadoutUnlock" === Qb) {
          if (Yb || !QL(bb, Lb.loadoutPerkCost)) return null;
          const Qb = {
            ...Lb,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !Sb
          };
          return {
            board: AL(FL(bb, Lb.loadoutPerkCost), Qb),
            notice: wL(Sb ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", Hb)
          }
        }
        if ("loadoutUpgrade" === Qb || !Yb || "loadoutEquip" === Qb === Vb || !Vb && Sb) return null;
        return {
          board: AL(bb, {
            ...Lb,
            loadoutPerkEquipped: !Vb
          }),
          notice: wL(Vb ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", Hb)
        }
      }(bb, Yb, Lb) : null
    }

    function rL(bb, Lb, Qb, Yb) {
      const Vb = Qb.loadoutOptionOwnedTier,
        Hb = Qb.loadoutOptionName;
      if ("loadoutEquip" === Yb) return 0 === Vb ? null : {
        board: mL(bb, Lb, Qb.loadoutOptionId, null),
        notice: wL("loadoutNoticeEquipped", Hb)
      };
      const Sb = "loadoutUnlock" === Yb;
      if (Sb && 0 !== Vb || "loadoutUpgrade" === Yb && (0 === Vb || Vb >= Qb.loadoutOptionTiers.length) || "loadoutUnequip" === Yb) return null;
      const rb = Qb.loadoutOptionTiers[Vb].loadoutTierCost;
      if (!QL(bb, rb)) return null;
      const fb = {
          ...Qb,
          loadoutOptionOwnedTier: Vb + 1
        },
        mb = Sb ? Qb.loadoutOptionId : Lb.loadoutSlotEquippedId;
      return {
        board: mL(FL(bb, rb), Lb, mb, fb),
        notice: Sb ? wL("loadoutNoticeUnlocked", Hb) : wL("loadoutNoticeUpgraded", Hb, Vb + 1)
      }
    }

    function fL(bb, Lb, Qb, Yb) {
      const Vb = Qb.loadoutOptionOwnedTier > 0,
        Hb = Qb.loadoutOptionName;
      if ("loadoutEquip" === Yb && Vb) return {
        board: mL(bb, Lb, Qb.loadoutOptionId, null),
        notice: wL("loadoutNoticeEquipped", Hb)
      };
      const Sb = Qb.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== Yb || Vb || !QL(bb, Sb) ? null : {
        board: mL(FL(bb, Sb), Lb, Qb.loadoutOptionId, {
          ...Qb,
          loadoutOptionOwnedTier: 1
        }),
        notice: wL("loadoutNoticeUnlocked", Hb)
      }
    }

    function mL(bb, Lb, Qb, Yb) {
      const Vb = {
        ...Lb,
        loadoutSlotEquippedId: Qb,
        loadoutSlotOptions: Lb.loadoutSlotOptions.map((bb => null !== Yb && bb.loadoutOptionId === Yb.loadoutOptionId ? Yb : bb))
      };
      return {
        ...bb,
        loadoutSlots: bb.loadoutSlots.map((bb => bb === Lb ? Vb : bb))
      }
    }

    function AL(bb, Lb) {
      return {
        ...bb,
        loadoutPerks: bb.loadoutPerks.map((bb => bb.loadoutPerkId === Lb.loadoutPerkId ? Lb : bb))
      }
    }

    function FL(bb, Lb) {
      return {
        ...bb,
        loadoutCoins: bb.loadoutCoins - Lb.loadoutCostCoins,
        loadoutHeldParts: bb.loadoutHeldParts.map((bb => {
          const Qb = Lb.loadoutCostParts.find((Lb => Lb.loadoutPartCurrency === bb.loadoutHeldPartCurrency));
          return Qb ? {
            ...bb,
            loadoutHeldPartAmount: bb.loadoutHeldPartAmount - Qb.loadoutPartAmount
          } : bb
        }))
      }
    }

    function wL(bb, Lb) {
      return {
        loadoutNoticeKey: bb,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: Lb,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const XL = "containmentLoadoutView";
    class GL extends LL {
      constructor(bb, Lb, Qb, Yb) {
        super(bb, Lb, Qb, Yb, ((bb, Lb) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: bb,
            loadoutOptionId: Lb
          }
        })), SL), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = bb => {
          this.slot = bb, this.selectedId = TL(this.board, bb), this.emit()
        }
      }
      messageOpens(bb) {
        return bb.loadoutMessageOpens
      }
      messageNotice(bb) {
        return bb.loadoutNotice
      }
      openingSelection(bb) {
        return TL(bb, this.slot)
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

    function TL(bb, Lb) {
      if ("loadoutPerks" === Lb) {
        var Qb;
        const Lb = bb.loadoutPerks;
        return (null !== (Qb = Lb.find((bb => bb.loadoutPerkEquipped))) && void 0 !== Qb ? Qb : Lb[0]).loadoutPerkId
      }
      return VL(bb, Lb).loadoutSlotEquippedId
    }
    const kL = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var iL = Qb(40411),
      aL = Qb(1551);
    const lL = {
        loadoutPrimary: `${gb}:loadoutSlotPrimary`,
        loadoutSecondary: `${gb}:loadoutSlotSecondary`,
        loadoutOffensive: `${gb}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${gb}:loadoutSlotSelfHelp`,
        loadoutArmour: `${gb}:loadoutSlotArmour`,
        loadoutPerks: `${gb}:loadoutSlotPerks`
      },
      NL = {
        section: "right",
        wX: "bottom",
        act: "top"
      },
      sL = (0, Yb.createContext)({
        step: null,
        targetRef: () => {}
      });

    function xL() {
      const {
        step: bb,
        targetRef: Lb
      } = (0, Yb.useContext)(sL);
      return (Qb, Yb) => (null === bb || void 0 === bb ? void 0 : bb.kind) === Qb && bb.id === Yb ? Lb : void 0
    }

    function zL(bb, Lb) {
      const Qb = Lb.loadoutTargetId;
      if ("loadoutPerks" === Lb.loadoutTargetSection) {
        const Lb = bb.loadoutPerks.find((bb => bb.loadoutPerkId === Qb));
        return {
          name: Lb.loadoutPerkName,
          owned: Lb.loadoutPerkOwned,
          equipped: Lb.loadoutPerkEquipped
        }
      }
      const Yb = VL(bb, Lb.loadoutTargetSection),
        Vb = Yb.loadoutSlotOptions.find((bb => bb.loadoutOptionId === Qb));
      return {
        name: Vb.loadoutOptionName,
        owned: Vb.loadoutOptionOwnedTier > 0,
        equipped: Yb.loadoutSlotEquippedId === Qb
      }
    }

    function PL(bb, Lb, Qb, Yb) {
      const [Vb, Hb] = bb(`${gb}:${Lb}`, {
        [Qb]: "\x01"
      }).split("\x01");
      return (0, Pb.jsxs)(Pb.Fragment, {
        children: [Vb, (0, Pb.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: Yb
        }), Hb]
      })
    }

    function gL(bb) {
      let {
        view: Lb,
        onDismiss: Qb,
        children: Vb
      } = bb;
      const {
        t: Hb
      } = (0, Fb.F)(), Sb = Lb.loadout, rb = Lb.open ? Sb.loadoutWalkthrough.map((bb => ({
        target: bb,
        info: zL(Sb, bb)
      }))).find((bb => {
        let {
          info: Lb
        } = bb;
        return !Lb.equipped
      })) : void 0;
      let fb = null,
        mb = null;
      if (void 0 !== rb) {
        const {
          target: bb,
          info: Qb
        } = rb;
        Lb.slot !== bb.loadoutTargetSection ? (fb = {
          kind: "section",
          id: bb.loadoutTargetSection
        }, mb = PL(Hb, "loadoutWalkthroughSection", "section", Hb(lL[bb.loadoutTargetSection]))) : Lb.selectedId !== bb.loadoutTargetId ? (fb = {
          kind: "wX",
          id: bb.loadoutTargetId
        }, mb = PL(Hb, "loadoutWalkthroughPick", "name", Qb.name)) : (fb = {
          kind: "act",
          id: bb.loadoutTargetId
        }, mb = PL(Hb, Qb.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", Qb.name))
      }
      const Ab = null === fb ? null : function(bb) {
          return `${bb.kind}:${bb.id}`
        }(fb),
        [wb, Xb] = (0, Yb.useState)(null),
        Gb = (0, Yb.useCallback)((bb => {
          Xb((Lb => null !== bb ? {
            key: Ab,
            node: bb
          } : (null === Lb || void 0 === Lb ? void 0 : Lb.key) === Ab ? null : Lb))
        }), [Ab]),
        Tb = null !== Ab && (null === wb || void 0 === wb ? void 0 : wb.key) === Ab ? wb.node : null;
      return (0, Pb.jsxs)(sL.Provider, {
        value: {
          step: fb,
          targetRef: Gb
        },
        children: [Vb, null !== fb && null !== Tb && (0, Pb.jsx)(JL, {
          target: Tb,
          placement: NL[fb.kind],
          onDismiss: Qb,
          children: mb
        }, Ab)]
      })
    }

    function JL(bb) {
      let {
        target: Lb,
        placement: Qb,
        onDismiss: Vb,
        children: Hb
      } = bb;
      const {
        t: Sb
      } = (0, Fb.F)(), rb = (0, Yb.useRef)(Lb);
      return rb.current = Lb, (0, aL.o)("popup", rb, Vb), (0, Pb.jsxs)(iL.e, {
        target: Lb,
        placement: Qb,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, Pb.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, Pb.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: kL,
            alt: "",
            draggable: !1
          }), (0, Pb.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: Sb(`${gb}:operatorName`)
          }), (0, Pb.jsx)(Gb.j, {
            onClick: Vb,
            ariaLabel: Sb(`${gb}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, Pb.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: Hb
        })]
      })
    }
    const eL = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function KL(bb) {
      let {
        cost: Lb,
        loadout: Qb
      } = bb;
      const {
        t: Yb
      } = (0, Fb.F)();
      return Lb.loadoutCostCoins <= 0 && 0 === Lb.loadoutCostParts.length ? (0, Pb.jsx)("span", {
        className: "LoadoutCost",
        children: Yb(`${gb}:loadoutFree`)
      }) : (0, Pb.jsxs)("span", {
        className: "LoadoutCost",
        children: [Lb.loadoutCostCoins > 0 && (0, Pb.jsx)(Mb, {
          itemName: Jb,
          amount: Lb.loadoutCostCoins,
          zA: Qb.loadoutCoins
        }), Lb.loadoutCostParts.map((bb => {
          const Lb = YL(Qb, bb.loadoutPartCurrency);
          return (0, Pb.jsx)(Mb, {
            itemName: Lb.loadoutHeldPartItem,
            amount: bb.loadoutPartAmount,
            zA: Lb.loadoutHeldPartAmount
          }, bb.loadoutPartCurrency)
        }))]
      })
    }
    const pL = {
      loadoutStatFireRate: `${gb}:loadoutUnitPerMinute`,
      loadoutStatReload: `${gb}:loadoutUnitSeconds`,
      loadoutStatResupply: `${gb}:loadoutUnitSeconds`
    };

    function ML(bb) {
      return "loadoutStatPotency" === bb.loadoutStatKind ? (0, db.R)(bb.loadoutStatValue) : String(bb.loadoutStatValue)
    }

    function oL(bb) {
      var Lb;
      let {
        option: Qb
      } = bb;
      const {
        t: Yb
      } = (0, Fb.F)(), Vb = Qb.loadoutOptionTiers, Hb = null === (Lb = Vb[0]) || void 0 === Lb ? void 0 : Lb.loadoutTierStats.map((bb => bb.loadoutStatKind));
      if (!Hb || 0 === Hb.length) return null;
      const Sb = Qb.loadoutOptionOwnedTier,
        rb = (bb, Lb) => {
          var Qb;
          return null === (Qb = Vb[bb]) || void 0 === Qb ? void 0 : Qb.loadoutTierStats.find((bb => bb.loadoutStatKind === Lb))
        };
      return (0, Pb.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, Pb.jsx)("thead", {
          children: (0, Pb.jsxs)("tr", {
            children: [(0, Pb.jsx)("th", {}), Vb.map(((bb, Lb) => (0, Pb.jsx)("th", {
              className: mb()({
                Current: Lb + 1 === Sb,
                Next: Lb === Sb
              }),
              children: Yb(`${gb}:loadoutTier`, {
                tier: (0, db.R)(Lb + 1)
              })
            }, Lb)))]
          })
        }), (0, Pb.jsx)("tbody", {
          children: Hb.map((bb => {
            const Lb = pL[bb];
            return (0, Pb.jsxs)("tr", {
              children: [(0, Pb.jsxs)("th", {
                scope: "row",
                children: [Yb(`${gb}:${bb}`), Lb && (0, Pb.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: Yb(Lb)
                })]
              }), Vb.map(((Lb, Qb) => {
                const Yb = rb(Qb, bb),
                  Vb = Qb > 0 ? rb(Qb - 1, bb) : void 0,
                  Hb = Yb && Vb ? Yb.loadoutStatValue - Vb.loadoutStatValue : 0,
                  fb = eL.has(bb) ? Hb < 0 : Hb > 0,
                  Ab = Qb === Sb;
                return (0, Pb.jsxs)("td", {
                  className: mb()({
                    Current: Qb + 1 === Sb,
                    Next: Ab,
                    Gain: fb,
                    Owned: Qb < Sb
                  }),
                  children: [Ab && fb && (0, Pb.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: Hb < 0 ? "\u25bc" : "\u25b2"
                  }), Yb ? ML(Yb) : "-"]
                }, Qb)
              }))]
            }, bb)
          }))
        })]
      })
    }

    function jL(bb) {
      let {
        view: Lb,
        controller: Qb,
        slot: Yb,
        option: Vb
      } = bb;
      const {
        t: Hb
      } = (0, Fb.F)(), Sb = Lb.loadout, rb = Vb.loadoutOptionOwnedTier, fb = Vb.loadoutOptionTiers.length, mb = Yb.loadoutSlotEquippedId === Vb.loadoutOptionId, Ab = rb < fb ? Vb.loadoutOptionTiers[rb].loadoutTierCost : null, wb = null !== Ab && QL(Sb, Ab), Xb = Vb.loadoutOptionId, Tb = xL();
      return (0, Pb.jsxs)(Pb.Fragment, {
        children: [(0, Pb.jsx)(EL, {
          icon: Vb.loadoutOptionIcon,
          name: Vb.loadoutOptionName,
          status: 0 === rb ? Hb(`${gb}:loadoutLocked`) : fb > 1 ? Hb(`${gb}:loadoutTier`, {
            tier: (0, db.R)(rb)
          }) : null,
          locked: 0 === rb,
          equipped: mb
        }), (0, Pb.jsx)("p", {
          className: "BoardDescription",
          children: Vb.loadoutOptionDescription
        }), (0, Pb.jsx)(oL, {
          option: Vb
        }), (0, Pb.jsxs)("div", {
          ref: Tb("act", Xb),
          className: "BoardActions",
          children: [null !== Ab && (0, Pb.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, Pb.jsx)(KL, {
              cost: Ab,
              loadout: Sb
            }), (0, Pb.jsx)(Gb.m, {
              disabled: !wb || Lb.pending,
              onClick: () => {
                Qb.act(0 === rb ? "loadoutUnlock" : "loadoutUpgrade", Xb)
              },
              children: 0 === rb ? Hb(`${gb}:loadoutUnlock`) : Hb(`${gb}:loadoutUpgrade`, {
                tier: (0, db.R)(rb + 1)
              })
            })]
          }), null === Ab && fb > 1 && (0, Pb.jsx)("span", {
            className: "BoardHint",
            children: Hb(`${gb}:loadoutMaxed`)
          }), rb > 0 && !mb && (0, Pb.jsx)(Gb.e, {
            disabled: Lb.pending,
            onClick: () => {
              Qb.act("loadoutEquip", Xb)
            },
            children: Hb(`${gb}:loadoutEquip`)
          })]
        })]
      })
    }

    function IL(bb) {
      let {
        view: Lb,
        controller: Qb,
        perk: Yb
      } = bb;
      const {
        t: Vb
      } = (0, Fb.F)(), Hb = Lb.loadout, Sb = HL(Hb), rb = Yb.loadoutPerkId, fb = xL();
      return (0, Pb.jsxs)(Pb.Fragment, {
        children: [(0, Pb.jsx)(EL, {
          icon: Yb.loadoutPerkIcon,
          name: Yb.loadoutPerkName,
          status: Yb.loadoutPerkOwned ? null : Vb(`${gb}:loadoutLocked`),
          locked: !Yb.loadoutPerkOwned,
          equipped: Yb.loadoutPerkEquipped
        }), (0, Pb.jsx)("p", {
          className: "BoardDescription",
          children: Yb.loadoutPerkDescription
        }), (0, Pb.jsxs)("div", {
          ref: fb("act", rb),
          className: "BoardActions",
          children: [!Yb.loadoutPerkOwned && (0, Pb.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, Pb.jsx)(KL, {
              cost: Yb.loadoutPerkCost,
              loadout: Hb
            }), (0, Pb.jsx)(Gb.m, {
              disabled: !QL(Hb, Yb.loadoutPerkCost) || Lb.pending,
              onClick: () => {
                Qb.act("loadoutUnlock", rb)
              },
              children: Vb(`${gb}:loadoutUnlock`)
            })]
          }), Yb.loadoutPerkOwned && !Yb.loadoutPerkEquipped && (0, Pb.jsx)(Gb.e, {
            disabled: Sb || Lb.pending,
            onClick: () => {
              Qb.act("loadoutEquip", rb)
            },
            children: Vb(`${gb}:loadoutEquip`)
          }), Yb.loadoutPerkOwned && !Yb.loadoutPerkEquipped && Sb && (0, Pb.jsx)("span", {
            className: "BoardHint",
            children: Vb(`${gb}:loadoutSocketsFullHint`)
          }), Yb.loadoutPerkEquipped && (0, Pb.jsx)(Gb.ab, {
            disabled: Lb.pending,
            onClick: () => {
              Qb.act("loadoutUnequip", rb)
            },
            children: Vb(`${gb}:loadoutUnequip`)
          })]
        })]
      })
    }

    function EL(bb) {
      let {
        icon: Lb,
        name: Qb,
        status: Yb,
        locked: Vb,
        equipped: Hb
      } = bb;
      const {
        t: Sb
      } = (0, Fb.F)();
      return (0, Pb.jsxs)(Eb, {
        icon: (0, Pb.jsx)(Kb, {
          itemName: Lb
        }),
        name: Qb,
        children: [null !== Yb && (0, Pb.jsx)("span", {
          className: mb()("LoadoutStatusText", {
            Locked: Vb
          }),
          children: Yb
        }), Hb && (0, Pb.jsx)("span", {
          className: "BoardBadge",
          children: Sb(`${gb}:loadoutEquippedBadge`)
        })]
      })
    }

    function OL(bb) {
      let {
        view: Lb,
        controller: Qb
      } = bb;
      const Yb = Lb.loadout;
      if ("loadoutPerks" === Lb.slot) {
        const bb = Yb.loadoutPerks.find((bb => bb.loadoutPerkId === Lb.selectedId));
        return (0, Pb.jsx)("section", {
          className: "BoardDetail",
          children: bb && (0, Pb.jsx)(IL, {
            view: Lb,
            controller: Qb,
            perk: bb
          })
        })
      }
      const Vb = VL(Yb, Lb.slot),
        Hb = Vb.loadoutSlotOptions.find((bb => bb.loadoutOptionId === Lb.selectedId));
      return (0, Pb.jsx)("section", {
        className: "BoardDetail",
        children: Hb && (0, Pb.jsx)(jL, {
          view: Lb,
          controller: Qb,
          slot: Vb,
          option: Hb
        })
      })
    }

    function BL(bb) {
      let {
        view: Lb,
        controller: Qb
      } = bb;
      const {
        t: Yb
      } = (0, Fb.F)(), Vb = Lb.loadout, Hb = xL();
      return (0, Pb.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": Yb(`${gb}:loadoutKit`),
        children: [Vb.loadoutSlots.map((bb => {
          const Vb = bb.loadoutSlotOptions.find((Lb => Lb.loadoutOptionId === bb.loadoutSlotEquippedId));
          return (0, Pb.jsxs)("button", {
            ref: Hb("section", bb.loadoutSlotKind),
            type: "button",
            className: mb()("LoadoutKitSlot", {
              Selected: Lb.slot === bb.loadoutSlotKind
            }),
            onClick: () => {
              Qb.selectSlot(bb.loadoutSlotKind)
            },
            children: [(0, Pb.jsx)("span", {
              className: "LoadoutKitIcon",
              children: Vb && (0, Pb.jsx)(Kb, {
                itemName: Vb.loadoutOptionIcon
              })
            }), (0, Pb.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, Pb.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, Pb.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: Yb(lL[bb.loadoutSlotKind])
                }), Vb && (0, Pb.jsx)(bL.b, {
                  owned: Vb.loadoutOptionOwnedTier,
                  total: Vb.loadoutOptionTiers.length
                })]
              }), (0, Pb.jsx)("span", {
                className: "LoadoutKitName",
                children: null === Vb || void 0 === Vb ? void 0 : Vb.loadoutOptionName
              })]
            })]
          }, bb.loadoutSlotKind)
        })), (0, Pb.jsx)(hL, {
          view: Lb,
          controller: Qb
        })]
      })
    }

    function hL(bb) {
      let {
        view: Lb,
        controller: Qb
      } = bb;
      const {
        t: Yb
      } = (0, Fb.F)(), Vb = Lb.loadout, Hb = Vb.loadoutPerks.filter((bb => bb.loadoutPerkEquipped)), Sb = xL();
      return (0, Pb.jsxs)("button", {
        ref: Sb("section", "loadoutPerks"),
        type: "button",
        className: mb()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === Lb.slot
        }),
        onClick: () => {
          Qb.selectSlot("loadoutPerks")
        },
        children: [(0, Pb.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, Pb.jsx)("span", {
            className: "LoadoutKitLabel",
            children: Yb(lL.loadoutPerks)
          }), (0, Pb.jsx)("span", {
            className: "LoadoutPerkCount",
            children: Yb(`${gb}:loadoutPerkCount`, {
              equipped: String(Hb.length),
              max: String(Vb.loadoutMaxPerks)
            })
          })]
        }), (0, Pb.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: Vb.loadoutMaxPerks
          }, ((bb, Lb) => {
            const Qb = Hb[Lb];
            return (0, Pb.jsxs)("span", {
              className: mb()("LoadoutSocket", {
                Filled: Qb,
                Empty: !Qb
              }),
              children: [(0, Pb.jsx)("span", {
                className: "LoadoutSocketWell",
                children: Qb && (0, Pb.jsx)(Kb, {
                  itemName: Qb.loadoutPerkIcon
                })
              }), (0, Pb.jsx)("span", {
                className: "LoadoutSocketName",
                children: Qb ? Qb.loadoutPerkName : Yb(`${gb}:loadoutPerkSocketEmpty`)
              })]
            }, Lb)
          }))
        })]
      })
    }

    function tL(bb) {
      let {
        icon: Lb,
        name: Qb,
        selected: Yb,
        equipped: Vb,
        locked: Hb,
        ownedTier: Sb,
        tiers: rb,
        buttonRef: fb,
        onSelect: mb
      } = bb;
      const {
        t: Ab
      } = (0, Fb.F)();
      return (0, Pb.jsxs)(Ib, {
        icon: (0, Pb.jsx)(Kb, {
          itemName: Lb
        }),
        name: Qb,
        selected: Yb,
        locked: Hb,
        buttonRef: fb,
        onSelect: mb,
        children: [Vb && (0, Pb.jsx)("span", {
          className: "BoardBadge",
          children: Ab(`${gb}:loadoutEquippedBadge`)
        }), Hb && (0, Pb.jsx)("span", {
          className: "BoardBadge Muted",
          children: Ab(`${gb}:loadoutLocked`)
        }), !Hb && (0, Pb.jsx)(bL.b, {
          owned: Sb,
          total: rb
        })]
      })
    }

    function CL(bb) {
      let {
        view: Lb,
        controller: Qb
      } = bb;
      const Yb = Lb.loadout,
        Vb = xL();
      if ("loadoutPerks" === Lb.slot) return (0, Pb.jsx)("div", {
        className: "BoardTiles",
        children: Yb.loadoutPerks.map((bb => (0, Pb.jsx)(tL, {
          icon: bb.loadoutPerkIcon,
          name: bb.loadoutPerkName,
          selected: Lb.selectedId === bb.loadoutPerkId,
          equipped: bb.loadoutPerkEquipped,
          locked: !bb.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: Vb("wX", bb.loadoutPerkId),
          onSelect: () => {
            Qb.select(bb.loadoutPerkId)
          }
        }, bb.loadoutPerkId)))
      });
      const Hb = VL(Yb, Lb.slot);
      return (0, Pb.jsx)("div", {
        className: "BoardTiles",
        children: Hb.loadoutSlotOptions.map((bb => (0, Pb.jsx)(tL, {
          icon: bb.loadoutOptionIcon,
          name: bb.loadoutOptionName,
          selected: Lb.selectedId === bb.loadoutOptionId,
          equipped: Hb.loadoutSlotEquippedId === bb.loadoutOptionId,
          locked: 0 === bb.loadoutOptionOwnedTier,
          ownedTier: bb.loadoutOptionOwnedTier,
          tiers: bb.loadoutOptionTiers.length,
          buttonRef: Vb("wX", bb.loadoutOptionId),
          onSelect: () => {
            Qb.select(bb.loadoutOptionId)
          }
        }, bb.loadoutOptionId)))
      })
    }

    function qL(bb) {
      let {
        loadout: Lb
      } = bb;
      return (0, Pb.jsx)(Ob, {
        coins: Lb.loadoutCoins,
        children: Lb.loadoutHeldParts.filter((bb => bb.loadoutHeldPartAmount > 0)).map((bb => (0, Pb.jsx)(Mb, {
          itemName: bb.loadoutHeldPartItem,
          amount: bb.loadoutHeldPartAmount
        }, bb.loadoutHeldPartCurrency)))
      })
    }

    function uL(bb) {
      let {
        controller: Lb
      } = bb;
      const Qb = (0, Ab.h)(XL, Lb.getSnapshot()),
        {
          t: Yb
        } = (0, Fb.F)();
      if (null === Qb.loadout) return null;
      const Vb = Qb.notice;
      return (0, Pb.jsx)(gL, {
        view: Qb,
        onDismiss: Lb.dismiss,
        children: (0, Pb.jsxs)(eb, {
          open: Qb.open,
          onDismiss: Lb.dismiss,
          title: Yb(`${gb}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, Pb.jsx)(qL, {
            loadout: Qb.loadout
          }),
          statusRefused: null === Vb || void 0 === Vb ? void 0 : Vb.loadoutNoticeRefused,
          status: (0, Pb.jsxs)(Pb.Fragment, {
            children: [(0, Pb.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: Yb(`${gb}:loadoutRadioBadge`)
            }), null !== Vb && Yb(`${gb}:${Vb.loadoutNoticeKey}`, {
              name: Vb.loadoutNoticeName,
              tier: (0, db.R)(Vb.loadoutNoticeTier),
              max: String(Qb.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, Pb.jsx)(BL, {
            view: Qb,
            controller: Lb
          }), (0, Pb.jsx)(CL, {
            view: Qb,
            controller: Lb
          }), (0, Pb.jsx)(OL, {
            view: Qb,
            controller: Lb
          })]
        })
      })
    }

    function cL(bb, Lb, Qb) {
      const Yb = bb.locatorEntries.find((bb => bb.locatorEntryId === Qb));
      if (!Yb) return null;
      const Vb = Yb.locatorEntryName;
      if ("locatorDisarm" === Lb) return Yb.locatorEntryArmed ? {
        board: yL(bb, null),
        notice: WL("locatorNoticeDisarmed", Vb)
      } : null;
      if ("locatorArm" === Lb) return Yb.locatorEntryOwned && !Yb.locatorEntryArmed ? {
        board: yL(bb, Qb),
        notice: WL("locatorNoticeArmed", Vb)
      } : null;
      if (Yb.locatorEntryOwned || bb.locatorCoins < Yb.locatorEntryPrice) return null;
      const Hb = yL({
        ...bb,
        locatorCoins: bb.locatorCoins - Yb.locatorEntryPrice
      }, Qb);
      return {
        board: {
          ...Hb,
          locatorEntries: Hb.locatorEntries.map((bb => bb.locatorEntryId === Qb ? {
            ...bb,
            locatorEntryOwned: !0
          } : bb))
        },
        notice: WL("locatorNoticeBought", Vb)
      }
    }

    function yL(bb, Lb) {
      return {
        ...bb,
        locatorEntries: bb.locatorEntries.map((bb => {
          const Qb = bb.locatorEntryId === Lb;
          return bb.locatorEntryArmed === Qb ? bb : {
            ...bb,
            locatorEntryArmed: Qb
          }
        }))
      }
    }

    function WL(bb, Lb) {
      return {
        locatorNoticeKey: bb,
        locatorNoticeRefused: !1,
        locatorNoticeName: Lb
      }
    }
    const DL = "containmentLocatorView";
    class UL extends LL {
      constructor(bb, Lb, Qb, Yb) {
        super(bb, Lb, Qb, Yb, ((bb, Lb) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: bb,
            locatorAnomalyId: Lb
          }
        })), cL), this.snapshot = this.buildSnapshot()
      }
      messageOpens(bb) {
        return bb.locatorMessageOpens
      }
      messageNotice(bb) {
        return bb.locatorNotice
      }
      openingSelection(bb) {
        var Lb;
        const Qb = bb.locatorEntries;
        return (null !== (Lb = Qb.find((bb => bb.locatorEntryArmed))) && void 0 !== Lb ? Lb : Qb[0]).locatorEntryId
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
    const ZL = {
        locatorContained: `${gb}:locatorFlavourContained`,
        locatorEncountered: `${gb}:locatorFlavourEncountered`,
        locatorUnseen: `${gb}:locatorFlavourUnseen`
      },
      nL = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${gb}:locatorAttunedNormal`,
        codexHardOnly: `${gb}:locatorAttunedHard`
      };

    function vL() {
      return (0, Pb.jsx)(Pb.Fragment, {
        children: Array.from({
          length: 5
        }, ((bb, Lb) => (0, Pb.jsx)("span", {
          className: "LocatorFly",
          children: (0, Pb.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, Lb)))
      })
    }

    function RL(bb) {
      let {
        entry: Lb
      } = bb;
      const {
        t: Qb
      } = (0, Fb.F)();
      return Lb.locatorEntryArmed ? (0, Pb.jsx)("span", {
        className: "BoardBadge Armed",
        children: Qb(`${gb}:locatorArmedBadge`)
      }) : Lb.locatorEntryOwned ? (0, Pb.jsx)("span", {
        className: "BoardBadge",
        children: Qb(`${gb}:locatorOwnedBadge`)
      }) : null
    }

    function dL(bb) {
      let {
        entry: Lb,
        coins: Qb,
        inTile: Yb = !1
      } = bb;
      return (0, Pb.jsx)(Mb, {
        itemName: Jb,
        amount: Lb.locatorEntryPrice,
        zA: Qb,
        inTile: Yb
      })
    }

    function bQ(bb) {
      let {
        view: Lb,
        controller: Qb,
        entry: Yb
      } = bb;
      const {
        t: Vb
      } = (0, Fb.F)(), Hb = Yb.locatorEntryId, Sb = Lb.locators.locatorEntries.find((bb => bb.locatorEntryArmed && bb !== Yb));
      return (0, Pb.jsxs)("div", {
        className: "BoardActions",
        children: [Yb.locatorEntryArmed && (0, Pb.jsx)(Gb.ab, {
          disabled: Lb.pending,
          onClick: () => {
            Qb.act("locatorDisarm", Hb)
          },
          children: Vb(`${gb}:locatorDisarm`)
        }), Yb.locatorEntryOwned && !Yb.locatorEntryArmed && (0, Pb.jsx)(Gb.e, {
          disabled: Lb.pending,
          onClick: () => {
            Qb.act("locatorArm", Hb)
          },
          children: Vb(`${gb}:locatorArm`)
        }), !Yb.locatorEntryOwned && (0, Pb.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, Pb.jsx)(dL, {
            entry: Yb,
            coins: Lb.locators.locatorCoins
          }), (0, Pb.jsx)(Gb.m, {
            disabled: Lb.locators.locatorCoins < Yb.locatorEntryPrice || Lb.pending,
            onClick: () => {
              Qb.act("locatorBuy", Hb)
            },
            children: Vb(`${gb}:locatorBuy`)
          })]
        }), Sb && !Yb.locatorEntryArmed && (0, Pb.jsx)("span", {
          className: "BoardHint",
          children: Vb(`${gb}:locatorReplacesHint`, {
            name: Sb.locatorEntryName
          })
        })]
      })
    }

    function LQ(bb) {
      let {
        entry: Lb
      } = bb;
      return "locatorUnseen" === Lb.locatorEntryStanding ? (0, Pb.jsx)(Kb, {
        itemName: "Compass"
      }) : (0, Pb.jsx)(pb, {
        anomalyId: Lb.locatorEntryId,
        caught: "locatorContained" === Lb.locatorEntryStanding
      })
    }

    function QQ(bb) {
      let {
        view: Lb,
        controller: Qb,
        entry: Yb
      } = bb;
      const {
        t: Vb
      } = (0, Fb.F)(), Hb = nL[Yb.locatorEntryDifficulty];
      return (0, Pb.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, Pb.jsxs)("div", {
          className: mb()("LocatorLabel", {
            Armed: Yb.locatorEntryArmed
          }),
          children: [(0, Pb.jsx)(Eb, {
            icon: (0, Pb.jsx)(LQ, {
              entry: Yb
            }),
            name: Vb(`${gb}:locatorName`, {
              name: Yb.locatorEntryName
            }),
            children: (0, Pb.jsx)(RL, {
              entry: Yb
            })
          }), (0, Pb.jsx)("p", {
            className: "BoardDescription",
            children: Vb(Yb.locatorEntryArmed ? `${gb}:locatorFlavourArmed` : ZL[Yb.locatorEntryStanding])
          }), null !== Hb && (0, Pb.jsx)("p", {
            className: "LocatorAttuned",
            children: Vb(Hb)
          }), (0, Pb.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: Vb(`${gb}:locatorUsage`)
          })]
        }), (0, Pb.jsx)(bQ, {
          view: Lb,
          controller: Qb,
          entry: Yb
        })]
      })
    }

    function YQ(bb) {
      let {
        controller: Lb
      } = bb;
      const Qb = (0, Ab.h)(DL, Lb.getSnapshot()),
        {
          t: Yb
        } = (0, Fb.F)(),
        Vb = Qb.locators;
      if (null === Vb) return null;
      const Hb = Vb.locatorEntries.find((bb => bb.locatorEntryId === Qb.selectedId)),
        Sb = Qb.notice;
      return (0, Pb.jsxs)(eb, {
        open: Qb.open,
        onDismiss: Lb.dismiss,
        title: Yb(`${gb}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, Pb.jsx)(vL, {}),
        headerExtra: (0, Pb.jsx)(Ob, {
          coins: Vb.locatorCoins
        }),
        statusRefused: null === Sb || void 0 === Sb ? void 0 : Sb.locatorNoticeRefused,
        status: (0, Pb.jsxs)(Pb.Fragment, {
          children: [(0, Pb.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: Yb(`${gb}:locatorKeeperName`)
          }), null !== Sb && Yb(`${gb}:${Sb.locatorNoticeKey}`, {
            name: Sb.locatorNoticeName
          })]
        }),
        children: [(0, Pb.jsx)("div", {
          className: "BoardTiles",
          children: Vb.locatorEntries.map((bb => (0, Pb.jsxs)(Ib, {
            icon: (0, Pb.jsx)(LQ, {
              entry: bb
            }),
            name: bb.locatorEntryName,
            selected: bb === Hb,
            locked: !1,
            className: mb()("LocatorTag", {
              Armed: bb.locatorEntryArmed
            }),
            onSelect: () => {
              Lb.select(bb.locatorEntryId)
            },
            children: [(0, Pb.jsx)(RL, {
              entry: bb
            }), !bb.locatorEntryOwned && (0, Pb.jsx)(dL, {
              entry: bb,
              coins: Vb.locatorCoins,
              inTile: !0
            })]
          }, bb.locatorEntryId)))
        }), (0, Pb.jsx)(QQ, {
          view: Qb,
          controller: Lb,
          entry: Hb
        })]
      })
    }

    function VQ(bb) {
      let {
        loadout: Lb,
        codex: Qb,
        locator: Yb
      } = bb;
      return (0, Pb.jsxs)(Pb.Fragment, {
        children: [(0, Pb.jsx)(uL, {
          controller: Lb
        }), (0, Pb.jsx)(Rb, {
          controller: Qb
        }), (0, Pb.jsx)(YQ, {
          controller: Yb
        })]
      })
    }
    var HQ = Qb(42085);
    class SQ {
      constructor(bb) {
        this.sendMessageToServer = bb, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(bb, Lb) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, Lb(), this.notify()
        }), HQ.d), this.sendMessageToServer(bb), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(bb) {
        return this.listeners.add(bb), () => {
          this.listeners.delete(bb)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const bb of this.listeners) bb()
      }
    }
    var rQ = Qb(42201);
    const fQ = new Map([
      ["npc_general", kL],
      ["npc_tentacle_guy", rQ]
    ]);

    function mQ(bb) {
      const Lb = fQ.get(bb);
      if (void 0 === Lb) return null;
      const Qb = document.createElement("img");
      return Qb.src = Lb, Qb.alt = "", Qb.draggable = !1, Qb.style.imageRendering = "pixelated", Qb
    }
    const AQ = function() {
      let bb, Lb = !1,
        Qb = null,
        fb = null;
      const mb = [],
        Ab = bb => {
          for (const Lb of mb) Lb !== bb && Lb.close();
          (0, rb.B)()
        },
        Fb = bb => {
          bb && (0, rb.o)()
        },
        wb = new SQ((Lb => {
          bb.sendMessageToServer(Lb.messageType, Lb.data)
        })),
        Xb = new GL((bb => {
          Sb.i.YF(XL, bb, !0)
        }), Ab, Fb, wb),
        Gb = new tb((bb => {
          Sb.i.YF(hb, bb, !0)
        }), Ab, Fb),
        Tb = new UL((bb => {
          Sb.i.YF(DL, bb, !0)
        }), Ab, Fb, wb);
      mb.push(Xb, Gb, Tb);
      return {
        onCreate: Lb => {
          bb = Lb, Qb = (0, rb.J)(null, {
            content: (0, Yb.createElement)(VQ, {
              loadout: Xb,
              codex: Gb,
              locator: Tb
            }),
            onClose: () => {
              for (const bb of mb) bb.close()
            }
          }), fb = (0, Hb.d)(mQ)
        },
        onReceivedMessageFromServer: (bb, Lb) => {
          "containmentLoadout" === bb ? Xb.JF(Lb) : "containmentLoadoutClose" === bb ? Xb.isOpen() && (Xb.close(), (0, rb.m)()) : "containmentCodex" === bb ? Gb.JF(Lb) : "containmentLocator" === bb && Tb.JF(Lb)
        },
        pF: () => {
          Lb || Vb.c.get("loadingOverlayVisible") || (Lb = !0, bb.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var bb, Lb;
          null === (bb = Qb) || void 0 === bb || bb(), Qb = null, null === (Lb = fb) || void 0 === Lb || Lb(), fb = null;
          for (const Qb of mb) Qb.dispose();
          wb.dispose()
        }
      }
    }
  },
  43103: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  43106: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  43115: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  43122: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  43125: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  43128: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  43133: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  43138: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  43146: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  43153: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  43160: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  43162: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  43169: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  43176: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  43185: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  43188: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  43194: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  43196: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  43202: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  43205: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  43212: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  43219: (bb, Lb, Qb) => {
    bb.exports = Qb.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);