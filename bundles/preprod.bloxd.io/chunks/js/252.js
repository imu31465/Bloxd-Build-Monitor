export const id = 252;
export const ids = [252];
export const modules = {
  43776: (tt, pt, ht) => {
    var Lt = {
      "./breach-zero-uncaught.webp": 43782,
      "./breach-zero.webp": 43787,
      "./brood-father-uncaught.webp": 43796,
      "./brood-father.webp": 43804,
      "./carousel-uncaught.webp": 43808,
      "./carousel.webp": 43816,
      "./deadlock-uncaught.webp": 43825,
      "./deadlock.webp": 43830,
      "./doom-warlord-uncaught.webp": 43833,
      "./doom-warlord.webp": 43838,
      "./frost-revenant-uncaught.webp": 43844,
      "./frost-revenant.webp": 43851,
      "./hollow-choir-uncaught.webp": 43858,
      "./hollow-choir.webp": 43862,
      "./magma-warden-uncaught.webp": 43865,
      "./magma-warden.webp": 43872,
      "./patient-zero-uncaught.webp": 43875,
      "./patient-zero.webp": 43884,
      "./siege-engine-uncaught.webp": 43887,
      "./siege-engine.webp": 43889,
      "./warp-stalker-uncaught.webp": 43891,
      "./warp-stalker.webp": 43896
    };

    function Rt(tt) {
      var pt = At(tt);
      return ht(pt)
    }

    function At(tt) {
      if (!ht.o(Lt, tt)) {
        var pt = new Error("Cannot find module '" + tt + "'");
        throw pt.code = "MODULE_NOT_FOUND", pt
      }
      return Lt[tt]
    }
    Rt.keys = function() {
      return Object.keys(Lt)
    }, Rt.resolve = At, tt.exports = Rt, Rt.id = 43776
  },
  37479: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(1504);

    function bt(tt) {
      let {
        owned: pt,
        total: ht
      } = tt;
      return ht <= 1 ? null : (0, At.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: ht
        }, ((tt, ht) => (0, At.jsx)("span", {
          className: Rt()("TierPip", {
            Filled: ht < pt
          })
        }, ht)))
      })
    }
  },
  43773: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => Th
    });
    var Lt = ht(64);
    var Rt = ht(22),
      At = ht(2504),
      bt = ht(26),
      Ut = ht(3981),
      Gt = ht(1330),
      et = ht.n(Gt),
      kt = ht(1760),
      mt = ht(1418),
      Tt = ht(6434),
      Ot = ht(1780),
      rt = ht(1762),
      ft = ht(2509),
      Kt = ht(1646),
      it = ht(2353),
      qt = ht(2444),
      ot = ht(131);
    const It = ht(43776),
      Qt = Object.fromEntries(It.keys().map((tt => [tt.replace(/^\.\/(.*)\.webp$/, "$1"), It(tt)]))),
      Yt = new Set;

    function Bt(tt, pt) {
      const ht = pt ? tt : `${tt}-uncaught`,
        Lt = (0, ot.b)(Qt, ht);
      return void 0 !== Lt || Yt.has(ht) || (Yt.add(ht), console.warn(`Containment Breach has no mugshot ${ht}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), Lt
    }
    var Dt = ht(1504);
    const Mt = "containmentBreach",
      Ct = "Gold Coin";

    function jt(tt) {
      let {
        open: pt,
        onDismiss: ht,
        title: Lt,
        className: Rt,
        decor: At,
        headerExtra: bt,
        status: Ut,
        statusRefused: Gt = !1,
        children: kt
      } = tt;
      const mt = `${Rt}Title`;
      return (0, Dt.jsx)(Tt.b, {
        show: pt,
        close: ht,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, Dt.jsxs)("section", {
          className: et()("ContainmentBoardPanel", Rt),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": mt,
          children: [At && (0, Dt.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: At
          }), (0, Dt.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, Dt.jsx)("h2", {
              id: mt,
              className: "VisuallyHidden",
              children: Lt
            }), bt, (0, Dt.jsx)(rt.k, {
              onClick: ht
            })]
          }), (0, Dt.jsx)("div", {
            className: "BoardBody",
            children: kt
          }), void 0 !== Ut && (0, Dt.jsx)("footer", {
            className: et()("BoardStatus", {
              Refused: Gt
            }),
            children: Ut
          })]
        })
      })
    }

    function lt(tt) {
      let {
        itemName: pt
      } = tt;
      return (0, Dt.jsx)(ft.e, {
        itemName: pt,
        amount: 0
      })
    }

    function Xt(tt) {
      let {
        anomalyId: pt,
        caught: ht
      } = tt;
      const Rt = (0, Lt.useRef)(null);
      return (0, Ot.c)(Rt, !ht), (0, Dt.jsx)("span", {
        ref: Rt,
        className: et()("BoardMugshot", {
          Uncaught: !ht
        }),
        children: (0, Dt.jsx)("img", {
          src: Bt(pt, ht),
          alt: "",
          draggable: !1
        })
      })
    }

    function st(tt) {
      let {
        itemName: pt,
        amount: ht,
        held: Lt,
        inTile: Rt = !1
      } = tt;
      return (0, Dt.jsx)(Kt.d, {
        delayShow: 200,
        hoverOnly: Rt,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, Dt.jsx)(Wt, {
          itemName: pt,
          amount: ht,
          held: Lt
        }),
        children: (0, Dt.jsxs)("span", {
          className: et()("BoardChip", {
            Short: void 0 !== Lt && Lt < ht
          }),
          children: [(0, Dt.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, Dt.jsx)(lt, {
              itemName: pt
            })
          }), ht.toLocaleString()]
        })
      })
    }
    const dt = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function Wt(tt) {
      var pt;
      let {
        itemName: ht,
        amount: Lt,
        held: Rt
      } = tt;
      const {
        t: At
      } = (0, mt.A)(), bt = (0, qt.h)("itemInfo", (tt => tt[ht])), {
        lore: Ut,
        droppedBy: Gt
      } = function(tt) {
        if ("string" !== typeof tt) return {
          lore: tt,
          droppedBy: null
        };
        const pt = dt.exec(tt);
        return null === pt ? {
          lore: tt,
          droppedBy: null
        } : {
          lore: "" === pt[1] ? void 0 : pt[1],
          droppedBy: pt[2]
        }
      }(null === bt || void 0 === bt ? void 0 : bt.description);
      return (0, Dt.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, Dt.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, Dt.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, Dt.jsx)(lt, {
              itemName: ht
            })
          }), (0, Dt.jsx)(it.c, {
            text: null !== (pt = null === bt || void 0 === bt ? void 0 : bt.displayName) && void 0 !== pt ? pt : ht,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== Ut || null !== Gt) && (0, Dt.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== Ut && (0, Dt.jsx)(it.c, {
            text: Ut,
            className: "BoardChipTooltipDescription"
          }), null !== Gt && (0, Dt.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, Dt.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: At(`${Mt}:chipDroppedBy`)
            }), Gt]
          })]
        }), void 0 !== Rt && (0, Dt.jsxs)("div", {
          className: et()("BoardChipTooltipHeld", {
            Short: Rt < Lt
          }),
          children: [(0, Dt.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: At(`${Mt}:chipYouHave`)
          }), (0, Dt.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, Dt.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: Rt.toLocaleString()
            }), ` / ${Lt.toLocaleString()}`]
          }), (0, Dt.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, Dt.jsx)("span", {
              style: {
                width: (Lt > 0 ? 100 * Math.min(1, Rt / Lt) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function ut(tt) {
      let {
        icon: pt,
        name: ht,
        selected: Lt,
        locked: Rt,
        className: At,
        buttonRef: bt,
        onSelect: Ut,
        children: Gt
      } = tt;
      return (0, Dt.jsxs)("button", {
        ref: bt,
        type: "button",
        className: et()("BoardTile", At, {
          Selected: Lt,
          Locked: Rt
        }),
        onClick: Ut,
        children: [(0, Dt.jsx)("span", {
          className: "BoardTileIcon",
          children: pt
        }), (0, Dt.jsx)("span", {
          className: "BoardTileName",
          children: ht
        }), Gt]
      })
    }

    function Pt(tt) {
      let {
        icon: pt,
        name: ht,
        children: Lt
      } = tt;
      return (0, Dt.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, Dt.jsx)("span", {
          className: "BoardDetailIcon",
          children: pt
        }), (0, Dt.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, Dt.jsx)("h3", {
            children: ht
          }), (0, Dt.jsx)("span", {
            className: "BoardDetailStatus",
            children: Lt
          })]
        })]
      })
    }

    function gt(tt) {
      let {
        coins: pt,
        children: ht
      } = tt;
      return (0, Dt.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, Dt.jsx)(st, {
          itemName: Ct,
          amount: pt
        }), ht]
      })
    }
    var Ft = ht(42763);
    const nt = "containmentCodexView";
    class vt extends Ft.d {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = tt => {
          this.selectedId = tt, this.emit()
        }
      }
      dm(tt) {
        this.entries = tt.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const Zt = {
        codexAnyDifficulty: `${Mt}:codexNeedsAny`,
        codexNormalOnly: `${Mt}:codexNeedsNormal`,
        codexHardOnly: `${Mt}:codexNeedsHard`
      },
      yt = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      Nt = {
        codexContained: `${Mt}:codexContainedBadge`,
        codexEncountered: `${Mt}:codexEncounteredBadge`,
        codexUnidentified: `${Mt}:codexUnidentifiedBadge`
      },
      wt = ["94%", "81%", "88%", "46%", "72%"];

    function xt(tt) {
      let {
        entry: pt
      } = tt;
      const {
        t: ht
      } = (0, mt.A)();
      return (0, Dt.jsx)("span", {
        className: et()("BoardBadge", yt[pt.codexEntryState]),
        children: ht(Nt[pt.codexEntryState])
      })
    }

    function Ht(tt) {
      const {
        t: pt
      } = (0, mt.A)();
      return "codexUnidentified" === tt.codexEntryState ? pt(`${Mt}:codexUnidentifiedName`) : tt.codexEntryName
    }

    function Vt(tt) {
      let {
        entry: pt
      } = tt;
      return "codexUnidentified" === pt.codexEntryState ? (0, Dt.jsx)(lt, {
        itemName: "Book"
      }) : (0, Dt.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, Dt.jsx)(Xt, {
          anomalyId: pt.codexEntryId,
          caught: "codexContained" === pt.codexEntryState
        }), (0, Dt.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function ct(tt) {
      let {
        entry: pt,
        selected: ht,
        onSelect: Lt
      } = tt;
      const Rt = "codexUnidentified" === pt.codexEntryState;
      return (0, Dt.jsxs)(ut, {
        icon: (0, Dt.jsx)(Vt, {
          entry: pt
        }),
        name: Ht(pt),
        selected: ht,
        locked: Rt,
        className: et()("CodexFolder", yt[pt.codexEntryState]),
        onSelect: () => {
          Lt(pt.codexEntryId)
        },
        children: [!Rt && (0, Dt.jsx)(xt, {
          entry: pt
        }), Rt && (0, Dt.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function zt(tt) {
      let {
        count: pt
      } = tt;
      const ht = [];
      for (let Lt = Math.min(pt, 25); Lt > 0; Lt -= 5) ht.push(Math.min(Lt, 5));
      return (0, Dt.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: ht.map(((tt, pt) => (0, Dt.jsx)("span", {
          className: et()("CodexTallyGroup", {
            Gate: 5 === tt
          }),
          children: Array.from({
            length: Math.min(tt, 4)
          }, ((tt, pt) => (0, Dt.jsx)("span", {
            className: "CodexTallyMark"
          }, pt)))
        }, pt)))
      })
    }

    function Et(tt) {
      let {
        contained: pt,
        total: ht
      } = tt;
      const {
        t: Lt
      } = (0, mt.A)();
      return (0, Dt.jsxs)("div", {
        className: "CodexProgress",
        children: [Lt(`${Mt}:codexProgress`, {
          contained: String(pt),
          total: String(ht)
        }), (0, Dt.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, Dt.jsx)("span", {
            style: {
              width: pt / ht * 100 + "%"
            }
          })
        })]
      })
    }

    function St(tt) {
      let {
        entry: pt,
        fileNumber: ht
      } = tt;
      const {
        t: Lt
      } = (0, mt.A)(), Rt = "codexContained" === pt.codexEntryState;
      return (0, Dt.jsx)("section", {
        className: "BoardDetail",
        children: (0, Dt.jsxs)("article", {
          className: et()("CodexDossier", yt[pt.codexEntryState]),
          children: [(0, Dt.jsx)("span", {
            className: "CodexFileNumber",
            children: Lt(`${Mt}:codexFileNumber`, {
              number: String(ht).padStart(3, "0")
            })
          }), (0, Dt.jsx)(Pt, {
            icon: (0, Dt.jsx)(Vt, {
              entry: pt
            }),
            name: Ht(pt),
            children: (0, Dt.jsx)(xt, {
              entry: pt
            })
          }), Rt && (0, Dt.jsxs)(Dt.Fragment, {
            children: [(0, Dt.jsx)("p", {
              className: "BoardDescription",
              children: pt.codexEntryLore
            }), (0, Dt.jsxs)("p", {
              className: "CodexTally",
              children: [Lt(`${Mt}:codexContainments`, {
                count: String(pt.codexEntryContainedCount)
              }), (0, Dt.jsx)(zt, {
                count: pt.codexEntryContainedCount
              })]
            }), (0, Dt.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: Lt(`${Mt}:codexContainedBadge`)
            })]
          }), !Rt && (0, Dt.jsxs)(Dt.Fragment, {
            children: [(0, Dt.jsxs)("div", {
              className: "CodexRedaction",
              children: [wt.map((tt => (0, Dt.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: tt
                }
              }, tt))), (0, Dt.jsx)("p", {
                className: "CodexRedacted",
                children: Lt(`${Mt}:codexRedacted`)
              })]
            }), "" !== pt.codexEntryHint && (0, Dt.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, Dt.jsx)("h4", {
                children: Lt(`${Mt}:codexHintLabel`)
              }), (0, Dt.jsx)("p", {
                children: pt.codexEntryHint
              })]
            }), (0, Dt.jsx)("p", {
              className: "CodexClearance",
              children: Lt(Zt[pt.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function Jt(tt) {
      let {
        controller: pt
      } = tt;
      const ht = (0, kt.i)(nt, pt.getSnapshot()),
        {
          t: Lt
        } = (0, mt.A)();
      if (0 === ht.entries.length) return null;
      const Rt = ht.entries.find((tt => tt.codexEntryId === ht.selectedId)),
        At = ht.entries.filter((tt => "codexContained" === tt.codexEntryState)).length,
        bt = ht.entries.map((tt => tt.codexEntryId)).sort().indexOf(Rt.codexEntryId) + 1;
      return (0, Dt.jsxs)(jt, {
        open: ht.open,
        onDismiss: pt.dismiss,
        title: Lt(`${Mt}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, Dt.jsx)(Et, {
          contained: At,
          total: ht.entries.length
        }),
        children: [(0, Dt.jsx)("div", {
          className: "BoardTiles",
          children: ht.entries.map((tt => (0, Dt.jsx)(ct, {
            entry: tt,
            selected: tt === Rt,
            onSelect: pt.select
          }, tt.codexEntryId)))
        }), (0, Dt.jsx)(St, {
          entry: Rt,
          fileNumber: bt
        })]
      })
    }
    var tp = ht(432),
      pp = ht(37479);
    class hp extends Ft.d {
      constructor(tt, pt, ht, Lt, Rt, At) {
        super(tt, pt, ht), this.requests = Lt, this.toRequest = Rt, this.predict = At, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = tt => {
          this.selectedId = tt, this.emit()
        }, this.act = (tt, pt) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(tt, pt), this.rollBack)) return;
          const ht = this.predict(this.board, tt, pt);
          null !== ht && (this.board = ht.board, this.notice = ht.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = Lt.subscribe((() => {
          this.emit()
        }))
      }
      dm(tt) {
        const pt = this.messageOpens(tt);
        if (pt && this.open) return this.board === this.confirmed && (this.board = tt), this.confirmed = tt, void this.emit();
        this.board = tt, this.confirmed = tt;
        const ht = this.requests.settle();
        if (pt) return this.notice = null, this.selectedId = this.openingSelection(tt), void this.show();
        const Lt = this.messageNotice(tt);
        (null !== Lt || ht) && (this.notice = Lt), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function Lp(tt, pt) {
      return tt.loadoutCoins >= pt.loadoutCostCoins && pt.loadoutCostParts.every((pt => function(tt, pt) {
        return Rp(tt, pt).loadoutHeldPartAmount
      }(tt, pt.loadoutPartCurrency) >= pt.loadoutPartAmount))
    }

    function Rp(tt, pt) {
      return tt.loadoutHeldParts.find((tt => tt.loadoutHeldPartCurrency === pt))
    }

    function Ap(tt, pt) {
      return tt.loadoutSlots.find((tt => tt.loadoutSlotKind === pt))
    }

    function bp(tt) {
      return tt.loadoutPerks.filter((tt => tt.loadoutPerkEquipped)).length >= tt.loadoutMaxPerks
    }

    function Up(tt, pt, ht) {
      for (const Rt of tt.loadoutSlots) {
        const Lt = Rt.loadoutSlotOptions.find((tt => tt.loadoutOptionId === ht));
        if (Lt) return "loadoutArmour" === Rt.loadoutSlotKind ? ep(tt, Rt, Lt, pt) : Gp(tt, Rt, Lt, pt)
      }
      const Lt = tt.loadoutPerks.find((tt => tt.loadoutPerkId === ht));
      return Lt ? function(tt, pt, ht) {
        const Lt = pt.loadoutPerkOwned,
          Rt = pt.loadoutPerkEquipped,
          At = pt.loadoutPerkName,
          bt = bp(tt);
        if ("loadoutUnlock" === ht) {
          if (Lt || !Lp(tt, pt.loadoutPerkCost)) return null;
          const ht = {
            ...pt,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !bt
          };
          return {
            board: mp(Tp(tt, pt.loadoutPerkCost), ht),
            notice: Op(bt ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", At)
          }
        }
        if ("loadoutUpgrade" === ht || !Lt || "loadoutEquip" === ht === Rt || !Rt && bt) return null;
        return {
          board: mp(tt, {
            ...pt,
            loadoutPerkEquipped: !Rt
          }),
          notice: Op(Rt ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", At)
        }
      }(tt, Lt, pt) : null
    }

    function Gp(tt, pt, ht, Lt) {
      const Rt = ht.loadoutOptionOwnedTier,
        At = ht.loadoutOptionName;
      if ("loadoutEquip" === Lt) return 0 === Rt ? null : {
        board: kp(tt, pt, ht.loadoutOptionId, null),
        notice: Op("loadoutNoticeEquipped", At)
      };
      const bt = "loadoutUnlock" === Lt;
      if (bt && 0 !== Rt || "loadoutUpgrade" === Lt && (0 === Rt || Rt >= ht.loadoutOptionTiers.length) || "loadoutUnequip" === Lt) return null;
      const Ut = ht.loadoutOptionTiers[Rt].loadoutTierCost;
      if (!Lp(tt, Ut)) return null;
      const Gt = {
          ...ht,
          loadoutOptionOwnedTier: Rt + 1
        },
        et = bt ? ht.loadoutOptionId : pt.loadoutSlotEquippedId;
      return {
        board: kp(Tp(tt, Ut), pt, et, Gt),
        notice: bt ? Op("loadoutNoticeUnlocked", At) : Op("loadoutNoticeUpgraded", At, Rt + 1)
      }
    }

    function ep(tt, pt, ht, Lt) {
      const Rt = ht.loadoutOptionOwnedTier > 0,
        At = ht.loadoutOptionName;
      if ("loadoutEquip" === Lt && Rt) return {
        board: kp(tt, pt, ht.loadoutOptionId, null),
        notice: Op("loadoutNoticeEquipped", At)
      };
      const bt = ht.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== Lt || Rt || !Lp(tt, bt) ? null : {
        board: kp(Tp(tt, bt), pt, ht.loadoutOptionId, {
          ...ht,
          loadoutOptionOwnedTier: 1
        }),
        notice: Op("loadoutNoticeUnlocked", At)
      }
    }

    function kp(tt, pt, ht, Lt) {
      const Rt = {
        ...pt,
        loadoutSlotEquippedId: ht,
        loadoutSlotOptions: pt.loadoutSlotOptions.map((tt => null !== Lt && tt.loadoutOptionId === Lt.loadoutOptionId ? Lt : tt))
      };
      return {
        ...tt,
        loadoutSlots: tt.loadoutSlots.map((tt => tt === pt ? Rt : tt))
      }
    }

    function mp(tt, pt) {
      return {
        ...tt,
        loadoutPerks: tt.loadoutPerks.map((tt => tt.loadoutPerkId === pt.loadoutPerkId ? pt : tt))
      }
    }

    function Tp(tt, pt) {
      return {
        ...tt,
        loadoutCoins: tt.loadoutCoins - pt.loadoutCostCoins,
        loadoutHeldParts: tt.loadoutHeldParts.map((tt => {
          const ht = pt.loadoutCostParts.find((pt => pt.loadoutPartCurrency === tt.loadoutHeldPartCurrency));
          return ht ? {
            ...tt,
            loadoutHeldPartAmount: tt.loadoutHeldPartAmount - ht.loadoutPartAmount
          } : tt
        }))
      }
    }

    function Op(tt, pt) {
      return {
        loadoutNoticeKey: tt,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: pt,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const rp = "containmentLoadoutView";
    class fp extends hp {
      constructor(tt, pt, ht, Lt) {
        super(tt, pt, ht, Lt, ((tt, pt) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: tt,
            loadoutOptionId: pt
          }
        })), Up), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = tt => {
          this.slot = tt, this.selectedId = Kp(this.board, tt), this.emit()
        }
      }
      messageOpens(tt) {
        return tt.loadoutMessageOpens
      }
      messageNotice(tt) {
        return tt.loadoutNotice
      }
      openingSelection(tt) {
        return Kp(tt, this.slot)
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

    function Kp(tt, pt) {
      if ("loadoutPerks" === pt) {
        var ht;
        const pt = tt.loadoutPerks;
        return (null !== (ht = pt.find((tt => tt.loadoutPerkEquipped))) && void 0 !== ht ? ht : pt[0]).loadoutPerkId
      }
      return Ap(tt, pt).loadoutSlotEquippedId
    }
    const ip = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var qp = ht(41020),
      op = ht(1490);
    const Ip = {
        loadoutPrimary: `${Mt}:loadoutSlotPrimary`,
        loadoutSecondary: `${Mt}:loadoutSlotSecondary`,
        loadoutOffensive: `${Mt}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${Mt}:loadoutSlotSelfHelp`,
        loadoutArmour: `${Mt}:loadoutSlotArmour`,
        loadoutPerks: `${Mt}:loadoutSlotPerks`
      },
      Qp = {
        section: "right",
        BO: "bottom",
        act: "top"
      },
      Yp = (0, Lt.createContext)({
        step: null,
        targetRef: () => {}
      });

    function Bp() {
      const {
        step: tt,
        targetRef: pt
      } = (0, Lt.useContext)(Yp);
      return (ht, Lt) => (null === tt || void 0 === tt ? void 0 : tt.kind) === ht && tt.id === Lt ? pt : void 0
    }

    function Dp(tt, pt) {
      const ht = pt.loadoutTargetId;
      if ("loadoutPerks" === pt.loadoutTargetSection) {
        const pt = tt.loadoutPerks.find((tt => tt.loadoutPerkId === ht));
        return {
          name: pt.loadoutPerkName,
          owned: pt.loadoutPerkOwned,
          equipped: pt.loadoutPerkEquipped
        }
      }
      const Lt = Ap(tt, pt.loadoutTargetSection),
        Rt = Lt.loadoutSlotOptions.find((tt => tt.loadoutOptionId === ht));
      return {
        name: Rt.loadoutOptionName,
        owned: Rt.loadoutOptionOwnedTier > 0,
        equipped: Lt.loadoutSlotEquippedId === ht
      }
    }

    function Mp(tt, pt, ht, Lt) {
      const [Rt, At] = tt(`${Mt}:${pt}`, {
        [ht]: "\x01"
      }).split("\x01");
      return (0, Dt.jsxs)(Dt.Fragment, {
        children: [Rt, (0, Dt.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: Lt
        }), At]
      })
    }

    function Cp(tt) {
      let {
        view: pt,
        onDismiss: ht,
        children: Rt
      } = tt;
      const {
        t: At
      } = (0, mt.A)(), bt = pt.loadout, Ut = pt.open ? bt.loadoutWalkthrough.map((tt => ({
        target: tt,
        info: Dp(bt, tt)
      }))).find((tt => {
        let {
          info: pt
        } = tt;
        return !pt.equipped
      })) : void 0;
      let Gt = null,
        et = null;
      if (void 0 !== Ut) {
        const {
          target: tt,
          info: ht
        } = Ut;
        pt.slot !== tt.loadoutTargetSection ? (Gt = {
          kind: "section",
          id: tt.loadoutTargetSection
        }, et = Mp(At, "loadoutWalkthroughSection", "section", At(Ip[tt.loadoutTargetSection]))) : pt.selectedId !== tt.loadoutTargetId ? (Gt = {
          kind: "BO",
          id: tt.loadoutTargetId
        }, et = Mp(At, "loadoutWalkthroughPick", "name", ht.name)) : (Gt = {
          kind: "act",
          id: tt.loadoutTargetId
        }, et = Mp(At, ht.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", ht.name))
      }
      const kt = null === Gt ? null : function(tt) {
          return `${tt.kind}:${tt.id}`
        }(Gt),
        [Tt, Ot] = (0, Lt.useState)(null),
        rt = (0, Lt.useCallback)((tt => {
          Ot((pt => null !== tt ? {
            key: kt,
            node: tt
          } : (null === pt || void 0 === pt ? void 0 : pt.key) === kt ? null : pt))
        }), [kt]),
        ft = null !== kt && (null === Tt || void 0 === Tt ? void 0 : Tt.key) === kt ? Tt.node : null;
      return (0, Dt.jsxs)(Yp.Provider, {
        value: {
          step: Gt,
          targetRef: rt
        },
        children: [Rt, null !== Gt && null !== ft && (0, Dt.jsx)(jp, {
          target: ft,
          placement: Qp[Gt.kind],
          onDismiss: ht,
          children: et
        }, kt)]
      })
    }

    function jp(tt) {
      let {
        target: pt,
        placement: ht,
        onDismiss: Rt,
        children: At
      } = tt;
      const {
        t: bt
      } = (0, mt.A)(), Ut = (0, Lt.useRef)(pt);
      return Ut.current = pt, (0, op.q)("popup", Ut, Rt), (0, Dt.jsxs)(qp.f, {
        target: pt,
        placement: ht,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, Dt.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, Dt.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: ip,
            alt: "",
            draggable: !1
          }), (0, Dt.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: bt(`${Mt}:operatorName`)
          }), (0, Dt.jsx)(rt.k, {
            onClick: Rt,
            ariaLabel: bt(`${Mt}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, Dt.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: At
        })]
      })
    }
    const lp = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function Xp(tt) {
      let {
        cost: pt,
        loadout: ht
      } = tt;
      const {
        t: Lt
      } = (0, mt.A)();
      return pt.loadoutCostCoins <= 0 && 0 === pt.loadoutCostParts.length ? (0, Dt.jsx)("span", {
        className: "LoadoutCost",
        children: Lt(`${Mt}:loadoutFree`)
      }) : (0, Dt.jsxs)("span", {
        className: "LoadoutCost",
        children: [pt.loadoutCostCoins > 0 && (0, Dt.jsx)(st, {
          itemName: Ct,
          amount: pt.loadoutCostCoins,
          held: ht.loadoutCoins
        }), pt.loadoutCostParts.map((tt => {
          const pt = Rp(ht, tt.loadoutPartCurrency);
          return (0, Dt.jsx)(st, {
            itemName: pt.loadoutHeldPartItem,
            amount: tt.loadoutPartAmount,
            held: pt.loadoutHeldPartAmount
          }, tt.loadoutPartCurrency)
        }))]
      })
    }
    const sp = {
      loadoutStatFireRate: `${Mt}:loadoutUnitPerMinute`,
      loadoutStatReload: `${Mt}:loadoutUnitSeconds`,
      loadoutStatResupply: `${Mt}:loadoutUnitSeconds`
    };

    function dp(tt) {
      return "loadoutStatPotency" === tt.loadoutStatKind ? (0, tp.P)(tt.loadoutStatValue) : String(tt.loadoutStatValue)
    }

    function Wp(tt) {
      var pt;
      let {
        option: ht
      } = tt;
      const {
        t: Lt
      } = (0, mt.A)(), Rt = ht.loadoutOptionTiers, At = null === (pt = Rt[0]) || void 0 === pt ? void 0 : pt.loadoutTierStats.map((tt => tt.loadoutStatKind));
      if (!At || 0 === At.length) return null;
      const bt = ht.loadoutOptionOwnedTier,
        Ut = (tt, pt) => {
          var ht;
          return null === (ht = Rt[tt]) || void 0 === ht ? void 0 : ht.loadoutTierStats.find((tt => tt.loadoutStatKind === pt))
        };
      return (0, Dt.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, Dt.jsx)("thead", {
          children: (0, Dt.jsxs)("tr", {
            children: [(0, Dt.jsx)("th", {}), Rt.map(((tt, pt) => (0, Dt.jsx)("th", {
              className: et()({
                Current: pt + 1 === bt,
                Next: pt === bt
              }),
              children: Lt(`${Mt}:loadoutTier`, {
                tier: (0, tp.P)(pt + 1)
              })
            }, pt)))]
          })
        }), (0, Dt.jsx)("tbody", {
          children: At.map((tt => {
            const pt = sp[tt];
            return (0, Dt.jsxs)("tr", {
              children: [(0, Dt.jsxs)("th", {
                scope: "row",
                children: [Lt(`${Mt}:${tt}`), pt && (0, Dt.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: Lt(pt)
                })]
              }), Rt.map(((pt, ht) => {
                const Lt = Ut(ht, tt),
                  Rt = ht > 0 ? Ut(ht - 1, tt) : void 0,
                  At = Lt && Rt ? Lt.loadoutStatValue - Rt.loadoutStatValue : 0,
                  Gt = lp.has(tt) ? At < 0 : At > 0,
                  kt = ht === bt;
                return (0, Dt.jsxs)("td", {
                  className: et()({
                    Current: ht + 1 === bt,
                    Next: kt,
                    Gain: Gt,
                    Owned: ht < bt
                  }),
                  children: [kt && Gt && (0, Dt.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: At < 0 ? "\u25bc" : "\u25b2"
                  }), Lt ? dp(Lt) : "-"]
                }, ht)
              }))]
            }, tt)
          }))
        })]
      })
    }

    function Pp(tt) {
      let {
        view: pt,
        controller: ht,
        slot: Lt,
        option: Rt
      } = tt;
      const {
        t: At
      } = (0, mt.A)(), bt = pt.loadout, Ut = Rt.loadoutOptionOwnedTier, Gt = Rt.loadoutOptionTiers.length, et = Lt.loadoutSlotEquippedId === Rt.loadoutOptionId, kt = Ut < Gt ? Rt.loadoutOptionTiers[Ut].loadoutTierCost : null, Tt = null !== kt && Lp(bt, kt), Ot = Rt.loadoutOptionId, ft = Bp();
      return (0, Dt.jsxs)(Dt.Fragment, {
        children: [(0, Dt.jsx)(Fp, {
          icon: Rt.loadoutOptionIcon,
          name: Rt.loadoutOptionName,
          status: 0 === Ut ? At(`${Mt}:loadoutLocked`) : Gt > 1 ? At(`${Mt}:loadoutTier`, {
            tier: (0, tp.P)(Ut)
          }) : null,
          locked: 0 === Ut,
          equipped: et
        }), (0, Dt.jsx)("p", {
          className: "BoardDescription",
          children: Rt.loadoutOptionDescription
        }), (0, Dt.jsx)(Wp, {
          option: Rt
        }), (0, Dt.jsxs)("div", {
          ref: ft("act", Ot),
          className: "BoardActions",
          children: [null !== kt && (0, Dt.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, Dt.jsx)(Xp, {
              cost: kt,
              loadout: bt
            }), (0, Dt.jsx)(rt.m, {
              disabled: !Tt || pt.pending,
              onClick: () => {
                ht.act(0 === Ut ? "loadoutUnlock" : "loadoutUpgrade", Ot)
              },
              children: 0 === Ut ? At(`${Mt}:loadoutUnlock`) : At(`${Mt}:loadoutUpgrade`, {
                tier: (0, tp.P)(Ut + 1)
              })
            })]
          }), null === kt && Gt > 1 && (0, Dt.jsx)("span", {
            className: "BoardHint",
            children: At(`${Mt}:loadoutMaxed`)
          }), Ut > 0 && !et && (0, Dt.jsx)(rt.e, {
            disabled: pt.pending,
            onClick: () => {
              ht.act("loadoutEquip", Ot)
            },
            children: At(`${Mt}:loadoutEquip`)
          })]
        })]
      })
    }

    function gp(tt) {
      let {
        view: pt,
        controller: ht,
        perk: Lt
      } = tt;
      const {
        t: Rt
      } = (0, mt.A)(), At = pt.loadout, bt = bp(At), Ut = Lt.loadoutPerkId, Gt = Bp();
      return (0, Dt.jsxs)(Dt.Fragment, {
        children: [(0, Dt.jsx)(Fp, {
          icon: Lt.loadoutPerkIcon,
          name: Lt.loadoutPerkName,
          status: Lt.loadoutPerkOwned ? null : Rt(`${Mt}:loadoutLocked`),
          locked: !Lt.loadoutPerkOwned,
          equipped: Lt.loadoutPerkEquipped
        }), (0, Dt.jsx)("p", {
          className: "BoardDescription",
          children: Lt.loadoutPerkDescription
        }), (0, Dt.jsxs)("div", {
          ref: Gt("act", Ut),
          className: "BoardActions",
          children: [!Lt.loadoutPerkOwned && (0, Dt.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, Dt.jsx)(Xp, {
              cost: Lt.loadoutPerkCost,
              loadout: At
            }), (0, Dt.jsx)(rt.m, {
              disabled: !Lp(At, Lt.loadoutPerkCost) || pt.pending,
              onClick: () => {
                ht.act("loadoutUnlock", Ut)
              },
              children: Rt(`${Mt}:loadoutUnlock`)
            })]
          }), Lt.loadoutPerkOwned && !Lt.loadoutPerkEquipped && (0, Dt.jsx)(rt.e, {
            disabled: bt || pt.pending,
            onClick: () => {
              ht.act("loadoutEquip", Ut)
            },
            children: Rt(`${Mt}:loadoutEquip`)
          }), Lt.loadoutPerkOwned && !Lt.loadoutPerkEquipped && bt && (0, Dt.jsx)("span", {
            className: "BoardHint",
            children: Rt(`${Mt}:loadoutSocketsFullHint`)
          }), Lt.loadoutPerkEquipped && (0, Dt.jsx)(rt.S, {
            disabled: pt.pending,
            onClick: () => {
              ht.act("loadoutUnequip", Ut)
            },
            children: Rt(`${Mt}:loadoutUnequip`)
          })]
        })]
      })
    }

    function Fp(tt) {
      let {
        icon: pt,
        name: ht,
        status: Lt,
        locked: Rt,
        equipped: At
      } = tt;
      const {
        t: bt
      } = (0, mt.A)();
      return (0, Dt.jsxs)(Pt, {
        icon: (0, Dt.jsx)(lt, {
          itemName: pt
        }),
        name: ht,
        children: [null !== Lt && (0, Dt.jsx)("span", {
          className: et()("LoadoutStatusText", {
            Locked: Rt
          }),
          children: Lt
        }), At && (0, Dt.jsx)("span", {
          className: "BoardBadge",
          children: bt(`${Mt}:loadoutEquippedBadge`)
        })]
      })
    }

    function np(tt) {
      let {
        view: pt,
        controller: ht
      } = tt;
      const Lt = pt.loadout;
      if ("loadoutPerks" === pt.slot) {
        const tt = Lt.loadoutPerks.find((tt => tt.loadoutPerkId === pt.selectedId));
        return (0, Dt.jsx)("section", {
          className: "BoardDetail",
          children: tt && (0, Dt.jsx)(gp, {
            view: pt,
            controller: ht,
            perk: tt
          })
        })
      }
      const Rt = Ap(Lt, pt.slot),
        At = Rt.loadoutSlotOptions.find((tt => tt.loadoutOptionId === pt.selectedId));
      return (0, Dt.jsx)("section", {
        className: "BoardDetail",
        children: At && (0, Dt.jsx)(Pp, {
          view: pt,
          controller: ht,
          slot: Rt,
          option: At
        })
      })
    }

    function vp(tt) {
      let {
        view: pt,
        controller: ht
      } = tt;
      const {
        t: Lt
      } = (0, mt.A)(), Rt = pt.loadout, At = Bp();
      return (0, Dt.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": Lt(`${Mt}:loadoutKit`),
        children: [Rt.loadoutSlots.map((tt => {
          const Rt = tt.loadoutSlotOptions.find((pt => pt.loadoutOptionId === tt.loadoutSlotEquippedId));
          return (0, Dt.jsxs)("button", {
            ref: At("section", tt.loadoutSlotKind),
            type: "button",
            className: et()("LoadoutKitSlot", {
              Selected: pt.slot === tt.loadoutSlotKind
            }),
            onClick: () => {
              ht.selectSlot(tt.loadoutSlotKind)
            },
            children: [(0, Dt.jsx)("span", {
              className: "LoadoutKitIcon",
              children: Rt && (0, Dt.jsx)(lt, {
                itemName: Rt.loadoutOptionIcon
              })
            }), (0, Dt.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, Dt.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, Dt.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: Lt(Ip[tt.loadoutSlotKind])
                }), Rt && (0, Dt.jsx)(pp.c, {
                  owned: Rt.loadoutOptionOwnedTier,
                  total: Rt.loadoutOptionTiers.length
                })]
              }), (0, Dt.jsx)("span", {
                className: "LoadoutKitName",
                children: null === Rt || void 0 === Rt ? void 0 : Rt.loadoutOptionName
              })]
            })]
          }, tt.loadoutSlotKind)
        })), (0, Dt.jsx)(Zp, {
          view: pt,
          controller: ht
        })]
      })
    }

    function Zp(tt) {
      let {
        view: pt,
        controller: ht
      } = tt;
      const {
        t: Lt
      } = (0, mt.A)(), Rt = pt.loadout, At = Rt.loadoutPerks.filter((tt => tt.loadoutPerkEquipped)), bt = Bp();
      return (0, Dt.jsxs)("button", {
        ref: bt("section", "loadoutPerks"),
        type: "button",
        className: et()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === pt.slot
        }),
        onClick: () => {
          ht.selectSlot("loadoutPerks")
        },
        children: [(0, Dt.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, Dt.jsx)("span", {
            className: "LoadoutKitLabel",
            children: Lt(Ip.loadoutPerks)
          }), (0, Dt.jsx)("span", {
            className: "LoadoutPerkCount",
            children: Lt(`${Mt}:loadoutPerkCount`, {
              equipped: String(At.length),
              max: String(Rt.loadoutMaxPerks)
            })
          })]
        }), (0, Dt.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: Rt.loadoutMaxPerks
          }, ((tt, pt) => {
            const ht = At[pt];
            return (0, Dt.jsxs)("span", {
              className: et()("LoadoutSocket", {
                Filled: ht,
                Empty: !ht
              }),
              children: [(0, Dt.jsx)("span", {
                className: "LoadoutSocketWell",
                children: ht && (0, Dt.jsx)(lt, {
                  itemName: ht.loadoutPerkIcon
                })
              }), (0, Dt.jsx)("span", {
                className: "LoadoutSocketName",
                children: ht ? ht.loadoutPerkName : Lt(`${Mt}:loadoutPerkSocketEmpty`)
              })]
            }, pt)
          }))
        })]
      })
    }

    function yp(tt) {
      let {
        icon: pt,
        name: ht,
        selected: Lt,
        equipped: Rt,
        locked: At,
        ownedTier: bt,
        tiers: Ut,
        buttonRef: Gt,
        onSelect: et
      } = tt;
      const {
        t: kt
      } = (0, mt.A)();
      return (0, Dt.jsxs)(ut, {
        icon: (0, Dt.jsx)(lt, {
          itemName: pt
        }),
        name: ht,
        selected: Lt,
        locked: At,
        buttonRef: Gt,
        onSelect: et,
        children: [Rt && (0, Dt.jsx)("span", {
          className: "BoardBadge",
          children: kt(`${Mt}:loadoutEquippedBadge`)
        }), At && (0, Dt.jsx)("span", {
          className: "BoardBadge Muted",
          children: kt(`${Mt}:loadoutLocked`)
        }), !At && (0, Dt.jsx)(pp.c, {
          owned: bt,
          total: Ut
        })]
      })
    }

    function Np(tt) {
      let {
        view: pt,
        controller: ht
      } = tt;
      const Lt = pt.loadout,
        Rt = Bp();
      if ("loadoutPerks" === pt.slot) return (0, Dt.jsx)("div", {
        className: "BoardTiles",
        children: Lt.loadoutPerks.map((tt => (0, Dt.jsx)(yp, {
          icon: tt.loadoutPerkIcon,
          name: tt.loadoutPerkName,
          selected: pt.selectedId === tt.loadoutPerkId,
          equipped: tt.loadoutPerkEquipped,
          locked: !tt.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: Rt("BO", tt.loadoutPerkId),
          onSelect: () => {
            ht.select(tt.loadoutPerkId)
          }
        }, tt.loadoutPerkId)))
      });
      const At = Ap(Lt, pt.slot);
      return (0, Dt.jsx)("div", {
        className: "BoardTiles",
        children: At.loadoutSlotOptions.map((tt => (0, Dt.jsx)(yp, {
          icon: tt.loadoutOptionIcon,
          name: tt.loadoutOptionName,
          selected: pt.selectedId === tt.loadoutOptionId,
          equipped: At.loadoutSlotEquippedId === tt.loadoutOptionId,
          locked: 0 === tt.loadoutOptionOwnedTier,
          ownedTier: tt.loadoutOptionOwnedTier,
          tiers: tt.loadoutOptionTiers.length,
          buttonRef: Rt("BO", tt.loadoutOptionId),
          onSelect: () => {
            ht.select(tt.loadoutOptionId)
          }
        }, tt.loadoutOptionId)))
      })
    }

    function wp(tt) {
      let {
        loadout: pt
      } = tt;
      return (0, Dt.jsx)(gt, {
        coins: pt.loadoutCoins,
        children: pt.loadoutHeldParts.filter((tt => tt.loadoutHeldPartAmount > 0)).map((tt => (0, Dt.jsx)(st, {
          itemName: tt.loadoutHeldPartItem,
          amount: tt.loadoutHeldPartAmount
        }, tt.loadoutHeldPartCurrency)))
      })
    }

    function xp(tt) {
      let {
        controller: pt
      } = tt;
      const ht = (0, kt.i)(rp, pt.getSnapshot()),
        {
          t: Lt
        } = (0, mt.A)();
      if (null === ht.loadout) return null;
      const Rt = ht.notice;
      return (0, Dt.jsx)(Cp, {
        view: ht,
        onDismiss: pt.dismiss,
        children: (0, Dt.jsxs)(jt, {
          open: ht.open,
          onDismiss: pt.dismiss,
          title: Lt(`${Mt}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, Dt.jsx)(wp, {
            loadout: ht.loadout
          }),
          statusRefused: null === Rt || void 0 === Rt ? void 0 : Rt.loadoutNoticeRefused,
          status: (0, Dt.jsxs)(Dt.Fragment, {
            children: [(0, Dt.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: Lt(`${Mt}:loadoutRadioBadge`)
            }), null !== Rt && Lt(`${Mt}:${Rt.loadoutNoticeKey}`, {
              name: Rt.loadoutNoticeName,
              tier: (0, tp.P)(Rt.loadoutNoticeTier),
              max: String(ht.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, Dt.jsx)(vp, {
            view: ht,
            controller: pt
          }), (0, Dt.jsx)(Np, {
            view: ht,
            controller: pt
          }), (0, Dt.jsx)(np, {
            view: ht,
            controller: pt
          })]
        })
      })
    }

    function Hp(tt, pt, ht) {
      const Lt = tt.locatorEntries.find((tt => tt.locatorEntryId === ht));
      if (!Lt) return null;
      const Rt = Lt.locatorEntryName;
      if ("locatorDisarm" === pt) return Lt.locatorEntryArmed ? {
        board: Vp(tt, null),
        notice: cp("locatorNoticeDisarmed", Rt)
      } : null;
      if ("locatorArm" === pt) return Lt.locatorEntryOwned && !Lt.locatorEntryArmed ? {
        board: Vp(tt, ht),
        notice: cp("locatorNoticeArmed", Rt)
      } : null;
      if (Lt.locatorEntryOwned || tt.locatorCoins < Lt.locatorEntryPrice) return null;
      const At = Vp({
        ...tt,
        locatorCoins: tt.locatorCoins - Lt.locatorEntryPrice
      }, ht);
      return {
        board: {
          ...At,
          locatorEntries: At.locatorEntries.map((tt => tt.locatorEntryId === ht ? {
            ...tt,
            locatorEntryOwned: !0
          } : tt))
        },
        notice: cp("locatorNoticeBought", Rt)
      }
    }

    function Vp(tt, pt) {
      return {
        ...tt,
        locatorEntries: tt.locatorEntries.map((tt => {
          const ht = tt.locatorEntryId === pt;
          return tt.locatorEntryArmed === ht ? tt : {
            ...tt,
            locatorEntryArmed: ht
          }
        }))
      }
    }

    function cp(tt, pt) {
      return {
        locatorNoticeKey: tt,
        locatorNoticeRefused: !1,
        locatorNoticeName: pt
      }
    }
    const zp = "containmentLocatorView";
    class ap extends hp {
      constructor(tt, pt, ht, Lt) {
        super(tt, pt, ht, Lt, ((tt, pt) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: tt,
            locatorAnomalyId: pt
          }
        })), Hp), this.snapshot = this.buildSnapshot()
      }
      messageOpens(tt) {
        return tt.locatorMessageOpens
      }
      messageNotice(tt) {
        return tt.locatorNotice
      }
      openingSelection(tt) {
        var pt;
        const ht = tt.locatorEntries;
        return (null !== (pt = ht.find((tt => tt.locatorEntryArmed))) && void 0 !== pt ? pt : ht[0]).locatorEntryId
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
    const Ep = {
        locatorContained: `${Mt}:locatorFlavourContained`,
        locatorEncountered: `${Mt}:locatorFlavourEncountered`,
        locatorUnseen: `${Mt}:locatorFlavourUnseen`
      },
      Sp = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${Mt}:locatorAttunedNormal`,
        codexHardOnly: `${Mt}:locatorAttunedHard`
      };

    function Jp() {
      return (0, Dt.jsx)(Dt.Fragment, {
        children: Array.from({
          length: 5
        }, ((tt, pt) => (0, Dt.jsx)("span", {
          className: "LocatorFly",
          children: (0, Dt.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, pt)))
      })
    }

    function th(tt) {
      let {
        entry: pt
      } = tt;
      const {
        t: ht
      } = (0, mt.A)();
      return pt.locatorEntryArmed ? (0, Dt.jsx)("span", {
        className: "BoardBadge Armed",
        children: ht(`${Mt}:locatorArmedBadge`)
      }) : pt.locatorEntryOwned ? (0, Dt.jsx)("span", {
        className: "BoardBadge",
        children: ht(`${Mt}:locatorOwnedBadge`)
      }) : null
    }

    function ph(tt) {
      let {
        entry: pt,
        coins: ht,
        inTile: Lt = !1
      } = tt;
      return (0, Dt.jsx)(st, {
        itemName: Ct,
        amount: pt.locatorEntryPrice,
        held: ht,
        inTile: Lt
      })
    }

    function hh(tt) {
      let {
        view: pt,
        controller: ht,
        entry: Lt
      } = tt;
      const {
        t: Rt
      } = (0, mt.A)(), At = Lt.locatorEntryId, bt = pt.locators.locatorEntries.find((tt => tt.locatorEntryArmed && tt !== Lt));
      return (0, Dt.jsxs)("div", {
        className: "BoardActions",
        children: [Lt.locatorEntryArmed && (0, Dt.jsx)(rt.S, {
          disabled: pt.pending,
          onClick: () => {
            ht.act("locatorDisarm", At)
          },
          children: Rt(`${Mt}:locatorDisarm`)
        }), Lt.locatorEntryOwned && !Lt.locatorEntryArmed && (0, Dt.jsx)(rt.e, {
          disabled: pt.pending,
          onClick: () => {
            ht.act("locatorArm", At)
          },
          children: Rt(`${Mt}:locatorArm`)
        }), !Lt.locatorEntryOwned && (0, Dt.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, Dt.jsx)(ph, {
            entry: Lt,
            coins: pt.locators.locatorCoins
          }), (0, Dt.jsx)(rt.m, {
            disabled: pt.locators.locatorCoins < Lt.locatorEntryPrice || pt.pending,
            onClick: () => {
              ht.act("locatorBuy", At)
            },
            children: Rt(`${Mt}:locatorBuy`)
          })]
        }), bt && !Lt.locatorEntryArmed && (0, Dt.jsx)("span", {
          className: "BoardHint",
          children: Rt(`${Mt}:locatorReplacesHint`, {
            name: bt.locatorEntryName
          })
        })]
      })
    }

    function Lh(tt) {
      let {
        entry: pt
      } = tt;
      return "locatorUnseen" === pt.locatorEntryStanding ? (0, Dt.jsx)(lt, {
        itemName: "Compass"
      }) : (0, Dt.jsx)(Xt, {
        anomalyId: pt.locatorEntryId,
        caught: "locatorContained" === pt.locatorEntryStanding
      })
    }

    function Rh(tt) {
      let {
        view: pt,
        controller: ht,
        entry: Lt
      } = tt;
      const {
        t: Rt
      } = (0, mt.A)(), At = Sp[Lt.locatorEntryDifficulty];
      return (0, Dt.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, Dt.jsxs)("div", {
          className: et()("LocatorLabel", {
            Armed: Lt.locatorEntryArmed
          }),
          children: [(0, Dt.jsx)(Pt, {
            icon: (0, Dt.jsx)(Lh, {
              entry: Lt
            }),
            name: Rt(`${Mt}:locatorName`, {
              name: Lt.locatorEntryName
            }),
            children: (0, Dt.jsx)(th, {
              entry: Lt
            })
          }), (0, Dt.jsx)("p", {
            className: "BoardDescription",
            children: Rt(Lt.locatorEntryArmed ? `${Mt}:locatorFlavourArmed` : Ep[Lt.locatorEntryStanding])
          }), null !== At && (0, Dt.jsx)("p", {
            className: "LocatorAttuned",
            children: Rt(At)
          }), (0, Dt.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: Rt(`${Mt}:locatorUsage`)
          })]
        }), (0, Dt.jsx)(hh, {
          view: pt,
          controller: ht,
          entry: Lt
        })]
      })
    }

    function Ah(tt) {
      let {
        controller: pt
      } = tt;
      const ht = (0, kt.i)(zp, pt.getSnapshot()),
        {
          t: Lt
        } = (0, mt.A)(),
        Rt = ht.locators;
      if (null === Rt) return null;
      const At = Rt.locatorEntries.find((tt => tt.locatorEntryId === ht.selectedId)),
        bt = ht.notice;
      return (0, Dt.jsxs)(jt, {
        open: ht.open,
        onDismiss: pt.dismiss,
        title: Lt(`${Mt}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, Dt.jsx)(Jp, {}),
        headerExtra: (0, Dt.jsx)(gt, {
          coins: Rt.locatorCoins
        }),
        statusRefused: null === bt || void 0 === bt ? void 0 : bt.locatorNoticeRefused,
        status: (0, Dt.jsxs)(Dt.Fragment, {
          children: [(0, Dt.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: Lt(`${Mt}:locatorKeeperName`)
          }), null !== bt && Lt(`${Mt}:${bt.locatorNoticeKey}`, {
            name: bt.locatorNoticeName
          })]
        }),
        children: [(0, Dt.jsx)("div", {
          className: "BoardTiles",
          children: Rt.locatorEntries.map((tt => (0, Dt.jsxs)(ut, {
            icon: (0, Dt.jsx)(Lh, {
              entry: tt
            }),
            name: tt.locatorEntryName,
            selected: tt === At,
            locked: !1,
            className: et()("LocatorTag", {
              Armed: tt.locatorEntryArmed
            }),
            onSelect: () => {
              pt.select(tt.locatorEntryId)
            },
            children: [(0, Dt.jsx)(th, {
              entry: tt
            }), !tt.locatorEntryOwned && (0, Dt.jsx)(ph, {
              entry: tt,
              coins: Rt.locatorCoins,
              inTile: !0
            })]
          }, tt.locatorEntryId)))
        }), (0, Dt.jsx)(Rh, {
          view: ht,
          controller: pt,
          entry: At
        })]
      })
    }

    function bh(tt) {
      let {
        loadout: pt,
        codex: ht,
        locator: Lt
      } = tt;
      return (0, Dt.jsxs)(Dt.Fragment, {
        children: [(0, Dt.jsx)(xp, {
          controller: pt
        }), (0, Dt.jsx)(Jt, {
          controller: ht
        }), (0, Dt.jsx)(Ah, {
          controller: Lt
        })]
      })
    }
    var Uh = ht(42693);
    class Gh {
      constructor(tt) {
        this.sendMessageToServer = tt, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(tt, pt) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, pt(), this.notify()
        }), Uh.b), this.sendMessageToServer(tt), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const tt of this.listeners) tt()
      }
    }
    var eh = ht(42803);
    const kh = new Map([
      ["npc_general", ip],
      ["npc_tentacle_guy", eh]
    ]);

    function mh(tt) {
      const pt = kh.get(tt);
      if (void 0 === pt) return null;
      const ht = document.createElement("img");
      return ht.src = pt, ht.alt = "", ht.draggable = !1, ht.style.imageRendering = "pixelated", ht
    }
    const Th = function() {
      let tt, pt = !1,
        ht = null,
        Gt = null;
      const et = [],
        kt = tt => {
          for (const pt of et) pt !== tt && pt.close();
          (0, Ut.x)()
        },
        mt = tt => {
          tt && (0, Ut.j)()
        },
        Tt = new Gh((pt => {
          tt.sendMessageToServer(pt.messageType, pt.data)
        })),
        Ot = new fp((tt => {
          bt.m.bm(rp, tt, !0)
        }), kt, mt, Tt),
        rt = new vt((tt => {
          bt.m.bm(nt, tt, !0)
        }), kt, mt),
        ft = new ap((tt => {
          bt.m.bm(zp, tt, !0)
        }), kt, mt, Tt);
      et.push(Ot, rt, ft);
      return {
        onCreate: pt => {
          tt = pt, ht = (0, Ut.L)(null, {
            content: (0, Lt.createElement)(bh, {
              loadout: Ot,
              codex: rt,
              locator: ft
            }),
            onClose: () => {
              for (const tt of et) tt.close()
            }
          }), Gt = (0, At.i)(mh)
        },
        onReceivedMessageFromServer: (tt, pt) => {
          "containmentLoadout" === tt ? Ot.dm(pt) : "containmentLoadoutClose" === tt ? Ot.isOpen() && (Ot.close(), (0, Ut.i)()) : "containmentCodex" === tt ? rt.dm(pt) : "containmentLocator" === tt && ft.dm(pt)
        },
        Pm: () => {
          pt || Rt.b.get("loadingOverlayVisible") || (pt = !0, tt.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var tt, pt;
          null === (tt = ht) || void 0 === tt || tt(), ht = null, null === (pt = Gt) || void 0 === pt || pt(), Gt = null;
          for (const ht of et) ht.dispose();
          Tt.dispose()
        }
      }
    }
  },
  43782: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  43787: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  43796: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  43804: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  43808: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  43816: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  43825: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  43830: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  43833: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  43838: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  43844: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  43851: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  43858: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  43862: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  43865: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  43872: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  43875: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  43884: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  43887: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  43889: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  43891: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  43896: (tt, pt, ht) => {
    tt.exports = ht.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);