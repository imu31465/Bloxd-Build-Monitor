export const id = 238;
export const ids = [238];
export const modules = {
  35979: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Cr
    });
    var pr = tr(1218),
      sr = tr.n(pr),
      Kr = tr(1423);

    function Cr(rr) {
      let {
        owned: Lr,
        total: tr
      } = rr;
      return tr <= 1 ? null : (0, Kr.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: tr
        }, ((rr, tr) => (0, Kr.jsx)("span", {
          className: sr()("TierPip", {
            Filled: tr < Lr
          })
        }, tr)))
      })
    }
  },
  41787: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => Rt
    });
    var pr = tr(72);
    var sr = tr(26),
      Kr = tr(2219),
      Cr = tr(33),
      br = tr(3672),
      kr = tr(1218),
      Sr = tr.n(kr),
      Rr = tr(1669),
      Nr = tr(1317),
      yr = tr(5671),
      qr = tr(1580),
      Br = tr(1678),
      ar = tr(2227),
      er = tr(1595),
      Zr = tr(2207),
      vr = tr(2282),
      wr = tr(205);
    const xr = tr(41792),
      jr = Object.fromEntries(xr.keys().map((rr => [rr.replace(/^\.\/(.*)\.webp$/, "$1"), xr(rr)]))),
      gr = new Set;

    function cr(rr, Lr) {
      const tr = Lr ? rr : `${rr}-uncaught`,
        pr = (0, wr.c)(jr, tr);
      return void 0 !== pr || gr.has(tr) || (gr.add(tr), console.warn(`Containment Breach has no mugshot ${tr}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), pr
    }
    var lr = tr(1423);
    const fr = "containmentBreach",
      ur = "Gold Coin";

    function Hr(rr) {
      let {
        open: Lr,
        onDismiss: tr,
        title: pr,
        className: sr,
        decor: Kr,
        headerExtra: Cr,
        status: br,
        statusRefused: kr = !1,
        children: Rr
      } = rr;
      const Nr = `${sr}Title`;
      return (0, lr.jsx)(yr.d, {
        show: Lr,
        close: tr,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, lr.jsxs)("section", {
          className: Sr()("ContainmentBoardPanel", sr),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Nr,
          children: [Kr && (0, lr.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: Kr
          }), (0, lr.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, lr.jsx)("h2", {
              id: Nr,
              className: "VisuallyHidden",
              children: pr
            }), Cr, (0, lr.jsx)(Br.i, {
              onClick: tr
            })]
          }), (0, lr.jsx)("div", {
            className: "BoardBody",
            children: Rr
          }), void 0 !== br && (0, lr.jsx)("footer", {
            className: Sr()("BoardStatus", {
              Refused: kr
            }),
            children: br
          })]
        })
      })
    }

    function Er(rr) {
      let {
        itemName: Lr
      } = rr;
      return (0, lr.jsx)(ar.b, {
        itemName: Lr,
        amount: 0
      })
    }

    function Yr(rr) {
      let {
        anomalyId: Lr,
        caught: tr
      } = rr;
      const sr = (0, pr.useRef)(null);
      return (0, qr.b)(sr, !tr), (0, lr.jsx)("span", {
        ref: sr,
        className: Sr()("BoardMugshot", {
          Uncaught: !tr
        }),
        children: (0, lr.jsx)("img", {
          src: cr(Lr, tr),
          alt: "",
          draggable: !1
        })
      })
    }

    function Fr(rr) {
      let {
        itemName: Lr,
        amount: tr,
        QS: pr,
        inTile: sr = !1
      } = rr;
      return (0, lr.jsx)(er.i, {
        delayShow: 200,
        hoverOnly: sr,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, lr.jsx)(nr, {
          itemName: Lr,
          amount: tr,
          QS: pr
        }),
        children: (0, lr.jsxs)("span", {
          className: Sr()("BoardChip", {
            Short: void 0 !== pr && pr < tr
          }),
          children: [(0, lr.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, lr.jsx)(Er, {
              itemName: Lr
            })
          }), tr.toLocaleString()]
        })
      })
    }
    const ir = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function nr(rr) {
      var Lr;
      let {
        itemName: tr,
        amount: pr,
        QS: sr
      } = rr;
      const {
        t: Kr
      } = (0, Nr.z)(), Cr = (0, vr.g)("itemInfo", (rr => rr[tr])), {
        lore: br,
        droppedBy: kr
      } = function(rr) {
        if ("string" !== typeof rr) return {
          lore: rr,
          droppedBy: null
        };
        const Lr = ir.exec(rr);
        return null === Lr ? {
          lore: rr,
          droppedBy: null
        } : {
          lore: "" === Lr[1] ? void 0 : Lr[1],
          droppedBy: Lr[2]
        }
      }(null === Cr || void 0 === Cr ? void 0 : Cr.description);
      return (0, lr.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, lr.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, lr.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, lr.jsx)(Er, {
              itemName: tr
            })
          }), (0, lr.jsx)(Zr.c, {
            text: null !== (Lr = null === Cr || void 0 === Cr ? void 0 : Cr.displayName) && void 0 !== Lr ? Lr : tr,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== br || null !== kr) && (0, lr.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== br && (0, lr.jsx)(Zr.c, {
            text: br,
            className: "BoardChipTooltipDescription"
          }), null !== kr && (0, lr.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, lr.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: Kr(`${fr}:chipDroppedBy`)
            }), kr]
          })]
        }), void 0 !== sr && (0, lr.jsxs)("div", {
          className: Sr()("BoardChipTooltipHeld", {
            Short: sr < pr
          }),
          children: [(0, lr.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: Kr(`${fr}:chipYouHave`)
          }), (0, lr.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, lr.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: sr.toLocaleString()
            }), ` / ${pr.toLocaleString()}`]
          }), (0, lr.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, lr.jsx)("span", {
              style: {
                width: (pr > 0 ? 100 * Math.min(1, sr / pr) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function Dr(rr) {
      let {
        icon: Lr,
        name: tr,
        selected: pr,
        locked: sr,
        className: Kr,
        buttonRef: Cr,
        onSelect: br,
        children: kr
      } = rr;
      return (0, lr.jsxs)("button", {
        ref: Cr,
        type: "button",
        className: Sr()("BoardTile", Kr, {
          Selected: pr,
          Locked: sr
        }),
        onClick: br,
        children: [(0, lr.jsx)("span", {
          className: "BoardTileIcon",
          children: Lr
        }), (0, lr.jsx)("span", {
          className: "BoardTileName",
          children: tr
        }), kr]
      })
    }

    function Tr(rr) {
      let {
        icon: Lr,
        name: tr,
        children: pr
      } = rr;
      return (0, lr.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, lr.jsx)("span", {
          className: "BoardDetailIcon",
          children: Lr
        }), (0, lr.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, lr.jsx)("h3", {
            children: tr
          }), (0, lr.jsx)("span", {
            className: "BoardDetailStatus",
            children: pr
          })]
        })]
      })
    }

    function Jr(rr) {
      let {
        coins: Lr,
        children: tr
      } = rr;
      return (0, lr.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, lr.jsx)(Fr, {
          itemName: ur,
          amount: Lr
        }), tr]
      })
    }
    var Wr = tr(40816);
    const Pr = "containmentCodexView";
    class or extends Wr.e {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = rr => {
          this.selectedId = rr, this.emit()
        }
      }
      WN(rr) {
        this.entries = rr.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const Or = {
        codexAnyDifficulty: `${fr}:codexNeedsAny`,
        codexNormalOnly: `${fr}:codexNeedsNormal`,
        codexHardOnly: `${fr}:codexNeedsHard`
      },
      Ar = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      dr = {
        codexContained: `${fr}:codexContainedBadge`,
        codexEncountered: `${fr}:codexEncounteredBadge`,
        codexUnidentified: `${fr}:codexUnidentifiedBadge`
      },
      Ir = ["94%", "81%", "88%", "46%", "72%"];

    function Xr(rr) {
      let {
        entry: Lr
      } = rr;
      const {
        t: tr
      } = (0, Nr.z)();
      return (0, lr.jsx)("span", {
        className: Sr()("BoardBadge", Ar[Lr.codexEntryState]),
        children: tr(dr[Lr.codexEntryState])
      })
    }

    function Mr(rr) {
      const {
        t: Lr
      } = (0, Nr.z)();
      return "codexUnidentified" === rr.codexEntryState ? Lr(`${fr}:codexUnidentifiedName`) : rr.codexEntryName
    }

    function hr(rr) {
      let {
        entry: Lr
      } = rr;
      return "codexUnidentified" === Lr.codexEntryState ? (0, lr.jsx)(Er, {
        itemName: "Book"
      }) : (0, lr.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, lr.jsx)(Yr, {
          anomalyId: Lr.codexEntryId,
          caught: "codexContained" === Lr.codexEntryState
        }), (0, lr.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function mr(rr) {
      let {
        entry: Lr,
        selected: tr,
        onSelect: pr
      } = rr;
      const sr = "codexUnidentified" === Lr.codexEntryState;
      return (0, lr.jsxs)(Dr, {
        icon: (0, lr.jsx)(hr, {
          entry: Lr
        }),
        name: Mr(Lr),
        selected: tr,
        locked: sr,
        className: Sr()("CodexFolder", Ar[Lr.codexEntryState]),
        onSelect: () => {
          pr(Lr.codexEntryId)
        },
        children: [!sr && (0, lr.jsx)(Xr, {
          entry: Lr
        }), sr && (0, lr.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function Gr(rr) {
      let {
        count: Lr
      } = rr;
      const tr = [];
      for (let pr = Math.min(Lr, 25); pr > 0; pr -= 5) tr.push(Math.min(pr, 5));
      return (0, lr.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: tr.map(((rr, Lr) => (0, lr.jsx)("span", {
          className: Sr()("CodexTallyGroup", {
            Gate: 5 === rr
          }),
          children: Array.from({
            length: Math.min(rr, 4)
          }, ((rr, Lr) => (0, lr.jsx)("span", {
            className: "CodexTallyMark"
          }, Lr)))
        }, Lr)))
      })
    }

    function Qr(rr) {
      let {
        contained: Lr,
        total: tr
      } = rr;
      const {
        t: pr
      } = (0, Nr.z)();
      return (0, lr.jsxs)("div", {
        className: "CodexProgress",
        children: [pr(`${fr}:codexProgress`, {
          contained: String(Lr),
          total: String(tr)
        }), (0, lr.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, lr.jsx)("span", {
            style: {
              width: Lr / tr * 100 + "%"
            }
          })
        })]
      })
    }

    function Vr(rr) {
      let {
        entry: Lr,
        fileNumber: tr
      } = rr;
      const {
        t: pr
      } = (0, Nr.z)(), sr = "codexContained" === Lr.codexEntryState;
      return (0, lr.jsx)("section", {
        className: "BoardDetail",
        children: (0, lr.jsxs)("article", {
          className: Sr()("CodexDossier", Ar[Lr.codexEntryState]),
          children: [(0, lr.jsx)("span", {
            className: "CodexFileNumber",
            children: pr(`${fr}:codexFileNumber`, {
              number: String(tr).padStart(3, "0")
            })
          }), (0, lr.jsx)(Tr, {
            icon: (0, lr.jsx)(hr, {
              entry: Lr
            }),
            name: Mr(Lr),
            children: (0, lr.jsx)(Xr, {
              entry: Lr
            })
          }), sr && (0, lr.jsxs)(lr.Fragment, {
            children: [(0, lr.jsx)("p", {
              className: "BoardDescription",
              children: Lr.codexEntryLore
            }), (0, lr.jsxs)("p", {
              className: "CodexTally",
              children: [pr(`${fr}:codexContainments`, {
                count: String(Lr.codexEntryContainedCount)
              }), (0, lr.jsx)(Gr, {
                count: Lr.codexEntryContainedCount
              })]
            }), (0, lr.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: pr(`${fr}:codexContainedBadge`)
            })]
          }), !sr && (0, lr.jsxs)(lr.Fragment, {
            children: [(0, lr.jsxs)("div", {
              className: "CodexRedaction",
              children: [Ir.map((rr => (0, lr.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: rr
                }
              }, rr))), (0, lr.jsx)("p", {
                className: "CodexRedacted",
                children: pr(`${fr}:codexRedacted`)
              })]
            }), "" !== Lr.codexEntryHint && (0, lr.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, lr.jsx)("h4", {
                children: pr(`${fr}:codexHintLabel`)
              }), (0, lr.jsx)("p", {
                children: Lr.codexEntryHint
              })]
            }), (0, lr.jsx)("p", {
              className: "CodexClearance",
              children: pr(Or[Lr.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function zr(rr) {
      let {
        controller: Lr
      } = rr;
      const tr = (0, Rr.g)(Pr, Lr.getSnapshot()),
        {
          t: pr
        } = (0, Nr.z)();
      if (0 === tr.entries.length) return null;
      const sr = tr.entries.find((rr => rr.codexEntryId === tr.selectedId)),
        Kr = tr.entries.filter((rr => "codexContained" === rr.codexEntryState)).length,
        Cr = tr.entries.map((rr => rr.codexEntryId)).sort().indexOf(sr.codexEntryId) + 1;
      return (0, lr.jsxs)(Hr, {
        open: tr.open,
        onDismiss: Lr.dismiss,
        title: pr(`${fr}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, lr.jsx)(Qr, {
          contained: Kr,
          total: tr.entries.length
        }),
        children: [(0, lr.jsx)("div", {
          className: "BoardTiles",
          children: tr.entries.map((rr => (0, lr.jsx)(mr, {
            entry: rr,
            selected: rr === sr,
            onSelect: Lr.select
          }, rr.codexEntryId)))
        }), (0, lr.jsx)(Vr, {
          entry: sr,
          fileNumber: Cr
        })]
      })
    }
    var Ur = tr(388),
      rL = tr(35979);
    class LL extends Wr.e {
      constructor(rr, Lr, tr, pr, sr, Kr) {
        super(rr, Lr, tr), this.pacer = pr, this.command = sr, this.predict = Kr, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribePacer = void 0, this.select = rr => {
          this.selectedId = rr, this.emit()
        }, this.act = (rr, Lr) => {
          if (!this.open || null === this.board || !this.pacer.send(`${this.command} ${rr} ${Lr}`, this.rollBack)) return;
          const tr = this.predict(this.board, rr, Lr);
          null !== tr && (this.board = tr.board, this.notice = tr.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribePacer = pr.subscribe((() => {
          this.emit()
        }))
      }
      WN(rr) {
        const Lr = this.messageOpens(rr);
        if (Lr && this.open) return this.board === this.confirmed && (this.board = rr), this.confirmed = rr, void this.emit();
        if (this.board = rr, this.confirmed = rr, this.pacer.onReply(), Lr) return this.notice = null, this.selectedId = this.openingSelection(rr), void this.show();
        const tr = this.messageNotice(rr);
        null !== tr && (this.notice = tr), this.emit()
      }
      dispose() {
        this.unsubscribePacer(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function tL(rr, Lr) {
      return rr.loadoutCoins >= Lr.loadoutCostCoins && Lr.loadoutCostParts.every((Lr => function(rr, Lr) {
        return pL(rr, Lr).loadoutHeldPartAmount
      }(rr, Lr.loadoutPartCurrency) >= Lr.loadoutPartAmount))
    }

    function pL(rr, Lr) {
      return rr.loadoutHeldParts.find((rr => rr.loadoutHeldPartCurrency === Lr))
    }

    function sL(rr, Lr) {
      return rr.loadoutSlots.find((rr => rr.loadoutSlotKind === Lr))
    }

    function KL(rr) {
      return rr.loadoutPerks.filter((rr => rr.loadoutPerkEquipped)).length >= rr.loadoutMaxPerks
    }

    function CL(rr, Lr, tr) {
      for (const sr of rr.loadoutSlots) {
        const pr = sr.loadoutSlotOptions.find((rr => rr.loadoutOptionId === tr));
        if (pr) return "loadoutArmour" === sr.loadoutSlotKind ? kL(rr, sr, pr, Lr) : bL(rr, sr, pr, Lr)
      }
      const pr = rr.loadoutPerks.find((rr => rr.loadoutPerkId === tr));
      return pr ? function(rr, Lr, tr) {
        const pr = Lr.loadoutPerkOwned,
          sr = Lr.loadoutPerkEquipped,
          Kr = Lr.loadoutPerkName,
          Cr = KL(rr);
        if ("loadoutUnlock" === tr) {
          if (pr || !tL(rr, Lr.loadoutPerkCost)) return null;
          const tr = {
            ...Lr,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !Cr
          };
          return {
            board: RL(NL(rr, Lr.loadoutPerkCost), tr),
            notice: yL(Cr ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", Kr)
          }
        }
        if ("loadoutUpgrade" === tr || !pr || "loadoutEquip" === tr === sr || !sr && Cr) return null;
        return {
          board: RL(rr, {
            ...Lr,
            loadoutPerkEquipped: !sr
          }),
          notice: yL(sr ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", Kr)
        }
      }(rr, pr, Lr) : null
    }

    function bL(rr, Lr, tr, pr) {
      const sr = tr.loadoutOptionOwnedTier,
        Kr = tr.loadoutOptionName;
      if ("loadoutEquip" === pr) return 0 === sr ? null : {
        board: SL(rr, Lr, tr.loadoutOptionId, null),
        notice: yL("loadoutNoticeEquipped", Kr)
      };
      const Cr = "loadoutUnlock" === pr;
      if (Cr && 0 !== sr || "loadoutUpgrade" === pr && (0 === sr || sr >= tr.loadoutOptionTiers.length) || "loadoutUnequip" === pr) return null;
      const br = tr.loadoutOptionTiers[sr].loadoutTierCost;
      if (!tL(rr, br)) return null;
      const kr = {
          ...tr,
          loadoutOptionOwnedTier: sr + 1
        },
        Sr = Cr ? tr.loadoutOptionId : Lr.loadoutSlotEquippedId;
      return {
        board: SL(NL(rr, br), Lr, Sr, kr),
        notice: Cr ? yL("loadoutNoticeUnlocked", Kr) : yL("loadoutNoticeUpgraded", Kr, sr + 1)
      }
    }

    function kL(rr, Lr, tr, pr) {
      const sr = tr.loadoutOptionOwnedTier > 0,
        Kr = tr.loadoutOptionName;
      if ("loadoutEquip" === pr && sr) return {
        board: SL(rr, Lr, tr.loadoutOptionId, null),
        notice: yL("loadoutNoticeEquipped", Kr)
      };
      const Cr = tr.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== pr || sr || !tL(rr, Cr) ? null : {
        board: SL(NL(rr, Cr), Lr, tr.loadoutOptionId, {
          ...tr,
          loadoutOptionOwnedTier: 1
        }),
        notice: yL("loadoutNoticeUnlocked", Kr)
      }
    }

    function SL(rr, Lr, tr, pr) {
      const sr = {
        ...Lr,
        loadoutSlotEquippedId: tr,
        loadoutSlotOptions: Lr.loadoutSlotOptions.map((rr => null !== pr && rr.loadoutOptionId === pr.loadoutOptionId ? pr : rr))
      };
      return {
        ...rr,
        loadoutSlots: rr.loadoutSlots.map((rr => rr === Lr ? sr : rr))
      }
    }

    function RL(rr, Lr) {
      return {
        ...rr,
        loadoutPerks: rr.loadoutPerks.map((rr => rr.loadoutPerkId === Lr.loadoutPerkId ? Lr : rr))
      }
    }

    function NL(rr, Lr) {
      return {
        ...rr,
        loadoutCoins: rr.loadoutCoins - Lr.loadoutCostCoins,
        loadoutHeldParts: rr.loadoutHeldParts.map((rr => {
          const tr = Lr.loadoutCostParts.find((Lr => Lr.loadoutPartCurrency === rr.loadoutHeldPartCurrency));
          return tr ? {
            ...rr,
            loadoutHeldPartAmount: rr.loadoutHeldPartAmount - tr.loadoutPartAmount
          } : rr
        }))
      }
    }

    function yL(rr, Lr) {
      return {
        loadoutNoticeKey: rr,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: Lr,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const qL = "containmentLoadoutView";
    class BL extends LL {
      constructor(rr, Lr, tr, pr) {
        super(rr, Lr, tr, pr, "loadout", CL), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = rr => {
          this.slot = rr, this.selectedId = aL(this.board, rr), this.emit()
        }
      }
      messageOpens(rr) {
        return rr.loadoutMessageOpens
      }
      messageNotice(rr) {
        return rr.loadoutNotice
      }
      openingSelection(rr) {
        return aL(rr, this.slot)
      }
      buildSnapshot() {
        return {
          open: this.open,
          loadout: this.board,
          slot: this.slot,
          selectedId: this.selectedId,
          pending: this.pacer.isPending(),
          notice: this.notice
        }
      }
    }

    function aL(rr, Lr) {
      if ("loadoutPerks" === Lr) {
        var tr;
        const Lr = rr.loadoutPerks;
        return (null !== (tr = Lr.find((rr => rr.loadoutPerkEquipped))) && void 0 !== tr ? tr : Lr[0]).loadoutPerkId
      }
      return sL(rr, Lr).loadoutSlotEquippedId
    }
    const eL = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var ZL = tr(39067),
      vL = tr(1415);
    const wL = {
        loadoutPrimary: `${fr}:loadoutSlotPrimary`,
        loadoutSecondary: `${fr}:loadoutSlotSecondary`,
        loadoutOffensive: `${fr}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${fr}:loadoutSlotSelfHelp`,
        loadoutArmour: `${fr}:loadoutSlotArmour`,
        loadoutPerks: `${fr}:loadoutSlotPerks`
      },
      xL = {
        section: "right",
        iq: "bottom",
        act: "top"
      },
      jL = (0, pr.createContext)({
        step: null,
        targetRef: () => {}
      });

    function gL() {
      const {
        step: rr,
        targetRef: Lr
      } = (0, pr.useContext)(jL);
      return (tr, pr) => (null === rr || void 0 === rr ? void 0 : rr.kind) === tr && rr.id === pr ? Lr : void 0
    }

    function cL(rr, Lr) {
      const tr = Lr.loadoutTargetId;
      if ("loadoutPerks" === Lr.loadoutTargetSection) {
        const Lr = rr.loadoutPerks.find((rr => rr.loadoutPerkId === tr));
        return {
          name: Lr.loadoutPerkName,
          owned: Lr.loadoutPerkOwned,
          equipped: Lr.loadoutPerkEquipped
        }
      }
      const pr = sL(rr, Lr.loadoutTargetSection),
        sr = pr.loadoutSlotOptions.find((rr => rr.loadoutOptionId === tr));
      return {
        name: sr.loadoutOptionName,
        owned: sr.loadoutOptionOwnedTier > 0,
        equipped: pr.loadoutSlotEquippedId === tr
      }
    }

    function lL(rr, Lr, tr, pr) {
      const [sr, Kr] = rr(`${fr}:${Lr}`, {
        [tr]: "\x01"
      }).split("\x01");
      return (0, lr.jsxs)(lr.Fragment, {
        children: [sr, (0, lr.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: pr
        }), Kr]
      })
    }

    function fL(rr) {
      let {
        view: Lr,
        onDismiss: tr,
        children: sr
      } = rr;
      const {
        t: Kr
      } = (0, Nr.z)(), Cr = Lr.loadout, br = Lr.open ? Cr.loadoutWalkthrough.map((rr => ({
        target: rr,
        info: cL(Cr, rr)
      }))).find((rr => {
        let {
          info: Lr
        } = rr;
        return !Lr.equipped
      })) : void 0;
      let kr = null,
        Sr = null;
      if (void 0 !== br) {
        const {
          target: rr,
          info: tr
        } = br;
        Lr.slot !== rr.loadoutTargetSection ? (kr = {
          kind: "section",
          id: rr.loadoutTargetSection
        }, Sr = lL(Kr, "loadoutWalkthroughSection", "section", Kr(wL[rr.loadoutTargetSection]))) : Lr.selectedId !== rr.loadoutTargetId ? (kr = {
          kind: "iq",
          id: rr.loadoutTargetId
        }, Sr = lL(Kr, "loadoutWalkthroughPick", "name", tr.name)) : (kr = {
          kind: "act",
          id: rr.loadoutTargetId
        }, Sr = lL(Kr, tr.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", tr.name))
      }
      const Rr = null === kr ? null : function(rr) {
          return `${rr.kind}:${rr.id}`
        }(kr),
        [yr, qr] = (0, pr.useState)(null),
        Br = (0, pr.useCallback)((rr => {
          qr((Lr => null !== rr ? {
            key: Rr,
            node: rr
          } : (null === Lr || void 0 === Lr ? void 0 : Lr.key) === Rr ? null : Lr))
        }), [Rr]),
        ar = null !== Rr && (null === yr || void 0 === yr ? void 0 : yr.key) === Rr ? yr.node : null;
      return (0, lr.jsxs)(jL.Provider, {
        value: {
          step: kr,
          targetRef: Br
        },
        children: [sr, null !== kr && null !== ar && (0, lr.jsx)(uL, {
          target: ar,
          placement: xL[kr.kind],
          onDismiss: tr,
          children: Sr
        }, Rr)]
      })
    }

    function uL(rr) {
      let {
        target: Lr,
        placement: tr,
        onDismiss: sr,
        children: Kr
      } = rr;
      const {
        t: Cr
      } = (0, Nr.z)(), br = (0, pr.useRef)(Lr);
      return br.current = Lr, (0, vL.u)("popup", br, sr), (0, lr.jsxs)(ZL.h, {
        target: Lr,
        placement: tr,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, lr.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, lr.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: eL,
            alt: "",
            draggable: !1
          }), (0, lr.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: Cr(`${fr}:operatorName`)
          }), (0, lr.jsx)(Br.i, {
            onClick: sr,
            ariaLabel: Cr(`${fr}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, lr.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: Kr
        })]
      })
    }
    const HL = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function EL(rr) {
      let {
        cost: Lr,
        loadout: tr
      } = rr;
      const {
        t: pr
      } = (0, Nr.z)();
      return Lr.loadoutCostCoins <= 0 && 0 === Lr.loadoutCostParts.length ? (0, lr.jsx)("span", {
        className: "LoadoutCost",
        children: pr(`${fr}:loadoutFree`)
      }) : (0, lr.jsxs)("span", {
        className: "LoadoutCost",
        children: [Lr.loadoutCostCoins > 0 && (0, lr.jsx)(Fr, {
          itemName: ur,
          amount: Lr.loadoutCostCoins,
          QS: tr.loadoutCoins
        }), Lr.loadoutCostParts.map((rr => {
          const Lr = pL(tr, rr.loadoutPartCurrency);
          return (0, lr.jsx)(Fr, {
            itemName: Lr.loadoutHeldPartItem,
            amount: rr.loadoutPartAmount,
            QS: Lr.loadoutHeldPartAmount
          }, rr.loadoutPartCurrency)
        }))]
      })
    }
    const YL = {
      loadoutStatFireRate: `${fr}:loadoutUnitPerMinute`,
      loadoutStatReload: `${fr}:loadoutUnitSeconds`,
      loadoutStatResupply: `${fr}:loadoutUnitSeconds`
    };

    function FL(rr) {
      return "loadoutStatPotency" === rr.loadoutStatKind ? (0, Ur.X)(rr.loadoutStatValue) : String(rr.loadoutStatValue)
    }

    function iL(rr) {
      var Lr;
      let {
        option: tr
      } = rr;
      const {
        t: pr
      } = (0, Nr.z)(), sr = tr.loadoutOptionTiers, Kr = null === (Lr = sr[0]) || void 0 === Lr ? void 0 : Lr.loadoutTierStats.map((rr => rr.loadoutStatKind));
      if (!Kr || 0 === Kr.length) return null;
      const Cr = tr.loadoutOptionOwnedTier,
        br = (rr, Lr) => {
          var tr;
          return null === (tr = sr[rr]) || void 0 === tr ? void 0 : tr.loadoutTierStats.find((rr => rr.loadoutStatKind === Lr))
        };
      return (0, lr.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, lr.jsx)("thead", {
          children: (0, lr.jsxs)("tr", {
            children: [(0, lr.jsx)("th", {}), sr.map(((rr, Lr) => (0, lr.jsx)("th", {
              className: Sr()({
                Current: Lr + 1 === Cr,
                Next: Lr === Cr
              }),
              children: pr(`${fr}:loadoutTier`, {
                tier: (0, Ur.X)(Lr + 1)
              })
            }, Lr)))]
          })
        }), (0, lr.jsx)("tbody", {
          children: Kr.map((rr => {
            const Lr = YL[rr];
            return (0, lr.jsxs)("tr", {
              children: [(0, lr.jsxs)("th", {
                scope: "row",
                children: [pr(`${fr}:${rr}`), Lr && (0, lr.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: pr(Lr)
                })]
              }), sr.map(((Lr, tr) => {
                const pr = br(tr, rr),
                  sr = tr > 0 ? br(tr - 1, rr) : void 0,
                  Kr = pr && sr ? pr.loadoutStatValue - sr.loadoutStatValue : 0,
                  kr = HL.has(rr) ? Kr < 0 : Kr > 0,
                  Rr = tr === Cr;
                return (0, lr.jsxs)("td", {
                  className: Sr()({
                    Current: tr + 1 === Cr,
                    Next: Rr,
                    Gain: kr,
                    Owned: tr < Cr
                  }),
                  children: [Rr && kr && (0, lr.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: Kr < 0 ? "\u25bc" : "\u25b2"
                  }), pr ? FL(pr) : "-"]
                }, tr)
              }))]
            }, rr)
          }))
        })]
      })
    }

    function nL(rr) {
      let {
        view: Lr,
        controller: tr,
        slot: pr,
        option: sr
      } = rr;
      const {
        t: Kr
      } = (0, Nr.z)(), Cr = Lr.loadout, br = sr.loadoutOptionOwnedTier, kr = sr.loadoutOptionTiers.length, Sr = pr.loadoutSlotEquippedId === sr.loadoutOptionId, Rr = br < kr ? sr.loadoutOptionTiers[br].loadoutTierCost : null, yr = null !== Rr && tL(Cr, Rr), qr = sr.loadoutOptionId, ar = gL();
      return (0, lr.jsxs)(lr.Fragment, {
        children: [(0, lr.jsx)(TL, {
          icon: sr.loadoutOptionIcon,
          name: sr.loadoutOptionName,
          status: 0 === br ? Kr(`${fr}:loadoutLocked`) : kr > 1 ? Kr(`${fr}:loadoutTier`, {
            tier: (0, Ur.X)(br)
          }) : null,
          locked: 0 === br,
          equipped: Sr
        }), (0, lr.jsx)("p", {
          className: "BoardDescription",
          children: sr.loadoutOptionDescription
        }), (0, lr.jsx)(iL, {
          option: sr
        }), (0, lr.jsxs)("div", {
          ref: ar("act", qr),
          className: "BoardActions",
          children: [null !== Rr && (0, lr.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, lr.jsx)(EL, {
              cost: Rr,
              loadout: Cr
            }), (0, lr.jsx)(Br.j, {
              disabled: !yr || Lr.pending,
              onClick: () => {
                tr.act(0 === br ? "loadoutUnlock" : "loadoutUpgrade", qr)
              },
              children: 0 === br ? Kr(`${fr}:loadoutUnlock`) : Kr(`${fr}:loadoutUpgrade`, {
                tier: (0, Ur.X)(br + 1)
              })
            })]
          }), null === Rr && kr > 1 && (0, lr.jsx)("span", {
            className: "BoardHint",
            children: Kr(`${fr}:loadoutMaxed`)
          }), br > 0 && !Sr && (0, lr.jsx)(Br.d, {
            disabled: Lr.pending,
            onClick: () => {
              tr.act("loadoutEquip", qr)
            },
            children: Kr(`${fr}:loadoutEquip`)
          })]
        })]
      })
    }

    function DL(rr) {
      let {
        view: Lr,
        controller: tr,
        perk: pr
      } = rr;
      const {
        t: sr
      } = (0, Nr.z)(), Kr = Lr.loadout, Cr = KL(Kr), br = pr.loadoutPerkId, kr = gL();
      return (0, lr.jsxs)(lr.Fragment, {
        children: [(0, lr.jsx)(TL, {
          icon: pr.loadoutPerkIcon,
          name: pr.loadoutPerkName,
          status: pr.loadoutPerkOwned ? null : sr(`${fr}:loadoutLocked`),
          locked: !pr.loadoutPerkOwned,
          equipped: pr.loadoutPerkEquipped
        }), (0, lr.jsx)("p", {
          className: "BoardDescription",
          children: pr.loadoutPerkDescription
        }), (0, lr.jsxs)("div", {
          ref: kr("act", br),
          className: "BoardActions",
          children: [!pr.loadoutPerkOwned && (0, lr.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, lr.jsx)(EL, {
              cost: pr.loadoutPerkCost,
              loadout: Kr
            }), (0, lr.jsx)(Br.j, {
              disabled: !tL(Kr, pr.loadoutPerkCost) || Lr.pending,
              onClick: () => {
                tr.act("loadoutUnlock", br)
              },
              children: sr(`${fr}:loadoutUnlock`)
            })]
          }), pr.loadoutPerkOwned && !pr.loadoutPerkEquipped && (0, lr.jsx)(Br.d, {
            disabled: Cr || Lr.pending,
            onClick: () => {
              tr.act("loadoutEquip", br)
            },
            children: sr(`${fr}:loadoutEquip`)
          }), pr.loadoutPerkOwned && !pr.loadoutPerkEquipped && Cr && (0, lr.jsx)("span", {
            className: "BoardHint",
            children: sr(`${fr}:loadoutSocketsFullHint`)
          }), pr.loadoutPerkEquipped && (0, lr.jsx)(Br.I, {
            disabled: Lr.pending,
            onClick: () => {
              tr.act("loadoutUnequip", br)
            },
            children: sr(`${fr}:loadoutUnequip`)
          })]
        })]
      })
    }

    function TL(rr) {
      let {
        icon: Lr,
        name: tr,
        status: pr,
        locked: sr,
        equipped: Kr
      } = rr;
      const {
        t: Cr
      } = (0, Nr.z)();
      return (0, lr.jsxs)(Tr, {
        icon: (0, lr.jsx)(Er, {
          itemName: Lr
        }),
        name: tr,
        children: [null !== pr && (0, lr.jsx)("span", {
          className: Sr()("LoadoutStatusText", {
            Locked: sr
          }),
          children: pr
        }), Kr && (0, lr.jsx)("span", {
          className: "BoardBadge",
          children: Cr(`${fr}:loadoutEquippedBadge`)
        })]
      })
    }

    function JL(rr) {
      let {
        view: Lr,
        controller: tr
      } = rr;
      const pr = Lr.loadout;
      if ("loadoutPerks" === Lr.slot) {
        const rr = pr.loadoutPerks.find((rr => rr.loadoutPerkId === Lr.selectedId));
        return (0, lr.jsx)("section", {
          className: "BoardDetail",
          children: rr && (0, lr.jsx)(DL, {
            view: Lr,
            controller: tr,
            perk: rr
          })
        })
      }
      const sr = sL(pr, Lr.slot),
        Kr = sr.loadoutSlotOptions.find((rr => rr.loadoutOptionId === Lr.selectedId));
      return (0, lr.jsx)("section", {
        className: "BoardDetail",
        children: Kr && (0, lr.jsx)(nL, {
          view: Lr,
          controller: tr,
          slot: sr,
          option: Kr
        })
      })
    }

    function WL(rr) {
      let {
        view: Lr,
        controller: tr
      } = rr;
      const {
        t: pr
      } = (0, Nr.z)(), sr = Lr.loadout, Kr = gL();
      return (0, lr.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": pr(`${fr}:loadoutKit`),
        children: [sr.loadoutSlots.map((rr => {
          const sr = rr.loadoutSlotOptions.find((Lr => Lr.loadoutOptionId === rr.loadoutSlotEquippedId));
          return (0, lr.jsxs)("button", {
            ref: Kr("section", rr.loadoutSlotKind),
            type: "button",
            className: Sr()("LoadoutKitSlot", {
              Selected: Lr.slot === rr.loadoutSlotKind
            }),
            onClick: () => {
              tr.selectSlot(rr.loadoutSlotKind)
            },
            children: [(0, lr.jsx)("span", {
              className: "LoadoutKitIcon",
              children: sr && (0, lr.jsx)(Er, {
                itemName: sr.loadoutOptionIcon
              })
            }), (0, lr.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, lr.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, lr.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: pr(wL[rr.loadoutSlotKind])
                }), sr && (0, lr.jsx)(rL.d, {
                  owned: sr.loadoutOptionOwnedTier,
                  total: sr.loadoutOptionTiers.length
                })]
              }), (0, lr.jsx)("span", {
                className: "LoadoutKitName",
                children: null === sr || void 0 === sr ? void 0 : sr.loadoutOptionName
              })]
            })]
          }, rr.loadoutSlotKind)
        })), (0, lr.jsx)(PL, {
          view: Lr,
          controller: tr
        })]
      })
    }

    function PL(rr) {
      let {
        view: Lr,
        controller: tr
      } = rr;
      const {
        t: pr
      } = (0, Nr.z)(), sr = Lr.loadout, Kr = sr.loadoutPerks.filter((rr => rr.loadoutPerkEquipped)), Cr = gL();
      return (0, lr.jsxs)("button", {
        ref: Cr("section", "loadoutPerks"),
        type: "button",
        className: Sr()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === Lr.slot
        }),
        onClick: () => {
          tr.selectSlot("loadoutPerks")
        },
        children: [(0, lr.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, lr.jsx)("span", {
            className: "LoadoutKitLabel",
            children: pr(wL.loadoutPerks)
          }), (0, lr.jsx)("span", {
            className: "LoadoutPerkCount",
            children: pr(`${fr}:loadoutPerkCount`, {
              equipped: String(Kr.length),
              max: String(sr.loadoutMaxPerks)
            })
          })]
        }), (0, lr.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: sr.loadoutMaxPerks
          }, ((rr, Lr) => {
            const tr = Kr[Lr];
            return (0, lr.jsxs)("span", {
              className: Sr()("LoadoutSocket", {
                Filled: tr,
                Empty: !tr
              }),
              children: [(0, lr.jsx)("span", {
                className: "LoadoutSocketWell",
                children: tr && (0, lr.jsx)(Er, {
                  itemName: tr.loadoutPerkIcon
                })
              }), (0, lr.jsx)("span", {
                className: "LoadoutSocketName",
                children: tr ? tr.loadoutPerkName : pr(`${fr}:loadoutPerkSocketEmpty`)
              })]
            }, Lr)
          }))
        })]
      })
    }

    function oL(rr) {
      let {
        icon: Lr,
        name: tr,
        selected: pr,
        equipped: sr,
        locked: Kr,
        ownedTier: Cr,
        tiers: br,
        buttonRef: kr,
        onSelect: Sr
      } = rr;
      const {
        t: Rr
      } = (0, Nr.z)();
      return (0, lr.jsxs)(Dr, {
        icon: (0, lr.jsx)(Er, {
          itemName: Lr
        }),
        name: tr,
        selected: pr,
        locked: Kr,
        buttonRef: kr,
        onSelect: Sr,
        children: [sr && (0, lr.jsx)("span", {
          className: "BoardBadge",
          children: Rr(`${fr}:loadoutEquippedBadge`)
        }), Kr && (0, lr.jsx)("span", {
          className: "BoardBadge Muted",
          children: Rr(`${fr}:loadoutLocked`)
        }), !Kr && (0, lr.jsx)(rL.d, {
          owned: Cr,
          total: br
        })]
      })
    }

    function OL(rr) {
      let {
        view: Lr,
        controller: tr
      } = rr;
      const pr = Lr.loadout,
        sr = gL();
      if ("loadoutPerks" === Lr.slot) return (0, lr.jsx)("div", {
        className: "BoardTiles",
        children: pr.loadoutPerks.map((rr => (0, lr.jsx)(oL, {
          icon: rr.loadoutPerkIcon,
          name: rr.loadoutPerkName,
          selected: Lr.selectedId === rr.loadoutPerkId,
          equipped: rr.loadoutPerkEquipped,
          locked: !rr.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: sr("iq", rr.loadoutPerkId),
          onSelect: () => {
            tr.select(rr.loadoutPerkId)
          }
        }, rr.loadoutPerkId)))
      });
      const Kr = sL(pr, Lr.slot);
      return (0, lr.jsx)("div", {
        className: "BoardTiles",
        children: Kr.loadoutSlotOptions.map((rr => (0, lr.jsx)(oL, {
          icon: rr.loadoutOptionIcon,
          name: rr.loadoutOptionName,
          selected: Lr.selectedId === rr.loadoutOptionId,
          equipped: Kr.loadoutSlotEquippedId === rr.loadoutOptionId,
          locked: 0 === rr.loadoutOptionOwnedTier,
          ownedTier: rr.loadoutOptionOwnedTier,
          tiers: rr.loadoutOptionTiers.length,
          buttonRef: sr("iq", rr.loadoutOptionId),
          onSelect: () => {
            tr.select(rr.loadoutOptionId)
          }
        }, rr.loadoutOptionId)))
      })
    }

    function AL(rr) {
      let {
        loadout: Lr
      } = rr;
      return (0, lr.jsx)(Jr, {
        coins: Lr.loadoutCoins,
        children: Lr.loadoutHeldParts.filter((rr => rr.loadoutHeldPartAmount > 0)).map((rr => (0, lr.jsx)(Fr, {
          itemName: rr.loadoutHeldPartItem,
          amount: rr.loadoutHeldPartAmount
        }, rr.loadoutHeldPartCurrency)))
      })
    }

    function dL(rr) {
      let {
        controller: Lr
      } = rr;
      const tr = (0, Rr.g)(qL, Lr.getSnapshot()),
        {
          t: pr
        } = (0, Nr.z)();
      if (null === tr.loadout) return null;
      const sr = tr.notice;
      return (0, lr.jsx)(fL, {
        view: tr,
        onDismiss: Lr.dismiss,
        children: (0, lr.jsxs)(Hr, {
          open: tr.open,
          onDismiss: Lr.dismiss,
          title: pr(`${fr}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, lr.jsx)(AL, {
            loadout: tr.loadout
          }),
          statusRefused: null === sr || void 0 === sr ? void 0 : sr.loadoutNoticeRefused,
          status: (0, lr.jsxs)(lr.Fragment, {
            children: [(0, lr.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: pr(`${fr}:loadoutRadioBadge`)
            }), null !== sr && pr(`${fr}:${sr.loadoutNoticeKey}`, {
              name: sr.loadoutNoticeName,
              tier: (0, Ur.X)(sr.loadoutNoticeTier),
              max: String(tr.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, lr.jsx)(WL, {
            view: tr,
            controller: Lr
          }), (0, lr.jsx)(OL, {
            view: tr,
            controller: Lr
          }), (0, lr.jsx)(JL, {
            view: tr,
            controller: Lr
          })]
        })
      })
    }

    function IL(rr, Lr, tr) {
      const pr = rr.locatorEntries.find((rr => rr.locatorEntryId === tr));
      if (!pr) return null;
      const sr = pr.locatorEntryName;
      if ("locatorDisarm" === Lr) return pr.locatorEntryArmed ? {
        board: XL(rr, null),
        notice: ML("locatorNoticeDisarmed", sr)
      } : null;
      if ("locatorArm" === Lr) return pr.locatorEntryOwned && !pr.locatorEntryArmed ? {
        board: XL(rr, tr),
        notice: ML("locatorNoticeArmed", sr)
      } : null;
      if (pr.locatorEntryOwned || rr.locatorCoins < pr.locatorEntryPrice) return null;
      const Kr = XL({
        ...rr,
        locatorCoins: rr.locatorCoins - pr.locatorEntryPrice
      }, tr);
      return {
        board: {
          ...Kr,
          locatorEntries: Kr.locatorEntries.map((rr => rr.locatorEntryId === tr ? {
            ...rr,
            locatorEntryOwned: !0
          } : rr))
        },
        notice: ML("locatorNoticeBought", sr)
      }
    }

    function XL(rr, Lr) {
      return {
        ...rr,
        locatorEntries: rr.locatorEntries.map((rr => {
          const tr = rr.locatorEntryId === Lr;
          return rr.locatorEntryArmed === tr ? rr : {
            ...rr,
            locatorEntryArmed: tr
          }
        }))
      }
    }

    function ML(rr, Lr) {
      return {
        locatorNoticeKey: rr,
        locatorNoticeRefused: !1,
        locatorNoticeName: Lr
      }
    }
    const hL = "containmentLocatorView";
    class mL extends LL {
      constructor(rr, Lr, tr, pr) {
        super(rr, Lr, tr, pr, "locator", IL), this.snapshot = this.buildSnapshot()
      }
      messageOpens(rr) {
        return rr.locatorMessageOpens
      }
      messageNotice(rr) {
        return rr.locatorNotice
      }
      openingSelection(rr) {
        var Lr;
        const tr = rr.locatorEntries;
        return (null !== (Lr = tr.find((rr => rr.locatorEntryArmed))) && void 0 !== Lr ? Lr : tr[0]).locatorEntryId
      }
      buildSnapshot() {
        return {
          open: this.open,
          locators: this.board,
          selectedId: this.selectedId,
          pending: this.pacer.isPending(),
          notice: this.notice
        }
      }
    }
    const GL = {
        locatorContained: `${fr}:locatorFlavourContained`,
        locatorEncountered: `${fr}:locatorFlavourEncountered`,
        locatorUnseen: `${fr}:locatorFlavourUnseen`
      },
      QL = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${fr}:locatorAttunedNormal`,
        codexHardOnly: `${fr}:locatorAttunedHard`
      };

    function VL() {
      return (0, lr.jsx)(lr.Fragment, {
        children: Array.from({
          length: 5
        }, ((rr, Lr) => (0, lr.jsx)("span", {
          className: "LocatorFly",
          children: (0, lr.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, Lr)))
      })
    }

    function zL(rr) {
      let {
        entry: Lr
      } = rr;
      const {
        t: tr
      } = (0, Nr.z)();
      return Lr.locatorEntryArmed ? (0, lr.jsx)("span", {
        className: "BoardBadge Armed",
        children: tr(`${fr}:locatorArmedBadge`)
      }) : Lr.locatorEntryOwned ? (0, lr.jsx)("span", {
        className: "BoardBadge",
        children: tr(`${fr}:locatorOwnedBadge`)
      }) : null
    }

    function UL(rr) {
      let {
        entry: Lr,
        coins: tr,
        inTile: pr = !1
      } = rr;
      return (0, lr.jsx)(Fr, {
        itemName: ur,
        amount: Lr.locatorEntryPrice,
        QS: tr,
        inTile: pr
      })
    }

    function rt(rr) {
      let {
        view: Lr,
        controller: tr,
        entry: pr
      } = rr;
      const {
        t: sr
      } = (0, Nr.z)(), Kr = pr.locatorEntryId, Cr = Lr.locators.locatorEntries.find((rr => rr.locatorEntryArmed && rr !== pr));
      return (0, lr.jsxs)("div", {
        className: "BoardActions",
        children: [pr.locatorEntryArmed && (0, lr.jsx)(Br.I, {
          disabled: Lr.pending,
          onClick: () => {
            tr.act("locatorDisarm", Kr)
          },
          children: sr(`${fr}:locatorDisarm`)
        }), pr.locatorEntryOwned && !pr.locatorEntryArmed && (0, lr.jsx)(Br.d, {
          disabled: Lr.pending,
          onClick: () => {
            tr.act("locatorArm", Kr)
          },
          children: sr(`${fr}:locatorArm`)
        }), !pr.locatorEntryOwned && (0, lr.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, lr.jsx)(UL, {
            entry: pr,
            coins: Lr.locators.locatorCoins
          }), (0, lr.jsx)(Br.j, {
            disabled: Lr.locators.locatorCoins < pr.locatorEntryPrice || Lr.pending,
            onClick: () => {
              tr.act("locatorBuy", Kr)
            },
            children: sr(`${fr}:locatorBuy`)
          })]
        }), Cr && !pr.locatorEntryArmed && (0, lr.jsx)("span", {
          className: "BoardHint",
          children: sr(`${fr}:locatorReplacesHint`, {
            name: Cr.locatorEntryName
          })
        })]
      })
    }

    function Lt(rr) {
      let {
        entry: Lr
      } = rr;
      return "locatorUnseen" === Lr.locatorEntryStanding ? (0, lr.jsx)(Er, {
        itemName: "Compass"
      }) : (0, lr.jsx)(Yr, {
        anomalyId: Lr.locatorEntryId,
        caught: "locatorContained" === Lr.locatorEntryStanding
      })
    }

    function tt(rr) {
      let {
        view: Lr,
        controller: tr,
        entry: pr
      } = rr;
      const {
        t: sr
      } = (0, Nr.z)(), Kr = QL[pr.locatorEntryDifficulty];
      return (0, lr.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, lr.jsxs)("div", {
          className: Sr()("LocatorLabel", {
            Armed: pr.locatorEntryArmed
          }),
          children: [(0, lr.jsx)(Tr, {
            icon: (0, lr.jsx)(Lt, {
              entry: pr
            }),
            name: sr(`${fr}:locatorName`, {
              name: pr.locatorEntryName
            }),
            children: (0, lr.jsx)(zL, {
              entry: pr
            })
          }), (0, lr.jsx)("p", {
            className: "BoardDescription",
            children: sr(pr.locatorEntryArmed ? `${fr}:locatorFlavourArmed` : GL[pr.locatorEntryStanding])
          }), null !== Kr && (0, lr.jsx)("p", {
            className: "LocatorAttuned",
            children: sr(Kr)
          }), (0, lr.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: sr(`${fr}:locatorUsage`)
          })]
        }), (0, lr.jsx)(rt, {
          view: Lr,
          controller: tr,
          entry: pr
        })]
      })
    }

    function pt(rr) {
      let {
        controller: Lr
      } = rr;
      const tr = (0, Rr.g)(hL, Lr.getSnapshot()),
        {
          t: pr
        } = (0, Nr.z)(),
        sr = tr.locators;
      if (null === sr) return null;
      const Kr = sr.locatorEntries.find((rr => rr.locatorEntryId === tr.selectedId)),
        Cr = tr.notice;
      return (0, lr.jsxs)(Hr, {
        open: tr.open,
        onDismiss: Lr.dismiss,
        title: pr(`${fr}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, lr.jsx)(VL, {}),
        headerExtra: (0, lr.jsx)(Jr, {
          coins: sr.locatorCoins
        }),
        statusRefused: null === Cr || void 0 === Cr ? void 0 : Cr.locatorNoticeRefused,
        status: (0, lr.jsxs)(lr.Fragment, {
          children: [(0, lr.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: pr(`${fr}:locatorKeeperName`)
          }), null !== Cr && pr(`${fr}:${Cr.locatorNoticeKey}`, {
            name: Cr.locatorNoticeName
          })]
        }),
        children: [(0, lr.jsx)("div", {
          className: "BoardTiles",
          children: sr.locatorEntries.map((rr => (0, lr.jsxs)(Dr, {
            icon: (0, lr.jsx)(Lt, {
              entry: rr
            }),
            name: rr.locatorEntryName,
            selected: rr === Kr,
            locked: !1,
            className: Sr()("LocatorTag", {
              Armed: rr.locatorEntryArmed
            }),
            onSelect: () => {
              Lr.select(rr.locatorEntryId)
            },
            children: [(0, lr.jsx)(zL, {
              entry: rr
            }), !rr.locatorEntryOwned && (0, lr.jsx)(UL, {
              entry: rr,
              coins: sr.locatorCoins,
              inTile: !0
            })]
          }, rr.locatorEntryId)))
        }), (0, lr.jsx)(tt, {
          view: tr,
          controller: Lr,
          entry: Kr
        })]
      })
    }

    function st(rr) {
      let {
        loadout: Lr,
        codex: tr,
        locator: pr
      } = rr;
      return (0, lr.jsxs)(lr.Fragment, {
        children: [(0, lr.jsx)(dL, {
          controller: Lr
        }), (0, lr.jsx)(zr, {
          controller: tr
        }), (0, lr.jsx)(pt, {
          controller: pr
        })]
      })
    }
    var Kt = tr(40872);
    class Ct {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.sendCommand = rr, this.budget = void 0, this.awaitingReply = !1, this.replyTimer = null, this.listeners = new Set, this.budget = new Kt.c({
          spacingMs: 0,
          now: Lr
        }), this.budget.subscribe((() => {
          this.notify()
        }))
      }
      isPending() {
        return this.awaitingReply || this.budget.isPacing()
      }
      send(rr, Lr) {
        return !this.isPending() && (this.awaitingReply = !0, this.replyTimer = setTimeout((() => {
          this.replyTimer = null, this.awaitingReply = !1, Lr(), this.notify()
        }), 8e3), this.budget.start(), this.sendCommand(rr), !0)
      }
      onReply() {
        this.awaitingReply = !1, this.clearReplyTimer()
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
      dispose() {
        this.clearReplyTimer(), this.budget.dispose(), this.listeners.clear()
      }
      clearReplyTimer() {
        null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null)
      }
      notify() {
        for (const rr of this.listeners) rr()
      }
    }
    var bt = tr(40858);
    const kt = new Map([
      ["npc_general", eL],
      ["npc_tentacle_guy", bt]
    ]);

    function St(rr) {
      const Lr = kt.get(rr);
      if (void 0 === Lr) return null;
      const tr = document.createElement("img");
      return tr.src = Lr, tr.alt = "", tr.draggable = !1, tr.style.imageRendering = "pixelated", tr
    }
    const Rt = function() {
      let rr, Lr = !1,
        tr = null,
        kr = null;
      const Sr = [],
        Rr = rr => {
          for (const Lr of Sr) Lr !== rr && Lr.close();
          (0, br.C)()
        },
        Nr = rr => {
          rr && (0, br.l)()
        },
        yr = new Ct((Lr => {
          rr.sendCommand(Lr)
        })),
        qr = new BL((rr => {
          Cr.l.qN(qL, rr, !0)
        }), Rr, Nr, yr),
        Br = new or((rr => {
          Cr.l.qN(Pr, rr, !0)
        }), Rr, Nr),
        ar = new mL((rr => {
          Cr.l.qN(hL, rr, !0)
        }), Rr, Nr, yr);
      Sr.push(qr, Br, ar);
      return {
        onCreate: Lr => {
          rr = Lr, tr = (0, br.P)(null, {
            content: (0, pr.createElement)(st, {
              loadout: qr,
              codex: Br,
              locator: ar
            }),
            onClose: () => {
              for (const rr of Sr) rr.close()
            }
          }), kr = (0, Kr.e)(St)
        },
        onReceivedMessageFromServer: (rr, Lr) => {
          "containmentLoadout" === rr ? qr.WN(Lr) : "containmentLoadoutClose" === rr ? qr.isOpen() && (qr.close(), (0, br.i)()) : "containmentCodex" === rr ? Br.WN(Lr) : "containmentLocator" === rr && ar.WN(Lr)
        },
        ON: () => {
          Lr || sr.d.get("loadingOverlayVisible") || (Lr = !0, rr.sendCommand("containmentEntered"))
        },
        onClose: () => {
          var rr, Lr;
          null === (rr = tr) || void 0 === rr || rr(), tr = null, null === (Lr = kr) || void 0 === Lr || Lr(), kr = null;
          for (const tr of Sr) tr.dispose();
          yr.dispose()
        }
      }
    }
  },
  41792: (rr, Lr, tr) => {
    var pr = {
      "./breach-zero-uncaught.webp": 41797,
      "./breach-zero.webp": 41804,
      "./brood-father-uncaught.webp": 41813,
      "./brood-father.webp": 41816,
      "./carousel-uncaught.webp": 41823,
      "./carousel.webp": 41826,
      "./deadlock-uncaught.webp": 41831,
      "./deadlock.webp": 41836,
      "./doom-warlord-uncaught.webp": 41843,
      "./doom-warlord.webp": 41847,
      "./frost-revenant-uncaught.webp": 41855,
      "./frost-revenant.webp": 41862,
      "./hollow-choir-uncaught.webp": 41869,
      "./hollow-choir.webp": 41878,
      "./magma-warden-uncaught.webp": 41880,
      "./magma-warden.webp": 41883,
      "./patient-zero-uncaught.webp": 41892,
      "./patient-zero.webp": 41899,
      "./siege-engine-uncaught.webp": 41904,
      "./siege-engine.webp": 41906,
      "./warp-stalker-uncaught.webp": 41909,
      "./warp-stalker.webp": 41916
    };

    function sr(rr) {
      var Lr = Kr(rr);
      return tr(Lr)
    }

    function Kr(rr) {
      if (!tr.o(pr, rr)) {
        var Lr = new Error("Cannot find module '" + rr + "'");
        throw Lr.code = "MODULE_NOT_FOUND", Lr
      }
      return pr[rr]
    }
    sr.keys = function() {
      return Object.keys(pr)
    }, sr.resolve = Kr, rr.exports = sr, sr.id = 41792
  },
  41797: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  41804: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  41813: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  41816: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  41823: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  41826: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  41831: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  41836: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  41843: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  41847: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  41855: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  41862: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  41869: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  41878: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  41880: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  41883: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  41892: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  41899: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  41904: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  41906: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  41909: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  41916: (rr, Lr, tr) => {
    rr.exports = tr.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);