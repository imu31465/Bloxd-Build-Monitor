export const id = 252;
export const ids = [252];
export const modules = {
  43450: (ss, ws, Gs) => {
    var us = {
      "./breach-zero-uncaught.webp": 43454,
      "./breach-zero.webp": 43456,
      "./brood-father-uncaught.webp": 43462,
      "./brood-father.webp": 43470,
      "./carousel-uncaught.webp": 43478,
      "./carousel.webp": 43486,
      "./deadlock-uncaught.webp": 43495,
      "./deadlock.webp": 43498,
      "./doom-warlord-uncaught.webp": 43504,
      "./doom-warlord.webp": 43512,
      "./frost-revenant-uncaught.webp": 43520,
      "./frost-revenant.webp": 43528,
      "./hollow-choir-uncaught.webp": 43532,
      "./hollow-choir.webp": 43534,
      "./magma-warden-uncaught.webp": 43542,
      "./magma-warden.webp": 43549,
      "./patient-zero-uncaught.webp": 43554,
      "./patient-zero.webp": 43559,
      "./siege-engine-uncaught.webp": 43567,
      "./siege-engine.webp": 43569,
      "./warp-stalker-uncaught.webp": 43576,
      "./warp-stalker.webp": 43584
    };

    function ns(ss) {
      var ws = cs(ss);
      return Gs(ws)
    }

    function cs(ss) {
      if (!Gs.o(us, ss)) {
        var ws = new Error("Cannot find module '" + ss + "'");
        throw ws.code = "MODULE_NOT_FOUND", ws
      }
      return us[ss]
    }
    ns.keys = function() {
      return Object.keys(us)
    }, ns.resolve = cs, ss.exports = ns, ns.id = 43450
  },
  37373: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Es
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(1481);

    function Es(ss) {
      let {
        owned: ws,
        total: Gs
      } = ss;
      return Gs <= 1 ? null : (0, cs.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: Gs
        }, ((ss, Gs) => (0, cs.jsx)("span", {
          className: ns()("TierPip", {
            Filled: Gs < ws
          })
        }, Gs)))
      })
    }
  },
  43445: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => UG
    });
    var us = Gs(67);
    var ns = Gs(22),
      cs = Gs(2431),
      Es = Gs(25),
      Ks = Gs(3925),
      bs = Gs(1294),
      os = Gs.n(bs),
      Zs = Gs(1730),
      Us = Gs(1389),
      Ps = Gs(6336),
      xs = Gs(1757),
      qs = Gs(1733),
      ks = Gs(2437),
      Qs = Gs(1629),
      Ms = Gs(2277),
      ls = Gs(2365),
      Cs = Gs(129);
    const ms = Gs(43450),
      gs = Object.fromEntries(ms.keys().map((ss => [ss.replace(/^\.\/(.*)\.webp$/, "$1"), ms(ss)]))),
      rs = new Set;

    function Ds(ss, ws) {
      const Gs = ws ? ss : `${ss}-uncaught`,
        us = (0, Cs.b)(gs, Gs);
      return void 0 !== us || rs.has(Gs) || (rs.add(Gs), console.warn(`Containment Breach has no mugshot ${Gs}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), us
    }
    var ys = Gs(1481);
    const Fs = "containmentBreach",
      zs = "Gold Coin";

    function Os(ss) {
      let {
        open: ws,
        onDismiss: Gs,
        title: us,
        className: ns,
        decor: cs,
        headerExtra: Es,
        status: Ks,
        statusRefused: bs = !1,
        children: Zs
      } = ss;
      const Us = `${ns}Title`;
      return (0, ys.jsx)(Ps.b, {
        show: ws,
        close: Gs,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, ys.jsxs)("section", {
          className: os()("ContainmentBoardPanel", ns),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Us,
          children: [cs && (0, ys.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: cs
          }), (0, ys.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, ys.jsx)("h2", {
              id: Us,
              className: "VisuallyHidden",
              children: us
            }), Es, (0, ys.jsx)(qs.n, {
              onClick: Gs
            })]
          }), (0, ys.jsx)("div", {
            className: "BoardBody",
            children: Zs
          }), void 0 !== Ks && (0, ys.jsx)("footer", {
            className: os()("BoardStatus", {
              Refused: bs
            }),
            children: Ks
          })]
        })
      })
    }

    function Is(ss) {
      let {
        itemName: ws
      } = ss;
      return (0, ys.jsx)(ks.e, {
        itemName: ws,
        amount: 0
      })
    }

    function es(ss) {
      let {
        anomalyId: ws,
        caught: Gs
      } = ss;
      const ns = (0, us.useRef)(null);
      return (0, xs.b)(ns, !Gs), (0, ys.jsx)("span", {
        ref: ns,
        className: os()("BoardMugshot", {
          Uncaught: !Gs
        }),
        children: (0, ys.jsx)("img", {
          src: Ds(ws, Gs),
          alt: "",
          draggable: !1
        })
      })
    }

    function Bs(ss) {
      let {
        itemName: ws,
        amount: Gs,
        held: us,
        inTile: ns = !1
      } = ss;
      return (0, ys.jsx)(Qs.e, {
        delayShow: 200,
        hoverOnly: ns,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, ys.jsx)(Ts, {
          itemName: ws,
          amount: Gs,
          held: us
        }),
        children: (0, ys.jsxs)("span", {
          className: os()("BoardChip", {
            Short: void 0 !== us && us < Gs
          }),
          children: [(0, ys.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, ys.jsx)(Is, {
              itemName: ws
            })
          }), Gs.toLocaleString()]
        })
      })
    }
    const Hs = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function Ts(ss) {
      var ws;
      let {
        itemName: Gs,
        amount: us,
        held: ns
      } = ss;
      const {
        t: cs
      } = (0, Us.B)(), Es = (0, ls.e)("itemInfo", (ss => ss[Gs])), {
        lore: Ks,
        droppedBy: bs
      } = function(ss) {
        if ("string" !== typeof ss) return {
          lore: ss,
          droppedBy: null
        };
        const ws = Hs.exec(ss);
        return null === ws ? {
          lore: ss,
          droppedBy: null
        } : {
          lore: "" === ws[1] ? void 0 : ws[1],
          droppedBy: ws[2]
        }
      }(null === Es || void 0 === Es ? void 0 : Es.description);
      return (0, ys.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, ys.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, ys.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, ys.jsx)(Is, {
              itemName: Gs
            })
          }), (0, ys.jsx)(Ms.b, {
            text: null !== (ws = null === Es || void 0 === Es ? void 0 : Es.displayName) && void 0 !== ws ? ws : Gs,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== Ks || null !== bs) && (0, ys.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== Ks && (0, ys.jsx)(Ms.b, {
            text: Ks,
            className: "BoardChipTooltipDescription"
          }), null !== bs && (0, ys.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, ys.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: cs(`${Fs}:chipDroppedBy`)
            }), bs]
          })]
        }), void 0 !== ns && (0, ys.jsxs)("div", {
          className: os()("BoardChipTooltipHeld", {
            Short: ns < us
          }),
          children: [(0, ys.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: cs(`${Fs}:chipYouHave`)
          }), (0, ys.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, ys.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: ns.toLocaleString()
            }), ` / ${us.toLocaleString()}`]
          }), (0, ys.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, ys.jsx)("span", {
              style: {
                width: (us > 0 ? 100 * Math.min(1, ns / us) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function hs(ss) {
      let {
        icon: ws,
        name: Gs,
        selected: us,
        locked: ns,
        className: cs,
        buttonRef: Es,
        onSelect: Ks,
        children: bs
      } = ss;
      return (0, ys.jsxs)("button", {
        ref: Es,
        type: "button",
        className: os()("BoardTile", cs, {
          Selected: us,
          Locked: ns
        }),
        onClick: Ks,
        children: [(0, ys.jsx)("span", {
          className: "BoardTileIcon",
          children: ws
        }), (0, ys.jsx)("span", {
          className: "BoardTileName",
          children: Gs
        }), bs]
      })
    }

    function Ss(ss) {
      let {
        icon: ws,
        name: Gs,
        children: us
      } = ss;
      return (0, ys.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, ys.jsx)("span", {
          className: "BoardDetailIcon",
          children: ws
        }), (0, ys.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, ys.jsx)("h3", {
            children: Gs
          }), (0, ys.jsx)("span", {
            className: "BoardDetailStatus",
            children: us
          })]
        })]
      })
    }

    function ts(ss) {
      let {
        coins: ws,
        children: Gs
      } = ss;
      return (0, ys.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, ys.jsx)(Bs, {
          itemName: zs,
          amount: ws
        }), Gs]
      })
    }
    var Rs = Gs(42522);
    const Ws = "containmentCodexView";
    class Vs extends Rs.e {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = ss => {
          this.selectedId = ss, this.emit()
        }
      }
      Wo(ss) {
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
    const Ls = {
        codexAnyDifficulty: `${Fs}:codexNeedsAny`,
        codexNormalOnly: `${Fs}:codexNeedsNormal`,
        codexHardOnly: `${Fs}:codexNeedsHard`
      },
      ps = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      vs = {
        codexContained: `${Fs}:codexContainedBadge`,
        codexEncountered: `${Fs}:codexEncounteredBadge`,
        codexUnidentified: `${Fs}:codexUnidentifiedBadge`
      },
      Ys = ["94%", "81%", "88%", "46%", "72%"];

    function as(ss) {
      let {
        entry: ws
      } = ss;
      const {
        t: Gs
      } = (0, Us.B)();
      return (0, ys.jsx)("span", {
        className: os()("BoardBadge", ps[ws.codexEntryState]),
        children: Gs(vs[ws.codexEntryState])
      })
    }

    function fs(ss) {
      const {
        t: ws
      } = (0, Us.B)();
      return "codexUnidentified" === ss.codexEntryState ? ws(`${Fs}:codexUnidentifiedName`) : ss.codexEntryName
    }

    function Ns(ss) {
      let {
        entry: ws
      } = ss;
      return "codexUnidentified" === ws.codexEntryState ? (0, ys.jsx)(Is, {
        itemName: "Book"
      }) : (0, ys.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, ys.jsx)(es, {
          anomalyId: ws.codexEntryId,
          caught: "codexContained" === ws.codexEntryState
        }), (0, ys.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function Xs(ss) {
      let {
        entry: ws,
        selected: Gs,
        onSelect: us
      } = ss;
      const ns = "codexUnidentified" === ws.codexEntryState;
      return (0, ys.jsxs)(hs, {
        icon: (0, ys.jsx)(Ns, {
          entry: ws
        }),
        name: fs(ws),
        selected: Gs,
        locked: ns,
        className: os()("CodexFolder", ps[ws.codexEntryState]),
        onSelect: () => {
          us(ws.codexEntryId)
        },
        children: [!ns && (0, ys.jsx)(as, {
          entry: ws
        }), ns && (0, ys.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function As(ss) {
      let {
        count: ws
      } = ss;
      const Gs = [];
      for (let us = Math.min(ws, 25); us > 0; us -= 5) Gs.push(Math.min(us, 5));
      return (0, ys.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: Gs.map(((ss, ws) => (0, ys.jsx)("span", {
          className: os()("CodexTallyGroup", {
            Gate: 5 === ss
          }),
          children: Array.from({
            length: Math.min(ss, 4)
          }, ((ss, ws) => (0, ys.jsx)("span", {
            className: "CodexTallyMark"
          }, ws)))
        }, ws)))
      })
    }

    function ds(ss) {
      let {
        contained: ws,
        total: Gs
      } = ss;
      const {
        t: us
      } = (0, Us.B)();
      return (0, ys.jsxs)("div", {
        className: "CodexProgress",
        children: [us(`${Fs}:codexProgress`, {
          contained: String(ws),
          total: String(Gs)
        }), (0, ys.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, ys.jsx)("span", {
            style: {
              width: ws / Gs * 100 + "%"
            }
          })
        })]
      })
    }

    function is(ss) {
      let {
        entry: ws,
        fileNumber: Gs
      } = ss;
      const {
        t: us
      } = (0, Us.B)(), ns = "codexContained" === ws.codexEntryState;
      return (0, ys.jsx)("section", {
        className: "BoardDetail",
        children: (0, ys.jsxs)("article", {
          className: os()("CodexDossier", ps[ws.codexEntryState]),
          children: [(0, ys.jsx)("span", {
            className: "CodexFileNumber",
            children: us(`${Fs}:codexFileNumber`, {
              number: String(Gs).padStart(3, "0")
            })
          }), (0, ys.jsx)(Ss, {
            icon: (0, ys.jsx)(Ns, {
              entry: ws
            }),
            name: fs(ws),
            children: (0, ys.jsx)(as, {
              entry: ws
            })
          }), ns && (0, ys.jsxs)(ys.Fragment, {
            children: [(0, ys.jsx)("p", {
              className: "BoardDescription",
              children: ws.codexEntryLore
            }), (0, ys.jsxs)("p", {
              className: "CodexTally",
              children: [us(`${Fs}:codexContainments`, {
                count: String(ws.codexEntryContainedCount)
              }), (0, ys.jsx)(As, {
                count: ws.codexEntryContainedCount
              })]
            }), (0, ys.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: us(`${Fs}:codexContainedBadge`)
            })]
          }), !ns && (0, ys.jsxs)(ys.Fragment, {
            children: [(0, ys.jsxs)("div", {
              className: "CodexRedaction",
              children: [Ys.map((ss => (0, ys.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: ss
                }
              }, ss))), (0, ys.jsx)("p", {
                className: "CodexRedacted",
                children: us(`${Fs}:codexRedacted`)
              })]
            }), "" !== ws.codexEntryHint && (0, ys.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, ys.jsx)("h4", {
                children: us(`${Fs}:codexHintLabel`)
              }), (0, ys.jsx)("p", {
                children: ws.codexEntryHint
              })]
            }), (0, ys.jsx)("p", {
              className: "CodexClearance",
              children: us(Ls[ws.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function sw(ss) {
      let {
        controller: ws
      } = ss;
      const Gs = (0, Zs.k)(Ws, ws.getSnapshot()),
        {
          t: us
        } = (0, Us.B)();
      if (0 === Gs.entries.length) return null;
      const ns = Gs.entries.find((ss => ss.codexEntryId === Gs.selectedId)),
        cs = Gs.entries.filter((ss => "codexContained" === ss.codexEntryState)).length,
        Es = Gs.entries.map((ss => ss.codexEntryId)).sort().indexOf(ns.codexEntryId) + 1;
      return (0, ys.jsxs)(Os, {
        open: Gs.open,
        onDismiss: ws.dismiss,
        title: us(`${Fs}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, ys.jsx)(ds, {
          contained: cs,
          total: Gs.entries.length
        }),
        children: [(0, ys.jsx)("div", {
          className: "BoardTiles",
          children: Gs.entries.map((ss => (0, ys.jsx)(Xs, {
            entry: ss,
            selected: ss === ns,
            onSelect: ws.select
          }, ss.codexEntryId)))
        }), (0, ys.jsx)(is, {
          entry: ns,
          fileNumber: Es
        })]
      })
    }
    var ww = Gs(418),
      Gw = Gs(37373);
    class uw extends Rs.e {
      constructor(ss, ws, Gs, us, ns, cs) {
        super(ss, ws, Gs), this.requests = us, this.toRequest = ns, this.predict = cs, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = ss => {
          this.selectedId = ss, this.emit()
        }, this.act = (ss, ws) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(ss, ws), this.rollBack)) return;
          const Gs = this.predict(this.board, ss, ws);
          null !== Gs && (this.board = Gs.board, this.notice = Gs.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = us.subscribe((() => {
          this.emit()
        }))
      }
      Wo(ss) {
        const ws = this.messageOpens(ss);
        if (ws && this.open) return this.board === this.confirmed && (this.board = ss), this.confirmed = ss, void this.emit();
        this.board = ss, this.confirmed = ss;
        const Gs = this.requests.settle();
        if (ws) return this.notice = null, this.selectedId = this.openingSelection(ss), void this.show();
        const us = this.messageNotice(ss);
        (null !== us || Gs) && (this.notice = us), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function nw(ss, ws) {
      return ss.loadoutCoins >= ws.loadoutCostCoins && ws.loadoutCostParts.every((ws => function(ss, ws) {
        return Ew(ss, ws).loadoutHeldPartAmount
      }(ss, ws.loadoutPartCurrency) >= ws.loadoutPartAmount))
    }

    function Ew(ss, ws) {
      return ss.loadoutHeldParts.find((ss => ss.loadoutHeldPartCurrency === ws))
    }

    function Jw(ss, ws) {
      return ss.loadoutSlots.find((ss => ss.loadoutSlotKind === ws))
    }

    function Kw(ss) {
      return ss.loadoutPerks.filter((ss => ss.loadoutPerkEquipped)).length >= ss.loadoutMaxPerks
    }

    function jw(ss, ws, Gs) {
      for (const ns of ss.loadoutSlots) {
        const us = ns.loadoutSlotOptions.find((ss => ss.loadoutOptionId === Gs));
        if (us) return "loadoutArmour" === ns.loadoutSlotKind ? ow(ss, ns, us, ws) : bw(ss, ns, us, ws)
      }
      const us = ss.loadoutPerks.find((ss => ss.loadoutPerkId === Gs));
      return us ? function(ss, ws, Gs) {
        const us = ws.loadoutPerkOwned,
          ns = ws.loadoutPerkEquipped,
          cs = ws.loadoutPerkName,
          Es = Kw(ss);
        if ("loadoutUnlock" === Gs) {
          if (us || !nw(ss, ws.loadoutPerkCost)) return null;
          const Gs = {
            ...ws,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !Es
          };
          return {
            board: Uw(Pw(ss, ws.loadoutPerkCost), Gs),
            notice: xw(Es ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", cs)
          }
        }
        if ("loadoutUpgrade" === Gs || !us || "loadoutEquip" === Gs === ns || !ns && Es) return null;
        return {
          board: Uw(ss, {
            ...ws,
            loadoutPerkEquipped: !ns
          }),
          notice: xw(ns ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", cs)
        }
      }(ss, us, ws) : null
    }

    function bw(ss, ws, Gs, us) {
      const ns = Gs.loadoutOptionOwnedTier,
        cs = Gs.loadoutOptionName;
      if ("loadoutEquip" === us) return 0 === ns ? null : {
        board: Zw(ss, ws, Gs.loadoutOptionId, null),
        notice: xw("loadoutNoticeEquipped", cs)
      };
      const Es = "loadoutUnlock" === us;
      if (Es && 0 !== ns || "loadoutUpgrade" === us && (0 === ns || ns >= Gs.loadoutOptionTiers.length) || "loadoutUnequip" === us) return null;
      const Ks = Gs.loadoutOptionTiers[ns].loadoutTierCost;
      if (!nw(ss, Ks)) return null;
      const bs = {
          ...Gs,
          loadoutOptionOwnedTier: ns + 1
        },
        os = Es ? Gs.loadoutOptionId : ws.loadoutSlotEquippedId;
      return {
        board: Zw(Pw(ss, Ks), ws, os, bs),
        notice: Es ? xw("loadoutNoticeUnlocked", cs) : xw("loadoutNoticeUpgraded", cs, ns + 1)
      }
    }

    function ow(ss, ws, Gs, us) {
      const ns = Gs.loadoutOptionOwnedTier > 0,
        cs = Gs.loadoutOptionName;
      if ("loadoutEquip" === us && ns) return {
        board: Zw(ss, ws, Gs.loadoutOptionId, null),
        notice: xw("loadoutNoticeEquipped", cs)
      };
      const Es = Gs.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== us || ns || !nw(ss, Es) ? null : {
        board: Zw(Pw(ss, Es), ws, Gs.loadoutOptionId, {
          ...Gs,
          loadoutOptionOwnedTier: 1
        }),
        notice: xw("loadoutNoticeUnlocked", cs)
      }
    }

    function Zw(ss, ws, Gs, us) {
      const ns = {
        ...ws,
        loadoutSlotEquippedId: Gs,
        loadoutSlotOptions: ws.loadoutSlotOptions.map((ss => null !== us && ss.loadoutOptionId === us.loadoutOptionId ? us : ss))
      };
      return {
        ...ss,
        loadoutSlots: ss.loadoutSlots.map((ss => ss === ws ? ns : ss))
      }
    }

    function Uw(ss, ws) {
      return {
        ...ss,
        loadoutPerks: ss.loadoutPerks.map((ss => ss.loadoutPerkId === ws.loadoutPerkId ? ws : ss))
      }
    }

    function Pw(ss, ws) {
      return {
        ...ss,
        loadoutCoins: ss.loadoutCoins - ws.loadoutCostCoins,
        loadoutHeldParts: ss.loadoutHeldParts.map((ss => {
          const Gs = ws.loadoutCostParts.find((ws => ws.loadoutPartCurrency === ss.loadoutHeldPartCurrency));
          return Gs ? {
            ...ss,
            loadoutHeldPartAmount: ss.loadoutHeldPartAmount - Gs.loadoutPartAmount
          } : ss
        }))
      }
    }

    function xw(ss, ws) {
      return {
        loadoutNoticeKey: ss,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: ws,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const qw = "containmentLoadoutView";
    class kw extends uw {
      constructor(ss, ws, Gs, us) {
        super(ss, ws, Gs, us, ((ss, ws) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: ss,
            loadoutOptionId: ws
          }
        })), jw), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = ss => {
          this.slot = ss, this.selectedId = Qw(this.board, ss), this.emit()
        }
      }
      messageOpens(ss) {
        return ss.loadoutMessageOpens
      }
      messageNotice(ss) {
        return ss.loadoutNotice
      }
      openingSelection(ss) {
        return Qw(ss, this.slot)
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

    function Qw(ss, ws) {
      if ("loadoutPerks" === ws) {
        var Gs;
        const ws = ss.loadoutPerks;
        return (null !== (Gs = ws.find((ss => ss.loadoutPerkEquipped))) && void 0 !== Gs ? Gs : ws[0]).loadoutPerkId
      }
      return Jw(ss, ws).loadoutSlotEquippedId
    }
    const Mw = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var lw = Gs(40883),
      Cw = Gs(1469);
    const mw = {
        loadoutPrimary: `${Fs}:loadoutSlotPrimary`,
        loadoutSecondary: `${Fs}:loadoutSlotSecondary`,
        loadoutOffensive: `${Fs}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${Fs}:loadoutSlotSelfHelp`,
        loadoutArmour: `${Fs}:loadoutSlotArmour`,
        loadoutPerks: `${Fs}:loadoutSlotPerks`
      },
      gw = {
        section: "right",
        IU: "bottom",
        act: "top"
      },
      rw = (0, us.createContext)({
        step: null,
        targetRef: () => {}
      });

    function Dw() {
      const {
        step: ss,
        targetRef: ws
      } = (0, us.useContext)(rw);
      return (Gs, us) => (null === ss || void 0 === ss ? void 0 : ss.kind) === Gs && ss.id === us ? ws : void 0
    }

    function yw(ss, ws) {
      const Gs = ws.loadoutTargetId;
      if ("loadoutPerks" === ws.loadoutTargetSection) {
        const ws = ss.loadoutPerks.find((ss => ss.loadoutPerkId === Gs));
        return {
          name: ws.loadoutPerkName,
          owned: ws.loadoutPerkOwned,
          equipped: ws.loadoutPerkEquipped
        }
      }
      const us = Jw(ss, ws.loadoutTargetSection),
        ns = us.loadoutSlotOptions.find((ss => ss.loadoutOptionId === Gs));
      return {
        name: ns.loadoutOptionName,
        owned: ns.loadoutOptionOwnedTier > 0,
        equipped: us.loadoutSlotEquippedId === Gs
      }
    }

    function Fw(ss, ws, Gs, us) {
      const [ns, cs] = ss(`${Fs}:${ws}`, {
        [Gs]: "\x01"
      }).split("\x01");
      return (0, ys.jsxs)(ys.Fragment, {
        children: [ns, (0, ys.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: us
        }), cs]
      })
    }

    function zw(ss) {
      let {
        view: ws,
        onDismiss: Gs,
        children: ns
      } = ss;
      const {
        t: cs
      } = (0, Us.B)(), Es = ws.loadout, Ks = ws.open ? Es.loadoutWalkthrough.map((ss => ({
        target: ss,
        info: yw(Es, ss)
      }))).find((ss => {
        let {
          info: ws
        } = ss;
        return !ws.equipped
      })) : void 0;
      let bs = null,
        os = null;
      if (void 0 !== Ks) {
        const {
          target: ss,
          info: Gs
        } = Ks;
        ws.slot !== ss.loadoutTargetSection ? (bs = {
          kind: "section",
          id: ss.loadoutTargetSection
        }, os = Fw(cs, "loadoutWalkthroughSection", "section", cs(mw[ss.loadoutTargetSection]))) : ws.selectedId !== ss.loadoutTargetId ? (bs = {
          kind: "IU",
          id: ss.loadoutTargetId
        }, os = Fw(cs, "loadoutWalkthroughPick", "name", Gs.name)) : (bs = {
          kind: "act",
          id: ss.loadoutTargetId
        }, os = Fw(cs, Gs.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", Gs.name))
      }
      const Zs = null === bs ? null : function(ss) {
          return `${ss.kind}:${ss.id}`
        }(bs),
        [Ps, xs] = (0, us.useState)(null),
        qs = (0, us.useCallback)((ss => {
          xs((ws => null !== ss ? {
            key: Zs,
            node: ss
          } : (null === ws || void 0 === ws ? void 0 : ws.key) === Zs ? null : ws))
        }), [Zs]),
        ks = null !== Zs && (null === Ps || void 0 === Ps ? void 0 : Ps.key) === Zs ? Ps.node : null;
      return (0, ys.jsxs)(rw.Provider, {
        value: {
          step: bs,
          targetRef: qs
        },
        children: [ns, null !== bs && null !== ks && (0, ys.jsx)(Ow, {
          target: ks,
          placement: gw[bs.kind],
          onDismiss: Gs,
          children: os
        }, Zs)]
      })
    }

    function Ow(ss) {
      let {
        target: ws,
        placement: Gs,
        onDismiss: ns,
        children: cs
      } = ss;
      const {
        t: Es
      } = (0, Us.B)(), Ks = (0, us.useRef)(ws);
      return Ks.current = ws, (0, Cw.m)("popup", Ks, ns), (0, ys.jsxs)(lw.e, {
        target: ws,
        placement: Gs,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, ys.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, ys.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: Mw,
            alt: "",
            draggable: !1
          }), (0, ys.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: Es(`${Fs}:operatorName`)
          }), (0, ys.jsx)(qs.n, {
            onClick: ns,
            ariaLabel: Es(`${Fs}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, ys.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: cs
        })]
      })
    }
    const Iw = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function ew(ss) {
      let {
        cost: ws,
        loadout: Gs
      } = ss;
      const {
        t: us
      } = (0, Us.B)();
      return ws.loadoutCostCoins <= 0 && 0 === ws.loadoutCostParts.length ? (0, ys.jsx)("span", {
        className: "LoadoutCost",
        children: us(`${Fs}:loadoutFree`)
      }) : (0, ys.jsxs)("span", {
        className: "LoadoutCost",
        children: [ws.loadoutCostCoins > 0 && (0, ys.jsx)(Bs, {
          itemName: zs,
          amount: ws.loadoutCostCoins,
          held: Gs.loadoutCoins
        }), ws.loadoutCostParts.map((ss => {
          const ws = Ew(Gs, ss.loadoutPartCurrency);
          return (0, ys.jsx)(Bs, {
            itemName: ws.loadoutHeldPartItem,
            amount: ss.loadoutPartAmount,
            held: ws.loadoutHeldPartAmount
          }, ss.loadoutPartCurrency)
        }))]
      })
    }
    const Bw = {
      loadoutStatFireRate: `${Fs}:loadoutUnitPerMinute`,
      loadoutStatReload: `${Fs}:loadoutUnitSeconds`,
      loadoutStatResupply: `${Fs}:loadoutUnitSeconds`
    };

    function Hw(ss) {
      return "loadoutStatPotency" === ss.loadoutStatKind ? (0, ww.S)(ss.loadoutStatValue) : String(ss.loadoutStatValue)
    }

    function Tw(ss) {
      var ws;
      let {
        option: Gs
      } = ss;
      const {
        t: us
      } = (0, Us.B)(), ns = Gs.loadoutOptionTiers, cs = null === (ws = ns[0]) || void 0 === ws ? void 0 : ws.loadoutTierStats.map((ss => ss.loadoutStatKind));
      if (!cs || 0 === cs.length) return null;
      const Es = Gs.loadoutOptionOwnedTier,
        Ks = (ss, ws) => {
          var Gs;
          return null === (Gs = ns[ss]) || void 0 === Gs ? void 0 : Gs.loadoutTierStats.find((ss => ss.loadoutStatKind === ws))
        };
      return (0, ys.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, ys.jsx)("thead", {
          children: (0, ys.jsxs)("tr", {
            children: [(0, ys.jsx)("th", {}), ns.map(((ss, ws) => (0, ys.jsx)("th", {
              className: os()({
                Current: ws + 1 === Es,
                Next: ws === Es
              }),
              children: us(`${Fs}:loadoutTier`, {
                tier: (0, ww.S)(ws + 1)
              })
            }, ws)))]
          })
        }), (0, ys.jsx)("tbody", {
          children: cs.map((ss => {
            const ws = Bw[ss];
            return (0, ys.jsxs)("tr", {
              children: [(0, ys.jsxs)("th", {
                scope: "row",
                children: [us(`${Fs}:${ss}`), ws && (0, ys.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: us(ws)
                })]
              }), ns.map(((ws, Gs) => {
                const us = Ks(Gs, ss),
                  ns = Gs > 0 ? Ks(Gs - 1, ss) : void 0,
                  cs = us && ns ? us.loadoutStatValue - ns.loadoutStatValue : 0,
                  bs = Iw.has(ss) ? cs < 0 : cs > 0,
                  Zs = Gs === Es;
                return (0, ys.jsxs)("td", {
                  className: os()({
                    Current: Gs + 1 === Es,
                    Next: Zs,
                    Gain: bs,
                    Owned: Gs < Es
                  }),
                  children: [Zs && bs && (0, ys.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: cs < 0 ? "\u25bc" : "\u25b2"
                  }), us ? Hw(us) : "-"]
                }, Gs)
              }))]
            }, ss)
          }))
        })]
      })
    }

    function hw(ss) {
      let {
        view: ws,
        controller: Gs,
        slot: us,
        option: ns
      } = ss;
      const {
        t: cs
      } = (0, Us.B)(), Es = ws.loadout, Ks = ns.loadoutOptionOwnedTier, bs = ns.loadoutOptionTiers.length, os = us.loadoutSlotEquippedId === ns.loadoutOptionId, Zs = Ks < bs ? ns.loadoutOptionTiers[Ks].loadoutTierCost : null, Ps = null !== Zs && nw(Es, Zs), xs = ns.loadoutOptionId, ks = Dw();
      return (0, ys.jsxs)(ys.Fragment, {
        children: [(0, ys.jsx)(tw, {
          icon: ns.loadoutOptionIcon,
          name: ns.loadoutOptionName,
          status: 0 === Ks ? cs(`${Fs}:loadoutLocked`) : bs > 1 ? cs(`${Fs}:loadoutTier`, {
            tier: (0, ww.S)(Ks)
          }) : null,
          locked: 0 === Ks,
          equipped: os
        }), (0, ys.jsx)("p", {
          className: "BoardDescription",
          children: ns.loadoutOptionDescription
        }), (0, ys.jsx)(Tw, {
          option: ns
        }), (0, ys.jsxs)("div", {
          ref: ks("act", xs),
          className: "BoardActions",
          children: [null !== Zs && (0, ys.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, ys.jsx)(ew, {
              cost: Zs,
              loadout: Es
            }), (0, ys.jsx)(qs.q, {
              disabled: !Ps || ws.pending,
              onClick: () => {
                Gs.act(0 === Ks ? "loadoutUnlock" : "loadoutUpgrade", xs)
              },
              children: 0 === Ks ? cs(`${Fs}:loadoutUnlock`) : cs(`${Fs}:loadoutUpgrade`, {
                tier: (0, ww.S)(Ks + 1)
              })
            })]
          }), null === Zs && bs > 1 && (0, ys.jsx)("span", {
            className: "BoardHint",
            children: cs(`${Fs}:loadoutMaxed`)
          }), Ks > 0 && !os && (0, ys.jsx)(qs.h, {
            disabled: ws.pending,
            onClick: () => {
              Gs.act("loadoutEquip", xs)
            },
            children: cs(`${Fs}:loadoutEquip`)
          })]
        })]
      })
    }

    function Sw(ss) {
      let {
        view: ws,
        controller: Gs,
        perk: us
      } = ss;
      const {
        t: ns
      } = (0, Us.B)(), cs = ws.loadout, Es = Kw(cs), Ks = us.loadoutPerkId, bs = Dw();
      return (0, ys.jsxs)(ys.Fragment, {
        children: [(0, ys.jsx)(tw, {
          icon: us.loadoutPerkIcon,
          name: us.loadoutPerkName,
          status: us.loadoutPerkOwned ? null : ns(`${Fs}:loadoutLocked`),
          locked: !us.loadoutPerkOwned,
          equipped: us.loadoutPerkEquipped
        }), (0, ys.jsx)("p", {
          className: "BoardDescription",
          children: us.loadoutPerkDescription
        }), (0, ys.jsxs)("div", {
          ref: bs("act", Ks),
          className: "BoardActions",
          children: [!us.loadoutPerkOwned && (0, ys.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, ys.jsx)(ew, {
              cost: us.loadoutPerkCost,
              loadout: cs
            }), (0, ys.jsx)(qs.q, {
              disabled: !nw(cs, us.loadoutPerkCost) || ws.pending,
              onClick: () => {
                Gs.act("loadoutUnlock", Ks)
              },
              children: ns(`${Fs}:loadoutUnlock`)
            })]
          }), us.loadoutPerkOwned && !us.loadoutPerkEquipped && (0, ys.jsx)(qs.h, {
            disabled: Es || ws.pending,
            onClick: () => {
              Gs.act("loadoutEquip", Ks)
            },
            children: ns(`${Fs}:loadoutEquip`)
          }), us.loadoutPerkOwned && !us.loadoutPerkEquipped && Es && (0, ys.jsx)("span", {
            className: "BoardHint",
            children: ns(`${Fs}:loadoutSocketsFullHint`)
          }), us.loadoutPerkEquipped && (0, ys.jsx)(qs.cb, {
            disabled: ws.pending,
            onClick: () => {
              Gs.act("loadoutUnequip", Ks)
            },
            children: ns(`${Fs}:loadoutUnequip`)
          })]
        })]
      })
    }

    function tw(ss) {
      let {
        icon: ws,
        name: Gs,
        status: us,
        locked: ns,
        equipped: cs
      } = ss;
      const {
        t: Es
      } = (0, Us.B)();
      return (0, ys.jsxs)(Ss, {
        icon: (0, ys.jsx)(Is, {
          itemName: ws
        }),
        name: Gs,
        children: [null !== us && (0, ys.jsx)("span", {
          className: os()("LoadoutStatusText", {
            Locked: ns
          }),
          children: us
        }), cs && (0, ys.jsx)("span", {
          className: "BoardBadge",
          children: Es(`${Fs}:loadoutEquippedBadge`)
        })]
      })
    }

    function Rw(ss) {
      let {
        view: ws,
        controller: Gs
      } = ss;
      const us = ws.loadout;
      if ("loadoutPerks" === ws.slot) {
        const ss = us.loadoutPerks.find((ss => ss.loadoutPerkId === ws.selectedId));
        return (0, ys.jsx)("section", {
          className: "BoardDetail",
          children: ss && (0, ys.jsx)(Sw, {
            view: ws,
            controller: Gs,
            perk: ss
          })
        })
      }
      const ns = Jw(us, ws.slot),
        cs = ns.loadoutSlotOptions.find((ss => ss.loadoutOptionId === ws.selectedId));
      return (0, ys.jsx)("section", {
        className: "BoardDetail",
        children: cs && (0, ys.jsx)(hw, {
          view: ws,
          controller: Gs,
          slot: ns,
          option: cs
        })
      })
    }

    function Ww(ss) {
      let {
        view: ws,
        controller: Gs
      } = ss;
      const {
        t: us
      } = (0, Us.B)(), ns = ws.loadout, cs = Dw();
      return (0, ys.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": us(`${Fs}:loadoutKit`),
        children: [ns.loadoutSlots.map((ss => {
          const ns = ss.loadoutSlotOptions.find((ws => ws.loadoutOptionId === ss.loadoutSlotEquippedId));
          return (0, ys.jsxs)("button", {
            ref: cs("section", ss.loadoutSlotKind),
            type: "button",
            className: os()("LoadoutKitSlot", {
              Selected: ws.slot === ss.loadoutSlotKind
            }),
            onClick: () => {
              Gs.selectSlot(ss.loadoutSlotKind)
            },
            children: [(0, ys.jsx)("span", {
              className: "LoadoutKitIcon",
              children: ns && (0, ys.jsx)(Is, {
                itemName: ns.loadoutOptionIcon
              })
            }), (0, ys.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, ys.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, ys.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: us(mw[ss.loadoutSlotKind])
                }), ns && (0, ys.jsx)(Gw.c, {
                  owned: ns.loadoutOptionOwnedTier,
                  total: ns.loadoutOptionTiers.length
                })]
              }), (0, ys.jsx)("span", {
                className: "LoadoutKitName",
                children: null === ns || void 0 === ns ? void 0 : ns.loadoutOptionName
              })]
            })]
          }, ss.loadoutSlotKind)
        })), (0, ys.jsx)(Vw, {
          view: ws,
          controller: Gs
        })]
      })
    }

    function Vw(ss) {
      let {
        view: ws,
        controller: Gs
      } = ss;
      const {
        t: us
      } = (0, Us.B)(), ns = ws.loadout, cs = ns.loadoutPerks.filter((ss => ss.loadoutPerkEquipped)), Es = Dw();
      return (0, ys.jsxs)("button", {
        ref: Es("section", "loadoutPerks"),
        type: "button",
        className: os()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === ws.slot
        }),
        onClick: () => {
          Gs.selectSlot("loadoutPerks")
        },
        children: [(0, ys.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, ys.jsx)("span", {
            className: "LoadoutKitLabel",
            children: us(mw.loadoutPerks)
          }), (0, ys.jsx)("span", {
            className: "LoadoutPerkCount",
            children: us(`${Fs}:loadoutPerkCount`, {
              equipped: String(cs.length),
              max: String(ns.loadoutMaxPerks)
            })
          })]
        }), (0, ys.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: ns.loadoutMaxPerks
          }, ((ss, ws) => {
            const Gs = cs[ws];
            return (0, ys.jsxs)("span", {
              className: os()("LoadoutSocket", {
                Filled: Gs,
                Empty: !Gs
              }),
              children: [(0, ys.jsx)("span", {
                className: "LoadoutSocketWell",
                children: Gs && (0, ys.jsx)(Is, {
                  itemName: Gs.loadoutPerkIcon
                })
              }), (0, ys.jsx)("span", {
                className: "LoadoutSocketName",
                children: Gs ? Gs.loadoutPerkName : us(`${Fs}:loadoutPerkSocketEmpty`)
              })]
            }, ws)
          }))
        })]
      })
    }

    function Lw(ss) {
      let {
        icon: ws,
        name: Gs,
        selected: us,
        equipped: ns,
        locked: cs,
        ownedTier: Es,
        tiers: Ks,
        buttonRef: bs,
        onSelect: os
      } = ss;
      const {
        t: Zs
      } = (0, Us.B)();
      return (0, ys.jsxs)(hs, {
        icon: (0, ys.jsx)(Is, {
          itemName: ws
        }),
        name: Gs,
        selected: us,
        locked: cs,
        buttonRef: bs,
        onSelect: os,
        children: [ns && (0, ys.jsx)("span", {
          className: "BoardBadge",
          children: Zs(`${Fs}:loadoutEquippedBadge`)
        }), cs && (0, ys.jsx)("span", {
          className: "BoardBadge Muted",
          children: Zs(`${Fs}:loadoutLocked`)
        }), !cs && (0, ys.jsx)(Gw.c, {
          owned: Es,
          total: Ks
        })]
      })
    }

    function pw(ss) {
      let {
        view: ws,
        controller: Gs
      } = ss;
      const us = ws.loadout,
        ns = Dw();
      if ("loadoutPerks" === ws.slot) return (0, ys.jsx)("div", {
        className: "BoardTiles",
        children: us.loadoutPerks.map((ss => (0, ys.jsx)(Lw, {
          icon: ss.loadoutPerkIcon,
          name: ss.loadoutPerkName,
          selected: ws.selectedId === ss.loadoutPerkId,
          equipped: ss.loadoutPerkEquipped,
          locked: !ss.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: ns("IU", ss.loadoutPerkId),
          onSelect: () => {
            Gs.select(ss.loadoutPerkId)
          }
        }, ss.loadoutPerkId)))
      });
      const cs = Jw(us, ws.slot);
      return (0, ys.jsx)("div", {
        className: "BoardTiles",
        children: cs.loadoutSlotOptions.map((ss => (0, ys.jsx)(Lw, {
          icon: ss.loadoutOptionIcon,
          name: ss.loadoutOptionName,
          selected: ws.selectedId === ss.loadoutOptionId,
          equipped: cs.loadoutSlotEquippedId === ss.loadoutOptionId,
          locked: 0 === ss.loadoutOptionOwnedTier,
          ownedTier: ss.loadoutOptionOwnedTier,
          tiers: ss.loadoutOptionTiers.length,
          buttonRef: ns("IU", ss.loadoutOptionId),
          onSelect: () => {
            Gs.select(ss.loadoutOptionId)
          }
        }, ss.loadoutOptionId)))
      })
    }

    function vw(ss) {
      let {
        loadout: ws
      } = ss;
      return (0, ys.jsx)(ts, {
        coins: ws.loadoutCoins,
        children: ws.loadoutHeldParts.filter((ss => ss.loadoutHeldPartAmount > 0)).map((ss => (0, ys.jsx)(Bs, {
          itemName: ss.loadoutHeldPartItem,
          amount: ss.loadoutHeldPartAmount
        }, ss.loadoutHeldPartCurrency)))
      })
    }

    function Yw(ss) {
      let {
        controller: ws
      } = ss;
      const Gs = (0, Zs.k)(qw, ws.getSnapshot()),
        {
          t: us
        } = (0, Us.B)();
      if (null === Gs.loadout) return null;
      const ns = Gs.notice;
      return (0, ys.jsx)(zw, {
        view: Gs,
        onDismiss: ws.dismiss,
        children: (0, ys.jsxs)(Os, {
          open: Gs.open,
          onDismiss: ws.dismiss,
          title: us(`${Fs}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, ys.jsx)(vw, {
            loadout: Gs.loadout
          }),
          statusRefused: null === ns || void 0 === ns ? void 0 : ns.loadoutNoticeRefused,
          status: (0, ys.jsxs)(ys.Fragment, {
            children: [(0, ys.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: us(`${Fs}:loadoutRadioBadge`)
            }), null !== ns && us(`${Fs}:${ns.loadoutNoticeKey}`, {
              name: ns.loadoutNoticeName,
              tier: (0, ww.S)(ns.loadoutNoticeTier),
              max: String(Gs.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, ys.jsx)(Ww, {
            view: Gs,
            controller: ws
          }), (0, ys.jsx)(pw, {
            view: Gs,
            controller: ws
          }), (0, ys.jsx)(Rw, {
            view: Gs,
            controller: ws
          })]
        })
      })
    }

    function aw(ss, ws, Gs) {
      const us = ss.locatorEntries.find((ss => ss.locatorEntryId === Gs));
      if (!us) return null;
      const ns = us.locatorEntryName;
      if ("locatorDisarm" === ws) return us.locatorEntryArmed ? {
        board: fw(ss, null),
        notice: Nw("locatorNoticeDisarmed", ns)
      } : null;
      if ("locatorArm" === ws) return us.locatorEntryOwned && !us.locatorEntryArmed ? {
        board: fw(ss, Gs),
        notice: Nw("locatorNoticeArmed", ns)
      } : null;
      if (us.locatorEntryOwned || ss.locatorCoins < us.locatorEntryPrice) return null;
      const cs = fw({
        ...ss,
        locatorCoins: ss.locatorCoins - us.locatorEntryPrice
      }, Gs);
      return {
        board: {
          ...cs,
          locatorEntries: cs.locatorEntries.map((ss => ss.locatorEntryId === Gs ? {
            ...ss,
            locatorEntryOwned: !0
          } : ss))
        },
        notice: Nw("locatorNoticeBought", ns)
      }
    }

    function fw(ss, ws) {
      return {
        ...ss,
        locatorEntries: ss.locatorEntries.map((ss => {
          const Gs = ss.locatorEntryId === ws;
          return ss.locatorEntryArmed === Gs ? ss : {
            ...ss,
            locatorEntryArmed: Gs
          }
        }))
      }
    }

    function Nw(ss, ws) {
      return {
        locatorNoticeKey: ss,
        locatorNoticeRefused: !1,
        locatorNoticeName: ws
      }
    }
    const Xw = "containmentLocatorView";
    class Aw extends uw {
      constructor(ss, ws, Gs, us) {
        super(ss, ws, Gs, us, ((ss, ws) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: ss,
            locatorAnomalyId: ws
          }
        })), aw), this.snapshot = this.buildSnapshot()
      }
      messageOpens(ss) {
        return ss.locatorMessageOpens
      }
      messageNotice(ss) {
        return ss.locatorNotice
      }
      openingSelection(ss) {
        var ws;
        const Gs = ss.locatorEntries;
        return (null !== (ws = Gs.find((ss => ss.locatorEntryArmed))) && void 0 !== ws ? ws : Gs[0]).locatorEntryId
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
    const dw = {
        locatorContained: `${Fs}:locatorFlavourContained`,
        locatorEncountered: `${Fs}:locatorFlavourEncountered`,
        locatorUnseen: `${Fs}:locatorFlavourUnseen`
      },
      iw = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${Fs}:locatorAttunedNormal`,
        codexHardOnly: `${Fs}:locatorAttunedHard`
      };

    function sG() {
      return (0, ys.jsx)(ys.Fragment, {
        children: Array.from({
          length: 5
        }, ((ss, ws) => (0, ys.jsx)("span", {
          className: "LocatorFly",
          children: (0, ys.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, ws)))
      })
    }

    function wG(ss) {
      let {
        entry: ws
      } = ss;
      const {
        t: Gs
      } = (0, Us.B)();
      return ws.locatorEntryArmed ? (0, ys.jsx)("span", {
        className: "BoardBadge Armed",
        children: Gs(`${Fs}:locatorArmedBadge`)
      }) : ws.locatorEntryOwned ? (0, ys.jsx)("span", {
        className: "BoardBadge",
        children: Gs(`${Fs}:locatorOwnedBadge`)
      }) : null
    }

    function GG(ss) {
      let {
        entry: ws,
        coins: Gs,
        inTile: us = !1
      } = ss;
      return (0, ys.jsx)(Bs, {
        itemName: zs,
        amount: ws.locatorEntryPrice,
        held: Gs,
        inTile: us
      })
    }

    function uG(ss) {
      let {
        view: ws,
        controller: Gs,
        entry: us
      } = ss;
      const {
        t: ns
      } = (0, Us.B)(), cs = us.locatorEntryId, Es = ws.locators.locatorEntries.find((ss => ss.locatorEntryArmed && ss !== us));
      return (0, ys.jsxs)("div", {
        className: "BoardActions",
        children: [us.locatorEntryArmed && (0, ys.jsx)(qs.cb, {
          disabled: ws.pending,
          onClick: () => {
            Gs.act("locatorDisarm", cs)
          },
          children: ns(`${Fs}:locatorDisarm`)
        }), us.locatorEntryOwned && !us.locatorEntryArmed && (0, ys.jsx)(qs.h, {
          disabled: ws.pending,
          onClick: () => {
            Gs.act("locatorArm", cs)
          },
          children: ns(`${Fs}:locatorArm`)
        }), !us.locatorEntryOwned && (0, ys.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, ys.jsx)(GG, {
            entry: us,
            coins: ws.locators.locatorCoins
          }), (0, ys.jsx)(qs.q, {
            disabled: ws.locators.locatorCoins < us.locatorEntryPrice || ws.pending,
            onClick: () => {
              Gs.act("locatorBuy", cs)
            },
            children: ns(`${Fs}:locatorBuy`)
          })]
        }), Es && !us.locatorEntryArmed && (0, ys.jsx)("span", {
          className: "BoardHint",
          children: ns(`${Fs}:locatorReplacesHint`, {
            name: Es.locatorEntryName
          })
        })]
      })
    }

    function nG(ss) {
      let {
        entry: ws
      } = ss;
      return "locatorUnseen" === ws.locatorEntryStanding ? (0, ys.jsx)(Is, {
        itemName: "Compass"
      }) : (0, ys.jsx)(es, {
        anomalyId: ws.locatorEntryId,
        caught: "locatorContained" === ws.locatorEntryStanding
      })
    }

    function cG(ss) {
      let {
        view: ws,
        controller: Gs,
        entry: us
      } = ss;
      const {
        t: ns
      } = (0, Us.B)(), cs = iw[us.locatorEntryDifficulty];
      return (0, ys.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, ys.jsxs)("div", {
          className: os()("LocatorLabel", {
            Armed: us.locatorEntryArmed
          }),
          children: [(0, ys.jsx)(Ss, {
            icon: (0, ys.jsx)(nG, {
              entry: us
            }),
            name: ns(`${Fs}:locatorName`, {
              name: us.locatorEntryName
            }),
            children: (0, ys.jsx)(wG, {
              entry: us
            })
          }), (0, ys.jsx)("p", {
            className: "BoardDescription",
            children: ns(us.locatorEntryArmed ? `${Fs}:locatorFlavourArmed` : dw[us.locatorEntryStanding])
          }), null !== cs && (0, ys.jsx)("p", {
            className: "LocatorAttuned",
            children: ns(cs)
          }), (0, ys.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: ns(`${Fs}:locatorUsage`)
          })]
        }), (0, ys.jsx)(uG, {
          view: ws,
          controller: Gs,
          entry: us
        })]
      })
    }

    function EG(ss) {
      let {
        controller: ws
      } = ss;
      const Gs = (0, Zs.k)(Xw, ws.getSnapshot()),
        {
          t: us
        } = (0, Us.B)(),
        ns = Gs.locators;
      if (null === ns) return null;
      const cs = ns.locatorEntries.find((ss => ss.locatorEntryId === Gs.selectedId)),
        Es = Gs.notice;
      return (0, ys.jsxs)(Os, {
        open: Gs.open,
        onDismiss: ws.dismiss,
        title: us(`${Fs}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, ys.jsx)(sG, {}),
        headerExtra: (0, ys.jsx)(ts, {
          coins: ns.locatorCoins
        }),
        statusRefused: null === Es || void 0 === Es ? void 0 : Es.locatorNoticeRefused,
        status: (0, ys.jsxs)(ys.Fragment, {
          children: [(0, ys.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: us(`${Fs}:locatorKeeperName`)
          }), null !== Es && us(`${Fs}:${Es.locatorNoticeKey}`, {
            name: Es.locatorNoticeName
          })]
        }),
        children: [(0, ys.jsx)("div", {
          className: "BoardTiles",
          children: ns.locatorEntries.map((ss => (0, ys.jsxs)(hs, {
            icon: (0, ys.jsx)(nG, {
              entry: ss
            }),
            name: ss.locatorEntryName,
            selected: ss === cs,
            locked: !1,
            className: os()("LocatorTag", {
              Armed: ss.locatorEntryArmed
            }),
            onSelect: () => {
              ws.select(ss.locatorEntryId)
            },
            children: [(0, ys.jsx)(wG, {
              entry: ss
            }), !ss.locatorEntryOwned && (0, ys.jsx)(GG, {
              entry: ss,
              coins: ns.locatorCoins,
              inTile: !0
            })]
          }, ss.locatorEntryId)))
        }), (0, ys.jsx)(cG, {
          view: Gs,
          controller: ws,
          entry: cs
        })]
      })
    }

    function JG(ss) {
      let {
        loadout: ws,
        codex: Gs,
        locator: us
      } = ss;
      return (0, ys.jsxs)(ys.Fragment, {
        children: [(0, ys.jsx)(Yw, {
          controller: ws
        }), (0, ys.jsx)(sw, {
          controller: Gs
        }), (0, ys.jsx)(EG, {
          controller: us
        })]
      })
    }
    var KG = Gs(42455);
    class jG {
      constructor(ss) {
        this.sendMessageToServer = ss, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(ss, ws) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, ws(), this.notify()
        }), KG.b), this.sendMessageToServer(ss), this.notify(), !0)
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
    var bG = Gs(42564);
    const oG = new Map([
      ["npc_general", Mw],
      ["npc_tentacle_guy", bG]
    ]);

    function ZG(ss) {
      const ws = oG.get(ss);
      if (void 0 === ws) return null;
      const Gs = document.createElement("img");
      return Gs.src = ws, Gs.alt = "", Gs.draggable = !1, Gs.style.imageRendering = "pixelated", Gs
    }
    const UG = function() {
      let ss, ws = !1,
        Gs = null,
        bs = null;
      const os = [],
        Zs = ss => {
          for (const ws of os) ws !== ss && ws.close();
          (0, Ks.I)()
        },
        Us = ss => {
          ss && (0, Ks.s)()
        },
        Ps = new jG((ws => {
          ss.sendMessageToServer(ws.messageType, ws.data)
        })),
        xs = new kw((ss => {
          Es.j.bo(qw, ss, !0)
        }), Zs, Us, Ps),
        qs = new Vs((ss => {
          Es.j.bo(Ws, ss, !0)
        }), Zs, Us),
        ks = new Aw((ss => {
          Es.j.bo(Xw, ss, !0)
        }), Zs, Us, Ps);
      os.push(xs, qs, ks);
      return {
        onCreate: ws => {
          ss = ws, Gs = (0, Ks.Z)(null, {
            content: (0, us.createElement)(JG, {
              loadout: xs,
              codex: qs,
              locator: ks
            }),
            onClose: () => {
              for (const ss of os) ss.close()
            }
          }), bs = (0, cs.d)(ZG)
        },
        onReceivedMessageFromServer: (ss, ws) => {
          "containmentLoadout" === ss ? xs.Wo(ws) : "containmentLoadoutClose" === ss ? xs.isOpen() && (xs.close(), (0, Ks.p)()) : "containmentCodex" === ss ? qs.Wo(ws) : "containmentLocator" === ss && ks.Wo(ws)
        },
        vo: () => {
          ws || ns.e.get("loadingOverlayVisible") || (ws = !0, ss.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var ss, ws;
          null === (ss = Gs) || void 0 === ss || ss(), Gs = null, null === (ws = bs) || void 0 === ws || ws(), bs = null;
          for (const Gs of os) Gs.dispose();
          Ps.dispose()
        }
      }
    }
  },
  43454: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  43456: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  43462: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  43470: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  43478: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  43486: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  43495: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  43498: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  43504: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  43512: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  43520: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  43528: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  43532: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  43534: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  43542: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  43549: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  43554: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  43559: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  43567: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  43569: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  43576: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  43584: (ss, ws, Gs) => {
    ss.exports = Gs.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);