export const id = 262;
export const ids = [262];
export const modules = {
  42278: (II, JI, iI) => {
    iI.d(JI, {
      d: () => nI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(5687),
      gI = iI(19),
      wI = iI(3205),
      MI = iI(5489),
      uI = iI(2730),
      xI = iI(12),
      kI = iI(2640),
      eI = iI(42286),
      PI = iI(4122),
      DI = iI(5608),
      LI = iI(5060),
      XI = iI(5046),
      HI = iI(5038),
      qI = iI(6662),
      hI = iI(42293),
      ZI = iI(3174),
      KI = iI(2734),
      yI = (iI(42311), iI(1453));

    function cI(II) {
      for (let iI = II.length - 1; iI >= 0; iI--) {
        const pI = "string" === typeof(JI = II[iI]) ? JI : "str" in JI && "string" === typeof JI.str ? JI.str : "";
        if ("" !== pI.trim()) return pI
      }
      var JI;
      return ""
    }

    function nI(II) {
      let {
        messages: JI,
        reportedPlayers: iI
      } = II;
      return (0, yI.jsx)(yI.Fragment, {
        children: JI.map((II => (0, yI.jsx)(CI, {
          message: II,
          reportedPlayers: iI
        }, II.clientChatMsgId)))
      })
    }
    const CI = (0, pI.memo)((function(II) {
      var JI;
      let {
        message: iI,
        reportedPlayers: rI
      } = II;
      const nI = (0, pI.useRef)(null),
        [CI] = (0, pI.useState)(ZI.k),
        {
          author: FI
        } = iI,
        NI = null === FI || void 0 === FI ? void 0 : FI.id,
        AI = null !== (JI = null === FI || void 0 === FI ? void 0 : FI.name) && void 0 !== JI ? JI : void 0,
        VI = (0, uI.e)(AI),
        bI = null !== FI && void 0 !== FI && FI.profileEffect ? PI.g[FI.profileEffect] : void 0,
        WI = null !== FI && !FI.local,
        {
          worldCodeLineId: GI
        } = iI,
        jI = (0, KI.l)("hiddenPlayerNames", (II => (0, DI.l)(WI, AI, II))),
        oI = null === iI.serverChatMsgId || null === FI ? null : {
          text: cI(iI.content),
          hiddenFromReplay: iI.hiddenFromReplay,
          serverChatMsgId: iI.serverChatMsgId,
          authorId: FI.id
        },
        fI = (0, MI.j)(WI && null !== AI && void 0 !== AI ? AI : null),
        sI = (0, HI.g)(nI);
      (0, pI.useEffect)((() => () => {
        HI.b.closeIfOwner(nI)
      }), []);
      const tI = null !== FI && null !== GI,
        SI = [];
      WI && null !== oI && !rI.includes(NI) && SI.push({
        icon: "flag",
        text: tI ? "general:reportPlayer" : "general:report",
        onClick: () => {
          gI.p.Mx("OpenReportMenu", {
            playerEId: NI,
            playerName: AI,
            ME: oI,
            serverChatMsgId: oI.serverChatMsgId
          })
        }
      }), null !== GI && SI.push({
        icon: "flag",
        text: tI ? "general:reportGameMessage" : "general:report",
        onClick: () => {
          gI.p.Mx("OpenReportMenu", {
            playerEId: null,
            playerName: void 0,
            ME: {
              text: (0, EI.b)(iI.content),
              hiddenFromReplay: iI.hiddenFromReplay
            },
            serverChatMsgId: GI
          })
        }
      });
      const TI = WI && void 0 !== AI ? (0, qI.b)(fI, AI, oI) : [];
      return (0, yI.jsxs)("div", {
        ref: nI,
        className: mI()("MessageWrapper", {
          ChatMsgSelectWrapper: NI,
          Still: CI
        }),
        "data-replay-hidden": iI.hiddenFromReplay ? "" : void 0,
        onContextMenu: jI ? II => {
          (0, LI.f)(nI, II, {
            ...(0, DI.i)(NI, AI),
            showLocation: !1,
            status: null,
            extraActions: SI,
            moderationActions: (0, hI.c)(AI),
            friendRequestSource: "chat"
          }, xI.d.get("isTouchScreen"))
        } : void 0,
        onPointerDown: jI ? II => {
          (0, XI.c)(II, (() => (0, DI.i)(NI, AI).playerSocialPreview))
        } : void 0,
        children: [bI && (0, yI.jsx)(bI, {
          className: "ChatMessageBackground",
          simple: !0
        }), (WI || null !== GI) && !sI && (0, yI.jsx)(eI.d, {
          className: "ChatFloatingActions",
          triggerElementRef: nI,
          options: [...SI.map((II => {
            let {
              icon: JI,
              text: iI,
              onClick: pI
            } = II;
            return {
              icon: JI,
              text: iI,
              onPointerDown: pI
            }
          })), ...TI, {
            icon: "user-plus",
            text: "socialBar:sendFriendRequest",
            onPointerDown: II => {
              (0, wI.l)(AI, "chat")
            },
            analyticsClick: {
              id: "social.add_friend",
              value: "chat"
            },
            show: jI && "blocked" !== fI
          }]
        }), (0, yI.jsx)(kI.c, {
          text: iI.content,
          friendBadgeFor: VI ? AI : void 0
        }, iI.clientChatMsgId)]
      }, iI.clientChatMsgId)
    }))
  },
  42605: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      CodeEditor: () => wr
    });
    var pI = iI(66),
      rI = iI(19),
      mI = iI(2002),
      EI = iI(453),
      gI = iI(2679),
      wI = iI(42609),
      MI = iI(2734),
      uI = iI(3519),
      xI = iI(1488),
      kI = iI(1639),
      eI = iI(7080),
      PI = iI(4376),
      DI = iI(2008),
      LI = iI(114),
      XI = iI(2651),
      HI = iI(2021),
      qI = iI(1427),
      hI = iI.n(qI),
      ZI = iI(1566),
      KI = iI(441),
      yI = iI(813),
      cI = iI(4373),
      nI = iI(42630),
      CI = iI(792),
      FI = iI(41729),
      NI = iI(468),
      AI = iI(1908),
      VI = iI(1866),
      bI = iI(1857),
      WI = iI(4325),
      GI = iI(1432),
      jI = iI(1453);

    function oI(II) {
      let {
        peers: JI
      } = II;
      const [iI, rI] = (0, pI.useState)(null), mI = (0, MI.n)("players"), EI = (0, pI.useRef)(JI);
      (JI.length > 0 || !GI.b) && (EI.current = JI);
      const gI = EI.current;
      return 0 === gI.length && GI.b ? null : (0, jI.jsx)("div", {
        className: "CodeEditorPresence",
        children: gI.map((II => {
          var JI, pI;
          const EI = null !== (JI = null === (pI = mI.byId[II.playerId]) || void 0 === pI ? void 0 : pI.cosmetics) && void 0 !== JI ? JI : {};
          return (0, jI.jsxs)("div", {
            className: hI()("PresenceIcon", {
              Viewer: !II.isEditor
            }),
            style: {
              backgroundColor: II.colour
            },
            onMouseEnter: () => {
              rI(II.playerId)
            },
            onMouseLeave: () => {
              rI(null)
            },
            children: [(0, jI.jsx)(WI.b, {
              cosmetics: EI
            }), iI === II.playerId && (0, jI.jsx)("div", {
              className: "PresenceTooltip",
              style: {
                backgroundColor: II.colour
              },
              children: II.playerName
            })]
          }, II.playerId)
        }))
      })
    }
    var fI = iI(1167),
      sI = iI(42622),
      tI = iI(42286),
      SI = iI(42635);

    function TI(II) {
      const JI = II.split("/"),
        iI = [];
      for (let pI = 1; pI < JI.length; pI++) iI.push(JI.slice(0, pI).join("/"));
      return iI
    }

    function dI(II) {
      return II.slice(II.lastIndexOf("/") + 1)
    }
    var aI = iI(42626);
    const OI = (0, pI.memo)((function(II) {
      var JI;
      let {
        files: iI,
        activePath: rI,
        canEdit: mI,
        directoryLinked: EI,
        pluginNames: gI,
        activePluginName: wI,
        activePluginFile: MI,
        onSelect: uI,
        onSelectPlugin: xI,
        onCreate: kI,
        onRename: eI,
        onRenameFolder: PI,
        onDelete: LI,
        onToggleDirectorySync: XI,
        schematics: HI,
        onManageSchematic: qI
      } = II;
      const {
        t: hI
      } = (0, ZI.D)(), KI = null !== (JI = (0, nI.e)(iI)) && void 0 !== JI ? JI : yI.g, CI = Object.keys(iI), [NI, VI] = (0, pI.useState)((() => new Set)), WI = function(II, JI, iI) {
        const pI = {
          folders: new Map,
          files: []
        };
        for (const EI of II) {
          if (EI === JI) continue;
          let II = pI;
          for (const JI of TI(EI)) {
            let iI = II.folders.get(JI);
            iI || (iI = {
              folders: new Map,
              files: []
            }, II.folders.set(JI, iI)), II = iI
          }
          II.files.push(EI)
        }
        const rI = [];
        II.includes(JI) && rI.push({
          kind: "file",
          path: JI,
          name: dI(JI),
          depth: 0
        });
        const mI = (II, JI) => {
          const pI = [...II.folders.entries()].sort(((II, JI) => {
            let [iI] = II, [pI] = JI;
            return iI.localeCompare(pI)
          }));
          for (const [EI, gI] of pI) {
            const II = iI.has(EI);
            rI.push({
              kind: "folder",
              path: EI,
              name: dI(EI),
              depth: JI,
              collapsed: II
            }), II || mI(gI, JI + 1)
          }
          II.files.sort(((II, JI) => II.localeCompare(JI)));
          for (const iI of II.files) rI.push({
            kind: "file",
            path: iI,
            name: dI(iI),
            depth: JI
          })
        };
        return mI(pI, 0), rI
      }(CI, KI, NI);
      (0, pI.useEffect)((() => {
        VI((II => {
          const JI = new Set(II);
          let iI = !1;
          for (const pI of TI(rI)) iI = JI.delete(pI) || iI;
          return iI ? JI : II
        }))
      }), [rI]);
      const GI = CI.length >= FI.y,
        oI = (II, JI) => {
          if (II.length > cI.y) return `Path must be at most ${cI.y} characters`;
          if (!(0, cI.w)(II)) return "Use a relative .js, .ts, or .d.ts path, e.g. lib/util.js";
          if ("index.d.ts" === II) return "index.d.ts cannot be the world-code entry";
          const pI = !!JI && (0, nI.h)(JI, II);
          if (JI && (0, nI.j)(JI) && !pI) return `Cannot rename ${JI} (only swapping ${yI.g} and ${yI.h} is allowed)`;
          if (II in iI) return "A file with that path already exists";
          if ((0, nI.j)(II) && !pI) {
            if ((II === yI.g ? yI.h : yI.g) in iI) return `World code cannot have both ${yI.g} and ${yI.h}`
          }
          return null
        },
        fI = II => {
          bI.NotificationProvider.showInputPopup({
            title: "codeEditor:newFile",
            subtitle: "codeEditor:newFilePathHint",
            placeholderText: "lib/util.js",
            initialValue: void 0 === II ? void 0 : `${II}/`,
            submitText: "general:create",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${aI.c}`,
            validate: II => oI(II)
          }).getResult().then((II => {
            "notificationTornDown" !== II && null !== II && "submit" === II.type && kI(II.value)
          }))
        },
        tI = II => {
          bI.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFile",
            subtitle: "codeEditor:newFilePathHint",
            initialValue: II,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${aI.c}`,
            validate: JI => JI === II ? "That is already the file's path" : oI(JI, II)
          }).getResult().then((JI => {
            "notificationTornDown" !== JI && null !== JI && "submit" === JI.type && eI(II, JI.value)
          }))
        },
        OI = II => {
          const JI = II => II.replace(/\/+$/, "");
          bI.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFolder",
            subtitle: "codeEditor:renameFolderHint",
            initialValue: II,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${aI.c}`,
            validate: iI => {
              const pI = JI(iI);
              if (pI === II) return "That is already the folder's path";
              for (const [JI, rI] of(0, nI.n)(CI, II, pI)) {
                const II = oI(rI, JI);
                if (null !== II) return II
              }
              return null
            }
          }).getResult().then((iI => {
            "notificationTornDown" !== iI && null !== iI && "submit" === iI.type && PI(II, JI(iI.value))
          }))
        },
        YI = II => {
          bI.NotificationProvider.showPromptPopup({
            title: "codeEditor:deleteFile",
            subtitle: "codeEditor:deleteFileConfirm",
            textOpts: {
              subtitle: {
                path: II
              }
            },
            confirmText: "general:delete",
            destructive: !0,
            cancelText: "general:cancel",
            middleScreenPopupContainerClassName: aI.c
          }).getResult().then((JI => {
            !0 === JI && LI(II)
          }))
        };
      return (0, jI.jsxs)("div", {
        className: "CodeEditorFileTree",
        children: [(0, jI.jsxs)("div", {
          className: "FileTreeHeader",
          children: [(0, jI.jsx)("span", {
            children: "Files"
          }), mI && !GI && (0, jI.jsx)(DI.u, {
            className: "FileTreeHeaderButton",
            onClick: () => {
              fI()
            },
            children: (0, jI.jsx)(AI.d, {
              name: "plus"
            })
          })]
        }), (0, jI.jsxs)("div", {
          className: "FileTreeList",
          children: [WI.map((II => {
            const JI = II.path;
            if ("folder" === II.kind) return (0, jI.jsx)(QI, {
              path: JI,
              name: II.name,
              depth: II.depth,
              collapsed: II.collapsed,
              onToggle: () => {
                var II;
                II = JI, VI((JI => {
                  const iI = new Set(JI);
                  return iI.delete(II) || iI.add(II), iI
                }))
              },
              canCreate: mI && !GI,
              canRename: mI,
              onCreate: fI,
              onRename: OI
            }, `folder:${JI}`);
            const pI = (0, nI.j)(JI),
              EI = yI.g in iI && yI.h in iI,
              gI = !pI || EI,
              MI = null === wI && JI === rI;
            return (0, jI.jsx)(lI, {
              path: JI,
              label: II.name,
              depth: II.depth,
              isActive: MI,
              canRename: mI,
              onSelect: uI,
              onRename: tI,
              onDelete: YI,
              canDelete: gI && mI
            }, JI)
          })), (0, jI.jsxs)("div", {
            className: "FileTreeHeader Secondary",
            children: [(0, jI.jsxs)("span", {
              children: ["Schematics (", Object.keys(HI).length, "/", SI.f, ")"]
            }), mI && (0, jI.jsx)(DI.u, {
              className: "FileTreeHeaderButton",
              disabled: Object.keys(HI).length >= SI.f,
              onClick: () => {
                qI("")
              },
              children: (0, jI.jsx)(AI.d, {
                name: "plus"
              })
            })]
          }), Object.keys(HI).sort().map((II => (0, jI.jsx)(lI, {
            path: II,
            isActive: !1,
            canRename: !1,
            canDelete: !1,
            onSelect: qI
          }, II))), gI.length > 0 && (0, jI.jsxs)(jI.Fragment, {
            children: [(0, jI.jsx)("div", {
              className: "FileTreeHeader Secondary",
              children: (0, jI.jsx)("span", {
                children: "Plugins"
              })
            }), gI.map((II => {
              var JI;
              const iI = sI.i[II],
                pI = Object.keys(null !== (JI = null === iI || void 0 === iI ? void 0 : iI.files) && void 0 !== JI ? JI : {
                  "index.ts": ""
                }).sort(((II, JI) => "index.ts" === II ? -1 : "index.ts" === JI ? 1 : II.localeCompare(JI)));
              return (0, jI.jsxs)("div", {
                children: [(0, jI.jsx)("div", {
                  className: "FileTreePluginName",
                  children: (0, nI.v)(II)
                }), pI.map((JI => (0, jI.jsx)(lI, {
                  path: JI,
                  nested: !0,
                  isActive: wI === II && MI === JI,
                  canRename: !1,
                  onSelect: () => {
                    xI(II, JI)
                  },
                  canDelete: !1
                }, JI)))]
              }, II)
            }))]
          })]
        }), (0, jI.jsx)("div", {
          className: "FileTreeFooter",
          children: (0, jI.jsx)(DI.g, {
            className: "FileTreeFooterButton",
            onClick: XI,
            children: hI(EI ? "codeEditor:directorySyncUnlink" : "codeEditor:directorySyncLink")
          })
        })]
      })
    }));

    function YI(II) {
      return II > 0 ? {
        className: "Indented",
        style: {
          "--tree-depth": II
        }
      } : {
        className: void 0,
        style: void 0
      }
    }

    function RI(II) {
      let {
        depth: JI
      } = II;
      return (0, jI.jsx)(jI.Fragment, {
        children: Array.from({
          length: JI
        }, ((II, JI) => (0, jI.jsx)("span", {
          className: "FileTreeIndentGuide",
          style: {
            "--guide-level": JI
          }
        }, JI)))
      })
    }

    function QI(II) {
      let {
        path: JI,
        name: iI,
        depth: pI,
        collapsed: rI,
        onToggle: mI,
        canCreate: EI,
        canRename: gI,
        onCreate: wI,
        onRename: MI
      } = II;
      const uI = [];
      EI && uI.push({
        icon: "plus",
        text: "codeEditor:newFile",
        onPointerDown: () => {
          wI(JI)
        }
      }), gI && uI.push({
        icon: "pen",
        text: "codeEditor:renameFolder",
        onPointerDown: () => {
          MI(JI)
        }
      });
      const xI = YI(pI);
      return (0, jI.jsxs)("div", {
        className: hI()("FileTreeItem FileTreeFolder", xI.className),
        style: xI.style,
        children: [(0, jI.jsx)(RI, {
          depth: pI
        }), (0, jI.jsxs)("button", {
          type: "button",
          className: "FileTreeItemName",
          "aria-expanded": !rI,
          onClick: mI,
          children: [(0, jI.jsx)(AI.d, {
            className: "FileTreeFolderCaret",
            name: rI ? "caret-right" : "caret-down"
          }), (0, jI.jsx)(AI.d, {
            className: "FileTreeFolderIcon",
            name: rI ? "folder" : "folder-open"
          }), iI]
        }), (0, jI.jsx)(UI, {
          path: JI,
          actions: uI
        })]
      })
    }

    function UI(II) {
      let {
        path: JI,
        actions: iI
      } = II;
      const rI = (0, pI.useRef)(null);
      return 0 === iI.length ? null : (0, jI.jsxs)("div", {
        ref: rI,
        className: "FileTreeItemActions",
        children: [(0, jI.jsx)("button", {
          type: "button",
          className: "FileTreeActionMenuButton",
          "aria-label": `Actions for ${JI}`,
          children: (0, jI.jsx)(AI.d, {
            name: "ellipsis"
          })
        }), (0, jI.jsx)(tI.d, {
          triggerElementRef: rI,
          options: iI
        })]
      })
    }

    function lI(II) {
      let {
        path: JI,
        label: iI = JI,
        depth: pI = 0,
        isActive: rI,
        canRename: mI,
        onSelect: EI,
        onRename: gI,
        onDelete: wI,
        canDelete: MI,
        nested: uI
      } = II;
      const xI = [];
      mI && gI && xI.push({
        icon: "pen",
        text: "codeEditor:rename",
        onPointerDown: () => {
          gI(JI)
        }
      }), MI && wI && xI.push({
        icon: "xmark",
        text: "general:delete",
        onPointerDown: () => {
          wI(JI)
        }
      });
      const kI = YI(pI);
      return (0, jI.jsxs)("div", {
        className: hI()("FileTreeItem", kI.className, {
          Active: rI,
          Nested: uI
        }),
        style: kI.style,
        children: [(0, jI.jsx)(RI, {
          depth: pI
        }), (0, jI.jsx)("button", {
          type: "button",
          className: "FileTreeItemName",
          title: iI === JI ? void 0 : JI,
          onClick: () => {
            EI(JI)
          },
          children: iI
        }), (0, jI.jsx)(UI, {
          path: JI,
          actions: xI
        })]
      })
    }
    async function vI(II) {
      const JI = (0, nI.e)(II);
      if (!JI || "" === II[JI].trim()) return [];
      const {
        collectImportedWorldCodePluginNames: pI
      } = await Promise.all([iI.e(374), iI.e(375)]).then((() => iI(56512)));
      return (0, sI.e)(pI(II))
    }
    var zI = iI(42644),
      BI = iI(784),
      IJ = iI(1674);

    function JJ(II, JI) {
      const iI = Object.keys(II),
        pI = Object.keys(JI);
      if (iI.length !== pI.length) return !1;
      for (const rI of iI)
        if (!(rI in JI) || II[rI] !== JI[rI]) return !1;
      return !0
    }

    function iJ(II, JI) {
      const iI = [],
        pI = [],
        rI = [];
      for (const mI of Object.keys(JI)) mI in II ? II[mI] !== JI[mI] && rI.push(mI) : iI.push(mI);
      for (const mI of Object.keys(II)) mI in JI || pI.push(mI);
      return iI.sort(), pI.sort(), rI.sort(), {
        creates: iI,
        deletes: pI,
        updates: rI
      }
    }

    function pJ(II, JI) {
      var iI;
      const pI = {
          ...II
        },
        rI = (0, nI.e)(JI),
        mI = (0, nI.e)(pI);
      if (yI.g in pI && yI.h in pI) {
        const II = null !== rI && void 0 !== rI ? rI : yI.h,
          iI = II === yI.g ? yI.h : yI.g;
        var EI;
        if (!(II in pI)) pI[II] = null !== (EI = JI[II]) && void 0 !== EI ? EI : "";
        return delete pI[iI], pI
      }
      var gI;
      return rI && !(rI in pI) ? (mI || (pI[rI] = null !== (gI = JI[rI]) && void 0 !== gI ? gI : ""), pI) : (mI || rI || (pI[yI.g] = null !== (iI = pI[yI.g]) && void 0 !== iI ? iI : "", delete pI[yI.h]), pI)
    }

    function rJ(II, JI) {
      const iI = (0, nI.e)(JI),
        pI = yI.g in JI && yI.h in JI;
      return II.filter((II => !(0, nI.j)(II) || (!!pI || iI !== II)))
    }
    async function mJ(II, JI, pI) {
      const rI = II.getLobbyFiles(),
        mI = (0, FI.j)(pI, (0, nI.p)(rI, JI)),
        EI = await II.ensureJoined(JI),
        wI = (0, cI.B)(EI.docKey);
      if (EI.doc === mI) return;
      for (let iI = 0; iI < 100; iI++) {
        const iI = II.getCollabSnapshot();
        if (iI && (0, cI.B)(iI.docKey) === wI && II.getActivePath() === JI) {
          if (II.replaceActiveDoc(wI, mI)) return;
          await (0, BI.L)(40)
        } else await (0, BI.L)(40)
      }
      const {
        ChangeSet: MI
      } = await iI.e(371).then((() => iI(56141))), kI = II.getCollabSnapshot(), eI = kI && (0, cI.B)(kI.docKey) === wI ? kI : EI;
      await async function(II, JI, iI, pI) {
        const rI = II.of({
            from: 0,
            to: iI.length,
            insert: pI
          }, iI.length),
          mI = JSON.stringify([{
            clientID: JI.clientID,
            changes: rI.toJSON()
          }]),
          EI = (0, cI.B)(JI.docKey);
        mI.length <= cI.j ? gI.gameBridge.send("sendCodeCollab", {
          yp: cI.e.Push,
          cp: EI,
          np: JI.version,
          Np: mI
        }) : await (0, xI.postJsonWithMetricsCookiesAndJsonResponse)(`${JI.httpConfig.gsUrl}/code/collab-push`, uI.l["collab-push"].toBuffer({
          gameNameWithVariation: JI.httpConfig.gameNameWithVariation,
          lobbyName: JI.httpConfig.lobbyName,
          docKey: EI,
          version: JI.version,
          updates: mI
        }), {
          retries: 0
        })
      }(MI, eI, eI.doc, mI)
    }
    class EJ {
      constructor(II) {
        this.handle = null, this.lastSynced = {}, this.lastLobbySeen = null, this.pendingDocText = new Map, this.flushingDocText = !1, this.recheckingDisk = !1, this.stopWatch = null, this.lobbyPollTimer = null, this.running = !1, this.applying = !1, this.reconcileSettled = !1, this.reconcileInFlight = !1, this.linked = !1, this.scaffoldedPluginNamesKey = null, this.scaffoldingLocalTypes = Promise.resolve(), this.bridge = void 0, this.bridge = II
      }
      async writeLobbyFiles(II) {
        const JI = {
            ...this.bridge.getLobbyFiles()
          },
          iI = {
            ...JI
          };
        for (const {
            path: mI,
            text: EI
          }
          of II) iI[mI] = EI;
        if (!II.every((II => {
            let {
              path: JI,
              text: pI
            } = II;
            return (0, FI.j)(pI, (0, nI.p)(iI, JI)) === pI
          }))) return !1;
        const pI = [];
        try {
          for (const {
              path: JI,
              text: iI
            }
            of II) pI.push(JI), JI in this.bridge.getLobbyFiles() || (this.bridge.createFile(JI, {
            focus: !1
          }), await this.bridge.waitForLobbyPath(JI, !0)), await mJ(this.bridge, JI, iI)
        } catch (rI) {
          for (const II of pI) II in JI ? await mJ(this.bridge, II, JI[II]).catch((JI => {
            console.error("World Code AI: couldn't put back", II, JI)
          })) : this.bridge.deleteFile(II);
          throw rI
        }
        return !0
      }
      isLinked() {
        return this.linked
      }
      async linkFolder() {
        if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), !1;
        const II = await (0, zI.t)(this.bridge.getStorageKey());
        return !!II && (this.handle = II, this.linked = !0, this.reconcileSettled = !1, await this.scaffoldLocalTypes(II), !0)
      }
      async unlinkFolder() {
        const II = this.bridge.getStorageKey();
        this.pendingDocText.clear(), this.stopContinuousSync(), this.handle = null, this.linked = !1, this.reconcileSettled = !1, this.lastSynced = {}, this.lastLobbySeen = null, this.scaffoldedPluginNamesKey = null, await (0, zI.e)(II), this.bridge.onUnlinked()
      }
      async tryRestoreHandle() {
        const II = this.bridge.getStorageKey(),
          JI = await (0, zI.p)(II);
        return !!JI && (!!await (0, zI.h)(JI, "readwrite") && (this.handle = JI, this.linked = !0, await (0, zI.C)(II, JI), await this.scaffoldLocalTypes(JI), !0))
      }
      scaffoldLocalTypes(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bridge.getLobbyFiles();
        return this.scaffoldingLocalTypes = this.scaffoldingLocalTypes.then((async () => {
          try {
            const pI = (await vI(JI)).map((II => sI.i[II])),
              rI = pI.map((II => {
                var JI;
                return `${II.name}:${Object.keys(null!==(JI=null===II||void 0===II?void 0:II.files)&&void 0!==JI?JI:{}).sort().join(",")}`
              })).join("\0");
            if (this.scaffoldedPluginNamesKey === rI) return;
            const {
              ensureLocalBloxdTypes: mI
            } = await Promise.all([iI.e(123), iI.e(372), iI.e(378)]).then((() => iI(56515)));
            await mI(II, pI), this.scaffoldedPluginNamesKey = rI
          } catch (pI) {
            console.error("[WorldCodeDirectorySync] Failed to scaffold local @bloxd types", pI)
          }
        })), this.scaffoldingLocalTypes
      }
      async startWhenReady() {
        this.linked && this.handle && !this.running && !this.reconcileInFlight && this.bridge.getCollabSnapshot() && (this.reconcileSettled ? this.beginWatch() : await this.runInitialReconcileAndSync())
      }
      stopContinuousSync() {
        this.flushDocTextToDisk(), this.running = !1, this.stopWatch && (this.stopWatch(), this.stopWatch = null), this.lobbyPollTimer && (clearInterval(this.lobbyPollTimer), this.lobbyPollTimer = null)
      }
      async onLobbyFilesChanged(II) {
        this.handle && await this.scaffoldLocalTypes(this.handle, II), this.running && this.handle && !this.applying && await this.applyRemoteTreeToDisk(II)
      }
      async onDocTextChanged(II, JI) {
        if (!this.handle) return;
        const iI = [this.scaffoldLocalTypes(this.handle, {
          ...this.bridge.getLobbyFiles(),
          [II]: JI
        })];
        this.running && (this.pendingDocText.set(II, JI), iI.push(this.flushDocTextToDisk())), await Promise.all(iI)
      }
      async flushDocTextToDisk() {
        if (this.flushingDocText || this.applying || !this.handle || 0 === this.pendingDocText.size) return;
        const II = this.handle;
        this.flushingDocText = !0, this.applying = !0;
        try {
          for (; this.pendingDocText.size > 0;) {
            const JI = [...this.pendingDocText];
            this.pendingDocText.clear();
            for (const [iI, pI] of JI) this.lastSynced[iI] !== pI && (await (0, zI.N)(II, iI, pI), this.lastSynced = {
              ...this.lastSynced,
              [iI]: pI
            })
          }
        } catch (JI) {
          console.error("[WorldCodeDirectorySync] Failed to write remote doc to disk", JI), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
        } finally {
          this.flushingDocText = !1, this.applying = !1, this.settleAfterApplying()
        }
      }
      settleAfterApplying() {
        this.flushDocTextToDisk(), this.recheckDiskFiles()
      }
      async recheckDiskFiles() {
        if (this.running && this.handle && !this.applying && !this.recheckingDisk) {
          this.recheckingDisk = !0;
          try {
            await this.onDiskFilesChanged(await (0, zI.w)(this.handle))
          } catch (II) {
            console.error("[WorldCodeDirectorySync] Failed to re-check disk after sync", II)
          } finally {
            this.recheckingDisk = !1
          }
        }
      }
      async runInitialReconcileAndSync() {
        if (this.handle && !this.reconcileInFlight) {
          this.reconcileInFlight = !0;
          try {
            if (!await (0, zI.h)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
            await this.bridge.pullLobbyFiles();
            const JI = this.bridge.getLobbyFiles(),
              iI = await (0, zI.w)(this.handle);
            for (const II of Object.keys(JI).filter(SI.d)) {
              if (iI[II] === zI.l) return void this.bridge.setMessage(`Move ${II} outside the linked folder before syncing its placeholder.`, "warning");
              iI[II] = SI.m
            }
            if (JJ(iI, JI)) {
              for (const II of Object.keys(JI).filter(SI.d)) await (0, zI.N)(this.handle, II, SI.m);
              return this.lastSynced = {
                ...iI
              }, void this.beginWatch()
            }
            const pI = await this.promptReconcile(function(II) {
              return null !== (0, nI.e)(II)
            }(iI));
            if ("unlink" === pI) return void await this.unlinkFolder();
            if ("dismissed" === pI) return void(this.reconcileSettled = !0);
            this.applying = !0;
            try {
              if ("local" === pI) {
                if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), void(this.reconcileSettled = !0);
                await this.applyLocalTreeToLobby(iI);
                for (const II of Object.keys(JI).filter(SI.d)) await (0, zI.N)(this.handle, II, SI.m);
                this.lastSynced = {
                  ...await (0, zI.w)(this.handle)
                }
              } else await (0, zI.R)(this.handle, JI), this.lastSynced = {
                ...JI
              }
            } catch (II) {
              return console.error("[WorldCodeDirectorySync] Reconcile failed", II), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning"), void(this.reconcileSettled = !0)
            } finally {
              this.applying = !1, this.settleAfterApplying()
            }
            this.beginWatch()
          } finally {
            this.reconcileInFlight = !1
          }
        }
      }
      async promptReconcile(II) {
        return await new Promise((JI => {
          const iI = [{
              choice: "local",
              Button: DI.g,
              labelKey: "directorySyncUseLocal",
              descriptionKey: "directorySyncUseLocalDescription"
            }, {
              choice: "live",
              Button: DI.g,
              labelKey: "directorySyncUseLive",
              descriptionKey: "directorySyncUseLiveDescription"
            }, {
              choice: "unlink",
              Button: DI.g,
              labelKey: "directorySyncUseUnlink",
              descriptionKey: "directorySyncUseUnlinkDescription"
            }],
            pI = (0, jI.jsxs)("div", {
              className: "CodeEditorDirectorySyncPrompt",
              children: [(0, jI.jsx)(IJ.b, {
                children: this.bridge.t("codeEditor:directorySyncDifferTitle")
              }), (0, jI.jsx)("div", {
                className: "CodeEditorDirectorySyncPromptBody",
                children: II ? this.bridge.t("codeEditor:directorySyncDifferBody") : this.bridge.t("codeEditor:directorySyncLocalInvalidEntry")
              }), (0, jI.jsx)("div", {
                className: "CodeEditorDirectorySyncOptions",
                children: iI.filter((JI => "local" !== JI.choice || II)).map((II => {
                  let {
                    choice: iI,
                    Button: pI,
                    labelKey: mI,
                    descriptionKey: EI
                  } = II;
                  return (0, jI.jsxs)("div", {
                    className: "CodeEditorDirectorySyncOption",
                    children: [(0, jI.jsx)(pI, {
                      className: "CodeEditorButton",
                      onClick: () => {
                        (II => {
                          rI.tearDownNotification(), JI(II)
                        })(iI)
                      },
                      children: this.bridge.t(`codeEditor:${mI}`)
                    }), (0, jI.jsx)("div", {
                      className: "CodeEditorDirectorySyncOptionDescription",
                      children: this.bridge.t(`codeEditor:${EI}`)
                    })]
                  }, iI)
                }))
              })]
            }),
            rI = bI.NotificationProvider.showCustomPopup({
              body: pI,
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "worldCodeDirectorySync",
              middleScreenPopupContainerClassName: aI.c
            });
          rI.getResult().then((II => {
            "notificationTornDown" === II && JI("dismissed")
          }))
        }))
      }
      beginWatch() {
        this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, zI.G)(this.handle, (II => {
          this.onDiskFilesChanged(II)
        })), this.lobbyPollTimer = setInterval((() => {
          this.pollRemoteLobbyFiles()
        }), 2e3))
      }
      async pollRemoteLobbyFiles() {
        if (this.running && !this.applying) try {
          await this.bridge.pullLobbyFiles()
        } catch (II) {
          console.error("[WorldCodeDirectorySync] Lobby poll failed", II)
        }
      }
      async onDiskFilesChanged(II) {
        if (!this.running || !this.handle || this.applying) return;
        if (!this.bridge.canEditCode()) return;
        const JI = this.bridge.getLobbyFiles();
        let iI = pJ(II, this.lastSynced);
        for (const mI in JI)
          if ((0, SI.d)(mI) && iI[mI] === zI.l) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
        const pI = Object.keys(iI).filter((II => (0, SI.d)(II) && !(II in JI)));
        pI.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
        for (const mI of Object.keys(JI).filter(SI.d))(mI in iI || pI.length > 0 || !(mI in this.lastSynced)) && (iI[mI] = SI.m);
        if (!JJ(iI, II)) {
          this.applying = !0;
          try {
            await this.persistEntryRepair(II, iI), iI = pJ(await (0, zI.w)(this.handle), this.lastSynced)
          } finally {
            this.applying = !1
          }
        }
        if (!JJ(iI, this.lastSynced)) {
          this.applying = !0;
          try {
            const II = iJ(this.lastSynced, iI);
            if (await this.pushDiskDeltaToLobby(iI, JI), null !== this.lastLobbySeen)
              for (const iI of [...II.creates, ...II.updates, ...II.deletes])(0, SI.d)(iI) || (iI in JI ? this.lastLobbySeen[iI] = JI[iI] : delete this.lastLobbySeen[iI]);
            this.lastSynced = {
              ...iI
            }
          } catch (rI) {
            console.error("[WorldCodeDirectorySync] Disk\u2192lobby sync failed", rI), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async persistEntryRepair(II, JI) {
        if (this.handle) {
          for (const iI of Object.keys(II)) iI in JI || await (0, zI.z)(this.handle, iI);
          for (const [iI, pI] of Object.entries(JI)) II[iI] !== pI && await (0, zI.N)(this.handle, iI, pI)
        }
      }
      async applyRemoteTreeToDisk(II) {
        if (!this.handle) return;
        const JI = this.lastLobbySeen;
        if (null === JI) return void(this.lastLobbySeen = {
          ...II
        });
        const iI = Object.keys(II).filter((iI => JI[iI] !== II[iI])),
          pI = Object.keys(JI).filter((JI => !(JI in II)));
        if (0 !== iI.length || 0 !== pI.length) {
          this.applying = !0;
          try {
            for (const JI of [...pI, ...iI]) try {
              if (JI in II) await (0, zI.N)(this.handle, JI, II[JI]), this.lastSynced = {
                ...this.lastSynced,
                [JI]: II[JI]
              }, this.lastLobbySeen = {
                ...this.lastLobbySeen,
                [JI]: II[JI]
              };
              else {
                await (0, zI.z)(this.handle, JI);
                const II = {
                  ...this.lastSynced
                };
                delete II[JI], this.lastSynced = II;
                const iI = {
                  ...this.lastLobbySeen
                };
                delete iI[JI], this.lastLobbySeen = iI
              }
            } catch (rI) {
              console.error("[WorldCodeDirectorySync] Lobby\u2192disk sync failed", rI), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
            }
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async renameLobbyEntryIfSwitched(II, JI) {
        const iI = function(II, JI) {
          const iI = (0, nI.e)(II),
            pI = (0, nI.e)(JI);
          return iI && pI && iI !== pI ? {
            from: iI,
            to: pI
          } : null
        }(II, JI);
        return !!iI && (this.bridge.renameFile(iI.from, iI.to), await this.bridge.waitForLobbyPath(iI.to, !0), !0)
      }
      async applyLocalTreeToLobby(II) {
        var JI;
        const iI = this.bridge.getActivePath();
        await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), II);
        const pI = this.bridge.getLobbyFiles(),
          rI = iJ(pI, II),
          mI = rJ(rI.deletes, pI);
        for (const MI of rI.creates)(0, SI.d)(MI) || (this.bridge.createFile(MI, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(MI, !0));
        for (const MI of mI)(0, SI.d)(MI) || (this.bridge.deleteFile(MI), await this.bridge.waitForLobbyPath(MI, !1));
        if (!(0, nI.e)(this.bridge.getLobbyFiles()) && !(0, nI.e)(II)) {
          if (this.bridge.createFile(yI.g, {
              focus: !1
            }), await this.bridge.waitForLobbyPath(yI.g, !0), !this.handle) return;
          await (0, zI.N)(this.handle, yI.g, ""), II = {
            ...II,
            [yI.g]: ""
          }
        }
        const EI = this.bridge.getLobbyFiles();
        for (const MI of Object.keys(II))(0, SI.d)(MI) || EI[MI] !== II[MI] && await mJ(this.bridge, MI, II[MI]);
        const gI = this.bridge.getLobbyFiles(),
          wI = iI in gI ? iI : null !== (JI = (0, nI.e)(gI)) && void 0 !== JI ? JI : yI.g;
        await this.bridge.ensureJoined(wI)
      }
      async pushDiskDeltaToLobby(II, JI) {
        const iI = this.bridge.getActivePath(),
          pI = await this.renameLobbyEntryIfSwitched(JI, II) ? this.bridge.getLobbyFiles() : JI,
          rI = iJ(this.lastSynced, II),
          mI = rJ(rI.deletes, pI).filter((II => II in pI));
        for (const EI of rI.creates)(0, SI.d)(EI) || (EI in this.bridge.getLobbyFiles() || (this.bridge.createFile(EI, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(EI, !0)), await mJ(this.bridge, EI, II[EI]));
        for (const EI of mI)(0, SI.d)(EI) ? await this.bridge.deleteSchematic(EI) : (this.bridge.deleteFile(EI), await this.bridge.waitForLobbyPath(EI, !1));
        for (const EI of rI.updates)(0, SI.d)(EI) || await mJ(this.bridge, EI, II[EI]);
        iI in this.bridge.getLobbyFiles() && this.bridge.getActivePath() !== iI && await this.bridge.ensureJoined(iI)
      }
    }
    var gJ = iI(1574);

    function wJ() {
      const {
        websocketUrl: II,
        gameNameWithVariation: JI,
        lobbyName: iI
      } = gI.gameBridge.latest("connectedGame");
      return {
        gsUrl: gJ.clientSideServerUrls.getHttpUrlFromWebSocketUrl(II),
        gameNameWithVariation: JI,
        lobbyName: iI
      }
    }
    async function MJ(II) {
      const {
        gsUrl: JI,
        gameNameWithVariation: iI,
        lobbyName: pI
      } = wJ();
      return await (0, xI.postBinaryWithMetricsCookiesAndCustomResponse)(`${JI}/code/schematics`, uI.Sc.schematics.toBuffer({
        gameNameWithVariation: iI,
        lobbyName: pI,
        request: JSON.stringify(II)
      }), {
        retries: 0
      }, xI.HttpPayloadType.json)
    }
    var uJ = iI(765),
      xJ = iI(2346),
      kJ = iI(38291);

    function eJ(II) {
      let {
        path: JI,
        revision: iI
      } = II;
      const [rI, mI] = (0, pI.useState)(""), [EI, gI] = (0, pI.useState)(!1), [wI, MI] = (0, pI.useState)(0);
      return (0, pI.useEffect)((() => {
        let II = !1;
        return mI(""), gI(!1), MJ({
          action: "preview",
          path: JI
        }).then((JI => {
          II || mI(`data:image/webp;base64,${JI.previewBase64}`)
        })).catch((JI => {
          console.error("Could not load schematic preview", JI), II || gI(!0)
        })), () => {
          II = !0
        }
      }), [JI, iI, wI]), (0, jI.jsxs)("div", {
        className: "SchematicPreview",
        children: [rI && (0, jI.jsx)("img", {
          src: rI,
          alt: `Preview of ${JI}`
        }), !rI && !EI && (0, jI.jsx)(HI.d, {
          loaderType: "Secondary"
        }), EI && (0, jI.jsxs)(jI.Fragment, {
          children: [(0, jI.jsx)("div", {
            className: "SmallTextLight",
            role: "status",
            children: "Preview unavailable."
          }), (0, jI.jsx)(DI.g, {
            onClick: () => {
              MI(wI + 1)
            },
            children: "Retry preview"
          })]
        })]
      })
    }
    var PJ = iI(6138);

    function DJ(II) {
      var JI;
      let {
        initialPath: iI,
        onChanged: rI,
        onClose: mI
      } = II;
      const EI = "" === iI,
        [gI, wI] = (0, pI.useState)(null),
        [MI, uI] = (0, pI.useState)(iI),
        [kI, eI] = (0, pI.useState)(!1),
        [PI, LI] = (0, pI.useState)(!1),
        [XI, HI] = (0, pI.useState)(null),
        [qI, hI] = (0, pI.useState)(!1),
        [ZI, KI] = (0, pI.useState)(""),
        yI = (0, pI.useRef)(null),
        cI = (0, pI.useRef)(!1),
        nI = (0, pI.useRef)(!0);
      (0, pI.useEffect)((() => (nI.current = !0, MJ({
        action: "state"
      }).then((II => {
        nI.current && wI(II)
      })).catch((II => {
        console.error("Could not load schematic assets", II), nI.current && KI("Could not load schematics. Reopen this panel to retry.")
      })), () => {
        nI.current = !1
      })), []);
      const CI = null === gI || void 0 === gI ? void 0 : gI.assets[iI],
        FI = Object.keys(null !== (JI = null === gI || void 0 === gI ? void 0 : gI.assets) && void 0 !== JI ? JI : {}).length,
        NI = MI.trim(),
        AI = NI ? (0, SI.d)(NI) ? null !== gI && void 0 !== gI && gI.assets[NI] && (EI || NI !== iI) ? "A schematic already uses that path." : "" : "Use a relative path ending in .bloxdschem." : "",
        VI = !!NI && !AI && (EI ? FI < SI.f : NI !== iI),
        bI = qI || !gI;
      async function WI(II) {
        if (!cI.current && nI.current) {
          cI.current = !0, hI(!0), KI("");
          try {
            const JI = await MJ({
              ...II,
              expectedRevision: gI.revision
            });
            rI(JI), nI.current && mI()
          } catch (iI) {
            var JI;
            if (console.error("Schematic asset operation failed", iI), nI.current) KI(iI instanceof uJ.b ? null !== (JI = iI.errorMessageForUser) && void 0 !== JI ? JI : iI.message : String(iI));
            try {
              const II = await MJ({
                action: "state"
              });
              rI(II), nI.current && wI(II)
            } catch (pI) {
              console.error("Could not refresh schematic assets", pI)
            }
          } finally {
            cI.current = !1, nI.current && hI(!1)
          }
        }
      }
      return (0, jI.jsxs)("div", {
        className: "WorldCodeSchematicPanel InputGenericPopup PromptGenericPopup FileTreePathPopup",
        children: [(0, jI.jsx)(IJ.b, {
          children: EI ? "New schematic" : kI ? "Rename schematic" : "Schematic"
        }), ZI && (0, jI.jsx)("div", {
          className: "InputGenericPopupError SmallTextLight",
          role: "alert",
          children: ZI
        }), !gI && !ZI && (0, jI.jsx)("div", {
          className: "SmallTextLight",
          children: "Loading schematic\u2026"
        }), (0, jI.jsxs)("fieldset", {
          disabled: bI,
          children: [EI || kI ? (0, jI.jsxs)("label", {
            className: "SchematicField",
            children: [(0, jI.jsx)("span", {
              className: "SmallTextBold",
              children: "Project path"
            }), (0, jI.jsx)("div", {
              className: "InputGenericPopupInputRow",
              children: (0, jI.jsx)(xJ.e, {
                className: "InputGenericPopupInput",
                defaultValue: iI,
                placeholderText: "maps/arena.bloxdschem",
                maxLength: 64,
                onValueChange: uI
              }, kI ? "rename" : "create")
            })]
          }) : (0, jI.jsx)("div", {
            className: "SchematicPath SmallTextBold",
            children: iI
          }), (EI || kI) && AI && (0, jI.jsx)("div", {
            className: "InputGenericPopupError SmallTextLight",
            role: "alert",
            children: AI
          }), EI ? (0, jI.jsxs)(jI.Fragment, {
            children: [FI >= SI.f && (0, jI.jsxs)("div", {
              className: "SmallTextLight",
              children: ["Delete a schematic before adding another (", SI.f, " maximum)."]
            }), PI ? (0, jI.jsxs)(jI.Fragment, {
              children: [(0, jI.jsx)("div", {
                className: "SmallTextBold",
                children: "Choose from profile"
              }), (0, jI.jsx)("div", {
                className: "SchematicProfilePicker",
                "aria-disabled": bI || !VI,
                children: (0, jI.jsx)(kJ.c, {
                  loading: null === XI,
                  schematics: null !== XI && void 0 !== XI ? XI : [],
                  disableAutoExport: !0,
                  onSchematicPicked: II => {
                    !bI && VI && WI({
                      action: "profile",
                      path: NI,
                      schematicId: II.schematicId
                    })
                  }
                })
              }), (0, jI.jsx)("div", {
                className: "InputGenericPopupButtons",
                children: (0, jI.jsx)(DI.g, {
                  className: "InputGenericPopupButton",
                  disabled: bI,
                  onClick: () => {
                    LI(!1)
                  },
                  children: "Back"
                })
              })]
            }) : (0, jI.jsxs)("div", {
              className: "InputGenericPopupButtons",
              children: [(0, jI.jsx)(DI.g, {
                className: "InputGenericPopupButton",
                disabled: bI || !VI,
                onClick: () => {
                  (0, PJ.f)(yI.current)
                },
                children: "Upload Schematic"
              }), (0, jI.jsx)(DI.g, {
                className: "InputGenericPopupButton",
                disabled: bI || !VI,
                onClick: () => {
                  !async function() {
                    if (LI(!0), KI(""), !XI) try {
                      const II = await (0, xI.postJsonWithMetricsCookiesAndJsonResponse)(`${gJ.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
                        retries: 0,
                        minTimeout: 3e3
                      });
                      nI.current && HI(II)
                    } catch (II) {
                      console.error("Could not load profile schematics", II), nI.current && (LI(!1), KI("Could not load your schematics. Try again."))
                    }
                  }()
                },
                children: "Choose from profile"
              })]
            }), (0, jI.jsx)("input", {
              ref: yI,
              type: "file",
              accept: ".bloxdschem",
              hidden: !0,
              onChange: II => {
                var JI;
                const iI = null === (JI = II.target.files) || void 0 === JI ? void 0 : JI[0];
                if (II.target.value = "", !iI) return;
                if (iI.size > SI.i) return void KI("The schematic file is too large.");
                const pI = NI;
                hI(!0);
                const rI = new FileReader;
                rI.onload = () => {
                  WI({
                    action: "upload",
                    path: pI,
                    base64: String(rI.result).split(",")[1]
                  })
                }, rI.onerror = () => {
                  console.error("Could not read schematic file", rI.error), nI.current && (hI(!1), KI("Could not read the selected file."))
                }, rI.readAsDataURL(iI)
              }
            })]
          }) : CI ? (0, jI.jsxs)(jI.Fragment, {
            children: [!kI && (0, jI.jsx)(eJ, {
              path: iI,
              revision: gI.revision
            }), !kI && (0, jI.jsxs)("p", {
              className: "SchematicDetails SmallTextLight",
              children: [Math.ceil(CI.byteSize / 1024), " KB \xb7 ", CI.dimensions.join(" \xd7 "), " blocks"]
            }), (0, jI.jsx)("div", {
              className: "InputGenericPopupButtons",
              children: kI ? (0, jI.jsxs)(jI.Fragment, {
                children: [(0, jI.jsx)(DI.g, {
                  className: "InputGenericPopupButton",
                  disabled: bI || !VI,
                  onClick: () => {
                    WI({
                      action: "rename",
                      path: iI,
                      newPath: NI
                    })
                  },
                  children: "Rename"
                }), (0, jI.jsx)(DI.g, {
                  className: "InputGenericPopupButton",
                  disabled: bI,
                  onClick: () => {
                    eI(!1), uI(iI)
                  },
                  children: "Cancel"
                })]
              }) : (0, jI.jsxs)(jI.Fragment, {
                children: [(0, jI.jsx)(DI.g, {
                  className: "InputGenericPopupButton",
                  disabled: bI,
                  onClick: () => {
                    eI(!0)
                  },
                  children: "Rename"
                }), (0, jI.jsx)(DI.Q, {
                  className: "InputGenericPopupButton",
                  disabled: bI,
                  onClick: () => {
                    WI({
                      action: "remove",
                      path: iI
                    })
                  },
                  children: "Delete"
                })]
              })
            })]
          }) : gI && (0, jI.jsx)("div", {
            className: "SmallTextLight",
            children: "This schematic is no longer in the project."
          })]
        })]
      })
    }

    function LJ(II) {
      if ("string" !== typeof II) return null;
      try {
        const JI = JSON.parse(II);
        return (0, nI.k)(null === JI || void 0 === JI ? void 0 : JI.worldCodeEngine) && "boolean" === typeof JI.engineLocked && function(II) {
          if (null === II) return !0;
          const JI = null === II || void 0 === II ? void 0 : II.location;
          return "string" === typeof(null === II || void 0 === II ? void 0 : II.reason) && (null === JI || "string" === typeof(null === JI || void 0 === JI ? void 0 : JI.path) && Number.isInteger(JI.line))
        }(JI.fallback) ? JI : (console.error("[CodeCollab] Malformed engine settings", II), null)
      } catch (JI) {
        return console.error("[CodeCollab] Failed to parse engine settings", JI), null
      }
    }

    function XJ(II) {
      let {
        length: JI,
        worldCodeOtherFilesLength: iI
      } = II;
      const {
        t: pI,
        selectedLanguage: rI
      } = (0, ZI.D)(), mI = void 0 !== iI, EI = mI ? (wI = iI, (gI = JI) >= (0, FI.w)(wI) ? "full" : gI + wI >= 48e4 ? "counter" : "none") : function(II) {
        return II >= FI.c ? "full" : II >= 3e4 ? "counter" : "none"
      }(JI);
      var gI, wI;
      const MI = "full" === EI ? mI ? "codeEditor:worldCodeFull" : "codeEditor:codeBlockFull" : "codeEditor:codeBlockLength",
        uI = (0, ZI.m)(rI.code, MI),
        xI = (mI ? FI.z : FI.c).toLocaleString(uI),
        kI = mI ? JI + iI : JI;
      return (0, jI.jsxs)(jI.Fragment, {
        children: ["counter" === EI && (0, jI.jsx)("div", {
          className: "CodeEditorLengthNotice CodeEditorLengthCounter",
          children: pI(MI, {
            length: kI.toLocaleString(uI),
            max: xI
          })
        }), (0, jI.jsx)("div", {
          className: "full" === EI ? "CodeEditorLengthNotice" : void 0,
          role: "status",
          children: "full" === EI && pI(MI, {
            max: xI
          })
        })]
      })
    }

    function HJ(II) {
      let {
        fallback: JI,
        onGoToLine: iI
      } = II;
      const {
        t: pI
      } = (0, ZI.D)(), {
        location: rI
      } = JI;
      return (0, jI.jsxs)("div", {
        className: "CodeEditorEngineNotice",
        children: [pI("codeEditorEngine:notice", {
          reason: JI.reason
        }), rI && (0, jI.jsxs)(jI.Fragment, {
          children: [" ", (0, jI.jsx)("button", {
            type: "button",
            className: "CodeEditorEngineNoticeLink",
            onClick: () => {
              iI(rI.path, rI.line)
            },
            children: pI("codeEditorEngine:goToLine", {
              line: String(rI.line)
            })
          })]
        })]
      })
    }
    var qJ = iI(42614),
      hJ = iI(7995),
      ZJ = iI(42649),
      KJ = iI(6857),
      yJ = iI(42657),
      cJ = iI(42665),
      nJ = iI(42676),
      CJ = iI(42678),
      FJ = iI(88),
      NJ = iI(1182),
      AJ = iI(42684);
    const VJ = ["chat", "console", "worldView", "docs", "ai"],
      bJ = {
        chat: "codeEditorChat:title",
        console: "codeEditorConsole:title",
        worldView: "codeEditorWorld:title",
        docs: "general:docs",
        ai: "codeEditorWorld:aiPane"
      },
      WJ = {
        chat: "comment-dots",
        console: "terminal",
        worldView: "globe",
        docs: "file-lines",
        ai: "sparkle"
      },
      GJ = ["left", "right", "top", "bottom"];

    function jJ(II) {
      return {
        ids: [II],
        active: II
      }
    }
    const oJ = {
      left: [jJ("chat")],
      right: [jJ("worldView"), jJ("docs"), jJ("ai")],
      top: [],
      bottom: [jJ("console")]
    };

    function fJ(II) {
      return "left" === II || "right" === II
    }

    function sJ(II, JI) {
      return GJ.find((iI => II[iI].some((II => II.ids.includes(JI)))))
    }

    function tJ(II, JI) {
      return II[sJ(II, JI)].find((II => II.ids.includes(JI)))
    }

    function SJ(II, JI) {
      return Object.fromEntries(GJ.map((iI => [iI, II[iI].map(JI).filter((II => II.ids.length > 0))])))
    }

    function TJ(II, JI) {
      const iI = II.ids.indexOf(JI);
      if (-1 === iI) return II;
      const pI = II.ids.filter((II => II !== JI));
      return {
        ids: pI,
        active: II.active === JI ? pI[Math.min(iI, pI.length - 1)] : II.active
      }
    }

    function dJ(II, JI, iI) {
      if ("join" in iI) return iI.join === JI ? II : SJ(II, (II => {
        const pI = TJ(II, JI);
        return pI.ids.includes(iI.join) ? {
          ids: [...pI.ids, JI],
          active: JI
        } : pI
      }));
      const pI = SJ(II, (II => TJ(II, JI)));
      return pI[iI.dock].push(jJ(JI)), pI
    }

    function aJ(II, JI) {
      return tJ(II, JI).active === JI ? II : SJ(II, (II => II.ids.includes(JI) ? {
        ...II,
        active: JI
      } : II))
    }

    function OJ(II, JI) {
      return SJ(II, (II => {
        const iI = II.ids.filter((II => JI.includes(II)));
        return {
          ids: iI,
          active: iI.includes(II.active) ? II.active : iI[0]
        }
      }))
    }

    function YJ(II, JI) {
      return GJ.every((iI => II[iI].length === JI[iI].length && II[iI].every(((II, pI) => {
        const rI = JI[iI][pI];
        return II.active === rI.active && II.ids.length === rI.ids.length && II.ids.every(((II, JI) => rI.ids[JI] === II))
      }))))
    }
    const RJ = new nJ.b("codeEditorPanelDocks", oJ, (function(II) {
      if ("object" !== typeof II || null === II) return null;
      const JI = new Set,
        iI = Object.fromEntries(GJ.map((iI => {
          const pI = II[iI],
            rI = (Array.isArray(pI) ? pI : []).flatMap((II => {
              if ("object" !== typeof II || null === II) return [];
              const {
                ids: iI,
                active: pI
              } = II, rI = (Array.isArray(iI) ? iI : []).filter((II => !(!VJ.includes(II) || JI.has(II)) && (JI.add(II), !0)));
              return 0 === rI.length ? [] : [{
                ids: rI,
                active: rI.includes(pI) ? pI : rI[0]
              }]
            }));
          return [iI, rI]
        })));
      for (const pI of VJ) JI.has(pI) || iI[sJ(oJ, pI)].push(jJ(pI));
      return iI
    }));

    function QJ(II) {
      RJ.set(aJ(RJ.get(), II))
    }

    function UJ(II) {
      let {
        ids: JI,
        front: iI,
        closers: pI,
        activate: rI,
        onPress: mI,
        consumeClick: EI
      } = II;
      const {
        t: gI
      } = (0, ZI.D)();
      return (0, jI.jsx)("div", {
        className: "PanelTabStrip",
        role: "tablist",
        "data-pad-tabs": "2",
        children: JI.map((II => {
          const JI = gI(bJ[II]),
            wI = pI[II],
            MI = "worldView" === II && II !== iI;
          return (0, jI.jsxs)("div", {
            className: hI()("PanelTab", {
              Front: II === iI,
              Closable: !!wI,
              Paused: MI
            }),
            children: [(0, jI.jsxs)("button", {
              type: "button",
              className: "PanelTabButton",
              role: "tab",
              "aria-selected": II === iI,
              "data-pad-tab": !0,
              "data-pad-selected": II === iI ? "true" : "false",
              "data-pad-key": `panelTab-${II}`,
              onPointerDown: mI && (JI => {
                mI(II, JI)
              }),
              onClick: () => {
                EI() || rI(II)
              },
              children: [mI && (0, jI.jsx)(AI.d, {
                name: "grip-dots-vertical",
                className: "PanelTabGrip"
              }), (0, jI.jsx)(AI.d, {
                name: MI ? "pause" : WJ[II]
              }), (0, jI.jsx)("span", {
                className: "PanelTabTitle",
                children: MI ? gI("codeEditorPanels:worldPaused") : JI
              })]
            }), wI && (0, jI.jsx)("button", {
              type: "button",
              className: "PanelTabClose",
              "aria-label": gI("codeEditorPanels:closeTab", {
                panel: JI
              }),
              onClick: wI,
              children: (0, jI.jsx)(AI.d, {
                name: "xmark"
              })
            })]
          }, II)
        }))
      })
    }
    const lJ = [
        ["worldView", "max(18rem, 40%)"],
        ["docs", "40%"],
        ["ai", "max(18rem, 36%)"],
        ["console", "max(18rem, 28%)"],
        ["chat", "max(16rem, 24%)"]
      ],
      vJ = ["ai", "docs"];

    function zJ(II) {
      return II.includes("console") ? "max(10rem, 45%)" : II.some((II => vJ.includes(II))) ? "max(18rem, 38%)" : "max(12rem, 30%)"
    }

    function BJ(II) {
      let {
        id: JI,
        host: iI,
        front: rI
      } = II;
      const mI = (0, pI.useRef)(null);
      return (0, pI.useLayoutEffect)((() => {
        const II = mI.current;
        return II.appendChild(iI), () => {
          II.removeChild(iI)
        }
      }), [iI]), (0, jI.jsx)("div", {
        ref: mI,
        className: hI()("CodeEditorPanelSlot", {
          Behind: !rI
        }),
        "data-panel-id": JI
      })
    }

    function Ii(II) {
      let {
        dock: JI,
        groups: iI,
        groupKey: pI,
        size: rI,
        hostFor: mI,
        closers: EI,
        worldExpanded: gI,
        movable: wI,
        onPress: MI,
        consumeClick: uI,
        activate: xI,
        hint: eI
      } = II;
      const PI = fJ(JI),
        DI = iI.some((II => "worldView" === II.active)),
        LI = DI && gI,
        XI = II => iI.some((JI => JI.ids.includes(II)));
      return (0, jI.jsx)(AJ.d, {
        side: JI,
        defaultSize: rI,
        covers: LI ? "always" : XI("worldView") || XI("ai") ? "narrow" : void 0,
        className: hI()({
          HoldsWorld: XI("worldView")
        }),
        children: (0, jI.jsx)("div", {
          className: hI()("CodeEditorDock", PI ? "Vertical" : "Horizontal", {
            WorldInFront: DI,
            WorldExpanded: LI,
            Movable: wI
          }),
          "data-dock": JI,
          children: iI.map(((II, JI) => {
            const rI = JI === iI.length - 1,
              gI = II.active,
              DI = II.ids.length > 1,
              LI = "worldView" === gI && !DI && PI ? void 0 : 100 / iI.length + "%";
            return (0, jI.jsx)(AJ.d, {
              side: rI ? void 0 : PI ? "top" : "left",
              defaultSize: rI ? void 0 : LI,
              onClose: DI ? void 0 : EI[gI],
              className: hI()("CodeEditorDockedPanel", {
                DockedWorld: "worldView" === gI,
                Tabbed: DI
              }),
              children: (0, jI.jsxs)("div", {
                className: "CodeEditorPanelGroup",
                "data-group-front": gI,
                children: [DI && (0, jI.jsx)(UJ, {
                  ids: II.ids,
                  front: gI,
                  closers: EI,
                  activate: xI,
                  onPress: wI ? MI : void 0,
                  consumeClick: uI
                }), (0, jI.jsx)("div", {
                  className: "CodeEditorPanelGroupBody",
                  children: II.ids.map((II => (0, jI.jsx)(BJ, {
                    id: II,
                    host: mI(II),
                    front: II === gI
                  }, II)))
                }), (null === eI || void 0 === eI ? void 0 : eI.front) === gI && (0, jI.jsx)(kI.d, {
                  level: 2,
                  className: "CodeEditorPanelGroupHint",
                  children: eI.content
                })]
              })
            }, pI(II))
          }))
        })
      })
    }
    const Ji = 40,
      ii = {
        left: [-1, 0],
        right: [1, 0],
        top: [0, -1],
        bottom: [0, 1]
      };

    function ri(II) {
      return [II.left + II.width / 2, II.top + II.height / 2]
    }

    function mi(II) {
      const [JI, iI] = ri(II);
      return {
        left: JI - 70,
        top: iI - 70,
        width: 140,
        height: 140
      }
    }

    function Ei(II, JI) {
      const {
        left: iI,
        top: pI,
        width: rI,
        height: mI
      } = II;
      return JI ? {
        left: iI,
        top: pI + mI / 2,
        width: rI,
        height: mI / 2
      } : {
        left: iI + rI / 2,
        top: pI,
        width: rI / 2,
        height: mI
      }
    }

    function gi(II, JI) {
      let {
        main: iI,
        centre: pI
      } = JI;
      if (fJ(II)) {
        const JI = .3 * pI.width;
        return {
          left: "left" === II ? pI.left : pI.left + pI.width - JI,
          top: iI.top,
          width: JI,
          height: iI.height
        }
      }
      const rI = .3 * pI.height;
      return {
        left: pI.left,
        top: "top" === II ? pI.top : pI.top + pI.height - rI,
        width: pI.width,
        height: rI
      }
    }

    function wi(II, JI, iI, pI) {
      return fJ(II) ? iI.codeWidth + pI - JI.width < 280 : iI.code.height + pI - JI.height < 160
    }

    function Mi(II, JI, iI) {
      const [pI, rI] = ri(JI), mI = II.filter((II => "worldView" !== II));
      let EI = null,
        gI = 1 / 0;
      for (const wI of mI.length > 0 ? mI : II) {
        const II = iI.groups[wI];
        if (II) {
          const [JI, iI] = ri(II), mI = Math.hypot(JI - pI, iI - rI);
          mI < gI && (EI = wI, gI = mI)
        }
      }
      return EI
    }

    function ui(II, JI, iI, pI) {
      const rI = OJ(II, JI),
        mI = GJ.flatMap((II => rI[II].filter((II => !II.ids.includes(iI))).map((II => II.active)))),
        EI = II => rI[II].filter((II => II.ids.some((II => II !== iI)))).length + 1,
        gI = sJ(II, iI),
        wI = 1 === rI[gI].length && 1 === rI[gI][0].ids.length && !!pI.docks[gI],
        MI = II => wI && fJ(II) === fJ(gI) ? fJ(II) ? pI.docks[gI].width : pI.docks[gI].height : 0,
        uI = rI[gI].some((II => 1 === II.ids.length && II.ids[0] === iI)),
        xI = II => {
          const JI = pI.docks[II];
          if (!JI || II === gI && uI) return !1;
          const mI = ((II, JI) => {
            const mI = rI[II].findIndex((II => II.ids.includes("worldView"))),
              EI = rI[II][mI],
              gI = null === EI || void 0 === EI ? void 0 : EI.ids.filter((II => II !== iI));
            return fJ(II) && "worldView" !== iI && "worldView" === (null === gI || void 0 === gI ? void 0 : gI.join()) ? 1 === EI.ids.length && mI < rI[II].length - 1 ? pI.groups.worldView.height : Math.min(9 * JI.width / 16, JI.height / 2) : 0
          })(II, JI);
          return ((fJ(II) ? JI.height : JI.width) - mI) / (EI(II) - (mI > 0 ? 1 : 0)) < 160
        },
        kI = [],
        eI = (mI, EI) => {
          var gI;
          EI ? kI.push({
            ...mI,
            place: {
              join: EI
            },
            preview: pI.groups[EI],
            keepsCodeRoom: !0
          }) : (gI = mI.place, YJ(OJ(dJ(II, iI, gI), JI), rI) || kI.push({
            ...mI,
            keepsCodeRoom: !1
          }))
        },
        [PI, DI] = ri(pI.main),
        [LI, XI] = ri(pI.code),
        HI = {
          left: [pI.main.left + 10 + 20, DI],
          right: [pI.main.left + pI.main.width - 10 - 20, DI],
          top: [PI, pI.main.top + 10 + 20],
          bottom: [PI, pI.main.top + pI.main.height - 10 - 20]
        };
      for (const qI of GJ) {
        const II = {
            dock: qI
          },
          JI = pI.docks[qI],
          iI = EI(qI) > 1 && JI ? Ei(JI, fJ(qI)) : gi(qI, pI),
          gI = (0 === rI[qI].length ? wi(qI, iI, pI, MI(qI)) : xI(qI)) ? Mi(mI, iI, pI) : null,
          [wI, uI] = ii[qI];
        eI({
          key: `edge-${qI}`,
          kind: "edge",
          arrow: qI,
          x: HI[qI][0],
          y: HI[qI][1],
          place: II,
          preview: iI
        }, gI), eI({
          key: `compass-${qI}`,
          kind: "compass",
          arrow: qI,
          x: LI + 44 * wI,
          y: XI + 44 * uI,
          place: II,
          preview: iI
        }, gI)
      }
      for (const qI of mI) {
        const II = pI.groups[qI];
        if (II) {
          const [JI, iI] = ri(II);
          kI.push({
            key: `tab-${qI}`,
            kind: "tab",
            arrow: null,
            x: JI,
            y: iI,
            place: {
              join: qI
            },
            preview: II,
            keepsCodeRoom: !1
          })
        }
      }
      return kI
    }

    function xi(II, JI, iI) {
      var pI, rI;
      return null !== (pI = null !== (rI = II.find((II => Math.abs(JI - II.x) <= 20 && Math.abs(iI - II.y) <= 20))) && void 0 !== rI ? rI : II.find((II => "tab" === II.kind && (II => {
        let {
          left: pI,
          top: rI,
          width: mI,
          height: EI
        } = II;
        return JI >= pI && JI <= pI + mI && iI >= rI && iI <= rI + EI
      })(II.preview)))) && void 0 !== pI ? pI : null
    }
    const ki = {
      left: {
        name: "arrow-left"
      },
      right: {
        name: "arrow-left",
        flip: "horizontal"
      },
      top: {
        name: "arrow-up"
      },
      bottom: {
        name: "arrow-up",
        flip: "vertical"
      }
    };

    function ei(II) {
      let {
        drag: JI
      } = II;
      const {
        t: iI
      } = (0, ZI.D)(), {
        main: pI,
        guides: rI,
        target: mI
      } = JI, EI = II => ({
        left: II.left - pI.left,
        top: II.top - pI.top,
        width: II.width,
        height: II.height
      }), gI = rI.some((II => "compass" === II.kind)), wI = JI.x - pI.left > pI.width - 200;
      return (0, jI.jsxs)("div", {
        className: "PanelDockGuides",
        children: [mI && (0, jI.jsx)("div", {
          className: "PanelDockPreview",
          style: EI(mI.preview)
        }), gI && (0, jI.jsx)(kI.d, {
          level: 2,
          className: "PanelDockCompassPlate",
          style: EI(mi(JI.code))
        }), rI.map((II => {
          const JI = II.arrow && ki[II.arrow];
          return (0, jI.jsxs)("div", {
            className: hI()("PanelDockGuide", `PanelDockGuide-${II.kind}`, {
              Targeted: II === mI
            }),
            style: EI({
              left: II.x - 20,
              top: II.y - 20,
              width: Ji,
              height: Ji
            }),
            children: [JI && (0, jI.jsx)(AI.d, {
              name: JI.name,
              flip: JI.flip
            }), !JI && (0, jI.jsx)(AI.d, {
              name: "layer-group"
            })]
          }, II.key)
        })), (0, jI.jsxs)(kI.d, {
          level: 2,
          className: hI()("PanelDockDragLabel", {
            Left: wI
          }),
          style: {
            left: JI.x - pI.left,
            top: JI.y - pI.top
          },
          children: [iI(bJ[JI.id]), mI && "join" in mI.place && (0, jI.jsx)("div", {
            className: "PanelDockDragNote",
            children: iI(mI.keepsCodeRoom ? "codeEditorPanels:joinsForCode" : "codeEditorPanels:joins", {
              group: iI(bJ[mI.place.join])
            })
          })]
        })]
      })
    }
    var Pi = iI(55),
      Di = iI(2228),
      Li = iI(2421);

    function Xi(II, JI) {
      (0, pI.useEffect)((() => {
        if (!II) return;
        const iI = II => {
          if ("Escape" === II.key) {
            if (!(0, Di.z)(JI)) return;
            II.stopPropagation(), II.preventDefault(), JI()
          } else iI = II.code, Object.entries(XI.B).some((II => {
            let [JI, pI] = II;
            const rI = Pi.e[JI];
            return rI.includes("ui") && !rI.includes("core") && pI.includes(iI)
          })) && !(0, Li.isTextEntry)(II.target) && II.preventDefault();
          var iI
        };
        window.addEventListener("keydown", iI, !0);
        const pI = (0, Di.r)(JI);
        return () => {
          window.removeEventListener("keydown", iI, !0), pI()
        }
      }), [II, JI])
    }

    function Hi(II) {
      const {
        left: JI,
        top: iI,
        width: pI,
        height: rI
      } = II.getBoundingClientRect();
      return {
        left: JI,
        top: iI,
        width: pI,
        height: rI
      }
    }

    function qi(II) {
      var JI, iI;
      const pI = Hi(II.querySelector(".CodeEditorCentreRow")),
        rI = {
          main: Hi(II),
          centre: Hi(II.querySelector(".CodeEditorCentre")),
          code: pI,
          codeWidth: pI.width - (null !== (JI = null === (iI = II.querySelector(".CodeEditorCentreRow > .CodeEditorFileTree")) || void 0 === iI ? void 0 : iI.getBoundingClientRect().width) && void 0 !== JI ? JI : 0),
          docks: {},
          groups: {}
        };
      for (const mI of II.querySelectorAll("[data-dock]")) rI.docks[mI.dataset.dock] = Hi(mI);
      for (const mI of II.querySelectorAll("[data-group-front]")) rI.groups[mI.dataset.groupFront] = Hi(mI);
      return rI
    }

    function Zi(II, JI, iI) {
      const [rI, mI] = (0, pI.useState)(null), EI = (0, pI.useRef)({
        layout: II,
        shown: JI,
        onDrop: iI
      });
      EI.current = {
        layout: II,
        shown: JI,
        onDrop: iI
      };
      const gI = (0, pI.useRef)(null),
        wI = (0, pI.useRef)(!1);
      Xi(null !== rI, (0, pI.useCallback)((() => {
        var II;
        null === (II = gI.current) || void 0 === II || II.call(gI)
      }), []));
      const MI = (0, pI.useCallback)(((II, JI) => {
        if (0 !== JI.button || gI.current) return;
        JI.preventDefault();
        const iI = JI.currentTarget,
          pI = iI.closest(".CodeEditorMainArea"),
          {
            pointerId: rI,
            clientX: MI,
            clientY: uI
          } = JI;
        let xI = null;
        wI.current = !1;
        const kI = JI => {
            if (JI.pointerId === rI) {
              if (!xI) {
                if (Math.hypot(JI.clientX - MI, JI.clientY - uI) < 6) return;
                const {
                  layout: iI,
                  shown: rI
                } = EI.current, mI = qi(pI);
                xI = {
                  id: II,
                  x: 0,
                  y: 0,
                  main: mI.main,
                  code: mI.code,
                  guides: ui(iI, rI, II, mI),
                  target: null
                }, wI.current = !0
              }
              JI.preventDefault(), xI = {
                ...xI,
                x: JI.clientX,
                y: JI.clientY,
                target: xi(xI.guides, JI.clientX, JI.clientY)
              }, mI(xI)
            }
          },
          eI = JI => {
            if (JI.pointerId !== rI) return;
            const iI = xI && xi(xI.guides, JI.clientX, JI.clientY);
            LI(), DI(), iI && EI.current.onDrop(II, iI.place, iI.keepsCodeRoom)
          },
          PI = II => {
            II.pointerId === rI && XI()
          },
          DI = () => {
            setTimeout((() => {
              wI.current = !1
            }))
          },
          LI = () => {
            gI.current = null, window.removeEventListener("pointermove", kI), window.removeEventListener("pointerup", eI), window.removeEventListener("lostpointercapture", PI), iI.isConnected && iI.hasPointerCapture(rI) && iI.releasePointerCapture(rI), mI(null)
          },
          XI = () => {
            LI(), wI.current && window.addEventListener("pointerup", DI, {
              once: !0
            })
          };
        gI.current = XI, iI.setPointerCapture(rI), window.addEventListener("pointermove", kI), window.addEventListener("pointerup", eI), window.addEventListener("lostpointercapture", PI)
      }), []);
      return {
        drag: rI,
        press: MI,
        consumeClick: (0, pI.useCallback)((() => wI.current), [])
      }
    }

    function Ki() {
      const II = (0, NJ.n)(AJ.f),
        [JI, iI] = (0, nJ.x)(RJ),
        pI = II ? oJ : JI,
        rI = YJ(pI, oJ) ? null : () => {
          iI(oJ)
        };
      return {
        narrow: II,
        layout: pI,
        setLayout: iI,
        reset: rI
      }
    }

    function yi(II) {
      const {
        layout: JI
      } = Ki();
      return function(II, JI) {
        const iI = OJ(II, JI);
        return GJ.flatMap((II => iI[II].map((II => II.active))))
      }(JI, II)
    }

    function ci(II) {
      let {
        panels: JI,
        worldExpanded: iI,
        children: rI
      } = II;
      const {
        t: mI
      } = (0, ZI.D)(), {
        narrow: EI,
        layout: gI,
        setLayout: wI
      } = Ki(), MI = !EI && !iI, uI = VJ.filter((II => !1 !== JI[II])), xI = II => JI[II], [kI] = (0, pI.useState)((() => new Map)), eI = (0, pI.useRef)(gI), PI = (0, pI.useRef)(null);
      YJ(eI.current, gI) || (PI.current ??= function(II) {
        const JI = [],
          iI = document.activeElement;
        let pI = null;
        for (const rI of II) {
          for (const II of rI.querySelectorAll("*")) 0 === II.scrollTop && 0 === II.scrollLeft || JI.push([II, II.scrollTop, II.scrollLeft]);
          iI instanceof HTMLElement && rI.contains(iI) && (pI = () => iI)
        }
        return () => {
          var II, iI;
          for (const [pI, rI, mI] of JI) pI.scrollTop = rI, pI.scrollLeft = mI;
          null === (II = pI) || void 0 === II || null === (iI = II()) || void 0 === iI || iI.focus({
            preventScroll: !0
          })
        }
      }(kI.values())), (0, pI.useLayoutEffect)((() => {
        var II;
        eI.current = gI, null === (II = PI.current) || void 0 === II || II.call(PI), PI.current = null
      }), [gI]);
      const [DI, LI] = (0, pI.useState)(null);
      (0, pI.useEffect)((() => {
        if (!DI) return;
        const II = setTimeout((() => {
          LI(null)
        }), 5e3);
        return () => {
          clearTimeout(II)
        }
      }), [DI]);
      const XI = (0, pI.useCallback)(((II, JI) => {
          LI({
            front: II,
            content: mI("codeEditorPanels:joinedForCode", {
              panel: mI(bJ[II]),
              group: mI(bJ[JI])
            })
          })
        }), [mI]),
        HI = (0, pI.useCallback)(((II, JI, iI) => {
          wI(dJ(RJ.get(), II, JI)), iI && "join" in JI && XI(II, JI.join)
        }), [wI, XI]),
        {
          drag: qI,
          press: KI,
          consumeClick: yI
        } = Zi(gI, uI, HI),
        cI = (0, pI.useRef)(null);
      cI.current = (II, JI) => {
        const iI = JI.target;
        MI && iI.closest("[data-panel-drag]") && !iI.closest("button, a, input, textarea, select, label, [role='button'], [data-pad-focusable]") && KI(II, JI)
      };
      const nI = II => {
          let JI = kI.get(II);
          return JI || (JI = document.createElement("div"), JI.className = "CodeEditorPanelHost", JI.addEventListener("pointerdown", (JI => {
            cI.current(II, JI)
          })), kI.set(II, JI)), JI
        },
        CI = (II, JI) => {
          const iI = function(II, JI, iI, pI) {
            const rI = sJ(II, iI),
              mI = OJ(II, JI)[rI],
              EI = pI.groups[iI];
            if (!mI.some((II => 1 === II.ids.length && II.ids[0] === iI)) || !EI) return null;
            const gI = fJ(rI);
            return (mI.length > 1 ? (gI ? EI.height : EI.width) < 160 : gI ? pI.codeWidth < 280 : pI.code.height < 160) ? Mi(Object.keys(pI.groups).filter((II => II !== iI)), EI, pI) : null
          }(JI, uI, II, qi(nI(II).closest(".CodeEditorMainArea")));
          return iI ? (XI(II, iI), dJ(JI, II, {
            join: iI
          })) : JI
        },
        FI = (0, pI.useRef)(null),
        NI = uI.join();
      (0, pI.useLayoutEffect)((() => {
        const II = FI.current;
        FI.current = uI;
        const JI = uI.filter((JI => II && !II.includes(JI)));
        if (EI || 0 === JI.length) return;
        const iI = RJ.get(),
          pI = JI.reduce(aJ, iI),
          rI = 1 === JI.length ? CI(JI[0], pI) : pI;
        YJ(rI, iI) || wI(rI)
      }), [NI, EI]);
      const AI = Object.fromEntries(uI.map((II => [II, xI(II).close]))),
        VI = OJ(gI, uI),
        bI = II => tJ(gI, II.ids[0]).ids[0],
        WI = function(II) {
          const JI = JI => II[JI].flatMap((II => II.ids)),
            iI = II => {
              const iI = JI(II);
              return iI.length > 0 ? lJ.find((II => {
                let [JI] = II;
                return iI.includes(JI)
              }))[1] : "0px"
            },
            pI = JI("left").some((II => "chat" !== II));
          return {
            left: iI("left"),
            right: pI ? `min(${iI("right")}, calc(70% - ${iI("left")}))` : iI("right"),
            top: zJ(JI("top")),
            bottom: zJ(JI("bottom"))
          }
        }(VI),
        GI = II => VI[II].length > 0 && (0, jI.jsx)(Ii, {
          dock: II,
          groups: VI[II],
          groupKey: bI,
          size: WI[II],
          hostFor: nI,
          closers: AI,
          worldExpanded: iI,
          movable: MI,
          onPress: KI,
          consumeClick: yI,
          activate: QJ,
          hint: DI
        });
      return (0, jI.jsxs)(jI.Fragment, {
        children: [GI("left"), (0, jI.jsxs)("div", {
          className: hI()("CodeEditorCentre", {
            HoldsWorld: [...VI.top, ...VI.bottom].some((II => II.ids.includes("worldView")))
          }),
          children: [GI("top"), (0, jI.jsx)("div", {
            className: "CodeEditorCentreRow",
            children: rI
          }), GI("bottom")]
        }), GI("right"), qI && (0, jI.jsx)(ei, {
          drag: qI
        }), uI.map((II => (0, FJ.createPortal)(xI(II).content, nI(II), II)))]
      })
    }

    function ni(II) {
      let {
        label: JI,
        hint: iI
      } = II;
      return (0, jI.jsxs)("span", {
        className: "CodeEditorOptionText",
        children: [(0, jI.jsx)("span", {
          children: JI
        }), (0, jI.jsx)("span", {
          className: "CodeEditorOptionHint",
          children: iI
        })]
      })
    }

    function Ci(II) {
      let {
        label: JI,
        hint: iI,
        checked: pI,
        onChange: rI
      } = II;
      return (0, jI.jsxs)("label", {
        className: "CodeEditorMoreOptionsRow CodeEditorOptionSwitch",
        children: [(0, jI.jsx)(ni, {
          label: JI,
          hint: iI
        }), (0, jI.jsx)(KJ.b, {
          checked: pI,
          onChange: II => {
            rI(II.target.checked)
          }
        })]
      })
    }

    function Fi(II) {
      let {
        setting: JI,
        label: iI,
        hint: pI
      } = II;
      const [rI, mI] = (0, nJ.x)(JI);
      return (0, jI.jsx)(Ci, {
        label: iI,
        hint: pI,
        checked: rI,
        onChange: mI
      })
    }

    function Ni() {
      const {
        t: II
      } = (0, ZI.D)(), JI = (0, ZJ.b)(), iI = (0, ZJ.d)();
      return JI ? (0, jI.jsx)(jI.Fragment, {
        children: ["logs", "errors"].map((pI => {
          var rI;
          const mI = qJ.l[pI],
            EI = JI.state.rules.find((II => II.key === mI));
          return EI ? (0, jI.jsx)(Ci, {
            label: II("logs" === pI ? "codeEditorConsole:logsInChat" : "codeEditorConsole:errorsInChat"),
            hint: II("codeEditorConsole:inChatHint"),
            checked: null !== (rI = iI.get(mI)) && void 0 !== rI ? rI : !0 === EI.value,
            onChange: II => {
              iI.hold(mI, II, JI.send({
                type: "setRule",
                key: mI,
                value: II
              }, `rule:${mI}`))
            }
          }, mI) : null
        }))
      }) : null
    }

    function Ai() {
      const {
        t: II
      } = (0, ZI.D)(), {
        reset: JI
      } = Ki();
      return JI ? (0, jI.jsxs)("div", {
        className: "CodeEditorMoreOptionsRow",
        children: [(0, jI.jsx)(ni, {
          label: II("codeEditorPanels:panelLayout"),
          hint: II("codeEditorPanels:panelLayoutHint")
        }), (0, jI.jsx)(DI.k, {
          className: "CodeEditorButton",
          onClick: JI,
          children: II("codeEditorPanels:resetLayout")
        })]
      }) : null
    }

    function Vi(II) {
      let {
        engine: JI,
        onSetEngine: iI,
        aiHints: pI,
        isWorldCode: rI,
        variation: mI
      } = II;
      const {
        t: EI
      } = (0, ZI.D)(), [gI] = (0, nJ.x)(nJ.j), {
        answer: wI,
        hasPlayer: MI
      } = (0, cJ.c)(yJ.i);
      return (0, jI.jsxs)("div", {
        className: "CodeEditorMoreOptions",
        children: [(0, jI.jsx)(IJ.b, {
          children: EI("codeEditor:moreOptions")
        }), JI && (0, jI.jsx)(Ci, {
          label: EI("codeEditorEngine:toggle"),
          hint: EI("codeEditorEngine:toggleHint"),
          checked: "ses" === JI,
          onChange: II => {
            iI(II ? "ses" : "quickjs")
          }
        }), pI && (0, jI.jsx)(Ci, {
          label: EI("codeEditorAiHints:toggle"),
          hint: EI("codeEditorAiHints:toggleHint"),
          checked: pI.shown,
          onChange: pI.setShown
        }), pI && MI && (0, jI.jsx)(Ci, {
          label: EI("aiHelperSafetyCheck:toggle"),
          hint: EI("aiHelperSafetyCheck:toggleHint"),
          checked: !0 === wI,
          onChange: CJ.c
        }), pI && nJ.j.canChange && (0, jI.jsx)(Ci, {
          label: EI("codeEditorAiKeySafetyCheck:toggle"),
          hint: EI("codeEditorAiKeySafetyCheck:toggleHint"),
          checked: gI,
          onChange: CJ.b
        }), (0, jI.jsx)(Fi, {
          setting: nJ.o,
          label: EI("codeEditorConsole:errorNotes"),
          hint: EI("codeEditorConsole:errorNotesHint")
        }), (0, jI.jsx)(Fi, {
          setting: nJ.s,
          label: EI("codeEditorConsole:logNotes"),
          hint: EI("codeEditorConsole:logNotesHint")
        }), rI && (0, jI.jsxs)(jI.Fragment, {
          children: [(0, jI.jsx)(Fi, {
            setting: nJ.w,
            label: EI("codeEditorWhatRan:toggle"),
            hint: EI("codeEditorWhatRan:toggleHint")
          }), (0, jI.jsx)(Ni, {})]
        }), (0, jI.jsx)(Ai, {}), mI && (0, jI.jsxs)("div", {
          className: "CodeEditorMoreOptionsRow",
          children: [(0, jI.jsx)(hJ.g, {
            label: "codeEditor:variationLabel",
            children: (0, jI.jsx)(xJ.e, {
              className: "CodeEditorVariationInput",
              maxLength: 32,
              defaultValue: mI.name,
              onValueChange: mI.setName,
              onEnter: mI.reload
            })
          }), (0, jI.jsx)(DI.H, {
            className: "CodeEditorButton",
            onClick: mI.reload,
            children: EI("codeEditor:reloadAsVariation")
          })]
        })]
      })
    }
    var bi = iI(1868),
      Wi = iI(38574),
      Gi = iI(38581);

    function ji(II) {
      let {
        close: JI
      } = II;
      const {
        t: iI
      } = (0, ZI.D)(), pI = [{
        name: iI("codeEditor:welcomeTutorial"),
        tutorial: "welcome"
      }, {
        name: iI("codeEditor:docsOverviewTutorial"),
        tutorial: "docsOverview"
      }, {
        name: iI("codeEditorAiTutorial:tutorialName"),
        tutorial: "aiHelperOverview"
      }];
      return (0, jI.jsxs)("div", {
        className: "PromptGenericPopup CodeEditorTutorialsPopup",
        children: [(0, jI.jsx)(IJ.b, {
          children: iI("codeEditor:tutorialsTitle")
        }), (0, jI.jsx)("div", {
          className: "CodeEditorTutorialsList",
          children: pI.map((II => (0, jI.jsx)(DI.g, {
            className: "CodeEditorTutorialsListButton",
            onClick: () => {
              JI(), (0, Gi.F)(II.tutorial)
            },
            children: II.name
          }, II.tutorial)))
        })]
      })
    }
    var oi = iI(32);

    function fi() {
      const {
        t: II
      } = (0, ZI.D)();
      return (0, jI.jsxs)("div", {
        className: "WinterGameJamDescription",
        children: [(0, jI.jsx)("p", {
          children: II("winterGameJam:enter")
        }), (0, jI.jsx)("p", {
          children: II("winterGameJam:prize")
        })]
      })
    }
    const si = "winterGameJamPopupShown",
      ti = ["welcome", "docsOverview", "aiHelperOverview"];

    function Si(II) {
      let {
        onExport: JI
      } = II;
      const {
        t: iI
      } = (0, ZI.D)(), rI = (0, pI.useRef)(null), mI = (0, pI.useRef)(JI);
      mI.current = JI;
      const EI = () => {
        oi.g.setItem(si, !0), rI.current = function(II) {
          let {
            onPublish: JI
          } = II;
          return bI.NotificationProvider.showCustomPopup({
            body: II => (0, jI.jsx)(VI.f, {
              className: "WinterGameJamPopup",
              title: "winterGameJam:title",
              subtitle: (0, jI.jsx)(fi, {}),
              confirm: {
                text: "winterGameJam:publish",
                onClick: () => {
                  II(), JI()
                }
              }
            }),
            unlockPointerKey: "winterGameJam",
            middleScreenPopupContainerClassName: aI.c
          })
        }({
          onPublish: () => {
            mI.current("Holiday")
          }
        })
      };
      return (0, pI.useEffect)((() => {
        const II = () => {
          !0 === oi.g.getItem(si) || ti.some((II => null !== (0, Gi.k)(II))) || bI.NotificationProvider.hasPopup() || EI()
        };
        let JI = setTimeout(II, 0);
        const iI = () => {
            clearTimeout(JI), JI = setTimeout(II, 0)
          },
          pI = (0, Gi.G)(iI),
          mI = bI.NotificationProvider.subscribePopupChanges(iI);
        return () => {
          var II;
          clearTimeout(JI), pI(), mI(), null === (II = rI.current) || void 0 === II || II.tearDownNotification()
        }
      }), []), (0, jI.jsxs)(DI.g, {
        className: "CodeEditorButton WinterGameJamButton",
        ariaLabel: iI("winterGameJam:button"),
        onClick: EI,
        children: [(0, jI.jsx)(AI.d, {
          name: "snowflake"
        }), (0, jI.jsx)("span", {
          className: "WinterGameJamButtonLabel",
          children: iI("winterGameJam:button")
        })]
      })
    }
    var Ti = iI(822),
      di = iI(2640),
      ai = iI(42278),
      Oi = iI(5678);
    const Yi = (0, pI.forwardRef)((function(II, JI) {
      let {
        value: iI,
        onChange: pI,
        onSubmit: rI,
        placeholder: mI,
        maxLength: EI,
        rows: gI = 2,
        allowNewLines: wI = !1,
        onKeyDown: MI,
        before: uI
      } = II;
      const {
        t: xI
      } = (0, ZI.D)(), kI = "" !== iI.trim(), eI = () => {
        kI && rI()
      };
      return (0, jI.jsxs)("div", {
        className: "PanelPromptInputRow",
        children: [uI, (0, jI.jsx)("textarea", {
          ref: JI,
          className: "PanelPromptInput",
          value: iI,
          maxLength: EI,
          rows: gI,
          placeholder: mI,
          spellCheck: !1,
          autoComplete: "off",
          onChange: II => {
            pI(wI ? II.target.value : II.target.value.replace(/\r?\n/g, " "))
          },
          onKeyDown: II => {
            II.nativeEvent.isComposing || 229 === II.nativeEvent.keyCode ? II.stopPropagation() : "Escape" !== II.key && (II.stopPropagation(), null === MI || void 0 === MI || MI(II), II.defaultPrevented || "Enter" !== II.key || wI && II.shiftKey || (II.preventDefault(), eI()))
          }
        }), (0, jI.jsx)(DI.g, {
          className: "PanelPromptSend",
          disabled: !kI,
          onClick: eI,
          ariaLabel: xI("codeEditorPanels:send"),
          children: (0, jI.jsx)(AI.d, {
            name: "arrow-up"
          })
        })]
      })
    }));

    function Ri(II) {
      let {
        inputRef: JI
      } = II;
      const {
        t: iI
      } = (0, ZI.D)(), {
        messages: rI,
        reportedPlayers: mI,
        channel: EI
      } = (0, Oi.m)(), [gI, wI] = (0, pI.useState)(""), MI = (0, pI.useRef)({
        stepsBack: 0,
        text: ""
      });
      return (0, jI.jsxs)("div", {
        className: "CodeEditorChatPanel",
        "data-replay-redact": !0,
        children: [(0, jI.jsx)("div", {
          className: "CodeEditorChatHeader",
          "data-panel-drag": !0,
          children: (0, jI.jsx)("span", {
            className: "CodeEditorChatTitle",
            children: iI("codeEditorChat:title")
          })
        }), 0 === rI.length ? (0, jI.jsx)("div", {
          className: "CodeEditorChatEmpty",
          children: iI("codeEditorChat:empty")
        }) : (0, jI.jsx)("div", {
          className: "ChatMessages CodeEditorChatMessages",
          children: (0, jI.jsx)(ai.d, {
            messages: rI,
            reportedPlayers: mI
          })
        }), (0, jI.jsx)(Yi, {
          ref: JI,
          value: gI,
          onChange: wI,
          onSubmit: () => {
            (0, Oi.k)(gI), wI(""), MI.current = {
              stepsBack: 0,
              text: ""
            }
          },
          maxLength: NI._c,
          rows: 1,
          placeholder: EI ? iI("touchOnly" === (0, Ti.b)() ? "codeEditorChat:channelPlaceholderTouch" : "codeEditorChat:channelPlaceholder", {
            channel: EI.channelName
          }) : iI("codeEditorChat:placeholder"),
          before: EI && (0, jI.jsx)("button", {
            type: "button",
            className: "CodeEditorChatChannel",
            style: {
              backgroundColor: EI.elementBgColor
            },
            onClick: () => {
              Oi.c.selectNextChannel(), JI.current.focus()
            },
            children: (0, jI.jsx)(di.c, {
              text: EI.elementContent
            })
          }),
          onKeyDown: II => {
            const JI = gI === MI.current.text;
            if ("ArrowUp" !== II.key && "ArrowDown" !== II.key || !JI && "" !== gI) "Tab" === II.key && !II.shiftKey && EI && (II.preventDefault(), Oi.c.selectNextChannel());
            else {
              II.preventDefault();
              const iI = JI ? MI.current.stepsBack : 0;
              MI.current = (0, Oi.h)(iI + ("ArrowUp" === II.key ? 1 : -1)), wI(MI.current.text)
            }
          }
        })]
      })
    }
    var Qi = iI(12),
      Ui = iI(2648),
      li = iI(1689);
    class vi {
      constructor(II, JI, iI) {
        this.measure = II, this.apply = JI, this.now = iI, this.last = null, this.resizedAt = -1 / 0, this.resizing = !1, this.stretchedAt = null
      }
      get rect() {
        var II, JI;
        return null !== (II = null === (JI = this.last) || void 0 === JI ? void 0 : JI.rect) && void 0 !== II ? II : null
      }
      sync() {
        const II = function(II) {
          const JI = Math.round(II.left),
            iI = Math.round(II.top);
          return {
            left: JI,
            top: iI,
            width: Math.round(II.right) - JI,
            height: Math.round(II.bottom) - iI
          }
        }(this.measure());
        if (II.width <= 0 || II.height <= 0) return;
        const JI = this.now(),
          iI = this.last;
        let pI = {
          width: II.width,
          height: II.height
        };
        null === iI || II.width === iI.rect.width && II.height === iI.rect.height || (this.resizing = JI - this.resizedAt < 100, this.resizedAt = JI);
        const rI = null !== iI && this.resizing && JI - this.resizedAt < 100 && (II.width !== iI.bufferSize.width || II.height !== iI.bufferSize.height);
        rI && (this.stretchedAt ??= JI), rI && JI - this.stretchedAt < 250 ? pI = iI.bufferSize : this.stretchedAt = null;
        const mI = {
          rect: II,
          bufferSize: pI
        };
        var EI, gI;
        null !== iI && (gI = mI, (EI = iI).rect.left === gI.rect.left && EI.rect.top === gI.rect.top && EI.rect.width === gI.rect.width && EI.rect.height === gI.rect.height && EI.bufferSize.width === gI.bufferSize.width && EI.bufferSize.height === gI.bufferSize.height) || (this.last = mI, this.apply(mI))
      }
      stop() {
        null !== this.last && (this.last = null, this.apply(null))
      }
    }

    function zi(II) {
      const {
        style: JI
      } = document.documentElement;
      for (const [iI, pI] of [
          ["--worldViewLeft", null === II || void 0 === II ? void 0 : II.left],
          ["--worldViewTop", null === II || void 0 === II ? void 0 : II.top],
          ["--worldViewWidth", null === II || void 0 === II ? void 0 : II.width],
          ["--worldViewHeight", null === II || void 0 === II ? void 0 : II.height]
        ]) void 0 === pI ? JI.removeProperty(iI) : JI.setProperty(iI, `${pI}px`)
    }
    var Bi = iI(1680);

    function Ip(II) {
      return (0, Bi.p)().some((JI => JI !== II))
    }

    function Jp(II, JI) {
      return II.map((II => JI ? String(II) : II.toFixed(1))).join(", ")
    }

    function ip(II) {
      let {
        freeCamera: JI,
        picking: iI,
        hovered: rI
      } = II;
      const {
        t: mI
      } = (0, ZI.D)(), EI = (0, pI.useRef)(null), wI = (0, pI.useRef)(null);
      return (0, pI.useEffect)((() => {
        const II = (II, JI) => {
            II.textContent !== JI && (II.textContent = JI)
          },
          iI = () => {
            const iI = JI ? gI.gameBridge.lookup("freeCameraPos", null) : null;
            II(EI.current, Jp(null !== iI && void 0 !== iI ? iI : gI.gameBridge.lookup("localPos", null), !1));
            const pI = gI.gameBridge.lookup("targetedBlockPos", null);
            II(wI.current, pI ? Jp(pI, !0) : "-")
          };
        return iI(), (0, li.U)(iI)
      }), [JI]), (0, jI.jsxs)("div", {
        className: "WorldPanelCoordinates",
        children: [(0, jI.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: mI(JI ? "codeEditorWorld:camera" : "codeEditorWorld:position")
        }), (0, jI.jsx)("span", {
          ref: EI
        }), (0, jI.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: mI("codeEditorWorld:lookingAt")
        }), (0, jI.jsx)("span", {
          ref: wI,
          hidden: iI
        }), iI && (0, jI.jsxs)(jI.Fragment, {
          children: [(0, jI.jsx)("span", {
            children: rI ? Jp(rI.pos, !0) : "-"
          }), rI && (0, jI.jsx)("span", {
            className: "WorldPanelCoordsName",
            children: rI.name
          })]
        })]
      })
    }
    var pp = iI(42691),
      rp = iI(2046);

    function mp(II) {
      const JI = II.currentTarget.getBoundingClientRect();
      return {
        x: (II.clientX - JI.left) / JI.width,
        y: (II.clientY - JI.top) / JI.height
      }
    }

    function Ep(II) {
      const [JI, iI] = (0, pI.useState)(!1), [rI, mI] = (0, pI.useState)(null), EI = (0, pI.useRef)(null);
      (0, pI.useEffect)((() => {
        if (!JI) return;
        let II = null,
          iI = null,
          pI = 1 / 0;
        const rI = (0, li.P)((JI => {
          pI += JI;
          const rI = EI.current;
          if (rI === iI && pI < 100) return;
          iI = rI, pI = 0;
          const wI = rI && gI.gameBridge.lookup("blockAtViewPoint", rI);
          var MI, uI;
          (MI = wI) === (uI = II) || null !== MI && null !== uI && MI.name === uI.name && (0, pp.i)(MI.pos, uI.pos) && (0, pp.i)(MI.normal, uI.normal) || (II = wI, mI(wI), gI.gameBridge.send("setBlockHighlight", wI))
        }));
        return () => {
          rI(), null !== II && gI.gameBridge.send("setBlockHighlight", null), mI(null)
        }
      }), [JI]);
      const wI = (0, pI.useCallback)((() => {
        iI(!1)
      }), []);
      Xi(JI, wI);
      const MI = pI => {
          if (!JI) return;
          const rI = gI.gameBridge.lookup("blockAtViewPoint", mp(pI));
          null !== rI && (iI(!1), II(rI.pos))
        },
        uI = JI ? (0, rp.h)(MI, "pointerup") : null,
        xI = {
          onPointerDown: II => {
            null === uI || void 0 === uI || uI.onPointerDown(II)
          },
          onPointerMove: II => {
            EI.current = mp(II)
          },
          onPointerLeave: () => {
            EI.current = null
          },
          onPointerUp: null === uI || void 0 === uI ? void 0 : uI.onPointerUp,
          onClick: II => {
            "pointerType" in II.nativeEvent && "touch" === II.nativeEvent.pointerType || MI(II)
          }
        };
      return {
        picking: JI,
        setPicking: iI,
        hovered: rI,
        slotHandlers: xI
      }
    }

    function gp(II) {
      gI.gameBridge.send("setFreeCameraMovesFly", II)
    }

    function wp(II) {
      let {
        shown: JI,
        inView: iI,
        setShown: EI,
        canInsertCode: gI,
        unlock: wI
      } = II;
      const {
        t: uI
      } = (0, ZI.D)(), {
        isTouchScreen: xI
      } = (0, Qi.o)(["isTouchScreen"]), kI = (0, pI.useRef)(null), eI = (0, pI.useCallback)((() => {
        var II;
        null === (II = kI.current.closest(".CodeEditorBg").querySelector(".cm-content")) || void 0 === II || II.focus()
      }), []), {
        control: LI,
        take: XI,
        release: HI,
        blocked: qI
      } = function(II, JI) {
        const [iI, rI] = (0, pI.useState)("none"), EI = (0, pI.useRef)("none"), [gI, wI] = (0, pI.useState)(!1), MI = II => {
          EI.current = II, rI(II)
        }, uI = (0, pI.useCallback)((() => {
          const iI = EI.current;
          "none" !== iI && (MI("none"), (0, Bi.u)(JI.request), "mouse" === iI && II())
        }), [II, JI]), xI = (0, pI.useCallback)((II => {
          Ip(JI.request) ? wI(!0) : (MI("mouse" === II && "touchOnly" !== (0, Ti.b)() ? "mouse" : "touch"), (0, Bi.r)(JI.request))
        }), [JI]);
        return (0, mI.d)("pointerLockUpdate", (II => {
          II && "touch" === EI.current && "touchOnly" !== (0, Ti.b)() ? MI("mouse") : II || "mouse" !== EI.current || uI()
        })), (0, pI.useEffect)((() => {
          if (!gI) return;
          const II = () => {
            Ip(JI.request) || wI(!1)
          };
          return II(), (0, Bi.k)(II)
        }), [gI, JI]), Xi("none" !== iI, uI), (0, pI.useEffect)((() => {
          if ("none" === iI) return;
          const II = II => {
            (0, Li.isTextEntry)(II.target) && uI()
          };
          return document.addEventListener("focusin", II), () => {
            document.removeEventListener("focusin", II)
          }
        }), [iI, uI]), (0, pI.useEffect)((() => (document.addEventListener("pointerlockerror", uI), () => {
          document.removeEventListener("pointerlockerror", uI)
        })), [uI]), (0, pI.useEffect)((() => () => {
          "none" !== EI.current && JI.wanted() && (0, Bi.u)(JI.request)
        }), [JI]), {
          control: iI,
          take: xI,
          release: uI,
          blocked: gI
        }
      }(eI, wI), KI = (0, NJ.n)(AJ.f);
      (0, pI.useEffect)((() => {
        "touch" !== LI || "shown" !== JI || KI ? "none" === LI && "expanded" === JI && EI("shown") : EI("expanded")
      }), [LI, KI]),
      function(II, JI, iI) {
        const rI = (0, pI.useRef)(JI);
        rI.current = JI;
        const mI = (0, pI.useRef)(null);
        (0, pI.useLayoutEffect)((() => {
          if (!iI) return;
          const JI = new vi((() => II.current.getBoundingClientRect()), (II => {
            var JI;
            "none" !== rI.current && zi(null !== (JI = null === II || void 0 === II ? void 0 : II.rect) && void 0 !== JI ? JI : null), (0, li.$)().setGameView(II)
          }), (() => performance.now()));
          mI.current = JI, JI.sync();
          const pI = (0, li.N)((() => {
            JI.sync()
          }));
          return () => {
            pI(), Qi.d.set({
              worldPanelHud: null
            }), JI.stop(), mI.current = null
          }
        }), [II, iI]), (0, pI.useLayoutEffect)((() => {
          const II = mI.current;
          II && (II.sync(), zi("none" === JI ? null : II.rect), Qi.d.set({
            worldPanelHud: JI
          }))
        }), [JI, iI])
      }(kI, "touch" === LI ? "touchControls" : "none", iI), (0, pI.useEffect)((() => {
        iI || HI()
      }), [iI, HI]);
      const {
        picking: yI,
        setPicking: cI,
        hovered: nI,
        slotHandlers: {
          onPointerDown: CI,
          ...FI
        }
      } = Ep((II => {
        rI.p.Mx("CodeEditorInsertText", {
          text: `[${II.join(", ")}]`,
          focus: !xI
        }), (0, AJ.f)() && EI("hidden")
      })), NI = function() {
        const {
          allowed: II,
          movesFly: JI
        } = (0, MI.n)("freeCamera"), iI = (0, pI.useRef)(JI), rI = (0, pI.useRef)(JI);
        return rI.current !== JI && (rI.current = JI, iI.current = JI), (0, pI.useEffect)((() => () => {
          iI.current && gp(!1)
        }), []), {
          allowed: II,
          on: JI,
          toggle: () => {
            iI.current = !JI, gp(!JI)
          }
        }
      }(), VI = (0, PI.m)("hideCoordinates"), bI = (0, MI.n)("localPlayerAlive"), WI = !bI || qI;
      (0, pI.useEffect)((() => {
        bI || HI()
      }), [bI, HI]), (0, pI.useEffect)((() => {
        !WI && gI && iI || cI(!1)
      }), [WI, gI, iI, cI]);
      const GI = NI.on ? DI.p : DI.g,
        oI = yI ? DI.p : DI.g;
      return (0, jI.jsxs)("div", {
        className: "WorldPanel",
        children: [(0, jI.jsxs)("div", {
          className: "WorldPanelHeader",
          "data-panel-drag": !0,
          children: [(0, jI.jsx)("span", {
            className: "WorldPanelTitle",
            children: uI("codeEditorWorld:title")
          }), "touch" === LI && !KI && (0, jI.jsx)(DI.g, {
            className: "WorldPanelButton",
            onClick: HI,
            children: uI("codeEditorWorld:backToCode")
          }), !WI && NI.allowed && !xI && (0, jI.jsx)(bi.g, {
            tooltipInner: uI("codeEditorWorld:freeCameraTooltip"),
            hoverOnly: !0,
            children: (0, jI.jsx)(GI, {
              className: "WorldPanelButton",
              ariaPressed: NI.on,
              ariaLabel: uI("codeEditorWorld:freeCamera"),
              onClick: NI.toggle,
              children: (0, jI.jsx)(AI.d, {
                name: "video"
              })
            })
          }), !WI && gI && (0, jI.jsx)(bi.g, {
            tooltipInner: uI("codeEditorWorld:pickTooltip"),
            hoverOnly: !0,
            children: (0, jI.jsxs)(oI, {
              className: "WorldPanelButton",
              ariaPressed: yI,
              onClick: () => {
                HI(), cI(!yI)
              },
              children: [(0, jI.jsx)(AI.d, {
                name: "crosshairs"
              }), uI("codeEditorWorld:pick")]
            })
          })]
        }), !VI && (0, jI.jsx)(ip, {
          freeCamera: NI.on,
          picking: yI,
          hovered: nI
        }), (0, jI.jsxs)("div", {
          ref: kI,
          className: hI()("WorldPanelSlot", {
            TouchControl: "touch" === LI,
            Picking: yI
          }),
          onPointerDown: II => {
            0 !== II.button || WI || yI || XI(II.pointerType), CI(II)
          },
          ...FI,
          children: [!WI && !yI && (0, jI.jsx)("div", {
            className: "WorldPanelCrosshair",
            children: "+"
          }), !WI && "touch" !== LI && (0, jI.jsxs)("div", {
            className: "WorldPanelHint",
            children: [yI && uI(xI ? "codeEditorWorld:tapToPick" : "codeEditorWorld:clickToPick"), !yI && "none" === LI && !NI.on && uI(xI ? "codeEditorWorld:tapToPlay" : "codeEditorWorld:clickToPlay"), !yI && "none" === LI && NI.on && uI("codeEditorWorld:clickToFly"), "mouse" === LI && (0, jI.jsxs)(jI.Fragment, {
              children: [(0, jI.jsx)(Ui.d, {
                noaAction: "OpenLobbyLeaderboard"
              }), uI("codeEditorWorld:backToCode")]
            })]
          }), WI && (0, jI.jsxs)("div", {
            className: "WorldPanelWaiting",
            children: [(0, jI.jsx)("span", {
              children: uI(bI ? "codeEditorWorld:gameWaiting" : "codeEditorWorld:died")
            }), (0, jI.jsx)(DI.g, {
              onClick: Di.e,
              children: uI("codeEditorWorld:toGame")
            })]
          })]
        })]
      })
    }
    var Mp = iI(5158);
    var xp = iI(42693),
      kp = iI(42697);

    function ep(II) {
      return "notStarted" === II.verdict || "failed" === II.verdict || "notRun" === II.verdict
    }

    function Pp(II, JI) {
      return "pending" === JI.verdict ? II("codeEditorConsole:blockRunPending", {
        n: JI.id
      }) : "failed" === JI.verdict ? II("codeEditorConsole:blockRunFailed", {
        n: JI.id
      }) : "notRun" === JI.verdict ? void 0 === JI.reason ? II("codeEditorConsole:blockRunNotRun", {
        n: JI.id
      }) : II("codeEditorConsole:blockRunNotRunBecause", {
        n: JI.id,
        reason: JI.reason
      }) : II("codeEditorConsole:blockRunRan", {
        n: JI.id
      })
    }

    function Dp(II, JI) {
      return "pending" === JI.verdict ? II("codeEditorConsole:runPending", {
        n: JI.id
      }) : ep(JI) ? II("failed" === JI.verdict ? "codeEditorConsole:runFailed" : "codeEditorConsole:runNotStarted", {
        n: JI.id
      }) : "unchanged" === JI.verdict ? II("codeEditorConsole:runUnchanged", {
        n: JI.id
      }) : JI.callbacks.length > 0 ? II("codeEditorConsole:runRunning", {
        n: JI.id,
        callbacks: JI.callbacks.join(", ")
      }) : II("codeEditorConsole:runRunningNoCallbacks", {
        n: JI.id
      })
    }
    const Lp = (0, pI.memo)((function(II) {
      let {
        entry: JI,
        goToLine: iI
      } = II;
      const {
        t: rI
      } = (0, ZI.D)(), [mI, EI] = (0, pI.useState)(!1), gI = (0, kp.e)(JI.kind), {
        location: wI
      } = JI;
      return (0, jI.jsxs)("div", {
        className: hI()("ConsoleRow", {
          ConsoleRowError: gI,
          ConsoleRowNotice: "notice" === JI.kind,
          ConsoleRowResult: "result" === JI.kind
        }),
        children: [(0, jI.jsxs)("div", {
          className: "ConsoleRowMain",
          children: [void 0 !== JI.callback && (0, jI.jsx)("span", {
            className: "ConsoleRowCallback",
            children: JI.callback
          }), (0, jI.jsx)("span", {
            className: "ConsoleRowText",
            children: gI ? (0, xp.c)(JI.text, void 0, void 0 === JI.callback).text : JI.text
          }), JI.count > 1 && (0, jI.jsxs)("span", {
            className: "ConsoleRowCount",
            "aria-label": rI("codeEditorConsole:repeats", {
              count: JI.count
            }),
            children: ["\xd7", JI.count]
          }), wI && (0, jI.jsx)("button", {
            type: "button",
            className: "ConsoleRowLine",
            "aria-label": JI.codeBlock ? rI("codeEditorConsole:goToBlockLine", {
              line: wI.line
            }) : rI("codeEditorConsole:goToLine", {
              path: wI.path,
              line: wI.line
            }),
            onClick: () => {
              iI(wI)
            },
            children: JI.codeBlock ? rI("codeEditorConsole:blockLine", {
              line: wI.line
            }) : `${wI.path}:${wI.line}`
          }), gI && (0, jI.jsx)("button", {
            type: "button",
            className: "ConsoleRowDetails",
            "aria-expanded": mI,
            onClick: () => {
              EI(!mI)
            },
            children: rI(mI ? "codeEditorConsole:hideDetails" : "codeEditorConsole:showDetails")
          })]
        }), mI && (0, jI.jsx)("pre", {
          className: "ConsoleRowRaw",
          children: JI.text
        })]
      })
    }));

    function Xp(II) {
      var JI;
      let {
        state: iI,
        filter: rI,
        codeBlock: mI,
        goToLine: EI
      } = II;
      const {
        t: gI
      } = (0, ZI.D)(), wI = (0, pI.useRef)(null), MI = (0, pI.useRef)(!0), uI = (0, pI.useRef)(0);
      (0, pI.useLayoutEffect)((() => {
        const II = wI.current;
        MI.current && (II.scrollTop = II.scrollHeight)
      }), [iI.entries, iI.runs, rI]), (0, pI.useEffect)((() => {
        const II = wI.current,
          JI = new ResizeObserver((() => {
            MI.current && (II.scrollTop = II.scrollHeight)
          }));
        return JI.observe(II), () => {
          JI.disconnect()
        }
      }), []);
      const xI = new Map;
      for (const pI of iI.entries) {
        if (!(0, kp.d)(pI, rI)) continue;
        const II = xI.get(pI.runId);
        II ? II.push(pI) : xI.set(pI.runId, [pI])
      }
      const kI = II => (0, jI.jsx)(Lp, {
        entry: II,
        goToLine: EI
      }, II.id);
      return (0, jI.jsx)("div", {
        className: "ConsoleListView",
        children: (0, jI.jsxs)("div", {
          ref: wI,
          className: "ConsoleList",
          onScroll: II => {
            const JI = II.currentTarget,
              iI = JI.scrollTop < uI.current;
            uI.current = JI.scrollTop, MI.current = JI.scrollHeight - JI.scrollTop - JI.clientHeight < 8 || MI.current && !iI
          },
          children: [(null !== (JI = xI.get(0)) && void 0 !== JI ? JI : []).map(kI), iI.runs.map((II => {
            var JI;
            return (0, jI.jsxs)(pI.Fragment, {
              children: [(0, jI.jsx)("div", {
                className: hI()("ConsoleRunDivider", {
                  ConsoleRunFailed: ep(II)
                }),
                children: mI ? Pp(gI, II) : Dp(gI, II)
              }), (null !== (JI = xI.get(II.id)) && void 0 !== JI ? JI : []).map(kI)]
            }, II.id)
          }))]
        })
      })
    }

    function Hp(II) {
      let {
        store: JI,
        codeBlock: iI,
        run: rI,
        goToLine: mI
      } = II;
      const {
        t: EI
      } = (0, ZI.D)(), gI = function(II) {
        const [JI, iI] = (0, pI.useState)((() => II.getState()));
        return (0, pI.useEffect)((() => {
          const JI = II.subscribe((() => {
            iI(II.getState())
          }));
          return iI(II.getState()), JI
        }), [II]), JI
      }(JI), [wI, MI] = (0, pI.useState)("all"), uI = 0 === gI.entries.length && 0 === gI.runs.length;
      return (0, jI.jsxs)("div", {
        className: "CodeEditorConsolePanel",
        "data-replay-redact": !0,
        children: [(0, jI.jsxs)("div", {
          className: "CodeEditorConsoleHeader",
          "data-panel-drag": !0,
          children: [(0, jI.jsx)("span", {
            className: "CodeEditorConsoleTitle",
            children: EI("codeEditorConsole:title")
          }), rI && (0, jI.jsx)(bi.g, {
            tooltipInner: EI(iI ? "codeEditorConsole:blockRunTooltip" : "codeEditorConsole:runTooltip"),
            hoverOnly: !0,
            children: (0, jI.jsxs)(DI.p, {
              className: "CodeEditorConsoleButton",
              onClick: rI,
              children: [(0, jI.jsx)(AI.d, {
                name: "play"
              }), EI("codeEditorConsole:run")]
            })
          }), (0, jI.jsx)(bi.g, {
            tooltipInner: EI("codeEditorConsole:clearTooltip"),
            hoverOnly: !0,
            children: (0, jI.jsx)(DI.g, {
              className: "CodeEditorConsoleButton",
              ariaLabel: EI("codeEditorConsole:clear"),
              onClick: () => {
                JI.clear()
              },
              children: (0, jI.jsx)(AI.d, {
                name: "trash-can"
              })
            })
          })]
        }), (0, jI.jsx)("div", {
          className: "CodeEditorConsoleFilters",
          children: (0, jI.jsx)(Mp.c, {
            options: [{
              value: "all",
              label: EI("codeEditorConsole:filterAll")
            }, {
              value: "errors",
              label: EI("codeEditorConsole:filterErrors")
            }, {
              value: "logs",
              label: EI("codeEditorConsole:filterLogs")
            }],
            value: wI,
            onChange: MI,
            ariaLabel: EI("codeEditorConsole:filterLabel"),
            keepsFocus: !0
          })
        }), uI && (0, jI.jsx)("div", {
          className: "CodeEditorConsoleEmpty",
          children: EI(rI ? iI ? "codeEditorConsole:blockEmpty" : "codeEditorConsole:empty" : "codeEditorConsole:emptyViewOnly")
        }), !uI && (0, jI.jsx)(Xp, {
          state: gI,
          filter: wI,
          codeBlock: iI,
          goToLine: mI
        })]
      })
    }
    var qp = iI(42706);

    function hp(II) {
      let {
        store: JI,
        codeBlock: iI,
        run: rI,
        goToLine: mI
      } = II;
      const [EI, gI] = (0, nJ.x)(nJ.n), wI = null !== JI && EI, MI = (0, pI.useCallback)((() => {
        gI(!0), QJ("console")
      }), [gI]), uI = (0, pI.useCallback)((() => {
        gI(!1)
      }), [gI]), xI = (0, pI.useCallback)((() => {
        EI ? uI() : MI()
      }), [EI, uI, MI]);
      (0, pI.useEffect)((() => {
        if (null !== JI) return function(II, JI, iI) {
          var pI, rI;
          if (!JI) {
            let II = 0;
            return qp.f.subscribeErrors((JI => {
              let {
                mine: pI,
                runId: rI
              } = JI;
              pI && rI !== II && !(0, AJ.f)() && (II = rI, iI())
            }))
          }
          let mI = null !== (pI = null === (rI = II.getState().runs.at(-1)) || void 0 === rI ? void 0 : rI.id) && void 0 !== pI ? pI : 0;
          return II.subscribe((() => {
            const JI = II.getState().runs.at(-1);
            "failed" !== (null === JI || void 0 === JI ? void 0 : JI.verdict) || JI.id === mI || (0, AJ.f)() || (mI = JI.id, iI())
          }))
        }(JI, iI, MI)
      }), [JI, iI, MI]);
      const kI = (0, pI.useCallback)((II => {
        let {
          path: JI,
          line: iI,
          column: pI
        } = II;
        mI(JI, iI, void 0 === pI ? void 0 : pI - 1)
      }), [mI]);
      return {
        shown: wI,
        toggle: xI,
        close: uI,
        render: () => JI && (0, jI.jsx)(Hp, {
          store: JI,
          codeBlock: iI,
          run: rI,
          goToLine: kI
        })
      }
    }
    var Zp = iI(5687),
      Kp = iI(3487),
      yp = iI(42725),
      cp = iI(42713),
      np = iI(42719);

    function Cp(II) {
      return II.join(",")
    }
    const Fp = {
      entries: [],
      runs: [],
      activity: null
    };
    class Np {
      constructor() {
        this.state = Fp, this.nextRunId = 1, this.merger = new cp.b, this.listeners = new Set, this.getState = () => this.state, this.subscribe = II => (this.listeners.add(II), () => {
          this.listeners.delete(II)
        }), this.clear = () => {
          this.merger.forgetRepeats();
          const II = this.state.runs.at(-1);
          this.setState({
            ...this.state,
            entries: [],
            runs: this.state.runs.filter((JI => JI === II || (0, kp.f)(JI)))
          })
        }
      }
      startRun(II) {
        this.merger.forgetRepeats();
        const JI = {
            id: this.nextRunId++,
            startedAt: II,
            verdict: "pending",
            callbacks: [],
            mine: !0
          },
          iI = [...this.state.runs, JI],
          pI = iI.length > 50 ? iI[0].id : null;
        return this.setState({
          ...this.state,
          runs: null === pI ? iI : iI.slice(1),
          entries: null === pI ? this.state.entries : this.state.entries.filter((II => II.runId > pI))
        }), JI
      }
      settle(II, JI) {
        const iI = this.state.runs.find((JI => {
          let {
            id: iI
          } = JI;
          return iI === II
        }));
        iI && (0, kp.f)(iI) && this.setState({
          ...this.state,
          runs: this.state.runs.map((II => II === iI ? {
            ...II,
            ...JI
          } : II))
        })
      }
      addLine(II, JI, iI) {
        var pI, rI, mI;
        const EI = null === (pI = JI.codeBlock) || void 0 === pI ? void 0 : pI.line,
          gI = void 0 === EI ? JI : {
            ...JI,
            location: {
              path: yp.d,
              line: EI
            }
          },
          wI = null !== (rI = null === (mI = this.state.runs.at(-1)) || void 0 === mI ? void 0 : mI.id) && void 0 !== rI ? rI : 0,
          {
            entries: MI,
            runs: uI
          } = this.merger.add(this.state.entries, this.state.runs, gI, II, wI, iI);
        this.setState({
          ...this.state,
          entries: MI,
          runs: uI
        })
      }
      setState(II) {
        this.state = II;
        for (const JI of this.listeners) JI()
      }
    }
    const Ap = new class {
      constructor(II) {
        this.deps = II, this.blocks = new Map, this.leaveArmed = !1, II.source.subscribeChat((II => {
          this.addLine(II)
        })), II.source.subscribeRuns((II => {
          this.settleRun(II)
        }))
      }
      forBlock(II) {
        return this.blockAt(II)
      }
      startRun(II) {
        const JI = this.blockAt(II),
          iI = JI.startRun(this.deps.now());
        return this.deps.setTimeout((() => {
          JI.settle(iI.id, {
            verdict: "notRun"
          })
        }), qp.e), iI.id
      }
      blockAt(II) {
        this.armLeave();
        const JI = Cp(II);
        let iI = this.blocks.get(JI);
        return iI || (iI = new Np, this.blocks.set(JI, iI)), iI
      }
      armLeave() {
        this.leaveArmed || (this.leaveArmed = !0, this.deps.onNextLeave((() => {
          this.leaveArmed = !1, this.blocks.clear()
        })))
      }
      settleRun(II) {
        var JI;
        null === (JI = this.blocks.get(Cp(II.pos))) || void 0 === JI || JI.settle(II.runId, {
          verdict: II.verdict,
          ..."notRun" === II.verdict && null !== II.reason ? {
            reason: II.reason
          } : {}
        })
      }
      addLine(II) {
        let {
          content: JI,
          worldCodeOutput: iI
        } = II;
        var pI;
        null !== iI && void 0 !== iI && iI.codeBlock && (null === (pI = this.blocks.get(Cp(iI.codeBlock.pos))) || void 0 === pI || pI.addLine((0, Zp.b)(JI), iI, this.deps.now()))
      }
    }({
      source: new np.b,
      onNextLeave: Kp.c,
      now: Date.now,
      setTimeout: (II, JI) => {
        window.setTimeout(II, JI)
      }
    });

    function Vp(II) {
      let {
        Qx: JI,
        setWorld: iI,
        toggleWorld: pI,
        aiShown: rI,
        closeAi: mI
      } = II;
      const {
        t: EI
      } = (0, ZI.D)(), gI = rI ? "ai" : "hidden" !== JI ? "world" : "code", wI = [{
        value: "code",
        label: EI("codeEditorWorld:codePane")
      }, {
        value: "world",
        label: EI("codeEditorWorld:title")
      }];
      rI && wI.push({
        value: "ai",
        label: EI("codeEditorWorld:aiPane")
      });
      return (0, jI.jsx)("div", {
        className: "CodeEditorPaneSwitch",
        children: (0, jI.jsx)(Mp.c, {
          options: wI,
          value: gI,
          onChange: II => {
            "world" !== II ? (rI && mI(), iI("hidden")) : "hidden" === JI ? pI() : mI()
          },
          ariaLabel: EI("codeEditorWorld:panes"),
          keepsFocus: !0
        })
      })
    }
    var bp = iI(1653),
      Wp = iI(2945);

    function Gp(II) {
      let {
        forceOpen: JI,
        children: iI
      } = II;
      const {
        t: rI
      } = (0, ZI.D)(), [mI, EI] = (0, pI.useState)(!1), gI = mI || JI, wI = (0, pI.useRef)(null), MI = (0, pI.useRef)(null), uI = (0, pI.useCallback)((() => {
        EI(!1)
      }), []);
      return (0, Wp.b)(wI, uI), Xi(mI, uI), (0, bp.m)("popup", MI, uI, gI), (0, jI.jsxs)("div", {
        ref: wI,
        className: "CodeEditorWindowsMenu",
        children: [(0, jI.jsx)(bi.g, {
          tooltipInner: rI("codeEditorPanels:windowsTooltip"),
          placement: "top",
          hideTooltip: gI,
          children: (0, jI.jsxs)(DI.H, {
            className: "CodeEditorButton",
            ariaExpanded: gI,
            onClick: () => {
              EI(!mI)
            },
            children: [rI("codeEditorPanels:windows"), (0, jI.jsx)(AI.d, {
              name: "caret-up",
              className: "CodeEditorWindowsCaret"
            })]
          })
        }), gI && (0, jI.jsx)(kI.d, {
          level: 3,
          surface: "raised",
          ref: MI,
          className: "CodeEditorWindowsList",
          children: iI
        })]
      })
    }
    const jp = (0, pI.forwardRef)((function(II, JI) {
      let {
        id: iI,
        shown: pI,
        toggle: rI,
        className: mI
      } = II;
      const {
        t: EI
      } = (0, ZI.D)();
      return (0, jI.jsxs)("label", {
        ref: JI,
        className: hI()("CodeEditorWindowEntry", mI),
        "data-pad-focusable": !0,
        children: [(0, jI.jsx)(AI.d, {
          name: WJ[iI]
        }), (0, jI.jsx)("span", {
          className: "CodeEditorWindowName",
          children: EI(bJ[iI])
        }), (0, jI.jsx)(KJ.b, {
          checked: pI,
          onChange: rI
        })]
      })
    }));
    var op = iI(38822),
      fp = iI(6550),
      sp = iI(1429),
      tp = iI(1441),
      Sp = iI(38624),
      Tp = iI(38617);
    const dp = {
        request: Bi.b,
        wanted: () => (0, tp.g)(sp.b.stack())
      },
      ap = {
        request: Bi.e,
        wanted: () => null !== sp.b.topDialog()
      };
    var Op = iI(1991),
      Yp = iI(2424);

    function Rp() {
      return (0, Op.k)(), !0
    }

    function Qp(II, JI) {
      const iI = (0, pI.useRef)(JI);
      iI.current = JI, (0, pI.useEffect)((() => {
        if (!II) return;
        const JI = II => {
          (0, Li.isTextEntry)(II.target) && !(0, Yp.d)(II) && (0, XI.x)(II.code) && (II.stopPropagation(), II.preventDefault(), function(II) {
            const JI = iI => {
              iI.code === II && ("keyup" === iI.type ? (window.removeEventListener("keydown", JI, !0), window.removeEventListener("keyup", JI, !0)) : iI.repeat && iI.stopPropagation())
            };
            window.addEventListener("keydown", JI, !0), window.addEventListener("keyup", JI, !0)
          }(II.code), iI.current())
        };
        window.addEventListener("keydown", JI, !0);
        const pI = (0, Di.b)(Rp);
        return () => {
          window.removeEventListener("keydown", JI, !0), pI()
        }
      }), [II])
    }
    var Up = iI(42732),
      lp = iI(2048),
      vp = iI(4370);
    const zp = (0, pI.lazy)((() => Promise.all([iI.e(374), iI.e(371), iI.e(373), iI.e(370), iI.e(123), iI.e(372), iI.e(138), iI.e(165), iI.e(369)]).then((() => iI(56135))))),
      Bp = (0, pI.lazy)((() => Promise.all([iI.e(117), iI.e(119), iI.e(120), iI.e(118), iI.e(376)]).then((() => iI(56309))))),
      Ir = (0, pI.lazy)((() => Promise.all([iI.e(374), iI.e(373), iI.e(123), iI.e(119), iI.e(120), iI.e(118), iI.e(372), iI.e(138), iI.e(121)]).then((() => iI(56318)))));

    function Jr(II) {
      return gI.gameBridge.query("worldCodeAiChunk", II)
    }

    function ir() {
      return gI.gameBridge.query("worldCodeAiGameState", null)
    }

    function pr(II) {
      const {
        gsUrl: JI,
        gameNameWithVariation: iI,
        lobbyName: pI
      } = wJ();
      return (0, xI.postJsonWithMetricsCookiesAndJsonResponse)(`${JI}/code/get-lobby-code`, uI.Sc["get-lobby-code"].toBuffer({
        gameNameWithVariation: iI,
        lobbyName: pI,
        path: II
      }), {
        retries: 1
      })
    }

    function rr(II, JI) {
      void 0 !== II && JI && (0, lp.reportAnalyticsClick)({
        id: "code_editor.open",
        value: II
      })
    }
    let mr = !1;
    const Er = [],
      gr = {
        message: "You do not have permission to view the code.",
        type: "warning"
      },
      wr = (0, pI.memo)((function(II) {
        var JI, iI, qI, WI;
        let {
          show: tI,
          onOpen: TI,
          onClose: dI,
          isLobbyCode: YI
        } = II;
        const RI = (0, pI.useRef)(""),
          [QI, UI] = (0, pI.useState)(null),
          lI = (0, pI.useRef)(YI),
          [IJ, JJ] = (0, pI.useState)({
            message: null,
            type: null
          }),
          [iJ, pJ] = (0, pI.useState)(""),
          rJ = IJ.message ? IJ : {
            message: iJ,
            type: "warning"
          },
          [mJ, gJ] = (0, pI.useState)(!0),
          [uJ, xJ] = (0, nJ.x)(nJ.q),
          [kJ, eJ] = (0, nJ.x)(nJ.f),
          [PJ, qJ] = (0, pI.useState)(!1),
          [hJ, ZJ] = (0, pI.useState)(!1),
          KJ = (0, pI.useRef)(null),
          yJ = (0, pI.useRef)(!1);
        (0, pI.useEffect)((() => {
          var II;
          hJ && yJ.current && (yJ.current = !1, null === (II = KJ.current) || void 0 === II || II.focus())
        }), [hJ]);
        const cJ = (0, op.e)(),
          CJ = (0, pI.useRef)(null),
          FJ = (0, pI.useRef)(null);
        (0, pI.useEffect)((() => {
          tI && GI.b && (CJ.current = null)
        }), [tI]);
        const {
          worldPanelHud: NJ
        } = (0, Qi.o)(["worldPanelHud"]), bJ = (0, sp.f)(), WJ = II => {
          !tI || "qx" === II && YI && GI.b || (CJ.current = II, Mi.current = !0)
        };
        (0, mI.d)("OpenReportMenu", (() => {
          WJ("qx")
        })), (0, mI.d)("OpenStoreFromCodeEditor", (() => {
          WJ("store")
        })), (0, pI.useEffect)((() => {
          const II = CJ.current,
            JI = (0, tp.n)(bJ);
          null === II || "qx" === II && ("makeReport" === JI || "makeDiscordReport" === JI) || "store" === II && (GI.b ? bJ.some((II => "page" === II.kind)) : null !== (0, tp.r)(bJ)) || (CJ.current = null, bJ.every((II => "pause" === II.kind)) ? YI ? (FJ.current = Bi.current, rI.p.Mx("EditLobbyCode", {
            pos: QI
          })) : rI.p.Mx("EditCodeBlock", {
            pos: QI,
            canChangePos: lI.current
          }) : (0, Gi.x)())
        }), [bJ, YI, QI]), (0, pI.useEffect)((() => {
          if (tI) return () => {
            FJ.current = null
          }
        }), [tI]);
        const [GJ, jJ] = function() {
          const [II, JI] = (0, pI.useState)(mr);
          return (0, mI.d)("CodeEditorAiHelperShown", (II => {
            JI(II)
          })), [II, (0, pI.useCallback)((II => {
            mr = II, rI.p.Mx("CodeEditorAiHelperShown", II)
          }), [])]
        }(), [oJ, fJ] = (0, pI.useState)(null), [sJ, tJ] = (0, pI.useState)([]), [SJ, TJ] = (0, pI.useState)(0), [dJ, aJ] = (0, pI.useState)(0), [OJ, YJ] = (0, pI.useState)(""), RJ = (0, pI.useRef)(null), [UJ, lJ] = (0, pI.useState)(YI ? Up.f : null), vJ = YI || null !== QI, zJ = (0, PI.m)("canEditCode"), BJ = (0, PI.m)("canUseDevCreativeItems"), Ii = (0, Wi.o)("welcome"), Ji = (0, Wi.o)("docsOverview"), ii = Ji ? "docsOverview" : "welcome", ri = null !== Ji && void 0 !== Ji ? Ji : Ii, mi = !!zJ && ("docsButton" === ri || "hideDocsButton" === ri), Ei = (0, Wi.o)("aiHelperOverview"), gi = Ei ? "aiHelperOverview" : "welcome", wi = null !== Ei && void 0 !== Ei ? Ei : Ii, Mi = (0, pI.useRef)(!1), ui = (0, pI.useRef)(!1), xi = (0, pI.useRef)(null), [ki, ei] = (0, pI.useState)(""), [Pi, Li] = (0, pI.useState)(!1), [Xi, Hi] = (0, pI.useState)(null), qi = (0, MI.n)("connectedGame"), Zi = YI && zJ && "classic" === qi.gameNameWithVariation && !(0, KI.w)(qi.lobbyName), [Ki, ni] = (0, pI.useState)(null), [Ci, Fi] = (0, pI.useState)({
          [yI.g]: ""
        }), [Ni, Ai] = (0, pI.useState)(void 0), oi = `${qi.gameNameWithVariation}/${qi.lobbyName}`;
        (0, pI.useEffect)((() => {
          Ai(void 0)
        }), [oi]);
        const [fi, si] = (0, pI.useState)({
          assets: {},
          revision: 0
        }), ti = (0, pI.useRef)(fi), Ti = (0, pI.useCallback)((II => {
          var JI;
          II.revision < ti.current.revision || (ti.current = II, si(II), pJ(II.startupError ? `Schematics could not load: ${II.startupError}` : ""), null === (JI = ep.current) || void 0 === JI || JI.onLobbyFilesChanged({
            ...rp.current,
            ...(0, SI.j)(II.assets)
          }))
        }), []), [di, ai] = (0, pI.useState)(yI.g), [Oi, Yi] = (0, pI.useState)(null), [Ui, li] = (0, pI.useState)(null), vi = (0, pI.useRef)(!1), zi = (0, pI.useRef)(null), Bi = (0, pI.useRef)(di);
        Bi.current = di;
        const Ip = (0, pI.useRef)(Oi);
        Ip.current = Oi;
        const Jp = Oi ? null : Xi,
          ip = Jp && !Jp.engineLocked ? Jp.worldCodeEngine : null,
          pp = (0, pI.useRef)(Ui);
        pp.current = Ui;
        const rp = (0, pI.useRef)(Ci);
        rp.current = Ci;
        const mp = (0, pI.useRef)(null),
          Ep = (0, pI.useRef)(null),
          [gp, Mp] = (0, pI.useState)(!1),
          xp = (0, zI.n)(),
          kp = (0, pI.useRef)([]),
          ep = (0, pI.useRef)(null),
          Pp = (0, pI.useRef)(null),
          Dp = (0, pI.useRef)(null);

        function Lp(II) {
          JJ(II), clearTimeout(xi.current), xi.current = setTimeout((() => {
            JJ({
              message: null,
              type: null
            })
          }), 3e3)
        }
        const Xp = (0, pI.useCallback)((function() {
            let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            vi.current && zi.current && (gI.gameBridge.send("sendCodeCollab", {
              yp: cI.e.Leave,
              cp: (0, cI.B)(zi.current),
              Sg: !!II || null
            }), vi.current = !1, zi.current = null), ni(null)
          }), []),
          Hp = (0, pI.useCallback)((II => {
            const JI = {
              kind: "lobby",
              path: II
            };
            zi.current = JI, ai(II), RI.current = "", gI.gameBridge.send("sendCodeCollab", {
              yp: cI.e.Join,
              cp: (0, cI.B)(JI)
            }), vi.current = !0
          }), []),
          Zp = (0, pI.useCallback)((II => {
            var JI;
            const iI = null === (JI = Pp.current) || void 0 === JI ? void 0 : JI.collabState;
            return iI && "lobby" === iI.docKey.kind && iI.docKey.path === II && Bi.current === II ? Promise.resolve({
              doc: iI.doc,
              version: iI.version,
              clientID: iI.clientID,
              docKey: iI.docKey,
              httpConfig: iI.httpConfig
            }) : new Promise(((JI, iI) => {
              const pI = setTimeout((() => {
                  kp.current = kp.current.filter((II => II !== rI)), iI(new Error(`Timed out joining ${II}`))
                }), 15e3),
                rI = iI => {
                  "lobby" === iI.docKey.kind && iI.docKey.path === II && (clearTimeout(pI), kp.current = kp.current.filter((II => II !== rI)), JI(iI))
                };
              kp.current.push(rI), Bi.current !== II ? (Xp(!0), Hp(II)) : vi.current || Hp(II)
            }))
          }), [Hp, Xp]),
          Kp = (0, pI.useCallback)((async function(II, JI) {
            let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1e4;
            const pI = Date.now();
            let rI = II in rp.current;
            for (; rI !== JI;) {
              if (Date.now() - pI > iI) throw new Error(`Timed out waiting for lobby path ${II} present=${JI}`);
              await (0, BI.L)(50), rI = II in rp.current
            }
          }), []),
          cp = (0, pI.useCallback)((II => {
            const JI = rp.current,
              iI = yI.g in JI && yI.h in JI;
            if (!(0, nI.j)(II) || iI) {
              if (Bi.current === II) {
                var pI;
                const rI = iI && (0, nI.j)(II) ? II === yI.g ? yI.h : yI.g : null !== (pI = (0, nI.e)(JI)) && void 0 !== pI ? pI : yI.g;
                Ep.current = {
                  fromPath: II,
                  toPath: rI
                }, ai(rI)
              }
              gI.gameBridge.send("sendCodeCollab", {
                yp: cI.e.DeleteFile,
                cp: (0, cI.B)({
                  kind: "lobby",
                  path: Bi.current
                }),
                Tg: II
              })
            }
          }), []),
          np = (0, pI.useCallback)((II => {
            FJ.current = null, Yi(null), li(null), !YI || II === Bi.current && vi.current || (Xp(!0), Hp(II))
          }), [YI, Xp, Hp]),
          Cp = (0, pI.useCallback)(((II, JI) => {
            const iI = sI.i[II],
              pI = iI && JI in iI.files ? JI : "index.ts";
            if (II !== Ip.current || pI !== pp.current) {
              var rI;
              if (II !== Ip.current) null === (rI = ep.current) || void 0 === rI || rI.stopContinuousSync(), Xp(!0);
              Yi(II), li(pI)
            }
          }), [Xp]),
          Fp = (0, pI.useCallback)((II => {
            var JI;
            const iI = Bi.current,
              pI = rp.current[iI],
              rI = vi.current && !Ip.current && iI in II && void 0 !== pI ? {
                ...II,
                [iI]: pI
              } : II;
            Fi(rI);
            const mI = mp.current;
            if (mI && mI in II) mp.current = null, mI !== Bi.current && np(mI);
            else if (!(Bi.current in II) && vi.current && !Ip.current) {
              var EI;
              np(null !== (EI = (0, nI.e)(II)) && void 0 !== EI ? EI : yI.g)
            }
            null === (JI = ep.current) || void 0 === JI || JI.onLobbyFilesChanged({
              ...rI,
              ...(0, SI.j)(ti.current.assets)
            })
          }), [np]),
          Np = (0, pI.useCallback)((() => pr(Bi.current).then((async II => {
            if (!vi.current || !II.files) return null;
            Fp(II.files);
            const JI = await MJ({
              action: "state"
            });
            return Ti(JI), {
              ...II.files,
              ...(0, SI.j)(JI.assets)
            }
          })).catch((II => (console.error("[CodeCollab] Failed to fetch lobby files via HTTP", II), Lp({
            message: "Could not refresh the file list",
            type: "warning"
          }), null)))), [Fp, Ti]),
          bp = () => {
            dI()
          },
          Wp = tI && (0, vp.g)(bJ);
        Qp(Wp, bp), (0, pI.useEffect)((() => {
          if (pJ(""), !tI || !YI) return;
          let II = !1;
          return ti.current = {
            assets: {},
            revision: 0
          }, si(ti.current), MJ({
            action: "state"
          }).then((JI => {
            II || Ti(JI)
          })).catch((JI => {
            console.error("Could not load project schematics", JI), II || pJ("Could not load schematics. Reopen the Code Editor to retry.")
          })), () => {
            II = !0
          }
        }), [tI, YI, Ti]);
        const Op = (0, pI.useCallback)((function() {
            let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            zi.current && ("lobby" === zi.current.kind && qp.f.startRun(), gI.gameBridge.send("sendCodeCollab", {
              yp: cI.e.Submit,
              cp: (0, cI.B)(zi.current),
              ...II ? {
                Np: "keepOpen"
              } : {}
            }))
          }), []),
          Yp = function() {
            let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
            "exportButton" === Ii && ((0, Gi.c)("exportButton"), Mi.current = !0), (0, wI.h)(II), ui.current = !0, bp()
          },
          lp = (0, pI.useCallback)((() => {
            if (!zi.current || "lobby" !== zi.current.kind) return;
            const II = ki.trim();
            (0, CI.B)(II) ? (gI.gameBridge.send("sendCodeCollab", {
              yp: cI.e.ReloadAsVariation,
              cp: (0, cI.B)(zi.current),
              Np: II
            }), Li(!1)) : Lp({
              message: "Variation must be 1-32 characters: A-Z, a-z, 0-9, _, -",
              type: "warning"
            })
          }), [ki]),
          wr = (0, pI.useCallback)((II => {
            gI.gameBridge.send("sendCodeCollab", {
              yp: cI.e.SetEngine,
              cp: (0, cI.B)({
                kind: "lobby",
                path: Bi.current
              }),
              Np: II
            })
          }), []),
          Mr = (0, pI.useCallback)((II => {
            if (!Ip.current && zJ && (lI.current || YI)) {
              if (YI) {
                var JI;
                const iI = (0, nI.p)(rp.current, Bi.current),
                  pI = (0, FI.j)(II, iI);
                return RI.current = pI, Fi((II => ({
                  ...II,
                  [Bi.current]: pI
                }))), void(null === (JI = ep.current) || void 0 === JI || JI.onDocTextChanged(Bi.current, pI))
              }
              RI.current = II, YJ(II)
            }
          }), [zJ, YI]);
        (0, mI.d)("EditLobbyCode", (II => {
          var JI;
          let {
            pos: iI,
            source: pI
          } = II;
          LI.featureFlags.canSeePlayerWrittenText && YI && (Xp(), UI(iI), RI.current = "", Fi({
            [yI.g]: ""
          }), Hi(null), ai(yI.g), Yi(null), li(null), mp.current = null, Ep.current = null, null === (JI = ep.current) || void 0 === JI || JI.stopContinuousSync(), GI.b && (0, tp.h)(sp.b.stack(), EI.r.WORLD_CODE) || TI(), rr(pI, GI.b || "lobbyCodeEditor" === (0, tp.n)(sp.b.stack())), Hp(yI.g))
        })), (0, mI.d)("EditCodeBlock", (II => {
          let {
            pos: JI,
            canChangePos: iI,
            source: pI
          } = II;
          if (LI.featureFlags.canSeePlayerWrittenText && !YI)
            if (Xp(), null !== JI && (JI = [...JI]), UI(JI), lI.current = iI, null !== JI) {
              var rI;
              RI.current = "", YJ(""), TI(), rr(pI, "codeEditor" === (null === (rI = sp.b.topDialog()) || void 0 === rI ? void 0 : rI.menu));
              const II = {
                  kind: "codeBlock",
                  pos: JI
                },
                mI = (0, cI.B)(II);
              RJ.current !== mI && (RJ.current = mI, tJ([]), aJ(SJ)), lJ((0, Up.d)(mI, [JI[0], JI[1], JI[2]], !!iI)), zi.current = II, gI.gameBridge.send("sendCodeCollab", {
                yp: cI.e.Join,
                cp: (0, cI.B)(II)
              }), vi.current = !0
            } else tI && dI()
        })), (0, mI.d)("codeCollabRejoin", (II => {
          const JI = zi.current ? (0, cI.B)(zi.current) : null;
          JI && II.docKey === JI && (RI.current = II.doc, YI || YJ(II.doc), ni((JI => JI ? {
            ...JI,
            doc: II.doc,
            version: II.version,
            clientID: (0, fI.e)()
          } : JI)))
        })), (0, mI.d)("codeCollab", (II => {
          var JI;
          const iI = zi.current ? (0, cI.B)(zi.current) : null;
          if (II.type === cI.i.LobbyFilesChanged && YI) {
            if ("string" !== typeof II.files) return void Np();
            try {
              Fp(JSON.parse(II.files))
            } catch (wI) {
              console.error("[CodeCollab] Failed to parse lobby files", wI), Np()
            }
            return
          }
          if (II.type === cI.i.EngineSettings && YI) return void Hi(LJ(II.engineSettings));
          const pI = II.type === cI.i.Joined ? (0, cI.m)(II.docKey) : null,
            mI = YI && "lobby" === (null === (JI = zi.current) || void 0 === JI ? void 0 : JI.kind) && (0, nI.j)(zi.current.path) && "lobby" === (null === pI || void 0 === pI ? void 0 : pI.kind) && (0, nI.j)(pI.path);
          if (!iI || II.docKey === iI || mI)
            if (II.type !== cI.i.ForceClose) {
              if (tI)
                if (II.type === cI.i.Joined) {
                  var EI;
                  const MI = JSON.parse(II.peers),
                    kI = II.existingCursors ? JSON.parse(II.existingCursors) : [],
                    eI = (0, fI.e)(),
                    PI = wJ(),
                    {
                      gsUrl: DI,
                      gameNameWithVariation: LI,
                      lobbyName: XI
                    } = PI,
                    HI = null !== (EI = (0, cI.m)(II.docKey)) && void 0 !== EI ? EI : zi.current;
                  HI && (zi.current = HI, "lobby" === HI.kind && (ai(HI.path), Bi.current = HI.path));
                  const qI = HI || (YI ? {
                    kind: "lobby",
                    path: Bi.current
                  } : {
                    kind: "codeBlock",
                    pos: QI
                  });

                  function hI(JI) {
                    var iI, pI;
                    if (JI.schematicId && Ai(JI.schematicId), !vi.current) return;
                    const rI = null !== (iI = JI.code) && void 0 !== iI ? iI : "",
                      mI = null !== (pI = JI.collabVersion) && void 0 !== pI ? pI : 0;
                    RI.current = rI, YI || YJ(rI), YI && JI.files ? Fi(JI.files) : YI && Fi((II => ({
                      ...II,
                      [Bi.current]: rI
                    })));
                    const EI = {
                      doc: rI,
                      version: mI,
                      clientID: eI,
                      docKey: qI,
                      peers: MI,
                      editorCount: II.editorCount,
                      existingCursors: kI,
                      httpConfig: PI
                    };
                    if (ni(EI), "lobby" === qI.kind) {
                      var gI;
                      const II = {
                        doc: rI,
                        version: mI,
                        clientID: eI,
                        docKey: qI,
                        httpConfig: PI
                      };
                      for (const JI of [...kp.current]) JI(II);
                      null === (gI = ep.current) || void 0 === gI || gI.startWhenReady()
                    }
                    JI.canSeeCode ? (clearTimeout(xi.current), JJ({
                      message: null,
                      type: null
                    })) : function(II) {
                      clearTimeout(xi.current), JJ(II)
                    }(gr);
                    const wI = FJ.current;
                    FJ.current = null, YI && wI && JI.files && wI in JI.files && wI !== Bi.current && np(wI)
                  }
                  YI ? pr(Bi.current).then(hI).catch((II => {
                    console.error("[CodeCollab] Failed to fetch lobby code via HTTP", II), Xp()
                  })) : (0, xI.postJsonWithMetricsCookiesAndJsonResponse)(`${DI}/code/get-code-block`, uI.Sc["get-code-block"].toBuffer({
                    gameNameWithVariation: LI,
                    lobbyName: XI,
                    pos: QI
                  }), {
                    retries: 1
                  }).then(hI).catch((II => {
                    console.error("[CodeCollab] Failed to fetch code block via HTTP", II), Xp()
                  }))
                } else if (II.type === cI.i.Presence) {
                if (!iI) return;
                const ZI = JSON.parse(II.peers);
                ni((JI => JI ? {
                  ...JI,
                  peers: ZI,
                  editorCount: II.editorCount
                } : JI))
              }
            } else {
              var gI;
              if (!iI) return;
              tI && YI && "keptOpen" === II.updates && rI.p.Mx("CodeEditorKeepEdits");
              const KI = zi.current;
              vi.current = !1, zi.current = null, ni(null);
              if (!YI || "close" === II.updates) return (0, fp.g)(), void(tI && dI());
              if (!tI) return;
              const CI = rp.current,
                FI = Ep.current;
              Ep.current = null;
              const NI = "lobby" === (null === KI || void 0 === KI ? void 0 : KI.kind) && KI.path === (null === FI || void 0 === FI ? void 0 : FI.fromPath),
                AI = FI && (NI || FI.toPath in CI || (0, nI.j)(FI.toPath)) ? FI.toPath : Bi.current in CI ? Bi.current : null !== (gI = (0, nI.e)(CI)) && void 0 !== gI ? gI : yI.g;
              Hp(AI)
            }
        })), (0, mI.d)("WorldLinkedSchematic", (II => {
          Ai(II)
        })), (0, mI.d)("refetchCode", (() => {
          LI.featureFlags.canSeePlayerWrittenText && tI && vi.current && (zJ || (Xp(), YI ? rI.p.Mx("EditLobbyCode", {
            pos: QI
          }) : rI.p.Mx("EditCodeBlock", {
            pos: QI,
            canChangePos: lI.current
          })))
        }));
        const ur = (0, pI.useCallback)((() => {
            tI && (qJ(!1), window.open("/docs", "_blank", "popup=yes,width=1200,height=800"))
          }), [tI]),
          xr = (0, pI.useCallback)((() => {
            qJ(!1)
          }), []);
        (0, pI.useEffect)((() => {
          tI && zJ && ("docsButton" === ri && PJ ? (0, Gi.c)("docsButton") : ri && Gi.g.includes(ri) && !PJ && (qJ(!0), jJ(!1)))
        }), [tI, zJ, ri, PJ, jJ]);
        const kr = (0, pI.useCallback)((() => {
          jJ(!1)
        }), [jJ]);
        (0, pI.useEffect)((() => {
          tI && zJ && vJ && ("aiHelperButton" === wi && GJ ? (0, Gi.c)("aiHelperButton") : wi && Gi.b.includes(wi) && !GJ && (jJ(!0), qJ(!1)))
        }), [tI, zJ, vJ, wi, GJ, jJ]), (0, pI.useEffect)((() => {
          if (!Wp || !zJ) return;
          const II = YI ? "worldCode" : "codeBlock";
          return (0, Gi.A)(II, !0), () => {
            (0, Gi.A)(II, !1)
          }
        }), [Wp, zJ, YI]), (0, pI.useEffect)((() => {
          if (tI) return () => {
            Mi.current ? Mi.current = !1 : (0, Gi.x)()
          }
        }), [tI]), (0, pI.useEffect)((() => {
          (0, Gi.E)("exportButton", !!BJ)
        }), [BJ]);
        const {
          t: er
        } = (0, ZI.D)(), Pr = !GJ && SJ > dJ, Dr = Pr ? DI.Q : DI.H, Lr = (0, pI.useCallback)(((II, JI, iI) => {
          rI.p.Mx("CodeEditorGoToLine", {
            path: II,
            line: JI,
            column: iI
          }), YI && np(II)
        }), [YI, np]), Xr = (0, pI.useMemo)((() => YI ? qp.f : QI && Ap.forBlock(QI)), [YI, QI]), Hr = (0, pI.useCallback)((() => {
          const II = zi.current;
          "codeBlock" === (null === II || void 0 === II ? void 0 : II.kind) ? rI.p.Mx("codeCollabRun", {
            docKey: (0, cI.B)(II),
            runId: Ap.startRun(II.pos)
          }): Op(!0)
        }), [Op]), qr = !!zJ && (YI || !!lI.current), hr = hp({
          store: Xr,
          codeBlock: !YI,
          run: qr ? Hr : null,
          goToLine: Lr
        }), Zr = (0, pI.useCallback)((II => {
          Dp.current = II
        }), []), Kr = function(II, JI) {
          const [iI, rI] = (0, pI.useState)(null);
          return (0, pI.useEffect)((() => {
            if (!JI) return void rI(null);
            let iI = !1;
            return vI(II).then((II => {
              iI || rI(II)
            }), (II => {
              console.error("[CodeEditor] could not collect the imported plugins", II), iI || rI(null)
            })), () => {
              iI = !0
            }
          }), [II, JI]), iI
        }(Ci, tI);
        (0, pI.useEffect)((() => {
          Kr && Oi && !Kr.includes(Oi) && (Yi(null), li(null), YI && !vi.current && Hp(Bi.current))
        }), [Oi, Kr, YI, Hp]), Pp.current = {
          collabState: Ki,
          ensureJoinedPath: Zp,
          waitForLobbyPath: Kp,
          pullLobbyFiles: Np,
          t: er,
          canEditCode: !!zJ
        }, ep.current || (ep.current = new EJ({
          getLobbyFiles: () => ({
            ...rp.current,
            ...(0, SI.j)(ti.current.assets)
          }),
          deleteSchematic: async II => {
            const JI = await MJ({
              action: "remove",
              path: II,
              expectedRevision: ti.current.revision
            });
            Ti(JI)
          },
          getActivePath: () => Bi.current,
          getCollabSnapshot: () => {
            var II;
            if (Ip.current) return null;
            const JI = null === (II = Pp.current) || void 0 === II ? void 0 : II.collabState;
            return JI ? {
              doc: JI.doc,
              version: JI.version,
              clientID: JI.clientID,
              docKey: JI.docKey,
              httpConfig: JI.httpConfig
            } : null
          },
          replaceActiveDoc: (II, JI) => {
            var iI, pI;
            return null !== (iI = null === (pI = Dp.current) || void 0 === pI ? void 0 : pI.call(Dp, II, JI)) && void 0 !== iI && iI
          },
          ensureJoined: II => Pp.current.ensureJoinedPath(II),
          createFile: (II, JI) => {
            !1 !== (null === JI || void 0 === JI ? void 0 : JI.focus) && (mp.current = II), gI.gameBridge.send("sendCodeCollab", {
              yp: cI.e.CreateFile,
              cp: (0, cI.B)({
                kind: "lobby",
                path: Bi.current
              }),
              Tg: II
            })
          },
          renameFile: (II, JI) => {
            const iI = (0, cI.B)({
              kind: "lobby",
              path: Bi.current
            });
            Bi.current === II && (Ep.current = {
              fromPath: II,
              toPath: JI
            }, ai(JI)), gI.gameBridge.send("sendCodeCollab", {
              yp: cI.e.RenameFile,
              cp: iI,
              Tg: II,
              dg: JI
            })
          },
          deleteFile: II => {
            cp(II)
          },
          waitForLobbyPath: (II, JI, iI) => Pp.current.waitForLobbyPath(II, JI, iI),
          pullLobbyFiles: () => Pp.current.pullLobbyFiles(),
          setMessage: (II, JI) => {
            Lp({
              message: II,
              type: JI
            })
          },
          onUnlinked: () => {
            Mp(!1)
          },
          t: II => Pp.current.t(II),
          canEditCode: () => Pp.current.canEditCode,
          getStorageKey: () => {
            const {
              gameNameWithVariation: II,
              lobbyName: JI
            } = gI.gameBridge.latest("connectedGame");
            return (0, zI.f)(II, JI)
          }
        }));
        const yr = (0, pI.useCallback)((async II => {
            const JI = ep.current;
            if (!JI) return !1;
            try {
              return await JI.writeLobbyFiles(II)
            } catch (iI) {
              return console.error("World Code AI: couldn't write the change", iI), !1
            }
          }), []),
          cr = (0, pI.useCallback)((async II => {
            var JI, iI;
            const pI = null === (JI = II.find((II => II.path === yp.d))) || void 0 === JI ? void 0 : JI.text,
              rI = zi.current;
            return void 0 !== pI && "codeBlock" === (null === rI || void 0 === rI ? void 0 : rI.kind) && (!(null === (iI = Dp.current) || void 0 === iI || !iI.call(Dp, (0, cI.B)(rI), pI)) && (RI.current = pI, YJ(pI), !0))
          }), []),
          nr = (0, pI.useCallback)((async () => {
            try {
              var II, JI;
              const iI = await pr(yI.g);
              return !1 === iI.canSeeCode ? null : null !== (II = iI.files) && void 0 !== II ? II : {
                [yI.g]: null !== (JI = iI.code) && void 0 !== JI ? JI : ""
              }
            } catch (iI) {
              return console.error("World Code AI: couldn't read World Code for a code block", iI), null
            }
          }), []),
          Cr = (0, pI.useMemo)((() => ({
            [yp.d]: OJ
          })), [OJ]),
          Fr = (0, pI.useCallback)(((II, JI) => {
            rI.p.Mx("CodeEditorGoToLine", {
              path: yp.d,
              line: JI
            })
          }), []);
        (0, pI.useEffect)((() => {
          GJ && tI && aJ(SJ)
        }), [GJ, tI, SJ]);
        const Nr = (0, pI.useCallback)((() => {
            var II, JI;
            Op();
            const iI = (0, LI.isTouchscreen)() ? "open World Code again" : `press ${null!==(II=null===(JI=XI.B.OpenCodeEditor)||void 0===JI?void 0:JI[0])&&void 0!==II?II:"F8"}`,
              pI = YI ? `\ud83e\udd16 Try out your change, then ${iI} to tell the AI Helper how it went.` : "\ud83e\udd16 Click the code block to try your change, then open it again to tell the AI Helper how it went.";
            rI.p.Mx("chat", {
              content: [{
                str: pI,
                style: {
                  color: NI.D.cyanUiText
                }
              }]
            })
          }), [Op, YI]),
          Ar = (0, pI.useCallback)((II => {
            const JI = QI,
              iI = lI.current;
            YI || !JI || gI.gameBridge.lookup("codeBlockClickable", JI) ? (0, fp.h)(II, {
              submit: () => {
                Op(), rI.p.Mx("chat", {
                  content: [{
                    str: "\ud83e\udd16 Testing your change. The AI Helper comes back in a moment.",
                    style: {
                      color: NI.D.cyanUiText
                    }
                  }]
                }), !YI && JI && setTimeout((() => {
                  gI.gameBridge.send("clickCodeBlock", JI)
                }), 1e3)
              },
              reopen: () => {
                (0, Di.v)() || (YI ? rI.p.Mx("EditLobbyCode", {
                  pos: JI
                }) : rI.p.Mx("EditCodeBlock", {
                  pos: JI,
                  canChangePos: iI
                }))
              }
            }) : Nr()
          }), [Op, YI, QI, Nr]),
          Vr = (0, pI.useCallback)((() => {
            jJ(!1)
          }), [jJ]),
          br = (0, pI.useRef)(bp);
        br.current = bp;
        const Wr = (0, pI.useCallback)((function(II) {
            let JI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            rI.p.Mx("WorldCodeAiDraft", {
              text: II,
              send: JI
            }), GI.b || br.current(), rI.p.Mx("EditLobbyCode", {
              pos: QI
            })
          }), [QI]),
          Gr = (0, pI.useCallback)((II => {
            (!GI.b || II.codeBlock && !YI) && br.current(), II.codeBlock ? rI.p.Mx("EditCodeBlock", {
              pos: [...II.pos],
              canChangePos: II.canChangePos
            }) : rI.p.Mx("EditLobbyCode", {
              pos: QI
            })
          }), [QI, YI]);
        (0, mI.d)("WorldCodeAiDraft", (II => {
          YI && (fJ(II), jJ(!0))
        }));
        const jr = !!zJ && !!ri && Gi.g.includes(ri),
          or = !!zJ && !!wi && Gi.b.includes(wi);
        (0, pI.useEffect)((() => {
          tI && GJ && vJ && !jr && qJ(!1)
        }), [tI, GJ, vJ, jr]);
        const fr = (0, pI.useCallback)((() => {
            jJ(!1), qJ(!1)
          }), [jJ]),
          {
            Qx: sr,
            setWorld: tr,
            toggleWorld: Sr
          } = function(II) {
            let {
              showAi: JI,
              showDocs: iI,
              showChat: rI,
              showConsole: mI,
              hideOtherRightPanels: EI
            } = II;
            const [gI, wI] = (0, pI.useState)("hidden"), MI = (0, pI.useRef)(null), uI = (0, pI.useCallback)((() => {
              MI.current = null, wI((II => "hidden" === II ? II : (0, AJ.f)() ? "hidden" : "shown"))
            }), []);
            (0, pI.useEffect)((() => {
              (JI || iI) && uI()
            }), [JI, iI, uI]), (0, pI.useEffect)((() => {
              rI && uI()
            }), [rI, uI]), (0, pI.useEffect)((() => {
              mI && uI()
            }), [mI, uI]);
            const xI = "hidden" !== gI && (0, AJ.f)();
            (0, pI.useLayoutEffect)((() => {
              if (xI) {
                const II = document.activeElement;
                II instanceof HTMLElement && II.closest(".cm-content") && (MI.current = II, II.blur())
              } else {
                var II;
                null === (II = MI.current) || void 0 === II || II.focus(), MI.current = null
              }
            }), [xI]);
            const kI = (0, pI.useCallback)((() => {
              "hidden" === gI ? (wI("shown"), (0, AJ.f)() && EI()) : wI("hidden")
            }), [gI, EI]);
            return {
              Qx: gI,
              setWorld: wI,
              toggleWorld: kI
            }
          }({
            showAi: GJ,
            showDocs: PJ,
            showChat: hJ,
            showConsole: hr.shown,
            hideOtherRightPanels: fr
          }),
          Tr = (0, pI.useCallback)((() => {
            tr("hidden")
          }), [tr]),
          dr = (0, pI.useCallback)((() => {
            ZJ(!1)
          }), []),
          ar = GJ && null !== UJ && vJ,
          Or = (0, pI.useCallback)((() => {
            fJ(null)
          }), []),
          [Yr, Rr] = (0, pI.useState)(null);
        (0, mI.d)("WorldCodeAiSelection", (II => {
          tI && (Rr(II), jJ(!0), qJ(!1))
        }));
        const Qr = (0, pI.useCallback)((() => {
          Rr(null)
        }), []);
        (0, pI.useEffect)((() => qp.f.subscribeErrors((II => {
          let {
            text: JI
          } = II;
          (YI || null !== RJ.current) && (tJ((II => [...II, JI].slice(-10))), TJ((II => II + 1)), (0, fp.d)(JI))
        }))), [YI]), (0, pI.useEffect)((() => {
          if (!tI || !YI || !xp) return;
          let II = !1;
          return (async (JI, iI) => {
            const pI = await (null === (JI = ep.current) || void 0 === JI ? void 0 : JI.tryRestoreHandle());
            !II && pI && (Mp(!0), null === (iI = ep.current) || void 0 === iI || iI.startWhenReady())
          })(), () => {
            II = !0
          }
        }), [tI, YI, xp]), (0, pI.useEffect)((() => {
          var II;
          tI || (null === (II = ep.current) || void 0 === II || II.stopContinuousSync(), Xp(!1), ui.current && (ui.current = !1, gI.gameBridge.send("sendChatMessage", {
            ME: "//export",
            channelName: null
          })))
        }), [tI, Xp]);
        const Ur = (0, pI.useCallback)((async () => {
            if (xp && ep.current) try {
              if (!await ep.current.linkFolder()) return;
              Mp(!0), await ep.current.startWhenReady()
            } catch (II) {
              console.error("[WorldCodeDirectorySync] Link failed", II), Lp({
                message: er("codeEditor:directorySyncError"),
                type: "warning"
              })
            }
          }), [xp, er]),
          lr = (0, pI.useCallback)((async () => {
            ep.current && await ep.current.unlinkFolder()
          }), []),
          vr = (0, pI.useCallback)((() => {
            xp ? gp ? lr() : Ur() : bI.NotificationProvider.showAlertPopup({
              title: "codeEditor:directorySyncUnsupported",
              subtitle: "codeEditor:directorySyncUnsupportedBody",
              confirmText: "general:ok",
              middleScreenPopupContainerClassName: aI.c
            })
          }), [xp, gp, Ur, lr]),
          zr = {
            chat: hJ && cJ,
            console: hr.shown,
            worldView: "hidden" !== sr,
            docs: PJ,
            ai: ar
          },
          Br = yi(VJ.filter((II => zr[II]))),
          Im = II => Br.includes(II),
          Jm = Im("worldView") && !(YI && GI.b && null !== (0, tp.A)(bJ)),
          im = II => zr[II] && !Im(II),
          pm = (II, JI) => () => {
            im(II) ? QJ(II) : JI()
          },
          rm = jr && im("docs") ? "docs" : or && im("ai") && "ai";
        (0, pI.useEffect)((() => {
          rm && QJ(rm)
        }), [rm]);
        const mm = (0, jI.jsx)(wp, {
            shown: sr,
            inView: Jm,
            setShown: tr,
            canInsertCode: !!zJ && !Oi,
            unlock: YI && GI.b ? dp : ap
          }),
          Em = (0, jI.jsx)(pI.Suspense, {
            fallback: (0, jI.jsx)("div", {
              className: "DocsPanel",
              children: (0, jI.jsx)(HI.d, {})
            }),
            children: (0, jI.jsx)(Bp, {
              popOutDocs: ur,
              hideDocs: xr,
              tutorialEnabled: !!zJ
            })
          }),
          gm = ar && (0, jI.jsx)(pI.Suspense, {
            fallback: (0, jI.jsx)("div", {
              className: "CodeEditorPanelLoading",
              children: (0, jI.jsx)(HI.d, {})
            }),
            children: (0, jI.jsx)(Ir, {
              target: UJ,
              chatKey: `${qi.gameNameWithVariation}/${qi.lobbyName}/aiHelper`,
              historyKey: `${qi.gameNameWithVariation}/${qi.lobbyName}/${UJ.key}`,
              schematicId: Ni,
              files: UJ.codeBlock ? Cr : Ci,
              activePath: UJ.codeBlock ? yp.d : di,
              canEdit: !!zJ && (UJ.codeBlock ? !!lI.current : !Oi),
              isLoaded: null !== Ki,
              errors: sJ,
              errorCount: SJ,
              applyFiles: UJ.codeBlock ? cr : yr,
              submit: Nr,
              testRun: Ar,
              close: Vr,
              goToLine: UJ.codeBlock ? Fr : Lr,
              openWorldCode: UJ.codeBlock ? Wr : void 0,
              readWorldCode: UJ.codeBlock ? nr : void 0,
              viewChunk: Jr,
              viewGameState: ir,
              openTarget: zJ ? Gr : void 0,
              draft: oJ,
              onDraftUsed: Or,
              selection: Yr,
              onSelectionUsed: Qr
            }, UJ.key)
          }),
          wm = YI && "hidden" !== sr,
          Mm = {
            CodeEditorLight: uJ,
            WorldShown: Jm,
            WorldTouchControl: "touchControls" === NJ,
            ButtonsWrapUpright: GI.b
          },
          um = (0, jI.jsxs)(jI.Fragment, {
            children: [(0, jI.jsx)(bi.g, {
              tooltipInner: er(BJ ? "codeEditor:exportTooltip" : "codeEditor:exportOwnerOnly"),
              delayShow: BJ ? void 0 : 0,
              hideTooltip: "exportButton" === Ii,
              children: (0, jI.jsx)(Wi.l, {
                tutorial: "welcome",
                step: "exportButton",
                text: er("codeEditor:tutorialExport"),
                enabled: !!zJ,
                children: (0, jI.jsx)(DI.p, {
                  className: "CodeEditorButton",
                  disabled: !BJ,
                  onClick: () => {
                    Yp()
                  },
                  padDestructive: !0,
                  children: er("codeEditor:exportWorld")
                })
              })
            }), BJ && Date.now() < Date.UTC(2027, 0, 1) && (0, jI.jsx)(Si, {
              onExport: Yp
            }), (0, jI.jsx)(Vp, {
              Qx: sr,
              setWorld: tr,
              toggleWorld: Sr,
              aiShown: ar,
              closeAi: Vr
            })]
          }),
          xm = zJ && (0, jI.jsx)(bi.g, {
            tooltipInner: er("codeEditor:helpTooltip"),
            hideTooltip: "helpButton" === Ii,
            children: (0, jI.jsx)(Wi.l, {
              tutorial: "welcome",
              step: "helpButton",
              text: er("codeEditor:tutorialHelpButton"),
              placement: "bottom",
              children: (0, jI.jsx)(DI.g, {
                className: "CodeEditorHelpButton",
                ariaLabel: er("codeEditor:helpTooltip"),
                onClick: () => {
                  (0, Gi.c)("helpButton"), bI.NotificationProvider.showCustomPopup({
                    body: II => (0, jI.jsx)(ji, {
                      close: II
                    }),
                    unlockPointerKey: "codeEditorTutorials",
                    middleScreenPopupContainerClassName: aI.c
                  })
                },
                children: (0, jI.jsx)("div", {
                  className: "CodeEditorHelpButtonInner",
                  children: (0, jI.jsx)(AI.d, {
                    name: "circle-question"
                  })
                })
              })
            })
          }),
          km = (0, jI.jsxs)(jI.Fragment, {
            children: [(0, jI.jsx)(Wi.e, {
              tutorial: "welcome",
              step: "codeBlockIntro",
              text: er("codeEditor:tutorialCodeBlockIntro"),
              enabled: !!zJ && !YI
            }), (0, jI.jsx)(Wi.e, {
              tutorial: "welcome",
              step: "worldCodeIntro",
              text: (0, jI.jsxs)(jI.Fragment, {
                children: [(0, jI.jsx)("p", {
                  children: er("codeEditor:tutorialWorldCodeWelcome")
                }), (0, jI.jsxs)("ul", {
                  className: "TutorialStepList",
                  children: [(0, jI.jsx)("li", {
                    children: er("codeEditor:tutorialWorldCodeUseSetUp")
                  }), (0, jI.jsx)("li", {
                    children: er("codeEditor:tutorialWorldCodeUseReact")
                  }), (0, jI.jsx)("li", {
                    children: er("codeEditor:tutorialWorldCodeUseRun")
                  })]
                })]
              }),
              enabled: !!zJ && YI
            }), (0, jI.jsx)(oI, {
              peers: null !== (JI = null === Ki || void 0 === Ki ? void 0 : Ki.peers) && void 0 !== JI ? JI : []
            }), (0, jI.jsxs)("div", {
              className: hI()("CodeEditorMainArea", {
                WorldCovers: Jm && "expanded" === sr,
                WorldCoversWhenNarrow: Jm && "shown" === sr
              }),
              children: [(0, jI.jsxs)(ci, {
                panels: {
                  chat: zr.chat && {
                    content: (0, jI.jsx)(Ri, {
                      inputRef: KJ
                    }),
                    close: dr
                  },
                  console: zr.console && {
                    content: hr.render(),
                    close: hr.close
                  },
                  worldView: zr.worldView && {
                    content: mm,
                    close: Tr
                  },
                  docs: zr.docs && {
                    content: Em,
                    close: jr ? void 0 : xr
                  },
                  ai: zr.ai && {
                    content: gm,
                    close: or ? void 0 : Vr
                  }
                },
                worldExpanded: "expanded" === sr,
                children: [YI && (0, jI.jsx)(OI, {
                  schematics: fi.assets,
                  onManageSchematic: II => {
                    zJ && bI.NotificationProvider.showCustomPopup({
                      body: JI => (0, jI.jsx)(DJ, {
                        initialPath: II,
                        onChanged: Ti,
                        onClose: JI
                      }),
                      unlockPointerKey: "worldCodeSchematics",
                      middleScreenPopupContainerClassName: aI.c
                    })
                  },
                  files: Ci,
                  activePath: di,
                  canEdit: !!zJ,
                  directoryLinked: gp,
                  pluginNames: null !== Kr && void 0 !== Kr ? Kr : Er,
                  activePluginName: Oi,
                  activePluginFile: Ui,
                  onSelect: np,
                  onSelectPlugin: Cp,
                  onToggleDirectorySync: vr,
                  onCreate: II => {
                    mp.current = II, gI.gameBridge.send("sendCodeCollab", {
                      yp: cI.e.CreateFile,
                      cp: (0, cI.B)({
                        kind: "lobby",
                        path: Bi.current
                      }),
                      Tg: II
                    })
                  },
                  onRename: (II, JI) => {
                    Bi.current === II && (Ep.current = {
                      fromPath: II,
                      toPath: JI
                    }, ai(JI)), gI.gameBridge.send("sendCodeCollab", {
                      yp: cI.e.RenameFile,
                      cp: (0, cI.B)({
                        kind: "lobby",
                        path: Bi.current
                      }),
                      Tg: II,
                      dg: JI
                    })
                  },
                  onRenameFolder: (II, JI) => {
                    const [iI] = (0, nI.n)([Bi.current], II, JI);
                    iI && (Ep.current = {
                      fromPath: iI[0],
                      toPath: iI[1]
                    }, ai(iI[1])), gI.gameBridge.send("sendCodeCollab", {
                      yp: cI.e.RenameFolder,
                      cp: (0, cI.B)({
                        kind: "lobby",
                        path: Bi.current
                      }),
                      Tg: II,
                      dg: JI
                    })
                  },
                  onDelete: cp
                }), (0, jI.jsx)(pI.Suspense, {
                  fallback: (0, jI.jsx)("div", {
                    className: "CodeEditorContent",
                    children: (0, jI.jsx)(HI.d, {})
                  }),
                  children: (0, jI.jsx)(zp, {
                    isLobbyCode: YI,
                    code: Ki ? Ki.doc : RI.current,
                    files: YI ? Ci : void 0,
                    activePath: YI ? di : void 0,
                    pluginName: Oi,
                    pluginFile: Ui,
                    pluginSource: Oi && Ui ? null === (iI = sI.i[Oi]) || void 0 === iI ? void 0 : iI.files[Ui] : void 0,
                    onChange: Mr,
                    canEditCode: zJ,
                    setTemporaryMessage: Lp,
                    onEscape: Rp,
                    showTooltips: mJ,
                    lightMode: uJ,
                    collabState: Ki,
                    setActiveDocReplacer: Zr,
                    showAiHints: vJ && kJ,
                    canAiChangeCode: qr,
                    consoleStore: Xr,
                    onRemoteDocChange: II => {
                      var JI;
                      (RI.current = II, YI) ? (Fi((JI => ({
                        ...JI,
                        [Bi.current]: II
                      }))), null === (JI = ep.current) || void 0 === JI || JI.onDocTextChanged(Bi.current, II)) : YJ(II)
                    }
                  })
                })]
              }), (0, jI.jsx)("div", {
                className: hI()("CodeEditorMessage", {
                  CodeEditorMessageHidden: !rJ.message,
                  CodeEditorMessageSuccess: "success" === rJ.type
                }),
                children: rJ.message && (0, jI.jsx)(kI.d, {
                  level: 2,
                  className: "CodeEditorMessageText",
                  children: rJ.message
                })
              })]
            }), !YI && zJ && lI.current && (0, jI.jsx)(XJ, {
              length: OJ.length
            }), YI && zJ && !Oi && (0, jI.jsx)(XJ, {
              length: null !== (qI = null === (WI = Ci[di]) || void 0 === WI ? void 0 : WI.length) && void 0 !== qI ? qI : 0,
              worldCodeOtherFilesLength: (0, nI.p)(Ci, di)
            }), (null === Jp || void 0 === Jp ? void 0 : Jp.fallback) && (0, jI.jsx)(HJ, {
              fallback: Jp.fallback,
              onGoToLine: Lr
            }), (0, jI.jsxs)("div", {
              className: "CodeEditorButtons",
              "data-pad-hint-bar-avoid": !0,
              children: [(0, jI.jsx)(bi.g, {
                tooltipInner: er(uJ ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                placement: "top",
                children: (0, jI.jsx)(DI.g, {
                  className: "CodeEditorButton CodeEditorThemeButton",
                  ariaLabel: er(uJ ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                  onClick: () => {
                    xJ(!uJ)
                  },
                  children: (0, jI.jsx)(AI.d, {
                    name: uJ ? "moon" : "sun-bright"
                  })
                })
              }), (0, jI.jsx)(bi.g, {
                tooltipInner: er(wm ? "codeEditorWorld:submitCodeTooltip" : "codeEditor:submitCodeTooltip"),
                placement: "top",
                children: (0, jI.jsx)(DI.p, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    Op(wm), wm && QJ("worldView")
                  },
                  padDefaultFocus: !0,
                  children: er("codeEditor:submitCode")
                })
              }), (0, jI.jsxs)(Gp, {
                forceOpen: mi,
                children: [(0, jI.jsx)(Wi.l, {
                  tutorial: ii,
                  step: PJ ? "hideDocsButton" : "docsButton",
                  text: er(PJ ? "codeEditor:tutorialHideDocs" : "codeEditor:tutorialDocs"),
                  enabled: !!zJ,
                  placement: "top",
                  waitForClick: !0,
                  onPrevious: PJ && "welcome" === ii ? xr : void 0,
                  children: (0, jI.jsx)(jp, {
                    id: "docs",
                    shown: Im("docs"),
                    toggle: pm("docs", (() => {
                      (0, Gi.c)(PJ ? "hideDocsButton" : "docsButton"), qJ(!PJ), jJ(!1)
                    }))
                  })
                }), cJ && (0, jI.jsx)(jp, {
                  id: "chat",
                  shown: Im("chat"),
                  toggle: pm("chat", (() => {
                    yJ.current = !hJ, ZJ(!hJ)
                  }))
                }), Xr && (0, jI.jsx)(jp, {
                  id: "console",
                  shown: Im("console"),
                  toggle: pm("console", hr.toggle)
                }), (0, jI.jsx)(jp, {
                  id: "worldView",
                  className: "CodeEditorWorldEntry",
                  shown: Jm,
                  toggle: pm("worldView", Sr)
                })]
              }), vJ && (0, jI.jsx)(Wi.l, {
                tutorial: gi,
                step: GJ ? "hideAiHelperButton" : "aiHelperButton",
                text: er(GJ ? "codeEditorAiTutorial:hideAiHelperButton" : "welcome" === gi ? "codeEditorAiTutorial:welcomeAiHelperButton" : "codeEditorAiTutorial:aiHelperButton"),
                enabled: !!zJ,
                placement: "top",
                waitForClick: !0,
                onPrevious: GJ && "welcome" === gi ? kr : void 0,
                children: (0, jI.jsx)(Dr, {
                  className: "CodeEditorButton",
                  onClick: pm("ai", (() => {
                    (0, Gi.c)(GJ ? "hideAiHelperButton" : "aiHelperButton"), jJ(!GJ), qJ(!1)
                  })),
                  children: GJ && !im("ai") ? "Hide AI Helper" : Pr ? "Fix error with AI" : "AI Helper"
                })
              }), (0, jI.jsx)(bi.g, {
                tooltipInner: er("codeEditor:formatCodeTooltip"),
                placement: "top",
                children: (0, jI.jsx)(DI.g, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    rI.p.Mx("FormatCode")
                  },
                  children: er("codeEditor:formatCode")
                })
              }), (0, jI.jsx)(bi.g, {
                tooltipInner: er("codeEditor:copyCodeTooltip"),
                placement: "top",
                children: (0, jI.jsx)(DI.g, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    navigator.clipboard.writeText(RI.current).then((() => {
                      Lp({
                        message: "Successfully copied code to clipboard",
                        type: "success"
                      })
                    })).catch((() => {
                      Lp({
                        message: "Failed to copy code to clipboard",
                        type: "warning"
                      })
                    }))
                  },
                  children: er("codeEditor:copyCode")
                })
              }), (0, jI.jsx)(bi.g, {
                tooltipInner: er(mJ ? "codeEditor:hideTooltipsTooltip" : "codeEditor:showTooltipsTooltip"),
                placement: "top",
                children: (0, jI.jsx)(DI.g, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    gJ(!mJ)
                  },
                  children: er(mJ ? "codeEditor:hideTooltips" : "codeEditor:showTooltips")
                })
              }), !YI && (0, jI.jsx)(bi.g, {
                tooltipInner: er("codeEditor:worldCodeTooltip"),
                placement: "top",
                hideTooltip: "worldCodeButton" === Ii,
                children: (0, jI.jsx)(Wi.l, {
                  tutorial: "welcome",
                  step: "worldCodeButton",
                  text: er("codeEditor:tutorialWorldCodeButton"),
                  enabled: !!zJ,
                  placement: "top",
                  waitForClick: !0,
                  children: (0, jI.jsx)(DI.H, {
                    className: "CodeEditorButton",
                    onClick: () => {
                      "worldCodeButton" === Ii && ((0, Gi.c)("worldCodeButton"), Mi.current = !0), GI.b || bp(), rI.p.Mx("EditLobbyCode", {
                        pos: QI
                      })
                    },
                    children: er("codeEditor:worldCode")
                  })
                })
              }), (YI || ip || vJ) && (0, jI.jsx)(bi.g, {
                tooltipInner: er("codeEditor:moreOptionsTooltip"),
                placement: "top",
                children: (0, jI.jsx)(DI.g, {
                  className: "CodeEditorButton CodeEditorMoreButton",
                  onClick: () => {
                    Li(!0)
                  },
                  children: (0, jI.jsx)(AI.d, {
                    name: "ellipsis"
                  })
                })
              })]
            }), Pi && (0, jI.jsx)(VI.c, {
              middleScreenPopupContainerClassName: "CodeEditorMoreOptionsPopup",
              close: () => {
                Li(!1)
              },
              body: (0, jI.jsx)(Vi, {
                engine: ip,
                onSetEngine: wr,
                aiHints: vJ ? {
                  shown: kJ,
                  setShown: eJ
                } : null,
                isWorldCode: YI,
                variation: Zi ? {
                  name: ki,
                  setName: ei,
                  reload: lp
                } : null
              })
            })]
          });
        return YI && GI.b ? tI && (0, jI.jsxs)(Sp.e, {
          className: hI()("CodeEditorBg", Mm),
          bleed: !0,
          "data-taps-while-playing": "",
          children: [(0, jI.jsx)(Tp.e, {
            children: (0, jI.jsxs)("div", {
              className: "CodeEditorBarControls",
              children: [um, xm]
            })
          }), km]
        }) : (0, jI.jsxs)(eI.c, {
          className: hI()("CodeEditorBg", Mm),
          close: bp,
          escDoesExit: !1,
          show: tI,
          togglePointerLock: !1,
          tapsWhilePlaying: !0,
          globallyUniqueKey: YI ? "LobbyCodeEditor" : "CodeBlockEditor",
          children: [(0, jI.jsx)("div", {
            className: "CodeEditorTitle",
            children: YI ? "World Code" : "Code Block"
          }), (0, jI.jsxs)("div", {
            className: "CodeEditorTopBar",
            children: [(0, jI.jsx)("div", {
              className: "CodeEditorTopLeft",
              children: um
            }), (0, jI.jsxs)("div", {
              className: "CodeEditorTopRight",
              children: [xm, (0, jI.jsx)(bi.g, {
                tooltipInner: er("codeEditor:closeTooltip"),
                children: (0, jI.jsx)("div", {
                  className: "CodeEditorCloseButtonClickZone",
                  onClick: () => {
                    bp()
                  },
                  children: (0, jI.jsx)(DI.l, {
                    className: "CodeEditorCloseButton"
                  })
                })
              })]
            })]
          }), km]
        })
      }))
  },
  42684: (II, JI, iI) => {
    iI.d(JI, {
      d: () => xI,
      f: () => uI
    });
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(2008),
      gI = iI(1453);
    const wI = 200,
      MI = 160;

    function uI() {
      return window.matchMedia("(max-width: 900px)").matches
    }

    function xI(II) {
      let {
        side: JI,
        defaultSize: iI,
        covers: rI,
        onClose: uI,
        className: xI,
        children: kI
      } = II;
      const eI = (0, pI.useRef)(null),
        [PI, DI] = (0, pI.useState)(null),
        [LI, XI] = (0, pI.useState)(iI);
      LI !== iI && (XI(iI), DI(null));
      const HI = (0, pI.useRef)(null),
        qI = "top" === JI || "bottom" === JI,
        hI = II => qI ? II.clientY : II.clientX,
        ZI = () => {
          HI.current = null
        };
      return (0, gI.jsxs)("div", {
        ref: eI,
        className: mI()("ResizableSidePanel", JI && `ResizableSidePanel-${JI}`, xI, {
          Covers: "always" === rI,
          CoversWhenNarrow: "narrow" === rI,
          Dragged: null !== PI
        }),
        style: {
          [qI ? "height" : "width"]: null !== PI && void 0 !== PI ? PI : iI
        },
        children: [kI, JI && (0, gI.jsx)("div", {
          className: "ResizableSidePanelHandle",
          role: "separator",
          "aria-orientation": qI ? "horizontal" : "vertical",
          onPointerDown: II => {
            if (0 !== II.button) return;
            II.preventDefault();
            const JI = eI.current,
              iI = Array.from(JI.parentElement.children).reduce(((II, iI) => {
                const pI = getComputedStyle(iI);
                if (iI === JI || "0" === pI.flexGrow) return II;
                const rI = qI ? pI.minHeight : pI.minWidth,
                  mI = parseFloat(rI);
                "auto" === rI || rI.endsWith("px") || console.warn(`ResizableSidePanel: a neighbour's minimum ${rI} isn't a length, so it may be squeezed`);
                const EI = Math.max(MI, mI || 0);
                return II + Math.max(0, (II => qI ? II.clientHeight : II.clientWidth)(iI) - EI)
              }), 0),
              pI = qI ? JI.offsetHeight : JI.offsetWidth,
              rI = Math.min(wI, pI),
              mI = Math.max(rI, pI + iI);
            HI.current = {
              start: hI(II),
              startSize: pI,
              minSize: rI,
              maxSize: mI
            }, II.currentTarget.setPointerCapture(II.pointerId)
          },
          onPointerMove: II => {
            const iI = HI.current;
            if (!iI) return;
            const pI = "right" === JI || "bottom" === JI ? iI.start - hI(II) : hI(II) - iI.start;
            DI(Math.min(iI.maxSize, Math.max(iI.minSize, iI.startSize + pI)))
          },
          onPointerUp: ZI,
          onPointerCancel: ZI,
          onLostPointerCapture: ZI
        }), uI && (0, gI.jsx)(EI.l, {
          className: "ResizableSidePanelClose",
          onClick: uI
        })]
      })
    }
  },
  42693: (II, JI, iI) => {
    iI.d(JI, {
      c: () => rI
    });
    var pI = iI(42614);

    function rI(II, JI) {
      var iI;
      const pI = mI(II, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]),
        rI = null === (iI = /^([\w$.]+) (?:needs|couldn't|didn't|isn't a function)/.exec(pI)) || void 0 === iI ? void 0 : iI[1],
        EI = rI && void 0 !== JI ? function(II, JI) {
          const iI = JI.replace(/[$.]/g, "\\$&"),
            pI = new RegExp(`(^|[^\\w$.])${iI}\\s*\\(`),
            rI = II.split("\n").flatMap(((II, JI) => pI.test(II) ? [JI + 1] : []));
          return 1 === rI.length ? rI[0] : void 0
        }(JI, rI) : void 0;
      return EI ? {
        text: mI(II, !1),
        line: EI
      } : {
        text: pI
      }
    }

    function mI(II, JI) {
      const iI = II.replace(pI.h, ""),
        [rI, ...mI] = iI.split("\n"),
        {
          when: EI,
          rest: gI
        } = function(II) {
          const JI = /^Error in world code init:\s*/.exec(II);
          if (JI) return {
            when: "when your world started",
            rest: II.slice(JI[0].length)
          };
          const iI = /^World code (?:error|could not start):\s*/.exec(II);
          if (iI) return {
            when: "",
            rest: II.slice(iI[0].length)
          };
          const pI = /^World code (\w+):\s*/.exec(II);
          return pI ? {
            when: `in ${pI[1]}`,
            rest: II.slice(pI[0].length)
          } : {
            when: "",
            rest: II
          }
        }(rI.trim()),
        wI = EI && JI ? ` ${EI}` : "",
        MI = /(?:ApiError:\s*)?(\w+) didn't work/.exec(gI);
      if (MI) {
        var uI, xI, kI, eI, PI;
        const II = /^Invalid argument #(\d+)(?:\s*\(([^)]*)\))?:?\s*(.*)$/.exec(null !== (uI = null === (xI = mI[0]) || void 0 === xI ? void 0 : xI.trim()) && void 0 !== uI ? uI : ""),
          JI = null === (kI = /^Expected(?: type)?:?\s*(.*)$/.exec(null !== (eI = null === (PI = mI[1]) || void 0 === PI ? void 0 : PI.trim()) && void 0 !== eI ? eI : "")) || void 0 === kI ? void 0 : kI[1],
          iI = JI ? function(II) {
            const JI = II.split(/\s+or\s+/)[0].trim();
            return /^(a|an|the)\s/i.test(JI) || !/^[a-z]/i.test(JI) ? JI : `${/^[aeiou]/i.test(JI)?"an":"a"} ${JI}`
          }(JI) : void 0;
        return iI && null !== II && void 0 !== II && II[3] ? `api.${MI[1]} needs ${iI}, but it got ${II[3]}${wI}.` : II ? `api.${MI[1]} couldn't use its ${DI=Number(II[1]),1===DI?"first":2===DI?"second":3===DI?"third":4===DI?"fourth":`#${DI}`} argument${wI}.${iI?` It needs ${iI}.`:""}` : `api.${MI[1]} didn't work${wI}.`
      }
      var DI;
      const LI = /TypeError:\s*(?:(.+?) is )?not a function/.exec(gI);
      if (LI) return LI[1] ? `${LI[1]} isn't a function${wI}. Check its name is spelt exactly right.` : `Your code called something that isn't a function${wI}. Check each name it calls is spelt exactly right.`;
      const XI = /ReferenceError:\s*'?([^'\s]+)'? is not defined/.exec(gI);
      if (XI) return `${XI[1]} isn't defined${wI}. Check the spelling, or create it before using it.`;
      const HI = /TypeError:\s*[Cc]annot read propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(reading '([^']+)'\))?/.exec(gI);
      if (HI) {
        var qI;
        const II = null !== (qI = HI[1]) && void 0 !== qI ? qI : HI[3];
        return `Your code tried to read${II?` .${II}`:" something"} from ${HI[2]}${wI}: a value it expected wasn't there.`
      }
      const hI = /TypeError:\s*[Cc]annot set propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(setting '([^']+)'\))?/.exec(gI);
      if (hI) {
        var ZI;
        const II = null !== (ZI = hI[1]) && void 0 !== ZI ? ZI : hI[3];
        return `Your code tried to set ${II?`.${II}`:"something"} on ${hI[2]}${wI}: a value it expected wasn't there.`
      }
      const KI = /TypeError:\s*[Cc]annot create property '([^']+)' on (number|string|boolean|bigint) '(.*)'/.exec(gI);
      if (KI) {
        const [, II, JI, iI] = KI, {
          thing: pI,
          kind: rI
        } = function(II, JI) {
          return "string" === II ? {
            thing: `the text "${JI}"`,
            kind: "text"
          } : "boolean" === II ? {
            thing: `the value ${JI}`,
            kind: "true or false"
          } : {
            thing: `the number ${JI}`,
            kind: "a number"
          }
        }(JI, iI);
        return `Your code tried to give ${pI} a .${II}${wI}, but ${rI} can't hold anything.`
      }
      return /RangeError:\s*Maximum call stack size exceeded|InternalError:\s*stack overflow/.test(gI) ? `A function kept calling itself and never stopped${wI}.` : `Your code hit an error${wI}: ${gI.replace(/^\w*Error:\s*/,"")}`
    }
  },
  42657: (II, JI, iI) => {
    iI.d(JI, {
      c: () => wI,
      f: () => gI,
      i: () => EI
    });
    var pI = iI(42665),
      rI = iI(42669),
      mI = iI(1453);
    const EI = new pI.b("aiHelperMistralSafetyCheck"),
      gI = new rI.c((() => {
        EI.set(!0)
      }), {
        title: "aiHelperSafetyCheck:title",
        confirmText: "aiHelperSafetyCheck:turnOn",
        notice: async () => {
          const {
            WorldCodeAiMistralNotice: II
          } = await iI.e(181).then((() => iI(9787)));
          return (0, mI.jsx)(II, {})
        },
        optOut: {
          cancelText: "aiHelperSafetyCheck:noThanks",
          decline: () => {
            EI.set(!1)
          }
        }
      });
    async function wI() {
      return null !== await EI.refresh() ? EI.get() : null === EI.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await gI.ask(), EI.get())
    }
  },
  42669: (II, JI, iI) => {
    iI.d(JI, {
      c: () => rI
    });
    var pI = iI(42626);
    class rI {
      constructor(II, JI) {
        this.accept = II, this.popup = JI, this.isAsking = !1, this.closePopup = null
      }
      async ask() {
        if (this.isAsking) return !1;
        this.isAsking = !0;
        try {
          var II, JI;
          const [{
            NotificationProvider: mI
          }, EI] = await Promise.all([Promise.resolve().then((() => iI(1857))), this.popup.notice()]), gI = mI.showPromptPopup({
            title: this.popup.title,
            subtitle: EI,
            confirmText: this.popup.confirmText,
            cancelText: null !== (II = null === (JI = this.popup.optOut) || void 0 === JI ? void 0 : JI.cancelText) && void 0 !== II ? II : "general:cancel",
            neutral: void 0 !== this.popup.optOut,
            disablePressBackgroundToClose: void 0 !== this.popup.optOut,
            middleScreenPopupContainerClassName: pI.c
          });
          this.closePopup = gI.tearDownNotification;
          const wI = await gI.getResult();
          if (!0 === wI) this.accept();
          else if (!1 === wI) {
            var rI;
            null === (rI = this.popup.optOut) || void 0 === rI || rI.decline()
          }
          return !0 === wI
        } finally {
          this.isAsking = !1, this.closePopup = null
        }
      }
      close() {
        return !!this.closePopup && (this.closePopup(), !0)
      }
    }
  },
  42732: (II, JI, iI) => {
    iI.d(JI, {
      d: () => rI,
      f: () => pI
    });
    const pI = {
      key: "worldCode",
      label: "World Code",
      codeBlock: !1
    };

    function rI(II, JI, iI) {
      return {
        key: II,
        label: `Code block at ${JI.join(", ")}`,
        codeBlock: !0,
        pos: JI,
        canChangePos: iI
      }
    }
  },
  42725: (II, JI, iI) => {
    iI.d(JI, {
      d: () => pI,
      g: () => mI,
      h: () => EI,
      i: () => rI
    });
    const pI = "code block",
      rI = "World Code/";

    function mI(II) {
      return II.trim().toLowerCase().startsWith(rI.toLowerCase())
    }

    function EI(II) {
      return II.trim().slice(rI.length).replace(/^\.?\//, "")
    }
  },
  42665: (II, JI, iI) => {
    iI.d(JI, {
      b: () => wI,
      c: () => uI
    });
    var pI = iI(66),
      rI = iI(19),
      mI = iI(32);
    let EI = null;
    async function gI() {
      var II, JI;
      return EI ??= Promise.resolve().then((() => iI(1488))).then((II => II.userContextManager)), null !== (II = null === (JI = (await EI).peekCurrentUserContextOwner()) || void 0 === JI ? void 0 : JI.whamm) && void 0 !== II ? II : null
    }
    class wI {
      constructor(II) {
        this.storageKey = II, this.player = null, this.accountChanges = 0, this.unsaved = new Map, this.listeners = new Set, this.listening = !1, this.subscribe = II => (this.listen(), this.listeners.add(II), () => {
          this.listeners.delete(II)
        })
      }
      get() {
        var II, JI;
        return null === this.player ? null : null !== (II = null !== (JI = this.unsaved.get(this.player)) && void 0 !== JI ? JI : this.readAnswers()[this.player]) && void 0 !== II ? II : null
      }
      getPlayer() {
        return this.player
      }
      async refresh() {
        this.listen();
        const II = this.accountChanges,
          JI = await gI().catch((II => (console.error(`AI Helper: couldn't look up the player for ${this.storageKey}`, II), null)));
        return null !== JI && JI !== this.player && II === this.accountChanges && (this.player = JI, this.notify()), this.get()
      }
      set(II) {
        null !== this.player ? (mI.g.setItem(this.storageKey, {
          ...this.readAnswers(),
          [this.player]: II
        }) ? this.unsaved.delete(this.player) : this.unsaved.set(this.player, II), this.notify()) : console.warn(`AI Helper: ${this.storageKey} answered before the player was known`)
      }
      readAnswers() {
        const II = mI.g.getItem(this.storageKey);
        return null !== II && "object" === typeof II ? II : {}
      }
      listen() {
        this.listening || (this.listening = !0, window.addEventListener("storage", (() => {
          this.notify()
        })), rI.p.subscribe("userContextUpdated", (() => {
          this.accountChanges++, null !== this.player && (this.player = null, this.notify()), this.refresh()
        })))
      }
      notify() {
        for (const II of this.listeners) II()
      }
    }

    function MI(II) {
      return {
        answer: II.get(),
        hasPlayer: null !== II.getPlayer()
      }
    }

    function uI(II) {
      const [JI, iI] = (0, pI.useState)((() => MI(II)));
      return (0, pI.useEffect)((() => {
        const JI = II.subscribe((() => {
          iI(MI(II))
        }));
        return II.refresh(), JI
      }), [II]), JI
    }
  },
  42676: (II, JI, iI) => {
    iI.d(JI, {
      b: () => EI,
      f: () => MI,
      j: () => uI,
      n: () => PI,
      o: () => xI,
      q: () => wI,
      s: () => kI,
      w: () => eI,
      x: () => DI
    });
    var pI = iI(66),
      rI = iI(32),
      mI = iI(114);
    class EI {
      constructor(II, JI, iI) {
        let pI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this.storageKey = II, this.defaultValue = JI, this.parse = iI, this.canChange = pI, this.value = null, this.listeners = new Set, this.get = () => {
          if (!this.canChange) return this.defaultValue;
          var II;
          null === this.value && (this.value = null !== (II = this.parse(rI.g.getItem(this.storageKey))) && void 0 !== II ? II : this.defaultValue);
          return this.value
        }, this.set = II => {
          this.value = II, rI.g.setItem(this.storageKey, II);
          for (const JI of this.listeners) JI(II)
        }
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
    }

    function gI(II) {
      return "boolean" === typeof II ? II : null
    }
    const wI = new EI("codeEditorLightMode", !1, gI),
      MI = new EI("codeEditorAiHints", !0, gI),
      uI = new EI("codeEditorAiKeySafetyCheck", !0, gI, mI.featureFlags.isOwnTopLevelSite),
      xI = new EI("codeEditorErrorNotes", !0, gI),
      kI = new EI("codeEditorLogNotes", !1, gI),
      eI = new EI("codeEditorWhatRan", !1, gI),
      PI = new EI("codeEditorConsoleShown", !0, gI);

    function DI(II) {
      const [JI, iI] = (0, pI.useState)(II.get);
      return (0, pI.useEffect)((() => {
        const JI = II.subscribe(iI);
        return iI(II.get()), JI
      }), [II]), [JI, II.set]
    }
  },
  42626: (II, JI, iI) => {
    iI.d(JI, {
      c: () => pI
    });
    const pI = "CodeEditorPopup"
  },
  42678: (II, JI, iI) => {
    iI.d(JI, {
      b: () => MI,
      c: () => wI
    });
    var pI = iI(1857),
      rI = iI(42657),
      mI = iI(42676),
      EI = iI(42626);

    function gI(II, JI, iI) {
      II ? iI(!0) : pI.NotificationProvider.showPromptPopup({
        title: JI,
        confirmText: "general:yes",
        destructive: !0,
        cancelText: "general:no",
        middleScreenPopupContainerClassName: EI.c
      }).getResult().then((II => {
        !0 === II && iI(!1)
      }))
    }

    function wI(II) {
      gI(II, "aiHelperSafetyCheck:offWarning", (II => {
        rI.i.set(II)
      }))
    }

    function MI(II) {
      gI(II, "codeEditorAiKeySafetyCheck:offWarning", mI.j.set)
    }
  },
  42697: (II, JI, iI) => {
    function pI(II) {
      return "error" === II || "notStarted" === II
    }

    function rI(II, JI) {
      return "errors" === JI ? pI(II.kind) : "logs" !== JI || ("log" === II.kind || "result" === II.kind)
    }

    function mI(II) {
      return "pending" === II.verdict
    }

    function EI(II) {
      return II.findLast((II => !mI(II)))
    }
    iI.d(JI, {
      d: () => rI,
      e: () => pI,
      f: () => mI,
      i: () => EI
    })
  },
  42713: (II, JI, iI) => {
    iI.d(JI, {
      b: () => EI
    });
    var pI = iI(42614),
      rI = iI(42697);

    function mI(II) {
      var JI;
      let {
        kind: iI,
        text: pI,
        callback: rI,
        codeBlock: mI,
        location: EI
      } = II;
      return JSON.stringify([iI, null !== rI && void 0 !== rI ? rI : null, null !== mI && void 0 !== mI ? mI : null, EI ? [EI.path, EI.line, null !== (JI = EI.column) && void 0 !== JI ? JI : null] : null, pI])
    }
    class EI {
      constructor() {
        this.nextEntryId = 1, this.outputRunEntryIds = new Map
      }
      forgetRepeats() {
        this.outputRunEntryIds.clear()
      }
      add(II, JI, iI, EI, gI, wI) {
        var MI, uI;
        const xI = function(II, JI) {
            return "log" === II ? JI.replace(/^Log: /, "") : "error" === II ? JI.replace(pI.h, "") : JI
          }(iI.kind, EI),
          kI = null !== (MI = iI.repeats) && void 0 !== MI ? MI : 1,
          eI = null === (uI = iI.codeBlock) || void 0 === uI ? void 0 : uI.pos,
          PI = mI({
            kind: iI.kind,
            text: xI,
            callback: iI.callback,
            codeBlock: eI,
            location: iI.location
          }),
          DI = this.outputRunEntryIds.get(PI),
          LI = void 0 === DI ? -1 : II.findIndex((II => II.id === DI));
        if (-1 !== LI) {
          const iI = {
            ...II[LI],
            count: II[LI].count + kI,
            lastAt: wI
          };
          return {
            entries: [...II.slice(0, LI), iI, ...II.slice(LI + 1)],
            runs: JI
          }
        }
        const XI = {
          id: this.nextEntryId++,
          kind: iI.kind,
          text: xI,
          ...void 0 !== iI.callback ? {
            callback: iI.callback
          } : {},
          ...eI ? {
            codeBlock: eI
          } : {},
          ...iI.location ? {
            location: iI.location
          } : {},
          count: kI,
          lastAt: wI,
          runId: gI
        };
        if (this.outputRunEntryIds.set(PI, XI.id), II.length < 500) return {
          entries: [...II, XI],
          runs: JI
        };
        const HI = [...II, XI],
          qI = HI.findIndex((II => {
            let {
              kind: JI
            } = II;
            return !(0, rI.e)(JI)
          })),
          hI = -1 === qI ? 0 : qI,
          ZI = HI[hI],
          KI = [...HI.slice(0, hI), ...HI.slice(hI + 1)],
          yI = mI(ZI);
        return this.outputRunEntryIds.get(yI) === ZI.id && this.outputRunEntryIds.delete(yI), {
          entries: KI,
          runs: JI.filter((II => II.id >= KI[0].runId))
        }
      }
    }
  },
  42706: (II, JI, iI) => {
    iI.d(JI, {
      e: () => MI,
      f: () => uI
    });
    var pI = iI(42614),
      rI = iI(5687),
      mI = iI(3487),
      EI = iI(42713),
      gI = iI(42697),
      wI = iI(42719);
    const MI = 2e4;
    const uI = new class {
      constructor(II) {
        this.deps = II, this.state = {
          entries: [],
          runs: [],
          activity: null
        }, this.listeners = new Set, this.errorListeners = new Set, this.stopListening = [], this.nextRunId = 1, this.entryMerger = new EI.b, this.outputLoad = null, this.lateRunId = null, this.leaveArmed = !1, this.getState = () => this.state, this.subscribe = II => (this.listeners.add(II), this.listen(), () => {
          this.listeners.delete(II), this.stopIfUnheard()
        }), this.subscribeErrors = II => (this.errorListeners.add(II), this.listen(), () => {
          this.errorListeners.delete(II), this.stopIfUnheard()
        })
      }
      startRun() {
        this.addRun("pending", !0), this.deps.setTimeout((() => {
          this.settleUnansweredRuns()
        }), MI)
      }
      clear() {
        var II, JI;
        this.entryMerger.forgetRepeats();
        const iI = null !== (II = null === (JI = (0, gI.i)(this.state.runs)) || void 0 === JI ? void 0 : JI.id) && void 0 !== II ? II : 0,
          pI = this.state.runs.filter((II => II.id >= iI));
        this.setState({
          ...this.state,
          entries: [],
          runs: pI
        })
      }
      listen() {
        this.stopListening.length > 0 || (this.stopListening = [this.deps.source.subscribeChat((II => {
          this.addLine(II)
        })), this.deps.source.subscribeActivity((II => {
          this.addActivity(II)
        }))])
      }
      stopIfUnheard() {
        if (!(this.listeners.size > 0 || this.errorListeners.size > 0)) {
          for (const II of this.stopListening) II();
          this.stopListening = []
        }
      }
      armLeave() {
        this.leaveArmed || (this.leaveArmed = !0, this.deps.onNextLeave((() => {
          this.leaveArmed = !1, this.reset()
        })))
      }
      reset() {
        this.nextRunId = 1, this.entryMerger.forgetRepeats(), this.outputLoad = null, this.lateRunId = null, this.setState({
          entries: [],
          runs: [],
          activity: null
        })
      }
      withoutEmptyRuns(II) {
        const JI = (0, gI.i)(this.state.runs),
          iI = new Set(this.state.entries.map((II => II.runId)));
        return II.filter((II => (0, gI.f)(II) || II === JI || iI.has(II.id)))
      }
      addRun(II, JI) {
        this.armLeave();
        const iI = "pending" === II,
          pI = this.withoutEmptyRuns(this.state.runs),
          rI = pI.findIndex(gI.f),
          mI = iI || -1 === rI ? pI.length : rI,
          EI = mI === pI.length ? this.nextRunId : pI[mI].id;
        this.nextRunId++;
        const wI = {
            id: EI,
            startedAt: this.deps.now(),
            verdict: II,
            callbacks: [],
            mine: JI
          },
          MI = pI.slice(mI).map((II => ({
            ...II,
            id: II.id + 1
          }))),
          uI = [...pI.slice(0, mI), wI, ...MI];
        return iI ? this.setState({
          ...this.state,
          runs: uI
        }) : this.beginOutputRun(uI, II), EI
      }
      beginOutputRun(II, JI) {
        this.entryMerger.forgetRepeats(), this.setState({
          ...this.state,
          runs: II,
          activity: "notStarted" === JI ? this.state.activity : null
        })
      }
      updateRun(II, JI) {
        const iI = this.state.runs.map((iI => iI.id === II ? {
          ...iI,
          ...JI
        } : iI));
        this.setState({
          ...this.state,
          runs: iI
        })
      }
      answerRun(II) {
        var JI, iI, pI;
        const rI = this.state.runs.at(-1),
          mI = (null === rI || void 0 === rI ? void 0 : rI.id) === this.lateRunId && "unchanged" === rI.verdict && this.deps.now() - rI.startedAt < 6e4,
          EI = null !== (JI = this.state.runs.findLast(gI.f)) && void 0 !== JI ? JI : mI ? rI : void 0;
        if (!EI) return null;
        this.lateRunId = null;
        const wI = null !== (iI = null === (pI = (0, gI.i)(this.state.runs)) || void 0 === pI ? void 0 : pI.callbacks) && void 0 !== iI ? iI : [];
        return this.beginOutputRun(this.state.runs.map((JI => JI === EI ? {
          ...JI,
          verdict: II,
          callbacks: []
        } : (0, gI.f)(JI) ? {
          ...JI,
          verdict: "unchanged",
          callbacks: wI
        } : JI)), II), EI.id
      }
      settleUnansweredRuns() {
        var II, JI;
        const iI = this.deps.now(),
          pI = this.state.runs.filter((II => (0, gI.f)(II) && iI - II.startedAt >= MI));
        if (0 === pI.length) {
          const II = this.state.runs.find(gI.f);
          return void(II && this.deps.setTimeout((() => {
            this.settleUnansweredRuns()
          }), II.startedAt + MI - iI))
        }
        const rI = null !== (II = null === (JI = (0, gI.i)(this.state.runs)) || void 0 === JI ? void 0 : JI.callbacks) && void 0 !== II ? II : [];
        this.entryMerger.forgetRepeats(), this.lateRunId = pI[pI.length - 1].id;
        const mI = this.state.runs.map((II => pI.includes(II) ? {
          ...II,
          verdict: "unchanged",
          callbacks: rI
        } : II));
        this.setState({
          ...this.state,
          runs: mI
        })
      }
      followLoad(II, JI) {
        var iI;
        const pI = this.outputLoad;
        if (null !== pI && II <= pI.load && (null !== pI.runId || !JI)) return this.outputLoad = {
          ...pI,
          started: pI.started || JI
        }, this.outputLoad;
        const rI = null === pI && !JI && !this.state.runs.some(gI.f) ? null : null !== (iI = this.answerRun("running")) && void 0 !== iI ? iI : this.addRun("running", !1);
        return this.outputLoad = {
          load: II,
          runId: rI,
          started: JI
        }, this.outputLoad
      }
      addLine(II) {
        var JI;
        let {
          content: iI,
          worldCodeOutput: mI
        } = II;
        if (!mI) return;
        this.armLeave();
        const EI = void 0 === mI.load ? null : this.followLoad(mI.load, "started" === mI.kind);
        if ("started" === mI.kind) {
          var wI;
          if (EI && null !== EI.runId) this.updateRun(EI.runId, {
            verdict: "running",
            callbacks: null !== (wI = mI.callbacks) && void 0 !== wI ? wI : [],
            mine: !0 === mI.submittedByYou
          });
          return
        }
        const MI = "notStarted" === mI.kind || "error" === mI.kind && mI.callback === pI.g;
        EI && null !== EI.runId && MI && !EI.started ? this.updateRun(EI.runId, {
          verdict: "failed",
          callbacks: []
        }) : "notStarted" !== mI.kind || null !== (null === EI || void 0 === EI ? void 0 : EI.runId) && (EI || null !== this.answerRun("notStarted")) || this.addRun("notStarted", !1);
        const uI = (0, rI.b)(iI),
          xI = (0, gI.i)(this.state.runs),
          kI = null !== (JI = null === xI || void 0 === xI ? void 0 : xI.id) && void 0 !== JI ? JI : 0,
          eI = (0, gI.e)(mI.kind),
          {
            entries: PI,
            runs: DI
          } = this.entryMerger.add(this.state.entries, this.state.runs, mI, uI, kI, this.deps.now());
        if (this.setState({
            ...this.state,
            entries: PI,
            runs: DI
          }), eI) {
          var LI;
          const II = {
            text: uI,
            runId: kI,
            mine: null !== (LI = null === xI || void 0 === xI ? void 0 : xI.mine) && void 0 !== LI && LI
          };
          for (const JI of this.errorListeners) JI(II)
        }
      }
      addActivity(II) {
        let {
          load: JI,
          windowMs: iI,
          callbacks: pI
        } = II;
        if (this.armLeave(), this.followLoad(JI, !1).load !== JI) return;
        const rI = this.deps.now(),
          mI = {
            windowMs: iI,
            callbacks: pI.map((II => {
              let {
                callback: JI,
                runs: iI,
                recentRuns: pI,
                errors: mI,
                ms: EI,
                lastRanMsAgo: gI
              } = II;
              return {
                callback: JI,
                runs: iI,
                recentRuns: pI,
                errors: mI,
                ms: EI,
                lastRanAt: null === gI ? null : rI - gI
              }
            })).sort(((II, JI) => II.callback.localeCompare(JI.callback)))
          };
        this.setState({
          ...this.state,
          activity: mI
        })
      }
      setState(II) {
        this.state = II;
        for (const JI of this.listeners) JI()
      }
    }({
      source: new wI.b,
      onNextLeave: mI.c,
      now: Date.now,
      setTimeout: (II, JI) => {
        window.setTimeout(II, JI)
      }
    })
  },
  42719: (II, JI, iI) => {
    iI.d(JI, {
      b: () => rI
    });
    var pI = iI(19);
    class rI {
      subscribeChat(II) {
        return (0, pI.r)("chat", II)
      }
      subscribeActivity(II) {
        return (0, pI.r)("worldCodeCallbackActivity", II)
      }
      subscribeRuns(II) {
        return (0, pI.r)("codeBlockRun", II)
      }
    }
  },
  42644: (II, JI, iI) => {
    iI.d(JI, {
      B: () => CI,
      C: () => kI,
      G: () => WI,
      J: () => cI,
      N: () => nI,
      R: () => bI,
      e: () => PI,
      f: () => wI,
      h: () => DI,
      j: () => FI,
      l: () => gI,
      n: () => uI,
      p: () => eI,
      t: () => LI,
      w: () => hI,
      z: () => NI
    });
    var pI = iI(4373),
      rI = iI(42635);
    const mI = "bloxd-world-code-directory-sync",
      EI = "handles",
      gI = "[INVALID SCHEMATIC PLACEHOLDER]";

    function wI(II, JI) {
      return `${II}::${JI}`
    }
    const MI = new Set(["node_modules", ".git"]);

    function uI() {
      return "undefined" !== typeof window && "function" === typeof window.showDirectoryPicker
    }

    function xI() {
      return new Promise(((II, JI) => {
        const iI = indexedDB.open(mI, 1);
        iI.onupgradeneeded = () => {
          const II = iI.result;
          II.objectStoreNames.contains(EI) || II.createObjectStore(EI)
        }, iI.onsuccess = () => {
          II(iI.result)
        }, iI.onerror = () => {
          var II;
          JI(null !== (II = iI.error) && void 0 !== II ? II : new Error("Failed to open directory sync IndexedDB"))
        }
      }))
    }
    async function kI(II, JI) {
      const iI = await xI();
      try {
        await new Promise(((pI, rI) => {
          const mI = iI.transaction(EI, "readwrite");
          mI.objectStore(EI).put(JI, II), mI.oncomplete = () => {
            pI()
          }, mI.onerror = () => {
            var II;
            rI(null !== (II = mI.error) && void 0 !== II ? II : new Error("Failed to store directory handle"))
          }
        }))
      } finally {
        iI.close()
      }
    }
    async function eI(II) {
      const JI = await xI();
      try {
        return await new Promise(((iI, pI) => {
          const rI = JI.transaction(EI, "readonly").objectStore(EI).get(II);
          rI.onsuccess = () => {
            var II;
            iI(null !== (II = rI.result) && void 0 !== II ? II : null)
          }, rI.onerror = () => {
            var II;
            pI(null !== (II = rI.error) && void 0 !== II ? II : new Error("Failed to load directory handle"))
          }
        }))
      } finally {
        JI.close()
      }
    }
    async function PI(II) {
      const JI = await xI();
      try {
        await new Promise(((iI, pI) => {
          const rI = JI.transaction(EI, "readwrite");
          rI.objectStore(EI).delete(II), rI.oncomplete = () => {
            iI()
          }, rI.onerror = () => {
            var II;
            pI(null !== (II = rI.error) && void 0 !== II ? II : new Error("Failed to clear directory handle"))
          }
        }))
      } finally {
        JI.close()
      }
    }
    async function DI(II) {
      const JI = {
        mode: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "readwrite"
      };
      return "granted" === await II.queryPermission(JI) || "granted" === await II.requestPermission(JI)
    }
    async function LI(II) {
      if (!uI()) return null;
      try {
        const JI = await window.showDirectoryPicker({
          mode: "readwrite"
        });
        return await kI(II, JI), JI
      } catch (JI) {
        if (function(II) {
            return II instanceof DOMException && "AbortError" === II.name
          }(JI)) return null;
        throw JI
      }
    }

    function XI(II) {
      return II.startsWith(".") || MI.has(II)
    }

    function HI(II) {
      if (!II) return !0;
      const JI = II.split("/");
      for (const iI of JI)
        if ("" === iI || "." === iI || ".." === iI) return !1;
      return !0
    }
    async function qI(II, JI, iI) {
      for await (const [mI, EI] of II.entries()) {
        if ("directory" === EI.kind) {
          if (XI(mI)) continue;
          const II = JI ? `${JI}/${mI}` : mI;
          if (!HI(II)) continue;
          await qI(EI, II, iI);
          continue
        }
        const II = JI ? `${JI}/${mI}` : mI;
        if (!(0, pI.w)(II) && !(0, rI.d)(II)) continue;
        const gI = await EI.getFile();
        iI[II] = (0, rI.d)(II) ? await AI(gI) : await gI.text()
      }
    }
    async function hI(II) {
      const JI = {};
      return await qI(II, "", JI), JI
    }

    function ZI(II) {
      return !(!II || II !== II.trim() || II.startsWith("/") || II.includes("\\") || II.includes("\0")) && HI(II)
    }
    async function KI(II, JI, iI) {
      const pI = JI.split("/"),
        rI = pI[pI.length - 1];
      let mI = II;
      for (let EI = 0; EI < pI.length - 1; EI++) mI = await mI.getDirectoryHandle(pI[EI], {
        create: iI
      });
      return {
        dir: mI,
        fileName: rI
      }
    }
    async function yI(II, JI, iI) {
      if (!ZI(JI)) throw new Error(`Refusing to write unsafe path: ${JI}`);
      const {
        dir: pI,
        fileName: rI
      } = await KI(II, JI, !0), mI = await pI.getFileHandle(rI, {
        create: !0
      }), EI = await mI.createWritable();
      await EI.write(iI), await EI.close()
    }
    async function cI(II, JI, iI) {
      const pI = await async function(II, JI) {
        if (!ZI(JI)) return null;
        try {
          const {
            dir: iI,
            fileName: pI
          } = await KI(II, JI, !1), rI = await iI.getFileHandle(pI), mI = await rI.getFile();
          return await mI.text()
        } catch (iI) {
          if (iI instanceof DOMException && ("NotFoundError" === iI.name || "NotAllowedError" === iI.name)) return null;
          throw iI
        }
      }(II, JI);
      pI !== iI && await yI(II, JI, iI)
    }
    async function nI(II, JI, iI) {
      if (!(0, pI.w)(JI) && !(0, rI.d)(JI)) throw new Error(`Refusing to write non-allowlisted path: ${JI}`);
      if ((0, rI.d)(JI)) {
        if (await VI(II, JI) === gI) throw new Error(`Move the binary schematic ${JI} outside the linked folder before syncing its placeholder`)
      }
      await yI(II, JI, iI)
    }
    async function CI(II, JI) {
      if (!ZI(JI)) throw new Error(`Refusing to remove unsafe path: ${JI}`);
      try {
        const {
          dir: iI,
          fileName: pI
        } = await KI(II, JI, !1);
        await iI.removeEntry(pI)
      } catch (iI) {
        if (iI instanceof DOMException && ("NotFoundError" === iI.name || "NotAllowedError" === iI.name)) return;
        throw iI
      }
    }
    async function FI(II, JI) {
      if (!ZI(JI)) return null;
      try {
        const iI = JI.split("/");
        let pI = II;
        for (const II of iI) pI = await pI.getDirectoryHandle(II);
        return pI
      } catch (iI) {
        if (iI instanceof DOMException && ("NotFoundError" === iI.name || "NotAllowedError" === iI.name)) return null;
        throw iI
      }
    }
    async function NI(II, JI) {
      if ((0, pI.w)(JI) || (0, rI.d)(JI)) {
        if ((0, rI.d)(JI)) {
          if (await VI(II, JI) === gI) throw new Error(`Refusing to remove a binary schematic: ${JI}`)
        }
        await CI(II, JI)
      }
    }
    async function AI(II) {
      if (II.size > 64) return gI;
      const JI = await II.text();
      return Array.from(JI).some((II => {
        const JI = II.charCodeAt(0);
        return JI < 9 || JI > 13 && JI < 32 || 65533 === JI
      })) ? gI : JI
    }
    async function VI(II, JI) {
      try {
        const {
          dir: iI,
          fileName: pI
        } = await KI(II, JI, !1);
        return await AI(await (await iI.getFileHandle(pI)).getFile())
      } catch (iI) {
        if (iI instanceof DOMException && "NotFoundError" === iI.name) return null;
        throw iI
      }
    }
    async function bI(II, JI) {
      const iI = await hI(II);
      for (const pI of Object.keys(iI)) pI in JI || (0, rI.d)(pI) || await NI(II, pI);
      for (const [mI, EI] of Object.entries(JI))((0, pI.w)(mI) || (0, rI.d)(mI)) && await nI(II, mI, EI)
    }

    function WI(II, JI) {
      var iI, pI;
      let rI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const mI = null !== (iI = rI.debounceMs) && void 0 !== iI ? iI : 300,
        EI = null !== (pI = rI.pollMs) && void 0 !== pI ? pI : 1e3;
      let gI = !1,
        wI = null,
        MI = null,
        uI = null;
      const xI = () => {
          gI || (wI && clearTimeout(wI), wI = setTimeout((() => {
            wI = null, kI()
          }), mI))
        },
        kI = async () => {
          if (!gI) try {
            if (!await DI(II, "readwrite")) return;
            const iI = await hI(II);
            gI || JI(iI)
          } catch (iI) {
            console.error("[WorldCodeDirectorySync] Failed to read watched directory", iI)
          }
        };
      kI();
      const eI = window.FileSystemObserver;
      if (eI) try {
        uI = new eI((() => {
          xI()
        })), uI.observe(II, {
          recursive: !0
        })
      } catch (PI) {
        console.warn("[WorldCodeDirectorySync] FileSystemObserver unavailable, falling back to polling", PI), uI = null
      }
      return uI || (MI = setInterval((() => {
        xI()
      }), EI)), () => {
        gI = !0, wI && clearTimeout(wI), MI && clearInterval(MI), uI && uI.disconnect()
      }
    }
  },
  42286: (II, JI, iI) => {
    iI.d(JI, {
      d: () => XI
    });
    var pI = iI(1639),
      rI = iI(66),
      mI = iI(88),
      EI = iI(1566),
      gI = iI(1427),
      wI = iI.n(gI),
      MI = iI(2421),
      uI = iI(1908),
      xI = iI(1653),
      kI = iI(2048),
      eI = iI(2327),
      PI = iI(2046),
      DI = iI(1453);
    const LI = 14;

    function XI(II) {
      let {
        className: JI,
        triggerElementRef: iI,
        options: gI
      } = II;
      const {
        t: XI
      } = (0, EI.D)(), [HI, qI] = (0, rI.useState)(!1), [hI, ZI] = (0, rI.useState)({
        x: 0,
        y: 0
      }), KI = (0, rI.useRef)(null);
      (0, rI.useEffect)((() => {
        let II = null;
        const JI = JI => {
            II = {
              x: JI.clientX,
              y: JI.clientY
            }
          },
          pI = JI => {
            if (null === II || !(0, PI.d)(II, JI)) return;
            II = null;
            const iI = LI * (0, MI.getRemInPx)();
            ZI({
              x: Math.min(JI.clientX, window.innerWidth - iI - 5),
              y: JI.clientY
            }), qI((II => !II))
          },
          rI = II => {
            var JI;
            null !== (JI = KI.current) && void 0 !== JI && JI.contains(II.relatedTarget) || qI(!1)
          },
          mI = iI.current;
        return mI.addEventListener("pointerdown", JI), mI.addEventListener("pointerup", pI), mI.addEventListener("mouseleave", rI), () => {
          mI.removeEventListener("pointerdown", JI), mI.removeEventListener("pointerup", pI), mI.removeEventListener("mouseleave", rI)
        }
      }), [iI]), (0, rI.useEffect)((() => {
        if (HI) return (0, eI.b)("pointerdown", (II => {
          !KI.current || KI.current.contains(II.target) || iI.current.contains(II.target) || qI(!1)
        }))
      }), [HI, iI]), (0, rI.useLayoutEffect)((() => {
        if (!HI || !KI.current) return;
        const II = KI.current.getBoundingClientRect().height,
          JI = Math.max(5, window.innerHeight - II - 5);
        hI.y > JI && ZI({
          x: hI.x,
          y: JI
        })
      }), [HI, hI]), (0, xI.m)("popup", KI, (() => {
        qI(!1)
      }), HI);
      const yI = gI.filter((II => !1 !== II.show));
      return HI && 0 !== yI.length ? (0, mI.createPortal)((0, DI.jsx)(pI.d, {
        level: 3,
        surface: "raised",
        ref: KI,
        className: wI()("FloatingActions", {
          [JI]: JI
        }),
        style: {
          width: `${LI}rem`,
          top: hI.y,
          left: hI.x
        },
        children: yI.map((II => {
          let {
            icon: JI,
            text: iI,
            onPointerDown: pI,
            analyticsClick: rI
          } = II;
          return (0, DI.jsxs)("div", {
            className: "FloatingAction",
            "data-pad-focusable": !0,
            onPointerUp: II => {
              void 0 !== rI && (0, kI.reportAnalyticsClick)(rI), pI(II), qI(!1), II.stopPropagation()
            },
            children: [(0, DI.jsx)(uI.d, {
              name: JI
            }), (0, DI.jsx)("div", {
              children: XI(iI)
            })]
          }, iI)
        }))
      }), function() {
        var II;
        return null !== (II = document.querySelector(".WholeAppWrapperInner")) && void 0 !== II ? II : document.body
      }()) : null
    }
  },
  42293: (II, JI, iI) => {
    iI.d(JI, {
      c: () => xI
    });
    var pI = iI(2706),
      rI = iI(4398),
      mI = iI(42299),
      EI = iI(42305);
    const gI = {
      kick: "lobbyManageEntry:kicked",
      ban: "lobbyManageEntry:banned",
      unban: "lobbyManageEntry:unbanned"
    };

    function wI(II, JI) {
      return async () => function(II, JI, iI) {
        return null === JI ? {
          message: {
            key: "lobbyManageEntry:noAnswer"
          },
          next: null
        } : JI.ok ? {
          message: {
            key: gI[II.type]
          },
          next: iI
        } : {
          message: {
            fromServer: JI.message
          },
          next: null
        }
      }(II, await (0, mI.d)(II), JI())
    }

    function MI(II) {
      return {
        kind: "act",
        icon: "gavel",
        text: "lobbyManageEntry:ban",
        destructive: !0,
        confirm: "lobbyManageEntry:banConfirm",
        analyticsClick: {
          id: "lobby_manage.ban",
          value: "profile_card"
        },
        run: wI({
          type: "ban",
          name: II
        }, (() => function(II) {
          return {
            kind: "act",
            icon: "user-unlock",
            text: "lobbyManageEntry:unban",
            destructive: !1,
            confirm: null,
            analyticsClick: {
              id: "lobby_manage.unban",
              value: "profile_card"
            },
            run: wI({
              type: "unban",
              name: II
            }, (() => null))
          }
        }(II)))
      }
    }

    function uI(II, JI) {
      if (null === II) return [];
      const iI = [],
        pI = function(II, JI) {
          var iI, pI;
          return null !== (iI = null !== (pI = II.here.find((II => II.name === JI))) && void 0 !== pI ? pI : II.away.find((II => II.name === JI))) && void 0 !== iI ? iI : null
        }(II, JI);
      var mI, gI;
      null !== pI && void 0 !== pI && pI.can.kick && iI.push((mI = JI, gI = pI.can.ban, {
        kind: "act",
        icon: "person-falling-burst",
        text: "lobbyManageEntry:kick",
        destructive: !1,
        confirm: null,
        analyticsClick: {
          id: "lobby_manage.kick",
          value: "profile_card"
        },
        run: wI({
          type: "kick",
          name: mI
        }, (() => gI ? MI(mI) : null))
      })), null !== pI && void 0 !== pI && pI.can.ban && iI.push(MI(JI));
      const uI = null !== pI && (0, EI.j)(pI).length > 0;
      let xI = "lobbyManageEntry:manageLobby";
      return uI && (xI = "none" === pI.role ? "lobbyManageEntry:giveRole" : "lobbyManageEntry:changeRole"), iI.push({
        kind: "leave",
        icon: "users-gear",
        text: xI,
        destructive: !1,
        onClick: () => {
          (0, rI.e)({
            page: "players",
            focusName: JI,
            source: uI ? "profile_card_role" : "profile_card"
          })
        }
      }), iI
    }

    function xI(II) {
      var JI;
      return uI(null !== (JI = pI.d.get("lobbyManage")) && void 0 !== JI ? JI : null, II)
    }
  },
  38291: (II, JI, iI) => {
    iI.d(JI, {
      c: () => kI,
      e: () => PI
    });
    var pI = iI(66),
      rI = iI(1857),
      mI = iI(1566),
      EI = iI(2021),
      gI = iI(6557),
      wI = iI(7989),
      MI = iI(1639),
      uI = iI(1674),
      xI = iI(1453);

    function kI(II) {
      let {
        loading: JI,
        schematics: iI,
        onSchematicPicked: pI,
        selectedSchematicIdList: rI = [],
        disableAutoExport: wI
      } = II;
      const {
        t: MI
      } = (0, mI.D)();
      return (0, xI.jsxs)("div", {
        className: "SchematicList",
        children: [JI && (0, xI.jsx)(EI.d, {}), !JI && 0 === iI.length && (0, xI.jsx)("div", {
          className: "NoSchematicsText",
          children: MI("worldBuilder:noSavedSchematic")
        }), !JI && iI.map((II => (0, xI.jsx)(gI.f, {
          source: {
            type: "schematic",
            schematic: II
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            pI(II)
          },
          isSelected: rI.includes(II.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: II.isAutoExported && wI,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, II.schematicId)))]
      })
    }

    function eI(II) {
      let {
        ownedSchematics: JI,
        currentWorldSchematicId: iI,
        onClose: rI
      } = II;
      const {
        t: EI
      } = (0, mI.D)(), [gI, eI] = (0, pI.useState)(null);
      return (0, xI.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === gI && (0, xI.jsxs)(xI.Fragment, {
          children: [(0, xI.jsx)(uI.b, {
            role: "heading",
            "aria-level": 1,
            children: EI("worldBuilder:schematicList")
          }), (0, xI.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, xI.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: EI("worldBuilder:clickSchematicForOptions")
            }), (0, xI.jsx)(MI.d, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, xI.jsx)(kI, {
                loading: !1,
                schematics: JI,
                onSchematicPicked: II => {
                  eI(II)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== gI && (0, xI.jsx)(wI.j, {
          schematic: gI,
          inSourceWorld: gI.schematicId === iI,
          onSchematicUpdate: II => {
            eI(II)
          },
          onClose: () => {
            eI(null), rI()
          }
        })]
      })
    }

    function PI(II) {
      let {
        ownedSchematics: JI,
        currentWorldSchematicId: iI,
        onClose: pI
      } = II;
      rI.NotificationProvider.showCustomPopup({
        body: II => (0, xI.jsx)(eI, {
          ownedSchematics: JI,
          currentWorldSchematicId: iI,
          onClose: II
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: pI,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  38574: (II, JI, iI) => {
    iI.d(JI, {
      e: () => cI,
      i: () => KI,
      l: () => yI,
      o: () => PI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(66),
      EI = iI(88),
      gI = iI(1877),
      wI = iI(2008),
      MI = iI(1868),
      uI = iI(1653),
      xI = iI(1566),
      kI = iI(38581),
      eI = iI(1453);

    function PI(II) {
      const [JI, iI] = (0, mI.useState)((() => (0, kI.k)(II)));
      return (0, mI.useEffect)((() => (iI((0, kI.k)(II)), (0, kI.G)((() => {
        iI((0, kI.k)(II))
      })))), [II]), JI
    }

    function DI(II, JI) {
      "function" === typeof II ? II(JI) : II && (II.current = JI)
    }

    function LI(II) {
      let {
        tutorial: JI,
        step: iI,
        enabled: pI = !0
      } = II;
      const rI = PI(JI);
      return pI && rI === iI
    }

    function XI(II, JI) {
      const iI = (0, kI.n)(II),
        pI = iI.indexOf(JI);
      return !iI.slice(pI + 1).some((JI => (0, kI.t)(II, JI)))
    }

    function HI(II, JI, iI, pI) {
      let {
        tutorial: rI,
        step: mI,
        waitForClick: EI = !1,
        onPrevious: gI
      } = II;
      const wI = JI && (0, kI.q)(rI, mI),
        MI = JI && !XI(rI, mI),
        xI = EI ? pI : iI;
      let eI = null;
      wI ? eI = () => {
        null === gI || void 0 === gI || gI(), (0, kI.o)(rI, mI)
      } : MI && (eI = () => {
        (0, kI.j)(rI)
      }), (0, uI.m)("popup", null !== xI && void 0 !== xI ? xI : iI, eI, JI && null !== xI, null, wI ? void 0 : "controller:menusSkipTutorial")
    }

    function qI(II) {
      let {
        tutorial: JI,
        step: iI,
        text: pI,
        waitForClick: rI = !1,
        onPrevious: mI
      } = II;
      const {
        t: EI
      } = (0, xI.D)(), gI = XI(JI, iI);
      return (0, eI.jsxs)(eI.Fragment, {
        children: [(0, eI.jsx)("div", {
          className: "TutorialStepText",
          children: pI
        }), (0, eI.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, kI.q)(JI, iI) && (0, eI.jsx)(wI.k, {
            className: "TutorialStepButton",
            onClick: () => {
              null === mI || void 0 === mI || mI(), (0, kI.o)(JI, iI)
            },
            children: EI("tutorial:back")
          }), !rI && (0, eI.jsx)(wI.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, kI.c)(iI)
            },
            padDefaultFocus: !0,
            children: EI(gI ? "tutorial:done" : "tutorial:next")
          }), !gI && (0, eI.jsx)(wI.k, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, kI.j)(JI)
            },
            children: EI("tutorial:skip")
          })]
        })]
      })
    }
    const hI = 6;

    function ZI(II) {
      let {
        rect: JI,
        margin: iI
      } = II;
      const pI = Math.max(0, JI.top - iI),
        rI = JI.bottom + iI,
        mI = Math.max(0, JI.left - iI),
        EI = JI.right + iI;
      return (0, eI.jsxs)(eI.Fragment, {
        children: [(0, eI.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: pI
          }
        }), (0, eI.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: rI,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, eI.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: pI,
            left: 0,
            width: mI,
            height: rI - pI
          }
        }), (0, eI.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: pI,
            left: EI,
            right: 0,
            height: rI - pI
          }
        })]
      })
    }

    function KI(II) {
      let {
        target: JI,
        placement: iI,
        boxRef: pI,
        className: wI,
        spotlight: uI = !0,
        spotlightMargin: xI = hI,
        children: kI
      } = II;
      const {
        getArrowProps: PI,
        getTooltipProps: DI,
        setTooltipRef: LI,
        setTriggerRef: XI,
        update: HI
      } = (0, gI.b)({
        placement: iI,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, xI]
      });
      (0, mI.useLayoutEffect)((() => {
        XI(JI)
      }), [JI, XI]);
      const qI = function(II, JI) {
        const [iI, pI] = (0, mI.useState)(null);
        return (0, mI.useEffect)((() => {
          if (!JI || !II) return void pI(null);
          let iI = 0,
            rI = null;
          const mI = () => {
            const JI = II.getBoundingClientRect();
            rI && JI.left === rI.left && JI.top === rI.top && JI.width === rI.width && JI.height === rI.height || (rI = JI, pI(JI)), iI = requestAnimationFrame(mI)
          };
          return mI(), () => {
            cancelAnimationFrame(iI)
          }
        }), [II, JI]), iI
      }(JI, uI);
      (0, mI.useEffect)((() => {
        null === HI || void 0 === HI || HI()
      }), [qI, HI]), (0, mI.useEffect)((() => {
        if (uI || !JI || !HI) return;
        const II = new ResizeObserver((() => {
          HI()
        }));
        return II.observe(JI), JI.parentElement && II.observe(JI.parentElement), () => {
          II.disconnect()
        }
      }), [JI, uI, HI]), (0, mI.useEffect)((() => {
        uI && (null === JI || void 0 === JI || JI.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [JI, uI]);
      const KI = (0, mI.useCallback)((II => {
        LI(II), pI && (pI.current = II)
      }), [LI, pI]);
      return (0, EI.createPortal)((0, eI.jsxs)(eI.Fragment, {
        children: [qI && (0, eI.jsx)(ZI, {
          rect: qI,
          margin: xI
        }), (0, eI.jsxs)("div", {
          ref: KI,
          ...DI({
            className: rI()("tooltip-container SmallTextLight TutorialStep", wI)
          }),
          children: [kI, (0, eI.jsx)("div", {
            ...PI({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, MI.n)())
    }
    const yI = (0, mI.forwardRef)((function(II, JI) {
      let {
        placement: iI = "right",
        children: pI,
        ...rI
      } = II;
      const EI = LI(rI),
        gI = (0, mI.useRef)(null),
        wI = (0, mI.useRef)(null);
      HI(rI, EI, gI, wI);
      const [MI, uI] = (0, mI.useState)(null), xI = pI.ref, kI = (0, mI.useCallback)((II => {
        wI.current = II, uI(II), DI(JI, II), DI(xI, II)
      }), [JI, xI]);
      return (0, eI.jsxs)(eI.Fragment, {
        children: [(0, mI.cloneElement)(pI, {
          ref: kI
        }), EI && (0, eI.jsx)(KI, {
          target: MI,
          placement: iI,
          boxRef: gI,
          children: (0, eI.jsx)(qI, {
            ...rI
          })
        })]
      })
    }));

    function cI(II) {
      const JI = LI(II),
        iI = (0, mI.useRef)(null);
      return HI(II, JI, iI, null), JI ? (0, EI.createPortal)((0, eI.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, eI.jsx)("div", {
          ref: iI,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, eI.jsx)(qI, {
            ...II
          })
        })
      }), (0, MI.n)()) : null
    }
  },
  38581: (II, JI, iI) => {
    iI.d(JI, {
      A: () => oI,
      E: () => fI,
      F: () => GI,
      G: () => sI,
      b: () => wI,
      c: () => NI,
      g: () => gI,
      j: () => WI,
      k: () => CI,
      n: () => KI,
      o: () => bI,
      q: () => VI,
      t: () => nI,
      x: () => jI
    });
    var pI = iI(32);
    const rI = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      mI = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      EI = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      gI = mI.filter((II => "docsButton" !== II)),
      wI = EI.filter((II => "aiHelperButton" !== II)),
      MI = "codeEditorTutorials",
      uI = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      xI = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let kI = null,
      eI = null;
    const PI = new Set,
      DI = new Set;
    let LI = null;
    const XI = new Set,
      HI = new Set;

    function qI() {
      HI.forEach((II => {
        II()
      }))
    }

    function hI() {
      if (!kI) {
        const II = pI.g.getItem(MI);
        kI = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof II && null !== II ? II : {}
        }
      }
      return kI
    }

    function ZI(II) {
      const JI = hI();
      JI[II] || (kI = {
        ...JI,
        [II]: !0
      }, pI.g.setItem(MI, kI))
    }

    function KI(II) {
      return "docsOverview" === II ? mI : "aiHelperOverview" === II ? EI : eI ? rI[eI] : []
    }

    function yI(II) {
      return ("worldCodeButton" !== II || !hI().worldCodeIntroShown) && !XI.has(II)
    }

    function cI(II) {
      var JI;
      return (null === (JI = LI) || void 0 === JI ? void 0 : JI.name) === II ? LI.stepsDone : PI
    }

    function nI(II, JI) {
      if (! function(II) {
          return LI ? LI.name === II : "welcome" === II
        }(II) || !yI(JI) || cI(II).has(JI)) return !1;
      if (LI) return !0;
      const iI = uI[JI];
      return iI ? !hI()[iI] || DI.has(JI) : !hI()[xI[II]]
    }

    function CI(II) {
      var JI;
      return null !== (JI = KI(II).find((JI => nI(II, JI)))) && void 0 !== JI ? JI : null
    }

    function FI(II) {
      var JI;
      ZI(xI[II]), (null === (JI = LI) || void 0 === JI ? void 0 : JI.name) === II && (LI = null)
    }

    function NI(II) {
      const JI = (LI ? [LI.name] : ["welcome", "docsOverview"]).find((JI => CI(JI) === II));
      if (!JI) return;
      cI(JI).add(II);
      const iI = uI[II];
      iI && (ZI(iI), LI || DI.add(II)), null === CI(JI) && FI(JI), qI()
    }

    function AI(II, JI) {
      const iI = KI(II),
        pI = cI(II);
      for (let rI = iI.indexOf(JI) - 1; rI >= 0; rI--)
        if (pI.has(iI[rI]) && yI(iI[rI])) return iI[rI];
      return null
    }

    function VI(II, JI) {
      return null !== AI(II, JI)
    }

    function bI(II, JI) {
      const iI = AI(II, JI);
      iI && (cI(II).delete(iI), qI())
    }

    function WI(II) {
      FI(II), "welcome" === II && KI("welcome").forEach((II => {
        const JI = uI[II];
        JI && ZI(JI)
      })), qI()
    }

    function GI(II) {
      LI = {
        name: II,
        stepsDone: new Set
      }, qI()
    }

    function jI() {
      (LI || 0 !== PI.size || 0 !== DI.size) && (LI = null, PI.clear(), DI.clear(), qI())
    }

    function oI(II, JI) {
      const iI = JI ? II : eI === II ? null : eI;
      iI !== eI && (eI = iI, qI())
    }

    function fI(II, JI) {
      XI.has(II) === JI && (JI ? XI.delete(II) : XI.add(II), qI())
    }

    function sI(II) {
      return HI.add(II), () => {
        HI.delete(II)
      }
    }
  },
  41729: (II, JI, iI) => {
    iI.d(JI, {
      B: () => ZI,
      b: () => rI,
      c: () => PI,
      e: () => EI,
      h: () => DI,
      j: () => hI,
      l: () => kI,
      o: () => KI,
      q: () => mI,
      r: () => uI,
      t: () => xI,
      w: () => qI,
      y: () => XI,
      z: () => HI
    });
    var pI = iI(2632);
    const rI = [{
      numLines: 7,
      charsPerLine: 16,
      uiFontSize: 3.3,
      ingameFontSize: 25
    }, {
      numLines: 5,
      charsPerLine: 11,
      uiFontSize: 4.6,
      ingameFontSize: 36
    }, {
      numLines: 3,
      charsPerLine: 7,
      uiFontSize: 7.5,
      ingameFontSize: 58
    }];

    function mI(II) {
      return (0, pI.o)(II.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function EI(II, JI) {
      const {
        numLines: iI,
        charsPerLine: pI
      } = rI[JI];
      return yI(II, iI, pI, !1)
    }
    const gI = 7 / 8,
      wI = .25,
      MI = 8;

    function uI(II, JI) {
      return {
        width: Math.min(II, MI) - 2 * wI,
        height: Math.min(JI, MI) - 2 * wI
      }
    }

    function xI(II, JI, iI) {
      const pI = uI(II, JI),
        {
          numLines: mI,
          charsPerLine: EI
        } = rI[iI];
      return {
        numLines: Math.max(1, Math.floor(mI / gI * pI.height)),
        charsPerLine: Math.max(1, Math.floor(EI * pI.width))
      }
    }

    function kI(II, JI, iI, pI) {
      const {
        numLines: rI,
        charsPerLine: mI
      } = xI(iI, pI, JI);
      return yI(II, rI, mI, !1)
    }
    const eI = Math.max(...rI.map(((II, JI) => {
        const {
          numLines: iI,
          charsPerLine: pI
        } = xI(MI, MI, JI);
        return iI * (3 * pI + 1)
      }))),
      PI = (Math.max(17e3, eI + 1e3), 32e3);

    function DI(II) {
      return II.slice(0, PI)
    }
    const LI = 512e3,
      XI = 64,
      HI = LI;

    function qI(II) {
      const JI = Math.max(0, HI - II);
      return Math.min(LI, JI)
    }

    function hI(II, JI) {
      return II.slice(0, qI(JI))
    }
    const ZI = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      gE: {
        numLines: 1,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      nameTag: {
        numLines: 1,
        charsPerLine: 13,
        uiFontSize: 4.6
      }
    };

    function KI(II, JI) {
      const {
        numLines: iI,
        charsPerLine: pI
      } = ZI[JI];
      return yI(II, iI, pI, !1)
    }

    function yI(II, JI, iI, pI, rI) {
      (rI || pI) && (II = II.slice(0, null !== rI && void 0 !== rI ? rI : JI * iI));
      const mI = II.split("\n");
      if (mI.length > JI && mI.splice(JI, mI.length - JI), !pI)
        for (let EI = 0; EI < mI.length; EI++) {
          const II = mI[EI];
          II.length > iI && (mI[EI] = II.substring(0, iI), mI.length < JI && mI.splice(EI + 1, 0, II.substring(iI)))
        }
      return mI.join("\n")
    }
  },
  42691: (II, JI, iI) => {
    function pI(II, JI) {
      return null === II || null === JI ? II === JI : II[0] === JI[0] && II[1] === JI[1] && II[2] === JI[2]
    }

    function rI(II) {
      return [II[0] + .5, II[1] + .5, II[2] + .5]
    }
    iI.d(JI, {
      e: () => rI,
      i: () => pI
    })
  },
  42622: (II, JI, iI) => {
    iI.d(JI, {
      e: () => wI,
      i: () => gI
    });
    const pI = {
        files: {
          "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
          "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
        },
        dependencies: [],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  debugLog: () => debugLog\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:debugLog.ts\nfunction debugLog(message) {\n  console.log(`[debug] ${message}`);\n}\n\n// world-code-plugin:index.ts\nonPlayerJoin = (player) => {\n  api.log(`Player ${player} joined - Love from Debug Plugin!`);\n};\n',
        types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
      },
      rI = {
        files: {
          "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\n\nexport type DialogueOpts = {\n\t/** Shown above the line, such as a name. */\n\tspeakerName?: string | CustomTextStyling\n\t/** A preset such as "regular" or "gruff", or every synth parameter. Omit for a silent line. */\n\tvoice?: SpeechVoice\n\t/** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n\tdurationMs?: number\n}\n\nconst hideTimeouts: Record<PlayerId, TimeoutId> = {}\n\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item\'s icon inline\n * @param opts - The speaker\'s name, the voice that reads it out, and how long it stays up\n */\nexport function sayDialogue(playerId: PlayerId, text: DialogueText, opts: DialogueOpts = {}) {\n\tif (hideTimeouts[playerId] !== undefined) {\n\t\tclearTimeout(hideTimeouts[playerId])\n\t\t// Cleared first, so a line said again replays rather than matching the value already set\n\t\tapi.setClientOption(playerId, "dialogue", null)\n\t}\n\tapi.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice })\n\thideTimeouts[playerId] = setTimeout(\n\t\t() => {\n\t\t\tclearDialogue(playerId)\n\t\t},\n\t\topts.durationMs ?? DEFAULT_DURATION_MS,\n\t\tplayerId,\n\t)\n}\n\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\nexport function clearDialogue(playerId: PlayerId) {\n\tif (hideTimeouts[playerId] === undefined) {\n\t\treturn\n\t}\n\tclearTimeout(hideTimeouts[playerId])\n\tdelete hideTimeouts[playerId]\n\tapi.setClientOption(playerId, "dialogue", null)\n}\n\nonPlayerLeave = (playerId: PlayerId) => {\n\tdelete hideTimeouts[playerId]\n}\n'
        },
        dependencies: ["helpers"],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  clearDialogue: () => clearDialogue,\n  sayDialogue: () => sayDialogue\n});\nmodule.exports = __toCommonJS(index_exports);\nvar import_helpers = require("@plugins/helpers");\nvar DEFAULT_DURATION_MS = 6e3;\nvar hideTimeouts = {};\nfunction sayDialogue(playerId, text, opts = {}) {\n  if (hideTimeouts[playerId] !== void 0) {\n    (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n    api.setClientOption(playerId, "dialogue", null);\n  }\n  api.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice });\n  hideTimeouts[playerId] = (0, import_helpers.setTimeout)(\n    () => {\n      clearDialogue(playerId);\n    },\n    opts.durationMs ?? DEFAULT_DURATION_MS,\n    playerId\n  );\n}\nfunction clearDialogue(playerId) {\n  if (hideTimeouts[playerId] === void 0) {\n    return;\n  }\n  (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n  delete hideTimeouts[playerId];\n  api.setClientOption(playerId, "dialogue", null);\n}\nonPlayerLeave = (playerId) => {\n  delete hideTimeouts[playerId];\n};\n',
        types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every synth parameter. Omit for a silent line. */\n    voice?: SpeechVoice;\n    /** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n    durationMs?: number;\n};\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item's icon inline\n * @param opts - The speaker's name, the voice that reads it out, and how long it stays up\n */\ndeclare function sayDialogue(playerId: PlayerId, text: DialogueText, opts?: DialogueOpts): void;\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\ndeclare function clearDialogue(playerId: PlayerId): void;\n\nexport { clearDialogue, sayDialogue };\nexport type { DialogueOpts };\n"
      },
      mI = {
        files: {
          "chunk.ts": 'import { setTimeout } from "./timers"\n\n/**\n * Forces a chunk to be loaded.\n * @param x - The x coordinate of the chunk\n * @param y - The y coordinate of the chunk\n * @param z - The z coordinate of the chunk\n * @param onLoaded - The function to call when the chunk is loaded\n */\nexport function forceLoadChunk(x: number, y: number, z: number, onLoaded: () => void) {\n\tconst block = api.getBlock(x, y, z)\n\tif (block !== "Unloaded") {\n\t\tonLoaded()\n\t\treturn\n\t}\n\n\tsetTimeout(() => {\n\t\tforceLoadChunk(x, y, z, onLoaded)\n\t}, 100)\n}\n',
          "index.ts": 'import { handleTimers } from "./timers"\n\ntick = () => {\n\thandleTimers()\n}\n\nexport { setTimeout, setInterval, clearTimeout, clearInterval } from "./timers"\nexport type { TimeoutId, IntervalId } from "./timers"\nexport { forceLoadChunk } from "./chunk"\nexport { randomInt, shuffleArray, getRandomItem } from "./random"\n',
          "random.ts": "/**\n * Generates a random integer between min and max, inclusive.\n * @param min - The minimum value.\n * @param max - The maximum value.\n * @param includeMax - Whether to include the max value in the range. Defaults to false.\n * @returns A random integer between min and max, inclusive.\n */\nexport function randomInt(min: number, max: number, includeMax: boolean = false): number {\n\treturn Math.floor(Math.random() * (max - min + (includeMax ? 1 : 0))) + min\n}\n\n/**\n * Shuffles an array in place.\n * @param array - The array to shuffle.\n * @returns The shuffled array.\n */\nexport function shuffleArray<T>(array: T[]): T[] {\n\tfor (let i = 0; i < array.length; i++) {\n\t\tconst j = randomInt(i, array.length)\n\t\t;[array[i], array[j]] = [array[j], array[i]]\n\t}\n\treturn array\n}\n\n/**\n * Gets a random item from an array.\n * @param array - The array to get a random item from.\n * @returns A random item from the array.\n */\nexport function getRandomItem<T extends readonly any[]>(array: T): T[number]\nexport function getRandomItem<T>(array: readonly T[] | T[]): T | undefined {\n\treturn array[randomInt(0, array.length)]\n}\n",
          "timers.ts": 'import { PlayerId } from "@bloxd"\n\ndeclare const __brand: unique symbol\ntype Branded<T, B> = T & { [__brand]: B }\nexport type TimeoutId = Branded<number, "TimeoutId">\nexport type IntervalId = Branded<number, "IntervalId">\n\nlet nextTimeoutId: number = 1\nlet nextIntervalId: number = 1\ntype Callback = {\n\tcallback: () => void\n\tcallAt: number\n\tinterval?: number\n\tplayerId?: PlayerId\n}\nconst timeouts: Record<TimeoutId, Callback> = {}\nconst intervals: Record<IntervalId, Callback> = {}\n\n/**\n * Registers a function to be called after a delay.\n * @param callback - The callback to call when the timeout expires\n * @param delay - The delay in milliseconds before the callback is called\n * @param playerId - Optional playerId to tie the timeout to. If the player leaves, this timeout will be cleared\n * @returns The timeout id\n */\nexport function setTimeout(callback: () => void, delay: number, playerId?: PlayerId): TimeoutId {\n\tconst id = nextTimeoutId++\n\ttimeouts[id] = { callback, callAt: api.now() + delay, playerId }\n\treturn id as TimeoutId\n}\n\n/**\n * Registers a function to be called repeatedly every interval.\n * @param callback - The callback to call when the interval expires\n * @param interval - The interval in milliseconds before the callback is called\n * @param playerId - Optional playerId to tie the interval to. If the player leaves, this interval will be stopped\n * @returns The interval id\n */\nexport function setInterval(callback: () => void, interval: number, playerId?: PlayerId): IntervalId {\n\tconst id = nextIntervalId++\n\tintervals[id] = { callback, callAt: api.now() + interval, interval, playerId }\n\treturn id as IntervalId\n}\n\n/**\n * Clears a timeout.\n * @param id - The id of the timeout to clear\n */\nexport function clearTimeout(id: TimeoutId) {\n\tdelete timeouts[id]\n}\n\n/**\n * Clears an interval.\n * @param id - The id of the interval to clear\n */\nexport function clearInterval(id: IntervalId) {\n\tdelete intervals[id]\n}\n\nexport function handleTimers() {\n\tconst now = api.now()\n\tfor (const timeoutId in timeouts) {\n\t\tconst callback = timeouts[timeoutId]\n\t\tif (callback.callAt <= now) {\n\t\t\tif (!callback.playerId || api.checkValid(callback.playerId)) {\n\t\t\t\ttry {\n\t\t\t\t\tcallback.callback()\n\t\t\t\t} catch (e) {\n\t\t\t\t\tapi.log(`Error in timeout callback ${timeoutId}: ${e}`)\n\t\t\t\t}\n\t\t\t}\n\t\t\tdelete timeouts[timeoutId]\n\t\t}\n\t}\n\tfor (const intervalId in intervals) {\n\t\tconst callback = intervals[intervalId]\n\t\tif (callback.callAt <= now) {\n\t\t\tif (callback.playerId && !api.checkValid(callback.playerId)) {\n\t\t\t\tdelete intervals[intervalId]\n\t\t\t\tcontinue\n\t\t\t}\n\n\t\t\ttry {\n\t\t\t\tcallback.callback()\n\t\t\t} catch (e) {\n\t\t\t\tapi.log(`Error in interval callback ${intervalId}: ${e}`)\n\t\t\t}\n\t\t\tcallback.callAt += callback.interval\n\t\t}\n\t}\n}\n'
        },
        dependencies: [],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  clearInterval: () => clearInterval,\n  clearTimeout: () => clearTimeout,\n  forceLoadChunk: () => forceLoadChunk,\n  getRandomItem: () => getRandomItem,\n  randomInt: () => randomInt,\n  setInterval: () => setInterval,\n  setTimeout: () => setTimeout,\n  shuffleArray: () => shuffleArray\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:timers.ts\nvar nextTimeoutId = 1;\nvar nextIntervalId = 1;\nvar timeouts = {};\nvar intervals = {};\nfunction setTimeout(callback, delay, playerId) {\n  const id = nextTimeoutId++;\n  timeouts[id] = { callback, callAt: api.now() + delay, playerId };\n  return id;\n}\nfunction setInterval(callback, interval, playerId) {\n  const id = nextIntervalId++;\n  intervals[id] = { callback, callAt: api.now() + interval, interval, playerId };\n  return id;\n}\nfunction clearTimeout(id) {\n  delete timeouts[id];\n}\nfunction clearInterval(id) {\n  delete intervals[id];\n}\nfunction handleTimers() {\n  const now = api.now();\n  for (const timeoutId in timeouts) {\n    const callback = timeouts[timeoutId];\n    if (callback.callAt <= now) {\n      if (!callback.playerId || api.checkValid(callback.playerId)) {\n        try {\n          callback.callback();\n        } catch (e) {\n          api.log(`Error in timeout callback ${timeoutId}: ${e}`);\n        }\n      }\n      delete timeouts[timeoutId];\n    }\n  }\n  for (const intervalId in intervals) {\n    const callback = intervals[intervalId];\n    if (callback.callAt <= now) {\n      if (callback.playerId && !api.checkValid(callback.playerId)) {\n        delete intervals[intervalId];\n        continue;\n      }\n      try {\n        callback.callback();\n      } catch (e) {\n        api.log(`Error in interval callback ${intervalId}: ${e}`);\n      }\n      callback.callAt += callback.interval;\n    }\n  }\n}\n\n// world-code-plugin:chunk.ts\nfunction forceLoadChunk(x, y, z, onLoaded) {\n  const block = api.getBlock(x, y, z);\n  if (block !== "Unloaded") {\n    onLoaded();\n    return;\n  }\n  setTimeout(() => {\n    forceLoadChunk(x, y, z, onLoaded);\n  }, 100);\n}\n\n// world-code-plugin:random.ts\nfunction randomInt(min, max, includeMax = false) {\n  return Math.floor(Math.random() * (max - min + (includeMax ? 1 : 0))) + min;\n}\nfunction shuffleArray(array) {\n  for (let i = 0; i < array.length; i++) {\n    const j = randomInt(i, array.length);\n    [array[i], array[j]] = [array[j], array[i]];\n  }\n  return array;\n}\nfunction getRandomItem(array) {\n  return array[randomInt(0, array.length)];\n}\n\n// world-code-plugin:index.ts\ntick = () => {\n  handleTimers();\n};\n',
        types: 'import { PlayerId } from \'@bloxd\';\n\ndeclare const __brand: unique symbol;\ntype Branded<T, B> = T & {\n    [__brand]: B;\n};\ntype TimeoutId = Branded<number, "TimeoutId">;\ntype IntervalId = Branded<number, "IntervalId">;\n/**\n * Registers a function to be called after a delay.\n * @param callback - The callback to call when the timeout expires\n * @param delay - The delay in milliseconds before the callback is called\n * @param playerId - Optional playerId to tie the timeout to. If the player leaves, this timeout will be cleared\n * @returns The timeout id\n */\ndeclare function setTimeout(callback: () => void, delay: number, playerId?: PlayerId): TimeoutId;\n/**\n * Registers a function to be called repeatedly every interval.\n * @param callback - The callback to call when the interval expires\n * @param interval - The interval in milliseconds before the callback is called\n * @param playerId - Optional playerId to tie the interval to. If the player leaves, this interval will be stopped\n * @returns The interval id\n */\ndeclare function setInterval(callback: () => void, interval: number, playerId?: PlayerId): IntervalId;\n/**\n * Clears a timeout.\n * @param id - The id of the timeout to clear\n */\ndeclare function clearTimeout(id: TimeoutId): void;\n/**\n * Clears an interval.\n * @param id - The id of the interval to clear\n */\ndeclare function clearInterval(id: IntervalId): void;\n\n/**\n * Forces a chunk to be loaded.\n * @param x - The x coordinate of the chunk\n * @param y - The y coordinate of the chunk\n * @param z - The z coordinate of the chunk\n * @param onLoaded - The function to call when the chunk is loaded\n */\ndeclare function forceLoadChunk(x: number, y: number, z: number, onLoaded: () => void): void;\n\n/**\n * Generates a random integer between min and max, inclusive.\n * @param min - The minimum value.\n * @param max - The maximum value.\n * @param includeMax - Whether to include the max value in the range. Defaults to false.\n * @returns A random integer between min and max, inclusive.\n */\ndeclare function randomInt(min: number, max: number, includeMax?: boolean): number;\n/**\n * Shuffles an array in place.\n * @param array - The array to shuffle.\n * @returns The shuffled array.\n */\ndeclare function shuffleArray<T>(array: T[]): T[];\n/**\n * Gets a random item from an array.\n * @param array - The array to get a random item from.\n * @returns A random item from the array.\n */\ndeclare function getRandomItem<T extends readonly any[]>(array: T): T[number];\n\nexport { clearInterval, clearTimeout, forceLoadChunk, getRandomItem, randomInt, setInterval, setTimeout, shuffleArray };\nexport type { IntervalId, TimeoutId };\n'
      },
      EI = {
        files: {
          "MapVoter.ts": 'import { PlayerId } from "@bloxd"\nimport { BaseMapInfo, BaseTeamInfo } from "./types"\nimport { SessionBasedPlayer } from "./SessionBasedPlayer"\nimport { shuffleArray, getRandomItem, setTimeout } from "@plugins/helpers"\n\nconst MAP_VOTING_CATEGORY = "__SBG_MAP_VOTING__"\nconst MAP_VOTING_ITEM_PREFIX = "__SBG_MAP_"\n\nconst MAP_OPTION_COUNT = 4\n\nexport class MapVoter<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>> {\n\tprivate possibleMapOptions: MapInfo[] = []\n\tprivate mapVotes: Record<PlayerId, MapInfo["name"]> = {}\n\tprivate mapVotingActive: boolean = false\n\n\tconstructor(\n\t\treadonly maps: readonly MapInfo[],\n\t\treadonly players: Record<PlayerId, SessionBasedPlayer<TeamInfo, MapInfo>>,\n\t) {}\n\n\tcreateMapVoting(): void {\n\t\tif (this.mapVotingActive) {\n\t\t\treturn\n\t\t}\n\t\tthis.mapVotingActive = true\n\t\tapi.configureShopCategory(MAP_VOTING_CATEGORY, {\n\t\t\tcustomTitle: "Map Voting",\n\t\t\tsortPriority: 0.5,\n\t\t})\n\n\t\t// Delete previous map options\n\t\tfor (const map of this.possibleMapOptions) {\n\t\t\tapi.deleteShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`)\n\t\t}\n\n\t\tconst possibleOptions = this.maps.slice()\n\t\tshuffleArray(possibleOptions)\n\t\tthis.possibleMapOptions = possibleOptions.slice(0, MAP_OPTION_COUNT)\n\t\tfor (const map of this.possibleMapOptions) {\n\t\t\tapi.createShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`, {\n\t\t\t\timage: map.icon,\n\t\t\t\tcustomTitle: map.name,\n\t\t\t\tcanBuy: true,\n\t\t\t\tbuyButtonText: "Votes: 0",\n\t\t\t})\n\t\t}\n\n\t\tsetTimeout(() => {\n\t\t\tfor (const playerId in this.players) {\n\t\t\t\tapi.openShop(playerId, false, MAP_VOTING_CATEGORY)\n\t\t\t}\n\t\t}, 100)\n\t}\n\n\tonMapVote(playerId: PlayerId, categoryKey: string, shopItemKey: string) {\n\t\tif (categoryKey !== MAP_VOTING_CATEGORY) {\n\t\t\treturn\n\t\t}\n\t\tif (!this.mapVotingActive) {\n\t\t\treturn\n\t\t}\n\t\tif (!shopItemKey.startsWith(MAP_VOTING_ITEM_PREFIX)) {\n\t\t\treturn\n\t\t}\n\t\tconst mapName = shopItemKey.replace(MAP_VOTING_ITEM_PREFIX, "")\n\t\tif (\n\t\t\t!this.possibleMapOptions.some((map) => {\n\t\t\t\treturn map.name === mapName\n\t\t\t})\n\t\t) {\n\t\t\treturn\n\t\t}\n\t\tconst hadVotedBefore = !!this.mapVotes[playerId]\n\t\tthis.mapVotes[playerId] = mapName\n\t\tthis.updateMapVotingForPlayer(playerId)\n\t\tthis.updateMapCountsForEveryone()\n\t\tif (!hadVotedBefore) {\n\t\t\tapi.openShop(playerId, true)\n\t\t}\n\t}\n\n\tonPlayerJoin(playerId: PlayerId) {\n\t\tif (!this.mapVotingActive) {\n\t\t\treturn\n\t\t}\n\t\tthis.updateMapVotingForPlayer(playerId)\n\t\tsetTimeout(\n\t\t\t() => {\n\t\t\t\tapi.openShop(playerId, false, MAP_VOTING_CATEGORY)\n\t\t\t},\n\t\t\t100,\n\t\t\tplayerId,\n\t\t)\n\t}\n\n\tonPlayerLeave(playerId: PlayerId) {\n\t\tif (!this.mapVotingActive) {\n\t\t\treturn\n\t\t}\n\t\tdelete this.mapVotes[playerId]\n\t\tthis.updateMapCountsForEveryone()\n\t}\n\n\tprivate updateMapCountsForEveryone() {\n\t\tfor (const map of this.possibleMapOptions) {\n\t\t\tconst votes = Object.values(this.mapVotes).filter((v) => {\n\t\t\t\treturn v === map.name\n\t\t\t}).length\n\t\t\tapi.updateShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`, {\n\t\t\t\tbuyButtonText: `Votes: ${votes}`,\n\t\t\t})\n\t\t}\n\t}\n\tprivate updateMapVotingForPlayer(playerId: PlayerId) {\n\t\tapi.configureShopCategoryForPlayer(playerId, MAP_VOTING_CATEGORY, {\n\t\t\tredDot: !this.mapVotes[playerId],\n\t\t})\n\t\tfor (const map of this.possibleMapOptions) {\n\t\t\tapi.updateShopItemForPlayer(playerId, MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`, {\n\t\t\t\tcanBuy: this.mapVotes[playerId] !== map.name,\n\t\t\t\tisSelected: this.mapVotes[playerId] === map.name,\n\t\t\t})\n\t\t}\n\t}\n\n\tendMapVoting() {\n\t\tif (!this.mapVotingActive) {\n\t\t\treturn\n\t\t}\n\t\tthis.mapVotingActive = false\n\t\tfor (const map of this.possibleMapOptions) {\n\t\t\tapi.deleteShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`)\n\t\t}\n\t\tthis.possibleMapOptions = []\n\t\tthis.mapVotes = {}\n\t}\n\n\tchooseMap(): MapInfo {\n\t\tif (!this.mapVotingActive) {\n\t\t\treturn null\n\t\t}\n\t\tconst votedPlayers = Object.keys(this.mapVotes)\n\t\tif (votedPlayers.length === 0) {\n\t\t\treturn getRandomItem(this.possibleMapOptions)\n\t\t}\n\n\t\tconst randomPlayer = getRandomItem(votedPlayers)\n\t\tconst choice = this.mapVotes[randomPlayer]\n\t\treturn this.maps.find((map) => {\n\t\t\treturn map.name === choice\n\t\t})\n\t}\n}\n',
          "SessionBasedGame.ts": 'import { BaseTeamInfo, BaseMapInfo, SessionBasedGameSetupOptions, MapSource } from "./types"\nimport { SessionBasedPlayer } from "./SessionBasedPlayer"\nimport { BlockName, CustomTextStyling, PlayerId, Pos } from "@bloxd"\nimport { style, getDimensions, getLowHigh, displayMs, getSourceRect } from "./helpers"\nimport { forceLoadChunk, setInterval, setTimeout, shuffleArray, getRandomItem } from "@plugins/helpers"\nimport { MapVoter } from "./MapVoter"\n\nexport class SessionBasedGame<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>, Player extends SessionBasedPlayer<TeamInfo, MapInfo>> {\n\tgamePhase: "beforeGame" | "inGame" | "gameFinished" = "beforeGame"\n\tprivate startingRound = false\n\tprivate players: Record<PlayerId, Player> = {}\n\tmap: MapInfo | null = null\n\tprivate gameStartTime: number = 0\n\tprivate startGameAt: number = Infinity\n\tprivate endGameAt: number = Infinity\n\tprivate mapVoter: MapVoter<TeamInfo, MapInfo>\n\t/** Bumped by each loadMap, so a paste or clear still waiting on a chunk to load can\'t overwrite the next map */\n\tprivate mapLoadGeneration = 0\n\n\tmessageColours = {\n\t\terror: "#ff0000",\n\t\tsuccess: "#00ff00",\n\t\tinfo: "#ffffff",\n\t}\n\n\tprivate get playersForFullLobby() {\n\t\treturn this.gameOptions.teams.reduce((a, b) => {\n\t\t\treturn a + b.maxPlayers\n\t\t}, 0)\n\t}\n\n\tprivate get playerCount() {\n\t\treturn Object.keys(this.players).length\n\t}\n\n\tconstructor(readonly gameOptions: Required<SessionBasedGameSetupOptions<TeamInfo, MapInfo, Player>>) {\n\t\tthis.mapVoter = new MapVoter(this.gameOptions.maps, this.players)\n\t\tthis.resetGame(false)\n\t\tsetInterval(() => {\n\t\t\tthis.sendRightInfoText()\n\t\t}, 1000)\n\t}\n\n\t/**\n\t * Gets the player object for a given player ID.\n\t * @param playerId The player ID to get the player for\n\t */\n\tgetPlayer(playerId: PlayerId) {\n\t\treturn this.players[playerId]\n\t}\n\n\t/**\n\t * Gets all the players in the game, including spectators.\n\t * @returns An iterator of all the players in the game.\n\t */\n\t*getPlayers(): Generator<Player> {\n\t\tfor (const playerId in this.players) {\n\t\t\tyield this.players[playerId]\n\t\t}\n\t}\n\n\tgetStartingInText(): string | CustomTextStyling {\n\t\tif (this.gamePhase !== "beforeGame") {\n\t\t\treturn []\n\t\t}\n\t\tconst timeLeft = this.startGameAt - api.now()\n\t\tif (timeLeft < 0) {\n\t\t\treturn []\n\t\t}\n\t\treturn [\n\t\t\t...style({ translationKey: "sessionBasedGame:startingIn" }, this.messageColours.info),\n\t\t\t" ",\n\t\t\t...style(`${displayMs(timeLeft)}`, timeLeft < 10_000 ? this.messageColours.success : this.messageColours.info),\n\t\t]\n\t}\n\t/**\n\t * Gives all players coloured armour based on their team name. Spectators will get black armour.\n\t * If their team name is not a valid colour, they will be skipped.\n\t */\n\tgiveColouredArmourToEveryone() {\n\t\tfor (const playerId in this.players) {\n\t\t\tconst player = this.players[playerId]\n\t\t\tconst prefix = player.team ? player.team.name : "Black"\n\t\t\ttry {\n\t\t\t\tapi.setItemSlot(playerId, 46, `${prefix} Wood Helmet`)\n\t\t\t\tapi.setItemSlot(playerId, 47, `${prefix} Wood Chestplate`)\n\t\t\t\tapi.setItemSlot(playerId, 48, `${prefix} Wood Gauntlets`)\n\t\t\t\tapi.setItemSlot(playerId, 49, `${prefix} Wood Leggings`)\n\t\t\t\tapi.setItemSlot(playerId, 50, `${prefix} Wood Boots`)\n\t\t\t} catch (e) {\n\t\t\t\tapi.log(`Error giving coloured armour to player ${playerId}: ${e}`)\n\t\t\t}\n\t\t}\n\t}\n\n\tonPlayerJoin(playerId: PlayerId) {\n\t\tthis.players[playerId] = new this.gameOptions.playerConstructor(playerId, this)\n\t\tthis.mapVoter.onPlayerJoin(playerId)\n\t\tthis.updateTimeTillStart()\n\t}\n\n\tonPlayerLeave(playerId: PlayerId) {\n\t\tif (!this.players[playerId]) {\n\t\t\treturn\n\t\t}\n\t\tif (this.gamePhase === "beforeGame") {\n\t\t\tconst requestedTeam = this.players[playerId].requestedTeam\n\t\t\tif (requestedTeam) {\n\t\t\t\tthis.placeTeamPad(requestedTeam.name, false)\n\t\t\t}\n\t\t}\n\t\tdelete this.players[playerId]\n\t\tthis.checkWin()\n\t\tthis.mapVoter.onPlayerLeave(playerId)\n\t}\n\n\tonPlayerDie(playerId: PlayerId) {\n\t\tthis.checkWin()\n\t}\n\n\tcheckWin() {\n\t\tif (this.gamePhase !== "inGame") {\n\t\t\treturn\n\t\t}\n\t\tconst teamsAlive = this.getTeamsAlive()\n\t\tif (teamsAlive.length === 1) {\n\t\t\tthis.makeTeamWin(teamsAlive[0])\n\t\t}\n\t}\n\n\tonPlayerChat(playerId: PlayerId, message: string) {\n\t\treturn this.players[playerId].onMessage()\n\t}\n\n\tonPlayerBoughtShopItem(playerId: PlayerId, categoryKey: string, itemKey: string) {\n\t\tthis.mapVoter.onMapVote(playerId, categoryKey, itemKey)\n\t}\n\n\t/**\n\t * A match\'s spectators may not hit mobs: each new mob turns every player\'s canAttack on for it, so the spectator\'s own\n\t * canAttack settings can\'t stop them. Lobby players, who also carry isSpectating, still may.\n\t */\n\tonPlayerDamagingMob(playerId: PlayerId): "preventDamage" | undefined {\n\t\tif (this.gamePhase !== "beforeGame" && this.players[playerId]?.isSpectating) {\n\t\t\treturn "preventDamage"\n\t\t}\n\t\treturn undefined\n\t}\n\n\ttick() {\n\t\tthis.checkGameTransition()\n\t}\n\n\tprivate getTeamsAlive() {\n\t\tconst teamsAlive: TeamInfo[] = []\n\t\tfor (const playerId in this.players) {\n\t\t\tconst player = this.players[playerId]\n\t\t\tif (player.team && !teamsAlive.includes(player.team)) {\n\t\t\t\tteamsAlive.push(player.team)\n\t\t\t}\n\t\t}\n\t\treturn teamsAlive\n\t}\n\n\tprivate updateTimeTillStart() {\n\t\tif (this.gamePhase === "beforeGame" && this.playerCount >= this.playersForFullLobby) {\n\t\t\tthis.setStartGame(this.gameOptions.fullLobbyStartInSecs)\n\t\t}\n\t}\n\n\tprivate setStartGame(startInSecs: number) {\n\t\tconst newStartAt = api.now() + startInSecs * 1000\n\t\tthis.startGameAt = Math.min(this.startGameAt, newStartAt)\n\t\tapi.broadcastMessage(style(`Starting in ${startInSecs}s...`, this.messageColours.info))\n\t}\n\n\tprivate checkGameTransition() {\n\t\tif (this.gamePhase === "beforeGame") {\n\t\t\tconst timeLeft = this.startGameAt - api.now()\n\t\t\tif (timeLeft < 0) {\n\t\t\t\tif (this.playerCount < 2) {\n\t\t\t\t\tapi.broadcastMessage(style("Not enough players to start game", this.messageColours.error))\n\t\t\t\t\tthis.startGameAt = Infinity\n\t\t\t\t\tthis.setStartGame(this.gameOptions.emptyLobbyStartInSecs)\n\t\t\t\t} else {\n\t\t\t\t\tthis.startGame()\n\t\t\t\t}\n\t\t\t\treturn\n\t\t\t} else if (timeLeft < 5_000) {\n\t\t\t\tconst secsLeft = Math.ceil(timeLeft / 1000)\n\t\t\t\tfor (const playerId in this.players) {\n\t\t\t\t\tapi.setClientOption(playerId, "middleTextUpper", style(`Game starts in ${secsLeft} seconds`, this.messageColours.info))\n\t\t\t\t}\n\t\t\t} else {\n\t\t\t\tfor (const playerId in this.players) {\n\t\t\t\t\tapi.setClientOption(playerId, "middleTextUpper", [])\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t\tif (this.gamePhase === "gameFinished") {\n\t\t\tconst timeLeft = this.endGameAt - api.now()\n\t\t\tif (timeLeft < 0) {\n\t\t\t\tthis.resetGame(true)\n\t\t\t} else if (timeLeft < 5_000) {\n\t\t\t\tconst secsLeft = Math.ceil(timeLeft / 1000)\n\t\t\t\tfor (const playerId in this.players) {\n\t\t\t\t\tapi.setClientOption(playerId, "middleTextUpper", style(`Game ends in ${secsLeft} seconds`, this.messageColours.info))\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n\n\tprivate sendRightInfoText() {\n\t\tfor (const playerId in this.players) {\n\t\t\tconst rightInfoText = this.gameOptions.getRightInfoText(this.players[playerId])\n\t\t\tif (rightInfoText) {\n\t\t\t\tapi.setClientOption(playerId, "RightInfoText", rightInfoText)\n\t\t\t}\n\t\t}\n\t}\n\n\tprivate loadMap(source: MapSource) {\n\t\tconst rect = getSourceRect(source)\n\t\tconst mapDimensions = getDimensions(rect)\n\t\tconst { low: mapLow } = getLowHigh(rect)\n\n\t\tconst { low: playAreaLow, high: playAreaHigh } = getLowHigh(this.gameOptions.playAreaRect)\n\t\tconst generation = ++this.mapLoadGeneration\n\t\tconst isCurrent = () => {\n\t\t\treturn generation === this.mapLoadGeneration\n\t\t}\n\n\t\tfor (let x = 0; x < mapDimensions.l; x += 32) {\n\t\t\tfor (let y = 0; y < mapDimensions.w; y += 32) {\n\t\t\t\tfor (let z = 0; z < mapDimensions.h; z += 32) {\n\t\t\t\t\tconst mapChunkPos: Pos = [mapLow[0] + x, mapLow[1] + y, mapLow[2] + z]\n\t\t\t\t\tconst playAreaChunkPos: Pos = [playAreaLow[0] + x, playAreaLow[1] + y, playAreaLow[2] + z]\n\n\t\t\t\t\tif (source.schematic !== undefined) {\n\t\t\t\t\t\tapi.setChunkAsSchematic(source.schematic, mapChunkPos, playAreaChunkPos)\n\t\t\t\t\t} else {\n\t\t\t\t\t\tforceLoadChunk(mapChunkPos[0], mapChunkPos[1], mapChunkPos[2], () => {\n\t\t\t\t\t\t\tif (isCurrent()) {\n\t\t\t\t\t\t\t\tapi.copyChunk(mapChunkPos, playAreaChunkPos)\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t})\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\n\t\t// Replace the rest of the play area with air\n\t\tconst mapEnd: Pos = [playAreaLow[0] + mapDimensions.l, playAreaLow[1] + mapDimensions.w, playAreaLow[2] + mapDimensions.h]\n\t\tclearPlayAreaOutsideSource(playAreaLow, playAreaHigh, mapEnd, isCurrent)\n\t}\n\n\tprivate startGame() {\n\t\tapi.setMaxPlayers(1, this.playersForFullLobby + this.gameOptions.maxSpectators)\n\n\t\tthis.assignTeams()\n\n\t\tthis.map = null\n\t\tif (this.gameOptions.mapVotingEnabled) {\n\t\t\tthis.map = this.mapVoter.chooseMap()\n\t\t\tthis.mapVoter.endMapVoting()\n\t\t}\n\n\t\tif (!this.map) {\n\t\t\tthis.map = getRandomItem(this.gameOptions.maps)\n\t\t}\n\n\t\t// finally: a throw here leaves the game in beforeGame, and a startingRound stuck true\n\t\t// would fade every player in the lobby it resets to\n\t\tthis.startingRound = true\n\t\ttry {\n\t\t\tfor (const playerId in this.players) {\n\t\t\t\tapi.setClientOption(playerId, "middleTextUpper", [])\n\t\t\t\tif (this.players[playerId].team) {\n\t\t\t\t\tthis.players[playerId].startPlaying()\n\t\t\t\t} else {\n\t\t\t\t\tthis.players[playerId].startSpectating()\n\t\t\t\t}\n\t\t\t}\n\n\t\t\tthis.loadMap(this.map.source)\n\n\t\t\tthis.gameStartTime = api.now()\n\t\t\tthis.gamePhase = "inGame"\n\t\t} finally {\n\t\t\tthis.startingRound = false\n\t\t}\n\t\tthis.gameOptions.onStart()\n\t}\n\n\t/**\n\t * Whether spectators should render faded. gamePhase can\'t be read directly: it only flips to\n\t * "inGame" once startGame() has started every player, and the sit-out spectators it makes\n\t * along the way need fading too.\n\t */\n\tspectatorsAreFaded(): boolean {\n\t\treturn this.startingRound || this.gamePhase === "inGame"\n\t}\n\n\tprivate assignTeams() {\n\t\tconst teamCounts = Object.fromEntries(\n\t\t\tthis.gameOptions.teams.map((team) => {\n\t\t\t\treturn [team.name, 0]\n\t\t\t}),\n\t\t) as Record<string, number>\n\t\tconst requestedPlayers: PlayerId[] = []\n\t\tconst unrequestedPlayers: PlayerId[] = []\n\t\tfor (const playerId in this.players) {\n\t\t\tconst player = this.players[playerId]\n\t\t\tif (player.requestedTeam) {\n\t\t\t\trequestedPlayers.push(playerId)\n\t\t\t} else {\n\t\t\t\tunrequestedPlayers.push(playerId)\n\t\t\t}\n\t\t}\n\t\tshuffleArray(unrequestedPlayers)\n\t\tconst playerIds = [...requestedPlayers, ...unrequestedPlayers]\n\t\tfor (const playerId of playerIds) {\n\t\t\tconst player = this.players[playerId]\n\t\t\tif (player.requestedTeam) {\n\t\t\t\tplayer.team = player.requestedTeam\n\t\t\t\tteamCounts[player.requestedTeam.name]++\n\t\t\t\tcontinue\n\t\t\t}\n\t\t\tlet smallestTeamPlayers = Infinity\n\t\t\tlet smallestTeam: TeamInfo | null = null\n\t\t\tfor (const team of this.gameOptions.teams) {\n\t\t\t\tconst numOnTeam = teamCounts[team.name]\n\t\t\t\tif (numOnTeam < smallestTeamPlayers && numOnTeam < team.maxPlayers) {\n\t\t\t\t\tsmallestTeamPlayers = numOnTeam\n\t\t\t\t\tsmallestTeam = team\n\t\t\t\t}\n\t\t\t}\n\t\t\tif (smallestTeam === null) {\n\t\t\t\tcontinue\n\t\t\t}\n\t\t\tthis.players[playerId].team = smallestTeam\n\t\t\tteamCounts[smallestTeam.name]++\n\t\t}\n\t}\n\n\t/**\n\t * Manually sets a team to win the game. Will begin the game reset timer to restart the game.#\n\t * Automatically called when there is only one team left.\n\t * @param winningTeam - The team object that won the game.\n\t */\n\tmakeTeamWin(winningTeam: TeamInfo | null) {\n\t\tif (this.gamePhase !== "inGame") {\n\t\t\treturn\n\t\t}\n\t\tthis.gamePhase = "gameFinished"\n\t\tthis.gameOptions.onFinish(winningTeam)\n\t\tthis.endGameAt = api.now() + this.gameOptions.gameResetInSecs * 1000\n\t}\n\n\tprivate resetGame(restart: boolean) {\n\t\tthis.gamePhase = "beforeGame"\n\t\tthis.startGameAt = Infinity\n\t\tthis.endGameAt = Infinity\n\t\tfor (const playerId in this.players) {\n\t\t\tconst player = this.players[playerId]\n\t\t\tplayer.startSpectating()\n\t\t\tplayer.requestedTeam = null\n\t\t\tif (restart) {\n\t\t\t\tapi.killLifeform(playerId)\n\t\t\t}\n\t\t}\n\t\tapi.setMaxPlayers(this.playersForFullLobby, this.playersForFullLobby + this.gameOptions.maxSpectators)\n\t\tthis.loadMap(this.gameOptions.lobby.source)\n\t\tif (this.gameOptions.lobby.teamPads) {\n\t\t\tthis.placeTeamPads()\n\t\t}\n\t\tthis.setStartGame(this.gameOptions.emptyLobbyStartInSecs)\n\t\tif (this.gameOptions.mapVotingEnabled) {\n\t\t\tthis.mapVoter.createMapVoting()\n\t\t}\n\t}\n\n\tonBlockStandStart(playerId: PlayerId, x: number, y: number, z: number, blockName: BlockName) {\n\t\tif (!this.gameOptions.lobby.teamPads) {\n\t\t\treturn\n\t\t}\n\t\tif (this.gamePhase !== "beforeGame") {\n\t\t\treturn\n\t\t}\n\t\tconst player = this.players[playerId]\n\t\tlet team: TeamInfo | null = null\n\t\tconst { low: playAreaLow, high: playAreaHigh } = getLowHigh(this.gameOptions.playAreaRect)\n\t\tfor (const teamPadName in this.gameOptions.lobby.teamPads) {\n\t\t\tconst teamPadInfo = this.gameOptions.lobby.teamPads[teamPadName]\n\t\t\tconst { low: rectLow, high: rectHigh } = getLowHigh(teamPadInfo.rect)\n\t\t\trectLow[0] += playAreaLow[0]\n\t\t\trectLow[1] += playAreaLow[1]\n\t\t\trectLow[2] += playAreaLow[2]\n\t\t\trectHigh[0] += playAreaLow[0]\n\t\t\trectHigh[1] += playAreaLow[1]\n\t\t\trectHigh[2] += playAreaLow[2]\n\t\t\tif (api.isInsideRect([x, y, z], rectLow, rectHigh)) {\n\t\t\t\tteam = this.gameOptions.teams.find((team) => {\n\t\t\t\t\treturn team.name === teamPadName\n\t\t\t\t})\n\t\t\t\tbreak\n\t\t\t}\n\t\t}\n\t\tif (!team) {\n\t\t\treturn\n\t\t}\n\n\t\tconst oldTeam = player.requestedTeam\n\t\tif (oldTeam === team) {\n\t\t\treturn\n\t\t}\n\n\t\tlet requestCount = 0\n\t\tfor (const playerId in this.players) {\n\t\t\tconst player = this.players[playerId]\n\t\t\tif (player.requestedTeam === team) {\n\t\t\t\trequestCount++\n\t\t\t}\n\t\t}\n\n\t\tif (player.qTextId) {\n\t\t\tapi.removeFromQueue(player.qTextId)\n\t\t}\n\t\tif (requestCount >= team.maxPlayers) {\n\t\t\tif (player.requestedTeam !== team) {\n\t\t\t\tplayer.qTextId = api.queueMiddleTextLower(playerId, style(`${team.name} team is full`, this.messageColours.error), 1000)\n\t\t\t}\n\t\t\t// Unneeded, but nice sanity check\n\t\t\tthis.placeTeamPad(team.name, true)\n\t\t\treturn\n\t\t}\n\n\t\tplayer.requestedTeam = team\n\n\t\tplayer.qTextId = api.queueMiddleTextLower(playerId, style(`${team.name} team selected`, this.messageColours.success), 1000)\n\t\tif (oldTeam !== team) {\n\t\t\tif (oldTeam) {\n\t\t\t\tthis.placeTeamPad(oldTeam.name, false)\n\t\t\t}\n\t\t\tconst isFull = requestCount + 1 >= team.maxPlayers\n\t\t\tthis.placeTeamPad(team.name, isFull)\n\t\t}\n\t}\n\n\tprivate placeTeamPad(teamName: string, full: boolean) {\n\t\tconst { low: playAreaLow } = getLowHigh(this.gameOptions.playAreaRect)\n\t\tconst { rect, emptyBlock, fullBlock } = this.gameOptions.lobby.teamPads[teamName]\n\t\t// Only force load the first chunk - assumes the rest of the chunk is already loaded\n\t\tconst { low: rectLow, high: rectHigh } = getLowHigh(rect)\n\t\tfor (let x = rectLow[0] + playAreaLow[0]; x <= rectHigh[0] + playAreaLow[0]; x += 32) {\n\t\t\tfor (let y = rectLow[1] + playAreaLow[1]; y <= rectHigh[1] + playAreaLow[1]; y += 32) {\n\t\t\t\tfor (let z = rectLow[2] + playAreaLow[2]; z <= rectHigh[2] + playAreaLow[2]; z += 32) {\n\t\t\t\t\tforceLoadChunk(x, y, z, () => {\n\t\t\t\t\t\tconst endX = Math.min(x + 31, rectHigh[0] + playAreaLow[0])\n\t\t\t\t\t\tconst endY = Math.min(y + 31, rectHigh[1] + playAreaLow[1])\n\t\t\t\t\t\tconst endZ = Math.min(z + 31, rectHigh[2] + playAreaLow[2])\n\t\t\t\t\t\tfillBox([x, y, z], [endX, endY, endZ], full ? fullBlock : emptyBlock)\n\t\t\t\t\t})\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n\n\tprivate placeTeamPads() {\n\t\tfor (const teamName in this.gameOptions.lobby.teamPads) {\n\t\t\tthis.placeTeamPad(teamName, false)\n\t\t}\n\t}\n}\n\n/**\n * Empties the play area outside the pasted source\'s [low, sourceHigh): every chunk of the chunk-aligned [low, high), and the\n * far faces at high, which players may build on too (setCanChangeBlockRect is inclusive). Clears one such chunk block by\n * block and copies it over the rest, as filling every leftover chunk that way could pass World Code\'s init time limit.\n */\nfunction clearPlayAreaOutsideSource(low: Pos, high: Pos, sourceHigh: Pos, isCurrent: () => boolean) {\n\tif (!(low[0] < high[0] && low[1] < high[1] && low[2] < high[2])) {\n\t\treturn\n\t}\n\tfillBox([high[0], low[1], low[2]], [high[0], high[1], high[2]], "Air")\n\tfillBox([low[0], high[1], low[2]], [high[0] - 1, high[1], high[2]], "Air")\n\tfillBox([low[0], low[1], high[2]], [high[0] - 1, high[1] - 1, high[2]], "Air")\n\n\tconst chunks: Pos[] = []\n\tfor (let x = low[0]; x < high[0]; x += 32) {\n\t\tfor (let y = low[1]; y < high[1]; y += 32) {\n\t\t\tfor (let z = low[2]; z < high[2]; z += 32) {\n\t\t\t\tif (x < sourceHigh[0] && y < sourceHigh[1] && z < sourceHigh[2]) {\n\t\t\t\t\tcontinue\n\t\t\t\t}\n\t\t\t\tchunks.push([x, y, z])\n\t\t\t}\n\t\t}\n\t}\n\tif (chunks.length === 0) {\n\t\treturn\n\t}\n\tconst clear = () => {\n\t\tif (!isCurrent()) {\n\t\t\treturn\n\t\t}\n\t\t// copyChunk skips an unloaded source: clear a loaded chunk, or wait for one (copying into an unloaded chunk works)\n\t\tconst emptyChunk = chunks.find((chunk) => {\n\t\t\treturn api.getBlock(chunk[0], chunk[1], chunk[2]) !== "Unloaded"\n\t\t})\n\t\tif (!emptyChunk) {\n\t\t\tsetTimeout(clear, 100)\n\t\t\treturn\n\t\t}\n\t\tfillBox(emptyChunk, [emptyChunk[0] + 31, emptyChunk[1] + 31, emptyChunk[2] + 31], "Air")\n\t\tfor (const chunk of chunks) {\n\t\t\tif (chunk !== emptyChunk) {\n\t\t\t\tapi.copyChunk(emptyChunk, chunk)\n\t\t\t}\n\t\t}\n\t}\n\tclear()\n}\n\nfunction fillBox(pos1: Pos, pos2: Pos, block: BlockName) {\n\t// api.setBlockRect caps at 360 blocks; slice along Z, then Y, then X so each call stays under the cap.\n\tconst maxRectVol = 360\n\tconst {\n\t\tlow: [x1, y1, z1],\n\t\thigh: [x2, y2, z2],\n\t} = getLowHigh([pos1, pos2])\n\tconst zSizeFull = z2 - z1 + 1\n\tconst zStep = Math.min(zSizeFull, maxRectVol)\n\tfor (let z = z1; z <= z2; z += zStep) {\n\t\tconst zEnd = Math.min(z2, z + zStep - 1)\n\t\tconst zSize = zEnd - z + 1\n\t\tconst yStep = Math.max(1, Math.floor(maxRectVol / zSize))\n\t\tfor (let y = y1; y <= y2; y += yStep) {\n\t\t\tconst yEnd = Math.min(y2, y + yStep - 1)\n\t\t\tconst yz = (yEnd - y + 1) * zSize\n\t\t\tconst xStep = Math.max(1, Math.floor(maxRectVol / yz))\n\t\t\tfor (let x = x1; x <= x2; x += xStep) {\n\t\t\t\tconst xEnd = Math.min(x2, x + xStep - 1)\n\t\t\t\tapi.setBlockRect([x, y, z], [xEnd, yEnd, zEnd], block)\n\t\t\t}\n\t\t}\n\t}\n}\n',
          "SessionBasedPlayer.ts": 'import { BaseTeamInfo, BaseMapInfo } from "./types"\nimport { ChatTags, PlayerId, Pos, RecursiveReadonly } from "@bloxd"\nimport { SessionBasedGame } from "./SessionBasedGame"\nimport { style, getLowHigh } from "./helpers"\n\n/** Opacity a spectator renders at. Only other spectators can see them, and themselves in third person. */\nexport const SPECTATOR_OPACITY = 0.5\n\nexport class SessionBasedPlayer<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>> {\n\tisSpectating = true\n\tteam: TeamInfo | null = null\n\trequestedTeam: TeamInfo | null = null\n\tqTextId: string | null = null\n\n\tconstructor(\n\t\treadonly playerId: PlayerId,\n\t\treadonly game: SessionBasedGame<TeamInfo, MapInfo, SessionBasedPlayer<TeamInfo, MapInfo>>,\n\t) {\n\t\tapi.setPlayerGamemode(this.playerId, "survival")\n\t\tthis.startSpectating()\n\t\tthis.spawn()\n\t}\n\n\tprivate spawn() {\n\t\tconst spawnPosition = this.onRespawnRequest()\n\t\tif (spawnPosition) {\n\t\t\tapi.setPosition(this.playerId, spawnPosition)\n\t\t}\n\t}\n\n\t/**\n\t * Sets the player as playing the game, setting their health, shields, and other settings.\n\t * Automatically called at the start of a game for players assigned to a team.\n\t */\n\tstartPlaying() {\n\t\tthis.isSpectating = false\n\t\tconst maxHealth = api.getClientOption(this.playerId, "maxHealth")\n\t\tapi.setHealth(this.playerId, maxHealth)\n\t\tif (api.getHealth(this.playerId) !== null) {\n\t\t\tapi.setShieldAmount(this.playerId, api.getClientOption(this.playerId, "initialShield"))\n\t\t}\n\t\tapi.setClientOptions(this.playerId, {\n\t\t\tinitialHealth: maxHealth,\n\t\t\tcreative: false,\n\t\t\tcanAltAction: true,\n\t\t\tcanChange: false,\n\t\t\tuseFullInventory: true,\n\t\t\tcantBreakError: "",\n\t\t\tcantBuildError: [{ str: { translationKey: "general:cantBuildHere" } }],\n\t\t\tcanPickUpItems: true,\n\t\t\tautoRespawn: true,\n\t\t\tsecsToRespawn: 5,\n\t\t\trespawnButtonText: "sessionBasedGame:spectate",\n\t\t\tusePlayAgainButton: true,\n\t\t})\n\t\tthis.updateOtherEntitySettings(false)\n\t\tapi.setCanChangeBlockRect(this.playerId, ...this.game.gameOptions.playAreaRect)\n\n\t\tif (this.team) {\n\t\t\tapi.setTargetedPlayerSettingForEveryone(this.playerId, "killfeedColour", this.team.colour, true)\n\t\t\tapi.setTargetedPlayerSettingForEveryone(this.playerId, "colorInLobbyLeaderboard", this.team.colour, true)\n\t\t}\n\n\t\tthis.spawn()\n\t}\n\n\t/**\n\t * Sets the player as spectating the game, resetting their health, shields, and other settings.\n\t * Automatically called at the start of a game for players not assigned to a team.\n\t * Call this function to turn a player into a spectator (for example, once they die).\n\t */\n\tstartSpectating() {\n\t\tthis.isSpectating = true\n\t\tthis.team = null\n\t\tconst isBeforeGame = this.game.gamePhase === "beforeGame"\n\t\tapi.setClientOptions(this.playerId, {\n\t\t\tcreative: !isBeforeGame,\n\t\t\tuseFullInventory: false,\n\t\t\tcanAltAction: isBeforeGame,\n\t\t\tcanChange: false,\n\t\t\tcantBreakError: [\n\t\t\t\t{ str: { translationKey: "sessionBasedGame:cantChangeBlocksWhileSpectating" }, style: { colour: this.game.messageColours.error } },\n\t\t\t],\n\t\t\tcantBuildError: [\n\t\t\t\t{ str: { translationKey: "sessionBasedGame:cantChangeBlocksWhileSpectating" }, style: { colour: this.game.messageColours.error } },\n\t\t\t],\n\t\t\tcanPickUpItems: true,\n\t\t\tautoRespawn: false,\n\t\t\tsecsToRespawn: 3,\n\t\t\trespawnButtonText: isBeforeGame ? "general:respawn" : "sessionBasedGame:spectate",\n\t\t\tusePlayAgainButton: true,\n\t\t})\n\t\tapi.setEveryoneSettingForPlayer(this.playerId, "canSee", true)\n\t\tthis.updateOtherEntitySettings(true)\n\t\tapi.resetCanChangeBlockRect(this.playerId, ...this.game.gameOptions.playAreaRect)\n\n\t\tfor (const effect of api.getEffects(this.playerId)) {\n\t\t\tapi.removeEffect(this.playerId, effect)\n\t\t}\n\t\tapi.clearInventory(this.playerId)\n\n\t\tthis.game.checkWin()\n\t}\n\n\tprivate updateOtherEntitySettings(isSpectating: boolean) {\n\t\t// pass in isSpectating in case games set it after calling startPlaying()/startSpectating()\n\t\t// Lobby players all carry isSpectating, so fading there would grey out the whole lobby\n\t\tconst fadeSpectators = this.game.spectatorsAreFaded()\n\t\tfor (const player of this.game.getPlayers()) {\n\t\t\tconst canAttack = !isSpectating && !player.isSpectating && (this.playerId === player.playerId || this.team !== player.team)\n\t\t\tapi.setOtherEntitySetting(this.playerId, player.playerId, "canAttack", canAttack)\n\t\t\tapi.setOtherEntitySetting(player.playerId, this.playerId, "canAttack", canAttack)\n\n\t\t\tapi.setOtherEntitySetting(this.playerId, player.playerId, "canSee", isSpectating || !player.isSpectating)\n\t\t\tapi.setOtherEntitySetting(player.playerId, this.playerId, "canSee", player.isSpectating || !isSpectating)\n\n\t\t\t// Our own fade, and the only place it gets cleared again. Also covers the self pair.\n\t\t\tapi.setOtherEntitySetting(player.playerId, this.playerId, "opacity", fadeSpectators && isSpectating ? SPECTATOR_OPACITY : 1)\n\t\t\t// Others are only ever faded in, never cleared, so an opacity a game set for its own\n\t\t\t// effect survives until that player\'s own startPlaying clears it.\n\t\t\tif (player.playerId !== this.playerId && fadeSpectators && player.isSpectating) {\n\t\t\t\tapi.setOtherEntitySetting(this.playerId, player.playerId, "opacity", SPECTATOR_OPACITY)\n\t\t\t}\n\t\t}\n\t}\n\n\tonMessage(): ChatTags {\n\t\tif (this.game.gamePhase === "beforeGame") {\n\t\t\treturn undefined\n\t\t}\n\t\tconst team = this.team\n\t\tif (!team) {\n\t\t\treturn [\n\t\t\t\tstyle("[", this.game.messageColours.info),\n\t\t\t\tstyle({ translationKey: "sessionBasedGame:spectator" }, this.game.messageColours.info),\n\t\t\t\tstyle("]", this.game.messageColours.info),\n\t\t\t]\n\t\t}\n\n\t\treturn [style("[", team.colour), style(team.name, team.colour), style("]", team.colour)]\n\t}\n\n\tonRespawnRequest(): Pos | undefined {\n\t\tlet spawnArea: RecursiveReadonly<{ spawn: Pos; spawnFacing: Pos }> | undefined\n\t\tif (this.team && this.game.map?.teams[this.team.name]) {\n\t\t\tspawnArea = this.game.map.teams[this.team.name]\n\t\t} else if (this.game.gameOptions.lobby) {\n\t\t\tspawnArea = this.game.gameOptions.lobby\n\t\t} else {\n\t\t\treturn undefined\n\t\t}\n\n\t\tconst { spawn, spawnFacing } = spawnArea\n\t\tconst { low: playAreaLow } = getLowHigh(this.game.gameOptions.playAreaRect)\n\t\tconst playAreaSpawn: Pos = [playAreaLow[0] + spawn[0] + 0.5, playAreaLow[1] + spawn[1] + 0.5, playAreaLow[2] + spawn[2] + 0.5]\n\t\tapi.setVelocity(this.playerId, 0, 0, 0)\n\t\tapi.setCameraDirection(this.playerId, spawnFacing as Pos)\n\t\treturn playAreaSpawn\n\t}\n\n\t/**\n\t * Gets the position of the player relative to the play area.\n\t * @returns The position of the player relative to the play area.\n\t */\n\tgetPositionInPlayArea(): Pos {\n\t\tconst { low: playAreaLow } = getLowHigh(this.game.gameOptions.playAreaRect)\n\t\tconst position = api.getPosition(this.playerId)\n\t\treturn [position[0] - playAreaLow[0], position[1] - playAreaLow[1], position[2] - playAreaLow[2]]\n\t}\n}\n',
          "helpers.ts": 'import { CustomTextStyling, Pos, RecursiveReadonly, TranslatedText } from "@bloxd"\nimport { MapSource, MaybeRecursiveReadonly } from "./types"\n\nexport function style(msg: string | TranslatedText, colour: string): CustomTextStyling {\n\treturn [{ str: msg, style: { colour: colour } }]\n}\n\nexport function roundOutwardsToChunkBoundary(rect: RecursiveReadonly<[Pos, Pos]>): [Pos, Pos] {\n\tconst { low, high } = getLowHigh(rect)\n\treturn [\n\t\t[Math.floor(low[0] / 32) * 32, Math.floor(low[1] / 32) * 32, Math.floor(low[2] / 32) * 32],\n\t\t[Math.ceil(high[0] / 32) * 32, Math.ceil(high[1] / 32) * 32, Math.ceil(high[2] / 32) * 32],\n\t]\n}\n\nexport function getDimensions(rect: MaybeRecursiveReadonly<[Pos, Pos]>): { l: number; w: number; h: number } {\n\tconst [pos1, pos2] = rect\n\treturn {\n\t\tl: Math.abs(pos1[0] - pos2[0]),\n\t\tw: Math.abs(pos1[1] - pos2[1]),\n\t\th: Math.abs(pos1[2] - pos2[2]),\n\t}\n}\n\nexport function getLowHigh(rect: RecursiveReadonly<[Pos, Pos]>): { low: Pos; high: Pos } {\n\tconst [pos1, pos2] = rect\n\treturn {\n\t\tlow: [Math.min(pos1[0], pos2[0]), Math.min(pos1[1], pos2[1]), Math.min(pos1[2], pos2[2])],\n\t\thigh: [Math.max(pos1[0], pos2[0]), Math.max(pos1[1], pos2[1]), Math.max(pos1[2], pos2[2])],\n\t}\n}\n\nexport function getSourceRect(source: MapSource): [Pos, Pos] {\n\tif (source.schematic !== undefined) {\n\t\treturn roundOutwardsToChunkBoundary([[0, 0, 0], api.getSchematicDimensions(source.schematic)])\n\t}\n\treturn roundOutwardsToChunkBoundary(source.rect)\n}\n\nexport function preloadRect(rect: MaybeRecursiveReadonly<[Pos, Pos]>) {\n\t// Preloads the chunks in the rectangle to ensure they\'re loaded when the game starts\n\tconst { low: mapLow, high: mapHigh } = getLowHigh(rect)\n\tfor (let x = mapLow[0]; x < mapHigh[0]; x += 32) {\n\t\tfor (let y = mapLow[1]; y < mapHigh[1]; y += 32) {\n\t\t\tfor (let z = mapLow[2]; z < mapHigh[2]; z += 32) {\n\t\t\t\tapi.getBlock(x, y, z)\n\t\t\t}\n\t\t}\n\t}\n}\n\nfunction numToTwoDigStr(n: number) {\n\treturn (n < 10 ? "0" : "") + n\n}\n\n/**\n * Display ms in format mm:ss, or hh:mm:ss if hours > 0\n * ss is rounded up (i.e. if ms > 0 then ss always 01 or more)\n */\nexport function displayMs(ms: number): string {\n\tconst totalS = Math.ceil(ms / 1000) // Round up to nearest second\n\tconst hours = Math.floor(totalS / 3600)\n\tconst min = Math.floor((totalS % 3600) / 60)\n\tconst sec = Math.floor(totalS % 60)\n\tif (hours > 0) {\n\t\treturn `${hours}:${numToTwoDigStr(min)}:${numToTwoDigStr(sec)}`\n\t}\n\treturn `${min}:${numToTwoDigStr(sec)}`\n}\n',
          "index.ts": 'import { ChatTags, CustomTextStyling, EntityId, PlayerId, Pos, TranslatedText, RecursiveReadonly, BlockName } from "@bloxd"\nimport { BaseTeamInfo, BaseMapInfo, MapSource, SessionBasedGameSetupOptions } from "./types"\nimport { SessionBasedPlayer } from "./SessionBasedPlayer"\nimport { SessionBasedGame } from "./SessionBasedGame"\nimport { roundOutwardsToChunkBoundary, getDimensions, preloadRect, style, getSourceRect } from "./helpers"\n\nlet game: SessionBasedGame<any, any, SessionBasedPlayer<any, any>> | null = null\n\nonPlayerJoin = (playerId: PlayerId) => {\n\tgame?.onPlayerJoin(playerId)\n}\n\nonPlayerLeave = (playerId: PlayerId) => {\n\tgame?.onPlayerLeave(playerId)\n}\n\ntick = () => {\n\tgame?.tick()\n}\n\nonPlayerChat = (playerId: PlayerId, message: string) => {\n\treturn game?.onPlayerChat(playerId, message)\n}\n\nonMobKilledPlayer = (mobId: EntityId, playerId: PlayerId) => {\n\tgame?.onPlayerDie(playerId)\n}\n\nonPlayerKilledOtherPlayer = (killerId: PlayerId, victimId: PlayerId) => {\n\tgame?.onPlayerDie(victimId)\n}\n\nonRespawnRequest = (playerId: PlayerId) => {\n\treturn game?.getPlayer(playerId)?.onRespawnRequest()\n}\n\nonPlayerDamagingMob = (playerId: PlayerId) => {\n\treturn game?.onPlayerDamagingMob(playerId)\n}\n\nonPlayerBoughtShopItem = (playerId: PlayerId, categoryKey: string, itemKey: string) => {\n\tgame?.onPlayerBoughtShopItem(playerId, categoryKey, itemKey)\n}\n\nonBlockStandStart = (playerId: PlayerId, x: number, y: number, z: number, blockName: BlockName) => {\n\tgame?.onBlockStandStart(playerId, x, y, z, blockName)\n}\n\n/**\n * Create a new SessionBasedGame.\n * @param opts - The options for the game.\n * @param opts.teams - The teams for the game. This should include the team name, max players for this team, and hex colour.\n * @param opts.maps - The maps for the game. This should include the map name, source rectangle or schematic path, and the spawn positions for each team.\n * @param opts.lobby - The lobby area. This should include the source rectangle or schematic path, spawn info, and team pads for team choosing.\n * @param opts.playAreaRect - The play area rectangle. These will be rounded outwards to the nearest chunk boundary\n * @param opts.maxSpectators - The maximum number of spectators allowed in the game.\n * @param opts.emptyLobbyStartInSecs - The number of seconds to wait for the game to start when the lobby isn\'t full yet.\n * @param opts.fullLobbyStartInSecs - The number of seconds to wait for the game to start when the lobby is full.\n * @param opts.gameResetInSecs - The number of seconds to wait before resetting the game after the game finishes.\n * @param opts.mapVotingEnabled - Whether to enable map voting.\n * @param opts.onStart - The function to call when the game starts.\n * @param opts.onFinish - The function to call when the game finishes.\n * @param opts.getRightInfoText - The function to call to get the RightInfoText for the game.\n * @param opts.playerConstructor - The constructor for the player class. This should be a class that extends SessionBasedPlayer\n * @returns The game instance\n */\nexport function createGame<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>, Player extends SessionBasedPlayer<TeamInfo, MapInfo>>(\n\topts: SessionBasedGameSetupOptions<TeamInfo, MapInfo, Player>,\n): SessionBasedGame<TeamInfo, MapInfo, Player> {\n\tif (game) {\n\t\tthrow new Error("Game already setup")\n\t}\n\tif (opts.maps.length === 0) {\n\t\tthrow new Error("No maps provided")\n\t}\n\tif (opts.teams.length < 2) {\n\t\tthrow new Error(`At least 2 teams are required (got ${opts.teams.length})`)\n\t}\n\tfor (const team of opts.teams) {\n\t\tif (team.maxPlayers < 1) {\n\t\t\tthrow new Error(`Team ${team.name} max players must be at least 1`)\n\t\t}\n\t}\n\topts.playAreaRect = roundOutwardsToChunkBoundary(opts.playAreaRect)\n\tconst playAreaDimensions = getDimensions(opts.playAreaRect)\n\tpreloadRect(opts.playAreaRect)\n\n\tconst newMaps = []\n\tfor (const map of opts.maps) {\n\t\tconst newMap: MapInfo = {\n\t\t\t...map,\n\t\t\tsource: map.source.schematic !== undefined ? map.source : { ...map.source, rect: roundOutwardsToChunkBoundary(map.source.rect) },\n\t\t}\n\t\tconst mapDimensions = getDimensions(getSourceRect(newMap.source))\n\t\tif (mapDimensions.l > playAreaDimensions.l || mapDimensions.w > playAreaDimensions.w || mapDimensions.h > playAreaDimensions.h) {\n\t\t\tthrow new Error(`Map ${map.name} is too large for play area`)\n\t\t}\n\n\t\t// preload the map chunks\n\t\tif (newMap.source.schematic === undefined) {\n\t\t\tpreloadRect(newMap.source.rect)\n\t\t}\n\t\tnewMaps.push(newMap)\n\t}\n\topts.maps = newMaps\n\n\topts.lobby = {\n\t\t...opts.lobby,\n\t\tsource:\n\t\t\topts.lobby.source.schematic !== undefined\n\t\t\t\t? opts.lobby.source\n\t\t\t\t: ({ ...opts.lobby.source, rect: roundOutwardsToChunkBoundary(opts.lobby.source.rect) } as MapSource),\n\t}\n\tconst lobbyDimensions = getDimensions(getSourceRect(opts.lobby.source))\n\tif (lobbyDimensions.l > playAreaDimensions.l || lobbyDimensions.w > playAreaDimensions.w || lobbyDimensions.h > playAreaDimensions.h) {\n\t\tthrow new Error(`Lobby is too large for play area`)\n\t}\n\tif (opts.lobby.source.schematic === undefined) {\n\t\tpreloadRect(opts.lobby.source.rect)\n\t}\n\n\tconst newGame = new SessionBasedGame<TeamInfo, MapInfo, Player>({\n\t\t...defaultSessionBasedGameSetupOptions,\n\t\t...opts,\n\t} as Required<SessionBasedGameSetupOptions<TeamInfo, MapInfo, Player>>)\n\tgame = newGame\n\treturn newGame\n}\n\nconst defaultSessionBasedGameSetupOptions: Required<\n\tOmit<\n\t\tSessionBasedGameSetupOptions<BaseTeamInfo, BaseMapInfo<BaseTeamInfo>, SessionBasedPlayer<BaseTeamInfo, BaseMapInfo<BaseTeamInfo>>>,\n\t\t"teams" | "maps" | "playAreaRect" | "lobby"\n\t>\n> = {\n\tmaxSpectators: 10,\n\temptyLobbyStartInSecs: 60,\n\tfullLobbyStartInSecs: 10,\n\tgameResetInSecs: 10,\n\tmapVotingEnabled: false,\n\tonStart: () => {\n\t\tapi.broadcastMessage(style("Game started", game?.messageColours.success))\n\t},\n\tonFinish: (winningTeam: BaseTeamInfo) => {\n\t\tapi.broadcastMessage(style(`${winningTeam.name} won the game`, winningTeam.colour))\n\t},\n\tgetRightInfoText: (player: SessionBasedPlayer<BaseTeamInfo, BaseMapInfo<BaseTeamInfo>>) => {\n\t\treturn game?.getStartingInText()\n\t},\n\tplayerConstructor: SessionBasedPlayer,\n}\n\nexport { SessionBasedGame, SessionBasedPlayer, BaseTeamInfo, BaseMapInfo, SessionBasedGameSetupOptions }\n\nexport type { MapSource } from "./types"\n',
          "types.ts": 'import { BlockName, CustomTextStyling, Pos, RecursiveReadonly } from "@bloxd"\nimport { SessionBasedPlayer } from "./SessionBasedPlayer"\n\nexport type BaseTeamInfo = RecursiveReadonly<{\n\tname: string\n\tmaxPlayers: number\n\tcolour: string\n}>\n\n/** A world rectangle (rounded outwards to chunk boundaries), or a project schematic path. */\nexport type MapSource = RecursiveReadonly<{ rect: [Pos, Pos]; schematic?: never } | { schematic: string; rect?: never }>\n\nexport type BaseMapInfo<TeamInfo extends BaseTeamInfo> = RecursiveReadonly<{\n\t/** The name of the map */\n\tname: string\n\t/** The icon of the map - used in the Map Voting Shop UI */\n\ticon: string\n\tsource: MapSource\n}> & {\n\t// Kept out of the RecursiveReadonly above and made readonly explicitly: TypeScript can\'t index a\n\t// Record keyed by a still-generic type (TeamInfo["name"]) once RecursiveReadonly\'s recursive\n\t// conditional type has wrapped it.\n\treadonly teams: Record<\n\t\tTeamInfo["name"],\n\t\tRecursiveReadonly<{\n\t\t\tspawn: Pos // offset from the lowest corner of the map (after rounding outwards)\n\t\t\tspawnFacing: Pos\n\t\t}>\n\t>\n}\n\ntype Constructor<T> = new (...args: any[]) => T\n\nexport type TeamPadInfo = RecursiveReadonly<{\n\trect: [Pos, Pos]\n\temptyBlock: BlockName\n\tfullBlock: BlockName\n}>\n\nexport type SessionBasedGameSetupOptions<\n\tTeamInfo extends BaseTeamInfo,\n\tMapInfo extends BaseMapInfo<TeamInfo>,\n\tPlayer extends SessionBasedPlayer<TeamInfo, MapInfo>,\n> = {\n\tteams: readonly TeamInfo[]\n\tmaps: readonly MapInfo[]\n\t/** Lobby area information */\n\tlobby: RecursiveReadonly<{\n\t\tsource: MapSource\n\t\tspawn: Pos\n\t\tspawnFacing: Pos\n\t}> & {\n\t\t// Kept out of the RecursiveReadonly above: TeamPadInfo is already recursively readonly on its\n\t\t// own, and re-wrapping a Record keyed by a still-generic type (TeamInfo["name"]) breaks indexing.\n\t\t/** Block coordinates representing the start and the end of the team pads. Offset from the lowest corner of the map (after rounding outwards). If not provided, team choosing will be disabled. */\n\t\tteamPads?: Record<TeamInfo["name"], TeamPadInfo>\n\t}\n\t/** Block coordinates representing the start and the end of the play area. These will be rounded outwards to the nearest chunk boundary */\n\tplayAreaRect: readonly [Pos, Pos]\n\t/** Maximum number of spectators allowed in the game */\n\tmaxSpectators?: number\n\t/** The number of seconds to wait before resetting the game after the game finishes */\n\temptyLobbyStartInSecs?: number\n\t/** The number of seconds to wait before starting the game when the lobby is full */\n\tfullLobbyStartInSecs?: number\n\t/** The number of seconds to wait before resetting the game after the game finishes */\n\tgameResetInSecs?: number\n\t/** Enable Map Voting - If enabled, players will be able to vote for the next map to play. */\n\tmapVotingEnabled?: boolean\n\t/** Function to call when the game starts */\n\tonStart?: () => void\n\t/** Function to call when the game finishes */\n\tonFinish?: (winningTeam: TeamInfo) => void\n\t/** Function to get the RightInfoText for a player */\n\tgetRightInfoText?: (player: SessionBasedPlayer<TeamInfo, MapInfo>) => string | CustomTextStyling | null\n\t/** The constructor for the player class. This should be a class that extends SessionBasedPlayer */\n\tplayerConstructor?: Constructor<Player>\n}\n\nexport type MaybeRecursiveReadonly<T> = RecursiveReadonly<T> | T\n'
        },
        dependencies: ["helpers"],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\nvar __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  SessionBasedGame: () => SessionBasedGame2,\n  SessionBasedPlayer: () => SessionBasedPlayer,\n  createGame: () => createGame\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:helpers.ts\nfunction style(msg, colour) {\n  return [{ str: msg, style: { colour } }];\n}\nfunction roundOutwardsToChunkBoundary(rect) {\n  const { low, high } = getLowHigh(rect);\n  return [\n    [Math.floor(low[0] / 32) * 32, Math.floor(low[1] / 32) * 32, Math.floor(low[2] / 32) * 32],\n    [Math.ceil(high[0] / 32) * 32, Math.ceil(high[1] / 32) * 32, Math.ceil(high[2] / 32) * 32]\n  ];\n}\nfunction getDimensions(rect) {\n  const [pos1, pos2] = rect;\n  return {\n    l: Math.abs(pos1[0] - pos2[0]),\n    w: Math.abs(pos1[1] - pos2[1]),\n    h: Math.abs(pos1[2] - pos2[2])\n  };\n}\nfunction getLowHigh(rect) {\n  const [pos1, pos2] = rect;\n  return {\n    low: [Math.min(pos1[0], pos2[0]), Math.min(pos1[1], pos2[1]), Math.min(pos1[2], pos2[2])],\n    high: [Math.max(pos1[0], pos2[0]), Math.max(pos1[1], pos2[1]), Math.max(pos1[2], pos2[2])]\n  };\n}\nfunction getSourceRect(source) {\n  if (source.schematic !== void 0) {\n    return roundOutwardsToChunkBoundary([[0, 0, 0], api.getSchematicDimensions(source.schematic)]);\n  }\n  return roundOutwardsToChunkBoundary(source.rect);\n}\nfunction preloadRect(rect) {\n  const { low: mapLow, high: mapHigh } = getLowHigh(rect);\n  for (let x = mapLow[0]; x < mapHigh[0]; x += 32) {\n    for (let y = mapLow[1]; y < mapHigh[1]; y += 32) {\n      for (let z = mapLow[2]; z < mapHigh[2]; z += 32) {\n        api.getBlock(x, y, z);\n      }\n    }\n  }\n}\nfunction numToTwoDigStr(n) {\n  return (n < 10 ? "0" : "") + n;\n}\nfunction displayMs(ms) {\n  const totalS = Math.ceil(ms / 1e3);\n  const hours = Math.floor(totalS / 3600);\n  const min = Math.floor(totalS % 3600 / 60);\n  const sec = Math.floor(totalS % 60);\n  if (hours > 0) {\n    return `${hours}:${numToTwoDigStr(min)}:${numToTwoDigStr(sec)}`;\n  }\n  return `${min}:${numToTwoDigStr(sec)}`;\n}\n\n// world-code-plugin:SessionBasedPlayer.ts\nvar SPECTATOR_OPACITY = 0.5;\nvar SessionBasedPlayer = class {\n  constructor(playerId, game2) {\n    __publicField(this, "playerId", playerId);\n    __publicField(this, "game", game2);\n    __publicField(this, "isSpectating", true);\n    __publicField(this, "team", null);\n    __publicField(this, "requestedTeam", null);\n    __publicField(this, "qTextId", null);\n    api.setPlayerGamemode(this.playerId, "survival");\n    this.startSpectating();\n    this.spawn();\n  }\n  spawn() {\n    const spawnPosition = this.onRespawnRequest();\n    if (spawnPosition) {\n      api.setPosition(this.playerId, spawnPosition);\n    }\n  }\n  /**\n   * Sets the player as playing the game, setting their health, shields, and other settings.\n   * Automatically called at the start of a game for players assigned to a team.\n   */\n  startPlaying() {\n    this.isSpectating = false;\n    const maxHealth = api.getClientOption(this.playerId, "maxHealth");\n    api.setHealth(this.playerId, maxHealth);\n    if (api.getHealth(this.playerId) !== null) {\n      api.setShieldAmount(this.playerId, api.getClientOption(this.playerId, "initialShield"));\n    }\n    api.setClientOptions(this.playerId, {\n      initialHealth: maxHealth,\n      creative: false,\n      canAltAction: true,\n      canChange: false,\n      useFullInventory: true,\n      cantBreakError: "",\n      cantBuildError: [{ str: { translationKey: "general:cantBuildHere" } }],\n      canPickUpItems: true,\n      autoRespawn: true,\n      secsToRespawn: 5,\n      respawnButtonText: "sessionBasedGame:spectate",\n      usePlayAgainButton: true\n    });\n    this.updateOtherEntitySettings(false);\n    api.setCanChangeBlockRect(this.playerId, ...this.game.gameOptions.playAreaRect);\n    if (this.team) {\n      api.setTargetedPlayerSettingForEveryone(this.playerId, "killfeedColour", this.team.colour, true);\n      api.setTargetedPlayerSettingForEveryone(this.playerId, "colorInLobbyLeaderboard", this.team.colour, true);\n    }\n    this.spawn();\n  }\n  /**\n   * Sets the player as spectating the game, resetting their health, shields, and other settings.\n   * Automatically called at the start of a game for players not assigned to a team.\n   * Call this function to turn a player into a spectator (for example, once they die).\n   */\n  startSpectating() {\n    this.isSpectating = true;\n    this.team = null;\n    const isBeforeGame = this.game.gamePhase === "beforeGame";\n    api.setClientOptions(this.playerId, {\n      creative: !isBeforeGame,\n      useFullInventory: false,\n      canAltAction: isBeforeGame,\n      canChange: false,\n      cantBreakError: [\n        { str: { translationKey: "sessionBasedGame:cantChangeBlocksWhileSpectating" }, style: { colour: this.game.messageColours.error } }\n      ],\n      cantBuildError: [\n        { str: { translationKey: "sessionBasedGame:cantChangeBlocksWhileSpectating" }, style: { colour: this.game.messageColours.error } }\n      ],\n      canPickUpItems: true,\n      autoRespawn: false,\n      secsToRespawn: 3,\n      respawnButtonText: isBeforeGame ? "general:respawn" : "sessionBasedGame:spectate",\n      usePlayAgainButton: true\n    });\n    api.setEveryoneSettingForPlayer(this.playerId, "canSee", true);\n    this.updateOtherEntitySettings(true);\n    api.resetCanChangeBlockRect(this.playerId, ...this.game.gameOptions.playAreaRect);\n    for (const effect of api.getEffects(this.playerId)) {\n      api.removeEffect(this.playerId, effect);\n    }\n    api.clearInventory(this.playerId);\n    this.game.checkWin();\n  }\n  updateOtherEntitySettings(isSpectating) {\n    const fadeSpectators = this.game.spectatorsAreFaded();\n    for (const player of this.game.getPlayers()) {\n      const canAttack = !isSpectating && !player.isSpectating && (this.playerId === player.playerId || this.team !== player.team);\n      api.setOtherEntitySetting(this.playerId, player.playerId, "canAttack", canAttack);\n      api.setOtherEntitySetting(player.playerId, this.playerId, "canAttack", canAttack);\n      api.setOtherEntitySetting(this.playerId, player.playerId, "canSee", isSpectating || !player.isSpectating);\n      api.setOtherEntitySetting(player.playerId, this.playerId, "canSee", player.isSpectating || !isSpectating);\n      api.setOtherEntitySetting(player.playerId, this.playerId, "opacity", fadeSpectators && isSpectating ? SPECTATOR_OPACITY : 1);\n      if (player.playerId !== this.playerId && fadeSpectators && player.isSpectating) {\n        api.setOtherEntitySetting(this.playerId, player.playerId, "opacity", SPECTATOR_OPACITY);\n      }\n    }\n  }\n  onMessage() {\n    if (this.game.gamePhase === "beforeGame") {\n      return void 0;\n    }\n    const team = this.team;\n    if (!team) {\n      return [\n        style("[", this.game.messageColours.info),\n        style({ translationKey: "sessionBasedGame:spectator" }, this.game.messageColours.info),\n        style("]", this.game.messageColours.info)\n      ];\n    }\n    return [style("[", team.colour), style(team.name, team.colour), style("]", team.colour)];\n  }\n  onRespawnRequest() {\n    let spawnArea;\n    if (this.team && this.game.map?.teams[this.team.name]) {\n      spawnArea = this.game.map.teams[this.team.name];\n    } else if (this.game.gameOptions.lobby) {\n      spawnArea = this.game.gameOptions.lobby;\n    } else {\n      return void 0;\n    }\n    const { spawn, spawnFacing } = spawnArea;\n    const { low: playAreaLow } = getLowHigh(this.game.gameOptions.playAreaRect);\n    const playAreaSpawn = [playAreaLow[0] + spawn[0] + 0.5, playAreaLow[1] + spawn[1] + 0.5, playAreaLow[2] + spawn[2] + 0.5];\n    api.setVelocity(this.playerId, 0, 0, 0);\n    api.setCameraDirection(this.playerId, spawnFacing);\n    return playAreaSpawn;\n  }\n  /**\n   * Gets the position of the player relative to the play area.\n   * @returns The position of the player relative to the play area.\n   */\n  getPositionInPlayArea() {\n    const { low: playAreaLow } = getLowHigh(this.game.gameOptions.playAreaRect);\n    const position = api.getPosition(this.playerId);\n    return [position[0] - playAreaLow[0], position[1] - playAreaLow[1], position[2] - playAreaLow[2]];\n  }\n};\n\n// world-code-plugin:MapVoter.ts\nvar import_helpers2 = require("@plugins/helpers");\nvar MAP_VOTING_CATEGORY = "__SBG_MAP_VOTING__";\nvar MAP_VOTING_ITEM_PREFIX = "__SBG_MAP_";\nvar MAP_OPTION_COUNT = 4;\nvar MapVoter = class {\n  constructor(maps, players) {\n    __publicField(this, "maps", maps);\n    __publicField(this, "players", players);\n    __publicField(this, "possibleMapOptions", []);\n    __publicField(this, "mapVotes", {});\n    __publicField(this, "mapVotingActive", false);\n  }\n  createMapVoting() {\n    if (this.mapVotingActive) {\n      return;\n    }\n    this.mapVotingActive = true;\n    api.configureShopCategory(MAP_VOTING_CATEGORY, {\n      customTitle: "Map Voting",\n      sortPriority: 0.5\n    });\n    for (const map of this.possibleMapOptions) {\n      api.deleteShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`);\n    }\n    const possibleOptions = this.maps.slice();\n    (0, import_helpers2.shuffleArray)(possibleOptions);\n    this.possibleMapOptions = possibleOptions.slice(0, MAP_OPTION_COUNT);\n    for (const map of this.possibleMapOptions) {\n      api.createShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`, {\n        image: map.icon,\n        customTitle: map.name,\n        canBuy: true,\n        buyButtonText: "Votes: 0"\n      });\n    }\n    (0, import_helpers2.setTimeout)(() => {\n      for (const playerId in this.players) {\n        api.openShop(playerId, false, MAP_VOTING_CATEGORY);\n      }\n    }, 100);\n  }\n  onMapVote(playerId, categoryKey, shopItemKey) {\n    if (categoryKey !== MAP_VOTING_CATEGORY) {\n      return;\n    }\n    if (!this.mapVotingActive) {\n      return;\n    }\n    if (!shopItemKey.startsWith(MAP_VOTING_ITEM_PREFIX)) {\n      return;\n    }\n    const mapName = shopItemKey.replace(MAP_VOTING_ITEM_PREFIX, "");\n    if (!this.possibleMapOptions.some((map) => {\n      return map.name === mapName;\n    })) {\n      return;\n    }\n    const hadVotedBefore = !!this.mapVotes[playerId];\n    this.mapVotes[playerId] = mapName;\n    this.updateMapVotingForPlayer(playerId);\n    this.updateMapCountsForEveryone();\n    if (!hadVotedBefore) {\n      api.openShop(playerId, true);\n    }\n  }\n  onPlayerJoin(playerId) {\n    if (!this.mapVotingActive) {\n      return;\n    }\n    this.updateMapVotingForPlayer(playerId);\n    (0, import_helpers2.setTimeout)(\n      () => {\n        api.openShop(playerId, false, MAP_VOTING_CATEGORY);\n      },\n      100,\n      playerId\n    );\n  }\n  onPlayerLeave(playerId) {\n    if (!this.mapVotingActive) {\n      return;\n    }\n    delete this.mapVotes[playerId];\n    this.updateMapCountsForEveryone();\n  }\n  updateMapCountsForEveryone() {\n    for (const map of this.possibleMapOptions) {\n      const votes = Object.values(this.mapVotes).filter((v) => {\n        return v === map.name;\n      }).length;\n      api.updateShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`, {\n        buyButtonText: `Votes: ${votes}`\n      });\n    }\n  }\n  updateMapVotingForPlayer(playerId) {\n    api.configureShopCategoryForPlayer(playerId, MAP_VOTING_CATEGORY, {\n      redDot: !this.mapVotes[playerId]\n    });\n    for (const map of this.possibleMapOptions) {\n      api.updateShopItemForPlayer(playerId, MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`, {\n        canBuy: this.mapVotes[playerId] !== map.name,\n        isSelected: this.mapVotes[playerId] === map.name\n      });\n    }\n  }\n  endMapVoting() {\n    if (!this.mapVotingActive) {\n      return;\n    }\n    this.mapVotingActive = false;\n    for (const map of this.possibleMapOptions) {\n      api.deleteShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`);\n    }\n    this.possibleMapOptions = [];\n    this.mapVotes = {};\n  }\n  chooseMap() {\n    if (!this.mapVotingActive) {\n      return null;\n    }\n    const votedPlayers = Object.keys(this.mapVotes);\n    if (votedPlayers.length === 0) {\n      return (0, import_helpers2.getRandomItem)(this.possibleMapOptions);\n    }\n    const randomPlayer = (0, import_helpers2.getRandomItem)(votedPlayers);\n    const choice = this.mapVotes[randomPlayer];\n    return this.maps.find((map) => {\n      return map.name === choice;\n    });\n  }\n};\n\n// world-code-plugin:SessionBasedGame.ts\nvar import_helpers4 = require("@plugins/helpers");\nvar SessionBasedGame2 = class {\n  constructor(gameOptions) {\n    __publicField(this, "gameOptions", gameOptions);\n    __publicField(this, "gamePhase", "beforeGame");\n    __publicField(this, "startingRound", false);\n    __publicField(this, "players", {});\n    __publicField(this, "map", null);\n    __publicField(this, "gameStartTime", 0);\n    __publicField(this, "startGameAt", Infinity);\n    __publicField(this, "endGameAt", Infinity);\n    __publicField(this, "mapVoter");\n    /** Bumped by each loadMap, so a paste or clear still waiting on a chunk to load can\'t overwrite the next map */\n    __publicField(this, "mapLoadGeneration", 0);\n    __publicField(this, "messageColours", {\n      error: "#ff0000",\n      success: "#00ff00",\n      info: "#ffffff"\n    });\n    this.mapVoter = new MapVoter(this.gameOptions.maps, this.players);\n    this.resetGame(false);\n    (0, import_helpers4.setInterval)(() => {\n      this.sendRightInfoText();\n    }, 1e3);\n  }\n  get playersForFullLobby() {\n    return this.gameOptions.teams.reduce((a, b) => {\n      return a + b.maxPlayers;\n    }, 0);\n  }\n  get playerCount() {\n    return Object.keys(this.players).length;\n  }\n  /**\n   * Gets the player object for a given player ID.\n   * @param playerId The player ID to get the player for\n   */\n  getPlayer(playerId) {\n    return this.players[playerId];\n  }\n  /**\n   * Gets all the players in the game, including spectators.\n   * @returns An iterator of all the players in the game.\n   */\n  *getPlayers() {\n    for (const playerId in this.players) {\n      yield this.players[playerId];\n    }\n  }\n  getStartingInText() {\n    if (this.gamePhase !== "beforeGame") {\n      return [];\n    }\n    const timeLeft = this.startGameAt - api.now();\n    if (timeLeft < 0) {\n      return [];\n    }\n    return [\n      ...style({ translationKey: "sessionBasedGame:startingIn" }, this.messageColours.info),\n      " ",\n      ...style(`${displayMs(timeLeft)}`, timeLeft < 1e4 ? this.messageColours.success : this.messageColours.info)\n    ];\n  }\n  /**\n   * Gives all players coloured armour based on their team name. Spectators will get black armour.\n   * If their team name is not a valid colour, they will be skipped.\n   */\n  giveColouredArmourToEveryone() {\n    for (const playerId in this.players) {\n      const player = this.players[playerId];\n      const prefix = player.team ? player.team.name : "Black";\n      try {\n        api.setItemSlot(playerId, 46, `${prefix} Wood Helmet`);\n        api.setItemSlot(playerId, 47, `${prefix} Wood Chestplate`);\n        api.setItemSlot(playerId, 48, `${prefix} Wood Gauntlets`);\n        api.setItemSlot(playerId, 49, `${prefix} Wood Leggings`);\n        api.setItemSlot(playerId, 50, `${prefix} Wood Boots`);\n      } catch (e) {\n        api.log(`Error giving coloured armour to player ${playerId}: ${e}`);\n      }\n    }\n  }\n  onPlayerJoin(playerId) {\n    this.players[playerId] = new this.gameOptions.playerConstructor(playerId, this);\n    this.mapVoter.onPlayerJoin(playerId);\n    this.updateTimeTillStart();\n  }\n  onPlayerLeave(playerId) {\n    if (!this.players[playerId]) {\n      return;\n    }\n    if (this.gamePhase === "beforeGame") {\n      const requestedTeam = this.players[playerId].requestedTeam;\n      if (requestedTeam) {\n        this.placeTeamPad(requestedTeam.name, false);\n      }\n    }\n    delete this.players[playerId];\n    this.checkWin();\n    this.mapVoter.onPlayerLeave(playerId);\n  }\n  onPlayerDie(playerId) {\n    this.checkWin();\n  }\n  checkWin() {\n    if (this.gamePhase !== "inGame") {\n      return;\n    }\n    const teamsAlive = this.getTeamsAlive();\n    if (teamsAlive.length === 1) {\n      this.makeTeamWin(teamsAlive[0]);\n    }\n  }\n  onPlayerChat(playerId, message) {\n    return this.players[playerId].onMessage();\n  }\n  onPlayerBoughtShopItem(playerId, categoryKey, itemKey) {\n    this.mapVoter.onMapVote(playerId, categoryKey, itemKey);\n  }\n  /**\n   * A match\'s spectators may not hit mobs: each new mob turns every player\'s canAttack on for it, so the spectator\'s own\n   * canAttack settings can\'t stop them. Lobby players, who also carry isSpectating, still may.\n   */\n  onPlayerDamagingMob(playerId) {\n    if (this.gamePhase !== "beforeGame" && this.players[playerId]?.isSpectating) {\n      return "preventDamage";\n    }\n    return void 0;\n  }\n  tick() {\n    this.checkGameTransition();\n  }\n  getTeamsAlive() {\n    const teamsAlive = [];\n    for (const playerId in this.players) {\n      const player = this.players[playerId];\n      if (player.team && !teamsAlive.includes(player.team)) {\n        teamsAlive.push(player.team);\n      }\n    }\n    return teamsAlive;\n  }\n  updateTimeTillStart() {\n    if (this.gamePhase === "beforeGame" && this.playerCount >= this.playersForFullLobby) {\n      this.setStartGame(this.gameOptions.fullLobbyStartInSecs);\n    }\n  }\n  setStartGame(startInSecs) {\n    const newStartAt = api.now() + startInSecs * 1e3;\n    this.startGameAt = Math.min(this.startGameAt, newStartAt);\n    api.broadcastMessage(style(`Starting in ${startInSecs}s...`, this.messageColours.info));\n  }\n  checkGameTransition() {\n    if (this.gamePhase === "beforeGame") {\n      const timeLeft = this.startGameAt - api.now();\n      if (timeLeft < 0) {\n        if (this.playerCount < 2) {\n          api.broadcastMessage(style("Not enough players to start game", this.messageColours.error));\n          this.startGameAt = Infinity;\n          this.setStartGame(this.gameOptions.emptyLobbyStartInSecs);\n        } else {\n          this.startGame();\n        }\n        return;\n      } else if (timeLeft < 5e3) {\n        const secsLeft = Math.ceil(timeLeft / 1e3);\n        for (const playerId in this.players) {\n          api.setClientOption(playerId, "middleTextUpper", style(`Game starts in ${secsLeft} seconds`, this.messageColours.info));\n        }\n      } else {\n        for (const playerId in this.players) {\n          api.setClientOption(playerId, "middleTextUpper", []);\n        }\n      }\n    }\n    if (this.gamePhase === "gameFinished") {\n      const timeLeft = this.endGameAt - api.now();\n      if (timeLeft < 0) {\n        this.resetGame(true);\n      } else if (timeLeft < 5e3) {\n        const secsLeft = Math.ceil(timeLeft / 1e3);\n        for (const playerId in this.players) {\n          api.setClientOption(playerId, "middleTextUpper", style(`Game ends in ${secsLeft} seconds`, this.messageColours.info));\n        }\n      }\n    }\n  }\n  sendRightInfoText() {\n    for (const playerId in this.players) {\n      const rightInfoText = this.gameOptions.getRightInfoText(this.players[playerId]);\n      if (rightInfoText) {\n        api.setClientOption(playerId, "RightInfoText", rightInfoText);\n      }\n    }\n  }\n  loadMap(source) {\n    const rect = getSourceRect(source);\n    const mapDimensions = getDimensions(rect);\n    const { low: mapLow } = getLowHigh(rect);\n    const { low: playAreaLow, high: playAreaHigh } = getLowHigh(this.gameOptions.playAreaRect);\n    const generation = ++this.mapLoadGeneration;\n    const isCurrent = () => {\n      return generation === this.mapLoadGeneration;\n    };\n    for (let x = 0; x < mapDimensions.l; x += 32) {\n      for (let y = 0; y < mapDimensions.w; y += 32) {\n        for (let z = 0; z < mapDimensions.h; z += 32) {\n          const mapChunkPos = [mapLow[0] + x, mapLow[1] + y, mapLow[2] + z];\n          const playAreaChunkPos = [playAreaLow[0] + x, playAreaLow[1] + y, playAreaLow[2] + z];\n          if (source.schematic !== void 0) {\n            api.setChunkAsSchematic(source.schematic, mapChunkPos, playAreaChunkPos);\n          } else {\n            (0, import_helpers4.forceLoadChunk)(mapChunkPos[0], mapChunkPos[1], mapChunkPos[2], () => {\n              if (isCurrent()) {\n                api.copyChunk(mapChunkPos, playAreaChunkPos);\n              }\n            });\n          }\n        }\n      }\n    }\n    const mapEnd = [playAreaLow[0] + mapDimensions.l, playAreaLow[1] + mapDimensions.w, playAreaLow[2] + mapDimensions.h];\n    clearPlayAreaOutsideSource(playAreaLow, playAreaHigh, mapEnd, isCurrent);\n  }\n  startGame() {\n    api.setMaxPlayers(1, this.playersForFullLobby + this.gameOptions.maxSpectators);\n    this.assignTeams();\n    this.map = null;\n    if (this.gameOptions.mapVotingEnabled) {\n      this.map = this.mapVoter.chooseMap();\n      this.mapVoter.endMapVoting();\n    }\n    if (!this.map) {\n      this.map = (0, import_helpers4.getRandomItem)(this.gameOptions.maps);\n    }\n    this.startingRound = true;\n    try {\n      for (const playerId in this.players) {\n        api.setClientOption(playerId, "middleTextUpper", []);\n        if (this.players[playerId].team) {\n          this.players[playerId].startPlaying();\n        } else {\n          this.players[playerId].startSpectating();\n        }\n      }\n      this.loadMap(this.map.source);\n      this.gameStartTime = api.now();\n      this.gamePhase = "inGame";\n    } finally {\n      this.startingRound = false;\n    }\n    this.gameOptions.onStart();\n  }\n  /**\n   * Whether spectators should render faded. gamePhase can\'t be read directly: it only flips to\n   * "inGame" once startGame() has started every player, and the sit-out spectators it makes\n   * along the way need fading too.\n   */\n  spectatorsAreFaded() {\n    return this.startingRound || this.gamePhase === "inGame";\n  }\n  assignTeams() {\n    const teamCounts = Object.fromEntries(\n      this.gameOptions.teams.map((team) => {\n        return [team.name, 0];\n      })\n    );\n    const requestedPlayers = [];\n    const unrequestedPlayers = [];\n    for (const playerId in this.players) {\n      const player = this.players[playerId];\n      if (player.requestedTeam) {\n        requestedPlayers.push(playerId);\n      } else {\n        unrequestedPlayers.push(playerId);\n      }\n    }\n    (0, import_helpers4.shuffleArray)(unrequestedPlayers);\n    const playerIds = [...requestedPlayers, ...unrequestedPlayers];\n    for (const playerId of playerIds) {\n      const player = this.players[playerId];\n      if (player.requestedTeam) {\n        player.team = player.requestedTeam;\n        teamCounts[player.requestedTeam.name]++;\n        continue;\n      }\n      let smallestTeamPlayers = Infinity;\n      let smallestTeam = null;\n      for (const team of this.gameOptions.teams) {\n        const numOnTeam = teamCounts[team.name];\n        if (numOnTeam < smallestTeamPlayers && numOnTeam < team.maxPlayers) {\n          smallestTeamPlayers = numOnTeam;\n          smallestTeam = team;\n        }\n      }\n      if (smallestTeam === null) {\n        continue;\n      }\n      this.players[playerId].team = smallestTeam;\n      teamCounts[smallestTeam.name]++;\n    }\n  }\n  /**\n   * Manually sets a team to win the game. Will begin the game reset timer to restart the game.#\n   * Automatically called when there is only one team left.\n   * @param winningTeam - The team object that won the game.\n   */\n  makeTeamWin(winningTeam) {\n    if (this.gamePhase !== "inGame") {\n      return;\n    }\n    this.gamePhase = "gameFinished";\n    this.gameOptions.onFinish(winningTeam);\n    this.endGameAt = api.now() + this.gameOptions.gameResetInSecs * 1e3;\n  }\n  resetGame(restart) {\n    this.gamePhase = "beforeGame";\n    this.startGameAt = Infinity;\n    this.endGameAt = Infinity;\n    for (const playerId in this.players) {\n      const player = this.players[playerId];\n      player.startSpectating();\n      player.requestedTeam = null;\n      if (restart) {\n        api.killLifeform(playerId);\n      }\n    }\n    api.setMaxPlayers(this.playersForFullLobby, this.playersForFullLobby + this.gameOptions.maxSpectators);\n    this.loadMap(this.gameOptions.lobby.source);\n    if (this.gameOptions.lobby.teamPads) {\n      this.placeTeamPads();\n    }\n    this.setStartGame(this.gameOptions.emptyLobbyStartInSecs);\n    if (this.gameOptions.mapVotingEnabled) {\n      this.mapVoter.createMapVoting();\n    }\n  }\n  onBlockStandStart(playerId, x, y, z, blockName) {\n    if (!this.gameOptions.lobby.teamPads) {\n      return;\n    }\n    if (this.gamePhase !== "beforeGame") {\n      return;\n    }\n    const player = this.players[playerId];\n    let team = null;\n    const { low: playAreaLow, high: playAreaHigh } = getLowHigh(this.gameOptions.playAreaRect);\n    for (const teamPadName in this.gameOptions.lobby.teamPads) {\n      const teamPadInfo = this.gameOptions.lobby.teamPads[teamPadName];\n      const { low: rectLow, high: rectHigh } = getLowHigh(teamPadInfo.rect);\n      rectLow[0] += playAreaLow[0];\n      rectLow[1] += playAreaLow[1];\n      rectLow[2] += playAreaLow[2];\n      rectHigh[0] += playAreaLow[0];\n      rectHigh[1] += playAreaLow[1];\n      rectHigh[2] += playAreaLow[2];\n      if (api.isInsideRect([x, y, z], rectLow, rectHigh)) {\n        team = this.gameOptions.teams.find((team2) => {\n          return team2.name === teamPadName;\n        });\n        break;\n      }\n    }\n    if (!team) {\n      return;\n    }\n    const oldTeam = player.requestedTeam;\n    if (oldTeam === team) {\n      return;\n    }\n    let requestCount = 0;\n    for (const playerId2 in this.players) {\n      const player2 = this.players[playerId2];\n      if (player2.requestedTeam === team) {\n        requestCount++;\n      }\n    }\n    if (player.qTextId) {\n      api.removeFromQueue(player.qTextId);\n    }\n    if (requestCount >= team.maxPlayers) {\n      if (player.requestedTeam !== team) {\n        player.qTextId = api.queueMiddleTextLower(playerId, style(`${team.name} team is full`, this.messageColours.error), 1e3);\n      }\n      this.placeTeamPad(team.name, true);\n      return;\n    }\n    player.requestedTeam = team;\n    player.qTextId = api.queueMiddleTextLower(playerId, style(`${team.name} team selected`, this.messageColours.success), 1e3);\n    if (oldTeam !== team) {\n      if (oldTeam) {\n        this.placeTeamPad(oldTeam.name, false);\n      }\n      const isFull = requestCount + 1 >= team.maxPlayers;\n      this.placeTeamPad(team.name, isFull);\n    }\n  }\n  placeTeamPad(teamName, full) {\n    const { low: playAreaLow } = getLowHigh(this.gameOptions.playAreaRect);\n    const { rect, emptyBlock, fullBlock } = this.gameOptions.lobby.teamPads[teamName];\n    const { low: rectLow, high: rectHigh } = getLowHigh(rect);\n    for (let x = rectLow[0] + playAreaLow[0]; x <= rectHigh[0] + playAreaLow[0]; x += 32) {\n      for (let y = rectLow[1] + playAreaLow[1]; y <= rectHigh[1] + playAreaLow[1]; y += 32) {\n        for (let z = rectLow[2] + playAreaLow[2]; z <= rectHigh[2] + playAreaLow[2]; z += 32) {\n          (0, import_helpers4.forceLoadChunk)(x, y, z, () => {\n            const endX = Math.min(x + 31, rectHigh[0] + playAreaLow[0]);\n            const endY = Math.min(y + 31, rectHigh[1] + playAreaLow[1]);\n            const endZ = Math.min(z + 31, rectHigh[2] + playAreaLow[2]);\n            fillBox([x, y, z], [endX, endY, endZ], full ? fullBlock : emptyBlock);\n          });\n        }\n      }\n    }\n  }\n  placeTeamPads() {\n    for (const teamName in this.gameOptions.lobby.teamPads) {\n      this.placeTeamPad(teamName, false);\n    }\n  }\n};\nfunction clearPlayAreaOutsideSource(low, high, sourceHigh, isCurrent) {\n  if (!(low[0] < high[0] && low[1] < high[1] && low[2] < high[2])) {\n    return;\n  }\n  fillBox([high[0], low[1], low[2]], [high[0], high[1], high[2]], "Air");\n  fillBox([low[0], high[1], low[2]], [high[0] - 1, high[1], high[2]], "Air");\n  fillBox([low[0], low[1], high[2]], [high[0] - 1, high[1] - 1, high[2]], "Air");\n  const chunks = [];\n  for (let x = low[0]; x < high[0]; x += 32) {\n    for (let y = low[1]; y < high[1]; y += 32) {\n      for (let z = low[2]; z < high[2]; z += 32) {\n        if (x < sourceHigh[0] && y < sourceHigh[1] && z < sourceHigh[2]) {\n          continue;\n        }\n        chunks.push([x, y, z]);\n      }\n    }\n  }\n  if (chunks.length === 0) {\n    return;\n  }\n  const clear = () => {\n    if (!isCurrent()) {\n      return;\n    }\n    const emptyChunk = chunks.find((chunk) => {\n      return api.getBlock(chunk[0], chunk[1], chunk[2]) !== "Unloaded";\n    });\n    if (!emptyChunk) {\n      (0, import_helpers4.setTimeout)(clear, 100);\n      return;\n    }\n    fillBox(emptyChunk, [emptyChunk[0] + 31, emptyChunk[1] + 31, emptyChunk[2] + 31], "Air");\n    for (const chunk of chunks) {\n      if (chunk !== emptyChunk) {\n        api.copyChunk(emptyChunk, chunk);\n      }\n    }\n  };\n  clear();\n}\nfunction fillBox(pos1, pos2, block) {\n  const maxRectVol = 360;\n  const {\n    low: [x1, y1, z1],\n    high: [x2, y2, z2]\n  } = getLowHigh([pos1, pos2]);\n  const zSizeFull = z2 - z1 + 1;\n  const zStep = Math.min(zSizeFull, maxRectVol);\n  for (let z = z1; z <= z2; z += zStep) {\n    const zEnd = Math.min(z2, z + zStep - 1);\n    const zSize = zEnd - z + 1;\n    const yStep = Math.max(1, Math.floor(maxRectVol / zSize));\n    for (let y = y1; y <= y2; y += yStep) {\n      const yEnd = Math.min(y2, y + yStep - 1);\n      const yz = (yEnd - y + 1) * zSize;\n      const xStep = Math.max(1, Math.floor(maxRectVol / yz));\n      for (let x = x1; x <= x2; x += xStep) {\n        const xEnd = Math.min(x2, x + xStep - 1);\n        api.setBlockRect([x, y, z], [xEnd, yEnd, zEnd], block);\n      }\n    }\n  }\n}\n\n// world-code-plugin:index.ts\nvar game = null;\nonPlayerJoin = (playerId) => {\n  game?.onPlayerJoin(playerId);\n};\nonPlayerLeave = (playerId) => {\n  game?.onPlayerLeave(playerId);\n};\ntick = () => {\n  game?.tick();\n};\nonPlayerChat = (playerId, message) => {\n  return game?.onPlayerChat(playerId, message);\n};\nonMobKilledPlayer = (mobId, playerId) => {\n  game?.onPlayerDie(playerId);\n};\nonPlayerKilledOtherPlayer = (killerId, victimId) => {\n  game?.onPlayerDie(victimId);\n};\nonRespawnRequest = (playerId) => {\n  return game?.getPlayer(playerId)?.onRespawnRequest();\n};\nonPlayerDamagingMob = (playerId) => {\n  return game?.onPlayerDamagingMob(playerId);\n};\nonPlayerBoughtShopItem = (playerId, categoryKey, itemKey) => {\n  game?.onPlayerBoughtShopItem(playerId, categoryKey, itemKey);\n};\nonBlockStandStart = (playerId, x, y, z, blockName) => {\n  game?.onBlockStandStart(playerId, x, y, z, blockName);\n};\nfunction createGame(opts) {\n  if (game) {\n    throw new Error("Game already setup");\n  }\n  if (opts.maps.length === 0) {\n    throw new Error("No maps provided");\n  }\n  if (opts.teams.length < 2) {\n    throw new Error(`At least 2 teams are required (got ${opts.teams.length})`);\n  }\n  for (const team of opts.teams) {\n    if (team.maxPlayers < 1) {\n      throw new Error(`Team ${team.name} max players must be at least 1`);\n    }\n  }\n  opts.playAreaRect = roundOutwardsToChunkBoundary(opts.playAreaRect);\n  const playAreaDimensions = getDimensions(opts.playAreaRect);\n  preloadRect(opts.playAreaRect);\n  const newMaps = [];\n  for (const map of opts.maps) {\n    const newMap = {\n      ...map,\n      source: map.source.schematic !== void 0 ? map.source : { ...map.source, rect: roundOutwardsToChunkBoundary(map.source.rect) }\n    };\n    const mapDimensions = getDimensions(getSourceRect(newMap.source));\n    if (mapDimensions.l > playAreaDimensions.l || mapDimensions.w > playAreaDimensions.w || mapDimensions.h > playAreaDimensions.h) {\n      throw new Error(`Map ${map.name} is too large for play area`);\n    }\n    if (newMap.source.schematic === void 0) {\n      preloadRect(newMap.source.rect);\n    }\n    newMaps.push(newMap);\n  }\n  opts.maps = newMaps;\n  opts.lobby = {\n    ...opts.lobby,\n    source: opts.lobby.source.schematic !== void 0 ? opts.lobby.source : { ...opts.lobby.source, rect: roundOutwardsToChunkBoundary(opts.lobby.source.rect) }\n  };\n  const lobbyDimensions = getDimensions(getSourceRect(opts.lobby.source));\n  if (lobbyDimensions.l > playAreaDimensions.l || lobbyDimensions.w > playAreaDimensions.w || lobbyDimensions.h > playAreaDimensions.h) {\n    throw new Error(`Lobby is too large for play area`);\n  }\n  if (opts.lobby.source.schematic === void 0) {\n    preloadRect(opts.lobby.source.rect);\n  }\n  const newGame = new SessionBasedGame2({\n    ...defaultSessionBasedGameSetupOptions,\n    ...opts\n  });\n  game = newGame;\n  return newGame;\n}\nvar defaultSessionBasedGameSetupOptions = {\n  maxSpectators: 10,\n  emptyLobbyStartInSecs: 60,\n  fullLobbyStartInSecs: 10,\n  gameResetInSecs: 10,\n  mapVotingEnabled: false,\n  onStart: () => {\n    api.broadcastMessage(style("Game started", game?.messageColours.success));\n  },\n  onFinish: (winningTeam) => {\n    api.broadcastMessage(style(`${winningTeam.name} won the game`, winningTeam.colour));\n  },\n  getRightInfoText: (player) => {\n    return game?.getStartingInText();\n  },\n  playerConstructor: SessionBasedPlayer\n};\n',
        types: 'import * as _bloxd from \'@bloxd\';\nimport { PlayerId, CustomTextStyling, BlockName, ChatTags, Pos, RecursiveReadonly } from \'@bloxd\';\n\ndeclare class SessionBasedGame<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>, Player extends SessionBasedPlayer<TeamInfo, MapInfo>> {\n    readonly gameOptions: Required<SessionBasedGameSetupOptions<TeamInfo, MapInfo, Player>>;\n    gamePhase: "beforeGame" | "inGame" | "gameFinished";\n    private startingRound;\n    private players;\n    map: MapInfo | null;\n    private gameStartTime;\n    private startGameAt;\n    private endGameAt;\n    private mapVoter;\n    /** Bumped by each loadMap, so a paste or clear still waiting on a chunk to load can\'t overwrite the next map */\n    private mapLoadGeneration;\n    messageColours: {\n        error: string;\n        success: string;\n        info: string;\n    };\n    private get playersForFullLobby();\n    private get playerCount();\n    constructor(gameOptions: Required<SessionBasedGameSetupOptions<TeamInfo, MapInfo, Player>>);\n    /**\n     * Gets the player object for a given player ID.\n     * @param playerId The player ID to get the player for\n     */\n    getPlayer(playerId: PlayerId): Player;\n    /**\n     * Gets all the players in the game, including spectators.\n     * @returns An iterator of all the players in the game.\n     */\n    getPlayers(): Generator<Player>;\n    getStartingInText(): string | CustomTextStyling;\n    /**\n     * Gives all players coloured armour based on their team name. Spectators will get black armour.\n     * If their team name is not a valid colour, they will be skipped.\n     */\n    giveColouredArmourToEveryone(): void;\n    onPlayerJoin(playerId: PlayerId): void;\n    onPlayerLeave(playerId: PlayerId): void;\n    onPlayerDie(playerId: PlayerId): void;\n    checkWin(): void;\n    onPlayerChat(playerId: PlayerId, message: string): _bloxd.ChatTags;\n    onPlayerBoughtShopItem(playerId: PlayerId, categoryKey: string, itemKey: string): void;\n    /**\n     * A match\'s spectators may not hit mobs: each new mob turns every player\'s canAttack on for it, so the spectator\'s own\n     * canAttack settings can\'t stop them. Lobby players, who also carry isSpectating, still may.\n     */\n    onPlayerDamagingMob(playerId: PlayerId): "preventDamage" | undefined;\n    tick(): void;\n    private getTeamsAlive;\n    private updateTimeTillStart;\n    private setStartGame;\n    private checkGameTransition;\n    private sendRightInfoText;\n    private loadMap;\n    private startGame;\n    /**\n     * Whether spectators should render faded. gamePhase can\'t be read directly: it only flips to\n     * "inGame" once startGame() has started every player, and the sit-out spectators it makes\n     * along the way need fading too.\n     */\n    spectatorsAreFaded(): boolean;\n    private assignTeams;\n    /**\n     * Manually sets a team to win the game. Will begin the game reset timer to restart the game.#\n     * Automatically called when there is only one team left.\n     * @param winningTeam - The team object that won the game.\n     */\n    makeTeamWin(winningTeam: TeamInfo | null): void;\n    private resetGame;\n    onBlockStandStart(playerId: PlayerId, x: number, y: number, z: number, blockName: BlockName): void;\n    private placeTeamPad;\n    private placeTeamPads;\n}\n\ndeclare class SessionBasedPlayer<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>> {\n    readonly playerId: PlayerId;\n    readonly game: SessionBasedGame<TeamInfo, MapInfo, SessionBasedPlayer<TeamInfo, MapInfo>>;\n    isSpectating: boolean;\n    team: TeamInfo | null;\n    requestedTeam: TeamInfo | null;\n    qTextId: string | null;\n    constructor(playerId: PlayerId, game: SessionBasedGame<TeamInfo, MapInfo, SessionBasedPlayer<TeamInfo, MapInfo>>);\n    private spawn;\n    /**\n     * Sets the player as playing the game, setting their health, shields, and other settings.\n     * Automatically called at the start of a game for players assigned to a team.\n     */\n    startPlaying(): void;\n    /**\n     * Sets the player as spectating the game, resetting their health, shields, and other settings.\n     * Automatically called at the start of a game for players not assigned to a team.\n     * Call this function to turn a player into a spectator (for example, once they die).\n     */\n    startSpectating(): void;\n    private updateOtherEntitySettings;\n    onMessage(): ChatTags;\n    onRespawnRequest(): Pos | undefined;\n    /**\n     * Gets the position of the player relative to the play area.\n     * @returns The position of the player relative to the play area.\n     */\n    getPositionInPlayArea(): Pos;\n}\n\ntype BaseTeamInfo = RecursiveReadonly<{\n    name: string;\n    maxPlayers: number;\n    colour: string;\n}>;\n/** A world rectangle (rounded outwards to chunk boundaries), or a project schematic path. */\ntype MapSource = RecursiveReadonly<{\n    rect: [Pos, Pos];\n    schematic?: never;\n} | {\n    schematic: string;\n    rect?: never;\n}>;\ntype BaseMapInfo<TeamInfo extends BaseTeamInfo> = RecursiveReadonly<{\n    /** The name of the map */\n    name: string;\n    /** The icon of the map - used in the Map Voting Shop UI */\n    icon: string;\n    source: MapSource;\n}> & {\n    readonly teams: Record<TeamInfo["name"], RecursiveReadonly<{\n        spawn: Pos;\n        spawnFacing: Pos;\n    }>>;\n};\ntype Constructor<T> = new (...args: any[]) => T;\ntype TeamPadInfo = RecursiveReadonly<{\n    rect: [Pos, Pos];\n    emptyBlock: BlockName;\n    fullBlock: BlockName;\n}>;\ntype SessionBasedGameSetupOptions<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>, Player extends SessionBasedPlayer<TeamInfo, MapInfo>> = {\n    teams: readonly TeamInfo[];\n    maps: readonly MapInfo[];\n    /** Lobby area information */\n    lobby: RecursiveReadonly<{\n        source: MapSource;\n        spawn: Pos;\n        spawnFacing: Pos;\n    }> & {\n        /** Block coordinates representing the start and the end of the team pads. Offset from the lowest corner of the map (after rounding outwards). If not provided, team choosing will be disabled. */\n        teamPads?: Record<TeamInfo["name"], TeamPadInfo>;\n    };\n    /** Block coordinates representing the start and the end of the play area. These will be rounded outwards to the nearest chunk boundary */\n    playAreaRect: readonly [Pos, Pos];\n    /** Maximum number of spectators allowed in the game */\n    maxSpectators?: number;\n    /** The number of seconds to wait before resetting the game after the game finishes */\n    emptyLobbyStartInSecs?: number;\n    /** The number of seconds to wait before starting the game when the lobby is full */\n    fullLobbyStartInSecs?: number;\n    /** The number of seconds to wait before resetting the game after the game finishes */\n    gameResetInSecs?: number;\n    /** Enable Map Voting - If enabled, players will be able to vote for the next map to play. */\n    mapVotingEnabled?: boolean;\n    /** Function to call when the game starts */\n    onStart?: () => void;\n    /** Function to call when the game finishes */\n    onFinish?: (winningTeam: TeamInfo) => void;\n    /** Function to get the RightInfoText for a player */\n    getRightInfoText?: (player: SessionBasedPlayer<TeamInfo, MapInfo>) => string | CustomTextStyling | null;\n    /** The constructor for the player class. This should be a class that extends SessionBasedPlayer */\n    playerConstructor?: Constructor<Player>;\n};\n\n/**\n * Create a new SessionBasedGame.\n * @param opts - The options for the game.\n * @param opts.teams - The teams for the game. This should include the team name, max players for this team, and hex colour.\n * @param opts.maps - The maps for the game. This should include the map name, source rectangle or schematic path, and the spawn positions for each team.\n * @param opts.lobby - The lobby area. This should include the source rectangle or schematic path, spawn info, and team pads for team choosing.\n * @param opts.playAreaRect - The play area rectangle. These will be rounded outwards to the nearest chunk boundary\n * @param opts.maxSpectators - The maximum number of spectators allowed in the game.\n * @param opts.emptyLobbyStartInSecs - The number of seconds to wait for the game to start when the lobby isn\'t full yet.\n * @param opts.fullLobbyStartInSecs - The number of seconds to wait for the game to start when the lobby is full.\n * @param opts.gameResetInSecs - The number of seconds to wait before resetting the game after the game finishes.\n * @param opts.mapVotingEnabled - Whether to enable map voting.\n * @param opts.onStart - The function to call when the game starts.\n * @param opts.onFinish - The function to call when the game finishes.\n * @param opts.getRightInfoText - The function to call to get the RightInfoText for the game.\n * @param opts.playerConstructor - The constructor for the player class. This should be a class that extends SessionBasedPlayer\n * @returns The game instance\n */\ndeclare function createGame<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>, Player extends SessionBasedPlayer<TeamInfo, MapInfo>>(opts: SessionBasedGameSetupOptions<TeamInfo, MapInfo, Player>): SessionBasedGame<TeamInfo, MapInfo, Player>;\n\nexport { SessionBasedGame, SessionBasedPlayer, createGame };\nexport type { BaseMapInfo, BaseTeamInfo, MapSource, SessionBasedGameSetupOptions };\n'
      },
      gI = {
        debug: {
          name: "debug",
          specifier: "@plugins/debug",
          sourceVfsPath: "/node_modules/@plugins/debug/index.ts",
          typesVfsPath: "/node_modules/@plugins/debug/index.d.ts",
          files: pI.files,
          dependencies: pI.dependencies,
          bundledSource: pI.bundledSource,
          types: pI.types
        },
        dialogue: {
          name: "dialogue",
          specifier: "@plugins/dialogue",
          sourceVfsPath: "/node_modules/@plugins/dialogue/index.ts",
          typesVfsPath: "/node_modules/@plugins/dialogue/index.d.ts",
          files: rI.files,
          dependencies: rI.dependencies,
          bundledSource: rI.bundledSource,
          types: rI.types
        },
        helpers: {
          name: "helpers",
          specifier: "@plugins/helpers",
          sourceVfsPath: "/node_modules/@plugins/helpers/index.ts",
          typesVfsPath: "/node_modules/@plugins/helpers/index.d.ts",
          files: mI.files,
          dependencies: mI.dependencies,
          bundledSource: mI.bundledSource,
          types: mI.types
        },
        sessionBasedGame: {
          name: "sessionBasedGame",
          specifier: "@plugins/sessionBasedGame",
          sourceVfsPath: "/node_modules/@plugins/sessionBasedGame/index.ts",
          typesVfsPath: "/node_modules/@plugins/sessionBasedGame/index.d.ts",
          files: EI.files,
          dependencies: EI.dependencies,
          bundledSource: EI.bundledSource,
          types: EI.types
        }
      };

    function wI(II) {
      const JI = [],
        iI = new Set,
        pI = II => {
          if (iI.has(II)) return;
          const rI = gI[II];
          if (rI) {
            iI.add(II);
            for (const II of rI.dependencies) pI(II);
            JI.push(II)
          }
        };
      for (const rI of II) pI(rI);
      return JI
    }
  },
  42630: (II, JI, iI) => {
    iI.d(JI, {
      e: () => wI,
      h: () => gI,
      j: () => EI,
      k: () => mI,
      n: () => MI,
      p: () => uI,
      q: () => PI,
      u: () => eI,
      v: () => kI
    });
    var pI = iI(813);
    const rI = ["quickjs", "ses"];

    function mI(II) {
      return rI.includes(II)
    }

    function EI(II) {
      return II === pI.g || II === pI.h
    }

    function gI(II, JI) {
      return II === pI.g && JI === pI.h || II === pI.h && JI === pI.g
    }

    function wI(II) {
      const JI = pI.h in II,
        iI = pI.g in II;
      return JI && iI ? null : JI ? pI.h : iI ? pI.g : null
    }

    function MI(II, JI, iI) {
      const pI = `${JI}/`;
      return II.filter((II => II.startsWith(pI))).map((II => [II, `${iI}/${II.slice(pI.length)}`]))
    }

    function uI(II, JI) {
      let iI = 0;
      for (const [pI, rI] of Object.entries(II)) pI !== JI && (iI += rI.length);
      return iI
    }
    const xI = "@plugins/";

    function kI(II) {
      return `${xI}${II}`
    }

    function eI(II, JI) {
      return `/node_modules/@plugins/${II}/${JI}`
    }

    function PI(II) {
      if (!II.startsWith(xI)) return null;
      const JI = II.slice(xI.length);
      return function(II) {
        return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(II)
      }(JI) ? JI : null
    }
  },
  42635: (II, JI, iI) => {
    iI.d(JI, {
      d: () => gI,
      f: () => rI,
      i: () => EI,
      j: () => wI,
      m: () => mI
    });
    var pI = iI(4373);
    const rI = 5,
      mI = "[SCHEMATIC]",
      EI = 1024e4;

    function gI(II) {
      return II.endsWith(".bloxdschem") && (0, pI.w)(II.slice(0, -11) + ".ts") && II.length <= 64
    }

    function wI(II) {
      return Object.fromEntries(Object.keys(II).map((II => [II, mI])))
    }
  },
  42311: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);