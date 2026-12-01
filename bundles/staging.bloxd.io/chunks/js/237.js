export const id = 237;
export const ids = [237];
export const modules = {
  41979: (ee, Me, Pe) => {
    var Be = {
      "./breach-zero-uncaught.webp": 41987,
      "./breach-zero.webp": 41993,
      "./brood-father-uncaught.webp": 41998,
      "./brood-father.webp": 42003,
      "./carousel-uncaught.webp": 42009,
      "./carousel.webp": 42012,
      "./deadlock-uncaught.webp": 42016,
      "./deadlock.webp": 42018,
      "./doom-warlord-uncaught.webp": 42025,
      "./doom-warlord.webp": 42034,
      "./frost-revenant-uncaught.webp": 42042,
      "./frost-revenant.webp": 42046,
      "./hollow-choir-uncaught.webp": 42049,
      "./hollow-choir.webp": 42052,
      "./magma-warden-uncaught.webp": 42055,
      "./magma-warden.webp": 42063,
      "./patient-zero-uncaught.webp": 42068,
      "./patient-zero.webp": 42074,
      "./siege-engine-uncaught.webp": 42076,
      "./siege-engine.webp": 42081,
      "./warp-stalker-uncaught.webp": 42089,
      "./warp-stalker.webp": 42092
    };

    function fe(ee) {
      var Me = Ee(ee);
      return Pe(Me)
    }

    function Ee(ee) {
      if (!Pe.o(Be, ee)) {
        var Me = new Error("Cannot find module '" + ee + "'");
        throw Me.code = "MODULE_NOT_FOUND", Me
      }
      return Be[ee]
    }
    fe.keys = function() {
      return Object.keys(Be)
    }, fe.resolve = Ee, ee.exports = fe, fe.id = 41979
  },
  36159: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne
    });
    var Be = Pe(1251),
      fe = Pe.n(Be),
      Ee = Pe(1456);

    function Ne(ee) {
      let {
        owned: Me,
        total: Pe
      } = ee;
      return Pe <= 1 ? null : (0, Ee.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: Pe
        }, ((ee, Pe) => (0, Ee.jsx)("span", {
          className: fe()("TierPip", {
            Filled: Pe < Me
          })
        }, Pe)))
      })
    }
  },
  41970: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => UP
    });
    var Be = Pe(59);
    var fe = Pe(24),
      Ee = Pe(2256),
      Ne = Pe(26),
      Qe = Pe(3547),
      Fe = Pe(1251),
      ge = Pe.n(Fe),
      Ue = Pe(1697),
      Ke = Pe(1355),
      ke = Pe(5522),
      ie = Pe(1602),
      de = Pe(1702),
      me = Pe(2261),
      Oe = Pe(1617),
      Re = Pe(2242),
      ue = Pe(2306),
      Ze = Pe(228);
    const Se = Pe(41979),
      re = Object.fromEntries(Se.keys().map((ee => [ee.replace(/^\.\/(.*)\.webp$/, "$1"), Se(ee)]))),
      Ie = new Set;

    function De(ee, Me) {
      const Pe = Me ? ee : `${ee}-uncaught`,
        Be = (0, Ze.c)(re, Pe);
      return void 0 !== Be || Ie.has(Pe) || (Ie.add(Pe), console.warn(`Containment Breach has no mugshot ${Pe}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), Be
    }
    var be = Pe(1456);
    const ve = "containmentBreach",
      ne = "Gold Coin";

    function Ae(ee) {
      let {
        open: Me,
        onDismiss: Pe,
        title: Be,
        className: fe,
        decor: Ee,
        headerExtra: Ne,
        status: Qe,
        statusRefused: Fe = !1,
        children: Ue
      } = ee;
      const Ke = `${fe}Title`;
      return (0, be.jsx)(ke.c, {
        show: Me,
        close: Pe,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, be.jsxs)("section", {
          className: ge()("ContainmentBoardPanel", fe),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Ke,
          children: [Ee && (0, be.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: Ee
          }), (0, be.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, be.jsx)("h2", {
              id: Ke,
              className: "VisuallyHidden",
              children: Be
            }), Ne, (0, be.jsx)(de.n, {
              onClick: Pe
            })]
          }), (0, be.jsx)("div", {
            className: "BoardBody",
            children: Ue
          }), void 0 !== Qe && (0, be.jsx)("footer", {
            className: ge()("BoardStatus", {
              Refused: Fe
            }),
            children: Qe
          })]
        })
      })
    }

    function ae(ee) {
      let {
        itemName: Me
      } = ee;
      return (0, be.jsx)(me.d, {
        itemName: Me,
        amount: 0
      })
    }

    function oe(ee) {
      let {
        anomalyId: Me,
        caught: Pe
      } = ee;
      const fe = (0, Be.useRef)(null);
      return (0, ie.d)(fe, !Pe), (0, be.jsx)("span", {
        ref: fe,
        className: ge()("BoardMugshot", {
          Uncaught: !Pe
        }),
        children: (0, be.jsx)("img", {
          src: De(Me, Pe),
          alt: "",
          draggable: !1
        })
      })
    }

    function we(ee) {
      let {
        itemName: Me,
        amount: Pe,
        Gg: Be,
        inTile: fe = !1
      } = ee;
      return (0, be.jsx)(Oe.g, {
        delayShow: 200,
        hoverOnly: fe,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, be.jsx)(Xe, {
          itemName: Me,
          amount: Pe,
          Gg: Be
        }),
        children: (0, be.jsxs)("span", {
          className: ge()("BoardChip", {
            Short: void 0 !== Be && Be < Pe
          }),
          children: [(0, be.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, be.jsx)(ae, {
              itemName: Me
            })
          }), Pe.toLocaleString()]
        })
      })
    }
    const Je = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function Xe(ee) {
      var Me;
      let {
        itemName: Pe,
        amount: Be,
        Gg: fe
      } = ee;
      const {
        t: Ee
      } = (0, Ke.A)(), Ne = (0, ue.e)("itemInfo", (ee => ee[Pe])), {
        lore: Qe,
        droppedBy: Fe
      } = function(ee) {
        if ("string" !== typeof ee) return {
          lore: ee,
          droppedBy: null
        };
        const Me = Je.exec(ee);
        return null === Me ? {
          lore: ee,
          droppedBy: null
        } : {
          lore: "" === Me[1] ? void 0 : Me[1],
          droppedBy: Me[2]
        }
      }(null === Ne || void 0 === Ne ? void 0 : Ne.description);
      return (0, be.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, be.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, be.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, be.jsx)(ae, {
              itemName: Pe
            })
          }), (0, be.jsx)(Re.e, {
            text: null !== (Me = null === Ne || void 0 === Ne ? void 0 : Ne.displayName) && void 0 !== Me ? Me : Pe,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== Qe || null !== Fe) && (0, be.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== Qe && (0, be.jsx)(Re.e, {
            text: Qe,
            className: "BoardChipTooltipDescription"
          }), null !== Fe && (0, be.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, be.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: Ee(`${ve}:chipDroppedBy`)
            }), Fe]
          })]
        }), void 0 !== fe && (0, be.jsxs)("div", {
          className: ge()("BoardChipTooltipHeld", {
            Short: fe < Be
          }),
          children: [(0, be.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: Ee(`${ve}:chipYouHave`)
          }), (0, be.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, be.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: fe.toLocaleString()
            }), ` / ${Be.toLocaleString()}`]
          }), (0, be.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, be.jsx)("span", {
              style: {
                width: (Be > 0 ? 100 * Math.min(1, fe / Be) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function le(ee) {
      let {
        icon: Me,
        name: Pe,
        selected: Be,
        locked: fe,
        className: Ee,
        buttonRef: Ne,
        onSelect: Qe,
        children: Fe
      } = ee;
      return (0, be.jsxs)("button", {
        ref: Ne,
        type: "button",
        className: ge()("BoardTile", Ee, {
          Selected: Be,
          Locked: fe
        }),
        onClick: Qe,
        children: [(0, be.jsx)("span", {
          className: "BoardTileIcon",
          children: Me
        }), (0, be.jsx)("span", {
          className: "BoardTileName",
          children: Pe
        }), Fe]
      })
    }

    function Ge(ee) {
      let {
        icon: Me,
        name: Pe,
        children: Be
      } = ee;
      return (0, be.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, be.jsx)("span", {
          className: "BoardDetailIcon",
          children: Me
        }), (0, be.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, be.jsx)("h3", {
            children: Pe
          }), (0, be.jsx)("span", {
            className: "BoardDetailStatus",
            children: Be
          })]
        })]
      })
    }

    function Ve(ee) {
      let {
        coins: Me,
        children: Pe
      } = ee;
      return (0, be.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, be.jsx)(we, {
          itemName: ne,
          amount: Me
        }), Pe]
      })
    }
    var ye = Pe(41104);
    const Le = "containmentCodexView";
    class Ce extends ye.d {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = ee => {
          this.selectedId = ee, this.emit()
        }
      }
      ZK(ee) {
        this.entries = ee.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const We = {
        codexAnyDifficulty: `${ve}:codexNeedsAny`,
        codexNormalOnly: `${ve}:codexNeedsNormal`,
        codexHardOnly: `${ve}:codexNeedsHard`
      },
      Ye = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      Te = {
        codexContained: `${ve}:codexContainedBadge`,
        codexEncountered: `${ve}:codexEncounteredBadge`,
        codexUnidentified: `${ve}:codexUnidentifiedBadge`
      },
      xe = ["94%", "81%", "88%", "46%", "72%"];

    function He(ee) {
      let {
        entry: Me
      } = ee;
      const {
        t: Pe
      } = (0, Ke.A)();
      return (0, be.jsx)("span", {
        className: ge()("BoardBadge", Ye[Me.codexEntryState]),
        children: Pe(Te[Me.codexEntryState])
      })
    }

    function qe(ee) {
      const {
        t: Me
      } = (0, Ke.A)();
      return "codexUnidentified" === ee.codexEntryState ? Me(`${ve}:codexUnidentifiedName`) : ee.codexEntryName
    }

    function ze(ee) {
      let {
        entry: Me
      } = ee;
      return "codexUnidentified" === Me.codexEntryState ? (0, be.jsx)(ae, {
        itemName: "Book"
      }) : (0, be.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, be.jsx)(oe, {
          anomalyId: Me.codexEntryId,
          caught: "codexContained" === Me.codexEntryState
        }), (0, be.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function pe(ee) {
      let {
        entry: Me,
        selected: Pe,
        onSelect: Be
      } = ee;
      const fe = "codexUnidentified" === Me.codexEntryState;
      return (0, be.jsxs)(le, {
        icon: (0, be.jsx)(ze, {
          entry: Me
        }),
        name: qe(Me),
        selected: Pe,
        locked: fe,
        className: ge()("CodexFolder", Ye[Me.codexEntryState]),
        onSelect: () => {
          Be(Me.codexEntryId)
        },
        children: [!fe && (0, be.jsx)(He, {
          entry: Me
        }), fe && (0, be.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function ce(ee) {
      let {
        count: Me
      } = ee;
      const Pe = [];
      for (let Be = Math.min(Me, 25); Be > 0; Be -= 5) Pe.push(Math.min(Be, 5));
      return (0, be.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: Pe.map(((ee, Me) => (0, be.jsx)("span", {
          className: ge()("CodexTallyGroup", {
            Gate: 5 === ee
          }),
          children: Array.from({
            length: Math.min(ee, 4)
          }, ((ee, Me) => (0, be.jsx)("span", {
            className: "CodexTallyMark"
          }, Me)))
        }, Me)))
      })
    }

    function je(ee) {
      let {
        contained: Me,
        total: Pe
      } = ee;
      const {
        t: Be
      } = (0, Ke.A)();
      return (0, be.jsxs)("div", {
        className: "CodexProgress",
        children: [Be(`${ve}:codexProgress`, {
          contained: String(Me),
          total: String(Pe)
        }), (0, be.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, be.jsx)("span", {
            style: {
              width: Me / Pe * 100 + "%"
            }
          })
        })]
      })
    }

    function se(ee) {
      let {
        entry: Me,
        fileNumber: Pe
      } = ee;
      const {
        t: Be
      } = (0, Ke.A)(), fe = "codexContained" === Me.codexEntryState;
      return (0, be.jsx)("section", {
        className: "BoardDetail",
        children: (0, be.jsxs)("article", {
          className: ge()("CodexDossier", Ye[Me.codexEntryState]),
          children: [(0, be.jsx)("span", {
            className: "CodexFileNumber",
            children: Be(`${ve}:codexFileNumber`, {
              number: String(Pe).padStart(3, "0")
            })
          }), (0, be.jsx)(Ge, {
            icon: (0, be.jsx)(ze, {
              entry: Me
            }),
            name: qe(Me),
            children: (0, be.jsx)(He, {
              entry: Me
            })
          }), fe && (0, be.jsxs)(be.Fragment, {
            children: [(0, be.jsx)("p", {
              className: "BoardDescription",
              children: Me.codexEntryLore
            }), (0, be.jsxs)("p", {
              className: "CodexTally",
              children: [Be(`${ve}:codexContainments`, {
                count: String(Me.codexEntryContainedCount)
              }), (0, be.jsx)(ce, {
                count: Me.codexEntryContainedCount
              })]
            }), (0, be.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: Be(`${ve}:codexContainedBadge`)
            })]
          }), !fe && (0, be.jsxs)(be.Fragment, {
            children: [(0, be.jsxs)("div", {
              className: "CodexRedaction",
              children: [xe.map((ee => (0, be.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: ee
                }
              }, ee))), (0, be.jsx)("p", {
                className: "CodexRedacted",
                children: Be(`${ve}:codexRedacted`)
              })]
            }), "" !== Me.codexEntryHint && (0, be.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, be.jsx)("h4", {
                children: Be(`${ve}:codexHintLabel`)
              }), (0, be.jsx)("p", {
                children: Me.codexEntryHint
              })]
            }), (0, be.jsx)("p", {
              className: "CodexClearance",
              children: Be(We[Me.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function he(ee) {
      let {
        controller: Me
      } = ee;
      const Pe = (0, Ue.i)(Le, Me.getSnapshot()),
        {
          t: Be
        } = (0, Ke.A)();
      if (0 === Pe.entries.length) return null;
      const fe = Pe.entries.find((ee => ee.codexEntryId === Pe.selectedId)),
        Ee = Pe.entries.filter((ee => "codexContained" === ee.codexEntryState)).length,
        Ne = Pe.entries.map((ee => ee.codexEntryId)).sort().indexOf(fe.codexEntryId) + 1;
      return (0, be.jsxs)(Ae, {
        open: Pe.open,
        onDismiss: Me.dismiss,
        title: Be(`${ve}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, be.jsx)(je, {
          contained: Ee,
          total: Pe.entries.length
        }),
        children: [(0, be.jsx)("div", {
          className: "BoardTiles",
          children: Pe.entries.map((ee => (0, be.jsx)(pe, {
            entry: ee,
            selected: ee === fe,
            onSelect: Me.select
          }, ee.codexEntryId)))
        }), (0, be.jsx)(se, {
          entry: fe,
          fileNumber: Ne
        })]
      })
    }
    var te = Pe(349),
      eM = Pe(36159);
    class MM extends ye.d {
      constructor(ee, Me, Pe, Be, fe, Ee) {
        super(ee, Me, Pe), this.pacer = Be, this.command = fe, this.predict = Ee, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribePacer = void 0, this.select = ee => {
          this.selectedId = ee, this.emit()
        }, this.act = (ee, Me) => {
          if (!this.open || null === this.board || !this.pacer.send(`${this.command} ${ee} ${Me}`, this.rollBack)) return;
          const Pe = this.predict(this.board, ee, Me);
          null !== Pe && (this.board = Pe.board, this.notice = Pe.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribePacer = Be.subscribe((() => {
          this.emit()
        }))
      }
      ZK(ee) {
        const Me = this.messageOpens(ee);
        if (Me && this.open) return this.board === this.confirmed && (this.board = ee), this.confirmed = ee, void this.emit();
        if (this.board = ee, this.confirmed = ee, this.pacer.onReply(), Me) return this.notice = null, this.selectedId = this.openingSelection(ee), void this.show();
        const Pe = this.messageNotice(ee);
        null !== Pe && (this.notice = Pe), this.emit()
      }
      dispose() {
        this.unsubscribePacer(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function PM(ee, Me) {
      return ee.loadoutCoins >= Me.loadoutCostCoins && Me.loadoutCostParts.every((Me => function(ee, Me) {
        return BM(ee, Me).loadoutHeldPartAmount
      }(ee, Me.loadoutPartCurrency) >= Me.loadoutPartAmount))
    }

    function BM(ee, Me) {
      return ee.loadoutHeldParts.find((ee => ee.loadoutHeldPartCurrency === Me))
    }

    function fM(ee, Me) {
      return ee.loadoutSlots.find((ee => ee.loadoutSlotKind === Me))
    }

    function EM(ee) {
      return ee.loadoutPerks.filter((ee => ee.loadoutPerkEquipped)).length >= ee.loadoutMaxPerks
    }

    function NM(ee, Me, Pe) {
      for (const fe of ee.loadoutSlots) {
        const Be = fe.loadoutSlotOptions.find((ee => ee.loadoutOptionId === Pe));
        if (Be) return "loadoutArmour" === fe.loadoutSlotKind ? FM(ee, fe, Be, Me) : QM(ee, fe, Be, Me)
      }
      const Be = ee.loadoutPerks.find((ee => ee.loadoutPerkId === Pe));
      return Be ? function(ee, Me, Pe) {
        const Be = Me.loadoutPerkOwned,
          fe = Me.loadoutPerkEquipped,
          Ee = Me.loadoutPerkName,
          Ne = EM(ee);
        if ("loadoutUnlock" === Pe) {
          if (Be || !PM(ee, Me.loadoutPerkCost)) return null;
          const Pe = {
            ...Me,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !Ne
          };
          return {
            board: UM(KM(ee, Me.loadoutPerkCost), Pe),
            notice: kM(Ne ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", Ee)
          }
        }
        if ("loadoutUpgrade" === Pe || !Be || "loadoutEquip" === Pe === fe || !fe && Ne) return null;
        return {
          board: UM(ee, {
            ...Me,
            loadoutPerkEquipped: !fe
          }),
          notice: kM(fe ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", Ee)
        }
      }(ee, Be, Me) : null
    }

    function QM(ee, Me, Pe, Be) {
      const fe = Pe.loadoutOptionOwnedTier,
        Ee = Pe.loadoutOptionName;
      if ("loadoutEquip" === Be) return 0 === fe ? null : {
        board: gM(ee, Me, Pe.loadoutOptionId, null),
        notice: kM("loadoutNoticeEquipped", Ee)
      };
      const Ne = "loadoutUnlock" === Be;
      if (Ne && 0 !== fe || "loadoutUpgrade" === Be && (0 === fe || fe >= Pe.loadoutOptionTiers.length) || "loadoutUnequip" === Be) return null;
      const Qe = Pe.loadoutOptionTiers[fe].loadoutTierCost;
      if (!PM(ee, Qe)) return null;
      const Fe = {
          ...Pe,
          loadoutOptionOwnedTier: fe + 1
        },
        ge = Ne ? Pe.loadoutOptionId : Me.loadoutSlotEquippedId;
      return {
        board: gM(KM(ee, Qe), Me, ge, Fe),
        notice: Ne ? kM("loadoutNoticeUnlocked", Ee) : kM("loadoutNoticeUpgraded", Ee, fe + 1)
      }
    }

    function FM(ee, Me, Pe, Be) {
      const fe = Pe.loadoutOptionOwnedTier > 0,
        Ee = Pe.loadoutOptionName;
      if ("loadoutEquip" === Be && fe) return {
        board: gM(ee, Me, Pe.loadoutOptionId, null),
        notice: kM("loadoutNoticeEquipped", Ee)
      };
      const Ne = Pe.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== Be || fe || !PM(ee, Ne) ? null : {
        board: gM(KM(ee, Ne), Me, Pe.loadoutOptionId, {
          ...Pe,
          loadoutOptionOwnedTier: 1
        }),
        notice: kM("loadoutNoticeUnlocked", Ee)
      }
    }

    function gM(ee, Me, Pe, Be) {
      const fe = {
        ...Me,
        loadoutSlotEquippedId: Pe,
        loadoutSlotOptions: Me.loadoutSlotOptions.map((ee => null !== Be && ee.loadoutOptionId === Be.loadoutOptionId ? Be : ee))
      };
      return {
        ...ee,
        loadoutSlots: ee.loadoutSlots.map((ee => ee === Me ? fe : ee))
      }
    }

    function UM(ee, Me) {
      return {
        ...ee,
        loadoutPerks: ee.loadoutPerks.map((ee => ee.loadoutPerkId === Me.loadoutPerkId ? Me : ee))
      }
    }

    function KM(ee, Me) {
      return {
        ...ee,
        loadoutCoins: ee.loadoutCoins - Me.loadoutCostCoins,
        loadoutHeldParts: ee.loadoutHeldParts.map((ee => {
          const Pe = Me.loadoutCostParts.find((Me => Me.loadoutPartCurrency === ee.loadoutHeldPartCurrency));
          return Pe ? {
            ...ee,
            loadoutHeldPartAmount: ee.loadoutHeldPartAmount - Pe.loadoutPartAmount
          } : ee
        }))
      }
    }

    function kM(ee, Me) {
      return {
        loadoutNoticeKey: ee,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: Me,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const iM = "containmentLoadoutView";
    class dM extends MM {
      constructor(ee, Me, Pe, Be) {
        super(ee, Me, Pe, Be, "loadout", NM), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = ee => {
          this.slot = ee, this.selectedId = mM(this.board, ee), this.emit()
        }
      }
      messageOpens(ee) {
        return ee.loadoutMessageOpens
      }
      messageNotice(ee) {
        return ee.loadoutNotice
      }
      openingSelection(ee) {
        return mM(ee, this.slot)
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

    function mM(ee, Me) {
      if ("loadoutPerks" === Me) {
        var Pe;
        const Me = ee.loadoutPerks;
        return (null !== (Pe = Me.find((ee => ee.loadoutPerkEquipped))) && void 0 !== Pe ? Pe : Me[0]).loadoutPerkId
      }
      return fM(ee, Me).loadoutSlotEquippedId
    }
    const OM = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var RM = Pe(39368),
      uM = Pe(1442);
    const ZM = {
        loadoutPrimary: `${ve}:loadoutSlotPrimary`,
        loadoutSecondary: `${ve}:loadoutSlotSecondary`,
        loadoutOffensive: `${ve}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${ve}:loadoutSlotSelfHelp`,
        loadoutArmour: `${ve}:loadoutSlotArmour`,
        loadoutPerks: `${ve}:loadoutSlotPerks`
      },
      SM = {
        section: "right",
        ki: "bottom",
        act: "top"
      },
      rM = (0, Be.createContext)({
        step: null,
        targetRef: () => {}
      });

    function IM() {
      const {
        step: ee,
        targetRef: Me
      } = (0, Be.useContext)(rM);
      return (Pe, Be) => (null === ee || void 0 === ee ? void 0 : ee.kind) === Pe && ee.id === Be ? Me : void 0
    }

    function DM(ee, Me) {
      const Pe = Me.loadoutTargetId;
      if ("loadoutPerks" === Me.loadoutTargetSection) {
        const Me = ee.loadoutPerks.find((ee => ee.loadoutPerkId === Pe));
        return {
          name: Me.loadoutPerkName,
          owned: Me.loadoutPerkOwned,
          equipped: Me.loadoutPerkEquipped
        }
      }
      const Be = fM(ee, Me.loadoutTargetSection),
        fe = Be.loadoutSlotOptions.find((ee => ee.loadoutOptionId === Pe));
      return {
        name: fe.loadoutOptionName,
        owned: fe.loadoutOptionOwnedTier > 0,
        equipped: Be.loadoutSlotEquippedId === Pe
      }
    }

    function bM(ee, Me, Pe, Be) {
      const [fe, Ee] = ee(`${ve}:${Me}`, {
        [Pe]: "\x01"
      }).split("\x01");
      return (0, be.jsxs)(be.Fragment, {
        children: [fe, (0, be.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: Be
        }), Ee]
      })
    }

    function vM(ee) {
      let {
        view: Me,
        onDismiss: Pe,
        children: fe
      } = ee;
      const {
        t: Ee
      } = (0, Ke.A)(), Ne = Me.loadout, Qe = Me.open ? Ne.loadoutWalkthrough.map((ee => ({
        target: ee,
        info: DM(Ne, ee)
      }))).find((ee => {
        let {
          info: Me
        } = ee;
        return !Me.equipped
      })) : void 0;
      let Fe = null,
        ge = null;
      if (void 0 !== Qe) {
        const {
          target: ee,
          info: Pe
        } = Qe;
        Me.slot !== ee.loadoutTargetSection ? (Fe = {
          kind: "section",
          id: ee.loadoutTargetSection
        }, ge = bM(Ee, "loadoutWalkthroughSection", "section", Ee(ZM[ee.loadoutTargetSection]))) : Me.selectedId !== ee.loadoutTargetId ? (Fe = {
          kind: "ki",
          id: ee.loadoutTargetId
        }, ge = bM(Ee, "loadoutWalkthroughPick", "name", Pe.name)) : (Fe = {
          kind: "act",
          id: ee.loadoutTargetId
        }, ge = bM(Ee, Pe.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", Pe.name))
      }
      const Ue = null === Fe ? null : function(ee) {
          return `${ee.kind}:${ee.id}`
        }(Fe),
        [ke, ie] = (0, Be.useState)(null),
        de = (0, Be.useCallback)((ee => {
          ie((Me => null !== ee ? {
            key: Ue,
            node: ee
          } : (null === Me || void 0 === Me ? void 0 : Me.key) === Ue ? null : Me))
        }), [Ue]),
        me = null !== Ue && (null === ke || void 0 === ke ? void 0 : ke.key) === Ue ? ke.node : null;
      return (0, be.jsxs)(rM.Provider, {
        value: {
          step: Fe,
          targetRef: de
        },
        children: [fe, null !== Fe && null !== me && (0, be.jsx)(nM, {
          target: me,
          placement: SM[Fe.kind],
          onDismiss: Pe,
          children: ge
        }, Ue)]
      })
    }

    function nM(ee) {
      let {
        target: Me,
        placement: Pe,
        onDismiss: fe,
        children: Ee
      } = ee;
      const {
        t: Ne
      } = (0, Ke.A)(), Qe = (0, Be.useRef)(Me);
      return Qe.current = Me, (0, uM.y)("popup", Qe, fe), (0, be.jsxs)(RM.d, {
        target: Me,
        placement: Pe,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, be.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, be.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: OM,
            alt: "",
            draggable: !1
          }), (0, be.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: Ne(`${ve}:operatorName`)
          }), (0, be.jsx)(de.n, {
            onClick: fe,
            ariaLabel: Ne(`${ve}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, be.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: Ee
        })]
      })
    }
    const AM = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function aM(ee) {
      let {
        cost: Me,
        loadout: Pe
      } = ee;
      const {
        t: Be
      } = (0, Ke.A)();
      return Me.loadoutCostCoins <= 0 && 0 === Me.loadoutCostParts.length ? (0, be.jsx)("span", {
        className: "LoadoutCost",
        children: Be(`${ve}:loadoutFree`)
      }) : (0, be.jsxs)("span", {
        className: "LoadoutCost",
        children: [Me.loadoutCostCoins > 0 && (0, be.jsx)(we, {
          itemName: ne,
          amount: Me.loadoutCostCoins,
          Gg: Pe.loadoutCoins
        }), Me.loadoutCostParts.map((ee => {
          const Me = BM(Pe, ee.loadoutPartCurrency);
          return (0, be.jsx)(we, {
            itemName: Me.loadoutHeldPartItem,
            amount: ee.loadoutPartAmount,
            Gg: Me.loadoutHeldPartAmount
          }, ee.loadoutPartCurrency)
        }))]
      })
    }
    const oM = {
      loadoutStatFireRate: `${ve}:loadoutUnitPerMinute`,
      loadoutStatReload: `${ve}:loadoutUnitSeconds`,
      loadoutStatResupply: `${ve}:loadoutUnitSeconds`
    };

    function wM(ee) {
      return "loadoutStatPotency" === ee.loadoutStatKind ? (0, te.N)(ee.loadoutStatValue) : String(ee.loadoutStatValue)
    }

    function JM(ee) {
      var Me;
      let {
        option: Pe
      } = ee;
      const {
        t: Be
      } = (0, Ke.A)(), fe = Pe.loadoutOptionTiers, Ee = null === (Me = fe[0]) || void 0 === Me ? void 0 : Me.loadoutTierStats.map((ee => ee.loadoutStatKind));
      if (!Ee || 0 === Ee.length) return null;
      const Ne = Pe.loadoutOptionOwnedTier,
        Qe = (ee, Me) => {
          var Pe;
          return null === (Pe = fe[ee]) || void 0 === Pe ? void 0 : Pe.loadoutTierStats.find((ee => ee.loadoutStatKind === Me))
        };
      return (0, be.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, be.jsx)("thead", {
          children: (0, be.jsxs)("tr", {
            children: [(0, be.jsx)("th", {}), fe.map(((ee, Me) => (0, be.jsx)("th", {
              className: ge()({
                Current: Me + 1 === Ne,
                Next: Me === Ne
              }),
              children: Be(`${ve}:loadoutTier`, {
                tier: (0, te.N)(Me + 1)
              })
            }, Me)))]
          })
        }), (0, be.jsx)("tbody", {
          children: Ee.map((ee => {
            const Me = oM[ee];
            return (0, be.jsxs)("tr", {
              children: [(0, be.jsxs)("th", {
                scope: "row",
                children: [Be(`${ve}:${ee}`), Me && (0, be.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: Be(Me)
                })]
              }), fe.map(((Me, Pe) => {
                const Be = Qe(Pe, ee),
                  fe = Pe > 0 ? Qe(Pe - 1, ee) : void 0,
                  Ee = Be && fe ? Be.loadoutStatValue - fe.loadoutStatValue : 0,
                  Fe = AM.has(ee) ? Ee < 0 : Ee > 0,
                  Ue = Pe === Ne;
                return (0, be.jsxs)("td", {
                  className: ge()({
                    Current: Pe + 1 === Ne,
                    Next: Ue,
                    Gain: Fe,
                    Owned: Pe < Ne
                  }),
                  children: [Ue && Fe && (0, be.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: Ee < 0 ? "\u25bc" : "\u25b2"
                  }), Be ? wM(Be) : "-"]
                }, Pe)
              }))]
            }, ee)
          }))
        })]
      })
    }

    function XM(ee) {
      let {
        view: Me,
        controller: Pe,
        slot: Be,
        option: fe
      } = ee;
      const {
        t: Ee
      } = (0, Ke.A)(), Ne = Me.loadout, Qe = fe.loadoutOptionOwnedTier, Fe = fe.loadoutOptionTiers.length, ge = Be.loadoutSlotEquippedId === fe.loadoutOptionId, Ue = Qe < Fe ? fe.loadoutOptionTiers[Qe].loadoutTierCost : null, ke = null !== Ue && PM(Ne, Ue), ie = fe.loadoutOptionId, me = IM();
      return (0, be.jsxs)(be.Fragment, {
        children: [(0, be.jsx)(GM, {
          icon: fe.loadoutOptionIcon,
          name: fe.loadoutOptionName,
          status: 0 === Qe ? Ee(`${ve}:loadoutLocked`) : Fe > 1 ? Ee(`${ve}:loadoutTier`, {
            tier: (0, te.N)(Qe)
          }) : null,
          locked: 0 === Qe,
          equipped: ge
        }), (0, be.jsx)("p", {
          className: "BoardDescription",
          children: fe.loadoutOptionDescription
        }), (0, be.jsx)(JM, {
          option: fe
        }), (0, be.jsxs)("div", {
          ref: me("act", ie),
          className: "BoardActions",
          children: [null !== Ue && (0, be.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, be.jsx)(aM, {
              cost: Ue,
              loadout: Ne
            }), (0, be.jsx)(de.o, {
              disabled: !ke || Me.pending,
              onClick: () => {
                Pe.act(0 === Qe ? "loadoutUnlock" : "loadoutUpgrade", ie)
              },
              children: 0 === Qe ? Ee(`${ve}:loadoutUnlock`) : Ee(`${ve}:loadoutUpgrade`, {
                tier: (0, te.N)(Qe + 1)
              })
            })]
          }), null === Ue && Fe > 1 && (0, be.jsx)("span", {
            className: "BoardHint",
            children: Ee(`${ve}:loadoutMaxed`)
          }), Qe > 0 && !ge && (0, be.jsx)(de.h, {
            disabled: Me.pending,
            onClick: () => {
              Pe.act("loadoutEquip", ie)
            },
            children: Ee(`${ve}:loadoutEquip`)
          })]
        })]
      })
    }

    function lM(ee) {
      let {
        view: Me,
        controller: Pe,
        perk: Be
      } = ee;
      const {
        t: fe
      } = (0, Ke.A)(), Ee = Me.loadout, Ne = EM(Ee), Qe = Be.loadoutPerkId, Fe = IM();
      return (0, be.jsxs)(be.Fragment, {
        children: [(0, be.jsx)(GM, {
          icon: Be.loadoutPerkIcon,
          name: Be.loadoutPerkName,
          status: Be.loadoutPerkOwned ? null : fe(`${ve}:loadoutLocked`),
          locked: !Be.loadoutPerkOwned,
          equipped: Be.loadoutPerkEquipped
        }), (0, be.jsx)("p", {
          className: "BoardDescription",
          children: Be.loadoutPerkDescription
        }), (0, be.jsxs)("div", {
          ref: Fe("act", Qe),
          className: "BoardActions",
          children: [!Be.loadoutPerkOwned && (0, be.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, be.jsx)(aM, {
              cost: Be.loadoutPerkCost,
              loadout: Ee
            }), (0, be.jsx)(de.o, {
              disabled: !PM(Ee, Be.loadoutPerkCost) || Me.pending,
              onClick: () => {
                Pe.act("loadoutUnlock", Qe)
              },
              children: fe(`${ve}:loadoutUnlock`)
            })]
          }), Be.loadoutPerkOwned && !Be.loadoutPerkEquipped && (0, be.jsx)(de.h, {
            disabled: Ne || Me.pending,
            onClick: () => {
              Pe.act("loadoutEquip", Qe)
            },
            children: fe(`${ve}:loadoutEquip`)
          }), Be.loadoutPerkOwned && !Be.loadoutPerkEquipped && Ne && (0, be.jsx)("span", {
            className: "BoardHint",
            children: fe(`${ve}:loadoutSocketsFullHint`)
          }), Be.loadoutPerkEquipped && (0, be.jsx)(de.S, {
            disabled: Me.pending,
            onClick: () => {
              Pe.act("loadoutUnequip", Qe)
            },
            children: fe(`${ve}:loadoutUnequip`)
          })]
        })]
      })
    }

    function GM(ee) {
      let {
        icon: Me,
        name: Pe,
        status: Be,
        locked: fe,
        equipped: Ee
      } = ee;
      const {
        t: Ne
      } = (0, Ke.A)();
      return (0, be.jsxs)(Ge, {
        icon: (0, be.jsx)(ae, {
          itemName: Me
        }),
        name: Pe,
        children: [null !== Be && (0, be.jsx)("span", {
          className: ge()("LoadoutStatusText", {
            Locked: fe
          }),
          children: Be
        }), Ee && (0, be.jsx)("span", {
          className: "BoardBadge",
          children: Ne(`${ve}:loadoutEquippedBadge`)
        })]
      })
    }

    function VM(ee) {
      let {
        view: Me,
        controller: Pe
      } = ee;
      const Be = Me.loadout;
      if ("loadoutPerks" === Me.slot) {
        const ee = Be.loadoutPerks.find((ee => ee.loadoutPerkId === Me.selectedId));
        return (0, be.jsx)("section", {
          className: "BoardDetail",
          children: ee && (0, be.jsx)(lM, {
            view: Me,
            controller: Pe,
            perk: ee
          })
        })
      }
      const fe = fM(Be, Me.slot),
        Ee = fe.loadoutSlotOptions.find((ee => ee.loadoutOptionId === Me.selectedId));
      return (0, be.jsx)("section", {
        className: "BoardDetail",
        children: Ee && (0, be.jsx)(XM, {
          view: Me,
          controller: Pe,
          slot: fe,
          option: Ee
        })
      })
    }

    function yM(ee) {
      let {
        view: Me,
        controller: Pe
      } = ee;
      const {
        t: Be
      } = (0, Ke.A)(), fe = Me.loadout, Ee = IM();
      return (0, be.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": Be(`${ve}:loadoutKit`),
        children: [fe.loadoutSlots.map((ee => {
          const fe = ee.loadoutSlotOptions.find((Me => Me.loadoutOptionId === ee.loadoutSlotEquippedId));
          return (0, be.jsxs)("button", {
            ref: Ee("section", ee.loadoutSlotKind),
            type: "button",
            className: ge()("LoadoutKitSlot", {
              Selected: Me.slot === ee.loadoutSlotKind
            }),
            onClick: () => {
              Pe.selectSlot(ee.loadoutSlotKind)
            },
            children: [(0, be.jsx)("span", {
              className: "LoadoutKitIcon",
              children: fe && (0, be.jsx)(ae, {
                itemName: fe.loadoutOptionIcon
              })
            }), (0, be.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, be.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, be.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: Be(ZM[ee.loadoutSlotKind])
                }), fe && (0, be.jsx)(eM.b, {
                  owned: fe.loadoutOptionOwnedTier,
                  total: fe.loadoutOptionTiers.length
                })]
              }), (0, be.jsx)("span", {
                className: "LoadoutKitName",
                children: null === fe || void 0 === fe ? void 0 : fe.loadoutOptionName
              })]
            })]
          }, ee.loadoutSlotKind)
        })), (0, be.jsx)(LM, {
          view: Me,
          controller: Pe
        })]
      })
    }

    function LM(ee) {
      let {
        view: Me,
        controller: Pe
      } = ee;
      const {
        t: Be
      } = (0, Ke.A)(), fe = Me.loadout, Ee = fe.loadoutPerks.filter((ee => ee.loadoutPerkEquipped)), Ne = IM();
      return (0, be.jsxs)("button", {
        ref: Ne("section", "loadoutPerks"),
        type: "button",
        className: ge()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === Me.slot
        }),
        onClick: () => {
          Pe.selectSlot("loadoutPerks")
        },
        children: [(0, be.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, be.jsx)("span", {
            className: "LoadoutKitLabel",
            children: Be(ZM.loadoutPerks)
          }), (0, be.jsx)("span", {
            className: "LoadoutPerkCount",
            children: Be(`${ve}:loadoutPerkCount`, {
              equipped: String(Ee.length),
              max: String(fe.loadoutMaxPerks)
            })
          })]
        }), (0, be.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: fe.loadoutMaxPerks
          }, ((ee, Me) => {
            const Pe = Ee[Me];
            return (0, be.jsxs)("span", {
              className: ge()("LoadoutSocket", {
                Filled: Pe,
                Empty: !Pe
              }),
              children: [(0, be.jsx)("span", {
                className: "LoadoutSocketWell",
                children: Pe && (0, be.jsx)(ae, {
                  itemName: Pe.loadoutPerkIcon
                })
              }), (0, be.jsx)("span", {
                className: "LoadoutSocketName",
                children: Pe ? Pe.loadoutPerkName : Be(`${ve}:loadoutPerkSocketEmpty`)
              })]
            }, Me)
          }))
        })]
      })
    }

    function CM(ee) {
      let {
        icon: Me,
        name: Pe,
        selected: Be,
        equipped: fe,
        locked: Ee,
        ownedTier: Ne,
        tiers: Qe,
        buttonRef: Fe,
        onSelect: ge
      } = ee;
      const {
        t: Ue
      } = (0, Ke.A)();
      return (0, be.jsxs)(le, {
        icon: (0, be.jsx)(ae, {
          itemName: Me
        }),
        name: Pe,
        selected: Be,
        locked: Ee,
        buttonRef: Fe,
        onSelect: ge,
        children: [fe && (0, be.jsx)("span", {
          className: "BoardBadge",
          children: Ue(`${ve}:loadoutEquippedBadge`)
        }), Ee && (0, be.jsx)("span", {
          className: "BoardBadge Muted",
          children: Ue(`${ve}:loadoutLocked`)
        }), !Ee && (0, be.jsx)(eM.b, {
          owned: Ne,
          total: Qe
        })]
      })
    }

    function WM(ee) {
      let {
        view: Me,
        controller: Pe
      } = ee;
      const Be = Me.loadout,
        fe = IM();
      if ("loadoutPerks" === Me.slot) return (0, be.jsx)("div", {
        className: "BoardTiles",
        children: Be.loadoutPerks.map((ee => (0, be.jsx)(CM, {
          icon: ee.loadoutPerkIcon,
          name: ee.loadoutPerkName,
          selected: Me.selectedId === ee.loadoutPerkId,
          equipped: ee.loadoutPerkEquipped,
          locked: !ee.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: fe("ki", ee.loadoutPerkId),
          onSelect: () => {
            Pe.select(ee.loadoutPerkId)
          }
        }, ee.loadoutPerkId)))
      });
      const Ee = fM(Be, Me.slot);
      return (0, be.jsx)("div", {
        className: "BoardTiles",
        children: Ee.loadoutSlotOptions.map((ee => (0, be.jsx)(CM, {
          icon: ee.loadoutOptionIcon,
          name: ee.loadoutOptionName,
          selected: Me.selectedId === ee.loadoutOptionId,
          equipped: Ee.loadoutSlotEquippedId === ee.loadoutOptionId,
          locked: 0 === ee.loadoutOptionOwnedTier,
          ownedTier: ee.loadoutOptionOwnedTier,
          tiers: ee.loadoutOptionTiers.length,
          buttonRef: fe("ki", ee.loadoutOptionId),
          onSelect: () => {
            Pe.select(ee.loadoutOptionId)
          }
        }, ee.loadoutOptionId)))
      })
    }

    function YM(ee) {
      let {
        loadout: Me
      } = ee;
      return (0, be.jsx)(Ve, {
        coins: Me.loadoutCoins,
        children: Me.loadoutHeldParts.filter((ee => ee.loadoutHeldPartAmount > 0)).map((ee => (0, be.jsx)(we, {
          itemName: ee.loadoutHeldPartItem,
          amount: ee.loadoutHeldPartAmount
        }, ee.loadoutHeldPartCurrency)))
      })
    }

    function TM(ee) {
      let {
        controller: Me
      } = ee;
      const Pe = (0, Ue.i)(iM, Me.getSnapshot()),
        {
          t: Be
        } = (0, Ke.A)();
      if (null === Pe.loadout) return null;
      const fe = Pe.notice;
      return (0, be.jsx)(vM, {
        view: Pe,
        onDismiss: Me.dismiss,
        children: (0, be.jsxs)(Ae, {
          open: Pe.open,
          onDismiss: Me.dismiss,
          title: Be(`${ve}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, be.jsx)(YM, {
            loadout: Pe.loadout
          }),
          statusRefused: null === fe || void 0 === fe ? void 0 : fe.loadoutNoticeRefused,
          status: (0, be.jsxs)(be.Fragment, {
            children: [(0, be.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: Be(`${ve}:loadoutRadioBadge`)
            }), null !== fe && Be(`${ve}:${fe.loadoutNoticeKey}`, {
              name: fe.loadoutNoticeName,
              tier: (0, te.N)(fe.loadoutNoticeTier),
              max: String(Pe.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, be.jsx)(yM, {
            view: Pe,
            controller: Me
          }), (0, be.jsx)(WM, {
            view: Pe,
            controller: Me
          }), (0, be.jsx)(VM, {
            view: Pe,
            controller: Me
          })]
        })
      })
    }

    function xM(ee, Me, Pe) {
      const Be = ee.locatorEntries.find((ee => ee.locatorEntryId === Pe));
      if (!Be) return null;
      const fe = Be.locatorEntryName;
      if ("locatorDisarm" === Me) return Be.locatorEntryArmed ? {
        board: HM(ee, null),
        notice: qM("locatorNoticeDisarmed", fe)
      } : null;
      if ("locatorArm" === Me) return Be.locatorEntryOwned && !Be.locatorEntryArmed ? {
        board: HM(ee, Pe),
        notice: qM("locatorNoticeArmed", fe)
      } : null;
      if (Be.locatorEntryOwned || ee.locatorCoins < Be.locatorEntryPrice) return null;
      const Ee = HM({
        ...ee,
        locatorCoins: ee.locatorCoins - Be.locatorEntryPrice
      }, Pe);
      return {
        board: {
          ...Ee,
          locatorEntries: Ee.locatorEntries.map((ee => ee.locatorEntryId === Pe ? {
            ...ee,
            locatorEntryOwned: !0
          } : ee))
        },
        notice: qM("locatorNoticeBought", fe)
      }
    }

    function HM(ee, Me) {
      return {
        ...ee,
        locatorEntries: ee.locatorEntries.map((ee => {
          const Pe = ee.locatorEntryId === Me;
          return ee.locatorEntryArmed === Pe ? ee : {
            ...ee,
            locatorEntryArmed: Pe
          }
        }))
      }
    }

    function qM(ee, Me) {
      return {
        locatorNoticeKey: ee,
        locatorNoticeRefused: !1,
        locatorNoticeName: Me
      }
    }
    const zM = "containmentLocatorView";
    class pM extends MM {
      constructor(ee, Me, Pe, Be) {
        super(ee, Me, Pe, Be, "locator", xM), this.snapshot = this.buildSnapshot()
      }
      messageOpens(ee) {
        return ee.locatorMessageOpens
      }
      messageNotice(ee) {
        return ee.locatorNotice
      }
      openingSelection(ee) {
        var Me;
        const Pe = ee.locatorEntries;
        return (null !== (Me = Pe.find((ee => ee.locatorEntryArmed))) && void 0 !== Me ? Me : Pe[0]).locatorEntryId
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
    const cM = {
        locatorContained: `${ve}:locatorFlavourContained`,
        locatorEncountered: `${ve}:locatorFlavourEncountered`,
        locatorUnseen: `${ve}:locatorFlavourUnseen`
      },
      jM = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${ve}:locatorAttunedNormal`,
        codexHardOnly: `${ve}:locatorAttunedHard`
      };

    function sM() {
      return (0, be.jsx)(be.Fragment, {
        children: Array.from({
          length: 5
        }, ((ee, Me) => (0, be.jsx)("span", {
          className: "LocatorFly",
          children: (0, be.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, Me)))
      })
    }

    function hM(ee) {
      let {
        entry: Me
      } = ee;
      const {
        t: Pe
      } = (0, Ke.A)();
      return Me.locatorEntryArmed ? (0, be.jsx)("span", {
        className: "BoardBadge Armed",
        children: Pe(`${ve}:locatorArmedBadge`)
      }) : Me.locatorEntryOwned ? (0, be.jsx)("span", {
        className: "BoardBadge",
        children: Pe(`${ve}:locatorOwnedBadge`)
      }) : null
    }

    function tM(ee) {
      let {
        entry: Me,
        coins: Pe,
        inTile: Be = !1
      } = ee;
      return (0, be.jsx)(we, {
        itemName: ne,
        amount: Me.locatorEntryPrice,
        Gg: Pe,
        inTile: Be
      })
    }

    function eP(ee) {
      let {
        view: Me,
        controller: Pe,
        entry: Be
      } = ee;
      const {
        t: fe
      } = (0, Ke.A)(), Ee = Be.locatorEntryId, Ne = Me.locators.locatorEntries.find((ee => ee.locatorEntryArmed && ee !== Be));
      return (0, be.jsxs)("div", {
        className: "BoardActions",
        children: [Be.locatorEntryArmed && (0, be.jsx)(de.S, {
          disabled: Me.pending,
          onClick: () => {
            Pe.act("locatorDisarm", Ee)
          },
          children: fe(`${ve}:locatorDisarm`)
        }), Be.locatorEntryOwned && !Be.locatorEntryArmed && (0, be.jsx)(de.h, {
          disabled: Me.pending,
          onClick: () => {
            Pe.act("locatorArm", Ee)
          },
          children: fe(`${ve}:locatorArm`)
        }), !Be.locatorEntryOwned && (0, be.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, be.jsx)(tM, {
            entry: Be,
            coins: Me.locators.locatorCoins
          }), (0, be.jsx)(de.o, {
            disabled: Me.locators.locatorCoins < Be.locatorEntryPrice || Me.pending,
            onClick: () => {
              Pe.act("locatorBuy", Ee)
            },
            children: fe(`${ve}:locatorBuy`)
          })]
        }), Ne && !Be.locatorEntryArmed && (0, be.jsx)("span", {
          className: "BoardHint",
          children: fe(`${ve}:locatorReplacesHint`, {
            name: Ne.locatorEntryName
          })
        })]
      })
    }

    function MP(ee) {
      let {
        entry: Me
      } = ee;
      return "locatorUnseen" === Me.locatorEntryStanding ? (0, be.jsx)(ae, {
        itemName: "Compass"
      }) : (0, be.jsx)(oe, {
        anomalyId: Me.locatorEntryId,
        caught: "locatorContained" === Me.locatorEntryStanding
      })
    }

    function PP(ee) {
      let {
        view: Me,
        controller: Pe,
        entry: Be
      } = ee;
      const {
        t: fe
      } = (0, Ke.A)(), Ee = jM[Be.locatorEntryDifficulty];
      return (0, be.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, be.jsxs)("div", {
          className: ge()("LocatorLabel", {
            Armed: Be.locatorEntryArmed
          }),
          children: [(0, be.jsx)(Ge, {
            icon: (0, be.jsx)(MP, {
              entry: Be
            }),
            name: fe(`${ve}:locatorName`, {
              name: Be.locatorEntryName
            }),
            children: (0, be.jsx)(hM, {
              entry: Be
            })
          }), (0, be.jsx)("p", {
            className: "BoardDescription",
            children: fe(Be.locatorEntryArmed ? `${ve}:locatorFlavourArmed` : cM[Be.locatorEntryStanding])
          }), null !== Ee && (0, be.jsx)("p", {
            className: "LocatorAttuned",
            children: fe(Ee)
          }), (0, be.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: fe(`${ve}:locatorUsage`)
          })]
        }), (0, be.jsx)(eP, {
          view: Me,
          controller: Pe,
          entry: Be
        })]
      })
    }

    function BP(ee) {
      let {
        controller: Me
      } = ee;
      const Pe = (0, Ue.i)(zM, Me.getSnapshot()),
        {
          t: Be
        } = (0, Ke.A)(),
        fe = Pe.locators;
      if (null === fe) return null;
      const Ee = fe.locatorEntries.find((ee => ee.locatorEntryId === Pe.selectedId)),
        Ne = Pe.notice;
      return (0, be.jsxs)(Ae, {
        open: Pe.open,
        onDismiss: Me.dismiss,
        title: Be(`${ve}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, be.jsx)(sM, {}),
        headerExtra: (0, be.jsx)(Ve, {
          coins: fe.locatorCoins
        }),
        statusRefused: null === Ne || void 0 === Ne ? void 0 : Ne.locatorNoticeRefused,
        status: (0, be.jsxs)(be.Fragment, {
          children: [(0, be.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: Be(`${ve}:locatorKeeperName`)
          }), null !== Ne && Be(`${ve}:${Ne.locatorNoticeKey}`, {
            name: Ne.locatorNoticeName
          })]
        }),
        children: [(0, be.jsx)("div", {
          className: "BoardTiles",
          children: fe.locatorEntries.map((ee => (0, be.jsxs)(le, {
            icon: (0, be.jsx)(MP, {
              entry: ee
            }),
            name: ee.locatorEntryName,
            selected: ee === Ee,
            locked: !1,
            className: ge()("LocatorTag", {
              Armed: ee.locatorEntryArmed
            }),
            onSelect: () => {
              Me.select(ee.locatorEntryId)
            },
            children: [(0, be.jsx)(hM, {
              entry: ee
            }), !ee.locatorEntryOwned && (0, be.jsx)(tM, {
              entry: ee,
              coins: fe.locatorCoins,
              inTile: !0
            })]
          }, ee.locatorEntryId)))
        }), (0, be.jsx)(PP, {
          view: Pe,
          controller: Me,
          entry: Ee
        })]
      })
    }

    function fP(ee) {
      let {
        loadout: Me,
        codex: Pe,
        locator: Be
      } = ee;
      return (0, be.jsxs)(be.Fragment, {
        children: [(0, be.jsx)(TM, {
          controller: Me
        }), (0, be.jsx)(he, {
          controller: Pe
        }), (0, be.jsx)(BP, {
          controller: Be
        })]
      })
    }
    var EP = Pe(41147);
    class NP {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.sendCommand = ee, this.budget = void 0, this.awaitingReply = !1, this.replyTimer = null, this.listeners = new Set, this.budget = new EP.d({
          spacingMs: 0,
          now: Me
        }), this.budget.subscribe((() => {
          this.notify()
        }))
      }
      isPending() {
        return this.awaitingReply || this.budget.isPacing()
      }
      send(ee, Me) {
        return !this.isPending() && (this.awaitingReply = !0, this.replyTimer = setTimeout((() => {
          this.replyTimer = null, this.awaitingReply = !1, Me(), this.notify()
        }), 8e3), this.budget.start(), this.sendCommand(ee), !0)
      }
      onReply() {
        this.awaitingReply = !1, this.clearReplyTimer()
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
      dispose() {
        this.clearReplyTimer(), this.budget.dispose(), this.listeners.clear()
      }
      clearReplyTimer() {
        null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null)
      }
      notify() {
        for (const ee of this.listeners) ee()
      }
    }
    var QP = Pe(41134);
    const FP = new Map([
      ["npc_general", OM],
      ["npc_tentacle_guy", QP]
    ]);

    function gP(ee) {
      const Me = FP.get(ee);
      if (void 0 === Me) return null;
      const Pe = document.createElement("img");
      return Pe.src = Me, Pe.alt = "", Pe.draggable = !1, Pe.style.imageRendering = "pixelated", Pe
    }
    const UP = function() {
      let ee, Me = !1,
        Pe = null,
        Fe = null;
      const ge = [],
        Ue = ee => {
          for (const Me of ge) Me !== ee && Me.close();
          (0, Qe.I)()
        },
        Ke = ee => {
          ee && (0, Qe.r)()
        },
        ke = new NP((Me => {
          ee.sendCommand(Me)
        })),
        ie = new dM((ee => {
          Ne.i.cU(iM, ee, !0)
        }), Ue, Ke, ke),
        de = new Ce((ee => {
          Ne.i.cU(Le, ee, !0)
        }), Ue, Ke),
        me = new pM((ee => {
          Ne.i.cU(zM, ee, !0)
        }), Ue, Ke, ke);
      ge.push(ie, de, me);
      return {
        onCreate: Me => {
          ee = Me, Pe = (0, Qe.S)(null, {
            content: (0, Be.createElement)(fP, {
              loadout: ie,
              codex: de,
              locator: me
            }),
            onClose: () => {
              for (const ee of ge) ee.close()
            }
          }), Fe = (0, Ee.h)(gP)
        },
        onReceivedMessageFromServer: (ee, Me) => {
          "containmentLoadout" === ee ? ie.ZK(Me) : "containmentLoadoutClose" === ee ? ie.isOpen() && (ie.close(), (0, Qe.n)()) : "containmentCodex" === ee ? de.ZK(Me) : "containmentLocator" === ee && me.ZK(Me)
        },
        IK: () => {
          Me || fe.d.get("loadingOverlayVisible") || (Me = !0, ee.sendCommand("containmentEntered"))
        },
        onClose: () => {
          var ee, Me;
          null === (ee = Pe) || void 0 === ee || ee(), Pe = null, null === (Me = Fe) || void 0 === Me || Me(), Fe = null;
          for (const Pe of ge) Pe.dispose();
          ke.dispose()
        }
      }
    }
  },
  41987: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  41993: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  41998: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  42003: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  42009: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  42012: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  42016: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  42018: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  42025: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  42034: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  42042: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  42046: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  42049: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  42052: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  42055: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  42063: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  42068: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  42074: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  42076: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  42081: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  42089: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  42092: (ee, Me, Pe) => {
    ee.exports = Pe.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);