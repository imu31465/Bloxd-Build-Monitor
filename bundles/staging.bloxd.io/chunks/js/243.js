export const id = 243;
export const ids = [243];
export const modules = {
  42736: (ss, ds, xs) => {
    var fs = {
      "./breach-zero-uncaught.webp": 42745,
      "./breach-zero.webp": 42747,
      "./brood-father-uncaught.webp": 42750,
      "./brood-father.webp": 42759,
      "./carousel-uncaught.webp": 42766,
      "./carousel.webp": 42768,
      "./deadlock-uncaught.webp": 42771,
      "./deadlock.webp": 42773,
      "./doom-warlord-uncaught.webp": 42776,
      "./doom-warlord.webp": 42778,
      "./frost-revenant-uncaught.webp": 42786,
      "./frost-revenant.webp": 42794,
      "./hollow-choir-uncaught.webp": 42798,
      "./hollow-choir.webp": 42803,
      "./magma-warden-uncaught.webp": 42811,
      "./magma-warden.webp": 42816,
      "./patient-zero-uncaught.webp": 42821,
      "./patient-zero.webp": 42826,
      "./siege-engine-uncaught.webp": 42829,
      "./siege-engine.webp": 42833,
      "./warp-stalker-uncaught.webp": 42838,
      "./warp-stalker.webp": 42841
    };

    function Bs(ss) {
      var ds = Gs(ss);
      return xs(ds)
    }

    function Gs(ss) {
      if (!xs.o(fs, ss)) {
        var ds = new Error("Cannot find module '" + ss + "'");
        throw ds.code = "MODULE_NOT_FOUND", ds
      }
      return fs[ss]
    }
    Bs.keys = function() {
      return Object.keys(fs)
    }, Bs.resolve = Gs, ss.exports = Bs, Bs.id = 42736
  },
  36720: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ys
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(1518);

    function Ys(ss) {
      let {
        owned: ds,
        total: xs
      } = ss;
      return xs <= 1 ? null : (0, Gs.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: xs
        }, ((ss, xs) => (0, Gs.jsx)("span", {
          className: Bs()("TierPip", {
            Filled: xs < ds
          })
        }, xs)))
      })
    }
  },
  42732: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => qd
    });
    var fs = xs(66);
    var Bs = xs(16),
      Gs = xs(2490),
      Ys = xs(19),
      Xs = xs(3872),
      rs = xs(1311),
      Es = xs.n(rs),
      qs = xs(1765),
      Ns = xs(1418),
      Ks = xs(5944),
      ws = xs(1793),
      Ls = xs(1774),
      Vs = xs(2492),
      Fs = xs(1646),
      is = xs(2307),
      Os = xs(2421),
      ps = xs(139);
    const us = xs(42736),
      gs = Object.fromEntries(us.keys().map((ss => [ss.replace(/^\.\/(.*)\.webp$/, "$1"), us(ss)]))),
      es = new Set;

    function Rs(ss, ds) {
      const xs = ds ? ss : `${ss}-uncaught`,
        fs = (0, ps.b)(gs, xs);
      return void 0 !== fs || es.has(xs) || (es.add(xs), console.warn(`Containment Breach has no mugshot ${xs}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), fs
    }
    var Ss = xs(1518);
    const bs = "containmentBreach",
      Ws = "Gold Coin";

    function cs(ss) {
      let {
        open: ds,
        onDismiss: xs,
        title: fs,
        className: Bs,
        decor: Gs,
        headerExtra: Ys,
        status: Xs,
        statusRefused: rs = !1,
        children: qs
      } = ss;
      const Ns = `${Bs}Title`;
      return (0, Ss.jsx)(Ks.e, {
        show: ds,
        close: xs,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, Ss.jsxs)("section", {
          className: Es()("ContainmentBoardPanel", Bs),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Ns,
          children: [Gs && (0, Ss.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: Gs
          }), (0, Ss.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, Ss.jsx)("h2", {
              id: Ns,
              className: "VisuallyHidden",
              children: fs
            }), Ys, (0, Ss.jsx)(Ls.i, {
              onClick: xs
            })]
          }), (0, Ss.jsx)("div", {
            className: "BoardBody",
            children: qs
          }), void 0 !== Xs && (0, Ss.jsx)("footer", {
            className: Es()("BoardStatus", {
              Refused: rs
            }),
            children: Xs
          })]
        })
      })
    }

    function Hs(ss) {
      let {
        itemName: ds
      } = ss;
      return (0, Ss.jsx)(Vs.d, {
        itemName: ds,
        amount: 0
      })
    }

    function vs(ss) {
      let {
        anomalyId: ds,
        caught: xs
      } = ss;
      const Bs = (0, fs.useRef)(null);
      return (0, ws.c)(Bs, !xs), (0, Ss.jsx)("span", {
        ref: Bs,
        className: Es()("BoardMugshot", {
          Uncaught: !xs
        }),
        children: (0, Ss.jsx)("img", {
          src: Rs(ds, xs),
          alt: "",
          draggable: !1
        })
      })
    }

    function Us(ss) {
      let {
        itemName: ds,
        amount: xs,
        er: fs,
        inTile: Bs = !1
      } = ss;
      return (0, Ss.jsx)(Fs.e, {
        delayShow: 200,
        hoverOnly: Bs,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, Ss.jsx)(ys, {
          itemName: ds,
          amount: xs,
          er: fs
        }),
        children: (0, Ss.jsxs)("span", {
          className: Es()("BoardChip", {
            Short: void 0 !== fs && fs < xs
          }),
          children: [(0, Ss.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, Ss.jsx)(Hs, {
              itemName: ds
            })
          }), xs.toLocaleString()]
        })
      })
    }
    const Ts = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function ys(ss) {
      var ds;
      let {
        itemName: xs,
        amount: fs,
        er: Bs
      } = ss;
      const {
        t: Gs
      } = (0, Ns.I)(), Ys = (0, Os.h)("itemInfo", (ss => ss[xs])), {
        lore: Xs,
        droppedBy: rs
      } = function(ss) {
        if ("string" !== typeof ss) return {
          lore: ss,
          droppedBy: null
        };
        const ds = Ts.exec(ss);
        return null === ds ? {
          lore: ss,
          droppedBy: null
        } : {
          lore: "" === ds[1] ? void 0 : ds[1],
          droppedBy: ds[2]
        }
      }(null === Ys || void 0 === Ys ? void 0 : Ys.description);
      return (0, Ss.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, Ss.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, Ss.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, Ss.jsx)(Hs, {
              itemName: xs
            })
          }), (0, Ss.jsx)(is.e, {
            text: null !== (ds = null === Ys || void 0 === Ys ? void 0 : Ys.displayName) && void 0 !== ds ? ds : xs,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== Xs || null !== rs) && (0, Ss.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== Xs && (0, Ss.jsx)(is.e, {
            text: Xs,
            className: "BoardChipTooltipDescription"
          }), null !== rs && (0, Ss.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, Ss.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: Gs(`${bs}:chipDroppedBy`)
            }), rs]
          })]
        }), void 0 !== Bs && (0, Ss.jsxs)("div", {
          className: Es()("BoardChipTooltipHeld", {
            Short: Bs < fs
          }),
          children: [(0, Ss.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: Gs(`${bs}:chipYouHave`)
          }), (0, Ss.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, Ss.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: Bs.toLocaleString()
            }), ` / ${fs.toLocaleString()}`]
          }), (0, Ss.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, Ss.jsx)("span", {
              style: {
                width: (fs > 0 ? 100 * Math.min(1, Bs / fs) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function Zs(ss) {
      let {
        icon: ds,
        name: xs,
        selected: fs,
        locked: Bs,
        className: Gs,
        buttonRef: Ys,
        onSelect: Xs,
        children: rs
      } = ss;
      return (0, Ss.jsxs)("button", {
        ref: Ys,
        type: "button",
        className: Es()("BoardTile", Gs, {
          Selected: fs,
          Locked: Bs
        }),
        onClick: Xs,
        children: [(0, Ss.jsx)("span", {
          className: "BoardTileIcon",
          children: ds
        }), (0, Ss.jsx)("span", {
          className: "BoardTileName",
          children: xs
        }), rs]
      })
    }

    function Cs(ss) {
      let {
        icon: ds,
        name: xs,
        children: fs
      } = ss;
      return (0, Ss.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, Ss.jsx)("span", {
          className: "BoardDetailIcon",
          children: ds
        }), (0, Ss.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, Ss.jsx)("h3", {
            children: xs
          }), (0, Ss.jsx)("span", {
            className: "BoardDetailStatus",
            children: fs
          })]
        })]
      })
    }

    function As(ss) {
      let {
        coins: ds,
        children: xs
      } = ss;
      return (0, Ss.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, Ss.jsx)(Us, {
          itemName: Ws,
          amount: ds
        }), xs]
      })
    }
    var zs = xs(41824);
    const as = "containmentCodexView";
    class ls extends zs.c {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = ss => {
          this.selectedId = ss, this.emit()
        }
      }
      ZE(ss) {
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
    const os = {
        codexAnyDifficulty: `${bs}:codexNeedsAny`,
        codexNormalOnly: `${bs}:codexNeedsNormal`,
        codexHardOnly: `${bs}:codexNeedsHard`
      },
      ms = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      Is = {
        codexContained: `${bs}:codexContainedBadge`,
        codexEncountered: `${bs}:codexEncounteredBadge`,
        codexUnidentified: `${bs}:codexUnidentifiedBadge`
      },
      Qs = ["94%", "81%", "88%", "46%", "72%"];

    function ks(ss) {
      let {
        entry: ds
      } = ss;
      const {
        t: xs
      } = (0, Ns.I)();
      return (0, Ss.jsx)("span", {
        className: Es()("BoardBadge", ms[ds.codexEntryState]),
        children: xs(Is[ds.codexEntryState])
      })
    }

    function Ps(ss) {
      const {
        t: ds
      } = (0, Ns.I)();
      return "codexUnidentified" === ss.codexEntryState ? ds(`${bs}:codexUnidentifiedName`) : ss.codexEntryName
    }

    function ns(ss) {
      let {
        entry: ds
      } = ss;
      return "codexUnidentified" === ds.codexEntryState ? (0, Ss.jsx)(Hs, {
        itemName: "Book"
      }) : (0, Ss.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, Ss.jsx)(vs, {
          anomalyId: ds.codexEntryId,
          caught: "codexContained" === ds.codexEntryState
        }), (0, Ss.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function Ms(ss) {
      let {
        entry: ds,
        selected: xs,
        onSelect: fs
      } = ss;
      const Bs = "codexUnidentified" === ds.codexEntryState;
      return (0, Ss.jsxs)(Zs, {
        icon: (0, Ss.jsx)(ns, {
          entry: ds
        }),
        name: Ps(ds),
        selected: xs,
        locked: Bs,
        className: Es()("CodexFolder", ms[ds.codexEntryState]),
        onSelect: () => {
          fs(ds.codexEntryId)
        },
        children: [!Bs && (0, Ss.jsx)(ks, {
          entry: ds
        }), Bs && (0, Ss.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function ts(ss) {
      let {
        count: ds
      } = ss;
      const xs = [];
      for (let fs = Math.min(ds, 25); fs > 0; fs -= 5) xs.push(Math.min(fs, 5));
      return (0, Ss.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: xs.map(((ss, ds) => (0, Ss.jsx)("span", {
          className: Es()("CodexTallyGroup", {
            Gate: 5 === ss
          }),
          children: Array.from({
            length: Math.min(ss, 4)
          }, ((ss, ds) => (0, Ss.jsx)("span", {
            className: "CodexTallyMark"
          }, ds)))
        }, ds)))
      })
    }

    function hs(ss) {
      let {
        contained: ds,
        total: xs
      } = ss;
      const {
        t: fs
      } = (0, Ns.I)();
      return (0, Ss.jsxs)("div", {
        className: "CodexProgress",
        children: [fs(`${bs}:codexProgress`, {
          contained: String(ds),
          total: String(xs)
        }), (0, Ss.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, Ss.jsx)("span", {
            style: {
              width: ds / xs * 100 + "%"
            }
          })
        })]
      })
    }

    function Ds(ss) {
      let {
        entry: ds,
        fileNumber: xs
      } = ss;
      const {
        t: fs
      } = (0, Ns.I)(), Bs = "codexContained" === ds.codexEntryState;
      return (0, Ss.jsx)("section", {
        className: "BoardDetail",
        children: (0, Ss.jsxs)("article", {
          className: Es()("CodexDossier", ms[ds.codexEntryState]),
          children: [(0, Ss.jsx)("span", {
            className: "CodexFileNumber",
            children: fs(`${bs}:codexFileNumber`, {
              number: String(xs).padStart(3, "0")
            })
          }), (0, Ss.jsx)(Cs, {
            icon: (0, Ss.jsx)(ns, {
              entry: ds
            }),
            name: Ps(ds),
            children: (0, Ss.jsx)(ks, {
              entry: ds
            })
          }), Bs && (0, Ss.jsxs)(Ss.Fragment, {
            children: [(0, Ss.jsx)("p", {
              className: "BoardDescription",
              children: ds.codexEntryLore
            }), (0, Ss.jsxs)("p", {
              className: "CodexTally",
              children: [fs(`${bs}:codexContainments`, {
                count: String(ds.codexEntryContainedCount)
              }), (0, Ss.jsx)(ts, {
                count: ds.codexEntryContainedCount
              })]
            }), (0, Ss.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: fs(`${bs}:codexContainedBadge`)
            })]
          }), !Bs && (0, Ss.jsxs)(Ss.Fragment, {
            children: [(0, Ss.jsxs)("div", {
              className: "CodexRedaction",
              children: [Qs.map((ss => (0, Ss.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: ss
                }
              }, ss))), (0, Ss.jsx)("p", {
                className: "CodexRedacted",
                children: fs(`${bs}:codexRedacted`)
              })]
            }), "" !== ds.codexEntryHint && (0, Ss.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, Ss.jsx)("h4", {
                children: fs(`${bs}:codexHintLabel`)
              }), (0, Ss.jsx)("p", {
                children: ds.codexEntryHint
              })]
            }), (0, Ss.jsx)("p", {
              className: "CodexClearance",
              children: fs(os[ds.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function sj(ss) {
      let {
        controller: ds
      } = ss;
      const xs = (0, qs.f)(as, ds.getSnapshot()),
        {
          t: fs
        } = (0, Ns.I)();
      if (0 === xs.entries.length) return null;
      const Bs = xs.entries.find((ss => ss.codexEntryId === xs.selectedId)),
        Gs = xs.entries.filter((ss => "codexContained" === ss.codexEntryState)).length,
        Ys = xs.entries.map((ss => ss.codexEntryId)).sort().indexOf(Bs.codexEntryId) + 1;
      return (0, Ss.jsxs)(cs, {
        open: xs.open,
        onDismiss: ds.dismiss,
        title: fs(`${bs}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, Ss.jsx)(hs, {
          contained: Gs,
          total: xs.entries.length
        }),
        children: [(0, Ss.jsx)("div", {
          className: "BoardTiles",
          children: xs.entries.map((ss => (0, Ss.jsx)(Ms, {
            entry: ss,
            selected: ss === Bs,
            onSelect: ds.select
          }, ss.codexEntryId)))
        }), (0, Ss.jsx)(Ds, {
          entry: Bs,
          fileNumber: Ys
        })]
      })
    }
    var jj = xs(456),
      dj = xs(36720);
    class xj extends zs.c {
      constructor(ss, ds, xs, fs, Bs, Gs) {
        super(ss, ds, xs), this.requests = fs, this.toRequest = Bs, this.predict = Gs, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = ss => {
          this.selectedId = ss, this.emit()
        }, this.act = (ss, ds) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(ss, ds), this.rollBack)) return;
          const xs = this.predict(this.board, ss, ds);
          null !== xs && (this.board = xs.board, this.notice = xs.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = fs.subscribe((() => {
          this.emit()
        }))
      }
      ZE(ss) {
        const ds = this.messageOpens(ss);
        if (ds && this.open) return this.board === this.confirmed && (this.board = ss), this.confirmed = ss, void this.emit();
        this.board = ss, this.confirmed = ss;
        const xs = this.requests.settle();
        if (ds) return this.notice = null, this.selectedId = this.openingSelection(ss), void this.show();
        const fs = this.messageNotice(ss);
        (null !== fs || xs) && (this.notice = fs), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function fj(ss, ds) {
      return ss.loadoutCoins >= ds.loadoutCostCoins && ds.loadoutCostParts.every((ds => function(ss, ds) {
        return Jj(ss, ds).loadoutHeldPartAmount
      }(ss, ds.loadoutPartCurrency) >= ds.loadoutPartAmount))
    }

    function Jj(ss, ds) {
      return ss.loadoutHeldParts.find((ss => ss.loadoutHeldPartCurrency === ds))
    }

    function Bj(ss, ds) {
      return ss.loadoutSlots.find((ss => ss.loadoutSlotKind === ds))
    }

    function Gj(ss) {
      return ss.loadoutPerks.filter((ss => ss.loadoutPerkEquipped)).length >= ss.loadoutMaxPerks
    }

    function Yj(ss, ds, xs) {
      for (const Bs of ss.loadoutSlots) {
        const fs = Bs.loadoutSlotOptions.find((ss => ss.loadoutOptionId === xs));
        if (fs) return "loadoutArmour" === Bs.loadoutSlotKind ? rj(ss, Bs, fs, ds) : Xj(ss, Bs, fs, ds)
      }
      const fs = ss.loadoutPerks.find((ss => ss.loadoutPerkId === xs));
      return fs ? function(ss, ds, xs) {
        const fs = ds.loadoutPerkOwned,
          Bs = ds.loadoutPerkEquipped,
          Gs = ds.loadoutPerkName,
          Ys = Gj(ss);
        if ("loadoutUnlock" === xs) {
          if (fs || !fj(ss, ds.loadoutPerkCost)) return null;
          const xs = {
            ...ds,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !Ys
          };
          return {
            board: qj(Nj(ss, ds.loadoutPerkCost), xs),
            notice: Kj(Ys ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", Gs)
          }
        }
        if ("loadoutUpgrade" === xs || !fs || "loadoutEquip" === xs === Bs || !Bs && Ys) return null;
        return {
          board: qj(ss, {
            ...ds,
            loadoutPerkEquipped: !Bs
          }),
          notice: Kj(Bs ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", Gs)
        }
      }(ss, fs, ds) : null
    }

    function Xj(ss, ds, xs, fs) {
      const Bs = xs.loadoutOptionOwnedTier,
        Gs = xs.loadoutOptionName;
      if ("loadoutEquip" === fs) return 0 === Bs ? null : {
        board: Ej(ss, ds, xs.loadoutOptionId, null),
        notice: Kj("loadoutNoticeEquipped", Gs)
      };
      const Ys = "loadoutUnlock" === fs;
      if (Ys && 0 !== Bs || "loadoutUpgrade" === fs && (0 === Bs || Bs >= xs.loadoutOptionTiers.length) || "loadoutUnequip" === fs) return null;
      const Xs = xs.loadoutOptionTiers[Bs].loadoutTierCost;
      if (!fj(ss, Xs)) return null;
      const rs = {
          ...xs,
          loadoutOptionOwnedTier: Bs + 1
        },
        Es = Ys ? xs.loadoutOptionId : ds.loadoutSlotEquippedId;
      return {
        board: Ej(Nj(ss, Xs), ds, Es, rs),
        notice: Ys ? Kj("loadoutNoticeUnlocked", Gs) : Kj("loadoutNoticeUpgraded", Gs, Bs + 1)
      }
    }

    function rj(ss, ds, xs, fs) {
      const Bs = xs.loadoutOptionOwnedTier > 0,
        Gs = xs.loadoutOptionName;
      if ("loadoutEquip" === fs && Bs) return {
        board: Ej(ss, ds, xs.loadoutOptionId, null),
        notice: Kj("loadoutNoticeEquipped", Gs)
      };
      const Ys = xs.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== fs || Bs || !fj(ss, Ys) ? null : {
        board: Ej(Nj(ss, Ys), ds, xs.loadoutOptionId, {
          ...xs,
          loadoutOptionOwnedTier: 1
        }),
        notice: Kj("loadoutNoticeUnlocked", Gs)
      }
    }

    function Ej(ss, ds, xs, fs) {
      const Bs = {
        ...ds,
        loadoutSlotEquippedId: xs,
        loadoutSlotOptions: ds.loadoutSlotOptions.map((ss => null !== fs && ss.loadoutOptionId === fs.loadoutOptionId ? fs : ss))
      };
      return {
        ...ss,
        loadoutSlots: ss.loadoutSlots.map((ss => ss === ds ? Bs : ss))
      }
    }

    function qj(ss, ds) {
      return {
        ...ss,
        loadoutPerks: ss.loadoutPerks.map((ss => ss.loadoutPerkId === ds.loadoutPerkId ? ds : ss))
      }
    }

    function Nj(ss, ds) {
      return {
        ...ss,
        loadoutCoins: ss.loadoutCoins - ds.loadoutCostCoins,
        loadoutHeldParts: ss.loadoutHeldParts.map((ss => {
          const xs = ds.loadoutCostParts.find((ds => ds.loadoutPartCurrency === ss.loadoutHeldPartCurrency));
          return xs ? {
            ...ss,
            loadoutHeldPartAmount: ss.loadoutHeldPartAmount - xs.loadoutPartAmount
          } : ss
        }))
      }
    }

    function Kj(ss, ds) {
      return {
        loadoutNoticeKey: ss,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: ds,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const wj = "containmentLoadoutView";
    class Lj extends xj {
      constructor(ss, ds, xs, fs) {
        super(ss, ds, xs, fs, ((ss, ds) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: ss,
            loadoutOptionId: ds
          }
        })), Yj), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = ss => {
          this.slot = ss, this.selectedId = Vj(this.board, ss), this.emit()
        }
      }
      messageOpens(ss) {
        return ss.loadoutMessageOpens
      }
      messageNotice(ss) {
        return ss.loadoutNotice
      }
      openingSelection(ss) {
        return Vj(ss, this.slot)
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

    function Vj(ss, ds) {
      if ("loadoutPerks" === ds) {
        var xs;
        const ds = ss.loadoutPerks;
        return (null !== (xs = ds.find((ss => ss.loadoutPerkEquipped))) && void 0 !== xs ? xs : ds[0]).loadoutPerkId
      }
      return Bj(ss, ds).loadoutSlotEquippedId
    }
    const Fj = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var ij = xs(40066),
      Oj = xs(1501);
    const pj = {
        loadoutPrimary: `${bs}:loadoutSlotPrimary`,
        loadoutSecondary: `${bs}:loadoutSlotSecondary`,
        loadoutOffensive: `${bs}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${bs}:loadoutSlotSelfHelp`,
        loadoutArmour: `${bs}:loadoutSlotArmour`,
        loadoutPerks: `${bs}:loadoutSlotPerks`
      },
      uj = {
        section: "right",
        RN: "bottom",
        act: "top"
      },
      gj = (0, fs.createContext)({
        step: null,
        targetRef: () => {}
      });

    function ej() {
      const {
        step: ss,
        targetRef: ds
      } = (0, fs.useContext)(gj);
      return (xs, fs) => (null === ss || void 0 === ss ? void 0 : ss.kind) === xs && ss.id === fs ? ds : void 0
    }

    function Rj(ss, ds) {
      const xs = ds.loadoutTargetId;
      if ("loadoutPerks" === ds.loadoutTargetSection) {
        const ds = ss.loadoutPerks.find((ss => ss.loadoutPerkId === xs));
        return {
          name: ds.loadoutPerkName,
          owned: ds.loadoutPerkOwned,
          equipped: ds.loadoutPerkEquipped
        }
      }
      const fs = Bj(ss, ds.loadoutTargetSection),
        Bs = fs.loadoutSlotOptions.find((ss => ss.loadoutOptionId === xs));
      return {
        name: Bs.loadoutOptionName,
        owned: Bs.loadoutOptionOwnedTier > 0,
        equipped: fs.loadoutSlotEquippedId === xs
      }
    }

    function Sj(ss, ds, xs, fs) {
      const [Bs, Gs] = ss(`${bs}:${ds}`, {
        [xs]: "\x01"
      }).split("\x01");
      return (0, Ss.jsxs)(Ss.Fragment, {
        children: [Bs, (0, Ss.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: fs
        }), Gs]
      })
    }

    function bj(ss) {
      let {
        view: ds,
        onDismiss: xs,
        children: Bs
      } = ss;
      const {
        t: Gs
      } = (0, Ns.I)(), Ys = ds.loadout, Xs = ds.open ? Ys.loadoutWalkthrough.map((ss => ({
        target: ss,
        info: Rj(Ys, ss)
      }))).find((ss => {
        let {
          info: ds
        } = ss;
        return !ds.equipped
      })) : void 0;
      let rs = null,
        Es = null;
      if (void 0 !== Xs) {
        const {
          target: ss,
          info: xs
        } = Xs;
        ds.slot !== ss.loadoutTargetSection ? (rs = {
          kind: "section",
          id: ss.loadoutTargetSection
        }, Es = Sj(Gs, "loadoutWalkthroughSection", "section", Gs(pj[ss.loadoutTargetSection]))) : ds.selectedId !== ss.loadoutTargetId ? (rs = {
          kind: "RN",
          id: ss.loadoutTargetId
        }, Es = Sj(Gs, "loadoutWalkthroughPick", "name", xs.name)) : (rs = {
          kind: "act",
          id: ss.loadoutTargetId
        }, Es = Sj(Gs, xs.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", xs.name))
      }
      const qs = null === rs ? null : function(ss) {
          return `${ss.kind}:${ss.id}`
        }(rs),
        [Ks, ws] = (0, fs.useState)(null),
        Ls = (0, fs.useCallback)((ss => {
          ws((ds => null !== ss ? {
            key: qs,
            node: ss
          } : (null === ds || void 0 === ds ? void 0 : ds.key) === qs ? null : ds))
        }), [qs]),
        Vs = null !== qs && (null === Ks || void 0 === Ks ? void 0 : Ks.key) === qs ? Ks.node : null;
      return (0, Ss.jsxs)(gj.Provider, {
        value: {
          step: rs,
          targetRef: Ls
        },
        children: [Bs, null !== rs && null !== Vs && (0, Ss.jsx)(Wj, {
          target: Vs,
          placement: uj[rs.kind],
          onDismiss: xs,
          children: Es
        }, qs)]
      })
    }

    function Wj(ss) {
      let {
        target: ds,
        placement: xs,
        onDismiss: Bs,
        children: Gs
      } = ss;
      const {
        t: Ys
      } = (0, Ns.I)(), Xs = (0, fs.useRef)(ds);
      return Xs.current = ds, (0, Oj.s)("popup", Xs, Bs), (0, Ss.jsxs)(ij.d, {
        target: ds,
        placement: xs,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, Ss.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, Ss.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: Fj,
            alt: "",
            draggable: !1
          }), (0, Ss.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: Ys(`${bs}:operatorName`)
          }), (0, Ss.jsx)(Ls.i, {
            onClick: Bs,
            ariaLabel: Ys(`${bs}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, Ss.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: Gs
        })]
      })
    }
    const cj = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function Hj(ss) {
      let {
        cost: ds,
        loadout: xs
      } = ss;
      const {
        t: fs
      } = (0, Ns.I)();
      return ds.loadoutCostCoins <= 0 && 0 === ds.loadoutCostParts.length ? (0, Ss.jsx)("span", {
        className: "LoadoutCost",
        children: fs(`${bs}:loadoutFree`)
      }) : (0, Ss.jsxs)("span", {
        className: "LoadoutCost",
        children: [ds.loadoutCostCoins > 0 && (0, Ss.jsx)(Us, {
          itemName: Ws,
          amount: ds.loadoutCostCoins,
          er: xs.loadoutCoins
        }), ds.loadoutCostParts.map((ss => {
          const ds = Jj(xs, ss.loadoutPartCurrency);
          return (0, Ss.jsx)(Us, {
            itemName: ds.loadoutHeldPartItem,
            amount: ss.loadoutPartAmount,
            er: ds.loadoutHeldPartAmount
          }, ss.loadoutPartCurrency)
        }))]
      })
    }
    const vj = {
      loadoutStatFireRate: `${bs}:loadoutUnitPerMinute`,
      loadoutStatReload: `${bs}:loadoutUnitSeconds`,
      loadoutStatResupply: `${bs}:loadoutUnitSeconds`
    };

    function Uj(ss) {
      return "loadoutStatPotency" === ss.loadoutStatKind ? (0, jj.X)(ss.loadoutStatValue) : String(ss.loadoutStatValue)
    }

    function Tj(ss) {
      var ds;
      let {
        option: xs
      } = ss;
      const {
        t: fs
      } = (0, Ns.I)(), Bs = xs.loadoutOptionTiers, Gs = null === (ds = Bs[0]) || void 0 === ds ? void 0 : ds.loadoutTierStats.map((ss => ss.loadoutStatKind));
      if (!Gs || 0 === Gs.length) return null;
      const Ys = xs.loadoutOptionOwnedTier,
        Xs = (ss, ds) => {
          var xs;
          return null === (xs = Bs[ss]) || void 0 === xs ? void 0 : xs.loadoutTierStats.find((ss => ss.loadoutStatKind === ds))
        };
      return (0, Ss.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, Ss.jsx)("thead", {
          children: (0, Ss.jsxs)("tr", {
            children: [(0, Ss.jsx)("th", {}), Bs.map(((ss, ds) => (0, Ss.jsx)("th", {
              className: Es()({
                Current: ds + 1 === Ys,
                Next: ds === Ys
              }),
              children: fs(`${bs}:loadoutTier`, {
                tier: (0, jj.X)(ds + 1)
              })
            }, ds)))]
          })
        }), (0, Ss.jsx)("tbody", {
          children: Gs.map((ss => {
            const ds = vj[ss];
            return (0, Ss.jsxs)("tr", {
              children: [(0, Ss.jsxs)("th", {
                scope: "row",
                children: [fs(`${bs}:${ss}`), ds && (0, Ss.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: fs(ds)
                })]
              }), Bs.map(((ds, xs) => {
                const fs = Xs(xs, ss),
                  Bs = xs > 0 ? Xs(xs - 1, ss) : void 0,
                  Gs = fs && Bs ? fs.loadoutStatValue - Bs.loadoutStatValue : 0,
                  rs = cj.has(ss) ? Gs < 0 : Gs > 0,
                  qs = xs === Ys;
                return (0, Ss.jsxs)("td", {
                  className: Es()({
                    Current: xs + 1 === Ys,
                    Next: qs,
                    Gain: rs,
                    Owned: xs < Ys
                  }),
                  children: [qs && rs && (0, Ss.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: Gs < 0 ? "\u25bc" : "\u25b2"
                  }), fs ? Uj(fs) : "-"]
                }, xs)
              }))]
            }, ss)
          }))
        })]
      })
    }

    function yj(ss) {
      let {
        view: ds,
        controller: xs,
        slot: fs,
        option: Bs
      } = ss;
      const {
        t: Gs
      } = (0, Ns.I)(), Ys = ds.loadout, Xs = Bs.loadoutOptionOwnedTier, rs = Bs.loadoutOptionTiers.length, Es = fs.loadoutSlotEquippedId === Bs.loadoutOptionId, qs = Xs < rs ? Bs.loadoutOptionTiers[Xs].loadoutTierCost : null, Ks = null !== qs && fj(Ys, qs), ws = Bs.loadoutOptionId, Vs = ej();
      return (0, Ss.jsxs)(Ss.Fragment, {
        children: [(0, Ss.jsx)(Cj, {
          icon: Bs.loadoutOptionIcon,
          name: Bs.loadoutOptionName,
          status: 0 === Xs ? Gs(`${bs}:loadoutLocked`) : rs > 1 ? Gs(`${bs}:loadoutTier`, {
            tier: (0, jj.X)(Xs)
          }) : null,
          locked: 0 === Xs,
          equipped: Es
        }), (0, Ss.jsx)("p", {
          className: "BoardDescription",
          children: Bs.loadoutOptionDescription
        }), (0, Ss.jsx)(Tj, {
          option: Bs
        }), (0, Ss.jsxs)("div", {
          ref: Vs("act", ws),
          className: "BoardActions",
          children: [null !== qs && (0, Ss.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, Ss.jsx)(Hj, {
              cost: qs,
              loadout: Ys
            }), (0, Ss.jsx)(Ls.l, {
              disabled: !Ks || ds.pending,
              onClick: () => {
                xs.act(0 === Xs ? "loadoutUnlock" : "loadoutUpgrade", ws)
              },
              children: 0 === Xs ? Gs(`${bs}:loadoutUnlock`) : Gs(`${bs}:loadoutUpgrade`, {
                tier: (0, jj.X)(Xs + 1)
              })
            })]
          }), null === qs && rs > 1 && (0, Ss.jsx)("span", {
            className: "BoardHint",
            children: Gs(`${bs}:loadoutMaxed`)
          }), Xs > 0 && !Es && (0, Ss.jsx)(Ls.e, {
            disabled: ds.pending,
            onClick: () => {
              xs.act("loadoutEquip", ws)
            },
            children: Gs(`${bs}:loadoutEquip`)
          })]
        })]
      })
    }

    function Zj(ss) {
      let {
        view: ds,
        controller: xs,
        perk: fs
      } = ss;
      const {
        t: Bs
      } = (0, Ns.I)(), Gs = ds.loadout, Ys = Gj(Gs), Xs = fs.loadoutPerkId, rs = ej();
      return (0, Ss.jsxs)(Ss.Fragment, {
        children: [(0, Ss.jsx)(Cj, {
          icon: fs.loadoutPerkIcon,
          name: fs.loadoutPerkName,
          status: fs.loadoutPerkOwned ? null : Bs(`${bs}:loadoutLocked`),
          locked: !fs.loadoutPerkOwned,
          equipped: fs.loadoutPerkEquipped
        }), (0, Ss.jsx)("p", {
          className: "BoardDescription",
          children: fs.loadoutPerkDescription
        }), (0, Ss.jsxs)("div", {
          ref: rs("act", Xs),
          className: "BoardActions",
          children: [!fs.loadoutPerkOwned && (0, Ss.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, Ss.jsx)(Hj, {
              cost: fs.loadoutPerkCost,
              loadout: Gs
            }), (0, Ss.jsx)(Ls.l, {
              disabled: !fj(Gs, fs.loadoutPerkCost) || ds.pending,
              onClick: () => {
                xs.act("loadoutUnlock", Xs)
              },
              children: Bs(`${bs}:loadoutUnlock`)
            })]
          }), fs.loadoutPerkOwned && !fs.loadoutPerkEquipped && (0, Ss.jsx)(Ls.e, {
            disabled: Ys || ds.pending,
            onClick: () => {
              xs.act("loadoutEquip", Xs)
            },
            children: Bs(`${bs}:loadoutEquip`)
          }), fs.loadoutPerkOwned && !fs.loadoutPerkEquipped && Ys && (0, Ss.jsx)("span", {
            className: "BoardHint",
            children: Bs(`${bs}:loadoutSocketsFullHint`)
          }), fs.loadoutPerkEquipped && (0, Ss.jsx)(Ls.Z, {
            disabled: ds.pending,
            onClick: () => {
              xs.act("loadoutUnequip", Xs)
            },
            children: Bs(`${bs}:loadoutUnequip`)
          })]
        })]
      })
    }

    function Cj(ss) {
      let {
        icon: ds,
        name: xs,
        status: fs,
        locked: Bs,
        equipped: Gs
      } = ss;
      const {
        t: Ys
      } = (0, Ns.I)();
      return (0, Ss.jsxs)(Cs, {
        icon: (0, Ss.jsx)(Hs, {
          itemName: ds
        }),
        name: xs,
        children: [null !== fs && (0, Ss.jsx)("span", {
          className: Es()("LoadoutStatusText", {
            Locked: Bs
          }),
          children: fs
        }), Gs && (0, Ss.jsx)("span", {
          className: "BoardBadge",
          children: Ys(`${bs}:loadoutEquippedBadge`)
        })]
      })
    }

    function Aj(ss) {
      let {
        view: ds,
        controller: xs
      } = ss;
      const fs = ds.loadout;
      if ("loadoutPerks" === ds.slot) {
        const ss = fs.loadoutPerks.find((ss => ss.loadoutPerkId === ds.selectedId));
        return (0, Ss.jsx)("section", {
          className: "BoardDetail",
          children: ss && (0, Ss.jsx)(Zj, {
            view: ds,
            controller: xs,
            perk: ss
          })
        })
      }
      const Bs = Bj(fs, ds.slot),
        Gs = Bs.loadoutSlotOptions.find((ss => ss.loadoutOptionId === ds.selectedId));
      return (0, Ss.jsx)("section", {
        className: "BoardDetail",
        children: Gs && (0, Ss.jsx)(yj, {
          view: ds,
          controller: xs,
          slot: Bs,
          option: Gs
        })
      })
    }

    function zj(ss) {
      let {
        view: ds,
        controller: xs
      } = ss;
      const {
        t: fs
      } = (0, Ns.I)(), Bs = ds.loadout, Gs = ej();
      return (0, Ss.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": fs(`${bs}:loadoutKit`),
        children: [Bs.loadoutSlots.map((ss => {
          const Bs = ss.loadoutSlotOptions.find((ds => ds.loadoutOptionId === ss.loadoutSlotEquippedId));
          return (0, Ss.jsxs)("button", {
            ref: Gs("section", ss.loadoutSlotKind),
            type: "button",
            className: Es()("LoadoutKitSlot", {
              Selected: ds.slot === ss.loadoutSlotKind
            }),
            onClick: () => {
              xs.selectSlot(ss.loadoutSlotKind)
            },
            children: [(0, Ss.jsx)("span", {
              className: "LoadoutKitIcon",
              children: Bs && (0, Ss.jsx)(Hs, {
                itemName: Bs.loadoutOptionIcon
              })
            }), (0, Ss.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, Ss.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, Ss.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: fs(pj[ss.loadoutSlotKind])
                }), Bs && (0, Ss.jsx)(dj.d, {
                  owned: Bs.loadoutOptionOwnedTier,
                  total: Bs.loadoutOptionTiers.length
                })]
              }), (0, Ss.jsx)("span", {
                className: "LoadoutKitName",
                children: null === Bs || void 0 === Bs ? void 0 : Bs.loadoutOptionName
              })]
            })]
          }, ss.loadoutSlotKind)
        })), (0, Ss.jsx)(aj, {
          view: ds,
          controller: xs
        })]
      })
    }

    function aj(ss) {
      let {
        view: ds,
        controller: xs
      } = ss;
      const {
        t: fs
      } = (0, Ns.I)(), Bs = ds.loadout, Gs = Bs.loadoutPerks.filter((ss => ss.loadoutPerkEquipped)), Ys = ej();
      return (0, Ss.jsxs)("button", {
        ref: Ys("section", "loadoutPerks"),
        type: "button",
        className: Es()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === ds.slot
        }),
        onClick: () => {
          xs.selectSlot("loadoutPerks")
        },
        children: [(0, Ss.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, Ss.jsx)("span", {
            className: "LoadoutKitLabel",
            children: fs(pj.loadoutPerks)
          }), (0, Ss.jsx)("span", {
            className: "LoadoutPerkCount",
            children: fs(`${bs}:loadoutPerkCount`, {
              equipped: String(Gs.length),
              max: String(Bs.loadoutMaxPerks)
            })
          })]
        }), (0, Ss.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: Bs.loadoutMaxPerks
          }, ((ss, ds) => {
            const xs = Gs[ds];
            return (0, Ss.jsxs)("span", {
              className: Es()("LoadoutSocket", {
                Filled: xs,
                Empty: !xs
              }),
              children: [(0, Ss.jsx)("span", {
                className: "LoadoutSocketWell",
                children: xs && (0, Ss.jsx)(Hs, {
                  itemName: xs.loadoutPerkIcon
                })
              }), (0, Ss.jsx)("span", {
                className: "LoadoutSocketName",
                children: xs ? xs.loadoutPerkName : fs(`${bs}:loadoutPerkSocketEmpty`)
              })]
            }, ds)
          }))
        })]
      })
    }

    function lj(ss) {
      let {
        icon: ds,
        name: xs,
        selected: fs,
        equipped: Bs,
        locked: Gs,
        ownedTier: Ys,
        tiers: Xs,
        buttonRef: rs,
        onSelect: Es
      } = ss;
      const {
        t: qs
      } = (0, Ns.I)();
      return (0, Ss.jsxs)(Zs, {
        icon: (0, Ss.jsx)(Hs, {
          itemName: ds
        }),
        name: xs,
        selected: fs,
        locked: Gs,
        buttonRef: rs,
        onSelect: Es,
        children: [Bs && (0, Ss.jsx)("span", {
          className: "BoardBadge",
          children: qs(`${bs}:loadoutEquippedBadge`)
        }), Gs && (0, Ss.jsx)("span", {
          className: "BoardBadge Muted",
          children: qs(`${bs}:loadoutLocked`)
        }), !Gs && (0, Ss.jsx)(dj.d, {
          owned: Ys,
          total: Xs
        })]
      })
    }

    function oj(ss) {
      let {
        view: ds,
        controller: xs
      } = ss;
      const fs = ds.loadout,
        Bs = ej();
      if ("loadoutPerks" === ds.slot) return (0, Ss.jsx)("div", {
        className: "BoardTiles",
        children: fs.loadoutPerks.map((ss => (0, Ss.jsx)(lj, {
          icon: ss.loadoutPerkIcon,
          name: ss.loadoutPerkName,
          selected: ds.selectedId === ss.loadoutPerkId,
          equipped: ss.loadoutPerkEquipped,
          locked: !ss.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: Bs("RN", ss.loadoutPerkId),
          onSelect: () => {
            xs.select(ss.loadoutPerkId)
          }
        }, ss.loadoutPerkId)))
      });
      const Gs = Bj(fs, ds.slot);
      return (0, Ss.jsx)("div", {
        className: "BoardTiles",
        children: Gs.loadoutSlotOptions.map((ss => (0, Ss.jsx)(lj, {
          icon: ss.loadoutOptionIcon,
          name: ss.loadoutOptionName,
          selected: ds.selectedId === ss.loadoutOptionId,
          equipped: Gs.loadoutSlotEquippedId === ss.loadoutOptionId,
          locked: 0 === ss.loadoutOptionOwnedTier,
          ownedTier: ss.loadoutOptionOwnedTier,
          tiers: ss.loadoutOptionTiers.length,
          buttonRef: Bs("RN", ss.loadoutOptionId),
          onSelect: () => {
            xs.select(ss.loadoutOptionId)
          }
        }, ss.loadoutOptionId)))
      })
    }

    function mj(ss) {
      let {
        loadout: ds
      } = ss;
      return (0, Ss.jsx)(As, {
        coins: ds.loadoutCoins,
        children: ds.loadoutHeldParts.filter((ss => ss.loadoutHeldPartAmount > 0)).map((ss => (0, Ss.jsx)(Us, {
          itemName: ss.loadoutHeldPartItem,
          amount: ss.loadoutHeldPartAmount
        }, ss.loadoutHeldPartCurrency)))
      })
    }

    function Ij(ss) {
      let {
        controller: ds
      } = ss;
      const xs = (0, qs.f)(wj, ds.getSnapshot()),
        {
          t: fs
        } = (0, Ns.I)();
      if (null === xs.loadout) return null;
      const Bs = xs.notice;
      return (0, Ss.jsx)(bj, {
        view: xs,
        onDismiss: ds.dismiss,
        children: (0, Ss.jsxs)(cs, {
          open: xs.open,
          onDismiss: ds.dismiss,
          title: fs(`${bs}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, Ss.jsx)(mj, {
            loadout: xs.loadout
          }),
          statusRefused: null === Bs || void 0 === Bs ? void 0 : Bs.loadoutNoticeRefused,
          status: (0, Ss.jsxs)(Ss.Fragment, {
            children: [(0, Ss.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: fs(`${bs}:loadoutRadioBadge`)
            }), null !== Bs && fs(`${bs}:${Bs.loadoutNoticeKey}`, {
              name: Bs.loadoutNoticeName,
              tier: (0, jj.X)(Bs.loadoutNoticeTier),
              max: String(xs.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, Ss.jsx)(zj, {
            view: xs,
            controller: ds
          }), (0, Ss.jsx)(oj, {
            view: xs,
            controller: ds
          }), (0, Ss.jsx)(Aj, {
            view: xs,
            controller: ds
          })]
        })
      })
    }

    function Qj(ss, ds, xs) {
      const fs = ss.locatorEntries.find((ss => ss.locatorEntryId === xs));
      if (!fs) return null;
      const Bs = fs.locatorEntryName;
      if ("locatorDisarm" === ds) return fs.locatorEntryArmed ? {
        board: kj(ss, null),
        notice: Pj("locatorNoticeDisarmed", Bs)
      } : null;
      if ("locatorArm" === ds) return fs.locatorEntryOwned && !fs.locatorEntryArmed ? {
        board: kj(ss, xs),
        notice: Pj("locatorNoticeArmed", Bs)
      } : null;
      if (fs.locatorEntryOwned || ss.locatorCoins < fs.locatorEntryPrice) return null;
      const Gs = kj({
        ...ss,
        locatorCoins: ss.locatorCoins - fs.locatorEntryPrice
      }, xs);
      return {
        board: {
          ...Gs,
          locatorEntries: Gs.locatorEntries.map((ss => ss.locatorEntryId === xs ? {
            ...ss,
            locatorEntryOwned: !0
          } : ss))
        },
        notice: Pj("locatorNoticeBought", Bs)
      }
    }

    function kj(ss, ds) {
      return {
        ...ss,
        locatorEntries: ss.locatorEntries.map((ss => {
          const xs = ss.locatorEntryId === ds;
          return ss.locatorEntryArmed === xs ? ss : {
            ...ss,
            locatorEntryArmed: xs
          }
        }))
      }
    }

    function Pj(ss, ds) {
      return {
        locatorNoticeKey: ss,
        locatorNoticeRefused: !1,
        locatorNoticeName: ds
      }
    }
    const nj = "containmentLocatorView";
    class Mj extends xj {
      constructor(ss, ds, xs, fs) {
        super(ss, ds, xs, fs, ((ss, ds) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: ss,
            locatorAnomalyId: ds
          }
        })), Qj), this.snapshot = this.buildSnapshot()
      }
      messageOpens(ss) {
        return ss.locatorMessageOpens
      }
      messageNotice(ss) {
        return ss.locatorNotice
      }
      openingSelection(ss) {
        var ds;
        const xs = ss.locatorEntries;
        return (null !== (ds = xs.find((ss => ss.locatorEntryArmed))) && void 0 !== ds ? ds : xs[0]).locatorEntryId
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
    const tj = {
        locatorContained: `${bs}:locatorFlavourContained`,
        locatorEncountered: `${bs}:locatorFlavourEncountered`,
        locatorUnseen: `${bs}:locatorFlavourUnseen`
      },
      hj = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${bs}:locatorAttunedNormal`,
        codexHardOnly: `${bs}:locatorAttunedHard`
      };

    function Dj() {
      return (0, Ss.jsx)(Ss.Fragment, {
        children: Array.from({
          length: 5
        }, ((ss, ds) => (0, Ss.jsx)("span", {
          className: "LocatorFly",
          children: (0, Ss.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, ds)))
      })
    }

    function sd(ss) {
      let {
        entry: ds
      } = ss;
      const {
        t: xs
      } = (0, Ns.I)();
      return ds.locatorEntryArmed ? (0, Ss.jsx)("span", {
        className: "BoardBadge Armed",
        children: xs(`${bs}:locatorArmedBadge`)
      }) : ds.locatorEntryOwned ? (0, Ss.jsx)("span", {
        className: "BoardBadge",
        children: xs(`${bs}:locatorOwnedBadge`)
      }) : null
    }

    function jd(ss) {
      let {
        entry: ds,
        coins: xs,
        inTile: fs = !1
      } = ss;
      return (0, Ss.jsx)(Us, {
        itemName: Ws,
        amount: ds.locatorEntryPrice,
        er: xs,
        inTile: fs
      })
    }

    function dd(ss) {
      let {
        view: ds,
        controller: xs,
        entry: fs
      } = ss;
      const {
        t: Bs
      } = (0, Ns.I)(), Gs = fs.locatorEntryId, Ys = ds.locators.locatorEntries.find((ss => ss.locatorEntryArmed && ss !== fs));
      return (0, Ss.jsxs)("div", {
        className: "BoardActions",
        children: [fs.locatorEntryArmed && (0, Ss.jsx)(Ls.Z, {
          disabled: ds.pending,
          onClick: () => {
            xs.act("locatorDisarm", Gs)
          },
          children: Bs(`${bs}:locatorDisarm`)
        }), fs.locatorEntryOwned && !fs.locatorEntryArmed && (0, Ss.jsx)(Ls.e, {
          disabled: ds.pending,
          onClick: () => {
            xs.act("locatorArm", Gs)
          },
          children: Bs(`${bs}:locatorArm`)
        }), !fs.locatorEntryOwned && (0, Ss.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, Ss.jsx)(jd, {
            entry: fs,
            coins: ds.locators.locatorCoins
          }), (0, Ss.jsx)(Ls.l, {
            disabled: ds.locators.locatorCoins < fs.locatorEntryPrice || ds.pending,
            onClick: () => {
              xs.act("locatorBuy", Gs)
            },
            children: Bs(`${bs}:locatorBuy`)
          })]
        }), Ys && !fs.locatorEntryArmed && (0, Ss.jsx)("span", {
          className: "BoardHint",
          children: Bs(`${bs}:locatorReplacesHint`, {
            name: Ys.locatorEntryName
          })
        })]
      })
    }

    function xd(ss) {
      let {
        entry: ds
      } = ss;
      return "locatorUnseen" === ds.locatorEntryStanding ? (0, Ss.jsx)(Hs, {
        itemName: "Compass"
      }) : (0, Ss.jsx)(vs, {
        anomalyId: ds.locatorEntryId,
        caught: "locatorContained" === ds.locatorEntryStanding
      })
    }

    function fd(ss) {
      let {
        view: ds,
        controller: xs,
        entry: fs
      } = ss;
      const {
        t: Bs
      } = (0, Ns.I)(), Gs = hj[fs.locatorEntryDifficulty];
      return (0, Ss.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, Ss.jsxs)("div", {
          className: Es()("LocatorLabel", {
            Armed: fs.locatorEntryArmed
          }),
          children: [(0, Ss.jsx)(Cs, {
            icon: (0, Ss.jsx)(xd, {
              entry: fs
            }),
            name: Bs(`${bs}:locatorName`, {
              name: fs.locatorEntryName
            }),
            children: (0, Ss.jsx)(sd, {
              entry: fs
            })
          }), (0, Ss.jsx)("p", {
            className: "BoardDescription",
            children: Bs(fs.locatorEntryArmed ? `${bs}:locatorFlavourArmed` : tj[fs.locatorEntryStanding])
          }), null !== Gs && (0, Ss.jsx)("p", {
            className: "LocatorAttuned",
            children: Bs(Gs)
          }), (0, Ss.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: Bs(`${bs}:locatorUsage`)
          })]
        }), (0, Ss.jsx)(dd, {
          view: ds,
          controller: xs,
          entry: fs
        })]
      })
    }

    function Jd(ss) {
      let {
        controller: ds
      } = ss;
      const xs = (0, qs.f)(nj, ds.getSnapshot()),
        {
          t: fs
        } = (0, Ns.I)(),
        Bs = xs.locators;
      if (null === Bs) return null;
      const Gs = Bs.locatorEntries.find((ss => ss.locatorEntryId === xs.selectedId)),
        Ys = xs.notice;
      return (0, Ss.jsxs)(cs, {
        open: xs.open,
        onDismiss: ds.dismiss,
        title: fs(`${bs}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, Ss.jsx)(Dj, {}),
        headerExtra: (0, Ss.jsx)(As, {
          coins: Bs.locatorCoins
        }),
        statusRefused: null === Ys || void 0 === Ys ? void 0 : Ys.locatorNoticeRefused,
        status: (0, Ss.jsxs)(Ss.Fragment, {
          children: [(0, Ss.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: fs(`${bs}:locatorKeeperName`)
          }), null !== Ys && fs(`${bs}:${Ys.locatorNoticeKey}`, {
            name: Ys.locatorNoticeName
          })]
        }),
        children: [(0, Ss.jsx)("div", {
          className: "BoardTiles",
          children: Bs.locatorEntries.map((ss => (0, Ss.jsxs)(Zs, {
            icon: (0, Ss.jsx)(xd, {
              entry: ss
            }),
            name: ss.locatorEntryName,
            selected: ss === Gs,
            locked: !1,
            className: Es()("LocatorTag", {
              Armed: ss.locatorEntryArmed
            }),
            onSelect: () => {
              ds.select(ss.locatorEntryId)
            },
            children: [(0, Ss.jsx)(sd, {
              entry: ss
            }), !ss.locatorEntryOwned && (0, Ss.jsx)(jd, {
              entry: ss,
              coins: Bs.locatorCoins,
              inTile: !0
            })]
          }, ss.locatorEntryId)))
        }), (0, Ss.jsx)(fd, {
          view: xs,
          controller: ds,
          entry: Gs
        })]
      })
    }

    function Bd(ss) {
      let {
        loadout: ds,
        codex: xs,
        locator: fs
      } = ss;
      return (0, Ss.jsxs)(Ss.Fragment, {
        children: [(0, Ss.jsx)(Ij, {
          controller: ds
        }), (0, Ss.jsx)(sj, {
          controller: xs
        }), (0, Ss.jsx)(Jd, {
          controller: fs
        })]
      })
    }
    var Gd = xs(41751);
    class Yd {
      constructor(ss) {
        this.sendMessageToServer = ss, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(ss, ds) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, ds(), this.notify()
        }), Gd.b), this.sendMessageToServer(ss), this.notify(), !0)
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
    var Xd = xs(41854);
    const rd = new Map([
      ["npc_general", Fj],
      ["npc_tentacle_guy", Xd]
    ]);

    function Ed(ss) {
      const ds = rd.get(ss);
      if (void 0 === ds) return null;
      const xs = document.createElement("img");
      return xs.src = ds, xs.alt = "", xs.draggable = !1, xs.style.imageRendering = "pixelated", xs
    }
    const qd = function() {
      let ss, ds = !1,
        xs = null,
        rs = null;
      const Es = [],
        qs = ss => {
          for (const ds of Es) ds !== ss && ds.close();
          (0, Xs.D)()
        },
        Ns = ss => {
          ss && (0, Xs.q)()
        },
        Ks = new Yd((ds => {
          ss.sendMessageToServer(ds.messageType, ds.data)
        })),
        ws = new Lj((ss => {
          Ys.k.EE(wj, ss, !0)
        }), qs, Ns, Ks),
        Ls = new ls((ss => {
          Ys.k.EE(as, ss, !0)
        }), qs, Ns),
        Vs = new Mj((ss => {
          Ys.k.EE(nj, ss, !0)
        }), qs, Ns, Ks);
      Es.push(ws, Ls, Vs);
      return {
        onCreate: ds => {
          ss = ds, xs = (0, Xs.P)(null, {
            content: (0, fs.createElement)(Bd, {
              loadout: ws,
              codex: Ls,
              locator: Vs
            }),
            onClose: () => {
              for (const ss of Es) ss.close()
            }
          }), rs = (0, Gs.e)(Ed)
        },
        onReceivedMessageFromServer: (ss, ds) => {
          "containmentLoadout" === ss ? ws.ZE(ds) : "containmentLoadoutClose" === ss ? ws.isOpen() && (ws.close(), (0, Xs.p)()) : "containmentCodex" === ss ? Ls.ZE(ds) : "containmentLocator" === ss && Vs.ZE(ds)
        },
        zE: () => {
          ds || Bs.c.get("loadingOverlayVisible") || (ds = !0, ss.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var ss, ds;
          null === (ss = xs) || void 0 === ss || ss(), xs = null, null === (ds = rs) || void 0 === ds || ds(), rs = null;
          for (const xs of Es) xs.dispose();
          Ks.dispose()
        }
      }
    }
  },
  42745: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  42747: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  42750: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  42759: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  42766: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  42768: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  42771: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  42773: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  42776: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  42778: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  42786: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  42794: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  42798: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  42803: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  42811: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  42816: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  42821: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  42826: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  42829: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  42833: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  42838: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  42841: (ss, ds, xs) => {
    ss.exports = xs.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);