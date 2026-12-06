export const id = 243;
export const ids = [243];
export const modules = {
  36572: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(1516);

    function Ps(ss) {
      let {
        owned: Cs,
        total: ts
      } = ss;
      return ts <= 1 ? null : (0, Es.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: ts
        }, ((ss, ts) => (0, Es.jsx)("span", {
          className: os()("TierPip", {
            Filled: ts < Cs
          })
        }, ts)))
      })
    }
  },
  42580: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => Dt
    });
    var ks = ts(49);
    var os = ts(12),
      Es = ts(2472),
      Ps = ts(14),
      Os = ts(3865),
      zs = ts(1325),
      hs = ts.n(zs),
      ps = ts(1762),
      xs = ts(1428),
      Ds = ts(5972),
      qs = ts(1786),
      fs = ts(1766),
      Hs = ts(2477),
      Ts = ts(1649),
      Ms = ts(2295),
      ws = ts(2418),
      Xs = ts(110);
    const As = ts(42588),
      Ss = Object.fromEntries(As.keys().map((ss => [ss.replace(/^\.\/(.*)\.webp$/, "$1"), As(ss)]))),
      us = new Set;

    function ns(ss, Cs) {
      const ts = Cs ? ss : `${ss}-uncaught`,
        ks = (0, Xs.b)(Ss, ts);
      return void 0 !== ks || us.has(ts) || (us.add(ts), console.warn(`Containment Breach has no mugshot ${ts}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), ks
    }
    var vs = ts(1516);
    const ls = "containmentBreach",
      Vs = "Gold Coin";

    function Gs(ss) {
      let {
        open: Cs,
        onDismiss: ts,
        title: ks,
        className: os,
        decor: Es,
        headerExtra: Ps,
        status: Os,
        statusRefused: zs = !1,
        children: ps
      } = ss;
      const xs = `${os}Title`;
      return (0, vs.jsx)(Ds.c, {
        show: Cs,
        close: ts,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, vs.jsxs)("section", {
          className: hs()("ContainmentBoardPanel", os),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": xs,
          children: [Es && (0, vs.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: Es
          }), (0, vs.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, vs.jsx)("h2", {
              id: xs,
              className: "VisuallyHidden",
              children: ks
            }), Ps, (0, vs.jsx)(fs.e, {
              onClick: ts
            })]
          }), (0, vs.jsx)("div", {
            className: "BoardBody",
            children: ps
          }), void 0 !== Os && (0, vs.jsx)("footer", {
            className: hs()("BoardStatus", {
              Refused: zs
            }),
            children: Os
          })]
        })
      })
    }

    function as(ss) {
      let {
        itemName: Cs
      } = ss;
      return (0, vs.jsx)(Hs.c, {
        itemName: Cs,
        amount: 0
      })
    }

    function Fs(ss) {
      let {
        anomalyId: Cs,
        caught: ts
      } = ss;
      const os = (0, ks.useRef)(null);
      return (0, qs.c)(os, !ts), (0, vs.jsx)("span", {
        ref: os,
        className: hs()("BoardMugshot", {
          Uncaught: !ts
        }),
        children: (0, vs.jsx)("img", {
          src: ns(Cs, ts),
          alt: "",
          draggable: !1
        })
      })
    }

    function Bs(ss) {
      let {
        itemName: Cs,
        amount: ts,
        hO: ks,
        inTile: os = !1
      } = ss;
      return (0, vs.jsx)(Ts.g, {
        delayShow: 200,
        hoverOnly: os,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, vs.jsx)(cs, {
          itemName: Cs,
          amount: ts,
          hO: ks
        }),
        children: (0, vs.jsxs)("span", {
          className: hs()("BoardChip", {
            Short: void 0 !== ks && ks < ts
          }),
          children: [(0, vs.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, vs.jsx)(as, {
              itemName: Cs
            })
          }), ts.toLocaleString()]
        })
      })
    }
    const bs = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function cs(ss) {
      var Cs;
      let {
        itemName: ts,
        amount: ks,
        hO: os
      } = ss;
      const {
        t: Es
      } = (0, xs.F)(), Ps = (0, ws.d)("itemInfo", (ss => ss[ts])), {
        lore: Os,
        droppedBy: zs
      } = function(ss) {
        if ("string" !== typeof ss) return {
          lore: ss,
          droppedBy: null
        };
        const Cs = bs.exec(ss);
        return null === Cs ? {
          lore: ss,
          droppedBy: null
        } : {
          lore: "" === Cs[1] ? void 0 : Cs[1],
          droppedBy: Cs[2]
        }
      }(null === Ps || void 0 === Ps ? void 0 : Ps.description);
      return (0, vs.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, vs.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, vs.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, vs.jsx)(as, {
              itemName: ts
            })
          }), (0, vs.jsx)(Ms.c, {
            text: null !== (Cs = null === Ps || void 0 === Ps ? void 0 : Ps.displayName) && void 0 !== Cs ? Cs : ts,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== Os || null !== zs) && (0, vs.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== Os && (0, vs.jsx)(Ms.c, {
            text: Os,
            className: "BoardChipTooltipDescription"
          }), null !== zs && (0, vs.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, vs.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: Es(`${ls}:chipDroppedBy`)
            }), zs]
          })]
        }), void 0 !== os && (0, vs.jsxs)("div", {
          className: hs()("BoardChipTooltipHeld", {
            Short: os < ks
          }),
          children: [(0, vs.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: Es(`${ls}:chipYouHave`)
          }), (0, vs.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, vs.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: os.toLocaleString()
            }), ` / ${ks.toLocaleString()}`]
          }), (0, vs.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, vs.jsx)("span", {
              style: {
                width: (ks > 0 ? 100 * Math.min(1, os / ks) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function Ks(ss) {
      let {
        icon: Cs,
        name: ts,
        selected: ks,
        locked: os,
        className: Es,
        buttonRef: Ps,
        onSelect: Os,
        children: zs
      } = ss;
      return (0, vs.jsxs)("button", {
        ref: Ps,
        type: "button",
        className: hs()("BoardTile", Es, {
          Selected: ks,
          Locked: os
        }),
        onClick: Os,
        children: [(0, vs.jsx)("span", {
          className: "BoardTileIcon",
          children: Cs
        }), (0, vs.jsx)("span", {
          className: "BoardTileName",
          children: ts
        }), zs]
      })
    }

    function Rs(ss) {
      let {
        icon: Cs,
        name: ts,
        children: ks
      } = ss;
      return (0, vs.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, vs.jsx)("span", {
          className: "BoardDetailIcon",
          children: Cs
        }), (0, vs.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, vs.jsx)("h3", {
            children: ts
          }), (0, vs.jsx)("span", {
            className: "BoardDetailStatus",
            children: ks
          })]
        })]
      })
    }

    function Ls(ss) {
      let {
        coins: Cs,
        children: ts
      } = ss;
      return (0, vs.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, vs.jsx)(Bs, {
          itemName: Vs,
          amount: Cs
        }), ts]
      })
    }
    var gs = ts(41675);
    const Us = "containmentCodexView";
    class ys extends gs.e {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = ss => {
          this.selectedId = ss, this.emit()
        }
      }
      sD(ss) {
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
    const Ws = {
        codexAnyDifficulty: `${ls}:codexNeedsAny`,
        codexNormalOnly: `${ls}:codexNeedsNormal`,
        codexHardOnly: `${ls}:codexNeedsHard`
      },
      is = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      rs = {
        codexContained: `${ls}:codexContainedBadge`,
        codexEncountered: `${ls}:codexEncounteredBadge`,
        codexUnidentified: `${ls}:codexUnidentifiedBadge`
      },
      Zs = ["94%", "81%", "88%", "46%", "72%"];

    function Qs(ss) {
      let {
        entry: Cs
      } = ss;
      const {
        t: ts
      } = (0, xs.F)();
      return (0, vs.jsx)("span", {
        className: hs()("BoardBadge", is[Cs.codexEntryState]),
        children: ts(rs[Cs.codexEntryState])
      })
    }

    function Is(ss) {
      const {
        t: Cs
      } = (0, xs.F)();
      return "codexUnidentified" === ss.codexEntryState ? Cs(`${ls}:codexUnidentifiedName`) : ss.codexEntryName
    }

    function Ys(ss) {
      let {
        entry: Cs
      } = ss;
      return "codexUnidentified" === Cs.codexEntryState ? (0, vs.jsx)(as, {
        itemName: "Book"
      }) : (0, vs.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, vs.jsx)(Fs, {
          anomalyId: Cs.codexEntryId,
          caught: "codexContained" === Cs.codexEntryState
        }), (0, vs.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function ds(ss) {
      let {
        entry: Cs,
        selected: ts,
        onSelect: ks
      } = ss;
      const os = "codexUnidentified" === Cs.codexEntryState;
      return (0, vs.jsxs)(Ks, {
        icon: (0, vs.jsx)(Ys, {
          entry: Cs
        }),
        name: Is(Cs),
        selected: ts,
        locked: os,
        className: hs()("CodexFolder", is[Cs.codexEntryState]),
        onSelect: () => {
          ks(Cs.codexEntryId)
        },
        children: [!os && (0, vs.jsx)(Qs, {
          entry: Cs
        }), os && (0, vs.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function es(ss) {
      let {
        count: Cs
      } = ss;
      const ts = [];
      for (let ks = Math.min(Cs, 25); ks > 0; ks -= 5) ts.push(Math.min(ks, 5));
      return (0, vs.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: ts.map(((ss, Cs) => (0, vs.jsx)("span", {
          className: hs()("CodexTallyGroup", {
            Gate: 5 === ss
          }),
          children: Array.from({
            length: Math.min(ss, 4)
          }, ((ss, Cs) => (0, vs.jsx)("span", {
            className: "CodexTallyMark"
          }, Cs)))
        }, Cs)))
      })
    }

    function Ns(ss) {
      let {
        contained: Cs,
        total: ts
      } = ss;
      const {
        t: ks
      } = (0, xs.F)();
      return (0, vs.jsxs)("div", {
        className: "CodexProgress",
        children: [ks(`${ls}:codexProgress`, {
          contained: String(Cs),
          total: String(ts)
        }), (0, vs.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, vs.jsx)("span", {
            style: {
              width: Cs / ts * 100 + "%"
            }
          })
        })]
      })
    }

    function ms(ss) {
      let {
        entry: Cs,
        fileNumber: ts
      } = ss;
      const {
        t: ks
      } = (0, xs.F)(), os = "codexContained" === Cs.codexEntryState;
      return (0, vs.jsx)("section", {
        className: "BoardDetail",
        children: (0, vs.jsxs)("article", {
          className: hs()("CodexDossier", is[Cs.codexEntryState]),
          children: [(0, vs.jsx)("span", {
            className: "CodexFileNumber",
            children: ks(`${ls}:codexFileNumber`, {
              number: String(ts).padStart(3, "0")
            })
          }), (0, vs.jsx)(Rs, {
            icon: (0, vs.jsx)(Ys, {
              entry: Cs
            }),
            name: Is(Cs),
            children: (0, vs.jsx)(Qs, {
              entry: Cs
            })
          }), os && (0, vs.jsxs)(vs.Fragment, {
            children: [(0, vs.jsx)("p", {
              className: "BoardDescription",
              children: Cs.codexEntryLore
            }), (0, vs.jsxs)("p", {
              className: "CodexTally",
              children: [ks(`${ls}:codexContainments`, {
                count: String(Cs.codexEntryContainedCount)
              }), (0, vs.jsx)(es, {
                count: Cs.codexEntryContainedCount
              })]
            }), (0, vs.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: ks(`${ls}:codexContainedBadge`)
            })]
          }), !os && (0, vs.jsxs)(vs.Fragment, {
            children: [(0, vs.jsxs)("div", {
              className: "CodexRedaction",
              children: [Zs.map((ss => (0, vs.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: ss
                }
              }, ss))), (0, vs.jsx)("p", {
                className: "CodexRedacted",
                children: ks(`${ls}:codexRedacted`)
              })]
            }), "" !== Cs.codexEntryHint && (0, vs.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, vs.jsx)("h4", {
                children: ks(`${ls}:codexHintLabel`)
              }), (0, vs.jsx)("p", {
                children: Cs.codexEntryHint
              })]
            }), (0, vs.jsx)("p", {
              className: "CodexClearance",
              children: ks(Ws[Cs.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function sC(ss) {
      let {
        controller: Cs
      } = ss;
      const ts = (0, ps.g)(Us, Cs.getSnapshot()),
        {
          t: ks
        } = (0, xs.F)();
      if (0 === ts.entries.length) return null;
      const os = ts.entries.find((ss => ss.codexEntryId === ts.selectedId)),
        Es = ts.entries.filter((ss => "codexContained" === ss.codexEntryState)).length,
        Ps = ts.entries.map((ss => ss.codexEntryId)).sort().indexOf(os.codexEntryId) + 1;
      return (0, vs.jsxs)(Gs, {
        open: ts.open,
        onDismiss: Cs.dismiss,
        title: ks(`${ls}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, vs.jsx)(Ns, {
          contained: Es,
          total: ts.entries.length
        }),
        children: [(0, vs.jsx)("div", {
          className: "BoardTiles",
          children: ts.entries.map((ss => (0, vs.jsx)(ds, {
            entry: ss,
            selected: ss === os,
            onSelect: Cs.select
          }, ss.codexEntryId)))
        }), (0, vs.jsx)(ms, {
          entry: os,
          fileNumber: Ps
        })]
      })
    }
    var CC = ts(404),
      tC = ts(36572);
    class kC extends gs.e {
      constructor(ss, Cs, ts, ks, os, Es) {
        super(ss, Cs, ts), this.requests = ks, this.toRequest = os, this.predict = Es, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = ss => {
          this.selectedId = ss, this.emit()
        }, this.act = (ss, Cs) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(ss, Cs), this.rollBack)) return;
          const ts = this.predict(this.board, ss, Cs);
          null !== ts && (this.board = ts.board, this.notice = ts.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = ks.subscribe((() => {
          this.emit()
        }))
      }
      sD(ss) {
        const Cs = this.messageOpens(ss);
        if (Cs && this.open) return this.board === this.confirmed && (this.board = ss), this.confirmed = ss, void this.emit();
        this.board = ss, this.confirmed = ss;
        const ts = this.requests.settle();
        if (Cs) return this.notice = null, this.selectedId = this.openingSelection(ss), void this.show();
        const ks = this.messageNotice(ss);
        (null !== ks || ts) && (this.notice = ks), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function oC(ss, Cs) {
      return ss.loadoutCoins >= Cs.loadoutCostCoins && Cs.loadoutCostParts.every((Cs => function(ss, Cs) {
        return EC(ss, Cs).loadoutHeldPartAmount
      }(ss, Cs.loadoutPartCurrency) >= Cs.loadoutPartAmount))
    }

    function EC(ss, Cs) {
      return ss.loadoutHeldParts.find((ss => ss.loadoutHeldPartCurrency === Cs))
    }

    function PC(ss, Cs) {
      return ss.loadoutSlots.find((ss => ss.loadoutSlotKind === Cs))
    }

    function OC(ss) {
      return ss.loadoutPerks.filter((ss => ss.loadoutPerkEquipped)).length >= ss.loadoutMaxPerks
    }

    function zC(ss, Cs, ts) {
      for (const os of ss.loadoutSlots) {
        const ks = os.loadoutSlotOptions.find((ss => ss.loadoutOptionId === ts));
        if (ks) return "loadoutArmour" === os.loadoutSlotKind ? pC(ss, os, ks, Cs) : hC(ss, os, ks, Cs)
      }
      const ks = ss.loadoutPerks.find((ss => ss.loadoutPerkId === ts));
      return ks ? function(ss, Cs, ts) {
        const ks = Cs.loadoutPerkOwned,
          os = Cs.loadoutPerkEquipped,
          Es = Cs.loadoutPerkName,
          Ps = OC(ss);
        if ("loadoutUnlock" === ts) {
          if (ks || !oC(ss, Cs.loadoutPerkCost)) return null;
          const ts = {
            ...Cs,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !Ps
          };
          return {
            board: DC(qC(ss, Cs.loadoutPerkCost), ts),
            notice: fC(Ps ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", Es)
          }
        }
        if ("loadoutUpgrade" === ts || !ks || "loadoutEquip" === ts === os || !os && Ps) return null;
        return {
          board: DC(ss, {
            ...Cs,
            loadoutPerkEquipped: !os
          }),
          notice: fC(os ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", Es)
        }
      }(ss, ks, Cs) : null
    }

    function hC(ss, Cs, ts, ks) {
      const os = ts.loadoutOptionOwnedTier,
        Es = ts.loadoutOptionName;
      if ("loadoutEquip" === ks) return 0 === os ? null : {
        board: xC(ss, Cs, ts.loadoutOptionId, null),
        notice: fC("loadoutNoticeEquipped", Es)
      };
      const Ps = "loadoutUnlock" === ks;
      if (Ps && 0 !== os || "loadoutUpgrade" === ks && (0 === os || os >= ts.loadoutOptionTiers.length) || "loadoutUnequip" === ks) return null;
      const Os = ts.loadoutOptionTiers[os].loadoutTierCost;
      if (!oC(ss, Os)) return null;
      const zs = {
          ...ts,
          loadoutOptionOwnedTier: os + 1
        },
        hs = Ps ? ts.loadoutOptionId : Cs.loadoutSlotEquippedId;
      return {
        board: xC(qC(ss, Os), Cs, hs, zs),
        notice: Ps ? fC("loadoutNoticeUnlocked", Es) : fC("loadoutNoticeUpgraded", Es, os + 1)
      }
    }

    function pC(ss, Cs, ts, ks) {
      const os = ts.loadoutOptionOwnedTier > 0,
        Es = ts.loadoutOptionName;
      if ("loadoutEquip" === ks && os) return {
        board: xC(ss, Cs, ts.loadoutOptionId, null),
        notice: fC("loadoutNoticeEquipped", Es)
      };
      const Ps = ts.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== ks || os || !oC(ss, Ps) ? null : {
        board: xC(qC(ss, Ps), Cs, ts.loadoutOptionId, {
          ...ts,
          loadoutOptionOwnedTier: 1
        }),
        notice: fC("loadoutNoticeUnlocked", Es)
      }
    }

    function xC(ss, Cs, ts, ks) {
      const os = {
        ...Cs,
        loadoutSlotEquippedId: ts,
        loadoutSlotOptions: Cs.loadoutSlotOptions.map((ss => null !== ks && ss.loadoutOptionId === ks.loadoutOptionId ? ks : ss))
      };
      return {
        ...ss,
        loadoutSlots: ss.loadoutSlots.map((ss => ss === Cs ? os : ss))
      }
    }

    function DC(ss, Cs) {
      return {
        ...ss,
        loadoutPerks: ss.loadoutPerks.map((ss => ss.loadoutPerkId === Cs.loadoutPerkId ? Cs : ss))
      }
    }

    function qC(ss, Cs) {
      return {
        ...ss,
        loadoutCoins: ss.loadoutCoins - Cs.loadoutCostCoins,
        loadoutHeldParts: ss.loadoutHeldParts.map((ss => {
          const ts = Cs.loadoutCostParts.find((Cs => Cs.loadoutPartCurrency === ss.loadoutHeldPartCurrency));
          return ts ? {
            ...ss,
            loadoutHeldPartAmount: ss.loadoutHeldPartAmount - ts.loadoutPartAmount
          } : ss
        }))
      }
    }

    function fC(ss, Cs) {
      return {
        loadoutNoticeKey: ss,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: Cs,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const HC = "containmentLoadoutView";
    class TC extends kC {
      constructor(ss, Cs, ts, ks) {
        super(ss, Cs, ts, ks, ((ss, Cs) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: ss,
            loadoutOptionId: Cs
          }
        })), zC), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = ss => {
          this.slot = ss, this.selectedId = MC(this.board, ss), this.emit()
        }
      }
      messageOpens(ss) {
        return ss.loadoutMessageOpens
      }
      messageNotice(ss) {
        return ss.loadoutNotice
      }
      openingSelection(ss) {
        return MC(ss, this.slot)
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

    function MC(ss, Cs) {
      if ("loadoutPerks" === Cs) {
        var ts;
        const Cs = ss.loadoutPerks;
        return (null !== (ts = Cs.find((ss => ss.loadoutPerkEquipped))) && void 0 !== ts ? ts : Cs[0]).loadoutPerkId
      }
      return PC(ss, Cs).loadoutSlotEquippedId
    }
    const wC = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var XC = ts(39972),
      AC = ts(1489);
    const SC = {
        loadoutPrimary: `${ls}:loadoutSlotPrimary`,
        loadoutSecondary: `${ls}:loadoutSlotSecondary`,
        loadoutOffensive: `${ls}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${ls}:loadoutSlotSelfHelp`,
        loadoutArmour: `${ls}:loadoutSlotArmour`,
        loadoutPerks: `${ls}:loadoutSlotPerks`
      },
      uC = {
        section: "right",
        Uq: "bottom",
        act: "top"
      },
      nC = (0, ks.createContext)({
        step: null,
        targetRef: () => {}
      });

    function vC() {
      const {
        step: ss,
        targetRef: Cs
      } = (0, ks.useContext)(nC);
      return (ts, ks) => (null === ss || void 0 === ss ? void 0 : ss.kind) === ts && ss.id === ks ? Cs : void 0
    }

    function lC(ss, Cs) {
      const ts = Cs.loadoutTargetId;
      if ("loadoutPerks" === Cs.loadoutTargetSection) {
        const Cs = ss.loadoutPerks.find((ss => ss.loadoutPerkId === ts));
        return {
          name: Cs.loadoutPerkName,
          owned: Cs.loadoutPerkOwned,
          equipped: Cs.loadoutPerkEquipped
        }
      }
      const ks = PC(ss, Cs.loadoutTargetSection),
        os = ks.loadoutSlotOptions.find((ss => ss.loadoutOptionId === ts));
      return {
        name: os.loadoutOptionName,
        owned: os.loadoutOptionOwnedTier > 0,
        equipped: ks.loadoutSlotEquippedId === ts
      }
    }

    function VC(ss, Cs, ts, ks) {
      const [os, Es] = ss(`${ls}:${Cs}`, {
        [ts]: "\x01"
      }).split("\x01");
      return (0, vs.jsxs)(vs.Fragment, {
        children: [os, (0, vs.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: ks
        }), Es]
      })
    }

    function GC(ss) {
      let {
        view: Cs,
        onDismiss: ts,
        children: os
      } = ss;
      const {
        t: Es
      } = (0, xs.F)(), Ps = Cs.loadout, Os = Cs.open ? Ps.loadoutWalkthrough.map((ss => ({
        target: ss,
        info: lC(Ps, ss)
      }))).find((ss => {
        let {
          info: Cs
        } = ss;
        return !Cs.equipped
      })) : void 0;
      let zs = null,
        hs = null;
      if (void 0 !== Os) {
        const {
          target: ss,
          info: ts
        } = Os;
        Cs.slot !== ss.loadoutTargetSection ? (zs = {
          kind: "section",
          id: ss.loadoutTargetSection
        }, hs = VC(Es, "loadoutWalkthroughSection", "section", Es(SC[ss.loadoutTargetSection]))) : Cs.selectedId !== ss.loadoutTargetId ? (zs = {
          kind: "Uq",
          id: ss.loadoutTargetId
        }, hs = VC(Es, "loadoutWalkthroughPick", "name", ts.name)) : (zs = {
          kind: "act",
          id: ss.loadoutTargetId
        }, hs = VC(Es, ts.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", ts.name))
      }
      const ps = null === zs ? null : function(ss) {
          return `${ss.kind}:${ss.id}`
        }(zs),
        [Ds, qs] = (0, ks.useState)(null),
        fs = (0, ks.useCallback)((ss => {
          qs((Cs => null !== ss ? {
            key: ps,
            node: ss
          } : (null === Cs || void 0 === Cs ? void 0 : Cs.key) === ps ? null : Cs))
        }), [ps]),
        Hs = null !== ps && (null === Ds || void 0 === Ds ? void 0 : Ds.key) === ps ? Ds.node : null;
      return (0, vs.jsxs)(nC.Provider, {
        value: {
          step: zs,
          targetRef: fs
        },
        children: [os, null !== zs && null !== Hs && (0, vs.jsx)(aC, {
          target: Hs,
          placement: uC[zs.kind],
          onDismiss: ts,
          children: hs
        }, ps)]
      })
    }

    function aC(ss) {
      let {
        target: Cs,
        placement: ts,
        onDismiss: os,
        children: Es
      } = ss;
      const {
        t: Ps
      } = (0, xs.F)(), Os = (0, ks.useRef)(Cs);
      return Os.current = Cs, (0, AC.n)("popup", Os, os), (0, vs.jsxs)(XC.e, {
        target: Cs,
        placement: ts,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, vs.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, vs.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: wC,
            alt: "",
            draggable: !1
          }), (0, vs.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: Ps(`${ls}:operatorName`)
          }), (0, vs.jsx)(fs.e, {
            onClick: os,
            ariaLabel: Ps(`${ls}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, vs.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: Es
        })]
      })
    }
    const FC = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function BC(ss) {
      let {
        cost: Cs,
        loadout: ts
      } = ss;
      const {
        t: ks
      } = (0, xs.F)();
      return Cs.loadoutCostCoins <= 0 && 0 === Cs.loadoutCostParts.length ? (0, vs.jsx)("span", {
        className: "LoadoutCost",
        children: ks(`${ls}:loadoutFree`)
      }) : (0, vs.jsxs)("span", {
        className: "LoadoutCost",
        children: [Cs.loadoutCostCoins > 0 && (0, vs.jsx)(Bs, {
          itemName: Vs,
          amount: Cs.loadoutCostCoins,
          hO: ts.loadoutCoins
        }), Cs.loadoutCostParts.map((ss => {
          const Cs = EC(ts, ss.loadoutPartCurrency);
          return (0, vs.jsx)(Bs, {
            itemName: Cs.loadoutHeldPartItem,
            amount: ss.loadoutPartAmount,
            hO: Cs.loadoutHeldPartAmount
          }, ss.loadoutPartCurrency)
        }))]
      })
    }
    const bC = {
      loadoutStatFireRate: `${ls}:loadoutUnitPerMinute`,
      loadoutStatReload: `${ls}:loadoutUnitSeconds`,
      loadoutStatResupply: `${ls}:loadoutUnitSeconds`
    };

    function cC(ss) {
      return "loadoutStatPotency" === ss.loadoutStatKind ? (0, CC.T)(ss.loadoutStatValue) : String(ss.loadoutStatValue)
    }

    function KC(ss) {
      var Cs;
      let {
        option: ts
      } = ss;
      const {
        t: ks
      } = (0, xs.F)(), os = ts.loadoutOptionTiers, Es = null === (Cs = os[0]) || void 0 === Cs ? void 0 : Cs.loadoutTierStats.map((ss => ss.loadoutStatKind));
      if (!Es || 0 === Es.length) return null;
      const Ps = ts.loadoutOptionOwnedTier,
        Os = (ss, Cs) => {
          var ts;
          return null === (ts = os[ss]) || void 0 === ts ? void 0 : ts.loadoutTierStats.find((ss => ss.loadoutStatKind === Cs))
        };
      return (0, vs.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, vs.jsx)("thead", {
          children: (0, vs.jsxs)("tr", {
            children: [(0, vs.jsx)("th", {}), os.map(((ss, Cs) => (0, vs.jsx)("th", {
              className: hs()({
                Current: Cs + 1 === Ps,
                Next: Cs === Ps
              }),
              children: ks(`${ls}:loadoutTier`, {
                tier: (0, CC.T)(Cs + 1)
              })
            }, Cs)))]
          })
        }), (0, vs.jsx)("tbody", {
          children: Es.map((ss => {
            const Cs = bC[ss];
            return (0, vs.jsxs)("tr", {
              children: [(0, vs.jsxs)("th", {
                scope: "row",
                children: [ks(`${ls}:${ss}`), Cs && (0, vs.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: ks(Cs)
                })]
              }), os.map(((Cs, ts) => {
                const ks = Os(ts, ss),
                  os = ts > 0 ? Os(ts - 1, ss) : void 0,
                  Es = ks && os ? ks.loadoutStatValue - os.loadoutStatValue : 0,
                  zs = FC.has(ss) ? Es < 0 : Es > 0,
                  ps = ts === Ps;
                return (0, vs.jsxs)("td", {
                  className: hs()({
                    Current: ts + 1 === Ps,
                    Next: ps,
                    Gain: zs,
                    Owned: ts < Ps
                  }),
                  children: [ps && zs && (0, vs.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: Es < 0 ? "\u25bc" : "\u25b2"
                  }), ks ? cC(ks) : "-"]
                }, ts)
              }))]
            }, ss)
          }))
        })]
      })
    }

    function RC(ss) {
      let {
        view: Cs,
        controller: ts,
        slot: ks,
        option: os
      } = ss;
      const {
        t: Es
      } = (0, xs.F)(), Ps = Cs.loadout, Os = os.loadoutOptionOwnedTier, zs = os.loadoutOptionTiers.length, hs = ks.loadoutSlotEquippedId === os.loadoutOptionId, ps = Os < zs ? os.loadoutOptionTiers[Os].loadoutTierCost : null, Ds = null !== ps && oC(Ps, ps), qs = os.loadoutOptionId, Hs = vC();
      return (0, vs.jsxs)(vs.Fragment, {
        children: [(0, vs.jsx)(gC, {
          icon: os.loadoutOptionIcon,
          name: os.loadoutOptionName,
          status: 0 === Os ? Es(`${ls}:loadoutLocked`) : zs > 1 ? Es(`${ls}:loadoutTier`, {
            tier: (0, CC.T)(Os)
          }) : null,
          locked: 0 === Os,
          equipped: hs
        }), (0, vs.jsx)("p", {
          className: "BoardDescription",
          children: os.loadoutOptionDescription
        }), (0, vs.jsx)(KC, {
          option: os
        }), (0, vs.jsxs)("div", {
          ref: Hs("act", qs),
          className: "BoardActions",
          children: [null !== ps && (0, vs.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, vs.jsx)(BC, {
              cost: ps,
              loadout: Ps
            }), (0, vs.jsx)(fs.h, {
              disabled: !Ds || Cs.pending,
              onClick: () => {
                ts.act(0 === Os ? "loadoutUnlock" : "loadoutUpgrade", qs)
              },
              children: 0 === Os ? Es(`${ls}:loadoutUnlock`) : Es(`${ls}:loadoutUpgrade`, {
                tier: (0, CC.T)(Os + 1)
              })
            })]
          }), null === ps && zs > 1 && (0, vs.jsx)("span", {
            className: "BoardHint",
            children: Es(`${ls}:loadoutMaxed`)
          }), Os > 0 && !hs && (0, vs.jsx)(fs.c, {
            disabled: Cs.pending,
            onClick: () => {
              ts.act("loadoutEquip", qs)
            },
            children: Es(`${ls}:loadoutEquip`)
          })]
        })]
      })
    }

    function LC(ss) {
      let {
        view: Cs,
        controller: ts,
        perk: ks
      } = ss;
      const {
        t: os
      } = (0, xs.F)(), Es = Cs.loadout, Ps = OC(Es), Os = ks.loadoutPerkId, zs = vC();
      return (0, vs.jsxs)(vs.Fragment, {
        children: [(0, vs.jsx)(gC, {
          icon: ks.loadoutPerkIcon,
          name: ks.loadoutPerkName,
          status: ks.loadoutPerkOwned ? null : os(`${ls}:loadoutLocked`),
          locked: !ks.loadoutPerkOwned,
          equipped: ks.loadoutPerkEquipped
        }), (0, vs.jsx)("p", {
          className: "BoardDescription",
          children: ks.loadoutPerkDescription
        }), (0, vs.jsxs)("div", {
          ref: zs("act", Os),
          className: "BoardActions",
          children: [!ks.loadoutPerkOwned && (0, vs.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, vs.jsx)(BC, {
              cost: ks.loadoutPerkCost,
              loadout: Es
            }), (0, vs.jsx)(fs.h, {
              disabled: !oC(Es, ks.loadoutPerkCost) || Cs.pending,
              onClick: () => {
                ts.act("loadoutUnlock", Os)
              },
              children: os(`${ls}:loadoutUnlock`)
            })]
          }), ks.loadoutPerkOwned && !ks.loadoutPerkEquipped && (0, vs.jsx)(fs.c, {
            disabled: Ps || Cs.pending,
            onClick: () => {
              ts.act("loadoutEquip", Os)
            },
            children: os(`${ls}:loadoutEquip`)
          }), ks.loadoutPerkOwned && !ks.loadoutPerkEquipped && Ps && (0, vs.jsx)("span", {
            className: "BoardHint",
            children: os(`${ls}:loadoutSocketsFullHint`)
          }), ks.loadoutPerkEquipped && (0, vs.jsx)(fs.P, {
            disabled: Cs.pending,
            onClick: () => {
              ts.act("loadoutUnequip", Os)
            },
            children: os(`${ls}:loadoutUnequip`)
          })]
        })]
      })
    }

    function gC(ss) {
      let {
        icon: Cs,
        name: ts,
        status: ks,
        locked: os,
        equipped: Es
      } = ss;
      const {
        t: Ps
      } = (0, xs.F)();
      return (0, vs.jsxs)(Rs, {
        icon: (0, vs.jsx)(as, {
          itemName: Cs
        }),
        name: ts,
        children: [null !== ks && (0, vs.jsx)("span", {
          className: hs()("LoadoutStatusText", {
            Locked: os
          }),
          children: ks
        }), Es && (0, vs.jsx)("span", {
          className: "BoardBadge",
          children: Ps(`${ls}:loadoutEquippedBadge`)
        })]
      })
    }

    function UC(ss) {
      let {
        view: Cs,
        controller: ts
      } = ss;
      const ks = Cs.loadout;
      if ("loadoutPerks" === Cs.slot) {
        const ss = ks.loadoutPerks.find((ss => ss.loadoutPerkId === Cs.selectedId));
        return (0, vs.jsx)("section", {
          className: "BoardDetail",
          children: ss && (0, vs.jsx)(LC, {
            view: Cs,
            controller: ts,
            perk: ss
          })
        })
      }
      const os = PC(ks, Cs.slot),
        Es = os.loadoutSlotOptions.find((ss => ss.loadoutOptionId === Cs.selectedId));
      return (0, vs.jsx)("section", {
        className: "BoardDetail",
        children: Es && (0, vs.jsx)(RC, {
          view: Cs,
          controller: ts,
          slot: os,
          option: Es
        })
      })
    }

    function yC(ss) {
      let {
        view: Cs,
        controller: ts
      } = ss;
      const {
        t: ks
      } = (0, xs.F)(), os = Cs.loadout, Es = vC();
      return (0, vs.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": ks(`${ls}:loadoutKit`),
        children: [os.loadoutSlots.map((ss => {
          const os = ss.loadoutSlotOptions.find((Cs => Cs.loadoutOptionId === ss.loadoutSlotEquippedId));
          return (0, vs.jsxs)("button", {
            ref: Es("section", ss.loadoutSlotKind),
            type: "button",
            className: hs()("LoadoutKitSlot", {
              Selected: Cs.slot === ss.loadoutSlotKind
            }),
            onClick: () => {
              ts.selectSlot(ss.loadoutSlotKind)
            },
            children: [(0, vs.jsx)("span", {
              className: "LoadoutKitIcon",
              children: os && (0, vs.jsx)(as, {
                itemName: os.loadoutOptionIcon
              })
            }), (0, vs.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, vs.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, vs.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: ks(SC[ss.loadoutSlotKind])
                }), os && (0, vs.jsx)(tC.e, {
                  owned: os.loadoutOptionOwnedTier,
                  total: os.loadoutOptionTiers.length
                })]
              }), (0, vs.jsx)("span", {
                className: "LoadoutKitName",
                children: null === os || void 0 === os ? void 0 : os.loadoutOptionName
              })]
            })]
          }, ss.loadoutSlotKind)
        })), (0, vs.jsx)(WC, {
          view: Cs,
          controller: ts
        })]
      })
    }

    function WC(ss) {
      let {
        view: Cs,
        controller: ts
      } = ss;
      const {
        t: ks
      } = (0, xs.F)(), os = Cs.loadout, Es = os.loadoutPerks.filter((ss => ss.loadoutPerkEquipped)), Ps = vC();
      return (0, vs.jsxs)("button", {
        ref: Ps("section", "loadoutPerks"),
        type: "button",
        className: hs()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === Cs.slot
        }),
        onClick: () => {
          ts.selectSlot("loadoutPerks")
        },
        children: [(0, vs.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, vs.jsx)("span", {
            className: "LoadoutKitLabel",
            children: ks(SC.loadoutPerks)
          }), (0, vs.jsx)("span", {
            className: "LoadoutPerkCount",
            children: ks(`${ls}:loadoutPerkCount`, {
              equipped: String(Es.length),
              max: String(os.loadoutMaxPerks)
            })
          })]
        }), (0, vs.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: os.loadoutMaxPerks
          }, ((ss, Cs) => {
            const ts = Es[Cs];
            return (0, vs.jsxs)("span", {
              className: hs()("LoadoutSocket", {
                Filled: ts,
                Empty: !ts
              }),
              children: [(0, vs.jsx)("span", {
                className: "LoadoutSocketWell",
                children: ts && (0, vs.jsx)(as, {
                  itemName: ts.loadoutPerkIcon
                })
              }), (0, vs.jsx)("span", {
                className: "LoadoutSocketName",
                children: ts ? ts.loadoutPerkName : ks(`${ls}:loadoutPerkSocketEmpty`)
              })]
            }, Cs)
          }))
        })]
      })
    }

    function iC(ss) {
      let {
        icon: Cs,
        name: ts,
        selected: ks,
        equipped: os,
        locked: Es,
        ownedTier: Ps,
        tiers: Os,
        buttonRef: zs,
        onSelect: hs
      } = ss;
      const {
        t: ps
      } = (0, xs.F)();
      return (0, vs.jsxs)(Ks, {
        icon: (0, vs.jsx)(as, {
          itemName: Cs
        }),
        name: ts,
        selected: ks,
        locked: Es,
        buttonRef: zs,
        onSelect: hs,
        children: [os && (0, vs.jsx)("span", {
          className: "BoardBadge",
          children: ps(`${ls}:loadoutEquippedBadge`)
        }), Es && (0, vs.jsx)("span", {
          className: "BoardBadge Muted",
          children: ps(`${ls}:loadoutLocked`)
        }), !Es && (0, vs.jsx)(tC.e, {
          owned: Ps,
          total: Os
        })]
      })
    }

    function rC(ss) {
      let {
        view: Cs,
        controller: ts
      } = ss;
      const ks = Cs.loadout,
        os = vC();
      if ("loadoutPerks" === Cs.slot) return (0, vs.jsx)("div", {
        className: "BoardTiles",
        children: ks.loadoutPerks.map((ss => (0, vs.jsx)(iC, {
          icon: ss.loadoutPerkIcon,
          name: ss.loadoutPerkName,
          selected: Cs.selectedId === ss.loadoutPerkId,
          equipped: ss.loadoutPerkEquipped,
          locked: !ss.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: os("Uq", ss.loadoutPerkId),
          onSelect: () => {
            ts.select(ss.loadoutPerkId)
          }
        }, ss.loadoutPerkId)))
      });
      const Es = PC(ks, Cs.slot);
      return (0, vs.jsx)("div", {
        className: "BoardTiles",
        children: Es.loadoutSlotOptions.map((ss => (0, vs.jsx)(iC, {
          icon: ss.loadoutOptionIcon,
          name: ss.loadoutOptionName,
          selected: Cs.selectedId === ss.loadoutOptionId,
          equipped: Es.loadoutSlotEquippedId === ss.loadoutOptionId,
          locked: 0 === ss.loadoutOptionOwnedTier,
          ownedTier: ss.loadoutOptionOwnedTier,
          tiers: ss.loadoutOptionTiers.length,
          buttonRef: os("Uq", ss.loadoutOptionId),
          onSelect: () => {
            ts.select(ss.loadoutOptionId)
          }
        }, ss.loadoutOptionId)))
      })
    }

    function ZC(ss) {
      let {
        loadout: Cs
      } = ss;
      return (0, vs.jsx)(Ls, {
        coins: Cs.loadoutCoins,
        children: Cs.loadoutHeldParts.filter((ss => ss.loadoutHeldPartAmount > 0)).map((ss => (0, vs.jsx)(Bs, {
          itemName: ss.loadoutHeldPartItem,
          amount: ss.loadoutHeldPartAmount
        }, ss.loadoutHeldPartCurrency)))
      })
    }

    function QC(ss) {
      let {
        controller: Cs
      } = ss;
      const ts = (0, ps.g)(HC, Cs.getSnapshot()),
        {
          t: ks
        } = (0, xs.F)();
      if (null === ts.loadout) return null;
      const os = ts.notice;
      return (0, vs.jsx)(GC, {
        view: ts,
        onDismiss: Cs.dismiss,
        children: (0, vs.jsxs)(Gs, {
          open: ts.open,
          onDismiss: Cs.dismiss,
          title: ks(`${ls}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, vs.jsx)(ZC, {
            loadout: ts.loadout
          }),
          statusRefused: null === os || void 0 === os ? void 0 : os.loadoutNoticeRefused,
          status: (0, vs.jsxs)(vs.Fragment, {
            children: [(0, vs.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: ks(`${ls}:loadoutRadioBadge`)
            }), null !== os && ks(`${ls}:${os.loadoutNoticeKey}`, {
              name: os.loadoutNoticeName,
              tier: (0, CC.T)(os.loadoutNoticeTier),
              max: String(ts.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, vs.jsx)(yC, {
            view: ts,
            controller: Cs
          }), (0, vs.jsx)(rC, {
            view: ts,
            controller: Cs
          }), (0, vs.jsx)(UC, {
            view: ts,
            controller: Cs
          })]
        })
      })
    }

    function JC(ss, Cs, ts) {
      const ks = ss.locatorEntries.find((ss => ss.locatorEntryId === ts));
      if (!ks) return null;
      const os = ks.locatorEntryName;
      if ("locatorDisarm" === Cs) return ks.locatorEntryArmed ? {
        board: IC(ss, null),
        notice: YC("locatorNoticeDisarmed", os)
      } : null;
      if ("locatorArm" === Cs) return ks.locatorEntryOwned && !ks.locatorEntryArmed ? {
        board: IC(ss, ts),
        notice: YC("locatorNoticeArmed", os)
      } : null;
      if (ks.locatorEntryOwned || ss.locatorCoins < ks.locatorEntryPrice) return null;
      const Es = IC({
        ...ss,
        locatorCoins: ss.locatorCoins - ks.locatorEntryPrice
      }, ts);
      return {
        board: {
          ...Es,
          locatorEntries: Es.locatorEntries.map((ss => ss.locatorEntryId === ts ? {
            ...ss,
            locatorEntryOwned: !0
          } : ss))
        },
        notice: YC("locatorNoticeBought", os)
      }
    }

    function IC(ss, Cs) {
      return {
        ...ss,
        locatorEntries: ss.locatorEntries.map((ss => {
          const ts = ss.locatorEntryId === Cs;
          return ss.locatorEntryArmed === ts ? ss : {
            ...ss,
            locatorEntryArmed: ts
          }
        }))
      }
    }

    function YC(ss, Cs) {
      return {
        locatorNoticeKey: ss,
        locatorNoticeRefused: !1,
        locatorNoticeName: Cs
      }
    }
    const dC = "containmentLocatorView";
    class eC extends kC {
      constructor(ss, Cs, ts, ks) {
        super(ss, Cs, ts, ks, ((ss, Cs) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: ss,
            locatorAnomalyId: Cs
          }
        })), JC), this.snapshot = this.buildSnapshot()
      }
      messageOpens(ss) {
        return ss.locatorMessageOpens
      }
      messageNotice(ss) {
        return ss.locatorNotice
      }
      openingSelection(ss) {
        var Cs;
        const ts = ss.locatorEntries;
        return (null !== (Cs = ts.find((ss => ss.locatorEntryArmed))) && void 0 !== Cs ? Cs : ts[0]).locatorEntryId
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
    const NC = {
        locatorContained: `${ls}:locatorFlavourContained`,
        locatorEncountered: `${ls}:locatorFlavourEncountered`,
        locatorUnseen: `${ls}:locatorFlavourUnseen`
      },
      mC = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${ls}:locatorAttunedNormal`,
        codexHardOnly: `${ls}:locatorAttunedHard`
      };

    function jC() {
      return (0, vs.jsx)(vs.Fragment, {
        children: Array.from({
          length: 5
        }, ((ss, Cs) => (0, vs.jsx)("span", {
          className: "LocatorFly",
          children: (0, vs.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, Cs)))
      })
    }

    function st(ss) {
      let {
        entry: Cs
      } = ss;
      const {
        t: ts
      } = (0, xs.F)();
      return Cs.locatorEntryArmed ? (0, vs.jsx)("span", {
        className: "BoardBadge Armed",
        children: ts(`${ls}:locatorArmedBadge`)
      }) : Cs.locatorEntryOwned ? (0, vs.jsx)("span", {
        className: "BoardBadge",
        children: ts(`${ls}:locatorOwnedBadge`)
      }) : null
    }

    function Ct(ss) {
      let {
        entry: Cs,
        coins: ts,
        inTile: ks = !1
      } = ss;
      return (0, vs.jsx)(Bs, {
        itemName: Vs,
        amount: Cs.locatorEntryPrice,
        hO: ts,
        inTile: ks
      })
    }

    function tt(ss) {
      let {
        view: Cs,
        controller: ts,
        entry: ks
      } = ss;
      const {
        t: os
      } = (0, xs.F)(), Es = ks.locatorEntryId, Ps = Cs.locators.locatorEntries.find((ss => ss.locatorEntryArmed && ss !== ks));
      return (0, vs.jsxs)("div", {
        className: "BoardActions",
        children: [ks.locatorEntryArmed && (0, vs.jsx)(fs.P, {
          disabled: Cs.pending,
          onClick: () => {
            ts.act("locatorDisarm", Es)
          },
          children: os(`${ls}:locatorDisarm`)
        }), ks.locatorEntryOwned && !ks.locatorEntryArmed && (0, vs.jsx)(fs.c, {
          disabled: Cs.pending,
          onClick: () => {
            ts.act("locatorArm", Es)
          },
          children: os(`${ls}:locatorArm`)
        }), !ks.locatorEntryOwned && (0, vs.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, vs.jsx)(Ct, {
            entry: ks,
            coins: Cs.locators.locatorCoins
          }), (0, vs.jsx)(fs.h, {
            disabled: Cs.locators.locatorCoins < ks.locatorEntryPrice || Cs.pending,
            onClick: () => {
              ts.act("locatorBuy", Es)
            },
            children: os(`${ls}:locatorBuy`)
          })]
        }), Ps && !ks.locatorEntryArmed && (0, vs.jsx)("span", {
          className: "BoardHint",
          children: os(`${ls}:locatorReplacesHint`, {
            name: Ps.locatorEntryName
          })
        })]
      })
    }

    function kt(ss) {
      let {
        entry: Cs
      } = ss;
      return "locatorUnseen" === Cs.locatorEntryStanding ? (0, vs.jsx)(as, {
        itemName: "Compass"
      }) : (0, vs.jsx)(Fs, {
        anomalyId: Cs.locatorEntryId,
        caught: "locatorContained" === Cs.locatorEntryStanding
      })
    }

    function ot(ss) {
      let {
        view: Cs,
        controller: ts,
        entry: ks
      } = ss;
      const {
        t: os
      } = (0, xs.F)(), Es = mC[ks.locatorEntryDifficulty];
      return (0, vs.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, vs.jsxs)("div", {
          className: hs()("LocatorLabel", {
            Armed: ks.locatorEntryArmed
          }),
          children: [(0, vs.jsx)(Rs, {
            icon: (0, vs.jsx)(kt, {
              entry: ks
            }),
            name: os(`${ls}:locatorName`, {
              name: ks.locatorEntryName
            }),
            children: (0, vs.jsx)(st, {
              entry: ks
            })
          }), (0, vs.jsx)("p", {
            className: "BoardDescription",
            children: os(ks.locatorEntryArmed ? `${ls}:locatorFlavourArmed` : NC[ks.locatorEntryStanding])
          }), null !== Es && (0, vs.jsx)("p", {
            className: "LocatorAttuned",
            children: os(Es)
          }), (0, vs.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: os(`${ls}:locatorUsage`)
          })]
        }), (0, vs.jsx)(tt, {
          view: Cs,
          controller: ts,
          entry: ks
        })]
      })
    }

    function Et(ss) {
      let {
        controller: Cs
      } = ss;
      const ts = (0, ps.g)(dC, Cs.getSnapshot()),
        {
          t: ks
        } = (0, xs.F)(),
        os = ts.locators;
      if (null === os) return null;
      const Es = os.locatorEntries.find((ss => ss.locatorEntryId === ts.selectedId)),
        Ps = ts.notice;
      return (0, vs.jsxs)(Gs, {
        open: ts.open,
        onDismiss: Cs.dismiss,
        title: ks(`${ls}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, vs.jsx)(jC, {}),
        headerExtra: (0, vs.jsx)(Ls, {
          coins: os.locatorCoins
        }),
        statusRefused: null === Ps || void 0 === Ps ? void 0 : Ps.locatorNoticeRefused,
        status: (0, vs.jsxs)(vs.Fragment, {
          children: [(0, vs.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: ks(`${ls}:locatorKeeperName`)
          }), null !== Ps && ks(`${ls}:${Ps.locatorNoticeKey}`, {
            name: Ps.locatorNoticeName
          })]
        }),
        children: [(0, vs.jsx)("div", {
          className: "BoardTiles",
          children: os.locatorEntries.map((ss => (0, vs.jsxs)(Ks, {
            icon: (0, vs.jsx)(kt, {
              entry: ss
            }),
            name: ss.locatorEntryName,
            selected: ss === Es,
            locked: !1,
            className: hs()("LocatorTag", {
              Armed: ss.locatorEntryArmed
            }),
            onSelect: () => {
              Cs.select(ss.locatorEntryId)
            },
            children: [(0, vs.jsx)(st, {
              entry: ss
            }), !ss.locatorEntryOwned && (0, vs.jsx)(Ct, {
              entry: ss,
              coins: os.locatorCoins,
              inTile: !0
            })]
          }, ss.locatorEntryId)))
        }), (0, vs.jsx)(ot, {
          view: ts,
          controller: Cs,
          entry: Es
        })]
      })
    }

    function Pt(ss) {
      let {
        loadout: Cs,
        codex: ts,
        locator: ks
      } = ss;
      return (0, vs.jsxs)(vs.Fragment, {
        children: [(0, vs.jsx)(QC, {
          controller: Cs
        }), (0, vs.jsx)(sC, {
          controller: ts
        }), (0, vs.jsx)(Et, {
          controller: ks
        })]
      })
    }
    var Ot = ts(41608);
    class zt {
      constructor(ss) {
        this.sendMessageToServer = ss, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(ss, Cs) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, Cs(), this.notify()
        }), Ot.d), this.sendMessageToServer(ss), this.notify(), !0)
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
    var ht = ts(41708);
    const pt = new Map([
      ["npc_general", wC],
      ["npc_tentacle_guy", ht]
    ]);

    function xt(ss) {
      const Cs = pt.get(ss);
      if (void 0 === Cs) return null;
      const ts = document.createElement("img");
      return ts.src = Cs, ts.alt = "", ts.draggable = !1, ts.style.imageRendering = "pixelated", ts
    }
    const Dt = function() {
      let ss, Cs = !1,
        ts = null,
        zs = null;
      const hs = [],
        ps = ss => {
          for (const Cs of hs) Cs !== ss && Cs.close();
          (0, Os.F)()
        },
        xs = ss => {
          ss && (0, Os.r)()
        },
        Ds = new zt((Cs => {
          ss.sendMessageToServer(Cs.messageType, Cs.data)
        })),
        qs = new TC((ss => {
          Ps.j.vx(HC, ss, !0)
        }), ps, xs, Ds),
        fs = new ys((ss => {
          Ps.j.vx(Us, ss, !0)
        }), ps, xs),
        Hs = new eC((ss => {
          Ps.j.vx(dC, ss, !0)
        }), ps, xs, Ds);
      hs.push(qs, fs, Hs);
      return {
        onCreate: Cs => {
          ss = Cs, ts = (0, Os.S)(null, {
            content: (0, ks.createElement)(Pt, {
              loadout: qs,
              codex: fs,
              locator: Hs
            }),
            onClose: () => {
              for (const ss of hs) ss.close()
            }
          }), zs = (0, Es.h)(xt)
        },
        onReceivedMessageFromServer: (ss, Cs) => {
          "containmentLoadout" === ss ? qs.sD(Cs) : "containmentLoadoutClose" === ss ? qs.isOpen() && (qs.close(), (0, Os.o)()) : "containmentCodex" === ss ? fs.sD(Cs) : "containmentLocator" === ss && Hs.sD(Cs)
        },
        kD: () => {
          Cs || os.c.get("loadingOverlayVisible") || (Cs = !0, ss.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var ss, Cs;
          null === (ss = ts) || void 0 === ss || ss(), ts = null, null === (Cs = zs) || void 0 === Cs || Cs(), zs = null;
          for (const ts of hs) ts.dispose();
          Ds.dispose()
        }
      }
    }
  },
  42588: (ss, Cs, ts) => {
    var ks = {
      "./breach-zero-uncaught.webp": 42595,
      "./breach-zero.webp": 42604,
      "./brood-father-uncaught.webp": 42610,
      "./brood-father.webp": 42612,
      "./carousel-uncaught.webp": 42617,
      "./carousel.webp": 42619,
      "./deadlock-uncaught.webp": 42626,
      "./deadlock.webp": 42631,
      "./doom-warlord-uncaught.webp": 42637,
      "./doom-warlord.webp": 42642,
      "./frost-revenant-uncaught.webp": 42649,
      "./frost-revenant.webp": 42658,
      "./hollow-choir-uncaught.webp": 42660,
      "./hollow-choir.webp": 42662,
      "./magma-warden-uncaught.webp": 42669,
      "./magma-warden.webp": 42674,
      "./patient-zero-uncaught.webp": 42677,
      "./patient-zero.webp": 42680,
      "./siege-engine-uncaught.webp": 42685,
      "./siege-engine.webp": 42693,
      "./warp-stalker-uncaught.webp": 42695,
      "./warp-stalker.webp": 42704
    };

    function os(ss) {
      var Cs = Es(ss);
      return ts(Cs)
    }

    function Es(ss) {
      if (!ts.o(ks, ss)) {
        var Cs = new Error("Cannot find module '" + ss + "'");
        throw Cs.code = "MODULE_NOT_FOUND", Cs
      }
      return ks[ss]
    }
    os.keys = function() {
      return Object.keys(ks)
    }, os.resolve = Es, ss.exports = os, os.id = 42588
  },
  42595: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  42604: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  42610: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  42612: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  42617: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  42619: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  42626: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  42631: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  42637: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  42642: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  42649: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  42658: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  42660: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  42662: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  42669: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  42674: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  42677: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  42680: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  42685: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  42693: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  42695: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  42704: (ss, Cs, ts) => {
    ss.exports = ts.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);