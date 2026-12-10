export const id = 252;
export const ids = [252];
export const modules = {
  43750: (NN, nN, eN) => {
    var tN = {
      "./breach-zero-uncaught.webp": 43752,
      "./breach-zero.webp": 43759,
      "./brood-father-uncaught.webp": 43761,
      "./brood-father.webp": 43767,
      "./carousel-uncaught.webp": 43770,
      "./carousel.webp": 43779,
      "./deadlock-uncaught.webp": 43786,
      "./deadlock.webp": 43794,
      "./doom-warlord-uncaught.webp": 43800,
      "./doom-warlord.webp": 43803,
      "./frost-revenant-uncaught.webp": 43805,
      "./frost-revenant.webp": 43812,
      "./hollow-choir-uncaught.webp": 43814,
      "./hollow-choir.webp": 43821,
      "./magma-warden-uncaught.webp": 43824,
      "./magma-warden.webp": 43828,
      "./patient-zero-uncaught.webp": 43832,
      "./patient-zero.webp": 43838,
      "./siege-engine-uncaught.webp": 43840,
      "./siege-engine.webp": 43843,
      "./warp-stalker-uncaught.webp": 43851,
      "./warp-stalker.webp": 43853
    };

    function ON(NN) {
      var nN = VN(NN);
      return eN(nN)
    }

    function VN(NN) {
      if (!eN.o(tN, NN)) {
        var nN = new Error("Cannot find module '" + NN + "'");
        throw nN.code = "MODULE_NOT_FOUND", nN
      }
      return tN[NN]
    }
    ON.keys = function() {
      return Object.keys(tN)
    }, ON.resolve = VN, NN.exports = ON, ON.id = 43750
  },
  37459: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => uN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(1521);

    function uN(NN) {
      let {
        owned: nN,
        total: eN
      } = NN;
      return eN <= 1 ? null : (0, VN.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: eN
        }, ((NN, eN) => (0, VN.jsx)("span", {
          className: ON()("TierPip", {
            Filled: eN < nN
          })
        }, eN)))
      })
    }
  },
  43741: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => Le
    });
    var tN = eN(77);
    var ON = eN(21),
      VN = eN(2566),
      uN = eN(27),
      KN = eN(4036),
      HN = eN(1354),
      FN = eN.n(HN),
      fN = eN(1791),
      rN = eN(1441),
      dN = eN(6488),
      LN = eN(1817),
      BN = eN(1797),
      jN = eN(2573),
      TN = eN(1676),
      hN = eN(2386),
      RN = eN(2502),
      XN = eN(145);
    const YN = eN(43750),
      gN = Object.fromEntries(YN.keys().map((NN => [NN.replace(/^\.\/(.*)\.webp$/, "$1"), YN(NN)]))),
      JN = new Set;

    function iN(NN, nN) {
      const eN = nN ? NN : `${NN}-uncaught`,
        tN = (0, XN.c)(gN, eN);
      return void 0 !== tN || JN.has(eN) || (JN.add(eN), console.warn(`Containment Breach has no mugshot ${eN}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), tN
    }
    var wN = eN(1521);
    const ZN = "containmentBreach",
      bN = "Gold Coin";

    function GN(NN) {
      let {
        open: nN,
        onDismiss: eN,
        title: tN,
        className: ON,
        decor: VN,
        headerExtra: uN,
        status: KN,
        statusRefused: HN = !1,
        children: fN
      } = NN;
      const rN = `${ON}Title`;
      return (0, wN.jsx)(dN.c, {
        show: nN,
        close: eN,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, wN.jsxs)("section", {
          className: FN()("ContainmentBoardPanel", ON),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": rN,
          children: [VN && (0, wN.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: VN
          }), (0, wN.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, wN.jsx)("h2", {
              id: rN,
              className: "VisuallyHidden",
              children: tN
            }), uN, (0, wN.jsx)(BN.i, {
              onClick: eN
            })]
          }), (0, wN.jsx)("div", {
            className: "BoardBody",
            children: fN
          }), void 0 !== KN && (0, wN.jsx)("footer", {
            className: FN()("BoardStatus", {
              Refused: HN
            }),
            children: KN
          })]
        })
      })
    }

    function sN(NN) {
      let {
        itemName: nN
      } = NN;
      return (0, wN.jsx)(jN.e, {
        itemName: nN,
        amount: 0
      })
    }

    function cN(NN) {
      let {
        anomalyId: nN,
        caught: eN
      } = NN;
      const ON = (0, tN.useRef)(null);
      return (0, LN.c)(ON, !eN), (0, wN.jsx)("span", {
        ref: ON,
        className: FN()("BoardMugshot", {
          Uncaught: !eN
        }),
        children: (0, wN.jsx)("img", {
          src: iN(nN, eN),
          alt: "",
          draggable: !1
        })
      })
    }

    function oN(NN) {
      let {
        itemName: nN,
        amount: eN,
        held: tN,
        inTile: ON = !1
      } = NN;
      return (0, wN.jsx)(TN.g, {
        delayShow: 200,
        hoverOnly: ON,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, wN.jsx)(CN, {
          itemName: nN,
          amount: eN,
          held: tN
        }),
        children: (0, wN.jsxs)("span", {
          className: FN()("BoardChip", {
            Short: void 0 !== tN && tN < eN
          }),
          children: [(0, wN.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, wN.jsx)(sN, {
              itemName: nN
            })
          }), eN.toLocaleString()]
        })
      })
    }
    const yN = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function CN(NN) {
      var nN;
      let {
        itemName: eN,
        amount: tN,
        held: ON
      } = NN;
      const {
        t: VN
      } = (0, rN.D)(), uN = (0, RN.g)("itemInfo", (NN => NN[eN])), {
        lore: KN,
        droppedBy: HN
      } = function(NN) {
        if ("string" !== typeof NN) return {
          lore: NN,
          droppedBy: null
        };
        const nN = yN.exec(NN);
        return null === nN ? {
          lore: NN,
          droppedBy: null
        } : {
          lore: "" === nN[1] ? void 0 : nN[1],
          droppedBy: nN[2]
        }
      }(null === uN || void 0 === uN ? void 0 : uN.description);
      return (0, wN.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, wN.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, wN.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, wN.jsx)(sN, {
              itemName: eN
            })
          }), (0, wN.jsx)(hN.b, {
            text: null !== (nN = null === uN || void 0 === uN ? void 0 : uN.displayName) && void 0 !== nN ? nN : eN,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== KN || null !== HN) && (0, wN.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== KN && (0, wN.jsx)(hN.b, {
            text: KN,
            className: "BoardChipTooltipDescription"
          }), null !== HN && (0, wN.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, wN.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: VN(`${ZN}:chipDroppedBy`)
            }), HN]
          })]
        }), void 0 !== ON && (0, wN.jsxs)("div", {
          className: FN()("BoardChipTooltipHeld", {
            Short: ON < tN
          }),
          children: [(0, wN.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: VN(`${ZN}:chipYouHave`)
          }), (0, wN.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, wN.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: ON.toLocaleString()
            }), ` / ${tN.toLocaleString()}`]
          }), (0, wN.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, wN.jsx)("span", {
              style: {
                width: (tN > 0 ? 100 * Math.min(1, ON / tN) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function MN(NN) {
      let {
        icon: nN,
        name: eN,
        selected: tN,
        locked: ON,
        className: VN,
        buttonRef: uN,
        onSelect: KN,
        children: HN
      } = NN;
      return (0, wN.jsxs)("button", {
        ref: uN,
        type: "button",
        className: FN()("BoardTile", VN, {
          Selected: tN,
          Locked: ON
        }),
        onClick: KN,
        children: [(0, wN.jsx)("span", {
          className: "BoardTileIcon",
          children: nN
        }), (0, wN.jsx)("span", {
          className: "BoardTileName",
          children: eN
        }), HN]
      })
    }

    function DN(NN) {
      let {
        icon: nN,
        name: eN,
        children: tN
      } = NN;
      return (0, wN.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, wN.jsx)("span", {
          className: "BoardDetailIcon",
          children: nN
        }), (0, wN.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, wN.jsx)("h3", {
            children: eN
          }), (0, wN.jsx)("span", {
            className: "BoardDetailStatus",
            children: tN
          })]
        })]
      })
    }

    function pN(NN) {
      let {
        coins: nN,
        children: eN
      } = NN;
      return (0, wN.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, wN.jsx)(oN, {
          itemName: bN,
          amount: nN
        }), eN]
      })
    }
    var vN = eN(42771);
    const IN = "containmentCodexView";
    class SN extends vN.b {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = NN => {
          this.selectedId = NN, this.emit()
        }
      }
      vr(NN) {
        this.entries = NN.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const kN = {
        codexAnyDifficulty: `${ZN}:codexNeedsAny`,
        codexNormalOnly: `${ZN}:codexNeedsNormal`,
        codexHardOnly: `${ZN}:codexNeedsHard`
      },
      UN = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      QN = {
        codexContained: `${ZN}:codexContainedBadge`,
        codexEncountered: `${ZN}:codexEncounteredBadge`,
        codexUnidentified: `${ZN}:codexUnidentifiedBadge`
      },
      lN = ["94%", "81%", "88%", "46%", "72%"];

    function xN(NN) {
      let {
        entry: nN
      } = NN;
      const {
        t: eN
      } = (0, rN.D)();
      return (0, wN.jsx)("span", {
        className: FN()("BoardBadge", UN[nN.codexEntryState]),
        children: eN(QN[nN.codexEntryState])
      })
    }

    function aN(NN) {
      const {
        t: nN
      } = (0, rN.D)();
      return "codexUnidentified" === NN.codexEntryState ? nN(`${ZN}:codexUnidentifiedName`) : NN.codexEntryName
    }

    function PN(NN) {
      let {
        entry: nN
      } = NN;
      return "codexUnidentified" === nN.codexEntryState ? (0, wN.jsx)(sN, {
        itemName: "Book"
      }) : (0, wN.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, wN.jsx)(cN, {
          anomalyId: nN.codexEntryId,
          caught: "codexContained" === nN.codexEntryState
        }), (0, wN.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function EN(NN) {
      let {
        entry: nN,
        selected: eN,
        onSelect: tN
      } = NN;
      const ON = "codexUnidentified" === nN.codexEntryState;
      return (0, wN.jsxs)(MN, {
        icon: (0, wN.jsx)(PN, {
          entry: nN
        }),
        name: aN(nN),
        selected: eN,
        locked: ON,
        className: FN()("CodexFolder", UN[nN.codexEntryState]),
        onSelect: () => {
          tN(nN.codexEntryId)
        },
        children: [!ON && (0, wN.jsx)(xN, {
          entry: nN
        }), ON && (0, wN.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function mN(NN) {
      let {
        count: nN
      } = NN;
      const eN = [];
      for (let tN = Math.min(nN, 25); tN > 0; tN -= 5) eN.push(Math.min(tN, 5));
      return (0, wN.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: eN.map(((NN, nN) => (0, wN.jsx)("span", {
          className: FN()("CodexTallyGroup", {
            Gate: 5 === NN
          }),
          children: Array.from({
            length: Math.min(NN, 4)
          }, ((NN, nN) => (0, wN.jsx)("span", {
            className: "CodexTallyMark"
          }, nN)))
        }, nN)))
      })
    }

    function WN(NN) {
      let {
        contained: nN,
        total: eN
      } = NN;
      const {
        t: tN
      } = (0, rN.D)();
      return (0, wN.jsxs)("div", {
        className: "CodexProgress",
        children: [tN(`${ZN}:codexProgress`, {
          contained: String(nN),
          total: String(eN)
        }), (0, wN.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, wN.jsx)("span", {
            style: {
              width: nN / eN * 100 + "%"
            }
          })
        })]
      })
    }

    function zN(NN) {
      let {
        entry: nN,
        fileNumber: eN
      } = NN;
      const {
        t: tN
      } = (0, rN.D)(), ON = "codexContained" === nN.codexEntryState;
      return (0, wN.jsx)("section", {
        className: "BoardDetail",
        children: (0, wN.jsxs)("article", {
          className: FN()("CodexDossier", UN[nN.codexEntryState]),
          children: [(0, wN.jsx)("span", {
            className: "CodexFileNumber",
            children: tN(`${ZN}:codexFileNumber`, {
              number: String(eN).padStart(3, "0")
            })
          }), (0, wN.jsx)(DN, {
            icon: (0, wN.jsx)(PN, {
              entry: nN
            }),
            name: aN(nN),
            children: (0, wN.jsx)(xN, {
              entry: nN
            })
          }), ON && (0, wN.jsxs)(wN.Fragment, {
            children: [(0, wN.jsx)("p", {
              className: "BoardDescription",
              children: nN.codexEntryLore
            }), (0, wN.jsxs)("p", {
              className: "CodexTally",
              children: [tN(`${ZN}:codexContainments`, {
                count: String(nN.codexEntryContainedCount)
              }), (0, wN.jsx)(mN, {
                count: nN.codexEntryContainedCount
              })]
            }), (0, wN.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: tN(`${ZN}:codexContainedBadge`)
            })]
          }), !ON && (0, wN.jsxs)(wN.Fragment, {
            children: [(0, wN.jsxs)("div", {
              className: "CodexRedaction",
              children: [lN.map((NN => (0, wN.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: NN
                }
              }, NN))), (0, wN.jsx)("p", {
                className: "CodexRedacted",
                children: tN(`${ZN}:codexRedacted`)
              })]
            }), "" !== nN.codexEntryHint && (0, wN.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, wN.jsx)("h4", {
                children: tN(`${ZN}:codexHintLabel`)
              }), (0, wN.jsx)("p", {
                children: nN.codexEntryHint
              })]
            }), (0, wN.jsx)("p", {
              className: "CodexClearance",
              children: tN(kN[nN.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function qN(NN) {
      let {
        controller: nN
      } = NN;
      const eN = (0, fN.f)(IN, nN.getSnapshot()),
        {
          t: tN
        } = (0, rN.D)();
      if (0 === eN.entries.length) return null;
      const ON = eN.entries.find((NN => NN.codexEntryId === eN.selectedId)),
        VN = eN.entries.filter((NN => "codexContained" === NN.codexEntryState)).length,
        uN = eN.entries.map((NN => NN.codexEntryId)).sort().indexOf(ON.codexEntryId) + 1;
      return (0, wN.jsxs)(GN, {
        open: eN.open,
        onDismiss: nN.dismiss,
        title: tN(`${ZN}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, wN.jsx)(WN, {
          contained: VN,
          total: eN.entries.length
        }),
        children: [(0, wN.jsx)("div", {
          className: "BoardTiles",
          children: eN.entries.map((NN => (0, wN.jsx)(EN, {
            entry: NN,
            selected: NN === ON,
            onSelect: nN.select
          }, NN.codexEntryId)))
        }), (0, wN.jsx)(zN, {
          entry: ON,
          fileNumber: uN
        })]
      })
    }
    var AN = eN(448),
      Nn = eN(37459);
    class nn extends vN.b {
      constructor(NN, nN, eN, tN, ON, VN) {
        super(NN, nN, eN), this.requests = tN, this.toRequest = ON, this.predict = VN, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = NN => {
          this.selectedId = NN, this.emit()
        }, this.act = (NN, nN) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(NN, nN), this.rollBack)) return;
          const eN = this.predict(this.board, NN, nN);
          null !== eN && (this.board = eN.board, this.notice = eN.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = tN.subscribe((() => {
          this.emit()
        }))
      }
      vr(NN) {
        const nN = this.messageOpens(NN);
        if (nN && this.open) return this.board === this.confirmed && (this.board = NN), this.confirmed = NN, void this.emit();
        this.board = NN, this.confirmed = NN;
        const eN = this.requests.settle();
        if (nN) return this.notice = null, this.selectedId = this.openingSelection(NN), void this.show();
        const tN = this.messageNotice(NN);
        (null !== tN || eN) && (this.notice = tN), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function en(NN, nN) {
      return NN.loadoutCoins >= nN.loadoutCostCoins && nN.loadoutCostParts.every((nN => function(NN, nN) {
        return tn(NN, nN).loadoutHeldPartAmount
      }(NN, nN.loadoutPartCurrency) >= nN.loadoutPartAmount))
    }

    function tn(NN, nN) {
      return NN.loadoutHeldParts.find((NN => NN.loadoutHeldPartCurrency === nN))
    }

    function On(NN, nN) {
      return NN.loadoutSlots.find((NN => NN.loadoutSlotKind === nN))
    }

    function Vn(NN) {
      return NN.loadoutPerks.filter((NN => NN.loadoutPerkEquipped)).length >= NN.loadoutMaxPerks
    }

    function un(NN, nN, eN) {
      for (const ON of NN.loadoutSlots) {
        const tN = ON.loadoutSlotOptions.find((NN => NN.loadoutOptionId === eN));
        if (tN) return "loadoutArmour" === ON.loadoutSlotKind ? Hn(NN, ON, tN, nN) : Kn(NN, ON, tN, nN)
      }
      const tN = NN.loadoutPerks.find((NN => NN.loadoutPerkId === eN));
      return tN ? function(NN, nN, eN) {
        const tN = nN.loadoutPerkOwned,
          ON = nN.loadoutPerkEquipped,
          VN = nN.loadoutPerkName,
          uN = Vn(NN);
        if ("loadoutUnlock" === eN) {
          if (tN || !en(NN, nN.loadoutPerkCost)) return null;
          const eN = {
            ...nN,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !uN
          };
          return {
            board: fn(rn(NN, nN.loadoutPerkCost), eN),
            notice: dn(uN ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", VN)
          }
        }
        if ("loadoutUpgrade" === eN || !tN || "loadoutEquip" === eN === ON || !ON && uN) return null;
        return {
          board: fn(NN, {
            ...nN,
            loadoutPerkEquipped: !ON
          }),
          notice: dn(ON ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", VN)
        }
      }(NN, tN, nN) : null
    }

    function Kn(NN, nN, eN, tN) {
      const ON = eN.loadoutOptionOwnedTier,
        VN = eN.loadoutOptionName;
      if ("loadoutEquip" === tN) return 0 === ON ? null : {
        board: Fn(NN, nN, eN.loadoutOptionId, null),
        notice: dn("loadoutNoticeEquipped", VN)
      };
      const uN = "loadoutUnlock" === tN;
      if (uN && 0 !== ON || "loadoutUpgrade" === tN && (0 === ON || ON >= eN.loadoutOptionTiers.length) || "loadoutUnequip" === tN) return null;
      const KN = eN.loadoutOptionTiers[ON].loadoutTierCost;
      if (!en(NN, KN)) return null;
      const HN = {
          ...eN,
          loadoutOptionOwnedTier: ON + 1
        },
        FN = uN ? eN.loadoutOptionId : nN.loadoutSlotEquippedId;
      return {
        board: Fn(rn(NN, KN), nN, FN, HN),
        notice: uN ? dn("loadoutNoticeUnlocked", VN) : dn("loadoutNoticeUpgraded", VN, ON + 1)
      }
    }

    function Hn(NN, nN, eN, tN) {
      const ON = eN.loadoutOptionOwnedTier > 0,
        VN = eN.loadoutOptionName;
      if ("loadoutEquip" === tN && ON) return {
        board: Fn(NN, nN, eN.loadoutOptionId, null),
        notice: dn("loadoutNoticeEquipped", VN)
      };
      const uN = eN.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== tN || ON || !en(NN, uN) ? null : {
        board: Fn(rn(NN, uN), nN, eN.loadoutOptionId, {
          ...eN,
          loadoutOptionOwnedTier: 1
        }),
        notice: dn("loadoutNoticeUnlocked", VN)
      }
    }

    function Fn(NN, nN, eN, tN) {
      const ON = {
        ...nN,
        loadoutSlotEquippedId: eN,
        loadoutSlotOptions: nN.loadoutSlotOptions.map((NN => null !== tN && NN.loadoutOptionId === tN.loadoutOptionId ? tN : NN))
      };
      return {
        ...NN,
        loadoutSlots: NN.loadoutSlots.map((NN => NN === nN ? ON : NN))
      }
    }

    function fn(NN, nN) {
      return {
        ...NN,
        loadoutPerks: NN.loadoutPerks.map((NN => NN.loadoutPerkId === nN.loadoutPerkId ? nN : NN))
      }
    }

    function rn(NN, nN) {
      return {
        ...NN,
        loadoutCoins: NN.loadoutCoins - nN.loadoutCostCoins,
        loadoutHeldParts: NN.loadoutHeldParts.map((NN => {
          const eN = nN.loadoutCostParts.find((nN => nN.loadoutPartCurrency === NN.loadoutHeldPartCurrency));
          return eN ? {
            ...NN,
            loadoutHeldPartAmount: NN.loadoutHeldPartAmount - eN.loadoutPartAmount
          } : NN
        }))
      }
    }

    function dn(NN, nN) {
      return {
        loadoutNoticeKey: NN,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: nN,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const Ln = "containmentLoadoutView";
    class Bn extends nn {
      constructor(NN, nN, eN, tN) {
        super(NN, nN, eN, tN, ((NN, nN) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: NN,
            loadoutOptionId: nN
          }
        })), un), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = NN => {
          this.slot = NN, this.selectedId = jn(this.board, NN), this.emit()
        }
      }
      messageOpens(NN) {
        return NN.loadoutMessageOpens
      }
      messageNotice(NN) {
        return NN.loadoutNotice
      }
      openingSelection(NN) {
        return jn(NN, this.slot)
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

    function jn(NN, nN) {
      if ("loadoutPerks" === nN) {
        var eN;
        const nN = NN.loadoutPerks;
        return (null !== (eN = nN.find((NN => NN.loadoutPerkEquipped))) && void 0 !== eN ? eN : nN[0]).loadoutPerkId
      }
      return On(NN, nN).loadoutSlotEquippedId
    }
    const Tn = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var hn = eN(41056),
      Rn = eN(1507);
    const Xn = {
        loadoutPrimary: `${ZN}:loadoutSlotPrimary`,
        loadoutSecondary: `${ZN}:loadoutSlotSecondary`,
        loadoutOffensive: `${ZN}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${ZN}:loadoutSlotSelfHelp`,
        loadoutArmour: `${ZN}:loadoutSlotArmour`,
        loadoutPerks: `${ZN}:loadoutSlotPerks`
      },
      Yn = {
        section: "right",
        oL: "bottom",
        act: "top"
      },
      gn = (0, tN.createContext)({
        step: null,
        targetRef: () => {}
      });

    function Jn() {
      const {
        step: NN,
        targetRef: nN
      } = (0, tN.useContext)(gn);
      return (eN, tN) => (null === NN || void 0 === NN ? void 0 : NN.kind) === eN && NN.id === tN ? nN : void 0
    }

    function wn(NN, nN) {
      const eN = nN.loadoutTargetId;
      if ("loadoutPerks" === nN.loadoutTargetSection) {
        const nN = NN.loadoutPerks.find((NN => NN.loadoutPerkId === eN));
        return {
          name: nN.loadoutPerkName,
          owned: nN.loadoutPerkOwned,
          equipped: nN.loadoutPerkEquipped
        }
      }
      const tN = On(NN, nN.loadoutTargetSection),
        ON = tN.loadoutSlotOptions.find((NN => NN.loadoutOptionId === eN));
      return {
        name: ON.loadoutOptionName,
        owned: ON.loadoutOptionOwnedTier > 0,
        equipped: tN.loadoutSlotEquippedId === eN
      }
    }

    function Zn(NN, nN, eN, tN) {
      const [ON, VN] = NN(`${ZN}:${nN}`, {
        [eN]: "\x01"
      }).split("\x01");
      return (0, wN.jsxs)(wN.Fragment, {
        children: [ON, (0, wN.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: tN
        }), VN]
      })
    }

    function bn(NN) {
      let {
        view: nN,
        onDismiss: eN,
        children: ON
      } = NN;
      const {
        t: VN
      } = (0, rN.D)(), uN = nN.loadout, KN = nN.open ? uN.loadoutWalkthrough.map((NN => ({
        target: NN,
        info: wn(uN, NN)
      }))).find((NN => {
        let {
          info: nN
        } = NN;
        return !nN.equipped
      })) : void 0;
      let HN = null,
        FN = null;
      if (void 0 !== KN) {
        const {
          target: NN,
          info: eN
        } = KN;
        nN.slot !== NN.loadoutTargetSection ? (HN = {
          kind: "section",
          id: NN.loadoutTargetSection
        }, FN = Zn(VN, "loadoutWalkthroughSection", "section", VN(Xn[NN.loadoutTargetSection]))) : nN.selectedId !== NN.loadoutTargetId ? (HN = {
          kind: "oL",
          id: NN.loadoutTargetId
        }, FN = Zn(VN, "loadoutWalkthroughPick", "name", eN.name)) : (HN = {
          kind: "act",
          id: NN.loadoutTargetId
        }, FN = Zn(VN, eN.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", eN.name))
      }
      const fN = null === HN ? null : function(NN) {
          return `${NN.kind}:${NN.id}`
        }(HN),
        [dN, LN] = (0, tN.useState)(null),
        BN = (0, tN.useCallback)((NN => {
          LN((nN => null !== NN ? {
            key: fN,
            node: NN
          } : (null === nN || void 0 === nN ? void 0 : nN.key) === fN ? null : nN))
        }), [fN]),
        jN = null !== fN && (null === dN || void 0 === dN ? void 0 : dN.key) === fN ? dN.node : null;
      return (0, wN.jsxs)(gn.Provider, {
        value: {
          step: HN,
          targetRef: BN
        },
        children: [ON, null !== HN && null !== jN && (0, wN.jsx)(Gn, {
          target: jN,
          placement: Yn[HN.kind],
          onDismiss: eN,
          children: FN
        }, fN)]
      })
    }

    function Gn(NN) {
      let {
        target: nN,
        placement: eN,
        onDismiss: ON,
        children: VN
      } = NN;
      const {
        t: uN
      } = (0, rN.D)(), KN = (0, tN.useRef)(nN);
      return KN.current = nN, (0, Rn.p)("popup", KN, ON), (0, wN.jsxs)(hn.e, {
        target: nN,
        placement: eN,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, wN.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, wN.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: Tn,
            alt: "",
            draggable: !1
          }), (0, wN.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: uN(`${ZN}:operatorName`)
          }), (0, wN.jsx)(BN.i, {
            onClick: ON,
            ariaLabel: uN(`${ZN}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, wN.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: VN
        })]
      })
    }
    const sn = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function cn(NN) {
      let {
        cost: nN,
        loadout: eN
      } = NN;
      const {
        t: tN
      } = (0, rN.D)();
      return nN.loadoutCostCoins <= 0 && 0 === nN.loadoutCostParts.length ? (0, wN.jsx)("span", {
        className: "LoadoutCost",
        children: tN(`${ZN}:loadoutFree`)
      }) : (0, wN.jsxs)("span", {
        className: "LoadoutCost",
        children: [nN.loadoutCostCoins > 0 && (0, wN.jsx)(oN, {
          itemName: bN,
          amount: nN.loadoutCostCoins,
          held: eN.loadoutCoins
        }), nN.loadoutCostParts.map((NN => {
          const nN = tn(eN, NN.loadoutPartCurrency);
          return (0, wN.jsx)(oN, {
            itemName: nN.loadoutHeldPartItem,
            amount: NN.loadoutPartAmount,
            held: nN.loadoutHeldPartAmount
          }, NN.loadoutPartCurrency)
        }))]
      })
    }
    const yn = {
      loadoutStatFireRate: `${ZN}:loadoutUnitPerMinute`,
      loadoutStatReload: `${ZN}:loadoutUnitSeconds`,
      loadoutStatResupply: `${ZN}:loadoutUnitSeconds`
    };

    function Cn(NN) {
      return "loadoutStatPotency" === NN.loadoutStatKind ? (0, AN.Z)(NN.loadoutStatValue) : String(NN.loadoutStatValue)
    }

    function Mn(NN) {
      var nN;
      let {
        option: eN
      } = NN;
      const {
        t: tN
      } = (0, rN.D)(), ON = eN.loadoutOptionTiers, VN = null === (nN = ON[0]) || void 0 === nN ? void 0 : nN.loadoutTierStats.map((NN => NN.loadoutStatKind));
      if (!VN || 0 === VN.length) return null;
      const uN = eN.loadoutOptionOwnedTier,
        KN = (NN, nN) => {
          var eN;
          return null === (eN = ON[NN]) || void 0 === eN ? void 0 : eN.loadoutTierStats.find((NN => NN.loadoutStatKind === nN))
        };
      return (0, wN.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, wN.jsx)("thead", {
          children: (0, wN.jsxs)("tr", {
            children: [(0, wN.jsx)("th", {}), ON.map(((NN, nN) => (0, wN.jsx)("th", {
              className: FN()({
                Current: nN + 1 === uN,
                Next: nN === uN
              }),
              children: tN(`${ZN}:loadoutTier`, {
                tier: (0, AN.Z)(nN + 1)
              })
            }, nN)))]
          })
        }), (0, wN.jsx)("tbody", {
          children: VN.map((NN => {
            const nN = yn[NN];
            return (0, wN.jsxs)("tr", {
              children: [(0, wN.jsxs)("th", {
                scope: "row",
                children: [tN(`${ZN}:${NN}`), nN && (0, wN.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: tN(nN)
                })]
              }), ON.map(((nN, eN) => {
                const tN = KN(eN, NN),
                  ON = eN > 0 ? KN(eN - 1, NN) : void 0,
                  VN = tN && ON ? tN.loadoutStatValue - ON.loadoutStatValue : 0,
                  HN = sn.has(NN) ? VN < 0 : VN > 0,
                  fN = eN === uN;
                return (0, wN.jsxs)("td", {
                  className: FN()({
                    Current: eN + 1 === uN,
                    Next: fN,
                    Gain: HN,
                    Owned: eN < uN
                  }),
                  children: [fN && HN && (0, wN.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: VN < 0 ? "\u25bc" : "\u25b2"
                  }), tN ? Cn(tN) : "-"]
                }, eN)
              }))]
            }, NN)
          }))
        })]
      })
    }

    function Dn(NN) {
      let {
        view: nN,
        controller: eN,
        slot: tN,
        option: ON
      } = NN;
      const {
        t: VN
      } = (0, rN.D)(), uN = nN.loadout, KN = ON.loadoutOptionOwnedTier, HN = ON.loadoutOptionTiers.length, FN = tN.loadoutSlotEquippedId === ON.loadoutOptionId, fN = KN < HN ? ON.loadoutOptionTiers[KN].loadoutTierCost : null, dN = null !== fN && en(uN, fN), LN = ON.loadoutOptionId, jN = Jn();
      return (0, wN.jsxs)(wN.Fragment, {
        children: [(0, wN.jsx)(vn, {
          icon: ON.loadoutOptionIcon,
          name: ON.loadoutOptionName,
          status: 0 === KN ? VN(`${ZN}:loadoutLocked`) : HN > 1 ? VN(`${ZN}:loadoutTier`, {
            tier: (0, AN.Z)(KN)
          }) : null,
          locked: 0 === KN,
          equipped: FN
        }), (0, wN.jsx)("p", {
          className: "BoardDescription",
          children: ON.loadoutOptionDescription
        }), (0, wN.jsx)(Mn, {
          option: ON
        }), (0, wN.jsxs)("div", {
          ref: jN("act", LN),
          className: "BoardActions",
          children: [null !== fN && (0, wN.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, wN.jsx)(cn, {
              cost: fN,
              loadout: uN
            }), (0, wN.jsx)(BN.m, {
              disabled: !dN || nN.pending,
              onClick: () => {
                eN.act(0 === KN ? "loadoutUnlock" : "loadoutUpgrade", LN)
              },
              children: 0 === KN ? VN(`${ZN}:loadoutUnlock`) : VN(`${ZN}:loadoutUpgrade`, {
                tier: (0, AN.Z)(KN + 1)
              })
            })]
          }), null === fN && HN > 1 && (0, wN.jsx)("span", {
            className: "BoardHint",
            children: VN(`${ZN}:loadoutMaxed`)
          }), KN > 0 && !FN && (0, wN.jsx)(BN.f, {
            disabled: nN.pending,
            onClick: () => {
              eN.act("loadoutEquip", LN)
            },
            children: VN(`${ZN}:loadoutEquip`)
          })]
        })]
      })
    }

    function pn(NN) {
      let {
        view: nN,
        controller: eN,
        perk: tN
      } = NN;
      const {
        t: ON
      } = (0, rN.D)(), VN = nN.loadout, uN = Vn(VN), KN = tN.loadoutPerkId, HN = Jn();
      return (0, wN.jsxs)(wN.Fragment, {
        children: [(0, wN.jsx)(vn, {
          icon: tN.loadoutPerkIcon,
          name: tN.loadoutPerkName,
          status: tN.loadoutPerkOwned ? null : ON(`${ZN}:loadoutLocked`),
          locked: !tN.loadoutPerkOwned,
          equipped: tN.loadoutPerkEquipped
        }), (0, wN.jsx)("p", {
          className: "BoardDescription",
          children: tN.loadoutPerkDescription
        }), (0, wN.jsxs)("div", {
          ref: HN("act", KN),
          className: "BoardActions",
          children: [!tN.loadoutPerkOwned && (0, wN.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, wN.jsx)(cn, {
              cost: tN.loadoutPerkCost,
              loadout: VN
            }), (0, wN.jsx)(BN.m, {
              disabled: !en(VN, tN.loadoutPerkCost) || nN.pending,
              onClick: () => {
                eN.act("loadoutUnlock", KN)
              },
              children: ON(`${ZN}:loadoutUnlock`)
            })]
          }), tN.loadoutPerkOwned && !tN.loadoutPerkEquipped && (0, wN.jsx)(BN.f, {
            disabled: uN || nN.pending,
            onClick: () => {
              eN.act("loadoutEquip", KN)
            },
            children: ON(`${ZN}:loadoutEquip`)
          }), tN.loadoutPerkOwned && !tN.loadoutPerkEquipped && uN && (0, wN.jsx)("span", {
            className: "BoardHint",
            children: ON(`${ZN}:loadoutSocketsFullHint`)
          }), tN.loadoutPerkEquipped && (0, wN.jsx)(BN.bb, {
            disabled: nN.pending,
            onClick: () => {
              eN.act("loadoutUnequip", KN)
            },
            children: ON(`${ZN}:loadoutUnequip`)
          })]
        })]
      })
    }

    function vn(NN) {
      let {
        icon: nN,
        name: eN,
        status: tN,
        locked: ON,
        equipped: VN
      } = NN;
      const {
        t: uN
      } = (0, rN.D)();
      return (0, wN.jsxs)(DN, {
        icon: (0, wN.jsx)(sN, {
          itemName: nN
        }),
        name: eN,
        children: [null !== tN && (0, wN.jsx)("span", {
          className: FN()("LoadoutStatusText", {
            Locked: ON
          }),
          children: tN
        }), VN && (0, wN.jsx)("span", {
          className: "BoardBadge",
          children: uN(`${ZN}:loadoutEquippedBadge`)
        })]
      })
    }

    function In(NN) {
      let {
        view: nN,
        controller: eN
      } = NN;
      const tN = nN.loadout;
      if ("loadoutPerks" === nN.slot) {
        const NN = tN.loadoutPerks.find((NN => NN.loadoutPerkId === nN.selectedId));
        return (0, wN.jsx)("section", {
          className: "BoardDetail",
          children: NN && (0, wN.jsx)(pn, {
            view: nN,
            controller: eN,
            perk: NN
          })
        })
      }
      const ON = On(tN, nN.slot),
        VN = ON.loadoutSlotOptions.find((NN => NN.loadoutOptionId === nN.selectedId));
      return (0, wN.jsx)("section", {
        className: "BoardDetail",
        children: VN && (0, wN.jsx)(Dn, {
          view: nN,
          controller: eN,
          slot: ON,
          option: VN
        })
      })
    }

    function Sn(NN) {
      let {
        view: nN,
        controller: eN
      } = NN;
      const {
        t: tN
      } = (0, rN.D)(), ON = nN.loadout, VN = Jn();
      return (0, wN.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": tN(`${ZN}:loadoutKit`),
        children: [ON.loadoutSlots.map((NN => {
          const ON = NN.loadoutSlotOptions.find((nN => nN.loadoutOptionId === NN.loadoutSlotEquippedId));
          return (0, wN.jsxs)("button", {
            ref: VN("section", NN.loadoutSlotKind),
            type: "button",
            className: FN()("LoadoutKitSlot", {
              Selected: nN.slot === NN.loadoutSlotKind
            }),
            onClick: () => {
              eN.selectSlot(NN.loadoutSlotKind)
            },
            children: [(0, wN.jsx)("span", {
              className: "LoadoutKitIcon",
              children: ON && (0, wN.jsx)(sN, {
                itemName: ON.loadoutOptionIcon
              })
            }), (0, wN.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, wN.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, wN.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: tN(Xn[NN.loadoutSlotKind])
                }), ON && (0, wN.jsx)(Nn.d, {
                  owned: ON.loadoutOptionOwnedTier,
                  total: ON.loadoutOptionTiers.length
                })]
              }), (0, wN.jsx)("span", {
                className: "LoadoutKitName",
                children: null === ON || void 0 === ON ? void 0 : ON.loadoutOptionName
              })]
            })]
          }, NN.loadoutSlotKind)
        })), (0, wN.jsx)(kn, {
          view: nN,
          controller: eN
        })]
      })
    }

    function kn(NN) {
      let {
        view: nN,
        controller: eN
      } = NN;
      const {
        t: tN
      } = (0, rN.D)(), ON = nN.loadout, VN = ON.loadoutPerks.filter((NN => NN.loadoutPerkEquipped)), uN = Jn();
      return (0, wN.jsxs)("button", {
        ref: uN("section", "loadoutPerks"),
        type: "button",
        className: FN()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === nN.slot
        }),
        onClick: () => {
          eN.selectSlot("loadoutPerks")
        },
        children: [(0, wN.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, wN.jsx)("span", {
            className: "LoadoutKitLabel",
            children: tN(Xn.loadoutPerks)
          }), (0, wN.jsx)("span", {
            className: "LoadoutPerkCount",
            children: tN(`${ZN}:loadoutPerkCount`, {
              equipped: String(VN.length),
              max: String(ON.loadoutMaxPerks)
            })
          })]
        }), (0, wN.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: ON.loadoutMaxPerks
          }, ((NN, nN) => {
            const eN = VN[nN];
            return (0, wN.jsxs)("span", {
              className: FN()("LoadoutSocket", {
                Filled: eN,
                Empty: !eN
              }),
              children: [(0, wN.jsx)("span", {
                className: "LoadoutSocketWell",
                children: eN && (0, wN.jsx)(sN, {
                  itemName: eN.loadoutPerkIcon
                })
              }), (0, wN.jsx)("span", {
                className: "LoadoutSocketName",
                children: eN ? eN.loadoutPerkName : tN(`${ZN}:loadoutPerkSocketEmpty`)
              })]
            }, nN)
          }))
        })]
      })
    }

    function Un(NN) {
      let {
        icon: nN,
        name: eN,
        selected: tN,
        equipped: ON,
        locked: VN,
        ownedTier: uN,
        tiers: KN,
        buttonRef: HN,
        onSelect: FN
      } = NN;
      const {
        t: fN
      } = (0, rN.D)();
      return (0, wN.jsxs)(MN, {
        icon: (0, wN.jsx)(sN, {
          itemName: nN
        }),
        name: eN,
        selected: tN,
        locked: VN,
        buttonRef: HN,
        onSelect: FN,
        children: [ON && (0, wN.jsx)("span", {
          className: "BoardBadge",
          children: fN(`${ZN}:loadoutEquippedBadge`)
        }), VN && (0, wN.jsx)("span", {
          className: "BoardBadge Muted",
          children: fN(`${ZN}:loadoutLocked`)
        }), !VN && (0, wN.jsx)(Nn.d, {
          owned: uN,
          total: KN
        })]
      })
    }

    function Qn(NN) {
      let {
        view: nN,
        controller: eN
      } = NN;
      const tN = nN.loadout,
        ON = Jn();
      if ("loadoutPerks" === nN.slot) return (0, wN.jsx)("div", {
        className: "BoardTiles",
        children: tN.loadoutPerks.map((NN => (0, wN.jsx)(Un, {
          icon: NN.loadoutPerkIcon,
          name: NN.loadoutPerkName,
          selected: nN.selectedId === NN.loadoutPerkId,
          equipped: NN.loadoutPerkEquipped,
          locked: !NN.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: ON("oL", NN.loadoutPerkId),
          onSelect: () => {
            eN.select(NN.loadoutPerkId)
          }
        }, NN.loadoutPerkId)))
      });
      const VN = On(tN, nN.slot);
      return (0, wN.jsx)("div", {
        className: "BoardTiles",
        children: VN.loadoutSlotOptions.map((NN => (0, wN.jsx)(Un, {
          icon: NN.loadoutOptionIcon,
          name: NN.loadoutOptionName,
          selected: nN.selectedId === NN.loadoutOptionId,
          equipped: VN.loadoutSlotEquippedId === NN.loadoutOptionId,
          locked: 0 === NN.loadoutOptionOwnedTier,
          ownedTier: NN.loadoutOptionOwnedTier,
          tiers: NN.loadoutOptionTiers.length,
          buttonRef: ON("oL", NN.loadoutOptionId),
          onSelect: () => {
            eN.select(NN.loadoutOptionId)
          }
        }, NN.loadoutOptionId)))
      })
    }

    function xn(NN) {
      let {
        loadout: nN
      } = NN;
      return (0, wN.jsx)(pN, {
        coins: nN.loadoutCoins,
        children: nN.loadoutHeldParts.filter((NN => NN.loadoutHeldPartAmount > 0)).map((NN => (0, wN.jsx)(oN, {
          itemName: NN.loadoutHeldPartItem,
          amount: NN.loadoutHeldPartAmount
        }, NN.loadoutHeldPartCurrency)))
      })
    }

    function an(NN) {
      let {
        controller: nN
      } = NN;
      const eN = (0, fN.f)(Ln, nN.getSnapshot()),
        {
          t: tN
        } = (0, rN.D)();
      if (null === eN.loadout) return null;
      const ON = eN.notice;
      return (0, wN.jsx)(bn, {
        view: eN,
        onDismiss: nN.dismiss,
        children: (0, wN.jsxs)(GN, {
          open: eN.open,
          onDismiss: nN.dismiss,
          title: tN(`${ZN}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, wN.jsx)(xn, {
            loadout: eN.loadout
          }),
          statusRefused: null === ON || void 0 === ON ? void 0 : ON.loadoutNoticeRefused,
          status: (0, wN.jsxs)(wN.Fragment, {
            children: [(0, wN.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: tN(`${ZN}:loadoutRadioBadge`)
            }), null !== ON && tN(`${ZN}:${ON.loadoutNoticeKey}`, {
              name: ON.loadoutNoticeName,
              tier: (0, AN.Z)(ON.loadoutNoticeTier),
              max: String(eN.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, wN.jsx)(Sn, {
            view: eN,
            controller: nN
          }), (0, wN.jsx)(Qn, {
            view: eN,
            controller: nN
          }), (0, wN.jsx)(In, {
            view: eN,
            controller: nN
          })]
        })
      })
    }

    function Pn(NN, nN, eN) {
      const tN = NN.locatorEntries.find((NN => NN.locatorEntryId === eN));
      if (!tN) return null;
      const ON = tN.locatorEntryName;
      if ("locatorDisarm" === nN) return tN.locatorEntryArmed ? {
        board: En(NN, null),
        notice: mn("locatorNoticeDisarmed", ON)
      } : null;
      if ("locatorArm" === nN) return tN.locatorEntryOwned && !tN.locatorEntryArmed ? {
        board: En(NN, eN),
        notice: mn("locatorNoticeArmed", ON)
      } : null;
      if (tN.locatorEntryOwned || NN.locatorCoins < tN.locatorEntryPrice) return null;
      const VN = En({
        ...NN,
        locatorCoins: NN.locatorCoins - tN.locatorEntryPrice
      }, eN);
      return {
        board: {
          ...VN,
          locatorEntries: VN.locatorEntries.map((NN => NN.locatorEntryId === eN ? {
            ...NN,
            locatorEntryOwned: !0
          } : NN))
        },
        notice: mn("locatorNoticeBought", ON)
      }
    }

    function En(NN, nN) {
      return {
        ...NN,
        locatorEntries: NN.locatorEntries.map((NN => {
          const eN = NN.locatorEntryId === nN;
          return NN.locatorEntryArmed === eN ? NN : {
            ...NN,
            locatorEntryArmed: eN
          }
        }))
      }
    }

    function mn(NN, nN) {
      return {
        locatorNoticeKey: NN,
        locatorNoticeRefused: !1,
        locatorNoticeName: nN
      }
    }
    const Wn = "containmentLocatorView";
    class zn extends nn {
      constructor(NN, nN, eN, tN) {
        super(NN, nN, eN, tN, ((NN, nN) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: NN,
            locatorAnomalyId: nN
          }
        })), Pn), this.snapshot = this.buildSnapshot()
      }
      messageOpens(NN) {
        return NN.locatorMessageOpens
      }
      messageNotice(NN) {
        return NN.locatorNotice
      }
      openingSelection(NN) {
        var nN;
        const eN = NN.locatorEntries;
        return (null !== (nN = eN.find((NN => NN.locatorEntryArmed))) && void 0 !== nN ? nN : eN[0]).locatorEntryId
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
    const qn = {
        locatorContained: `${ZN}:locatorFlavourContained`,
        locatorEncountered: `${ZN}:locatorFlavourEncountered`,
        locatorUnseen: `${ZN}:locatorFlavourUnseen`
      },
      An = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${ZN}:locatorAttunedNormal`,
        codexHardOnly: `${ZN}:locatorAttunedHard`
      };

    function Ne() {
      return (0, wN.jsx)(wN.Fragment, {
        children: Array.from({
          length: 5
        }, ((NN, nN) => (0, wN.jsx)("span", {
          className: "LocatorFly",
          children: (0, wN.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, nN)))
      })
    }

    function ne(NN) {
      let {
        entry: nN
      } = NN;
      const {
        t: eN
      } = (0, rN.D)();
      return nN.locatorEntryArmed ? (0, wN.jsx)("span", {
        className: "BoardBadge Armed",
        children: eN(`${ZN}:locatorArmedBadge`)
      }) : nN.locatorEntryOwned ? (0, wN.jsx)("span", {
        className: "BoardBadge",
        children: eN(`${ZN}:locatorOwnedBadge`)
      }) : null
    }

    function ee(NN) {
      let {
        entry: nN,
        coins: eN,
        inTile: tN = !1
      } = NN;
      return (0, wN.jsx)(oN, {
        itemName: bN,
        amount: nN.locatorEntryPrice,
        held: eN,
        inTile: tN
      })
    }

    function te(NN) {
      let {
        view: nN,
        controller: eN,
        entry: tN
      } = NN;
      const {
        t: ON
      } = (0, rN.D)(), VN = tN.locatorEntryId, uN = nN.locators.locatorEntries.find((NN => NN.locatorEntryArmed && NN !== tN));
      return (0, wN.jsxs)("div", {
        className: "BoardActions",
        children: [tN.locatorEntryArmed && (0, wN.jsx)(BN.bb, {
          disabled: nN.pending,
          onClick: () => {
            eN.act("locatorDisarm", VN)
          },
          children: ON(`${ZN}:locatorDisarm`)
        }), tN.locatorEntryOwned && !tN.locatorEntryArmed && (0, wN.jsx)(BN.f, {
          disabled: nN.pending,
          onClick: () => {
            eN.act("locatorArm", VN)
          },
          children: ON(`${ZN}:locatorArm`)
        }), !tN.locatorEntryOwned && (0, wN.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, wN.jsx)(ee, {
            entry: tN,
            coins: nN.locators.locatorCoins
          }), (0, wN.jsx)(BN.m, {
            disabled: nN.locators.locatorCoins < tN.locatorEntryPrice || nN.pending,
            onClick: () => {
              eN.act("locatorBuy", VN)
            },
            children: ON(`${ZN}:locatorBuy`)
          })]
        }), uN && !tN.locatorEntryArmed && (0, wN.jsx)("span", {
          className: "BoardHint",
          children: ON(`${ZN}:locatorReplacesHint`, {
            name: uN.locatorEntryName
          })
        })]
      })
    }

    function Oe(NN) {
      let {
        entry: nN
      } = NN;
      return "locatorUnseen" === nN.locatorEntryStanding ? (0, wN.jsx)(sN, {
        itemName: "Compass"
      }) : (0, wN.jsx)(cN, {
        anomalyId: nN.locatorEntryId,
        caught: "locatorContained" === nN.locatorEntryStanding
      })
    }

    function Ve(NN) {
      let {
        view: nN,
        controller: eN,
        entry: tN
      } = NN;
      const {
        t: ON
      } = (0, rN.D)(), VN = An[tN.locatorEntryDifficulty];
      return (0, wN.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, wN.jsxs)("div", {
          className: FN()("LocatorLabel", {
            Armed: tN.locatorEntryArmed
          }),
          children: [(0, wN.jsx)(DN, {
            icon: (0, wN.jsx)(Oe, {
              entry: tN
            }),
            name: ON(`${ZN}:locatorName`, {
              name: tN.locatorEntryName
            }),
            children: (0, wN.jsx)(ne, {
              entry: tN
            })
          }), (0, wN.jsx)("p", {
            className: "BoardDescription",
            children: ON(tN.locatorEntryArmed ? `${ZN}:locatorFlavourArmed` : qn[tN.locatorEntryStanding])
          }), null !== VN && (0, wN.jsx)("p", {
            className: "LocatorAttuned",
            children: ON(VN)
          }), (0, wN.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: ON(`${ZN}:locatorUsage`)
          })]
        }), (0, wN.jsx)(te, {
          view: nN,
          controller: eN,
          entry: tN
        })]
      })
    }

    function ue(NN) {
      let {
        controller: nN
      } = NN;
      const eN = (0, fN.f)(Wn, nN.getSnapshot()),
        {
          t: tN
        } = (0, rN.D)(),
        ON = eN.locators;
      if (null === ON) return null;
      const VN = ON.locatorEntries.find((NN => NN.locatorEntryId === eN.selectedId)),
        uN = eN.notice;
      return (0, wN.jsxs)(GN, {
        open: eN.open,
        onDismiss: nN.dismiss,
        title: tN(`${ZN}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, wN.jsx)(Ne, {}),
        headerExtra: (0, wN.jsx)(pN, {
          coins: ON.locatorCoins
        }),
        statusRefused: null === uN || void 0 === uN ? void 0 : uN.locatorNoticeRefused,
        status: (0, wN.jsxs)(wN.Fragment, {
          children: [(0, wN.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: tN(`${ZN}:locatorKeeperName`)
          }), null !== uN && tN(`${ZN}:${uN.locatorNoticeKey}`, {
            name: uN.locatorNoticeName
          })]
        }),
        children: [(0, wN.jsx)("div", {
          className: "BoardTiles",
          children: ON.locatorEntries.map((NN => (0, wN.jsxs)(MN, {
            icon: (0, wN.jsx)(Oe, {
              entry: NN
            }),
            name: NN.locatorEntryName,
            selected: NN === VN,
            locked: !1,
            className: FN()("LocatorTag", {
              Armed: NN.locatorEntryArmed
            }),
            onSelect: () => {
              nN.select(NN.locatorEntryId)
            },
            children: [(0, wN.jsx)(ne, {
              entry: NN
            }), !NN.locatorEntryOwned && (0, wN.jsx)(ee, {
              entry: NN,
              coins: ON.locatorCoins,
              inTile: !0
            })]
          }, NN.locatorEntryId)))
        }), (0, wN.jsx)(Ve, {
          view: eN,
          controller: nN,
          entry: VN
        })]
      })
    }

    function Ke(NN) {
      let {
        loadout: nN,
        codex: eN,
        locator: tN
      } = NN;
      return (0, wN.jsxs)(wN.Fragment, {
        children: [(0, wN.jsx)(an, {
          controller: nN
        }), (0, wN.jsx)(qN, {
          controller: eN
        }), (0, wN.jsx)(ue, {
          controller: tN
        })]
      })
    }
    var He = eN(42712);
    class Fe {
      constructor(NN) {
        this.sendMessageToServer = NN, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(NN, nN) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, nN(), this.notify()
        }), He.c), this.sendMessageToServer(NN), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(NN) {
        return this.listeners.add(NN), () => {
          this.listeners.delete(NN)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const NN of this.listeners) NN()
      }
    }
    var fe = eN(42827);
    const re = new Map([
      ["npc_general", Tn],
      ["npc_tentacle_guy", fe]
    ]);

    function de(NN) {
      const nN = re.get(NN);
      if (void 0 === nN) return null;
      const eN = document.createElement("img");
      return eN.src = nN, eN.alt = "", eN.draggable = !1, eN.style.imageRendering = "pixelated", eN
    }
    const Le = function() {
      let NN, nN = !1,
        eN = null,
        HN = null;
      const FN = [],
        fN = NN => {
          for (const nN of FN) nN !== NN && nN.close();
          (0, KN.D)()
        },
        rN = NN => {
          NN && (0, KN.n)()
        },
        dN = new Fe((nN => {
          NN.sendMessageToServer(nN.messageType, nN.data)
        })),
        LN = new Bn((NN => {
          uN.k.dr(Ln, NN, !0)
        }), fN, rN, dN),
        BN = new SN((NN => {
          uN.k.dr(IN, NN, !0)
        }), fN, rN),
        jN = new zn((NN => {
          uN.k.dr(Wn, NN, !0)
        }), fN, rN, dN);
      FN.push(LN, BN, jN);
      return {
        onCreate: nN => {
          NN = nN, eN = (0, KN.R)(null, {
            content: (0, tN.createElement)(Ke, {
              loadout: LN,
              codex: BN,
              locator: jN
            }),
            onClose: () => {
              for (const NN of FN) NN.close()
            }
          }), HN = (0, VN.d)(de)
        },
        onReceivedMessageFromServer: (NN, nN) => {
          "containmentLoadout" === NN ? LN.vr(nN) : "containmentLoadoutClose" === NN ? LN.isOpen() && (LN.close(), (0, KN.k)()) : "containmentCodex" === NN ? BN.vr(nN) : "containmentLocator" === NN && jN.vr(nN)
        },
        kr: () => {
          nN || ON.d.get("loadingOverlayVisible") || (nN = !0, NN.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var NN, nN;
          null === (NN = eN) || void 0 === NN || NN(), eN = null, null === (nN = HN) || void 0 === nN || nN(), HN = null;
          for (const eN of FN) eN.dispose();
          dN.dispose()
        }
      }
    }
  },
  43752: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  43759: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  43761: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  43767: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  43770: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  43779: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  43786: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  43794: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  43800: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  43803: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  43805: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  43812: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  43814: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  43821: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  43824: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  43828: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  43832: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  43838: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  43840: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  43843: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  43851: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  43853: (NN, nN, eN) => {
    NN.exports = eN.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);