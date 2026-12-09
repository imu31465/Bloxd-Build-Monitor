export const id = 247;
export const ids = [247];
export const modules = {
  37153: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Re
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(1515);

    function Re(ee) {
      let {
        owned: Qe,
        total: je
      } = ee;
      return je <= 1 ? null : (0, ae.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: je
        }, ((ee, je) => (0, ae.jsx)("span", {
          className: Me()("TierPip", {
            Filled: je < Qe
          })
        }, je)))
      })
    }
  },
  43414: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => oj
    });
    var le = je(69);
    var Me = je(20),
      ae = je(2511),
      Re = je(28),
      ne = je(3916),
      Ye = je(1315),
      re = je.n(Ye),
      oe = je(1765),
      Ke = je(1412),
      ie = je(6152),
      Ae = je(1788),
      we = je(1768),
      fe = je(2516),
      Ne = je(1652),
      Pe = je(2320),
      me = je(2434),
      pe = je(151);
    const ce = je(43422),
      ve = Object.fromEntries(ce.keys().map((ee => [ee.replace(/^\.\/(.*)\.webp$/, "$1"), ce(ee)]))),
      Se = new Set;

    function he(ee, Qe) {
      const je = Qe ? ee : `${ee}-uncaught`,
        le = (0, pe.c)(ve, je);
      return void 0 !== le || Se.has(je) || (Se.add(je), console.warn(`Containment Breach has no mugshot ${je}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), le
    }
    var Ge = je(1515);
    const Fe = "containmentBreach",
      ge = "Gold Coin";

    function te(ee) {
      let {
        open: Qe,
        onDismiss: je,
        title: le,
        className: Me,
        decor: ae,
        headerExtra: Re,
        status: ne,
        statusRefused: Ye = !1,
        children: oe
      } = ee;
      const Ke = `${Me}Title`;
      return (0, Ge.jsx)(ie.d, {
        show: Qe,
        close: je,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, Ge.jsxs)("section", {
          className: re()("ContainmentBoardPanel", Me),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Ke,
          children: [ae && (0, Ge.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: ae
          }), (0, Ge.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, Ge.jsx)("h2", {
              id: Ke,
              className: "VisuallyHidden",
              children: le
            }), Re, (0, Ge.jsx)(we.p, {
              onClick: je
            })]
          }), (0, Ge.jsx)("div", {
            className: "BoardBody",
            children: oe
          }), void 0 !== ne && (0, Ge.jsx)("footer", {
            className: re()("BoardStatus", {
              Refused: Ye
            }),
            children: ne
          })]
        })
      })
    }

    function Be(ee) {
      let {
        itemName: Qe
      } = ee;
      return (0, Ge.jsx)(fe.c, {
        itemName: Qe,
        amount: 0
      })
    }

    function ze(ee) {
      let {
        anomalyId: Qe,
        caught: je
      } = ee;
      const Me = (0, le.useRef)(null);
      return (0, Ae.b)(Me, !je), (0, Ge.jsx)("span", {
        ref: Me,
        className: re()("BoardMugshot", {
          Uncaught: !je
        }),
        children: (0, Ge.jsx)("img", {
          src: he(Qe, je),
          alt: "",
          draggable: !1
        })
      })
    }

    function Le(ee) {
      let {
        itemName: Qe,
        amount: je,
        held: le,
        inTile: Me = !1
      } = ee;
      return (0, Ge.jsx)(Ne.g, {
        delayShow: 200,
        hoverOnly: Me,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, Ge.jsx)(Ue, {
          itemName: Qe,
          amount: je,
          held: le
        }),
        children: (0, Ge.jsxs)("span", {
          className: re()("BoardChip", {
            Short: void 0 !== le && le < je
          }),
          children: [(0, Ge.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, Ge.jsx)(Be, {
              itemName: Qe
            })
          }), je.toLocaleString()]
        })
      })
    }
    const Te = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function Ue(ee) {
      var Qe;
      let {
        itemName: je,
        amount: le,
        held: Me
      } = ee;
      const {
        t: ae
      } = (0, Ke.F)(), Re = (0, me.i)("itemInfo", (ee => ee[je])), {
        lore: ne,
        droppedBy: Ye
      } = function(ee) {
        if ("string" !== typeof ee) return {
          lore: ee,
          droppedBy: null
        };
        const Qe = Te.exec(ee);
        return null === Qe ? {
          lore: ee,
          droppedBy: null
        } : {
          lore: "" === Qe[1] ? void 0 : Qe[1],
          droppedBy: Qe[2]
        }
      }(null === Re || void 0 === Re ? void 0 : Re.description);
      return (0, Ge.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, Ge.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, Ge.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, Ge.jsx)(Be, {
              itemName: je
            })
          }), (0, Ge.jsx)(Pe.e, {
            text: null !== (Qe = null === Re || void 0 === Re ? void 0 : Re.displayName) && void 0 !== Qe ? Qe : je,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== ne || null !== Ye) && (0, Ge.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== ne && (0, Ge.jsx)(Pe.e, {
            text: ne,
            className: "BoardChipTooltipDescription"
          }), null !== Ye && (0, Ge.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, Ge.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: ae(`${Fe}:chipDroppedBy`)
            }), Ye]
          })]
        }), void 0 !== Me && (0, Ge.jsxs)("div", {
          className: re()("BoardChipTooltipHeld", {
            Short: Me < le
          }),
          children: [(0, Ge.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: ae(`${Fe}:chipYouHave`)
          }), (0, Ge.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, Ge.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: Me.toLocaleString()
            }), ` / ${le.toLocaleString()}`]
          }), (0, Ge.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, Ge.jsx)("span", {
              style: {
                width: (le > 0 ? 100 * Math.min(1, Me / le) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function qe(ee) {
      let {
        icon: Qe,
        name: je,
        selected: le,
        locked: Me,
        className: ae,
        buttonRef: Re,
        onSelect: ne,
        children: Ye
      } = ee;
      return (0, Ge.jsxs)("button", {
        ref: Re,
        type: "button",
        className: re()("BoardTile", ae, {
          Selected: le,
          Locked: Me
        }),
        onClick: ne,
        children: [(0, Ge.jsx)("span", {
          className: "BoardTileIcon",
          children: Qe
        }), (0, Ge.jsx)("span", {
          className: "BoardTileName",
          children: je
        }), Ye]
      })
    }

    function Je(ee) {
      let {
        icon: Qe,
        name: je,
        children: le
      } = ee;
      return (0, Ge.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, Ge.jsx)("span", {
          className: "BoardDetailIcon",
          children: Qe
        }), (0, Ge.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, Ge.jsx)("h3", {
            children: je
          }), (0, Ge.jsx)("span", {
            className: "BoardDetailStatus",
            children: le
          })]
        })]
      })
    }

    function We(ee) {
      let {
        coins: Qe,
        children: je
      } = ee;
      return (0, Ge.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, Ge.jsx)(Le, {
          itemName: ge,
          amount: Qe
        }), je]
      })
    }
    var Ce = je(42446);
    const ye = "containmentCodexView";
    class Ie extends Ce.c {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = ee => {
          this.selectedId = ee, this.emit()
        }
      }
      WK(ee) {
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
    const He = {
        codexAnyDifficulty: `${Fe}:codexNeedsAny`,
        codexNormalOnly: `${Fe}:codexNeedsNormal`,
        codexHardOnly: `${Fe}:codexNeedsHard`
      },
      se = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      be = {
        codexContained: `${Fe}:codexContainedBadge`,
        codexEncountered: `${Fe}:codexEncounteredBadge`,
        codexUnidentified: `${Fe}:codexUnidentifiedBadge`
      },
      de = ["94%", "81%", "88%", "46%", "72%"];

    function ke(ee) {
      let {
        entry: Qe
      } = ee;
      const {
        t: je
      } = (0, Ke.F)();
      return (0, Ge.jsx)("span", {
        className: re()("BoardBadge", se[Qe.codexEntryState]),
        children: je(be[Qe.codexEntryState])
      })
    }

    function Oe(ee) {
      const {
        t: Qe
      } = (0, Ke.F)();
      return "codexUnidentified" === ee.codexEntryState ? Qe(`${Fe}:codexUnidentifiedName`) : ee.codexEntryName
    }

    function Xe(ee) {
      let {
        entry: Qe
      } = ee;
      return "codexUnidentified" === Qe.codexEntryState ? (0, Ge.jsx)(Be, {
        itemName: "Book"
      }) : (0, Ge.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, Ge.jsx)(ze, {
          anomalyId: Qe.codexEntryId,
          caught: "codexContained" === Qe.codexEntryState
        }), (0, Ge.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function xe(ee) {
      let {
        entry: Qe,
        selected: je,
        onSelect: le
      } = ee;
      const Me = "codexUnidentified" === Qe.codexEntryState;
      return (0, Ge.jsxs)(qe, {
        icon: (0, Ge.jsx)(Xe, {
          entry: Qe
        }),
        name: Oe(Qe),
        selected: je,
        locked: Me,
        className: re()("CodexFolder", se[Qe.codexEntryState]),
        onSelect: () => {
          le(Qe.codexEntryId)
        },
        children: [!Me && (0, Ge.jsx)(ke, {
          entry: Qe
        }), Me && (0, Ge.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function Ee(ee) {
      let {
        count: Qe
      } = ee;
      const je = [];
      for (let le = Math.min(Qe, 25); le > 0; le -= 5) je.push(Math.min(le, 5));
      return (0, Ge.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: je.map(((ee, Qe) => (0, Ge.jsx)("span", {
          className: re()("CodexTallyGroup", {
            Gate: 5 === ee
          }),
          children: Array.from({
            length: Math.min(ee, 4)
          }, ((ee, Qe) => (0, Ge.jsx)("span", {
            className: "CodexTallyMark"
          }, Qe)))
        }, Qe)))
      })
    }

    function Ve(ee) {
      let {
        contained: Qe,
        total: je
      } = ee;
      const {
        t: le
      } = (0, Ke.F)();
      return (0, Ge.jsxs)("div", {
        className: "CodexProgress",
        children: [le(`${Fe}:codexProgress`, {
          contained: String(Qe),
          total: String(je)
        }), (0, Ge.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, Ge.jsx)("span", {
            style: {
              width: Qe / je * 100 + "%"
            }
          })
        })]
      })
    }

    function ue(ee) {
      let {
        entry: Qe,
        fileNumber: je
      } = ee;
      const {
        t: le
      } = (0, Ke.F)(), Me = "codexContained" === Qe.codexEntryState;
      return (0, Ge.jsx)("section", {
        className: "BoardDetail",
        children: (0, Ge.jsxs)("article", {
          className: re()("CodexDossier", se[Qe.codexEntryState]),
          children: [(0, Ge.jsx)("span", {
            className: "CodexFileNumber",
            children: le(`${Fe}:codexFileNumber`, {
              number: String(je).padStart(3, "0")
            })
          }), (0, Ge.jsx)(Je, {
            icon: (0, Ge.jsx)(Xe, {
              entry: Qe
            }),
            name: Oe(Qe),
            children: (0, Ge.jsx)(ke, {
              entry: Qe
            })
          }), Me && (0, Ge.jsxs)(Ge.Fragment, {
            children: [(0, Ge.jsx)("p", {
              className: "BoardDescription",
              children: Qe.codexEntryLore
            }), (0, Ge.jsxs)("p", {
              className: "CodexTally",
              children: [le(`${Fe}:codexContainments`, {
                count: String(Qe.codexEntryContainedCount)
              }), (0, Ge.jsx)(Ee, {
                count: Qe.codexEntryContainedCount
              })]
            }), (0, Ge.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: le(`${Fe}:codexContainedBadge`)
            })]
          }), !Me && (0, Ge.jsxs)(Ge.Fragment, {
            children: [(0, Ge.jsxs)("div", {
              className: "CodexRedaction",
              children: [de.map((ee => (0, Ge.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: ee
                }
              }, ee))), (0, Ge.jsx)("p", {
                className: "CodexRedacted",
                children: le(`${Fe}:codexRedacted`)
              })]
            }), "" !== Qe.codexEntryHint && (0, Ge.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, Ge.jsx)("h4", {
                children: le(`${Fe}:codexHintLabel`)
              }), (0, Ge.jsx)("p", {
                children: Qe.codexEntryHint
              })]
            }), (0, Ge.jsx)("p", {
              className: "CodexClearance",
              children: le(He[Qe.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function Ze(ee) {
      let {
        controller: Qe
      } = ee;
      const je = (0, oe.f)(ye, Qe.getSnapshot()),
        {
          t: le
        } = (0, Ke.F)();
      if (0 === je.entries.length) return null;
      const Me = je.entries.find((ee => ee.codexEntryId === je.selectedId)),
        ae = je.entries.filter((ee => "codexContained" === ee.codexEntryState)).length,
        Re = je.entries.map((ee => ee.codexEntryId)).sort().indexOf(Me.codexEntryId) + 1;
      return (0, Ge.jsxs)(te, {
        open: je.open,
        onDismiss: Qe.dismiss,
        title: le(`${Fe}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, Ge.jsx)(Ve, {
          contained: ae,
          total: je.entries.length
        }),
        children: [(0, Ge.jsx)("div", {
          className: "BoardTiles",
          children: je.entries.map((ee => (0, Ge.jsx)(xe, {
            entry: ee,
            selected: ee === Me,
            onSelect: Qe.select
          }, ee.codexEntryId)))
        }), (0, Ge.jsx)(ue, {
          entry: Me,
          fileNumber: Re
        })]
      })
    }
    var De = je(450),
      eQ = je(37153);
    class QQ extends Ce.c {
      constructor(ee, Qe, je, le, Me, ae) {
        super(ee, Qe, je), this.requests = le, this.toRequest = Me, this.predict = ae, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = ee => {
          this.selectedId = ee, this.emit()
        }, this.act = (ee, Qe) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(ee, Qe), this.rollBack)) return;
          const je = this.predict(this.board, ee, Qe);
          null !== je && (this.board = je.board, this.notice = je.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = le.subscribe((() => {
          this.emit()
        }))
      }
      WK(ee) {
        const Qe = this.messageOpens(ee);
        if (Qe && this.open) return this.board === this.confirmed && (this.board = ee), this.confirmed = ee, void this.emit();
        this.board = ee, this.confirmed = ee;
        const je = this.requests.settle();
        if (Qe) return this.notice = null, this.selectedId = this.openingSelection(ee), void this.show();
        const le = this.messageNotice(ee);
        (null !== le || je) && (this.notice = le), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function jQ(ee, Qe) {
      return ee.loadoutCoins >= Qe.loadoutCostCoins && Qe.loadoutCostParts.every((Qe => function(ee, Qe) {
        return lQ(ee, Qe).loadoutHeldPartAmount
      }(ee, Qe.loadoutPartCurrency) >= Qe.loadoutPartAmount))
    }

    function lQ(ee, Qe) {
      return ee.loadoutHeldParts.find((ee => ee.loadoutHeldPartCurrency === Qe))
    }

    function MQ(ee, Qe) {
      return ee.loadoutSlots.find((ee => ee.loadoutSlotKind === Qe))
    }

    function aQ(ee) {
      return ee.loadoutPerks.filter((ee => ee.loadoutPerkEquipped)).length >= ee.loadoutMaxPerks
    }

    function RQ(ee, Qe, je) {
      for (const Me of ee.loadoutSlots) {
        const le = Me.loadoutSlotOptions.find((ee => ee.loadoutOptionId === je));
        if (le) return "loadoutArmour" === Me.loadoutSlotKind ? YQ(ee, Me, le, Qe) : nQ(ee, Me, le, Qe)
      }
      const le = ee.loadoutPerks.find((ee => ee.loadoutPerkId === je));
      return le ? function(ee, Qe, je) {
        const le = Qe.loadoutPerkOwned,
          Me = Qe.loadoutPerkEquipped,
          ae = Qe.loadoutPerkName,
          Re = aQ(ee);
        if ("loadoutUnlock" === je) {
          if (le || !jQ(ee, Qe.loadoutPerkCost)) return null;
          const je = {
            ...Qe,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !Re
          };
          return {
            board: oQ(KQ(ee, Qe.loadoutPerkCost), je),
            notice: iQ(Re ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", ae)
          }
        }
        if ("loadoutUpgrade" === je || !le || "loadoutEquip" === je === Me || !Me && Re) return null;
        return {
          board: oQ(ee, {
            ...Qe,
            loadoutPerkEquipped: !Me
          }),
          notice: iQ(Me ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", ae)
        }
      }(ee, le, Qe) : null
    }

    function nQ(ee, Qe, je, le) {
      const Me = je.loadoutOptionOwnedTier,
        ae = je.loadoutOptionName;
      if ("loadoutEquip" === le) return 0 === Me ? null : {
        board: rQ(ee, Qe, je.loadoutOptionId, null),
        notice: iQ("loadoutNoticeEquipped", ae)
      };
      const Re = "loadoutUnlock" === le;
      if (Re && 0 !== Me || "loadoutUpgrade" === le && (0 === Me || Me >= je.loadoutOptionTiers.length) || "loadoutUnequip" === le) return null;
      const ne = je.loadoutOptionTiers[Me].loadoutTierCost;
      if (!jQ(ee, ne)) return null;
      const Ye = {
          ...je,
          loadoutOptionOwnedTier: Me + 1
        },
        re = Re ? je.loadoutOptionId : Qe.loadoutSlotEquippedId;
      return {
        board: rQ(KQ(ee, ne), Qe, re, Ye),
        notice: Re ? iQ("loadoutNoticeUnlocked", ae) : iQ("loadoutNoticeUpgraded", ae, Me + 1)
      }
    }

    function YQ(ee, Qe, je, le) {
      const Me = je.loadoutOptionOwnedTier > 0,
        ae = je.loadoutOptionName;
      if ("loadoutEquip" === le && Me) return {
        board: rQ(ee, Qe, je.loadoutOptionId, null),
        notice: iQ("loadoutNoticeEquipped", ae)
      };
      const Re = je.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== le || Me || !jQ(ee, Re) ? null : {
        board: rQ(KQ(ee, Re), Qe, je.loadoutOptionId, {
          ...je,
          loadoutOptionOwnedTier: 1
        }),
        notice: iQ("loadoutNoticeUnlocked", ae)
      }
    }

    function rQ(ee, Qe, je, le) {
      const Me = {
        ...Qe,
        loadoutSlotEquippedId: je,
        loadoutSlotOptions: Qe.loadoutSlotOptions.map((ee => null !== le && ee.loadoutOptionId === le.loadoutOptionId ? le : ee))
      };
      return {
        ...ee,
        loadoutSlots: ee.loadoutSlots.map((ee => ee === Qe ? Me : ee))
      }
    }

    function oQ(ee, Qe) {
      return {
        ...ee,
        loadoutPerks: ee.loadoutPerks.map((ee => ee.loadoutPerkId === Qe.loadoutPerkId ? Qe : ee))
      }
    }

    function KQ(ee, Qe) {
      return {
        ...ee,
        loadoutCoins: ee.loadoutCoins - Qe.loadoutCostCoins,
        loadoutHeldParts: ee.loadoutHeldParts.map((ee => {
          const je = Qe.loadoutCostParts.find((Qe => Qe.loadoutPartCurrency === ee.loadoutHeldPartCurrency));
          return je ? {
            ...ee,
            loadoutHeldPartAmount: ee.loadoutHeldPartAmount - je.loadoutPartAmount
          } : ee
        }))
      }
    }

    function iQ(ee, Qe) {
      return {
        loadoutNoticeKey: ee,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: Qe,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const AQ = "containmentLoadoutView";
    class wQ extends QQ {
      constructor(ee, Qe, je, le) {
        super(ee, Qe, je, le, ((ee, Qe) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: ee,
            loadoutOptionId: Qe
          }
        })), RQ), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = ee => {
          this.slot = ee, this.selectedId = fQ(this.board, ee), this.emit()
        }
      }
      messageOpens(ee) {
        return ee.loadoutMessageOpens
      }
      messageNotice(ee) {
        return ee.loadoutNotice
      }
      openingSelection(ee) {
        return fQ(ee, this.slot)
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

    function fQ(ee, Qe) {
      if ("loadoutPerks" === Qe) {
        var je;
        const Qe = ee.loadoutPerks;
        return (null !== (je = Qe.find((ee => ee.loadoutPerkEquipped))) && void 0 !== je ? je : Qe[0]).loadoutPerkId
      }
      return MQ(ee, Qe).loadoutSlotEquippedId
    }
    const NQ = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var PQ = je(40686),
      mQ = je(1504);
    const pQ = {
        loadoutPrimary: `${Fe}:loadoutSlotPrimary`,
        loadoutSecondary: `${Fe}:loadoutSlotSecondary`,
        loadoutOffensive: `${Fe}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${Fe}:loadoutSlotSelfHelp`,
        loadoutArmour: `${Fe}:loadoutSlotArmour`,
        loadoutPerks: `${Fe}:loadoutSlotPerks`
      },
      cQ = {
        section: "right",
        UA: "bottom",
        act: "top"
      },
      vQ = (0, le.createContext)({
        step: null,
        targetRef: () => {}
      });

    function SQ() {
      const {
        step: ee,
        targetRef: Qe
      } = (0, le.useContext)(vQ);
      return (je, le) => (null === ee || void 0 === ee ? void 0 : ee.kind) === je && ee.id === le ? Qe : void 0
    }

    function hQ(ee, Qe) {
      const je = Qe.loadoutTargetId;
      if ("loadoutPerks" === Qe.loadoutTargetSection) {
        const Qe = ee.loadoutPerks.find((ee => ee.loadoutPerkId === je));
        return {
          name: Qe.loadoutPerkName,
          owned: Qe.loadoutPerkOwned,
          equipped: Qe.loadoutPerkEquipped
        }
      }
      const le = MQ(ee, Qe.loadoutTargetSection),
        Me = le.loadoutSlotOptions.find((ee => ee.loadoutOptionId === je));
      return {
        name: Me.loadoutOptionName,
        owned: Me.loadoutOptionOwnedTier > 0,
        equipped: le.loadoutSlotEquippedId === je
      }
    }

    function GQ(ee, Qe, je, le) {
      const [Me, ae] = ee(`${Fe}:${Qe}`, {
        [je]: "\x01"
      }).split("\x01");
      return (0, Ge.jsxs)(Ge.Fragment, {
        children: [Me, (0, Ge.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: le
        }), ae]
      })
    }

    function FQ(ee) {
      let {
        view: Qe,
        onDismiss: je,
        children: Me
      } = ee;
      const {
        t: ae
      } = (0, Ke.F)(), Re = Qe.loadout, ne = Qe.open ? Re.loadoutWalkthrough.map((ee => ({
        target: ee,
        info: hQ(Re, ee)
      }))).find((ee => {
        let {
          info: Qe
        } = ee;
        return !Qe.equipped
      })) : void 0;
      let Ye = null,
        re = null;
      if (void 0 !== ne) {
        const {
          target: ee,
          info: je
        } = ne;
        Qe.slot !== ee.loadoutTargetSection ? (Ye = {
          kind: "section",
          id: ee.loadoutTargetSection
        }, re = GQ(ae, "loadoutWalkthroughSection", "section", ae(pQ[ee.loadoutTargetSection]))) : Qe.selectedId !== ee.loadoutTargetId ? (Ye = {
          kind: "UA",
          id: ee.loadoutTargetId
        }, re = GQ(ae, "loadoutWalkthroughPick", "name", je.name)) : (Ye = {
          kind: "act",
          id: ee.loadoutTargetId
        }, re = GQ(ae, je.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", je.name))
      }
      const oe = null === Ye ? null : function(ee) {
          return `${ee.kind}:${ee.id}`
        }(Ye),
        [ie, Ae] = (0, le.useState)(null),
        we = (0, le.useCallback)((ee => {
          Ae((Qe => null !== ee ? {
            key: oe,
            node: ee
          } : (null === Qe || void 0 === Qe ? void 0 : Qe.key) === oe ? null : Qe))
        }), [oe]),
        fe = null !== oe && (null === ie || void 0 === ie ? void 0 : ie.key) === oe ? ie.node : null;
      return (0, Ge.jsxs)(vQ.Provider, {
        value: {
          step: Ye,
          targetRef: we
        },
        children: [Me, null !== Ye && null !== fe && (0, Ge.jsx)(gQ, {
          target: fe,
          placement: cQ[Ye.kind],
          onDismiss: je,
          children: re
        }, oe)]
      })
    }

    function gQ(ee) {
      let {
        target: Qe,
        placement: je,
        onDismiss: Me,
        children: ae
      } = ee;
      const {
        t: Re
      } = (0, Ke.F)(), ne = (0, le.useRef)(Qe);
      return ne.current = Qe, (0, mQ.u)("popup", ne, Me), (0, Ge.jsxs)(PQ.g, {
        target: Qe,
        placement: je,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, Ge.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, Ge.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: NQ,
            alt: "",
            draggable: !1
          }), (0, Ge.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: Re(`${Fe}:operatorName`)
          }), (0, Ge.jsx)(we.p, {
            onClick: Me,
            ariaLabel: Re(`${Fe}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, Ge.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: ae
        })]
      })
    }
    const tQ = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function BQ(ee) {
      let {
        cost: Qe,
        loadout: je
      } = ee;
      const {
        t: le
      } = (0, Ke.F)();
      return Qe.loadoutCostCoins <= 0 && 0 === Qe.loadoutCostParts.length ? (0, Ge.jsx)("span", {
        className: "LoadoutCost",
        children: le(`${Fe}:loadoutFree`)
      }) : (0, Ge.jsxs)("span", {
        className: "LoadoutCost",
        children: [Qe.loadoutCostCoins > 0 && (0, Ge.jsx)(Le, {
          itemName: ge,
          amount: Qe.loadoutCostCoins,
          held: je.loadoutCoins
        }), Qe.loadoutCostParts.map((ee => {
          const Qe = lQ(je, ee.loadoutPartCurrency);
          return (0, Ge.jsx)(Le, {
            itemName: Qe.loadoutHeldPartItem,
            amount: ee.loadoutPartAmount,
            held: Qe.loadoutHeldPartAmount
          }, ee.loadoutPartCurrency)
        }))]
      })
    }
    const zQ = {
      loadoutStatFireRate: `${Fe}:loadoutUnitPerMinute`,
      loadoutStatReload: `${Fe}:loadoutUnitSeconds`,
      loadoutStatResupply: `${Fe}:loadoutUnitSeconds`
    };

    function LQ(ee) {
      return "loadoutStatPotency" === ee.loadoutStatKind ? (0, De.T)(ee.loadoutStatValue) : String(ee.loadoutStatValue)
    }

    function TQ(ee) {
      var Qe;
      let {
        option: je
      } = ee;
      const {
        t: le
      } = (0, Ke.F)(), Me = je.loadoutOptionTiers, ae = null === (Qe = Me[0]) || void 0 === Qe ? void 0 : Qe.loadoutTierStats.map((ee => ee.loadoutStatKind));
      if (!ae || 0 === ae.length) return null;
      const Re = je.loadoutOptionOwnedTier,
        ne = (ee, Qe) => {
          var je;
          return null === (je = Me[ee]) || void 0 === je ? void 0 : je.loadoutTierStats.find((ee => ee.loadoutStatKind === Qe))
        };
      return (0, Ge.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, Ge.jsx)("thead", {
          children: (0, Ge.jsxs)("tr", {
            children: [(0, Ge.jsx)("th", {}), Me.map(((ee, Qe) => (0, Ge.jsx)("th", {
              className: re()({
                Current: Qe + 1 === Re,
                Next: Qe === Re
              }),
              children: le(`${Fe}:loadoutTier`, {
                tier: (0, De.T)(Qe + 1)
              })
            }, Qe)))]
          })
        }), (0, Ge.jsx)("tbody", {
          children: ae.map((ee => {
            const Qe = zQ[ee];
            return (0, Ge.jsxs)("tr", {
              children: [(0, Ge.jsxs)("th", {
                scope: "row",
                children: [le(`${Fe}:${ee}`), Qe && (0, Ge.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: le(Qe)
                })]
              }), Me.map(((Qe, je) => {
                const le = ne(je, ee),
                  Me = je > 0 ? ne(je - 1, ee) : void 0,
                  ae = le && Me ? le.loadoutStatValue - Me.loadoutStatValue : 0,
                  Ye = tQ.has(ee) ? ae < 0 : ae > 0,
                  oe = je === Re;
                return (0, Ge.jsxs)("td", {
                  className: re()({
                    Current: je + 1 === Re,
                    Next: oe,
                    Gain: Ye,
                    Owned: je < Re
                  }),
                  children: [oe && Ye && (0, Ge.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: ae < 0 ? "\u25bc" : "\u25b2"
                  }), le ? LQ(le) : "-"]
                }, je)
              }))]
            }, ee)
          }))
        })]
      })
    }

    function UQ(ee) {
      let {
        view: Qe,
        controller: je,
        slot: le,
        option: Me
      } = ee;
      const {
        t: ae
      } = (0, Ke.F)(), Re = Qe.loadout, ne = Me.loadoutOptionOwnedTier, Ye = Me.loadoutOptionTiers.length, re = le.loadoutSlotEquippedId === Me.loadoutOptionId, oe = ne < Ye ? Me.loadoutOptionTiers[ne].loadoutTierCost : null, ie = null !== oe && jQ(Re, oe), Ae = Me.loadoutOptionId, fe = SQ();
      return (0, Ge.jsxs)(Ge.Fragment, {
        children: [(0, Ge.jsx)(JQ, {
          icon: Me.loadoutOptionIcon,
          name: Me.loadoutOptionName,
          status: 0 === ne ? ae(`${Fe}:loadoutLocked`) : Ye > 1 ? ae(`${Fe}:loadoutTier`, {
            tier: (0, De.T)(ne)
          }) : null,
          locked: 0 === ne,
          equipped: re
        }), (0, Ge.jsx)("p", {
          className: "BoardDescription",
          children: Me.loadoutOptionDescription
        }), (0, Ge.jsx)(TQ, {
          option: Me
        }), (0, Ge.jsxs)("div", {
          ref: fe("act", Ae),
          className: "BoardActions",
          children: [null !== oe && (0, Ge.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, Ge.jsx)(BQ, {
              cost: oe,
              loadout: Re
            }), (0, Ge.jsx)(we.t, {
              disabled: !ie || Qe.pending,
              onClick: () => {
                je.act(0 === ne ? "loadoutUnlock" : "loadoutUpgrade", Ae)
              },
              children: 0 === ne ? ae(`${Fe}:loadoutUnlock`) : ae(`${Fe}:loadoutUpgrade`, {
                tier: (0, De.T)(ne + 1)
              })
            })]
          }), null === oe && Ye > 1 && (0, Ge.jsx)("span", {
            className: "BoardHint",
            children: ae(`${Fe}:loadoutMaxed`)
          }), ne > 0 && !re && (0, Ge.jsx)(we.i, {
            disabled: Qe.pending,
            onClick: () => {
              je.act("loadoutEquip", Ae)
            },
            children: ae(`${Fe}:loadoutEquip`)
          })]
        })]
      })
    }

    function qQ(ee) {
      let {
        view: Qe,
        controller: je,
        perk: le
      } = ee;
      const {
        t: Me
      } = (0, Ke.F)(), ae = Qe.loadout, Re = aQ(ae), ne = le.loadoutPerkId, Ye = SQ();
      return (0, Ge.jsxs)(Ge.Fragment, {
        children: [(0, Ge.jsx)(JQ, {
          icon: le.loadoutPerkIcon,
          name: le.loadoutPerkName,
          status: le.loadoutPerkOwned ? null : Me(`${Fe}:loadoutLocked`),
          locked: !le.loadoutPerkOwned,
          equipped: le.loadoutPerkEquipped
        }), (0, Ge.jsx)("p", {
          className: "BoardDescription",
          children: le.loadoutPerkDescription
        }), (0, Ge.jsxs)("div", {
          ref: Ye("act", ne),
          className: "BoardActions",
          children: [!le.loadoutPerkOwned && (0, Ge.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, Ge.jsx)(BQ, {
              cost: le.loadoutPerkCost,
              loadout: ae
            }), (0, Ge.jsx)(we.t, {
              disabled: !jQ(ae, le.loadoutPerkCost) || Qe.pending,
              onClick: () => {
                je.act("loadoutUnlock", ne)
              },
              children: Me(`${Fe}:loadoutUnlock`)
            })]
          }), le.loadoutPerkOwned && !le.loadoutPerkEquipped && (0, Ge.jsx)(we.i, {
            disabled: Re || Qe.pending,
            onClick: () => {
              je.act("loadoutEquip", ne)
            },
            children: Me(`${Fe}:loadoutEquip`)
          }), le.loadoutPerkOwned && !le.loadoutPerkEquipped && Re && (0, Ge.jsx)("span", {
            className: "BoardHint",
            children: Me(`${Fe}:loadoutSocketsFullHint`)
          }), le.loadoutPerkEquipped && (0, Ge.jsx)(we.$, {
            disabled: Qe.pending,
            onClick: () => {
              je.act("loadoutUnequip", ne)
            },
            children: Me(`${Fe}:loadoutUnequip`)
          })]
        })]
      })
    }

    function JQ(ee) {
      let {
        icon: Qe,
        name: je,
        status: le,
        locked: Me,
        equipped: ae
      } = ee;
      const {
        t: Re
      } = (0, Ke.F)();
      return (0, Ge.jsxs)(Je, {
        icon: (0, Ge.jsx)(Be, {
          itemName: Qe
        }),
        name: je,
        children: [null !== le && (0, Ge.jsx)("span", {
          className: re()("LoadoutStatusText", {
            Locked: Me
          }),
          children: le
        }), ae && (0, Ge.jsx)("span", {
          className: "BoardBadge",
          children: Re(`${Fe}:loadoutEquippedBadge`)
        })]
      })
    }

    function WQ(ee) {
      let {
        view: Qe,
        controller: je
      } = ee;
      const le = Qe.loadout;
      if ("loadoutPerks" === Qe.slot) {
        const ee = le.loadoutPerks.find((ee => ee.loadoutPerkId === Qe.selectedId));
        return (0, Ge.jsx)("section", {
          className: "BoardDetail",
          children: ee && (0, Ge.jsx)(qQ, {
            view: Qe,
            controller: je,
            perk: ee
          })
        })
      }
      const Me = MQ(le, Qe.slot),
        ae = Me.loadoutSlotOptions.find((ee => ee.loadoutOptionId === Qe.selectedId));
      return (0, Ge.jsx)("section", {
        className: "BoardDetail",
        children: ae && (0, Ge.jsx)(UQ, {
          view: Qe,
          controller: je,
          slot: Me,
          option: ae
        })
      })
    }

    function CQ(ee) {
      let {
        view: Qe,
        controller: je
      } = ee;
      const {
        t: le
      } = (0, Ke.F)(), Me = Qe.loadout, ae = SQ();
      return (0, Ge.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": le(`${Fe}:loadoutKit`),
        children: [Me.loadoutSlots.map((ee => {
          const Me = ee.loadoutSlotOptions.find((Qe => Qe.loadoutOptionId === ee.loadoutSlotEquippedId));
          return (0, Ge.jsxs)("button", {
            ref: ae("section", ee.loadoutSlotKind),
            type: "button",
            className: re()("LoadoutKitSlot", {
              Selected: Qe.slot === ee.loadoutSlotKind
            }),
            onClick: () => {
              je.selectSlot(ee.loadoutSlotKind)
            },
            children: [(0, Ge.jsx)("span", {
              className: "LoadoutKitIcon",
              children: Me && (0, Ge.jsx)(Be, {
                itemName: Me.loadoutOptionIcon
              })
            }), (0, Ge.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, Ge.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, Ge.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: le(pQ[ee.loadoutSlotKind])
                }), Me && (0, Ge.jsx)(eQ.c, {
                  owned: Me.loadoutOptionOwnedTier,
                  total: Me.loadoutOptionTiers.length
                })]
              }), (0, Ge.jsx)("span", {
                className: "LoadoutKitName",
                children: null === Me || void 0 === Me ? void 0 : Me.loadoutOptionName
              })]
            })]
          }, ee.loadoutSlotKind)
        })), (0, Ge.jsx)(yQ, {
          view: Qe,
          controller: je
        })]
      })
    }

    function yQ(ee) {
      let {
        view: Qe,
        controller: je
      } = ee;
      const {
        t: le
      } = (0, Ke.F)(), Me = Qe.loadout, ae = Me.loadoutPerks.filter((ee => ee.loadoutPerkEquipped)), Re = SQ();
      return (0, Ge.jsxs)("button", {
        ref: Re("section", "loadoutPerks"),
        type: "button",
        className: re()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === Qe.slot
        }),
        onClick: () => {
          je.selectSlot("loadoutPerks")
        },
        children: [(0, Ge.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, Ge.jsx)("span", {
            className: "LoadoutKitLabel",
            children: le(pQ.loadoutPerks)
          }), (0, Ge.jsx)("span", {
            className: "LoadoutPerkCount",
            children: le(`${Fe}:loadoutPerkCount`, {
              equipped: String(ae.length),
              max: String(Me.loadoutMaxPerks)
            })
          })]
        }), (0, Ge.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: Me.loadoutMaxPerks
          }, ((ee, Qe) => {
            const je = ae[Qe];
            return (0, Ge.jsxs)("span", {
              className: re()("LoadoutSocket", {
                Filled: je,
                Empty: !je
              }),
              children: [(0, Ge.jsx)("span", {
                className: "LoadoutSocketWell",
                children: je && (0, Ge.jsx)(Be, {
                  itemName: je.loadoutPerkIcon
                })
              }), (0, Ge.jsx)("span", {
                className: "LoadoutSocketName",
                children: je ? je.loadoutPerkName : le(`${Fe}:loadoutPerkSocketEmpty`)
              })]
            }, Qe)
          }))
        })]
      })
    }

    function IQ(ee) {
      let {
        icon: Qe,
        name: je,
        selected: le,
        equipped: Me,
        locked: ae,
        ownedTier: Re,
        tiers: ne,
        buttonRef: Ye,
        onSelect: re
      } = ee;
      const {
        t: oe
      } = (0, Ke.F)();
      return (0, Ge.jsxs)(qe, {
        icon: (0, Ge.jsx)(Be, {
          itemName: Qe
        }),
        name: je,
        selected: le,
        locked: ae,
        buttonRef: Ye,
        onSelect: re,
        children: [Me && (0, Ge.jsx)("span", {
          className: "BoardBadge",
          children: oe(`${Fe}:loadoutEquippedBadge`)
        }), ae && (0, Ge.jsx)("span", {
          className: "BoardBadge Muted",
          children: oe(`${Fe}:loadoutLocked`)
        }), !ae && (0, Ge.jsx)(eQ.c, {
          owned: Re,
          total: ne
        })]
      })
    }

    function HQ(ee) {
      let {
        view: Qe,
        controller: je
      } = ee;
      const le = Qe.loadout,
        Me = SQ();
      if ("loadoutPerks" === Qe.slot) return (0, Ge.jsx)("div", {
        className: "BoardTiles",
        children: le.loadoutPerks.map((ee => (0, Ge.jsx)(IQ, {
          icon: ee.loadoutPerkIcon,
          name: ee.loadoutPerkName,
          selected: Qe.selectedId === ee.loadoutPerkId,
          equipped: ee.loadoutPerkEquipped,
          locked: !ee.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: Me("UA", ee.loadoutPerkId),
          onSelect: () => {
            je.select(ee.loadoutPerkId)
          }
        }, ee.loadoutPerkId)))
      });
      const ae = MQ(le, Qe.slot);
      return (0, Ge.jsx)("div", {
        className: "BoardTiles",
        children: ae.loadoutSlotOptions.map((ee => (0, Ge.jsx)(IQ, {
          icon: ee.loadoutOptionIcon,
          name: ee.loadoutOptionName,
          selected: Qe.selectedId === ee.loadoutOptionId,
          equipped: ae.loadoutSlotEquippedId === ee.loadoutOptionId,
          locked: 0 === ee.loadoutOptionOwnedTier,
          ownedTier: ee.loadoutOptionOwnedTier,
          tiers: ee.loadoutOptionTiers.length,
          buttonRef: Me("UA", ee.loadoutOptionId),
          onSelect: () => {
            je.select(ee.loadoutOptionId)
          }
        }, ee.loadoutOptionId)))
      })
    }

    function sQ(ee) {
      let {
        loadout: Qe
      } = ee;
      return (0, Ge.jsx)(We, {
        coins: Qe.loadoutCoins,
        children: Qe.loadoutHeldParts.filter((ee => ee.loadoutHeldPartAmount > 0)).map((ee => (0, Ge.jsx)(Le, {
          itemName: ee.loadoutHeldPartItem,
          amount: ee.loadoutHeldPartAmount
        }, ee.loadoutHeldPartCurrency)))
      })
    }

    function bQ(ee) {
      let {
        controller: Qe
      } = ee;
      const je = (0, oe.f)(AQ, Qe.getSnapshot()),
        {
          t: le
        } = (0, Ke.F)();
      if (null === je.loadout) return null;
      const Me = je.notice;
      return (0, Ge.jsx)(FQ, {
        view: je,
        onDismiss: Qe.dismiss,
        children: (0, Ge.jsxs)(te, {
          open: je.open,
          onDismiss: Qe.dismiss,
          title: le(`${Fe}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, Ge.jsx)(sQ, {
            loadout: je.loadout
          }),
          statusRefused: null === Me || void 0 === Me ? void 0 : Me.loadoutNoticeRefused,
          status: (0, Ge.jsxs)(Ge.Fragment, {
            children: [(0, Ge.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: le(`${Fe}:loadoutRadioBadge`)
            }), null !== Me && le(`${Fe}:${Me.loadoutNoticeKey}`, {
              name: Me.loadoutNoticeName,
              tier: (0, De.T)(Me.loadoutNoticeTier),
              max: String(je.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, Ge.jsx)(CQ, {
            view: je,
            controller: Qe
          }), (0, Ge.jsx)(HQ, {
            view: je,
            controller: Qe
          }), (0, Ge.jsx)(WQ, {
            view: je,
            controller: Qe
          })]
        })
      })
    }

    function dQ(ee, Qe, je) {
      const le = ee.locatorEntries.find((ee => ee.locatorEntryId === je));
      if (!le) return null;
      const Me = le.locatorEntryName;
      if ("locatorDisarm" === Qe) return le.locatorEntryArmed ? {
        board: kQ(ee, null),
        notice: OQ("locatorNoticeDisarmed", Me)
      } : null;
      if ("locatorArm" === Qe) return le.locatorEntryOwned && !le.locatorEntryArmed ? {
        board: kQ(ee, je),
        notice: OQ("locatorNoticeArmed", Me)
      } : null;
      if (le.locatorEntryOwned || ee.locatorCoins < le.locatorEntryPrice) return null;
      const ae = kQ({
        ...ee,
        locatorCoins: ee.locatorCoins - le.locatorEntryPrice
      }, je);
      return {
        board: {
          ...ae,
          locatorEntries: ae.locatorEntries.map((ee => ee.locatorEntryId === je ? {
            ...ee,
            locatorEntryOwned: !0
          } : ee))
        },
        notice: OQ("locatorNoticeBought", Me)
      }
    }

    function kQ(ee, Qe) {
      return {
        ...ee,
        locatorEntries: ee.locatorEntries.map((ee => {
          const je = ee.locatorEntryId === Qe;
          return ee.locatorEntryArmed === je ? ee : {
            ...ee,
            locatorEntryArmed: je
          }
        }))
      }
    }

    function OQ(ee, Qe) {
      return {
        locatorNoticeKey: ee,
        locatorNoticeRefused: !1,
        locatorNoticeName: Qe
      }
    }
    const XQ = "containmentLocatorView";
    class xQ extends QQ {
      constructor(ee, Qe, je, le) {
        super(ee, Qe, je, le, ((ee, Qe) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: ee,
            locatorAnomalyId: Qe
          }
        })), dQ), this.snapshot = this.buildSnapshot()
      }
      messageOpens(ee) {
        return ee.locatorMessageOpens
      }
      messageNotice(ee) {
        return ee.locatorNotice
      }
      openingSelection(ee) {
        var Qe;
        const je = ee.locatorEntries;
        return (null !== (Qe = je.find((ee => ee.locatorEntryArmed))) && void 0 !== Qe ? Qe : je[0]).locatorEntryId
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
    const EQ = {
        locatorContained: `${Fe}:locatorFlavourContained`,
        locatorEncountered: `${Fe}:locatorFlavourEncountered`,
        locatorUnseen: `${Fe}:locatorFlavourUnseen`
      },
      VQ = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${Fe}:locatorAttunedNormal`,
        codexHardOnly: `${Fe}:locatorAttunedHard`
      };

    function uQ() {
      return (0, Ge.jsx)(Ge.Fragment, {
        children: Array.from({
          length: 5
        }, ((ee, Qe) => (0, Ge.jsx)("span", {
          className: "LocatorFly",
          children: (0, Ge.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, Qe)))
      })
    }

    function ZQ(ee) {
      let {
        entry: Qe
      } = ee;
      const {
        t: je
      } = (0, Ke.F)();
      return Qe.locatorEntryArmed ? (0, Ge.jsx)("span", {
        className: "BoardBadge Armed",
        children: je(`${Fe}:locatorArmedBadge`)
      }) : Qe.locatorEntryOwned ? (0, Ge.jsx)("span", {
        className: "BoardBadge",
        children: je(`${Fe}:locatorOwnedBadge`)
      }) : null
    }

    function DQ(ee) {
      let {
        entry: Qe,
        coins: je,
        inTile: le = !1
      } = ee;
      return (0, Ge.jsx)(Le, {
        itemName: ge,
        amount: Qe.locatorEntryPrice,
        held: je,
        inTile: le
      })
    }

    function ej(ee) {
      let {
        view: Qe,
        controller: je,
        entry: le
      } = ee;
      const {
        t: Me
      } = (0, Ke.F)(), ae = le.locatorEntryId, Re = Qe.locators.locatorEntries.find((ee => ee.locatorEntryArmed && ee !== le));
      return (0, Ge.jsxs)("div", {
        className: "BoardActions",
        children: [le.locatorEntryArmed && (0, Ge.jsx)(we.$, {
          disabled: Qe.pending,
          onClick: () => {
            je.act("locatorDisarm", ae)
          },
          children: Me(`${Fe}:locatorDisarm`)
        }), le.locatorEntryOwned && !le.locatorEntryArmed && (0, Ge.jsx)(we.i, {
          disabled: Qe.pending,
          onClick: () => {
            je.act("locatorArm", ae)
          },
          children: Me(`${Fe}:locatorArm`)
        }), !le.locatorEntryOwned && (0, Ge.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, Ge.jsx)(DQ, {
            entry: le,
            coins: Qe.locators.locatorCoins
          }), (0, Ge.jsx)(we.t, {
            disabled: Qe.locators.locatorCoins < le.locatorEntryPrice || Qe.pending,
            onClick: () => {
              je.act("locatorBuy", ae)
            },
            children: Me(`${Fe}:locatorBuy`)
          })]
        }), Re && !le.locatorEntryArmed && (0, Ge.jsx)("span", {
          className: "BoardHint",
          children: Me(`${Fe}:locatorReplacesHint`, {
            name: Re.locatorEntryName
          })
        })]
      })
    }

    function Qj(ee) {
      let {
        entry: Qe
      } = ee;
      return "locatorUnseen" === Qe.locatorEntryStanding ? (0, Ge.jsx)(Be, {
        itemName: "Compass"
      }) : (0, Ge.jsx)(ze, {
        anomalyId: Qe.locatorEntryId,
        caught: "locatorContained" === Qe.locatorEntryStanding
      })
    }

    function jj(ee) {
      let {
        view: Qe,
        controller: je,
        entry: le
      } = ee;
      const {
        t: Me
      } = (0, Ke.F)(), ae = VQ[le.locatorEntryDifficulty];
      return (0, Ge.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, Ge.jsxs)("div", {
          className: re()("LocatorLabel", {
            Armed: le.locatorEntryArmed
          }),
          children: [(0, Ge.jsx)(Je, {
            icon: (0, Ge.jsx)(Qj, {
              entry: le
            }),
            name: Me(`${Fe}:locatorName`, {
              name: le.locatorEntryName
            }),
            children: (0, Ge.jsx)(ZQ, {
              entry: le
            })
          }), (0, Ge.jsx)("p", {
            className: "BoardDescription",
            children: Me(le.locatorEntryArmed ? `${Fe}:locatorFlavourArmed` : EQ[le.locatorEntryStanding])
          }), null !== ae && (0, Ge.jsx)("p", {
            className: "LocatorAttuned",
            children: Me(ae)
          }), (0, Ge.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: Me(`${Fe}:locatorUsage`)
          })]
        }), (0, Ge.jsx)(ej, {
          view: Qe,
          controller: je,
          entry: le
        })]
      })
    }

    function lj(ee) {
      let {
        controller: Qe
      } = ee;
      const je = (0, oe.f)(XQ, Qe.getSnapshot()),
        {
          t: le
        } = (0, Ke.F)(),
        Me = je.locators;
      if (null === Me) return null;
      const ae = Me.locatorEntries.find((ee => ee.locatorEntryId === je.selectedId)),
        Re = je.notice;
      return (0, Ge.jsxs)(te, {
        open: je.open,
        onDismiss: Qe.dismiss,
        title: le(`${Fe}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, Ge.jsx)(uQ, {}),
        headerExtra: (0, Ge.jsx)(We, {
          coins: Me.locatorCoins
        }),
        statusRefused: null === Re || void 0 === Re ? void 0 : Re.locatorNoticeRefused,
        status: (0, Ge.jsxs)(Ge.Fragment, {
          children: [(0, Ge.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: le(`${Fe}:locatorKeeperName`)
          }), null !== Re && le(`${Fe}:${Re.locatorNoticeKey}`, {
            name: Re.locatorNoticeName
          })]
        }),
        children: [(0, Ge.jsx)("div", {
          className: "BoardTiles",
          children: Me.locatorEntries.map((ee => (0, Ge.jsxs)(qe, {
            icon: (0, Ge.jsx)(Qj, {
              entry: ee
            }),
            name: ee.locatorEntryName,
            selected: ee === ae,
            locked: !1,
            className: re()("LocatorTag", {
              Armed: ee.locatorEntryArmed
            }),
            onSelect: () => {
              Qe.select(ee.locatorEntryId)
            },
            children: [(0, Ge.jsx)(ZQ, {
              entry: ee
            }), !ee.locatorEntryOwned && (0, Ge.jsx)(DQ, {
              entry: ee,
              coins: Me.locatorCoins,
              inTile: !0
            })]
          }, ee.locatorEntryId)))
        }), (0, Ge.jsx)(jj, {
          view: je,
          controller: Qe,
          entry: ae
        })]
      })
    }

    function Mj(ee) {
      let {
        loadout: Qe,
        codex: je,
        locator: le
      } = ee;
      return (0, Ge.jsxs)(Ge.Fragment, {
        children: [(0, Ge.jsx)(bQ, {
          controller: Qe
        }), (0, Ge.jsx)(Ze, {
          controller: je
        }), (0, Ge.jsx)(lj, {
          controller: le
        })]
      })
    }
    var aj = je(42376);
    class Rj {
      constructor(ee) {
        this.sendMessageToServer = ee, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(ee, Qe) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, Qe(), this.notify()
        }), aj.e), this.sendMessageToServer(ee), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const ee of this.listeners) ee()
      }
    }
    var nj = je(42484);
    const Yj = new Map([
      ["npc_general", NQ],
      ["npc_tentacle_guy", nj]
    ]);

    function rj(ee) {
      const Qe = Yj.get(ee);
      if (void 0 === Qe) return null;
      const je = document.createElement("img");
      return je.src = Qe, je.alt = "", je.draggable = !1, je.style.imageRendering = "pixelated", je
    }
    const oj = function() {
      let ee, Qe = !1,
        je = null,
        Ye = null;
      const re = [],
        oe = ee => {
          for (const Qe of re) Qe !== ee && Qe.close();
          (0, ne.H)()
        },
        Ke = ee => {
          ee && (0, ne.s)()
        },
        ie = new Rj((Qe => {
          ee.sendMessageToServer(Qe.messageType, Qe.data)
        })),
        Ae = new wQ((ee => {
          Re.i.iK(AQ, ee, !0)
        }), oe, Ke, ie),
        we = new Ie((ee => {
          Re.i.iK(ye, ee, !0)
        }), oe, Ke),
        fe = new xQ((ee => {
          Re.i.iK(XQ, ee, !0)
        }), oe, Ke, ie);
      re.push(Ae, we, fe);
      return {
        onCreate: Qe => {
          ee = Qe, je = (0, ne.T)(null, {
            content: (0, le.createElement)(Mj, {
              loadout: Ae,
              codex: we,
              locator: fe
            }),
            onClose: () => {
              for (const ee of re) ee.close()
            }
          }), Ye = (0, ae.f)(rj)
        },
        onReceivedMessageFromServer: (ee, Qe) => {
          "containmentLoadout" === ee ? Ae.WK(Qe) : "containmentLoadoutClose" === ee ? Ae.isOpen() && (Ae.close(), (0, ne.r)()) : "containmentCodex" === ee ? we.WK(Qe) : "containmentLocator" === ee && fe.WK(Qe)
        },
        IK: () => {
          Qe || Me.d.get("loadingOverlayVisible") || (Qe = !0, ee.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var ee, Qe;
          null === (ee = je) || void 0 === ee || ee(), je = null, null === (Qe = Ye) || void 0 === Qe || Qe(), Ye = null;
          for (const je of re) je.dispose();
          ie.dispose()
        }
      }
    }
  },
  43422: (ee, Qe, je) => {
    var le = {
      "./breach-zero-uncaught.webp": 43426,
      "./breach-zero.webp": 43434,
      "./brood-father-uncaught.webp": 43439,
      "./brood-father.webp": 43445,
      "./carousel-uncaught.webp": 43451,
      "./carousel.webp": 43456,
      "./deadlock-uncaught.webp": 43459,
      "./deadlock.webp": 43465,
      "./doom-warlord-uncaught.webp": 43472,
      "./doom-warlord.webp": 43475,
      "./frost-revenant-uncaught.webp": 43480,
      "./frost-revenant.webp": 43486,
      "./hollow-choir-uncaught.webp": 43490,
      "./hollow-choir.webp": 43498,
      "./magma-warden-uncaught.webp": 43503,
      "./magma-warden.webp": 43509,
      "./patient-zero-uncaught.webp": 43517,
      "./patient-zero.webp": 43519,
      "./siege-engine-uncaught.webp": 43525,
      "./siege-engine.webp": 43533,
      "./warp-stalker-uncaught.webp": 43537,
      "./warp-stalker.webp": 43542
    };

    function Me(ee) {
      var Qe = ae(ee);
      return je(Qe)
    }

    function ae(ee) {
      if (!je.o(le, ee)) {
        var Qe = new Error("Cannot find module '" + ee + "'");
        throw Qe.code = "MODULE_NOT_FOUND", Qe
      }
      return le[ee]
    }
    Me.keys = function() {
      return Object.keys(le)
    }, Me.resolve = ae, ee.exports = Me, Me.id = 43422
  },
  43426: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  43434: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  43439: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  43445: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  43451: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  43456: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  43459: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  43465: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  43472: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  43475: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  43480: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  43486: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  43490: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  43498: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  43503: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  43509: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  43517: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  43519: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  43525: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  43533: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  43537: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  43542: (ee, Qe, je) => {
    ee.exports = je.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);