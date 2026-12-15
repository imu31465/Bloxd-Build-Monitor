export const id = 261;
export const ids = [261];
export const modules = {
  41927: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => cD
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(5432),
      dD = FD(22),
      uD = FD(3170),
      pD = FD(5205),
      zD = FD(2767),
      jD = FD(18),
      tD = FD(2677),
      eD = FD(41935),
      yD = FD(3945),
      hD = FD(5348),
      rD = FD(4754),
      GD = FD(4738),
      BD = FD(4731),
      LD = FD(6373),
      SD = FD(41944),
      fD = FD(3132),
      nD = FD(2772),
      qD = (FD(41968), FD(1349));

    function ID(DD) {
      for (let FD = DD.length - 1; FD >= 0; FD--) {
        const kD = "string" === typeof(JD = DD[FD]) ? JD : "str" in JD && "string" === typeof JD.str ? JD.str : "";
        if ("" !== kD.trim()) return kD
      }
      var JD;
      return ""
    }

    function cD(DD) {
      let {
        messages: JD,
        reportedPlayers: FD
      } = DD;
      return (0, qD.jsx)(qD.Fragment, {
        children: JD.map((DD => (0, qD.jsx)(CD, {
          message: DD,
          reportedPlayers: FD
        }, DD.clientChatMsgId)))
      })
    }
    const CD = (0, kD.memo)((function(DD) {
      var JD;
      let {
        message: FD,
        reportedPlayers: sD
      } = DD;
      const cD = (0, kD.useRef)(null),
        [CD] = (0, kD.useState)(fD.m),
        {
          author: ZD
        } = FD,
        VD = null === ZD || void 0 === ZD ? void 0 : ZD.id,
        bD = null !== (JD = null === ZD || void 0 === ZD ? void 0 : ZD.name) && void 0 !== JD ? JD : void 0,
        TD = (0, zD.d)(bD),
        iD = null !== ZD && void 0 !== ZD && ZD.profileEffect ? yD.h[ZD.profileEffect] : void 0,
        mD = null !== ZD && !ZD.local,
        {
          worldCodeLineId: KD
        } = FD,
        ED = (0, nD.h)("hiddenPlayerNames", (DD => (0, hD.g)(mD, bD, DD))),
        YD = null === FD.serverChatMsgId || null === ZD ? null : {
          text: ID(FD.content),
          hiddenFromReplay: FD.hiddenFromReplay,
          serverChatMsgId: FD.serverChatMsgId,
          authorId: ZD.id
        },
        MD = (0, pD.i)(mD && null !== bD && void 0 !== bD ? bD : null),
        ND = (0, BD.j)(cD);
      (0, kD.useEffect)((() => () => {
        BD.c.closeIfOwner(cD)
      }), []);
      const aD = null !== ZD && null !== KD,
        RD = [];
      mD && null !== YD && !sD.includes(VD) && RD.push({
        icon: "flag",
        text: aD ? "general:reportPlayer" : "general:report",
        onClick: () => {
          dD.h.zj("OpenReportMenu", {
            playerEId: VD,
            playerName: bD,
            au: YD,
            serverChatMsgId: YD.serverChatMsgId
          })
        }
      }), null !== KD && RD.push({
        icon: "flag",
        text: aD ? "general:reportGameMessage" : "general:report",
        onClick: () => {
          dD.h.zj("OpenReportMenu", {
            playerEId: null,
            playerName: void 0,
            au: {
              text: (0, xD.e)(FD.content),
              hiddenFromReplay: FD.hiddenFromReplay
            },
            serverChatMsgId: KD
          })
        }
      });
      const HD = mD && void 0 !== bD ? (0, LD.b)(MD, bD, YD) : [];
      return (0, qD.jsxs)("div", {
        ref: cD,
        className: UD()("MessageWrapper", {
          ChatMsgSelectWrapper: VD,
          Still: CD
        }),
        "data-replay-hidden": FD.hiddenFromReplay ? "" : void 0,
        onContextMenu: ED ? DD => {
          (0, rD.f)(cD, DD, {
            ...(0, hD.f)(VD, bD),
            showLocation: !1,
            status: null,
            extraActions: RD,
            moderationActions: (0, SD.b)(bD),
            friendRequestSource: "chat"
          }, jD.e.get("isTouchScreen"))
        } : void 0,
        onPointerDown: ED ? DD => {
          (0, GD.d)(DD, (() => (0, hD.f)(VD, bD).playerSocialPreview))
        } : void 0,
        children: [iD && (0, qD.jsx)(iD, {
          className: "ChatMessageBackground",
          simple: !0
        }), (mD || null !== KD) && !ND && (0, qD.jsx)(eD.c, {
          className: "ChatFloatingActions",
          triggerElementRef: cD,
          options: [...RD.map((DD => {
            let {
              icon: JD,
              text: FD,
              onClick: kD
            } = DD;
            return {
              icon: JD,
              text: FD,
              onPointerDown: kD
            }
          })), ...HD, {
            icon: "user-plus",
            text: "socialBar:sendFriendRequest",
            onPointerDown: DD => {
              (0, uD.l)(bD, "chat")
            },
            analyticsClick: {
              id: "social.add_friend",
              value: "chat"
            },
            show: ED && "blocked" !== MD
          }]
        }), (0, qD.jsx)(tD.d, {
          text: FD.content,
          friendBadgeFor: TD ? bD : void 0
        }, FD.clientChatMsgId)]
      }, FD.clientChatMsgId)
    }))
  },
  42252: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      CodeEditor: () => ks
    });
    var kD = FD(66),
      sD = FD(22),
      UD = FD(1855),
      xD = FD(414),
      dD = FD(2711),
      uD = FD(42261),
      pD = FD(2772),
      zD = FD(3368),
      jD = FD(1393),
      tD = FD(1530),
      eD = FD(6738),
      yD = FD(4150),
      hD = FD(1862),
      rD = FD(105),
      GD = FD(2686),
      BD = FD(1875),
      LD = FD(1319),
      SD = FD.n(LD),
      fD = FD(1447),
      nD = FD(409),
      qD = FD(757),
      ID = FD(4147),
      cD = FD(42287),
      CD = FD(734),
      ZD = FD(41328),
      VD = FD(424),
      bD = FD(1788),
      TD = FD(1755),
      iD = FD(1748),
      mD = FD(4108),
      KD = FD(1331),
      ED = FD(1349);

    function YD(DD) {
      let {
        peers: JD
      } = DD;
      const [FD, sD] = (0, kD.useState)(null), UD = (0, pD.l)("players"), xD = (0, kD.useRef)(JD);
      (JD.length > 0 || !KD.b) && (xD.current = JD);
      const dD = xD.current;
      return 0 === dD.length && KD.b ? null : (0, ED.jsx)("div", {
        className: "CodeEditorPresence",
        children: dD.map((DD => {
          var JD, kD;
          const xD = null !== (JD = null === (kD = UD.byId[DD.playerId]) || void 0 === kD ? void 0 : kD.cosmetics) && void 0 !== JD ? JD : {};
          return (0, ED.jsxs)("div", {
            className: SD()("PresenceIcon", {
              Viewer: !DD.isEditor
            }),
            style: {
              backgroundColor: DD.colour
            },
            onMouseEnter: () => {
              sD(DD.playerId)
            },
            onMouseLeave: () => {
              sD(null)
            },
            children: [(0, ED.jsx)(mD.b, {
              cosmetics: xD
            }), FD === DD.playerId && (0, ED.jsx)("div", {
              className: "PresenceTooltip",
              style: {
                backgroundColor: DD.colour
              },
              children: DD.playerName
            })]
          }, DD.playerId)
        }))
      })
    }
    var MD = FD(1098),
      ND = FD(42277),
      aD = FD(41935),
      RD = FD(42292);

    function HD(DD) {
      const JD = DD.split("/"),
        FD = [];
      for (let kD = 1; kD < JD.length; kD++) FD.push(JD.slice(0, kD).join("/"));
      return FD
    }

    function oD(DD) {
      return DD.slice(DD.lastIndexOf("/") + 1)
    }
    var gD = FD(42285);
    const vD = (0, kD.memo)((function(DD) {
      var JD;
      let {
        files: FD,
        activePath: sD,
        canEdit: UD,
        directoryLinked: xD,
        pluginNames: dD,
        activePluginName: uD,
        activePluginFile: pD,
        onSelect: zD,
        onSelectPlugin: jD,
        onCreate: tD,
        onRename: eD,
        onRenameFolder: yD,
        onDelete: rD,
        onToggleDirectorySync: GD,
        schematics: BD,
        onManageSchematic: LD
      } = DD;
      const {
        t: SD
      } = (0, fD.I)(), nD = null !== (JD = (0, cD.c)(FD)) && void 0 !== JD ? JD : qD.g, CD = Object.keys(FD), [VD, TD] = (0, kD.useState)((() => new Set)), mD = function(DD, JD, FD) {
        const kD = {
          folders: new Map,
          files: []
        };
        for (const xD of DD) {
          if (xD === JD) continue;
          let DD = kD;
          for (const JD of HD(xD)) {
            let FD = DD.folders.get(JD);
            FD || (FD = {
              folders: new Map,
              files: []
            }, DD.folders.set(JD, FD)), DD = FD
          }
          DD.files.push(xD)
        }
        const sD = [];
        DD.includes(JD) && sD.push({
          kind: "file",
          path: JD,
          name: oD(JD),
          depth: 0
        });
        const UD = (DD, JD) => {
          const kD = [...DD.folders.entries()].sort(((DD, JD) => {
            let [FD] = DD, [kD] = JD;
            return FD.localeCompare(kD)
          }));
          for (const [xD, dD] of kD) {
            const DD = FD.has(xD);
            sD.push({
              kind: "folder",
              path: xD,
              name: oD(xD),
              depth: JD,
              collapsed: DD
            }), DD || UD(dD, JD + 1)
          }
          DD.files.sort(((DD, JD) => DD.localeCompare(JD)));
          for (const FD of DD.files) sD.push({
            kind: "file",
            path: FD,
            name: oD(FD),
            depth: JD
          })
        };
        return UD(kD, 0), sD
      }(CD, nD, VD);
      (0, kD.useEffect)((() => {
        TD((DD => {
          const JD = new Set(DD);
          let FD = !1;
          for (const kD of HD(sD)) FD = JD.delete(kD) || FD;
          return FD ? JD : DD
        }))
      }), [sD]);
      const KD = CD.length >= ZD.J,
        YD = (DD, JD) => {
          if (DD.length > ID.s) return `Path must be at most ${ID.s} characters`;
          if (!(0, ID.p)(DD)) return "Use a relative .js, .ts, or .d.ts path, e.g. lib/util.js";
          if ("index.d.ts" === DD) return "index.d.ts cannot be the world-code entry";
          const kD = !!JD && (0, cD.g)(JD, DD);
          if (JD && (0, cD.h)(JD) && !kD) return `Cannot rename ${JD} (only swapping ${qD.g} and ${qD.j} is allowed)`;
          if (DD in FD) return "A file with that path already exists";
          if ((0, cD.h)(DD) && !kD) {
            if ((DD === qD.g ? qD.j : qD.g) in FD) return `World code cannot have both ${qD.g} and ${qD.j}`
          }
          return null
        },
        MD = DD => {
          iD.NotificationProvider.showInputPopup({
            title: "codeEditor:newFile",
            subtitle: "codeEditor:newFilePathHint",
            placeholderText: "lib/util.js",
            initialValue: void 0 === DD ? void 0 : `${DD}/`,
            submitText: "general:create",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${gD.c}`,
            validate: DD => YD(DD)
          }).getResult().then((DD => {
            "notificationTornDown" !== DD && null !== DD && "submit" === DD.type && tD(DD.value)
          }))
        },
        aD = DD => {
          iD.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFile",
            subtitle: "codeEditor:newFilePathHint",
            initialValue: DD,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${gD.c}`,
            validate: JD => JD === DD ? "That is already the file's path" : YD(JD, DD)
          }).getResult().then((JD => {
            "notificationTornDown" !== JD && null !== JD && "submit" === JD.type && eD(DD, JD.value)
          }))
        },
        vD = DD => {
          const JD = DD => DD.replace(/\/+$/, "");
          iD.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFolder",
            subtitle: "codeEditor:renameFolderHint",
            initialValue: DD,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${gD.c}`,
            validate: FD => {
              const kD = JD(FD);
              if (kD === DD) return "That is already the folder's path";
              for (const [JD, sD] of(0, cD.m)(CD, DD, kD)) {
                const DD = YD(sD, JD);
                if (null !== DD) return DD
              }
              return null
            }
          }).getResult().then((FD => {
            "notificationTornDown" !== FD && null !== FD && "submit" === FD.type && yD(DD, JD(FD.value))
          }))
        },
        PD = DD => {
          iD.NotificationProvider.showPromptPopup({
            title: "codeEditor:deleteFile",
            subtitle: "codeEditor:deleteFileConfirm",
            textOpts: {
              subtitle: {
                path: DD
              }
            },
            confirmText: "general:delete",
            destructive: !0,
            cancelText: "general:cancel",
            middleScreenPopupContainerClassName: gD.c
          }).getResult().then((JD => {
            !0 === JD && rD(DD)
          }))
        };
      return (0, ED.jsxs)("div", {
        className: "CodeEditorFileTree",
        children: [(0, ED.jsxs)("div", {
          className: "FileTreeHeader",
          children: [(0, ED.jsx)("span", {
            children: "Files"
          }), UD && !KD && (0, ED.jsx)(hD.v, {
            className: "FileTreeHeaderButton",
            onClick: () => {
              MD()
            },
            children: (0, ED.jsx)(bD.e, {
              name: "plus"
            })
          })]
        }), (0, ED.jsxs)("div", {
          className: "FileTreeList",
          children: [mD.map((DD => {
            const JD = DD.path;
            if ("folder" === DD.kind) return (0, ED.jsx)(OD, {
              path: JD,
              name: DD.name,
              depth: DD.depth,
              collapsed: DD.collapsed,
              onToggle: () => {
                var DD;
                DD = JD, TD((JD => {
                  const FD = new Set(JD);
                  return FD.delete(DD) || FD.add(DD), FD
                }))
              },
              canCreate: UD && !KD,
              canRename: UD,
              onCreate: MD,
              onRename: vD
            }, `folder:${JD}`);
            const kD = (0, cD.h)(JD),
              xD = qD.g in FD && qD.j in FD,
              dD = !kD || xD,
              pD = null === uD && JD === sD;
            return (0, ED.jsx)(XD, {
              path: JD,
              label: DD.name,
              depth: DD.depth,
              isActive: pD,
              canRename: UD,
              onSelect: zD,
              onRename: aD,
              onDelete: PD,
              canDelete: dD && UD
            }, JD)
          })), (0, ED.jsxs)("div", {
            className: "FileTreeHeader Secondary",
            children: [(0, ED.jsxs)("span", {
              children: ["Schematics (", Object.keys(BD).length, "/", RD.g, ")"]
            }), UD && (0, ED.jsx)(hD.v, {
              className: "FileTreeHeaderButton",
              disabled: Object.keys(BD).length >= RD.g,
              onClick: () => {
                LD("")
              },
              children: (0, ED.jsx)(bD.e, {
                name: "plus"
              })
            })]
          }), Object.keys(BD).sort().map((DD => (0, ED.jsx)(XD, {
            path: DD,
            isActive: !1,
            canRename: !1,
            canDelete: !1,
            onSelect: LD
          }, DD))), dD.length > 0 && (0, ED.jsxs)(ED.Fragment, {
            children: [(0, ED.jsx)("div", {
              className: "FileTreeHeader Secondary",
              children: (0, ED.jsx)("span", {
                children: "Plugins"
              })
            }), dD.map((DD => {
              var JD;
              const FD = ND.g[DD],
                kD = Object.keys(null !== (JD = null === FD || void 0 === FD ? void 0 : FD.files) && void 0 !== JD ? JD : {
                  "index.ts": ""
                }).sort(((DD, JD) => "index.ts" === DD ? -1 : "index.ts" === JD ? 1 : DD.localeCompare(JD)));
              return (0, ED.jsxs)("div", {
                children: [(0, ED.jsx)("div", {
                  className: "FileTreePluginName",
                  children: (0, cD.z)(DD)
                }), kD.map((JD => (0, ED.jsx)(XD, {
                  path: JD,
                  nested: !0,
                  isActive: uD === DD && pD === JD,
                  canRename: !1,
                  onSelect: () => {
                    jD(DD, JD)
                  },
                  canDelete: !1
                }, JD)))]
              }, DD)
            }))]
          })]
        }), (0, ED.jsx)("div", {
          className: "FileTreeFooter",
          children: (0, ED.jsx)(hD.h, {
            className: "FileTreeFooterButton",
            onClick: GD,
            children: SD(xD ? "codeEditor:directorySyncUnlink" : "codeEditor:directorySyncLink")
          })
        })]
      })
    }));

    function PD(DD) {
      return DD > 0 ? {
        className: "Indented",
        style: {
          "--tree-depth": DD
        }
      } : {
        className: void 0,
        style: void 0
      }
    }

    function lD(DD) {
      let {
        depth: JD
      } = DD;
      return (0, ED.jsx)(ED.Fragment, {
        children: Array.from({
          length: JD
        }, ((DD, JD) => (0, ED.jsx)("span", {
          className: "FileTreeIndentGuide",
          style: {
            "--guide-level": JD
          }
        }, JD)))
      })
    }

    function OD(DD) {
      let {
        path: JD,
        name: FD,
        depth: kD,
        collapsed: sD,
        onToggle: UD,
        canCreate: xD,
        canRename: dD,
        onCreate: uD,
        onRename: pD
      } = DD;
      const zD = [];
      xD && zD.push({
        icon: "plus",
        text: "codeEditor:newFile",
        onPointerDown: () => {
          uD(JD)
        }
      }), dD && zD.push({
        icon: "pen",
        text: "codeEditor:renameFolder",
        onPointerDown: () => {
          pD(JD)
        }
      });
      const jD = PD(kD);
      return (0, ED.jsxs)("div", {
        className: SD()("FileTreeItem FileTreeFolder", jD.className),
        style: jD.style,
        children: [(0, ED.jsx)(lD, {
          depth: kD
        }), (0, ED.jsxs)("button", {
          type: "button",
          className: "FileTreeItemName",
          "aria-expanded": !sD,
          onClick: UD,
          children: [(0, ED.jsx)(bD.e, {
            className: "FileTreeFolderCaret",
            name: sD ? "caret-right" : "caret-down"
          }), (0, ED.jsx)(bD.e, {
            className: "FileTreeFolderIcon",
            name: sD ? "folder" : "folder-open"
          }), FD]
        }), (0, ED.jsx)(QD, {
          path: JD,
          actions: zD
        })]
      })
    }

    function QD(DD) {
      let {
        path: JD,
        actions: FD
      } = DD;
      const sD = (0, kD.useRef)(null);
      return 0 === FD.length ? null : (0, ED.jsxs)("div", {
        ref: sD,
        className: "FileTreeItemActions",
        children: [(0, ED.jsx)("button", {
          type: "button",
          className: "FileTreeActionMenuButton",
          "aria-label": `Actions for ${JD}`,
          children: (0, ED.jsx)(bD.e, {
            name: "ellipsis"
          })
        }), (0, ED.jsx)(aD.c, {
          triggerElementRef: sD,
          options: FD
        })]
      })
    }

    function XD(DD) {
      let {
        path: JD,
        label: FD = JD,
        depth: kD = 0,
        isActive: sD,
        canRename: UD,
        onSelect: xD,
        onRename: dD,
        onDelete: uD,
        canDelete: pD,
        nested: zD
      } = DD;
      const jD = [];
      UD && dD && jD.push({
        icon: "pen",
        text: "codeEditor:rename",
        onPointerDown: () => {
          dD(JD)
        }
      }), pD && uD && jD.push({
        icon: "xmark",
        text: "general:delete",
        onPointerDown: () => {
          uD(JD)
        }
      });
      const tD = PD(kD);
      return (0, ED.jsxs)("div", {
        className: SD()("FileTreeItem", tD.className, {
          Active: sD,
          Nested: zD
        }),
        style: tD.style,
        children: [(0, ED.jsx)(lD, {
          depth: kD
        }), (0, ED.jsx)("button", {
          type: "button",
          className: "FileTreeItemName",
          title: FD === JD ? void 0 : JD,
          onClick: () => {
            xD(JD)
          },
          children: FD
        }), (0, ED.jsx)(QD, {
          path: JD,
          actions: jD
        })]
      })
    }
    async function wD(DD) {
      const JD = (0, cD.c)(DD);
      if (!JD || "" === DD[JD].trim()) return [];
      const {
        collectImportedWorldCodePluginNames: kD
      } = await Promise.all([FD.e(368), FD.e(369)]).then((() => FD(55815)));
      return (0, ND.e)(kD(DD))
    }
    var WD = FD(42301),
      AD = FD(723),
      DJ = FD(1558);

    function JJ(DD, JD) {
      const FD = Object.keys(DD),
        kD = Object.keys(JD);
      if (FD.length !== kD.length) return !1;
      for (const sD of FD)
        if (!(sD in JD) || DD[sD] !== JD[sD]) return !1;
      return !0
    }

    function FJ(DD, JD) {
      const FD = [],
        kD = [],
        sD = [];
      for (const UD of Object.keys(JD)) UD in DD ? DD[UD] !== JD[UD] && sD.push(UD) : FD.push(UD);
      for (const UD of Object.keys(DD)) UD in JD || kD.push(UD);
      return FD.sort(), kD.sort(), sD.sort(), {
        creates: FD,
        deletes: kD,
        updates: sD
      }
    }

    function kJ(DD, JD) {
      var FD;
      const kD = {
          ...DD
        },
        sD = (0, cD.c)(JD),
        UD = (0, cD.c)(kD);
      if (qD.g in kD && qD.j in kD) {
        const DD = null !== sD && void 0 !== sD ? sD : qD.j,
          FD = DD === qD.g ? qD.j : qD.g;
        var xD;
        if (!(DD in kD)) kD[DD] = null !== (xD = JD[DD]) && void 0 !== xD ? xD : "";
        return delete kD[FD], kD
      }
      var dD;
      return sD && !(sD in kD) ? (UD || (kD[sD] = null !== (dD = JD[sD]) && void 0 !== dD ? dD : ""), kD) : (UD || sD || (kD[qD.g] = null !== (FD = kD[qD.g]) && void 0 !== FD ? FD : "", delete kD[qD.j]), kD)
    }

    function sJ(DD, JD) {
      const FD = (0, cD.c)(JD),
        kD = qD.g in JD && qD.j in JD;
      return DD.filter((DD => !(0, cD.h)(DD) || (!!kD || FD !== DD)))
    }
    async function UJ(DD, JD, kD) {
      const sD = DD.getLobbyFiles(),
        UD = (0, ZD.o)(kD, (0, cD.q)(sD, JD)),
        xD = await DD.ensureJoined(JD),
        uD = (0, ID.w)(xD.docKey);
      if (xD.doc === UD) return;
      for (let FD = 0; FD < 100; FD++) {
        const FD = DD.getCollabSnapshot();
        if (FD && (0, ID.w)(FD.docKey) === uD && DD.getActivePath() === JD) {
          if (DD.replaceActiveDoc(uD, UD)) return;
          await (0, AD.I)(40)
        } else await (0, AD.I)(40)
      }
      const {
        ChangeSet: pD
      } = await FD.e(365).then((() => FD(55429))), tD = DD.getCollabSnapshot(), eD = tD && (0, ID.w)(tD.docKey) === uD ? tD : xD;
      await async function(DD, JD, FD, kD) {
        const sD = DD.of({
            from: 0,
            to: FD.length,
            insert: kD
          }, FD.length),
          UD = JSON.stringify([{
            clientID: JD.clientID,
            changes: sD.toJSON()
          }]),
          xD = (0, ID.w)(JD.docKey);
        UD.length <= ID.e ? dD.gameBridge.send("sendCodeCollab", {
          Ps: ID.b.Push,
          ls: xD,
          Os: JD.version,
          ws: UD
        }) : await (0, jD.postJsonWithMetricsCookiesAndJsonResponse)(`${JD.httpConfig.gsUrl}/code/collab-push`, zD.i["collab-push"].toBuffer({
          gameNameWithVariation: JD.httpConfig.gameNameWithVariation,
          lobbyName: JD.httpConfig.lobbyName,
          docKey: xD,
          version: JD.version,
          updates: UD
        }), {
          retries: 0
        })
      }(pD, eD, eD.doc, UD)
    }
    class xJ {
      constructor(DD) {
        this.handle = null, this.lastSynced = {}, this.lastLobbySeen = null, this.pendingDocText = new Map, this.flushingDocText = !1, this.recheckingDisk = !1, this.stopWatch = null, this.lobbyPollTimer = null, this.running = !1, this.applying = !1, this.reconcileSettled = !1, this.reconcileInFlight = !1, this.linked = !1, this.scaffoldedPluginNamesKey = null, this.scaffoldingLocalTypes = Promise.resolve(), this.bridge = void 0, this.bridge = DD
      }
      async writeLobbyFiles(DD) {
        const JD = {
            ...this.bridge.getLobbyFiles()
          },
          FD = {
            ...JD
          };
        for (const {
            path: UD,
            text: xD
          }
          of DD) FD[UD] = xD;
        if (!DD.every((DD => {
            let {
              path: JD,
              text: kD
            } = DD;
            return (0, ZD.o)(kD, (0, cD.q)(FD, JD)) === kD
          }))) return !1;
        const kD = [];
        try {
          for (const {
              path: JD,
              text: FD
            }
            of DD) kD.push(JD), JD in this.bridge.getLobbyFiles() || (this.bridge.createFile(JD, {
            focus: !1
          }), await this.bridge.waitForLobbyPath(JD, !0)), await UJ(this.bridge, JD, FD)
        } catch (sD) {
          for (const DD of kD) DD in JD ? await UJ(this.bridge, DD, JD[DD]).catch((JD => {
            console.error("World Code AI: couldn't put back", DD, JD)
          })) : this.bridge.deleteFile(DD);
          throw sD
        }
        return !0
      }
      isLinked() {
        return this.linked
      }
      async linkFolder() {
        if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), !1;
        const DD = await (0, WD.s)(this.bridge.getStorageKey());
        return !!DD && (this.handle = DD, this.linked = !0, this.reconcileSettled = !1, await this.scaffoldLocalTypes(DD), !0)
      }
      async unlinkFolder() {
        const DD = this.bridge.getStorageKey();
        this.pendingDocText.clear(), this.stopContinuousSync(), this.handle = null, this.linked = !1, this.reconcileSettled = !1, this.lastSynced = {}, this.lastLobbySeen = null, this.scaffoldedPluginNamesKey = null, await (0, WD.d)(DD), this.bridge.onUnlinked()
      }
      async tryRestoreHandle() {
        const DD = this.bridge.getStorageKey(),
          JD = await (0, WD.r)(DD);
        return !!JD && (!!await (0, WD.i)(JD, "readwrite") && (this.handle = JD, this.linked = !0, await (0, WD.E)(DD, JD), await this.scaffoldLocalTypes(JD), !0))
      }
      scaffoldLocalTypes(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bridge.getLobbyFiles();
        return this.scaffoldingLocalTypes = this.scaffoldingLocalTypes.then((async () => {
          try {
            const kD = (await wD(JD)).map((DD => ND.g[DD])),
              sD = kD.map((DD => {
                var JD;
                return `${DD.name}:${Object.keys(null!==(JD=null===DD||void 0===DD?void 0:DD.files)&&void 0!==JD?JD:{}).sort().join(",")}`
              })).join("\0");
            if (this.scaffoldedPluginNamesKey === sD) return;
            const {
              ensureLocalBloxdTypes: UD
            } = await Promise.all([FD.e(119), FD.e(366), FD.e(372)]).then((() => FD(55819)));
            await UD(DD, kD), this.scaffoldedPluginNamesKey = sD
          } catch (kD) {
            console.error("[WorldCodeDirectorySync] Failed to scaffold local @bloxd types", kD)
          }
        })), this.scaffoldingLocalTypes
      }
      async startWhenReady() {
        this.linked && this.handle && !this.running && !this.reconcileInFlight && this.bridge.getCollabSnapshot() && (this.reconcileSettled ? this.beginWatch() : await this.runInitialReconcileAndSync())
      }
      stopContinuousSync() {
        this.flushDocTextToDisk(), this.running = !1, this.stopWatch && (this.stopWatch(), this.stopWatch = null), this.lobbyPollTimer && (clearInterval(this.lobbyPollTimer), this.lobbyPollTimer = null)
      }
      async onLobbyFilesChanged(DD) {
        this.handle && await this.scaffoldLocalTypes(this.handle, DD), this.running && this.handle && !this.applying && await this.applyRemoteTreeToDisk(DD)
      }
      async onDocTextChanged(DD, JD) {
        if (!this.handle) return;
        const FD = [this.scaffoldLocalTypes(this.handle, {
          ...this.bridge.getLobbyFiles(),
          [DD]: JD
        })];
        this.running && (this.pendingDocText.set(DD, JD), FD.push(this.flushDocTextToDisk())), await Promise.all(FD)
      }
      async flushDocTextToDisk() {
        if (this.flushingDocText || this.applying || !this.handle || 0 === this.pendingDocText.size) return;
        const DD = this.handle;
        this.flushingDocText = !0, this.applying = !0;
        try {
          for (; this.pendingDocText.size > 0;) {
            const JD = [...this.pendingDocText];
            this.pendingDocText.clear();
            for (const [FD, kD] of JD) this.lastSynced[FD] !== kD && (await (0, WD.M)(DD, FD, kD), this.lastSynced = {
              ...this.lastSynced,
              [FD]: kD
            })
          }
        } catch (JD) {
          console.error("[WorldCodeDirectorySync] Failed to write remote doc to disk", JD), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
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
            await this.onDiskFilesChanged(await (0, WD.w)(this.handle))
          } catch (DD) {
            console.error("[WorldCodeDirectorySync] Failed to re-check disk after sync", DD)
          } finally {
            this.recheckingDisk = !1
          }
        }
      }
      async runInitialReconcileAndSync() {
        if (this.handle && !this.reconcileInFlight) {
          this.reconcileInFlight = !0;
          try {
            if (!await (0, WD.i)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
            await this.bridge.pullLobbyFiles();
            const JD = this.bridge.getLobbyFiles(),
              FD = await (0, WD.w)(this.handle);
            for (const DD of Object.keys(JD).filter(RD.e)) {
              if (FD[DD] === WD.m) return void this.bridge.setMessage(`Move ${DD} outside the linked folder before syncing its placeholder.`, "warning");
              FD[DD] = RD.l
            }
            if (JJ(FD, JD)) {
              for (const DD of Object.keys(JD).filter(RD.e)) await (0, WD.M)(this.handle, DD, RD.l);
              return this.lastSynced = {
                ...FD
              }, void this.beginWatch()
            }
            const kD = await this.promptReconcile(function(DD) {
              return null !== (0, cD.c)(DD)
            }(FD));
            if ("unlink" === kD) return void await this.unlinkFolder();
            if ("dismissed" === kD) return void(this.reconcileSettled = !0);
            this.applying = !0;
            try {
              if ("local" === kD) {
                if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), void(this.reconcileSettled = !0);
                await this.applyLocalTreeToLobby(FD);
                for (const DD of Object.keys(JD).filter(RD.e)) await (0, WD.M)(this.handle, DD, RD.l);
                this.lastSynced = {
                  ...await (0, WD.w)(this.handle)
                }
              } else await (0, WD.Q)(this.handle, JD), this.lastSynced = {
                ...JD
              }
            } catch (DD) {
              return console.error("[WorldCodeDirectorySync] Reconcile failed", DD), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning"), void(this.reconcileSettled = !0)
            } finally {
              this.applying = !1, this.settleAfterApplying()
            }
            this.beginWatch()
          } finally {
            this.reconcileInFlight = !1
          }
        }
      }
      async promptReconcile(DD) {
        return await new Promise((JD => {
          const FD = [{
              choice: "local",
              Button: hD.h,
              labelKey: "directorySyncUseLocal",
              descriptionKey: "directorySyncUseLocalDescription"
            }, {
              choice: "live",
              Button: hD.h,
              labelKey: "directorySyncUseLive",
              descriptionKey: "directorySyncUseLiveDescription"
            }, {
              choice: "unlink",
              Button: hD.h,
              labelKey: "directorySyncUseUnlink",
              descriptionKey: "directorySyncUseUnlinkDescription"
            }],
            kD = (0, ED.jsxs)("div", {
              className: "CodeEditorDirectorySyncPrompt",
              children: [(0, ED.jsx)(DJ.c, {
                children: this.bridge.t("codeEditor:directorySyncDifferTitle")
              }), (0, ED.jsx)("div", {
                className: "CodeEditorDirectorySyncPromptBody",
                children: DD ? this.bridge.t("codeEditor:directorySyncDifferBody") : this.bridge.t("codeEditor:directorySyncLocalInvalidEntry")
              }), (0, ED.jsx)("div", {
                className: "CodeEditorDirectorySyncOptions",
                children: FD.filter((JD => "local" !== JD.choice || DD)).map((DD => {
                  let {
                    choice: FD,
                    Button: kD,
                    labelKey: UD,
                    descriptionKey: xD
                  } = DD;
                  return (0, ED.jsxs)("div", {
                    className: "CodeEditorDirectorySyncOption",
                    children: [(0, ED.jsx)(kD, {
                      className: "CodeEditorButton",
                      onClick: () => {
                        (DD => {
                          sD.tearDownNotification(), JD(DD)
                        })(FD)
                      },
                      children: this.bridge.t(`codeEditor:${UD}`)
                    }), (0, ED.jsx)("div", {
                      className: "CodeEditorDirectorySyncOptionDescription",
                      children: this.bridge.t(`codeEditor:${xD}`)
                    })]
                  }, FD)
                }))
              })]
            }),
            sD = iD.NotificationProvider.showCustomPopup({
              body: kD,
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "worldCodeDirectorySync",
              middleScreenPopupContainerClassName: gD.c
            });
          sD.getResult().then((DD => {
            "notificationTornDown" === DD && JD("dismissed")
          }))
        }))
      }
      beginWatch() {
        this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, WD.G)(this.handle, (DD => {
          this.onDiskFilesChanged(DD)
        })), this.lobbyPollTimer = setInterval((() => {
          this.pollRemoteLobbyFiles()
        }), 2e3))
      }
      async pollRemoteLobbyFiles() {
        if (this.running && !this.applying) try {
          await this.bridge.pullLobbyFiles()
        } catch (DD) {
          console.error("[WorldCodeDirectorySync] Lobby poll failed", DD)
        }
      }
      async onDiskFilesChanged(DD) {
        if (!this.running || !this.handle || this.applying) return;
        if (!this.bridge.canEditCode()) return;
        const JD = this.bridge.getLobbyFiles();
        let FD = kJ(DD, this.lastSynced);
        for (const UD in JD)
          if ((0, RD.e)(UD) && FD[UD] === WD.m) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
        const kD = Object.keys(FD).filter((DD => (0, RD.e)(DD) && !(DD in JD)));
        kD.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
        for (const UD of Object.keys(JD).filter(RD.e))(UD in FD || kD.length > 0 || !(UD in this.lastSynced)) && (FD[UD] = RD.l);
        if (!JJ(FD, DD)) {
          this.applying = !0;
          try {
            await this.persistEntryRepair(DD, FD), FD = kJ(await (0, WD.w)(this.handle), this.lastSynced)
          } finally {
            this.applying = !1
          }
        }
        if (!JJ(FD, this.lastSynced)) {
          this.applying = !0;
          try {
            const DD = FJ(this.lastSynced, FD);
            if (await this.pushDiskDeltaToLobby(FD, JD), null !== this.lastLobbySeen)
              for (const FD of [...DD.creates, ...DD.updates, ...DD.deletes])(0, RD.e)(FD) || (FD in JD ? this.lastLobbySeen[FD] = JD[FD] : delete this.lastLobbySeen[FD]);
            this.lastSynced = {
              ...FD
            }
          } catch (sD) {
            console.error("[WorldCodeDirectorySync] Disk\u2192lobby sync failed", sD), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async persistEntryRepair(DD, JD) {
        if (this.handle) {
          for (const FD of Object.keys(DD)) FD in JD || await (0, WD.A)(this.handle, FD);
          for (const [FD, kD] of Object.entries(JD)) DD[FD] !== kD && await (0, WD.M)(this.handle, FD, kD)
        }
      }
      async applyRemoteTreeToDisk(DD) {
        if (!this.handle) return;
        const JD = this.lastLobbySeen;
        if (null === JD) return void(this.lastLobbySeen = {
          ...DD
        });
        const FD = Object.keys(DD).filter((FD => JD[FD] !== DD[FD])),
          kD = Object.keys(JD).filter((JD => !(JD in DD)));
        if (0 !== FD.length || 0 !== kD.length) {
          this.applying = !0;
          try {
            for (const JD of [...kD, ...FD]) try {
              if (JD in DD) await (0, WD.M)(this.handle, JD, DD[JD]), this.lastSynced = {
                ...this.lastSynced,
                [JD]: DD[JD]
              }, this.lastLobbySeen = {
                ...this.lastLobbySeen,
                [JD]: DD[JD]
              };
              else {
                await (0, WD.A)(this.handle, JD);
                const DD = {
                  ...this.lastSynced
                };
                delete DD[JD], this.lastSynced = DD;
                const FD = {
                  ...this.lastLobbySeen
                };
                delete FD[JD], this.lastLobbySeen = FD
              }
            } catch (sD) {
              console.error("[WorldCodeDirectorySync] Lobby\u2192disk sync failed", sD), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
            }
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async renameLobbyEntryIfSwitched(DD, JD) {
        const FD = function(DD, JD) {
          const FD = (0, cD.c)(DD),
            kD = (0, cD.c)(JD);
          return FD && kD && FD !== kD ? {
            from: FD,
            to: kD
          } : null
        }(DD, JD);
        return !!FD && (this.bridge.renameFile(FD.from, FD.to), await this.bridge.waitForLobbyPath(FD.to, !0), !0)
      }
      async applyLocalTreeToLobby(DD) {
        var JD;
        const FD = this.bridge.getActivePath();
        await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), DD);
        const kD = this.bridge.getLobbyFiles(),
          sD = FJ(kD, DD),
          UD = sJ(sD.deletes, kD);
        for (const pD of sD.creates)(0, RD.e)(pD) || (this.bridge.createFile(pD, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(pD, !0));
        for (const pD of UD)(0, RD.e)(pD) || (this.bridge.deleteFile(pD), await this.bridge.waitForLobbyPath(pD, !1));
        if (!(0, cD.c)(this.bridge.getLobbyFiles()) && !(0, cD.c)(DD)) {
          if (this.bridge.createFile(qD.g, {
              focus: !1
            }), await this.bridge.waitForLobbyPath(qD.g, !0), !this.handle) return;
          await (0, WD.M)(this.handle, qD.g, ""), DD = {
            ...DD,
            [qD.g]: ""
          }
        }
        const xD = this.bridge.getLobbyFiles();
        for (const pD of Object.keys(DD))(0, RD.e)(pD) || xD[pD] !== DD[pD] && await UJ(this.bridge, pD, DD[pD]);
        const dD = this.bridge.getLobbyFiles(),
          uD = FD in dD ? FD : null !== (JD = (0, cD.c)(dD)) && void 0 !== JD ? JD : qD.g;
        await this.bridge.ensureJoined(uD)
      }
      async pushDiskDeltaToLobby(DD, JD) {
        const FD = this.bridge.getActivePath(),
          kD = await this.renameLobbyEntryIfSwitched(JD, DD) ? this.bridge.getLobbyFiles() : JD,
          sD = FJ(this.lastSynced, DD),
          UD = sJ(sD.deletes, kD).filter((DD => DD in kD));
        for (const xD of sD.creates)(0, RD.e)(xD) || (xD in this.bridge.getLobbyFiles() || (this.bridge.createFile(xD, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(xD, !0)), await UJ(this.bridge, xD, DD[xD]));
        for (const xD of UD)(0, RD.e)(xD) ? await this.bridge.deleteSchematic(xD) : (this.bridge.deleteFile(xD), await this.bridge.waitForLobbyPath(xD, !1));
        for (const xD of sD.updates)(0, RD.e)(xD) || await UJ(this.bridge, xD, DD[xD]);
        FD in this.bridge.getLobbyFiles() && this.bridge.getActivePath() !== FD && await this.bridge.ensureJoined(FD)
      }
    }
    var dJ = FD(1455);

    function uJ() {
      const {
        websocketUrl: DD,
        gameNameWithVariation: JD,
        lobbyName: FD
      } = dD.gameBridge.latest("connectedGame");
      return {
        gsUrl: dJ.clientSideServerUrls.getHttpUrlFromWebSocketUrl(DD),
        gameNameWithVariation: JD,
        lobbyName: FD
      }
    }
    async function pJ(DD) {
      const {
        gsUrl: JD,
        gameNameWithVariation: FD,
        lobbyName: kD
      } = uJ();
      return await (0, jD.postBinaryWithMetricsCookiesAndCustomResponse)(`${JD}/code/schematics`, zD.cd.schematics.toBuffer({
        gameNameWithVariation: FD,
        lobbyName: kD,
        request: JSON.stringify(DD)
      }), {
        retries: 0
      }, jD.HttpPayloadType.json)
    }
    var zJ = FD(708),
      jJ = FD(2204),
      tJ = FD(37991);

    function eJ(DD) {
      let {
        path: JD,
        revision: FD
      } = DD;
      const [sD, UD] = (0, kD.useState)(""), [xD, dD] = (0, kD.useState)(!1), [uD, pD] = (0, kD.useState)(0);
      return (0, kD.useEffect)((() => {
        let DD = !1;
        return UD(""), dD(!1), pJ({
          action: "preview",
          path: JD
        }).then((JD => {
          DD || UD(`data:image/webp;base64,${JD.previewBase64}`)
        })).catch((JD => {
          console.error("Could not load schematic preview", JD), DD || dD(!0)
        })), () => {
          DD = !0
        }
      }), [JD, FD, uD]), (0, ED.jsxs)("div", {
        className: "SchematicPreview",
        children: [sD && (0, ED.jsx)("img", {
          src: sD,
          alt: `Preview of ${JD}`
        }), !sD && !xD && (0, ED.jsx)(BD.c, {
          loaderType: "Secondary"
        }), xD && (0, ED.jsxs)(ED.Fragment, {
          children: [(0, ED.jsx)("div", {
            className: "SmallTextLight",
            role: "status",
            children: "Preview unavailable."
          }), (0, ED.jsx)(hD.h, {
            onClick: () => {
              pD(uD + 1)
            },
            children: "Retry preview"
          })]
        })]
      })
    }
    var yJ = FD(5864);

    function hJ(DD) {
      var JD;
      let {
        initialPath: FD,
        onChanged: sD,
        onClose: UD
      } = DD;
      const xD = "" === FD,
        [dD, uD] = (0, kD.useState)(null),
        [pD, zD] = (0, kD.useState)(FD),
        [tD, eD] = (0, kD.useState)(!1),
        [yD, rD] = (0, kD.useState)(!1),
        [GD, BD] = (0, kD.useState)(null),
        [LD, SD] = (0, kD.useState)(!1),
        [fD, nD] = (0, kD.useState)(""),
        qD = (0, kD.useRef)(null),
        ID = (0, kD.useRef)(!1),
        cD = (0, kD.useRef)(!0);
      (0, kD.useEffect)((() => (cD.current = !0, pJ({
        action: "state"
      }).then((DD => {
        cD.current && uD(DD)
      })).catch((DD => {
        console.error("Could not load schematic assets", DD), cD.current && nD("Could not load schematics. Reopen this panel to retry.")
      })), () => {
        cD.current = !1
      })), []);
      const CD = null === dD || void 0 === dD ? void 0 : dD.assets[FD],
        ZD = Object.keys(null !== (JD = null === dD || void 0 === dD ? void 0 : dD.assets) && void 0 !== JD ? JD : {}).length,
        VD = pD.trim(),
        bD = VD ? (0, RD.e)(VD) ? null !== dD && void 0 !== dD && dD.assets[VD] && (xD || VD !== FD) ? "A schematic already uses that path." : "" : "Use a relative path ending in .bloxdschem." : "",
        TD = !!VD && !bD && (xD ? ZD < RD.g : VD !== FD),
        iD = LD || !dD;
      async function mD(DD) {
        if (!ID.current && cD.current) {
          ID.current = !0, SD(!0), nD("");
          try {
            const JD = await pJ({
              ...DD,
              expectedRevision: dD.revision
            });
            sD(JD), cD.current && UD()
          } catch (FD) {
            var JD;
            if (console.error("Schematic asset operation failed", FD), cD.current) nD(FD instanceof zJ.c ? null !== (JD = FD.errorMessageForUser) && void 0 !== JD ? JD : FD.message : String(FD));
            try {
              const DD = await pJ({
                action: "state"
              });
              sD(DD), cD.current && uD(DD)
            } catch (kD) {
              console.error("Could not refresh schematic assets", kD)
            }
          } finally {
            ID.current = !1, cD.current && SD(!1)
          }
        }
      }
      return (0, ED.jsxs)("div", {
        className: "WorldCodeSchematicPanel InputGenericPopup PromptGenericPopup FileTreePathPopup",
        children: [(0, ED.jsx)(DJ.c, {
          children: xD ? "New schematic" : tD ? "Rename schematic" : "Schematic"
        }), fD && (0, ED.jsx)("div", {
          className: "InputGenericPopupError SmallTextLight",
          role: "alert",
          children: fD
        }), !dD && !fD && (0, ED.jsx)("div", {
          className: "SmallTextLight",
          children: "Loading schematic\u2026"
        }), (0, ED.jsxs)("fieldset", {
          disabled: iD,
          children: [xD || tD ? (0, ED.jsxs)("label", {
            className: "SchematicField",
            children: [(0, ED.jsx)("span", {
              className: "SmallTextBold",
              children: "Project path"
            }), (0, ED.jsx)("div", {
              className: "InputGenericPopupInputRow",
              children: (0, ED.jsx)(jJ.b, {
                className: "InputGenericPopupInput",
                defaultValue: FD,
                placeholderText: "maps/arena.bloxdschem",
                maxLength: 64,
                onValueChange: zD
              }, tD ? "rename" : "create")
            })]
          }) : (0, ED.jsx)("div", {
            className: "SchematicPath SmallTextBold",
            children: FD
          }), (xD || tD) && bD && (0, ED.jsx)("div", {
            className: "InputGenericPopupError SmallTextLight",
            role: "alert",
            children: bD
          }), xD ? (0, ED.jsxs)(ED.Fragment, {
            children: [ZD >= RD.g && (0, ED.jsxs)("div", {
              className: "SmallTextLight",
              children: ["Delete a schematic before adding another (", RD.g, " maximum)."]
            }), yD ? (0, ED.jsxs)(ED.Fragment, {
              children: [(0, ED.jsx)("div", {
                className: "SmallTextBold",
                children: "Choose from profile"
              }), (0, ED.jsx)("div", {
                className: "SchematicProfilePicker",
                "aria-disabled": iD || !TD,
                children: (0, ED.jsx)(tJ.b, {
                  loading: null === GD,
                  schematics: null !== GD && void 0 !== GD ? GD : [],
                  disableAutoExport: !0,
                  onSchematicPicked: DD => {
                    !iD && TD && mD({
                      action: "profile",
                      path: VD,
                      schematicId: DD.schematicId
                    })
                  }
                })
              }), (0, ED.jsx)("div", {
                className: "InputGenericPopupButtons",
                children: (0, ED.jsx)(hD.h, {
                  className: "InputGenericPopupButton",
                  disabled: iD,
                  onClick: () => {
                    rD(!1)
                  },
                  children: "Back"
                })
              })]
            }) : (0, ED.jsxs)("div", {
              className: "InputGenericPopupButtons",
              children: [(0, ED.jsx)(hD.h, {
                className: "InputGenericPopupButton",
                disabled: iD || !TD,
                onClick: () => {
                  (0, yJ.e)(qD.current)
                },
                children: "Upload Schematic"
              }), (0, ED.jsx)(hD.h, {
                className: "InputGenericPopupButton",
                disabled: iD || !TD,
                onClick: () => {
                  !async function() {
                    if (rD(!0), nD(""), !GD) try {
                      const DD = await (0, jD.postJsonWithMetricsCookiesAndJsonResponse)(`${dJ.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
                        retries: 0,
                        minTimeout: 3e3
                      });
                      cD.current && BD(DD)
                    } catch (DD) {
                      console.error("Could not load profile schematics", DD), cD.current && (rD(!1), nD("Could not load your schematics. Try again."))
                    }
                  }()
                },
                children: "Choose from profile"
              })]
            }), (0, ED.jsx)("input", {
              ref: qD,
              type: "file",
              accept: ".bloxdschem",
              hidden: !0,
              onChange: DD => {
                var JD;
                const FD = null === (JD = DD.target.files) || void 0 === JD ? void 0 : JD[0];
                if (DD.target.value = "", !FD) return;
                if (FD.size > RD.i) return void nD("The schematic file is too large.");
                const kD = VD;
                SD(!0);
                const sD = new FileReader;
                sD.onload = () => {
                  mD({
                    action: "upload",
                    path: kD,
                    base64: String(sD.result).split(",")[1]
                  })
                }, sD.onerror = () => {
                  console.error("Could not read schematic file", sD.error), cD.current && (SD(!1), nD("Could not read the selected file."))
                }, sD.readAsDataURL(FD)
              }
            })]
          }) : CD ? (0, ED.jsxs)(ED.Fragment, {
            children: [!tD && (0, ED.jsx)(eJ, {
              path: FD,
              revision: dD.revision
            }), !tD && (0, ED.jsxs)("p", {
              className: "SchematicDetails SmallTextLight",
              children: [Math.ceil(CD.byteSize / 1024), " KB \xb7 ", CD.dimensions.join(" \xd7 "), " blocks"]
            }), (0, ED.jsx)("div", {
              className: "InputGenericPopupButtons",
              children: tD ? (0, ED.jsxs)(ED.Fragment, {
                children: [(0, ED.jsx)(hD.h, {
                  className: "InputGenericPopupButton",
                  disabled: iD || !TD,
                  onClick: () => {
                    mD({
                      action: "rename",
                      path: FD,
                      newPath: VD
                    })
                  },
                  children: "Rename"
                }), (0, ED.jsx)(hD.h, {
                  className: "InputGenericPopupButton",
                  disabled: iD,
                  onClick: () => {
                    eD(!1), zD(FD)
                  },
                  children: "Cancel"
                })]
              }) : (0, ED.jsxs)(ED.Fragment, {
                children: [(0, ED.jsx)(hD.h, {
                  className: "InputGenericPopupButton",
                  disabled: iD,
                  onClick: () => {
                    eD(!0)
                  },
                  children: "Rename"
                }), (0, ED.jsx)(hD.S, {
                  className: "InputGenericPopupButton",
                  disabled: iD,
                  onClick: () => {
                    mD({
                      action: "remove",
                      path: FD
                    })
                  },
                  children: "Delete"
                })]
              })
            })]
          }) : dD && (0, ED.jsx)("div", {
            className: "SmallTextLight",
            children: "This schematic is no longer in the project."
          })]
        })]
      })
    }

    function rJ(DD) {
      if ("string" !== typeof DD) return null;
      try {
        const JD = JSON.parse(DD);
        return (0, cD.k)(null === JD || void 0 === JD ? void 0 : JD.worldCodeEngine) && "boolean" === typeof JD.engineLocked && function(DD) {
          if (null === DD) return !0;
          const JD = null === DD || void 0 === DD ? void 0 : DD.location;
          return "string" === typeof(null === DD || void 0 === DD ? void 0 : DD.reason) && (null === JD || "string" === typeof(null === JD || void 0 === JD ? void 0 : JD.path) && Number.isInteger(JD.line))
        }(JD.fallback) ? JD : (console.error("[CodeCollab] Malformed engine settings", DD), null)
      } catch (JD) {
        return console.error("[CodeCollab] Failed to parse engine settings", JD), null
      }
    }

    function GJ(DD) {
      let {
        length: JD,
        worldCodeOtherFilesLength: FD
      } = DD;
      const {
        t: kD,
        selectedLanguage: sD
      } = (0, fD.I)(), UD = void 0 !== FD, xD = UD ? (uD = FD, (dD = JD) >= (0, ZD.F)(uD) ? "full" : dD + uD >= 48e4 ? "counter" : "none") : function(DD) {
        return DD >= ZD.e ? "full" : DD >= 3e4 ? "counter" : "none"
      }(JD);
      var dD, uD;
      const pD = "full" === xD ? UD ? "codeEditor:worldCodeFull" : "codeEditor:codeBlockFull" : "codeEditor:codeBlockLength",
        zD = (0, fD.s)(sD.code, pD),
        jD = (UD ? ZD.L : ZD.e).toLocaleString(zD),
        tD = UD ? JD + FD : JD;
      return (0, ED.jsxs)(ED.Fragment, {
        children: ["counter" === xD && (0, ED.jsx)("div", {
          className: "CodeEditorLengthNotice CodeEditorLengthCounter",
          children: kD(pD, {
            length: tD.toLocaleString(zD),
            max: jD
          })
        }), (0, ED.jsx)("div", {
          className: "full" === xD ? "CodeEditorLengthNotice" : void 0,
          role: "status",
          children: "full" === xD && kD(pD, {
            max: jD
          })
        })]
      })
    }

    function BJ(DD) {
      let {
        fallback: JD,
        onGoToLine: FD
      } = DD;
      const {
        t: kD
      } = (0, fD.I)(), {
        location: sD
      } = JD;
      return (0, ED.jsxs)("div", {
        className: "CodeEditorEngineNotice",
        children: [kD("codeEditorEngine:notice", {
          reason: JD.reason
        }), sD && (0, ED.jsxs)(ED.Fragment, {
          children: [" ", (0, ED.jsx)("button", {
            type: "button",
            className: "CodeEditorEngineNoticeLink",
            onClick: () => {
              FD(sD.path, sD.line)
            },
            children: kD("codeEditorEngine:goToLine", {
              line: String(sD.line)
            })
          })]
        })]
      })
    }
    var LJ = FD(42268),
      SJ = FD(7679),
      fJ = FD(42306),
      nJ = FD(6565),
      qJ = FD(42312),
      IJ = FD(42317),
      cJ = FD(42330),
      CJ = FD(42334),
      ZJ = FD(84),
      VJ = FD(1127),
      bJ = FD(42336);
    const TJ = ["chat", "console", "worldView", "docs", "ai"],
      iJ = {
        chat: "codeEditorChat:title",
        console: "codeEditorConsole:title",
        worldView: "codeEditorWorld:title",
        docs: "general:docs",
        ai: "codeEditorWorld:aiPane"
      },
      mJ = ["left", "right", "top", "bottom"];

    function KJ(DD) {
      return {
        ids: [DD],
        active: DD
      }
    }
    const EJ = {
      left: [KJ("chat")],
      right: [KJ("worldView"), KJ("docs"), KJ("ai")],
      top: [],
      bottom: [KJ("console")]
    };

    function YJ(DD) {
      return "left" === DD || "right" === DD
    }

    function MJ(DD, JD) {
      return mJ.find((FD => DD[FD].some((DD => DD.ids.includes(JD)))))
    }

    function NJ(DD, JD) {
      return DD[MJ(DD, JD)].find((DD => DD.ids.includes(JD)))
    }

    function aJ(DD, JD) {
      return Object.fromEntries(mJ.map((FD => [FD, DD[FD].map(JD).filter((DD => DD.ids.length > 0))])))
    }

    function RJ(DD, JD) {
      const FD = DD.ids.indexOf(JD);
      if (-1 === FD) return DD;
      const kD = DD.ids.filter((DD => DD !== JD));
      return {
        ids: kD,
        active: DD.active === JD ? kD[Math.min(FD, kD.length - 1)] : DD.active
      }
    }

    function HJ(DD, JD, FD) {
      if ("join" in FD) return FD.join === JD ? DD : aJ(DD, (DD => {
        const kD = RJ(DD, JD);
        return kD.ids.includes(FD.join) ? {
          ids: [...kD.ids, JD],
          active: JD
        } : kD
      }));
      const kD = aJ(DD, (DD => RJ(DD, JD)));
      return kD[FD.dock].push(KJ(JD)), kD
    }

    function oJ(DD, JD) {
      return NJ(DD, JD).active === JD ? DD : aJ(DD, (DD => DD.ids.includes(JD) ? {
        ...DD,
        active: JD
      } : DD))
    }

    function gJ(DD, JD) {
      return aJ(DD, (DD => {
        const FD = DD.ids.filter((DD => JD.includes(DD)));
        return {
          ids: FD,
          active: FD.includes(DD.active) ? DD.active : FD[0]
        }
      }))
    }

    function vJ(DD, JD) {
      return mJ.every((FD => DD[FD].length === JD[FD].length && DD[FD].every(((DD, kD) => {
        const sD = JD[FD][kD];
        return DD.active === sD.active && DD.ids.length === sD.ids.length && DD.ids.every(((DD, JD) => sD.ids[JD] === DD))
      }))))
    }
    const PJ = new cJ.d("codeEditorPanelDocks", EJ, (function(DD) {
      if ("object" !== typeof DD || null === DD) return null;
      const JD = new Set,
        FD = Object.fromEntries(mJ.map((FD => {
          const kD = DD[FD],
            sD = (Array.isArray(kD) ? kD : []).flatMap((DD => {
              if ("object" !== typeof DD || null === DD) return [];
              const {
                ids: FD,
                active: kD
              } = DD, sD = (Array.isArray(FD) ? FD : []).filter((DD => !(!TJ.includes(DD) || JD.has(DD)) && (JD.add(DD), !0)));
              return 0 === sD.length ? [] : [{
                ids: sD,
                active: sD.includes(kD) ? kD : sD[0]
              }]
            }));
          return [FD, sD]
        })));
      for (const kD of TJ) JD.has(kD) || FD[MJ(EJ, kD)].push(KJ(kD));
      return FD
    }));

    function lJ(DD) {
      PJ.set(oJ(PJ.get(), DD))
    }
    const OJ = {
      chat: "comment-dots",
      console: "terminal",
      worldView: "globe",
      docs: "file-lines",
      ai: "sparkle"
    };

    function QJ(DD) {
      let {
        ids: JD,
        front: FD,
        closers: kD,
        activate: sD,
        onPress: UD,
        consumeClick: xD
      } = DD;
      const {
        t: dD
      } = (0, fD.I)();
      return (0, ED.jsx)("div", {
        className: "PanelTabStrip",
        role: "tablist",
        "data-pad-tabs": "2",
        children: JD.map((DD => {
          const JD = dD(iJ[DD]),
            uD = kD[DD],
            pD = "worldView" === DD && DD !== FD;
          return (0, ED.jsxs)("div", {
            className: SD()("PanelTab", {
              Front: DD === FD,
              Closable: !!uD,
              Paused: pD
            }),
            children: [(0, ED.jsxs)("button", {
              type: "button",
              className: "PanelTabButton",
              role: "tab",
              "aria-selected": DD === FD,
              "data-pad-tab": !0,
              "data-pad-selected": DD === FD ? "true" : "false",
              "data-pad-key": `panelTab-${DD}`,
              onPointerDown: UD && (JD => {
                UD(DD, JD)
              }),
              onClick: () => {
                xD() || sD(DD)
              },
              children: [UD && (0, ED.jsx)(bD.e, {
                name: "grip-dots-vertical",
                className: "PanelTabGrip"
              }), (0, ED.jsx)(bD.e, {
                name: pD ? "pause" : OJ[DD]
              }), (0, ED.jsx)("span", {
                className: "PanelTabTitle",
                children: pD ? dD("codeEditorPanels:worldPaused") : JD
              })]
            }), uD && (0, ED.jsx)("button", {
              type: "button",
              className: "PanelTabClose",
              "aria-label": dD("codeEditorPanels:closeTab", {
                panel: JD
              }),
              onClick: uD,
              children: (0, ED.jsx)(bD.e, {
                name: "xmark"
              })
            })]
          }, DD)
        }))
      })
    }
    const XJ = [
        ["worldView", "max(18rem, 40%)"],
        ["docs", "40%"],
        ["ai", "max(18rem, 36%)"],
        ["console", "max(18rem, 28%)"],
        ["chat", "max(16rem, 24%)"]
      ],
      wJ = ["ai", "docs"];

    function WJ(DD) {
      return DD.includes("console") ? "max(10rem, 45%)" : DD.some((DD => wJ.includes(DD))) ? "max(18rem, 38%)" : "max(12rem, 30%)"
    }

    function AJ(DD) {
      let {
        id: JD,
        host: FD,
        front: sD
      } = DD;
      const UD = (0, kD.useRef)(null);
      return (0, kD.useLayoutEffect)((() => {
        const DD = UD.current;
        return DD.appendChild(FD), () => {
          DD.removeChild(FD)
        }
      }), [FD]), (0, ED.jsx)("div", {
        ref: UD,
        className: SD()("CodeEditorPanelSlot", {
          Behind: !sD
        }),
        "data-panel-id": JD
      })
    }

    function DF(DD) {
      let {
        dock: JD,
        groups: FD,
        groupKey: kD,
        size: sD,
        hostFor: UD,
        closers: xD,
        worldExpanded: dD,
        movable: uD,
        onPress: pD,
        consumeClick: zD,
        activate: jD,
        hint: eD
      } = DD;
      const yD = YJ(JD),
        hD = FD.some((DD => "worldView" === DD.active)),
        rD = hD && dD,
        GD = DD => FD.some((JD => JD.ids.includes(DD)));
      return (0, ED.jsx)(bJ.b, {
        side: JD,
        defaultSize: sD,
        covers: rD ? "always" : GD("worldView") || GD("ai") ? "narrow" : void 0,
        className: SD()({
          HoldsWorld: GD("worldView")
        }),
        children: (0, ED.jsx)("div", {
          className: SD()("CodeEditorDock", yD ? "Vertical" : "Horizontal", {
            WorldInFront: hD,
            WorldExpanded: rD,
            Movable: uD
          }),
          "data-dock": JD,
          children: FD.map(((DD, JD) => {
            const sD = JD === FD.length - 1,
              dD = DD.active,
              hD = DD.ids.length > 1,
              rD = "worldView" === dD && !hD && yD ? void 0 : 100 / FD.length + "%";
            return (0, ED.jsx)(bJ.b, {
              side: sD ? void 0 : yD ? "top" : "left",
              defaultSize: sD ? void 0 : rD,
              onClose: hD ? void 0 : xD[dD],
              className: SD()("CodeEditorDockedPanel", {
                DockedWorld: "worldView" === dD,
                Tabbed: hD
              }),
              children: (0, ED.jsxs)("div", {
                className: "CodeEditorPanelGroup",
                "data-group-front": dD,
                children: [hD && (0, ED.jsx)(QJ, {
                  ids: DD.ids,
                  front: dD,
                  closers: xD,
                  activate: jD,
                  onPress: uD ? pD : void 0,
                  consumeClick: zD
                }), (0, ED.jsx)("div", {
                  className: "CodeEditorPanelGroupBody",
                  children: DD.ids.map((DD => (0, ED.jsx)(AJ, {
                    id: DD,
                    host: UD(DD),
                    front: DD === dD
                  }, DD)))
                }), (null === eD || void 0 === eD ? void 0 : eD.front) === dD && (0, ED.jsx)(tD.e, {
                  level: 2,
                  className: "CodeEditorPanelGroupHint",
                  children: eD.content
                })]
              })
            }, kD(DD))
          }))
        })
      })
    }
    const JF = 40,
      FF = {
        left: [-1, 0],
        right: [1, 0],
        top: [0, -1],
        bottom: [0, 1]
      };

    function kF(DD) {
      return [DD.left + DD.width / 2, DD.top + DD.height / 2]
    }

    function sF(DD) {
      const [JD, FD] = kF(DD);
      return {
        left: JD - 70,
        top: FD - 70,
        width: 140,
        height: 140
      }
    }

    function UF(DD, JD) {
      const {
        left: FD,
        top: kD,
        width: sD,
        height: UD
      } = DD;
      return JD ? {
        left: FD,
        top: kD + UD / 2,
        width: sD,
        height: UD / 2
      } : {
        left: FD + sD / 2,
        top: kD,
        width: sD / 2,
        height: UD
      }
    }

    function xF(DD, JD) {
      let {
        main: FD,
        centre: kD
      } = JD;
      if (YJ(DD)) {
        const JD = .3 * kD.width;
        return {
          left: "left" === DD ? kD.left : kD.left + kD.width - JD,
          top: FD.top,
          width: JD,
          height: FD.height
        }
      }
      const sD = .3 * kD.height;
      return {
        left: kD.left,
        top: "top" === DD ? kD.top : kD.top + kD.height - sD,
        width: kD.width,
        height: sD
      }
    }

    function dF(DD, JD, FD, kD) {
      return YJ(DD) ? FD.codeWidth + kD - JD.width < 280 : FD.code.height + kD - JD.height < 160
    }

    function uF(DD, JD, FD) {
      const [kD, sD] = kF(JD), UD = DD.filter((DD => "worldView" !== DD));
      let xD = null,
        dD = 1 / 0;
      for (const uD of UD.length > 0 ? UD : DD) {
        const DD = FD.groups[uD];
        if (DD) {
          const [JD, FD] = kF(DD), UD = Math.hypot(JD - kD, FD - sD);
          UD < dD && (xD = uD, dD = UD)
        }
      }
      return xD
    }

    function pF(DD, JD, FD, kD) {
      const sD = gJ(DD, JD),
        UD = mJ.flatMap((DD => sD[DD].filter((DD => !DD.ids.includes(FD))).map((DD => DD.active)))),
        xD = DD => sD[DD].filter((DD => DD.ids.some((DD => DD !== FD)))).length + 1,
        dD = MJ(DD, FD),
        uD = 1 === sD[dD].length && 1 === sD[dD][0].ids.length && !!kD.docks[dD],
        pD = DD => uD && YJ(DD) === YJ(dD) ? YJ(DD) ? kD.docks[dD].width : kD.docks[dD].height : 0,
        zD = sD[dD].some((DD => 1 === DD.ids.length && DD.ids[0] === FD)),
        jD = DD => {
          const JD = kD.docks[DD];
          if (!JD || DD === dD && zD) return !1;
          const UD = ((DD, JD) => {
            const UD = sD[DD].findIndex((DD => DD.ids.includes("worldView"))),
              xD = sD[DD][UD],
              dD = null === xD || void 0 === xD ? void 0 : xD.ids.filter((DD => DD !== FD));
            return YJ(DD) && "worldView" !== FD && "worldView" === (null === dD || void 0 === dD ? void 0 : dD.join()) ? 1 === xD.ids.length && UD < sD[DD].length - 1 ? kD.groups.worldView.height : Math.min(9 * JD.width / 16, JD.height / 2) : 0
          })(DD, JD);
          return ((YJ(DD) ? JD.height : JD.width) - UD) / (xD(DD) - (UD > 0 ? 1 : 0)) < 160
        },
        tD = [],
        eD = (UD, xD) => {
          var dD;
          xD ? tD.push({
            ...UD,
            place: {
              join: xD
            },
            preview: kD.groups[xD],
            keepsCodeRoom: !0
          }) : (dD = UD.place, vJ(gJ(HJ(DD, FD, dD), JD), sD) || tD.push({
            ...UD,
            keepsCodeRoom: !1
          }))
        },
        [yD, hD] = kF(kD.main),
        [rD, GD] = kF(kD.code),
        BD = {
          left: [kD.main.left + 10 + 20, hD],
          right: [kD.main.left + kD.main.width - 10 - 20, hD],
          top: [yD, kD.main.top + 10 + 20],
          bottom: [yD, kD.main.top + kD.main.height - 10 - 20]
        };
      for (const LD of mJ) {
        const DD = {
            dock: LD
          },
          JD = kD.docks[LD],
          FD = xD(LD) > 1 && JD ? UF(JD, YJ(LD)) : xF(LD, kD),
          dD = (0 === sD[LD].length ? dF(LD, FD, kD, pD(LD)) : jD(LD)) ? uF(UD, FD, kD) : null,
          [uD, zD] = FF[LD];
        eD({
          key: `edge-${LD}`,
          kind: "edge",
          arrow: LD,
          x: BD[LD][0],
          y: BD[LD][1],
          place: DD,
          preview: FD
        }, dD), eD({
          key: `compass-${LD}`,
          kind: "compass",
          arrow: LD,
          x: rD + 44 * uD,
          y: GD + 44 * zD,
          place: DD,
          preview: FD
        }, dD)
      }
      for (const LD of UD) {
        const DD = kD.groups[LD];
        if (DD) {
          const [JD, FD] = kF(DD);
          tD.push({
            key: `tab-${LD}`,
            kind: "tab",
            arrow: null,
            x: JD,
            y: FD,
            place: {
              join: LD
            },
            preview: DD,
            keepsCodeRoom: !1
          })
        }
      }
      return tD
    }

    function zF(DD, JD, FD) {
      var kD, sD;
      return null !== (kD = null !== (sD = DD.find((DD => Math.abs(JD - DD.x) <= 20 && Math.abs(FD - DD.y) <= 20))) && void 0 !== sD ? sD : DD.find((DD => "tab" === DD.kind && (DD => {
        let {
          left: kD,
          top: sD,
          width: UD,
          height: xD
        } = DD;
        return JD >= kD && JD <= kD + UD && FD >= sD && FD <= sD + xD
      })(DD.preview)))) && void 0 !== kD ? kD : null
    }
    const jF = {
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

    function tF(DD) {
      let {
        drag: JD
      } = DD;
      const {
        t: FD
      } = (0, fD.I)(), {
        main: kD,
        guides: sD,
        target: UD
      } = JD, xD = DD => ({
        left: DD.left - kD.left,
        top: DD.top - kD.top,
        width: DD.width,
        height: DD.height
      }), dD = sD.some((DD => "compass" === DD.kind)), uD = JD.x - kD.left > kD.width - 200;
      return (0, ED.jsxs)("div", {
        className: "PanelDockGuides",
        children: [UD && (0, ED.jsx)("div", {
          className: "PanelDockPreview",
          style: xD(UD.preview)
        }), dD && (0, ED.jsx)(tD.e, {
          level: 2,
          className: "PanelDockCompassPlate",
          style: xD(sF(JD.code))
        }), sD.map((DD => {
          const JD = DD.arrow && jF[DD.arrow];
          return (0, ED.jsxs)("div", {
            className: SD()("PanelDockGuide", `PanelDockGuide-${DD.kind}`, {
              Targeted: DD === UD
            }),
            style: xD({
              left: DD.x - 20,
              top: DD.y - 20,
              width: JF,
              height: JF
            }),
            children: [JD && (0, ED.jsx)(bD.e, {
              name: JD.name,
              flip: JD.flip
            }), !JD && (0, ED.jsx)(bD.e, {
              name: "layer-group"
            })]
          }, DD.key)
        })), (0, ED.jsxs)(tD.e, {
          level: 2,
          className: SD()("PanelDockDragLabel", {
            Left: uD
          }),
          style: {
            left: JD.x - kD.left,
            top: JD.y - kD.top
          },
          children: [FD(iJ[JD.id]), UD && "join" in UD.place && (0, ED.jsx)("div", {
            className: "PanelDockDragNote",
            children: FD(UD.keepsCodeRoom ? "codeEditorPanels:joinsForCode" : "codeEditorPanels:joins", {
              group: FD(iJ[UD.place.join])
            })
          })]
        })]
      })
    }
    var eF = FD(48),
      yF = FD(2088),
      hF = FD(2481);

    function rF(DD, JD) {
      (0, kD.useEffect)((() => {
        if (!DD) return;
        const FD = DD => {
          if ("Escape" === DD.key) {
            if (!(0, yF.A)(JD)) return;
            DD.stopPropagation(), DD.preventDefault(), JD()
          } else FD = DD.code, Object.entries(GD.t).some((DD => {
            let [JD, kD] = DD;
            const sD = eF.h[JD];
            return sD.includes("ui") && !sD.includes("core") && kD.includes(FD)
          })) && !(0, hF.isTextEntry)(DD.target) && DD.preventDefault();
          var FD
        };
        window.addEventListener("keydown", FD, !0);
        const kD = (0, yF.q)(JD);
        return () => {
          window.removeEventListener("keydown", FD, !0), kD()
        }
      }), [DD, JD])
    }

    function GF(DD) {
      const {
        left: JD,
        top: FD,
        width: kD,
        height: sD
      } = DD.getBoundingClientRect();
      return {
        left: JD,
        top: FD,
        width: kD,
        height: sD
      }
    }

    function BF(DD) {
      var JD, FD;
      const kD = GF(DD.querySelector(".CodeEditorCentreRow")),
        sD = {
          main: GF(DD),
          centre: GF(DD.querySelector(".CodeEditorCentre")),
          code: kD,
          codeWidth: kD.width - (null !== (JD = null === (FD = DD.querySelector(".CodeEditorCentreRow > .CodeEditorFileTree")) || void 0 === FD ? void 0 : FD.getBoundingClientRect().width) && void 0 !== JD ? JD : 0),
          docks: {},
          groups: {}
        };
      for (const UD of DD.querySelectorAll("[data-dock]")) sD.docks[UD.dataset.dock] = GF(UD);
      for (const UD of DD.querySelectorAll("[data-group-front]")) sD.groups[UD.dataset.groupFront] = GF(UD);
      return sD
    }

    function LF(DD, JD, FD) {
      const [sD, UD] = (0, kD.useState)(null), xD = (0, kD.useRef)({
        layout: DD,
        shown: JD,
        onDrop: FD
      });
      xD.current = {
        layout: DD,
        shown: JD,
        onDrop: FD
      };
      const dD = (0, kD.useRef)(null),
        uD = (0, kD.useRef)(!1);
      rF(null !== sD, (0, kD.useCallback)((() => {
        var DD;
        null === (DD = dD.current) || void 0 === DD || DD.call(dD)
      }), []));
      const pD = (0, kD.useCallback)(((DD, JD) => {
        if (0 !== JD.button || dD.current) return;
        JD.preventDefault();
        const FD = JD.currentTarget,
          kD = FD.closest(".CodeEditorMainArea"),
          {
            pointerId: sD,
            clientX: pD,
            clientY: zD
          } = JD;
        let jD = null;
        uD.current = !1;
        const tD = JD => {
            if (JD.pointerId === sD) {
              if (!jD) {
                if (Math.hypot(JD.clientX - pD, JD.clientY - zD) < 6) return;
                const {
                  layout: FD,
                  shown: sD
                } = xD.current, UD = BF(kD);
                jD = {
                  id: DD,
                  x: 0,
                  y: 0,
                  main: UD.main,
                  code: UD.code,
                  guides: pF(FD, sD, DD, UD),
                  target: null
                }, uD.current = !0
              }
              JD.preventDefault(), jD = {
                ...jD,
                x: JD.clientX,
                y: JD.clientY,
                target: zF(jD.guides, JD.clientX, JD.clientY)
              }, UD(jD)
            }
          },
          eD = JD => {
            if (JD.pointerId !== sD) return;
            const FD = jD && zF(jD.guides, JD.clientX, JD.clientY);
            rD(), hD(), FD && xD.current.onDrop(DD, FD.place, FD.keepsCodeRoom)
          },
          yD = DD => {
            DD.pointerId === sD && GD()
          },
          hD = () => {
            setTimeout((() => {
              uD.current = !1
            }))
          },
          rD = () => {
            dD.current = null, window.removeEventListener("pointermove", tD), window.removeEventListener("pointerup", eD), window.removeEventListener("lostpointercapture", yD), FD.isConnected && FD.hasPointerCapture(sD) && FD.releasePointerCapture(sD), UD(null)
          },
          GD = () => {
            rD(), uD.current && window.addEventListener("pointerup", hD, {
              once: !0
            })
          };
        dD.current = GD, FD.setPointerCapture(sD), window.addEventListener("pointermove", tD), window.addEventListener("pointerup", eD), window.addEventListener("lostpointercapture", yD)
      }), []);
      return {
        drag: sD,
        press: pD,
        consumeClick: (0, kD.useCallback)((() => uD.current), [])
      }
    }

    function SF() {
      const DD = (0, VJ.n)(bJ.f),
        [JD, FD] = (0, cJ.w)(PJ),
        kD = DD ? EJ : JD,
        sD = vJ(kD, EJ) ? null : () => {
          FD(EJ)
        };
      return {
        narrow: DD,
        layout: kD,
        setLayout: FD,
        reset: sD
      }
    }

    function fF(DD) {
      const {
        layout: JD
      } = SF();
      return function(DD, JD) {
        const FD = gJ(DD, JD);
        return mJ.flatMap((DD => FD[DD].map((DD => DD.active))))
      }(JD, DD)
    }

    function nF(DD) {
      let {
        panels: JD,
        worldExpanded: FD,
        children: sD
      } = DD;
      const {
        t: UD
      } = (0, fD.I)(), {
        narrow: xD,
        layout: dD,
        setLayout: uD
      } = SF(), pD = !xD && !FD, zD = TJ.filter((DD => !1 !== JD[DD])), jD = DD => JD[DD], [tD] = (0, kD.useState)((() => new Map)), eD = (0, kD.useRef)(dD), yD = (0, kD.useRef)(null);
      vJ(eD.current, dD) || (yD.current ??= function(DD) {
        const JD = [],
          FD = document.activeElement;
        let kD = null;
        for (const sD of DD) {
          for (const DD of sD.querySelectorAll("*")) 0 === DD.scrollTop && 0 === DD.scrollLeft || JD.push([DD, DD.scrollTop, DD.scrollLeft]);
          FD instanceof HTMLElement && sD.contains(FD) && (kD = () => FD)
        }
        return () => {
          var DD, FD;
          for (const [kD, sD, UD] of JD) kD.scrollTop = sD, kD.scrollLeft = UD;
          null === (DD = kD) || void 0 === DD || null === (FD = DD()) || void 0 === FD || FD.focus({
            preventScroll: !0
          })
        }
      }(tD.values())), (0, kD.useLayoutEffect)((() => {
        var DD;
        eD.current = dD, null === (DD = yD.current) || void 0 === DD || DD.call(yD), yD.current = null
      }), [dD]);
      const [hD, rD] = (0, kD.useState)(null);
      (0, kD.useEffect)((() => {
        if (!hD) return;
        const DD = setTimeout((() => {
          rD(null)
        }), 5e3);
        return () => {
          clearTimeout(DD)
        }
      }), [hD]);
      const GD = (0, kD.useCallback)(((DD, JD) => {
          rD({
            front: DD,
            content: UD("codeEditorPanels:joinedForCode", {
              panel: UD(iJ[DD]),
              group: UD(iJ[JD])
            })
          })
        }), [UD]),
        BD = (0, kD.useCallback)(((DD, JD, FD) => {
          uD(HJ(PJ.get(), DD, JD)), FD && "join" in JD && GD(DD, JD.join)
        }), [uD, GD]),
        {
          drag: LD,
          press: nD,
          consumeClick: qD
        } = LF(dD, zD, BD),
        ID = (0, kD.useRef)(null);
      ID.current = (DD, JD) => {
        const FD = JD.target;
        pD && FD.closest("[data-panel-drag]") && !FD.closest("button, a, input, textarea, select, label, [role='button'], [data-pad-focusable]") && nD(DD, JD)
      };
      const cD = DD => {
          let JD = tD.get(DD);
          return JD || (JD = document.createElement("div"), JD.className = "CodeEditorPanelHost", JD.addEventListener("pointerdown", (JD => {
            ID.current(DD, JD)
          })), tD.set(DD, JD)), JD
        },
        CD = (DD, JD) => {
          const FD = function(DD, JD, FD, kD) {
            const sD = MJ(DD, FD),
              UD = gJ(DD, JD)[sD],
              xD = kD.groups[FD];
            if (!UD.some((DD => 1 === DD.ids.length && DD.ids[0] === FD)) || !xD) return null;
            const dD = YJ(sD);
            return (UD.length > 1 ? (dD ? xD.height : xD.width) < 160 : dD ? kD.codeWidth < 280 : kD.code.height < 160) ? uF(Object.keys(kD.groups).filter((DD => DD !== FD)), xD, kD) : null
          }(JD, zD, DD, BF(cD(DD).closest(".CodeEditorMainArea")));
          return FD ? (GD(DD, FD), HJ(JD, DD, {
            join: FD
          })) : JD
        },
        ZD = (0, kD.useRef)(null),
        VD = zD.join();
      (0, kD.useLayoutEffect)((() => {
        const DD = ZD.current;
        ZD.current = zD;
        const JD = zD.filter((JD => DD && !DD.includes(JD)));
        if (xD || 0 === JD.length) return;
        const FD = PJ.get(),
          kD = JD.reduce(oJ, FD),
          sD = 1 === JD.length ? CD(JD[0], kD) : kD;
        vJ(sD, FD) || uD(sD)
      }), [VD, xD]);
      const bD = Object.fromEntries(zD.map((DD => [DD, jD(DD).close]))),
        TD = gJ(dD, zD),
        iD = DD => NJ(dD, DD.ids[0]).ids[0],
        mD = function(DD) {
          const JD = JD => DD[JD].flatMap((DD => DD.ids)),
            FD = DD => {
              const FD = JD(DD);
              return FD.length > 0 ? XJ.find((DD => {
                let [JD] = DD;
                return FD.includes(JD)
              }))[1] : "0px"
            },
            kD = JD("left").some((DD => "chat" !== DD));
          return {
            left: FD("left"),
            right: kD ? `min(${FD("right")}, calc(70% - ${FD("left")}))` : FD("right"),
            top: WJ(JD("top")),
            bottom: WJ(JD("bottom"))
          }
        }(TD),
        KD = DD => TD[DD].length > 0 && (0, ED.jsx)(DF, {
          dock: DD,
          groups: TD[DD],
          groupKey: iD,
          size: mD[DD],
          hostFor: cD,
          closers: bD,
          worldExpanded: FD,
          movable: pD,
          onPress: nD,
          consumeClick: qD,
          activate: lJ,
          hint: hD
        });
      return (0, ED.jsxs)(ED.Fragment, {
        children: [KD("left"), (0, ED.jsxs)("div", {
          className: SD()("CodeEditorCentre", {
            HoldsWorld: [...TD.top, ...TD.bottom].some((DD => DD.ids.includes("worldView")))
          }),
          children: [KD("top"), (0, ED.jsx)("div", {
            className: "CodeEditorCentreRow",
            children: sD
          }), KD("bottom")]
        }), KD("right"), LD && (0, ED.jsx)(tF, {
          drag: LD
        }), zD.map((DD => (0, ZJ.createPortal)(jD(DD).content, cD(DD), DD)))]
      })
    }

    function qF(DD) {
      let {
        label: JD,
        hint: FD
      } = DD;
      return (0, ED.jsxs)("span", {
        className: "CodeEditorOptionText",
        children: [(0, ED.jsx)("span", {
          children: JD
        }), (0, ED.jsx)("span", {
          className: "CodeEditorOptionHint",
          children: FD
        })]
      })
    }

    function IF(DD) {
      let {
        label: JD,
        hint: FD,
        checked: kD,
        onChange: sD
      } = DD;
      return (0, ED.jsxs)("label", {
        className: "CodeEditorMoreOptionsRow CodeEditorOptionSwitch",
        children: [(0, ED.jsx)(qF, {
          label: JD,
          hint: FD
        }), (0, ED.jsx)(nJ.d, {
          checked: kD,
          onChange: DD => {
            sD(DD.target.checked)
          }
        })]
      })
    }

    function cF(DD) {
      let {
        setting: JD,
        label: FD,
        hint: kD
      } = DD;
      const [sD, UD] = (0, cJ.w)(JD);
      return (0, ED.jsx)(IF, {
        label: FD,
        hint: kD,
        checked: sD,
        onChange: UD
      })
    }

    function CF() {
      const {
        t: DD
      } = (0, fD.I)(), JD = (0, fJ.e)(), FD = (0, fJ.f)();
      return JD ? (0, ED.jsx)(ED.Fragment, {
        children: ["logs", "errors"].map((kD => {
          var sD;
          const UD = LJ.n[kD],
            xD = JD.state.rules.find((DD => DD.key === UD));
          return xD ? (0, ED.jsx)(IF, {
            label: DD("logs" === kD ? "codeEditorConsole:logsInChat" : "codeEditorConsole:errorsInChat"),
            hint: DD("codeEditorConsole:inChatHint"),
            checked: null !== (sD = FD.get(UD)) && void 0 !== sD ? sD : !0 === xD.value,
            onChange: DD => {
              FD.hold(UD, DD, JD.send({
                type: "setRule",
                key: UD,
                value: DD
              }, `rule:${UD}`))
            }
          }, UD) : null
        }))
      }) : null
    }

    function ZF() {
      const {
        t: DD
      } = (0, fD.I)(), {
        reset: JD
      } = SF();
      return JD ? (0, ED.jsxs)("div", {
        className: "CodeEditorMoreOptionsRow",
        children: [(0, ED.jsx)(qF, {
          label: DD("codeEditorPanels:panelLayout"),
          hint: DD("codeEditorPanels:panelLayoutHint")
        }), (0, ED.jsx)(hD.l, {
          className: "CodeEditorButton",
          onClick: JD,
          children: DD("codeEditorPanels:resetLayout")
        })]
      }) : null
    }

    function VF(DD) {
      let {
        engine: JD,
        onSetEngine: FD,
        aiHints: kD,
        isWorldCode: sD,
        variation: UD
      } = DD;
      const {
        t: xD
      } = (0, fD.I)(), [dD] = (0, cJ.w)(cJ.h), {
        answer: uD,
        hasPlayer: pD
      } = (0, IJ.c)(qJ.h);
      return (0, ED.jsxs)("div", {
        className: "CodeEditorMoreOptions",
        children: [(0, ED.jsx)(DJ.c, {
          children: xD("codeEditor:moreOptions")
        }), JD && (0, ED.jsx)(IF, {
          label: xD("codeEditorEngine:toggle"),
          hint: xD("codeEditorEngine:toggleHint"),
          checked: "ses" === JD,
          onChange: DD => {
            FD(DD ? "ses" : "quickjs")
          }
        }), kD && (0, ED.jsx)(IF, {
          label: xD("codeEditorAiHints:toggle"),
          hint: xD("codeEditorAiHints:toggleHint"),
          checked: kD.shown,
          onChange: kD.setShown
        }), kD && pD && (0, ED.jsx)(IF, {
          label: xD("aiHelperSafetyCheck:toggle"),
          hint: xD("aiHelperSafetyCheck:toggleHint"),
          checked: !0 === uD,
          onChange: CJ.h
        }), kD && cJ.h.canChange && (0, ED.jsx)(IF, {
          label: xD("codeEditorAiKeySafetyCheck:toggle"),
          hint: xD("codeEditorAiKeySafetyCheck:toggleHint"),
          checked: dD,
          onChange: CJ.d
        }), (0, ED.jsx)(cF, {
          setting: cJ.l,
          label: xD("codeEditorConsole:errorNotes"),
          hint: xD("codeEditorConsole:errorNotesHint")
        }), (0, ED.jsx)(cF, {
          setting: cJ.p,
          label: xD("codeEditorConsole:logNotes"),
          hint: xD("codeEditorConsole:logNotesHint")
        }), sD && (0, ED.jsxs)(ED.Fragment, {
          children: [(0, ED.jsx)(cF, {
            setting: cJ.t,
            label: xD("codeEditorWhatRan:toggle"),
            hint: xD("codeEditorWhatRan:toggleHint")
          }), (0, ED.jsx)(CF, {})]
        }), (0, ED.jsx)(ZF, {}), UD && (0, ED.jsxs)("div", {
          className: "CodeEditorMoreOptionsRow",
          children: [(0, ED.jsx)(SJ.g, {
            label: "codeEditor:variationLabel",
            children: (0, ED.jsx)(jJ.b, {
              className: "CodeEditorVariationInput",
              maxLength: 32,
              defaultValue: UD.name,
              onValueChange: UD.setName,
              onEnter: UD.reload
            })
          }), (0, ED.jsx)(hD.F, {
            className: "CodeEditorButton",
            onClick: UD.reload,
            children: xD("codeEditor:reloadAsVariation")
          })]
        })]
      })
    }
    var bF = FD(1761),
      TF = FD(38212),
      iF = FD(38221);

    function mF(DD) {
      let {
        close: JD
      } = DD;
      const {
        t: FD
      } = (0, fD.I)(), kD = [{
        name: FD("codeEditor:welcomeTutorial"),
        tutorial: "welcome"
      }, {
        name: FD("codeEditor:docsOverviewTutorial"),
        tutorial: "docsOverview"
      }, {
        name: FD("codeEditorAiTutorial:tutorialName"),
        tutorial: "aiHelperOverview"
      }];
      return (0, ED.jsxs)("div", {
        className: "PromptGenericPopup CodeEditorTutorialsPopup",
        children: [(0, ED.jsx)(DJ.c, {
          children: FD("codeEditor:tutorialsTitle")
        }), (0, ED.jsx)("div", {
          className: "CodeEditorTutorialsList",
          children: kD.map((DD => (0, ED.jsx)(hD.h, {
            className: "CodeEditorTutorialsListButton",
            onClick: () => {
              JD(), (0, iF.L)(DD.tutorial)
            },
            children: DD.name
          }, DD.tutorial)))
        })]
      })
    }
    var KF = FD(27);

    function EF() {
      const {
        t: DD
      } = (0, fD.I)();
      return (0, ED.jsxs)("div", {
        className: "WinterGameJamDescription",
        children: [(0, ED.jsx)("p", {
          children: DD("winterGameJam:enter")
        }), (0, ED.jsx)("p", {
          children: DD("winterGameJam:prize")
        })]
      })
    }
    const YF = "winterGameJamPopupShown",
      MF = ["welcome", "docsOverview", "aiHelperOverview"];

    function NF(DD) {
      let {
        onExport: JD
      } = DD;
      const {
        t: FD
      } = (0, fD.I)(), sD = (0, kD.useRef)(null), UD = (0, kD.useRef)(JD);
      UD.current = JD;
      const xD = () => {
        KF.h.setItem(YF, !0), sD.current = function(DD) {
          let {
            onPublish: JD
          } = DD;
          return iD.NotificationProvider.showCustomPopup({
            body: DD => (0, ED.jsx)(TD.g, {
              className: "WinterGameJamPopup",
              title: "winterGameJam:title",
              subtitle: (0, ED.jsx)(EF, {}),
              confirm: {
                text: "winterGameJam:publish",
                onClick: () => {
                  DD(), JD()
                }
              }
            }),
            unlockPointerKey: "winterGameJam",
            middleScreenPopupContainerClassName: gD.c
          })
        }({
          onPublish: () => {
            UD.current("Holiday")
          }
        })
      };
      return (0, kD.useEffect)((() => {
        const DD = () => {
          !0 === KF.h.getItem(YF) || MF.some((DD => null !== (0, iF.o)(DD))) || iD.NotificationProvider.hasPopup() || xD()
        };
        let JD = setTimeout(DD, 0);
        const FD = () => {
            clearTimeout(JD), JD = setTimeout(DD, 0)
          },
          kD = (0, iF.M)(FD),
          UD = iD.NotificationProvider.subscribePopupChanges(FD);
        return () => {
          var DD;
          clearTimeout(JD), kD(), UD(), null === (DD = sD.current) || void 0 === DD || DD.tearDownNotification()
        }
      }), []), (0, ED.jsxs)(hD.h, {
        className: "CodeEditorButton WinterGameJamButton",
        ariaLabel: FD("winterGameJam:button"),
        onClick: xD,
        children: [(0, ED.jsx)(bD.e, {
          name: "snowflake"
        }), (0, ED.jsx)("span", {
          className: "WinterGameJamButtonLabel",
          children: FD("winterGameJam:button")
        })]
      })
    }
    var aF = FD(770),
      RF = FD(2677),
      HF = FD(41927),
      oF = FD(5427);
    const gF = (0, kD.forwardRef)((function(DD, JD) {
      let {
        value: FD,
        onChange: kD,
        onSubmit: sD,
        placeholder: UD,
        maxLength: xD,
        rows: dD = 2,
        allowNewLines: uD = !1,
        onKeyDown: pD,
        before: zD
      } = DD;
      const {
        t: jD
      } = (0, fD.I)(), tD = "" !== FD.trim(), eD = () => {
        tD && sD()
      };
      return (0, ED.jsxs)("div", {
        className: "PanelPromptInputRow",
        children: [zD, (0, ED.jsx)("textarea", {
          ref: JD,
          className: "PanelPromptInput",
          value: FD,
          maxLength: xD,
          rows: dD,
          placeholder: UD,
          spellCheck: !1,
          autoComplete: "off",
          onChange: DD => {
            kD(uD ? DD.target.value : DD.target.value.replace(/\r?\n/g, " "))
          },
          onKeyDown: DD => {
            DD.nativeEvent.isComposing || 229 === DD.nativeEvent.keyCode ? DD.stopPropagation() : "Escape" !== DD.key && (DD.stopPropagation(), null === pD || void 0 === pD || pD(DD), DD.defaultPrevented || "Enter" !== DD.key || uD && DD.shiftKey || (DD.preventDefault(), eD()))
          }
        }), (0, ED.jsx)(hD.h, {
          className: "PanelPromptSend",
          disabled: !tD,
          onClick: eD,
          ariaLabel: jD("codeEditorPanels:send"),
          children: (0, ED.jsx)(bD.e, {
            name: "arrow-up"
          })
        })]
      })
    }));

    function vF(DD) {
      let {
        inputRef: JD
      } = DD;
      const {
        t: FD
      } = (0, fD.I)(), {
        messages: sD,
        reportedPlayers: UD,
        channel: xD
      } = (0, oF.t)(), [dD, uD] = (0, kD.useState)(""), pD = (0, kD.useRef)({
        stepsBack: 0,
        text: ""
      });
      return (0, ED.jsxs)("div", {
        className: "CodeEditorChatPanel",
        "data-replay-redact": !0,
        children: [(0, ED.jsx)("div", {
          className: "CodeEditorChatHeader",
          "data-panel-drag": !0,
          children: (0, ED.jsx)("span", {
            className: "CodeEditorChatTitle",
            children: FD("codeEditorChat:title")
          })
        }), 0 === sD.length ? (0, ED.jsx)("div", {
          className: "CodeEditorChatEmpty",
          children: FD("codeEditorChat:empty")
        }) : (0, ED.jsx)("div", {
          className: "ChatMessages CodeEditorChatMessages",
          children: (0, ED.jsx)(HF.c, {
            messages: sD,
            reportedPlayers: UD
          })
        }), (0, ED.jsx)(gF, {
          ref: JD,
          value: dD,
          onChange: uD,
          onSubmit: () => {
            (0, oF.p)(dD), uD(""), pD.current = {
              stepsBack: 0,
              text: ""
            }
          },
          maxLength: VD.fd,
          rows: 1,
          placeholder: xD ? FD("touchOnly" === (0, aF.b)() ? "codeEditorChat:channelPlaceholderTouch" : "codeEditorChat:channelPlaceholder", {
            channel: xD.channelName
          }) : FD("codeEditorChat:placeholder"),
          before: xD && (0, ED.jsx)("button", {
            type: "button",
            className: "CodeEditorChatChannel",
            style: {
              backgroundColor: xD.elementBgColor
            },
            onClick: () => {
              oF.e.selectNextChannel(), JD.current.focus()
            },
            children: (0, ED.jsx)(RF.d, {
              text: xD.elementContent
            })
          }),
          onKeyDown: DD => {
            const JD = dD === pD.current.text;
            if ("ArrowUp" !== DD.key && "ArrowDown" !== DD.key || !JD && "" !== dD) "Tab" === DD.key && !DD.shiftKey && xD && (DD.preventDefault(), oF.e.selectNextChannel());
            else {
              DD.preventDefault();
              const FD = JD ? pD.current.stepsBack : 0;
              pD.current = (0, oF.l)(FD + ("ArrowUp" === DD.key ? 1 : -1)), uD(pD.current.text)
            }
          }
        })]
      })
    }
    var PF = FD(18),
      lF = FD(2679),
      OF = FD(1578);
    class QF {
      constructor(DD, JD, FD) {
        this.measure = DD, this.apply = JD, this.now = FD, this.last = null, this.resizedAt = -1 / 0, this.resizing = !1, this.stretchedAt = null
      }
      get rect() {
        var DD, JD;
        return null !== (DD = null === (JD = this.last) || void 0 === JD ? void 0 : JD.rect) && void 0 !== DD ? DD : null
      }
      sync() {
        const DD = function(DD) {
          const JD = Math.round(DD.left),
            FD = Math.round(DD.top);
          return {
            left: JD,
            top: FD,
            width: Math.round(DD.right) - JD,
            height: Math.round(DD.bottom) - FD
          }
        }(this.measure());
        if (DD.width <= 0 || DD.height <= 0) return;
        const JD = this.now(),
          FD = this.last;
        let kD = {
          width: DD.width,
          height: DD.height
        };
        null === FD || DD.width === FD.rect.width && DD.height === FD.rect.height || (this.resizing = JD - this.resizedAt < 100, this.resizedAt = JD);
        const sD = null !== FD && this.resizing && JD - this.resizedAt < 100 && (DD.width !== FD.bufferSize.width || DD.height !== FD.bufferSize.height);
        sD && (this.stretchedAt ??= JD), sD && JD - this.stretchedAt < 250 ? kD = FD.bufferSize : this.stretchedAt = null;
        const UD = {
          rect: DD,
          bufferSize: kD
        };
        var xD, dD;
        null !== FD && (dD = UD, (xD = FD).rect.left === dD.rect.left && xD.rect.top === dD.rect.top && xD.rect.width === dD.rect.width && xD.rect.height === dD.rect.height && xD.bufferSize.width === dD.bufferSize.width && xD.bufferSize.height === dD.bufferSize.height) || (this.last = UD, this.apply(UD))
      }
      stop() {
        null !== this.last && (this.last = null, this.apply(null))
      }
    }

    function XF(DD) {
      const {
        style: JD
      } = document.documentElement;
      for (const [FD, kD] of [
          ["--worldViewLeft", null === DD || void 0 === DD ? void 0 : DD.left],
          ["--worldViewTop", null === DD || void 0 === DD ? void 0 : DD.top],
          ["--worldViewWidth", null === DD || void 0 === DD ? void 0 : DD.width],
          ["--worldViewHeight", null === DD || void 0 === DD ? void 0 : DD.height]
        ]) void 0 === kD ? JD.removeProperty(FD) : JD.setProperty(FD, `${kD}px`)
    }
    var wF = FD(1564);

    function WF(DD) {
      return (0, wF.w)().some((JD => JD !== DD))
    }

    function AF(DD, JD) {
      return DD.map((DD => JD ? String(DD) : DD.toFixed(1))).join(", ")
    }

    function Dk(DD) {
      let {
        freeCamera: JD,
        picking: FD,
        hovered: sD
      } = DD;
      const {
        t: UD
      } = (0, fD.I)(), xD = (0, kD.useRef)(null), uD = (0, kD.useRef)(null);
      return (0, kD.useEffect)((() => {
        const DD = (DD, JD) => {
            DD.textContent !== JD && (DD.textContent = JD)
          },
          FD = () => {
            const FD = JD ? dD.gameBridge.lookup("freeCameraPos", null) : null;
            DD(xD.current, AF(null !== FD && void 0 !== FD ? FD : dD.gameBridge.lookup("localPos", null), !1));
            const kD = dD.gameBridge.lookup("targetedBlockPos", null);
            DD(uD.current, kD ? AF(kD, !0) : "-")
          };
        return FD(), (0, OF.V)(FD)
      }), [JD]), (0, ED.jsxs)("div", {
        className: "WorldPanelCoordinates",
        children: [(0, ED.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: UD(JD ? "codeEditorWorld:camera" : "codeEditorWorld:position")
        }), (0, ED.jsx)("span", {
          ref: xD
        }), (0, ED.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: UD("codeEditorWorld:lookingAt")
        }), (0, ED.jsx)("span", {
          ref: uD,
          hidden: FD
        }), FD && (0, ED.jsxs)(ED.Fragment, {
          children: [(0, ED.jsx)("span", {
            children: sD ? AF(sD.pos, !0) : "-"
          }), sD && (0, ED.jsx)("span", {
            className: "WorldPanelCoordsName",
            children: sD.name
          })]
        })]
      })
    }
    var Jk = FD(42345),
      Fk = FD(1896);

    function kk(DD) {
      const JD = DD.currentTarget.getBoundingClientRect();
      return {
        x: (DD.clientX - JD.left) / JD.width,
        y: (DD.clientY - JD.top) / JD.height
      }
    }

    function sk(DD) {
      const [JD, FD] = (0, kD.useState)(!1), [sD, UD] = (0, kD.useState)(null), xD = (0, kD.useRef)(null);
      (0, kD.useEffect)((() => {
        if (!JD) return;
        let DD = null,
          FD = null,
          kD = 1 / 0;
        const sD = (0, OF.R)((JD => {
          kD += JD;
          const sD = xD.current;
          if (sD === FD && kD < 100) return;
          FD = sD, kD = 0;
          const uD = sD && dD.gameBridge.lookup("blockAtViewPoint", sD);
          var pD, zD;
          (pD = uD) === (zD = DD) || null !== pD && null !== zD && pD.name === zD.name && (0, Jk.f)(pD.pos, zD.pos) && (0, Jk.f)(pD.normal, zD.normal) || (DD = uD, UD(uD), dD.gameBridge.send("setBlockHighlight", uD))
        }));
        return () => {
          sD(), null !== DD && dD.gameBridge.send("setBlockHighlight", null), UD(null)
        }
      }), [JD]);
      const uD = (0, kD.useCallback)((() => {
        FD(!1)
      }), []);
      rF(JD, uD);
      const pD = kD => {
          if (!JD) return;
          const sD = dD.gameBridge.lookup("blockAtViewPoint", kk(kD));
          null !== sD && (FD(!1), DD(sD.pos))
        },
        zD = JD ? (0, Fk.g)(pD, "pointerup") : null,
        jD = {
          onPointerDown: DD => {
            null === zD || void 0 === zD || zD.onPointerDown(DD)
          },
          onPointerMove: DD => {
            xD.current = kk(DD)
          },
          onPointerLeave: () => {
            xD.current = null
          },
          onPointerUp: null === zD || void 0 === zD ? void 0 : zD.onPointerUp,
          onClick: DD => {
            "pointerType" in DD.nativeEvent && "touch" === DD.nativeEvent.pointerType || pD(DD)
          }
        };
      return {
        picking: JD,
        setPicking: FD,
        hovered: sD,
        slotHandlers: jD
      }
    }

    function Uk(DD) {
      dD.gameBridge.send("setFreeCameraMovesFly", DD)
    }

    function xk(DD) {
      let {
        shown: JD,
        inView: FD,
        setShown: xD,
        canInsertCode: dD,
        unlock: uD
      } = DD;
      const {
        t: zD
      } = (0, fD.I)(), {
        isTouchScreen: jD
      } = (0, PF.p)(["isTouchScreen"]), tD = (0, kD.useRef)(null), eD = (0, kD.useCallback)((() => {
        var DD;
        null === (DD = tD.current.closest(".CodeEditorBg").querySelector(".cm-content")) || void 0 === DD || DD.focus()
      }), []), {
        control: rD,
        take: GD,
        release: BD,
        blocked: LD
      } = function(DD, JD) {
        const [FD, sD] = (0, kD.useState)("none"), xD = (0, kD.useRef)("none"), [dD, uD] = (0, kD.useState)(!1), pD = DD => {
          xD.current = DD, sD(DD)
        }, zD = (0, kD.useCallback)((() => {
          const FD = xD.current;
          "none" !== FD && (pD("none"), (0, wF.A)(JD.request), "mouse" === FD && DD())
        }), [DD, JD]), jD = (0, kD.useCallback)((DD => {
          WF(JD.request) ? uD(!0) : (pD("mouse" === DD && "touchOnly" !== (0, aF.b)() ? "mouse" : "touch"), (0, wF.z)(JD.request))
        }), [JD]);
        return (0, UD.f)("pointerLockUpdate", (DD => {
          DD && "touch" === xD.current && "touchOnly" !== (0, aF.b)() ? pD("mouse") : DD || "mouse" !== xD.current || zD()
        })), (0, kD.useEffect)((() => {
          if (!dD) return;
          const DD = () => {
            WF(JD.request) || uD(!1)
          };
          return DD(), (0, wF.p)(DD)
        }), [dD, JD]), rF("none" !== FD, zD), (0, kD.useEffect)((() => {
          if ("none" === FD) return;
          const DD = DD => {
            (0, hF.isTextEntry)(DD.target) && zD()
          };
          return document.addEventListener("focusin", DD), () => {
            document.removeEventListener("focusin", DD)
          }
        }), [FD, zD]), (0, kD.useEffect)((() => (document.addEventListener("pointerlockerror", zD), () => {
          document.removeEventListener("pointerlockerror", zD)
        })), [zD]), (0, kD.useEffect)((() => () => {
          "none" !== xD.current && JD.wanted() && (0, wF.A)(JD.request)
        }), [JD]), {
          control: FD,
          take: jD,
          release: zD,
          blocked: dD
        }
      }(eD, uD), nD = (0, VJ.n)(bJ.f);
      (0, kD.useEffect)((() => {
        "touch" !== rD || "shown" !== JD || nD ? "none" === rD && "expanded" === JD && xD("shown") : xD("expanded")
      }), [rD, nD]),
      function(DD, JD, FD) {
        const sD = (0, kD.useRef)(JD);
        sD.current = JD;
        const UD = (0, kD.useRef)(null);
        (0, kD.useLayoutEffect)((() => {
          if (!FD) return;
          const JD = new QF((() => DD.current.getBoundingClientRect()), (DD => {
            var JD;
            "none" !== sD.current && XF(null !== (JD = null === DD || void 0 === DD ? void 0 : DD.rect) && void 0 !== JD ? JD : null), (0, OF.ab)().setGameView(DD)
          }), (() => performance.now()));
          UD.current = JD, JD.sync();
          const kD = (0, OF.Q)((() => {
            JD.sync()
          }));
          return () => {
            kD(), PF.e.set({
              worldPanelHud: null
            }), JD.stop(), UD.current = null
          }
        }), [DD, FD]), (0, kD.useLayoutEffect)((() => {
          const DD = UD.current;
          DD && (DD.sync(), XF("none" === JD ? null : DD.rect), PF.e.set({
            worldPanelHud: JD
          }))
        }), [JD, FD])
      }(tD, "touch" === rD ? "touchControls" : "none", FD), (0, kD.useEffect)((() => {
        FD || BD()
      }), [FD, BD]);
      const {
        picking: qD,
        setPicking: ID,
        hovered: cD,
        slotHandlers: {
          onPointerDown: CD,
          ...ZD
        }
      } = sk((DD => {
        sD.h.zj("CodeEditorInsertText", {
          text: `[${DD.join(", ")}]`,
          focus: !jD
        }), (0, bJ.f)() && xD("hidden")
      })), VD = function() {
        const {
          allowed: DD,
          movesFly: JD
        } = (0, pD.l)("freeCamera"), FD = (0, kD.useRef)(JD), sD = (0, kD.useRef)(JD);
        return sD.current !== JD && (sD.current = JD, FD.current = JD), (0, kD.useEffect)((() => () => {
          FD.current && Uk(!1)
        }), []), {
          allowed: DD,
          on: JD,
          toggle: () => {
            FD.current = !JD, Uk(!JD)
          }
        }
      }(), TD = (0, yD.n)("hideCoordinates"), iD = (0, pD.l)("localPlayerAlive"), mD = !iD || LD;
      (0, kD.useEffect)((() => {
        iD || BD()
      }), [iD, BD]), (0, kD.useEffect)((() => {
        !mD && dD && FD || ID(!1)
      }), [mD, dD, FD, ID]);
      const KD = VD.on ? hD.q : hD.h,
        YD = qD ? hD.q : hD.h;
      return (0, ED.jsxs)("div", {
        className: "WorldPanel",
        children: [(0, ED.jsxs)("div", {
          className: "WorldPanelHeader",
          "data-panel-drag": !0,
          children: [(0, ED.jsx)("span", {
            className: "WorldPanelTitle",
            children: zD("codeEditorWorld:title")
          }), "touch" === rD && !nD && (0, ED.jsx)(hD.h, {
            className: "WorldPanelButton",
            onClick: BD,
            children: zD("codeEditorWorld:backToCode")
          }), !mD && VD.allowed && !jD && (0, ED.jsx)(bF.f, {
            tooltipInner: zD("codeEditorWorld:freeCameraTooltip"),
            hoverOnly: !0,
            children: (0, ED.jsx)(KD, {
              className: "WorldPanelButton",
              ariaPressed: VD.on,
              ariaLabel: zD("codeEditorWorld:freeCamera"),
              onClick: VD.toggle,
              children: (0, ED.jsx)(bD.e, {
                name: "video"
              })
            })
          }), !mD && dD && (0, ED.jsx)(bF.f, {
            tooltipInner: zD("codeEditorWorld:pickTooltip"),
            hoverOnly: !0,
            children: (0, ED.jsxs)(YD, {
              className: "WorldPanelButton",
              ariaPressed: qD,
              onClick: () => {
                BD(), ID(!qD)
              },
              children: [(0, ED.jsx)(bD.e, {
                name: "crosshairs"
              }), zD("codeEditorWorld:pick")]
            })
          })]
        }), !TD && (0, ED.jsx)(Dk, {
          freeCamera: VD.on,
          picking: qD,
          hovered: cD
        }), (0, ED.jsxs)("div", {
          ref: tD,
          className: SD()("WorldPanelSlot", {
            TouchControl: "touch" === rD,
            Picking: qD
          }),
          onPointerDown: DD => {
            0 !== DD.button || mD || qD || GD(DD.pointerType), CD(DD)
          },
          ...ZD,
          children: [!mD && !qD && (0, ED.jsx)("div", {
            className: "WorldPanelCrosshair",
            children: "+"
          }), !mD && "touch" !== rD && (0, ED.jsxs)("div", {
            className: "WorldPanelHint",
            children: [qD && zD(jD ? "codeEditorWorld:tapToPick" : "codeEditorWorld:clickToPick"), !qD && "none" === rD && !VD.on && zD(jD ? "codeEditorWorld:tapToPlay" : "codeEditorWorld:clickToPlay"), !qD && "none" === rD && VD.on && zD("codeEditorWorld:clickToFly"), "mouse" === rD && (0, ED.jsxs)(ED.Fragment, {
              children: [(0, ED.jsx)(lF.c, {
                noaAction: "OpenLobbyLeaderboard"
              }), zD("codeEditorWorld:backToCode")]
            })]
          }), mD && (0, ED.jsxs)("div", {
            className: "WorldPanelWaiting",
            children: [(0, ED.jsx)("span", {
              children: zD(iD ? "codeEditorWorld:gameWaiting" : "codeEditorWorld:died")
            }), (0, ED.jsx)(hD.h, {
              onClick: yF.i,
              children: zD("codeEditorWorld:toGame")
            })]
          })]
        })]
      })
    }
    var dk = FD(4850);
    var uk = FD(42351),
      pk = FD(42360);

    function zk(DD) {
      return "notStarted" === DD.verdict || "failed" === DD.verdict || "notRun" === DD.verdict
    }

    function jk(DD, JD) {
      return "pending" === JD.verdict ? DD("codeEditorConsole:blockRunPending", {
        n: JD.id
      }) : "failed" === JD.verdict ? DD("codeEditorConsole:blockRunFailed", {
        n: JD.id
      }) : "notRun" === JD.verdict ? void 0 === JD.reason ? DD("codeEditorConsole:blockRunNotRun", {
        n: JD.id
      }) : DD("codeEditorConsole:blockRunNotRunBecause", {
        n: JD.id,
        reason: JD.reason
      }) : DD("codeEditorConsole:blockRunRan", {
        n: JD.id
      })
    }

    function tk(DD, JD) {
      return "pending" === JD.verdict ? DD("codeEditorConsole:runPending", {
        n: JD.id
      }) : zk(JD) ? DD("failed" === JD.verdict ? "codeEditorConsole:runFailed" : "codeEditorConsole:runNotStarted", {
        n: JD.id
      }) : "unchanged" === JD.verdict ? DD("codeEditorConsole:runUnchanged", {
        n: JD.id
      }) : JD.callbacks.length > 0 ? DD("codeEditorConsole:runRunning", {
        n: JD.id,
        callbacks: JD.callbacks.join(", ")
      }) : DD("codeEditorConsole:runRunningNoCallbacks", {
        n: JD.id
      })
    }
    const ek = (0, kD.memo)((function(DD) {
      let {
        entry: JD,
        goToLine: FD
      } = DD;
      const {
        t: sD
      } = (0, fD.I)(), [UD, xD] = (0, kD.useState)(!1), dD = (0, pk.d)(JD.kind), {
        location: uD
      } = JD;
      return (0, ED.jsxs)("div", {
        className: SD()("ConsoleRow", {
          ConsoleRowError: dD,
          ConsoleRowNotice: "notice" === JD.kind,
          ConsoleRowResult: "result" === JD.kind
        }),
        children: [(0, ED.jsxs)("div", {
          className: "ConsoleRowMain",
          children: [void 0 !== JD.callback && (0, ED.jsx)("span", {
            className: "ConsoleRowCallback",
            children: JD.callback
          }), (0, ED.jsx)("span", {
            className: "ConsoleRowText",
            children: dD ? (0, uk.d)(JD.text, void 0, void 0 === JD.callback).text : JD.text
          }), JD.count > 1 && (0, ED.jsxs)("span", {
            className: "ConsoleRowCount",
            "aria-label": sD("codeEditorConsole:repeats", {
              count: JD.count
            }),
            children: ["\xd7", JD.count]
          }), uD && (0, ED.jsx)("button", {
            type: "button",
            className: "ConsoleRowLine",
            "aria-label": JD.codeBlock ? sD("codeEditorConsole:goToBlockLine", {
              line: uD.line
            }) : sD("codeEditorConsole:goToLine", {
              path: uD.path,
              line: uD.line
            }),
            onClick: () => {
              FD(uD)
            },
            children: JD.codeBlock ? sD("codeEditorConsole:blockLine", {
              line: uD.line
            }) : `${uD.path}:${uD.line}`
          }), dD && (0, ED.jsx)("button", {
            type: "button",
            className: "ConsoleRowDetails",
            "aria-expanded": UD,
            onClick: () => {
              xD(!UD)
            },
            children: sD(UD ? "codeEditorConsole:hideDetails" : "codeEditorConsole:showDetails")
          })]
        }), UD && (0, ED.jsx)("pre", {
          className: "ConsoleRowRaw",
          children: JD.text
        })]
      })
    }));

    function yk(DD) {
      var JD;
      let {
        state: FD,
        filter: sD,
        codeBlock: UD,
        goToLine: xD
      } = DD;
      const {
        t: dD
      } = (0, fD.I)(), uD = (0, kD.useRef)(null), pD = (0, kD.useRef)(!0), zD = (0, kD.useRef)(0);
      (0, kD.useLayoutEffect)((() => {
        const DD = uD.current;
        pD.current && (DD.scrollTop = DD.scrollHeight)
      }), [FD.entries, FD.runs, sD]), (0, kD.useEffect)((() => {
        const DD = uD.current,
          JD = new ResizeObserver((() => {
            pD.current && (DD.scrollTop = DD.scrollHeight)
          }));
        return JD.observe(DD), () => {
          JD.disconnect()
        }
      }), []);
      const jD = new Map;
      for (const kD of FD.entries) {
        if (!(0, pk.c)(kD, sD)) continue;
        const DD = jD.get(kD.runId);
        DD ? DD.push(kD) : jD.set(kD.runId, [kD])
      }
      const tD = DD => (0, ED.jsx)(ek, {
        entry: DD,
        goToLine: xD
      }, DD.id);
      return (0, ED.jsx)("div", {
        className: "ConsoleListView",
        children: (0, ED.jsxs)("div", {
          ref: uD,
          className: "ConsoleList",
          onScroll: DD => {
            const JD = DD.currentTarget,
              FD = JD.scrollTop < zD.current;
            zD.current = JD.scrollTop, pD.current = JD.scrollHeight - JD.scrollTop - JD.clientHeight < 8 || pD.current && !FD
          },
          children: [(null !== (JD = jD.get(0)) && void 0 !== JD ? JD : []).map(tD), FD.runs.map((DD => {
            var JD;
            return (0, ED.jsxs)(kD.Fragment, {
              children: [(0, ED.jsx)("div", {
                className: SD()("ConsoleRunDivider", {
                  ConsoleRunFailed: zk(DD)
                }),
                children: UD ? jk(dD, DD) : tk(dD, DD)
              }), (null !== (JD = jD.get(DD.id)) && void 0 !== JD ? JD : []).map(tD)]
            }, DD.id)
          }))]
        })
      })
    }

    function hk(DD) {
      let {
        store: JD,
        codeBlock: FD,
        run: sD,
        goToLine: UD
      } = DD;
      const {
        t: xD
      } = (0, fD.I)(), dD = function(DD) {
        const [JD, FD] = (0, kD.useState)((() => DD.getState()));
        return (0, kD.useEffect)((() => {
          const JD = DD.subscribe((() => {
            FD(DD.getState())
          }));
          return FD(DD.getState()), JD
        }), [DD]), JD
      }(JD), [uD, pD] = (0, kD.useState)("all"), zD = 0 === dD.entries.length && 0 === dD.runs.length;
      return (0, ED.jsxs)("div", {
        className: "CodeEditorConsolePanel",
        "data-replay-redact": !0,
        children: [(0, ED.jsxs)("div", {
          className: "CodeEditorConsoleHeader",
          "data-panel-drag": !0,
          children: [(0, ED.jsx)("span", {
            className: "CodeEditorConsoleTitle",
            children: xD("codeEditorConsole:title")
          }), sD && (0, ED.jsx)(bF.f, {
            tooltipInner: xD(FD ? "codeEditorConsole:blockRunTooltip" : "codeEditorConsole:runTooltip"),
            hoverOnly: !0,
            children: (0, ED.jsxs)(hD.q, {
              className: "CodeEditorConsoleButton",
              onClick: sD,
              children: [(0, ED.jsx)(bD.e, {
                name: "play"
              }), xD("codeEditorConsole:run")]
            })
          }), (0, ED.jsx)(bF.f, {
            tooltipInner: xD("codeEditorConsole:clearTooltip"),
            hoverOnly: !0,
            children: (0, ED.jsx)(hD.h, {
              className: "CodeEditorConsoleButton",
              ariaLabel: xD("codeEditorConsole:clear"),
              onClick: () => {
                JD.clear()
              },
              children: (0, ED.jsx)(bD.e, {
                name: "trash-can"
              })
            })
          })]
        }), (0, ED.jsx)("div", {
          className: "CodeEditorConsoleFilters",
          children: (0, ED.jsx)(dk.c, {
            options: [{
              value: "all",
              label: xD("codeEditorConsole:filterAll")
            }, {
              value: "errors",
              label: xD("codeEditorConsole:filterErrors")
            }, {
              value: "logs",
              label: xD("codeEditorConsole:filterLogs")
            }],
            value: uD,
            onChange: pD,
            ariaLabel: xD("codeEditorConsole:filterLabel"),
            keepsFocus: !0
          })
        }), zD && (0, ED.jsx)("div", {
          className: "CodeEditorConsoleEmpty",
          children: xD(sD ? FD ? "codeEditorConsole:blockEmpty" : "codeEditorConsole:empty" : "codeEditorConsole:emptyViewOnly")
        }), !zD && (0, ED.jsx)(yk, {
          state: dD,
          filter: uD,
          codeBlock: FD,
          goToLine: UD
        })]
      })
    }
    var rk = FD(42362);

    function Gk(DD) {
      let {
        store: JD,
        codeBlock: FD,
        run: sD,
        goToLine: UD
      } = DD;
      const [xD, dD] = (0, cJ.w)(cJ.i), uD = null !== JD && xD, pD = (0, kD.useCallback)((() => {
        dD(!0), lJ("console")
      }), [dD]), zD = (0, kD.useCallback)((() => {
        dD(!1)
      }), [dD]), jD = (0, kD.useCallback)((() => {
        xD ? zD() : pD()
      }), [xD, zD, pD]);
      (0, kD.useEffect)((() => {
        if (null !== JD) return function(DD, JD, FD) {
          var kD, sD;
          if (!JD) {
            let DD = 0;
            return rk.g.subscribeErrors((JD => {
              let {
                mine: kD,
                runId: sD
              } = JD;
              kD && sD !== DD && !(0, bJ.f)() && (DD = sD, FD())
            }))
          }
          let UD = null !== (kD = null === (sD = DD.getState().runs.at(-1)) || void 0 === sD ? void 0 : sD.id) && void 0 !== kD ? kD : 0;
          return DD.subscribe((() => {
            const JD = DD.getState().runs.at(-1);
            "failed" !== (null === JD || void 0 === JD ? void 0 : JD.verdict) || JD.id === UD || (0, bJ.f)() || (UD = JD.id, FD())
          }))
        }(JD, FD, pD)
      }), [JD, FD, pD]);
      const tD = (0, kD.useCallback)((DD => {
        let {
          path: JD,
          line: FD,
          column: kD
        } = DD;
        UD(JD, FD, void 0 === kD ? void 0 : kD - 1)
      }), [UD]);
      return {
        shown: uD,
        toggle: jD,
        close: zD,
        render: () => JD && (0, ED.jsx)(hk, {
          store: JD,
          codeBlock: FD,
          run: sD,
          goToLine: tD
        })
      }
    }
    var Bk = FD(5432),
      Lk = FD(3331),
      Sk = FD(42382),
      fk = FD(42368),
      nk = FD(42377);

    function qk(DD) {
      return DD.join(",")
    }
    const Ik = {
      entries: [],
      runs: [],
      activity: null
    };
    class ck {
      constructor() {
        this.state = Ik, this.nextRunId = 1, this.merger = new fk.c, this.listeners = new Set, this.getState = () => this.state, this.subscribe = DD => (this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }), this.clear = () => {
          this.merger.forgetRepeats();
          const DD = this.state.runs.at(-1);
          this.setState({
            ...this.state,
            entries: [],
            runs: this.state.runs.filter((JD => JD === DD || (0, pk.h)(JD)))
          })
        }
      }
      startRun(DD) {
        this.merger.forgetRepeats();
        const JD = {
            id: this.nextRunId++,
            startedAt: DD,
            verdict: "pending",
            callbacks: [],
            mine: !0
          },
          FD = [...this.state.runs, JD],
          kD = FD.length > 50 ? FD[0].id : null;
        return this.setState({
          ...this.state,
          runs: null === kD ? FD : FD.slice(1),
          entries: null === kD ? this.state.entries : this.state.entries.filter((DD => DD.runId > kD))
        }), JD
      }
      settle(DD, JD) {
        const FD = this.state.runs.find((JD => {
          let {
            id: FD
          } = JD;
          return FD === DD
        }));
        FD && (0, pk.h)(FD) && this.setState({
          ...this.state,
          runs: this.state.runs.map((DD => DD === FD ? {
            ...DD,
            ...JD
          } : DD))
        })
      }
      addLine(DD, JD, FD) {
        var kD, sD, UD;
        const xD = null === (kD = JD.codeBlock) || void 0 === kD ? void 0 : kD.line,
          dD = void 0 === xD ? JD : {
            ...JD,
            location: {
              path: Sk.c,
              line: xD
            }
          },
          uD = null !== (sD = null === (UD = this.state.runs.at(-1)) || void 0 === UD ? void 0 : UD.id) && void 0 !== sD ? sD : 0,
          {
            entries: pD,
            runs: zD
          } = this.merger.add(this.state.entries, this.state.runs, dD, DD, uD, FD);
        this.setState({
          ...this.state,
          entries: pD,
          runs: zD
        })
      }
      setState(DD) {
        this.state = DD;
        for (const JD of this.listeners) JD()
      }
    }
    const Ck = new class {
      constructor(DD) {
        this.deps = DD, this.blocks = new Map, this.leaveArmed = !1, DD.source.subscribeChat((DD => {
          this.addLine(DD)
        })), DD.source.subscribeRuns((DD => {
          this.settleRun(DD)
        }))
      }
      forBlock(DD) {
        return this.blockAt(DD)
      }
      startRun(DD) {
        const JD = this.blockAt(DD),
          FD = JD.startRun(this.deps.now());
        return this.deps.setTimeout((() => {
          JD.settle(FD.id, {
            verdict: "notRun"
          })
        }), rk.c), FD.id
      }
      blockAt(DD) {
        this.armLeave();
        const JD = qk(DD);
        let FD = this.blocks.get(JD);
        return FD || (FD = new ck, this.blocks.set(JD, FD)), FD
      }
      armLeave() {
        this.leaveArmed || (this.leaveArmed = !0, this.deps.onNextLeave((() => {
          this.leaveArmed = !1, this.blocks.clear()
        })))
      }
      settleRun(DD) {
        var JD;
        null === (JD = this.blocks.get(qk(DD.pos))) || void 0 === JD || JD.settle(DD.runId, {
          verdict: DD.verdict,
          ..."notRun" === DD.verdict && null !== DD.reason ? {
            reason: DD.reason
          } : {}
        })
      }
      addLine(DD) {
        let {
          content: JD,
          worldCodeOutput: FD
        } = DD;
        var kD;
        null !== FD && void 0 !== FD && FD.codeBlock && (null === (kD = this.blocks.get(qk(FD.codeBlock.pos))) || void 0 === kD || kD.addLine((0, Bk.e)(JD), FD, this.deps.now()))
      }
    }({
      source: new nk.d,
      onNextLeave: Lk.e,
      now: Date.now,
      setTimeout: (DD, JD) => {
        window.setTimeout(DD, JD)
      }
    });

    function Zk(DD) {
      let {
        Rj: JD,
        setWorld: FD,
        toggleWorld: kD,
        aiShown: sD,
        closeAi: UD
      } = DD;
      const {
        t: xD
      } = (0, fD.I)(), dD = sD ? "ai" : "hidden" !== JD ? "world" : "code", uD = [{
        value: "code",
        label: xD("codeEditorWorld:codePane")
      }, {
        value: "world",
        label: xD("codeEditorWorld:title")
      }];
      sD && uD.push({
        value: "ai",
        label: xD("codeEditorWorld:aiPane")
      });
      return (0, ED.jsx)("div", {
        className: "CodeEditorPaneSwitch",
        children: (0, ED.jsx)(dk.c, {
          options: uD,
          value: dD,
          onChange: DD => {
            "world" !== DD ? (sD && UD(), FD("hidden")) : "hidden" === JD ? kD() : UD()
          },
          ariaLabel: xD("codeEditorWorld:panes"),
          keepsFocus: !0
        })
      })
    }
    var Vk = FD(38486),
      bk = FD(6271),
      Tk = FD(1324),
      ik = FD(1334),
      mk = FD(38275),
      Kk = FD(38268);
    const Ek = {
        request: wF.e,
        wanted: () => (0, ik.j)(Tk.d.stack())
      },
      Yk = {
        request: wF.g,
        wanted: () => null !== Tk.d.topDialog()
      };
    var Mk = FD(1851),
      Nk = FD(2484);

    function ak() {
      return (0, Mk.m)(), !0
    }

    function Rk(DD, JD) {
      const FD = (0, kD.useRef)(JD);
      FD.current = JD, (0, kD.useEffect)((() => {
        if (!DD) return;
        const JD = DD => {
          (0, hF.isTextEntry)(DD.target) && !(0, Nk.e)(DD) && (0, GD.r)(DD.code) && (DD.stopPropagation(), DD.preventDefault(), function(DD) {
            const JD = FD => {
              FD.code === DD && ("keyup" === FD.type ? (window.removeEventListener("keydown", JD, !0), window.removeEventListener("keyup", JD, !0)) : FD.repeat && FD.stopPropagation())
            };
            window.addEventListener("keydown", JD, !0), window.addEventListener("keyup", JD, !0)
          }(DD.code), FD.current())
        };
        window.addEventListener("keydown", JD, !0);
        const kD = (0, yF.d)(ak);
        return () => {
          window.removeEventListener("keydown", JD, !0), kD()
        }
      }), [DD])
    }
    var Hk = FD(42386),
      gk = FD(1902),
      vk = FD(4144);
    const Pk = (0, kD.lazy)((() => Promise.all([FD.e(368), FD.e(365), FD.e(367), FD.e(364), FD.e(119), FD.e(366), FD.e(135), FD.e(162), FD.e(363)]).then((() => FD(55414))))),
      lk = (0, kD.lazy)((() => Promise.all([FD.e(113), FD.e(115), FD.e(116), FD.e(114), FD.e(370)]).then((() => FD(55599))))),
      Ok = (0, kD.lazy)((() => Promise.all([FD.e(368), FD.e(367), FD.e(119), FD.e(115), FD.e(116), FD.e(114), FD.e(366), FD.e(135), FD.e(117)]).then((() => FD(55601)))));

    function Qk(DD) {
      return dD.gameBridge.query("worldCodeAiChunk", DD)
    }

    function Xk() {
      return dD.gameBridge.query("worldCodeAiGameState", null)
    }

    function wk(DD) {
      const {
        gsUrl: JD,
        gameNameWithVariation: FD,
        lobbyName: kD
      } = uJ();
      return (0, jD.postJsonWithMetricsCookiesAndJsonResponse)(`${JD}/code/get-lobby-code`, zD.cd["get-lobby-code"].toBuffer({
        gameNameWithVariation: FD,
        lobbyName: kD,
        path: DD
      }), {
        retries: 1
      })
    }

    function Wk(DD, JD) {
      void 0 !== DD && JD && (0, gk.reportAnalyticsClick)({
        id: "code_editor.open",
        value: DD
      })
    }
    let Ak = !1;
    const Ds = [],
      Fs = {
        message: "You do not have permission to view the code.",
        type: "warning"
      },
      ks = (0, kD.memo)((function(DD) {
        var JD, FD, LD, mD;
        let {
          show: aD,
          onOpen: HD,
          onClose: oD,
          isLobbyCode: PD
        } = DD;
        const lD = (0, kD.useRef)(""),
          [OD, QD] = (0, kD.useState)(null),
          XD = (0, kD.useRef)(PD),
          [DJ, JJ] = (0, kD.useState)({
            message: null,
            type: null
          }),
          [FJ, kJ] = (0, kD.useState)(""),
          sJ = DJ.message ? DJ : {
            message: FJ,
            type: "warning"
          },
          [UJ, dJ] = (0, kD.useState)(!0),
          [zJ, jJ] = (0, cJ.w)(cJ.n),
          [tJ, eJ] = (0, cJ.w)(cJ.e),
          [yJ, LJ] = (0, kD.useState)(!1),
          [SJ, fJ] = (0, kD.useState)(!1),
          nJ = (0, kD.useRef)(null),
          qJ = (0, kD.useRef)(!1);
        (0, kD.useEffect)((() => {
          var DD;
          SJ && qJ.current && (qJ.current = !1, null === (DD = nJ.current) || void 0 === DD || DD.focus())
        }), [SJ]);
        const IJ = (0, Vk.e)(),
          CJ = (0, kD.useRef)(null),
          ZJ = (0, kD.useRef)(null);
        (0, kD.useEffect)((() => {
          aD && KD.b && (CJ.current = null)
        }), [aD]);
        const {
          worldPanelHud: VJ
        } = (0, PF.p)(["worldPanelHud"]), iJ = (0, Tk.h)(), mJ = DD => {
          !aD || "Bj" === DD && PD && KD.b || (CJ.current = DD, dF.current = !0)
        };
        (0, UD.f)("OpenReportMenu", (() => {
          mJ("Bj")
        })), (0, UD.f)("OpenStoreFromCodeEditor", (() => {
          mJ("store")
        })), (0, kD.useEffect)((() => {
          const DD = CJ.current,
            JD = (0, ik.v)(iJ);
          null === DD || "Bj" === DD && ("makeReport" === JD || "makeDiscordReport" === JD) || "store" === DD && (KD.b ? iJ.some((DD => "page" === DD.kind)) : null !== (0, ik.y)(iJ)) || (CJ.current = null, iJ.every((DD => "pause" === DD.kind)) ? PD ? (ZJ.current = XF.current, sD.h.zj("EditLobbyCode", {
            pos: OD
          })) : sD.h.zj("EditCodeBlock", {
            pos: OD,
            canChangePos: XD.current
          }) : (0, iF.C)())
        }), [iJ, PD, OD]), (0, kD.useEffect)((() => {
          if (aD) return () => {
            ZJ.current = null
          }
        }), [aD]);
        const [KJ, EJ] = function() {
          const [DD, JD] = (0, kD.useState)(Ak);
          return (0, UD.f)("CodeEditorAiHelperShown", (DD => {
            JD(DD)
          })), [DD, (0, kD.useCallback)((DD => {
            Ak = DD, sD.h.zj("CodeEditorAiHelperShown", DD)
          }), [])]
        }(), [YJ, MJ] = (0, kD.useState)(null), [NJ, aJ] = (0, kD.useState)([]), [RJ, HJ] = (0, kD.useState)(0), [oJ, gJ] = (0, kD.useState)(0), [vJ, PJ] = (0, kD.useState)(""), OJ = (0, kD.useRef)(null), [QJ, XJ] = (0, kD.useState)(PD ? Hk.d : null), wJ = PD || null !== OD, WJ = (0, yD.n)("canEditCode"), AJ = (0, yD.n)("canUseDevCreativeItems"), DF = (0, TF.j)("welcome"), JF = (0, TF.j)("docsOverview"), FF = JF ? "docsOverview" : "welcome", kF = null !== JF && void 0 !== JF ? JF : DF, sF = (0, TF.j)("aiHelperOverview"), UF = sF ? "aiHelperOverview" : "welcome", xF = null !== sF && void 0 !== sF ? sF : DF, dF = (0, kD.useRef)(!1), uF = (0, kD.useRef)(!1), pF = (0, kD.useRef)(null), [zF, jF] = (0, kD.useState)(""), [tF, eF] = (0, kD.useState)(!1), [hF, rF] = (0, kD.useState)(null), GF = (0, pD.l)("connectedGame"), BF = PD && WJ && "classic" === GF.gameNameWithVariation && !(0, nD.F)(GF.lobbyName), [LF, SF] = (0, kD.useState)(null), [qF, IF] = (0, kD.useState)({
          [qD.g]: ""
        }), [cF, CF] = (0, kD.useState)(void 0), ZF = `${GF.gameNameWithVariation}/${GF.lobbyName}`;
        (0, kD.useEffect)((() => {
          CF(void 0)
        }), [ZF]);
        const [KF, EF] = (0, kD.useState)({
          assets: {},
          revision: 0
        }), YF = (0, kD.useRef)(KF), MF = (0, kD.useCallback)((DD => {
          var JD;
          DD.revision < YF.current.revision || (YF.current = DD, EF(DD), kJ(DD.startupError ? `Schematics could not load: ${DD.startupError}` : ""), null === (JD = pk.current) || void 0 === JD || JD.onLobbyFilesChanged({
            ...Jk.current,
            ...(0, RD.j)(DD.assets)
          }))
        }), []), [aF, RF] = (0, kD.useState)(qD.g), [HF, oF] = (0, kD.useState)(null), [gF, lF] = (0, kD.useState)(null), OF = (0, kD.useRef)(!1), QF = (0, kD.useRef)(null), XF = (0, kD.useRef)(aF);
        XF.current = aF;
        const wF = (0, kD.useRef)(HF);
        wF.current = HF;
        const WF = HF ? null : hF,
          AF = WF && !WF.engineLocked ? WF.worldCodeEngine : null,
          Dk = (0, kD.useRef)(gF);
        Dk.current = gF;
        const Jk = (0, kD.useRef)(qF);
        Jk.current = qF;
        const Fk = (0, kD.useRef)(null),
          kk = (0, kD.useRef)(null),
          [sk, Uk] = (0, kD.useState)(!1),
          dk = (0, WD.q)(),
          uk = (0, kD.useRef)([]),
          pk = (0, kD.useRef)(null),
          zk = (0, kD.useRef)(null),
          jk = (0, kD.useRef)(null);

        function tk(DD) {
          JJ(DD), clearTimeout(pF.current), pF.current = setTimeout((() => {
            JJ({
              message: null,
              type: null
            })
          }), 3e3)
        }
        const ek = (0, kD.useCallback)((function() {
            let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            OF.current && QF.current && (dD.gameBridge.send("sendCodeCollab", {
              Ps: ID.b.Leave,
              ls: (0, ID.w)(QF.current),
              Hu: !!DD || null
            }), OF.current = !1, QF.current = null), SF(null)
          }), []),
          yk = (0, kD.useCallback)((DD => {
            const JD = {
              kind: "lobby",
              path: DD
            };
            QF.current = JD, RF(DD), lD.current = "", dD.gameBridge.send("sendCodeCollab", {
              Ps: ID.b.Join,
              ls: (0, ID.w)(JD)
            }), OF.current = !0
          }), []),
          hk = (0, kD.useCallback)((DD => {
            var JD;
            const FD = null === (JD = zk.current) || void 0 === JD ? void 0 : JD.collabState;
            return FD && "lobby" === FD.docKey.kind && FD.docKey.path === DD && XF.current === DD ? Promise.resolve({
              doc: FD.doc,
              version: FD.version,
              clientID: FD.clientID,
              docKey: FD.docKey,
              httpConfig: FD.httpConfig
            }) : new Promise(((JD, FD) => {
              const kD = setTimeout((() => {
                  uk.current = uk.current.filter((DD => DD !== sD)), FD(new Error(`Timed out joining ${DD}`))
                }), 15e3),
                sD = FD => {
                  "lobby" === FD.docKey.kind && FD.docKey.path === DD && (clearTimeout(kD), uk.current = uk.current.filter((DD => DD !== sD)), JD(FD))
                };
              uk.current.push(sD), XF.current !== DD ? (ek(!0), yk(DD)) : OF.current || yk(DD)
            }))
          }), [yk, ek]),
          Bk = (0, kD.useCallback)((async function(DD, JD) {
            let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1e4;
            const kD = Date.now();
            let sD = DD in Jk.current;
            for (; sD !== JD;) {
              if (Date.now() - kD > FD) throw new Error(`Timed out waiting for lobby path ${DD} present=${JD}`);
              await (0, AD.I)(50), sD = DD in Jk.current
            }
          }), []),
          Lk = (0, kD.useCallback)((DD => {
            const JD = Jk.current,
              FD = qD.g in JD && qD.j in JD;
            if (!(0, cD.h)(DD) || FD) {
              if (XF.current === DD) {
                var kD;
                const sD = FD && (0, cD.h)(DD) ? DD === qD.g ? qD.j : qD.g : null !== (kD = (0, cD.c)(JD)) && void 0 !== kD ? kD : qD.g;
                kk.current = {
                  fromPath: DD,
                  toPath: sD
                }, RF(sD)
              }
              dD.gameBridge.send("sendCodeCollab", {
                Ps: ID.b.DeleteFile,
                ls: (0, ID.w)({
                  kind: "lobby",
                  path: XF.current
                }),
                ou: DD
              })
            }
          }), []),
          fk = (0, kD.useCallback)((DD => {
            ZJ.current = null, oF(null), lF(null), !PD || DD === XF.current && OF.current || (ek(!0), yk(DD))
          }), [PD, ek, yk]),
          nk = (0, kD.useCallback)(((DD, JD) => {
            const FD = ND.g[DD],
              kD = FD && JD in FD.files ? JD : "index.ts";
            if (DD !== wF.current || kD !== Dk.current) {
              var sD;
              if (DD !== wF.current) null === (sD = pk.current) || void 0 === sD || sD.stopContinuousSync(), ek(!0);
              oF(DD), lF(kD)
            }
          }), [ek]),
          qk = (0, kD.useCallback)((DD => {
            var JD;
            const FD = XF.current,
              kD = Jk.current[FD],
              sD = OF.current && !wF.current && FD in DD && void 0 !== kD ? {
                ...DD,
                [FD]: kD
              } : DD;
            IF(sD);
            const UD = Fk.current;
            if (UD && UD in DD) Fk.current = null, UD !== XF.current && fk(UD);
            else if (!(XF.current in DD) && OF.current && !wF.current) {
              var xD;
              fk(null !== (xD = (0, cD.c)(DD)) && void 0 !== xD ? xD : qD.g)
            }
            null === (JD = pk.current) || void 0 === JD || JD.onLobbyFilesChanged({
              ...sD,
              ...(0, RD.j)(YF.current.assets)
            })
          }), [fk]),
          Ik = (0, kD.useCallback)((() => wk(XF.current).then((async DD => {
            if (!OF.current || !DD.files) return null;
            qk(DD.files);
            const JD = await pJ({
              action: "state"
            });
            return MF(JD), {
              ...DD.files,
              ...(0, RD.j)(JD.assets)
            }
          })).catch((DD => (console.error("[CodeCollab] Failed to fetch lobby files via HTTP", DD), tk({
            message: "Could not refresh the file list",
            type: "warning"
          }), null)))), [qk, MF]),
          ck = () => {
            oD()
          },
          Mk = aD && (0, vk.k)(iJ);
        Rk(Mk, ck), (0, kD.useEffect)((() => {
          if (kJ(""), !aD || !PD) return;
          let DD = !1;
          return YF.current = {
            assets: {},
            revision: 0
          }, EF(YF.current), pJ({
            action: "state"
          }).then((JD => {
            DD || MF(JD)
          })).catch((JD => {
            console.error("Could not load project schematics", JD), DD || kJ("Could not load schematics. Reopen the Code Editor to retry.")
          })), () => {
            DD = !0
          }
        }), [aD, PD, MF]);
        const Nk = (0, kD.useCallback)((function() {
            let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            QF.current && ("lobby" === QF.current.kind && rk.g.startRun(), dD.gameBridge.send("sendCodeCollab", {
              Ps: ID.b.Submit,
              ls: (0, ID.w)(QF.current),
              ...DD ? {
                ws: "keepOpen"
              } : {}
            }))
          }), []),
          gk = function() {
            let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
            "exportButton" === DF && ((0, iF.e)("exportButton"), dF.current = !0), (0, uD.h)(DD), uF.current = !0, ck()
          },
          ks = (0, kD.useCallback)((() => {
            if (!QF.current || "lobby" !== QF.current.kind) return;
            const DD = zF.trim();
            (0, CD.z)(DD) ? (dD.gameBridge.send("sendCodeCollab", {
              Ps: ID.b.ReloadAsVariation,
              ls: (0, ID.w)(QF.current),
              ws: DD
            }), eF(!1)) : tk({
              message: "Variation must be 1-32 characters: A-Z, a-z, 0-9, _, -",
              type: "warning"
            })
          }), [zF]),
          ss = (0, kD.useCallback)((DD => {
            dD.gameBridge.send("sendCodeCollab", {
              Ps: ID.b.SetEngine,
              ls: (0, ID.w)({
                kind: "lobby",
                path: XF.current
              }),
              ws: DD
            })
          }), []),
          Us = (0, kD.useCallback)((DD => {
            if (!wF.current && WJ && (XD.current || PD)) {
              if (PD) {
                var JD;
                const FD = (0, cD.q)(Jk.current, XF.current),
                  kD = (0, ZD.o)(DD, FD);
                return lD.current = kD, IF((DD => ({
                  ...DD,
                  [XF.current]: kD
                }))), void(null === (JD = pk.current) || void 0 === JD || JD.onDocTextChanged(XF.current, kD))
              }
              lD.current = DD, PJ(DD)
            }
          }), [WJ, PD]);
        (0, UD.f)("EditLobbyCode", (DD => {
          var JD;
          let {
            pos: FD,
            source: kD
          } = DD;
          rD.featureFlags.canSeePlayerWrittenText && PD && (ek(), QD(FD), lD.current = "", IF({
            [qD.g]: ""
          }), rF(null), RF(qD.g), oF(null), lF(null), Fk.current = null, kk.current = null, null === (JD = pk.current) || void 0 === JD || JD.stopContinuousSync(), KD.b && (0, ik.l)(Tk.d.stack(), xD.n.WORLD_CODE) || HD(), Wk(kD, KD.b || "lobbyCodeEditor" === (0, ik.v)(Tk.d.stack())), yk(qD.g))
        })), (0, UD.f)("EditCodeBlock", (DD => {
          let {
            pos: JD,
            canChangePos: FD,
            source: kD
          } = DD;
          if (rD.featureFlags.canSeePlayerWrittenText && !PD)
            if (ek(), null !== JD && (JD = [...JD]), QD(JD), XD.current = FD, null !== JD) {
              var sD;
              lD.current = "", PJ(""), HD(), Wk(kD, "codeEditor" === (null === (sD = Tk.d.topDialog()) || void 0 === sD ? void 0 : sD.menu));
              const DD = {
                  kind: "codeBlock",
                  pos: JD
                },
                UD = (0, ID.w)(DD);
              OJ.current !== UD && (OJ.current = UD, aJ([]), gJ(RJ)), XJ((0, Hk.c)(UD, [JD[0], JD[1], JD[2]], !!FD)), QF.current = DD, dD.gameBridge.send("sendCodeCollab", {
                Ps: ID.b.Join,
                ls: (0, ID.w)(DD)
              }), OF.current = !0
            } else aD && oD()
        })), (0, UD.f)("codeCollabRejoin", (DD => {
          const JD = QF.current ? (0, ID.w)(QF.current) : null;
          JD && DD.docKey === JD && (lD.current = DD.doc, PD || PJ(DD.doc), SF((JD => JD ? {
            ...JD,
            doc: DD.doc,
            version: DD.version,
            clientID: (0, MD.e)()
          } : JD)))
        })), (0, UD.f)("codeCollab", (DD => {
          var JD;
          const FD = QF.current ? (0, ID.w)(QF.current) : null;
          if (DD.type === ID.c.LobbyFilesChanged && PD) {
            if ("string" !== typeof DD.files) return void Ik();
            try {
              qk(JSON.parse(DD.files))
            } catch (uD) {
              console.error("[CodeCollab] Failed to parse lobby files", uD), Ik()
            }
            return
          }
          if (DD.type === ID.c.EngineSettings && PD) return void rF(rJ(DD.engineSettings));
          const kD = DD.type === ID.c.Joined ? (0, ID.h)(DD.docKey) : null,
            UD = PD && "lobby" === (null === (JD = QF.current) || void 0 === JD ? void 0 : JD.kind) && (0, cD.h)(QF.current.path) && "lobby" === (null === kD || void 0 === kD ? void 0 : kD.kind) && (0, cD.h)(kD.path);
          if (!FD || DD.docKey === FD || UD)
            if (DD.type !== ID.c.ForceClose) {
              if (aD)
                if (DD.type === ID.c.Joined) {
                  var xD;
                  const pD = JSON.parse(DD.peers),
                    tD = DD.existingCursors ? JSON.parse(DD.existingCursors) : [],
                    eD = (0, MD.e)(),
                    yD = uJ(),
                    {
                      gsUrl: hD,
                      gameNameWithVariation: rD,
                      lobbyName: GD
                    } = yD,
                    BD = null !== (xD = (0, ID.h)(DD.docKey)) && void 0 !== xD ? xD : QF.current;
                  BD && (QF.current = BD, "lobby" === BD.kind && (RF(BD.path), XF.current = BD.path));
                  const LD = BD || (PD ? {
                    kind: "lobby",
                    path: XF.current
                  } : {
                    kind: "codeBlock",
                    pos: OD
                  });

                  function SD(JD) {
                    var FD, kD;
                    if (JD.schematicId && CF(JD.schematicId), !OF.current) return;
                    const sD = null !== (FD = JD.code) && void 0 !== FD ? FD : "",
                      UD = null !== (kD = JD.collabVersion) && void 0 !== kD ? kD : 0;
                    lD.current = sD, PD || PJ(sD), PD && JD.files ? IF(JD.files) : PD && IF((DD => ({
                      ...DD,
                      [XF.current]: sD
                    })));
                    const xD = {
                      doc: sD,
                      version: UD,
                      clientID: eD,
                      docKey: LD,
                      peers: pD,
                      editorCount: DD.editorCount,
                      existingCursors: tD,
                      httpConfig: yD
                    };
                    if (SF(xD), "lobby" === LD.kind) {
                      var dD;
                      const DD = {
                        doc: sD,
                        version: UD,
                        clientID: eD,
                        docKey: LD,
                        httpConfig: yD
                      };
                      for (const JD of [...uk.current]) JD(DD);
                      null === (dD = pk.current) || void 0 === dD || dD.startWhenReady()
                    }
                    JD.canSeeCode ? (clearTimeout(pF.current), JJ({
                      message: null,
                      type: null
                    })) : function(DD) {
                      clearTimeout(pF.current), JJ(DD)
                    }(Fs);
                    const uD = ZJ.current;
                    ZJ.current = null, PD && uD && JD.files && uD in JD.files && uD !== XF.current && fk(uD)
                  }
                  PD ? wk(XF.current).then(SD).catch((DD => {
                    console.error("[CodeCollab] Failed to fetch lobby code via HTTP", DD), ek()
                  })) : (0, jD.postJsonWithMetricsCookiesAndJsonResponse)(`${hD}/code/get-code-block`, zD.cd["get-code-block"].toBuffer({
                    gameNameWithVariation: rD,
                    lobbyName: GD,
                    pos: OD
                  }), {
                    retries: 1
                  }).then(SD).catch((DD => {
                    console.error("[CodeCollab] Failed to fetch code block via HTTP", DD), ek()
                  }))
                } else if (DD.type === ID.c.Presence) {
                if (!FD) return;
                const fD = JSON.parse(DD.peers);
                SF((JD => JD ? {
                  ...JD,
                  peers: fD,
                  editorCount: DD.editorCount
                } : JD))
              }
            } else {
              var dD;
              if (!FD) return;
              aD && PD && "keptOpen" === DD.updates && sD.h.zj("CodeEditorKeepEdits");
              const nD = QF.current;
              OF.current = !1, QF.current = null, SF(null);
              if (!PD || "close" === DD.updates) return (0, bk.l)(), void(aD && oD());
              if (!aD) return;
              const CD = Jk.current,
                ZD = kk.current;
              kk.current = null;
              const VD = "lobby" === (null === nD || void 0 === nD ? void 0 : nD.kind) && nD.path === (null === ZD || void 0 === ZD ? void 0 : ZD.fromPath),
                bD = ZD && (VD || ZD.toPath in CD || (0, cD.h)(ZD.toPath)) ? ZD.toPath : XF.current in CD ? XF.current : null !== (dD = (0, cD.c)(CD)) && void 0 !== dD ? dD : qD.g;
              yk(bD)
            }
        })), (0, UD.f)("WorldLinkedSchematic", (DD => {
          CF(DD)
        })), (0, UD.f)("refetchCode", (() => {
          rD.featureFlags.canSeePlayerWrittenText && aD && OF.current && (WJ || (ek(), PD ? sD.h.zj("EditLobbyCode", {
            pos: OD
          }) : sD.h.zj("EditCodeBlock", {
            pos: OD,
            canChangePos: XD.current
          })))
        }));
        const xs = (0, kD.useCallback)((() => {
            aD && (LJ(!1), window.open("/docs", "_blank", "popup=yes,width=1200,height=800"))
          }), [aD]),
          ds = (0, kD.useCallback)((() => {
            LJ(!1)
          }), []);
        (0, kD.useEffect)((() => {
          aD && WJ && ("docsButton" === kF && yJ ? (0, iF.e)("docsButton") : kF && iF.i.includes(kF) && !yJ && (LJ(!0), EJ(!1)))
        }), [aD, WJ, kF, yJ, EJ]);
        const us = (0, kD.useCallback)((() => {
          EJ(!1)
        }), [EJ]);
        (0, kD.useEffect)((() => {
          aD && WJ && wJ && ("aiHelperButton" === xF && KJ ? (0, iF.e)("aiHelperButton") : xF && iF.d.includes(xF) && !KJ && (EJ(!0), LJ(!1)))
        }), [aD, WJ, wJ, xF, KJ, EJ]), (0, kD.useEffect)((() => {
          if (!Mk || !WJ) return;
          const DD = PD ? "worldCode" : "codeBlock";
          return (0, iF.G)(DD, !0), () => {
            (0, iF.G)(DD, !1)
          }
        }), [Mk, WJ, PD]), (0, kD.useEffect)((() => {
          if (aD) return () => {
            dF.current ? dF.current = !1 : (0, iF.C)()
          }
        }), [aD]), (0, kD.useEffect)((() => {
          (0, iF.I)("exportButton", !!AJ)
        }), [AJ]);
        const {
          t: ps
        } = (0, fD.I)(), zs = !KJ && RJ > oJ, ts = zs ? hD.S : hD.F, es = (0, kD.useCallback)(((DD, JD, FD) => {
          sD.h.zj("CodeEditorGoToLine", {
            path: DD,
            line: JD,
            column: FD
          }), PD && fk(DD)
        }), [PD, fk]), ys = (0, kD.useMemo)((() => PD ? rk.g : OD && Ck.forBlock(OD)), [PD, OD]), hs = (0, kD.useCallback)((() => {
          const DD = QF.current;
          "codeBlock" === (null === DD || void 0 === DD ? void 0 : DD.kind) ? sD.h.zj("codeCollabRun", {
            docKey: (0, ID.w)(DD),
            runId: Ck.startRun(DD.pos)
          }): Nk(!0)
        }), [Nk]), rs = !!WJ && (PD || !!XD.current), Gs = Gk({
          store: ys,
          codeBlock: !PD,
          run: rs ? hs : null,
          goToLine: es
        }), Bs = (0, kD.useCallback)((DD => {
          jk.current = DD
        }), []), Ls = function(DD, JD) {
          const [FD, sD] = (0, kD.useState)(null);
          return (0, kD.useEffect)((() => {
            if (!JD) return void sD(null);
            let FD = !1;
            return wD(DD).then((DD => {
              FD || sD(DD)
            }), (DD => {
              console.error("[CodeEditor] could not collect the imported plugins", DD), FD || sD(null)
            })), () => {
              FD = !0
            }
          }), [DD, JD]), FD
        }(qF, aD);
        (0, kD.useEffect)((() => {
          Ls && HF && !Ls.includes(HF) && (oF(null), lF(null), PD && !OF.current && yk(XF.current))
        }), [HF, Ls, PD, yk]), zk.current = {
          collabState: LF,
          ensureJoinedPath: hk,
          waitForLobbyPath: Bk,
          pullLobbyFiles: Ik,
          t: ps,
          canEditCode: !!WJ
        }, pk.current || (pk.current = new xJ({
          getLobbyFiles: () => ({
            ...Jk.current,
            ...(0, RD.j)(YF.current.assets)
          }),
          deleteSchematic: async DD => {
            const JD = await pJ({
              action: "remove",
              path: DD,
              expectedRevision: YF.current.revision
            });
            MF(JD)
          },
          getActivePath: () => XF.current,
          getCollabSnapshot: () => {
            var DD;
            if (wF.current) return null;
            const JD = null === (DD = zk.current) || void 0 === DD ? void 0 : DD.collabState;
            return JD ? {
              doc: JD.doc,
              version: JD.version,
              clientID: JD.clientID,
              docKey: JD.docKey,
              httpConfig: JD.httpConfig
            } : null
          },
          replaceActiveDoc: (DD, JD) => {
            var FD, kD;
            return null !== (FD = null === (kD = jk.current) || void 0 === kD ? void 0 : kD.call(jk, DD, JD)) && void 0 !== FD && FD
          },
          ensureJoined: DD => zk.current.ensureJoinedPath(DD),
          createFile: (DD, JD) => {
            !1 !== (null === JD || void 0 === JD ? void 0 : JD.focus) && (Fk.current = DD), dD.gameBridge.send("sendCodeCollab", {
              Ps: ID.b.CreateFile,
              ls: (0, ID.w)({
                kind: "lobby",
                path: XF.current
              }),
              ou: DD
            })
          },
          renameFile: (DD, JD) => {
            const FD = (0, ID.w)({
              kind: "lobby",
              path: XF.current
            });
            XF.current === DD && (kk.current = {
              fromPath: DD,
              toPath: JD
            }, RF(JD)), dD.gameBridge.send("sendCodeCollab", {
              Ps: ID.b.RenameFile,
              ls: FD,
              ou: DD,
              gu: JD
            })
          },
          deleteFile: DD => {
            Lk(DD)
          },
          waitForLobbyPath: (DD, JD, FD) => zk.current.waitForLobbyPath(DD, JD, FD),
          pullLobbyFiles: () => zk.current.pullLobbyFiles(),
          setMessage: (DD, JD) => {
            tk({
              message: DD,
              type: JD
            })
          },
          onUnlinked: () => {
            Uk(!1)
          },
          t: DD => zk.current.t(DD),
          canEditCode: () => zk.current.canEditCode,
          getStorageKey: () => {
            const {
              gameNameWithVariation: DD,
              lobbyName: JD
            } = dD.gameBridge.latest("connectedGame");
            return (0, WD.e)(DD, JD)
          }
        }));
        const Ss = (0, kD.useCallback)((async DD => {
            const JD = pk.current;
            if (!JD) return !1;
            try {
              return await JD.writeLobbyFiles(DD)
            } catch (FD) {
              return console.error("World Code AI: couldn't write the change", FD), !1
            }
          }), []),
          fs = (0, kD.useCallback)((async DD => {
            var JD, FD;
            const kD = null === (JD = DD.find((DD => DD.path === Sk.c))) || void 0 === JD ? void 0 : JD.text,
              sD = QF.current;
            return void 0 !== kD && "codeBlock" === (null === sD || void 0 === sD ? void 0 : sD.kind) && (!(null === (FD = jk.current) || void 0 === FD || !FD.call(jk, (0, ID.w)(sD), kD)) && (lD.current = kD, PJ(kD), !0))
          }), []),
          ns = (0, kD.useCallback)((async () => {
            try {
              var DD, JD;
              const FD = await wk(qD.g);
              return !1 === FD.canSeeCode ? null : null !== (DD = FD.files) && void 0 !== DD ? DD : {
                [qD.g]: null !== (JD = FD.code) && void 0 !== JD ? JD : ""
              }
            } catch (FD) {
              return console.error("World Code AI: couldn't read World Code for a code block", FD), null
            }
          }), []),
          qs = (0, kD.useMemo)((() => ({
            [Sk.c]: vJ
          })), [vJ]),
          Is = (0, kD.useCallback)(((DD, JD) => {
            sD.h.zj("CodeEditorGoToLine", {
              path: Sk.c,
              line: JD
            })
          }), []);
        (0, kD.useEffect)((() => {
          KJ && aD && gJ(RJ)
        }), [KJ, aD, RJ]);
        const cs = (0, kD.useCallback)((() => {
            var DD, JD;
            Nk();
            const FD = (0, rD.isTouchscreen)() ? "open World Code again" : `press ${null!==(DD=null===(JD=GD.t.OpenCodeEditor)||void 0===JD?void 0:JD[0])&&void 0!==DD?DD:"F8"}`,
              kD = PD ? `\ud83e\udd16 Try out your change, then ${FD} to tell the AI Helper how it went.` : "\ud83e\udd16 Click the code block to try your change, then open it again to tell the AI Helper how it went.";
            sD.h.zj("chat", {
              content: [{
                str: kD,
                style: {
                  color: VD.F.cyanUiText
                }
              }]
            })
          }), [Nk, PD]),
          Cs = (0, kD.useCallback)((DD => {
            const JD = OD,
              FD = XD.current;
            PD || !JD || dD.gameBridge.lookup("codeBlockClickable", JD) ? (0, bk.m)(DD, {
              submit: () => {
                Nk(), sD.h.zj("chat", {
                  content: [{
                    str: "\ud83e\udd16 Testing your change. The AI Helper comes back in a moment.",
                    style: {
                      color: VD.F.cyanUiText
                    }
                  }]
                }), !PD && JD && setTimeout((() => {
                  dD.gameBridge.send("clickCodeBlock", JD)
                }), 1e3)
              },
              reopen: () => {
                (0, yF.t)() || (PD ? sD.h.zj("EditLobbyCode", {
                  pos: JD
                }) : sD.h.zj("EditCodeBlock", {
                  pos: JD,
                  canChangePos: FD
                }))
              }
            }) : cs()
          }), [Nk, PD, OD, cs]),
          Zs = (0, kD.useCallback)((() => {
            EJ(!1)
          }), [EJ]),
          Vs = (0, kD.useRef)(ck);
        Vs.current = ck;
        const bs = (0, kD.useCallback)((function(DD) {
            let JD = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            sD.h.zj("WorldCodeAiDraft", {
              text: DD,
              send: JD
            }), KD.b || Vs.current(), sD.h.zj("EditLobbyCode", {
              pos: OD
            })
          }), [OD]),
          Ts = (0, kD.useCallback)((DD => {
            (!KD.b || DD.codeBlock && !PD) && Vs.current(), DD.codeBlock ? sD.h.zj("EditCodeBlock", {
              pos: [...DD.pos],
              canChangePos: DD.canChangePos
            }) : sD.h.zj("EditLobbyCode", {
              pos: OD
            })
          }), [OD, PD]);
        (0, UD.f)("WorldCodeAiDraft", (DD => {
          PD && (MJ(DD), EJ(!0))
        }));
        const is = !!WJ && !!kF && iF.i.includes(kF),
          ms = !!WJ && !!xF && iF.d.includes(xF);
        (0, kD.useEffect)((() => {
          aD && KJ && wJ && !is && LJ(!1)
        }), [aD, KJ, wJ, is]);
        const Ks = (0, kD.useCallback)((() => {
            EJ(!1), LJ(!1)
          }), [EJ]),
          {
            Rj: Es,
            setWorld: Ys,
            toggleWorld: Ms
          } = function(DD) {
            let {
              showAi: JD,
              showDocs: FD,
              showChat: sD,
              showConsole: UD,
              hideOtherRightPanels: xD
            } = DD;
            const [dD, uD] = (0, kD.useState)("hidden"), pD = (0, kD.useRef)(null), zD = (0, kD.useCallback)((() => {
              pD.current = null, uD((DD => "hidden" === DD ? DD : (0, bJ.f)() ? "hidden" : "shown"))
            }), []);
            (0, kD.useEffect)((() => {
              (JD || FD) && zD()
            }), [JD, FD, zD]), (0, kD.useEffect)((() => {
              sD && zD()
            }), [sD, zD]), (0, kD.useEffect)((() => {
              UD && zD()
            }), [UD, zD]);
            const jD = "hidden" !== dD && (0, bJ.f)();
            (0, kD.useLayoutEffect)((() => {
              if (jD) {
                const DD = document.activeElement;
                DD instanceof HTMLElement && DD.closest(".cm-content") && (pD.current = DD, DD.blur())
              } else {
                var DD;
                null === (DD = pD.current) || void 0 === DD || DD.focus(), pD.current = null
              }
            }), [jD]);
            const tD = (0, kD.useCallback)((() => {
              "hidden" === dD ? (uD("shown"), (0, bJ.f)() && xD()) : uD("hidden")
            }), [dD, xD]);
            return {
              Rj: dD,
              setWorld: uD,
              toggleWorld: tD
            }
          }({
            showAi: KJ,
            showDocs: yJ,
            showChat: SJ,
            showConsole: Gs.shown,
            hideOtherRightPanels: Ks
          }),
          Ns = (0, kD.useCallback)((() => {
            Ys("hidden")
          }), [Ys]),
          as = (0, kD.useCallback)((() => {
            fJ(!1)
          }), []),
          Rs = KJ && null !== QJ && wJ,
          Hs = (0, kD.useCallback)((() => {
            MJ(null)
          }), []),
          [os, gs] = (0, kD.useState)(null);
        (0, UD.f)("WorldCodeAiSelection", (DD => {
          aD && (gs(DD), EJ(!0), LJ(!1))
        }));
        const vs = (0, kD.useCallback)((() => {
          gs(null)
        }), []);
        (0, kD.useEffect)((() => rk.g.subscribeErrors((DD => {
          let {
            text: JD
          } = DD;
          (PD || null !== OJ.current) && (aJ((DD => [...DD, JD].slice(-10))), HJ((DD => DD + 1)), (0, bk.h)(JD))
        }))), [PD]), (0, kD.useEffect)((() => {
          if (!aD || !PD || !dk) return;
          let DD = !1;
          return (async (JD, FD) => {
            const kD = await (null === (JD = pk.current) || void 0 === JD ? void 0 : JD.tryRestoreHandle());
            !DD && kD && (Uk(!0), null === (FD = pk.current) || void 0 === FD || FD.startWhenReady())
          })(), () => {
            DD = !0
          }
        }), [aD, PD, dk]), (0, kD.useEffect)((() => {
          var DD;
          aD || (null === (DD = pk.current) || void 0 === DD || DD.stopContinuousSync(), ek(!1), uF.current && (uF.current = !1, dD.gameBridge.send("sendChatMessage", {
            au: "//export",
            channelName: null
          })))
        }), [aD, ek]);
        const Ps = (0, kD.useCallback)((async () => {
            if (dk && pk.current) try {
              if (!await pk.current.linkFolder()) return;
              Uk(!0), await pk.current.startWhenReady()
            } catch (DD) {
              console.error("[WorldCodeDirectorySync] Link failed", DD), tk({
                message: ps("codeEditor:directorySyncError"),
                type: "warning"
              })
            }
          }), [dk, ps]),
          ls = (0, kD.useCallback)((async () => {
            pk.current && await pk.current.unlinkFolder()
          }), []),
          Os = (0, kD.useCallback)((() => {
            dk ? sk ? ls() : Ps() : iD.NotificationProvider.showAlertPopup({
              title: "codeEditor:directorySyncUnsupported",
              subtitle: "codeEditor:directorySyncUnsupportedBody",
              confirmText: "general:ok",
              middleScreenPopupContainerClassName: gD.c
            })
          }), [dk, sk, Ps, ls]),
          Qs = {
            chat: SJ && IJ,
            console: Gs.shown,
            worldView: "hidden" !== Es,
            docs: yJ,
            ai: Rs
          },
          Xs = fF(TJ.filter((DD => Qs[DD]))),
          ws = DD => Xs.includes(DD),
          Ws = ws("worldView") && !(PD && KD.b && null !== (0, ik.E)(iJ)),
          As = DD => Qs[DD] && !ws(DD),
          DU = (DD, JD) => () => {
            As(DD) ? lJ(DD) : JD()
          },
          JU = is && As("docs") ? "docs" : ms && As("ai") && "ai";
        (0, kD.useEffect)((() => {
          JU && lJ(JU)
        }), [JU]);
        const FU = (0, ED.jsx)(xk, {
            shown: Es,
            inView: Ws,
            setShown: Ys,
            canInsertCode: !!WJ && !HF,
            unlock: PD && KD.b ? Ek : Yk
          }),
          kU = (0, ED.jsx)(kD.Suspense, {
            fallback: (0, ED.jsx)("div", {
              className: "DocsPanel",
              children: (0, ED.jsx)(BD.c, {})
            }),
            children: (0, ED.jsx)(lk, {
              popOutDocs: xs,
              hideDocs: ds,
              tutorialEnabled: !!WJ
            })
          }),
          sU = Rs && (0, ED.jsx)(kD.Suspense, {
            fallback: (0, ED.jsx)("div", {
              className: "CodeEditorPanelLoading",
              children: (0, ED.jsx)(BD.c, {})
            }),
            children: (0, ED.jsx)(Ok, {
              target: QJ,
              chatKey: `${GF.gameNameWithVariation}/${GF.lobbyName}/aiHelper`,
              historyKey: `${GF.gameNameWithVariation}/${GF.lobbyName}/${QJ.key}`,
              schematicId: cF,
              files: QJ.codeBlock ? qs : qF,
              activePath: QJ.codeBlock ? Sk.c : aF,
              canEdit: !!WJ && (QJ.codeBlock ? !!XD.current : !HF),
              isLoaded: null !== LF,
              errors: NJ,
              errorCount: RJ,
              applyFiles: QJ.codeBlock ? fs : Ss,
              submit: cs,
              testRun: Cs,
              close: Zs,
              goToLine: QJ.codeBlock ? Is : es,
              openWorldCode: QJ.codeBlock ? bs : void 0,
              readWorldCode: QJ.codeBlock ? ns : void 0,
              viewChunk: Qk,
              viewGameState: Xk,
              openTarget: WJ ? Ts : void 0,
              draft: YJ,
              onDraftUsed: Hs,
              selection: os,
              onSelectionUsed: vs
            }, QJ.key)
          }),
          UU = PD && "hidden" !== Es,
          xU = {
            CodeEditorLight: zJ,
            WorldShown: Ws,
            WorldTouchControl: "touchControls" === VJ,
            ButtonsWrapUpright: KD.b
          },
          dU = (0, ED.jsxs)(ED.Fragment, {
            children: [(0, ED.jsx)(bF.f, {
              tooltipInner: ps(AJ ? "codeEditor:exportTooltip" : "codeEditor:exportOwnerOnly"),
              delayShow: AJ ? void 0 : 0,
              hideTooltip: "exportButton" === DF,
              children: (0, ED.jsx)(TF.f, {
                tutorial: "welcome",
                step: "exportButton",
                text: ps("codeEditor:tutorialExport"),
                enabled: !!WJ,
                children: (0, ED.jsx)(hD.q, {
                  className: "CodeEditorButton",
                  disabled: !AJ,
                  onClick: () => {
                    gk()
                  },
                  padDestructive: !0,
                  children: ps("codeEditor:exportWorld")
                })
              })
            }), AJ && Date.now() < Date.UTC(2027, 0, 1) && (0, ED.jsx)(NF, {
              onExport: gk
            }), (0, ED.jsx)(Zk, {
              Rj: Es,
              setWorld: Ys,
              toggleWorld: Ms,
              aiShown: Rs,
              closeAi: Zs
            })]
          }),
          uU = WJ && (0, ED.jsx)(bF.f, {
            tooltipInner: ps("codeEditor:helpTooltip"),
            hideTooltip: "helpButton" === DF,
            children: (0, ED.jsx)(TF.f, {
              tutorial: "welcome",
              step: "helpButton",
              text: ps("codeEditor:tutorialHelpButton"),
              placement: "bottom",
              children: (0, ED.jsx)(hD.h, {
                className: "CodeEditorHelpButton",
                ariaLabel: ps("codeEditor:helpTooltip"),
                onClick: () => {
                  (0, iF.e)("helpButton"), iD.NotificationProvider.showCustomPopup({
                    body: DD => (0, ED.jsx)(mF, {
                      close: DD
                    }),
                    unlockPointerKey: "codeEditorTutorials",
                    middleScreenPopupContainerClassName: gD.c
                  })
                },
                children: (0, ED.jsx)("div", {
                  className: "CodeEditorHelpButtonInner",
                  children: (0, ED.jsx)(bD.e, {
                    name: "circle-question"
                  })
                })
              })
            })
          }),
          pU = (0, ED.jsxs)(ED.Fragment, {
            children: [(0, ED.jsx)(TF.c, {
              tutorial: "welcome",
              step: "codeBlockIntro",
              text: ps("codeEditor:tutorialCodeBlockIntro"),
              enabled: !!WJ && !PD
            }), (0, ED.jsx)(TF.c, {
              tutorial: "welcome",
              step: "worldCodeIntro",
              text: (0, ED.jsxs)(ED.Fragment, {
                children: [(0, ED.jsx)("p", {
                  children: ps("codeEditor:tutorialWorldCodeWelcome")
                }), (0, ED.jsxs)("ul", {
                  className: "TutorialStepList",
                  children: [(0, ED.jsx)("li", {
                    children: ps("codeEditor:tutorialWorldCodeUseSetUp")
                  }), (0, ED.jsx)("li", {
                    children: ps("codeEditor:tutorialWorldCodeUseReact")
                  }), (0, ED.jsx)("li", {
                    children: ps("codeEditor:tutorialWorldCodeUseRun")
                  })]
                })]
              }),
              enabled: !!WJ && PD
            }), (0, ED.jsx)(YD, {
              peers: null !== (JD = null === LF || void 0 === LF ? void 0 : LF.peers) && void 0 !== JD ? JD : []
            }), (0, ED.jsxs)("div", {
              className: SD()("CodeEditorMainArea", {
                WorldCovers: Ws && "expanded" === Es,
                WorldCoversWhenNarrow: Ws && "shown" === Es
              }),
              children: [(0, ED.jsxs)(nF, {
                panels: {
                  chat: Qs.chat && {
                    content: (0, ED.jsx)(vF, {
                      inputRef: nJ
                    }),
                    close: as
                  },
                  console: Qs.console && {
                    content: Gs.render(),
                    close: Gs.close
                  },
                  worldView: Qs.worldView && {
                    content: FU,
                    close: Ns
                  },
                  docs: Qs.docs && {
                    content: kU,
                    close: is ? void 0 : ds
                  },
                  ai: Qs.ai && {
                    content: sU,
                    close: ms ? void 0 : Zs
                  }
                },
                worldExpanded: "expanded" === Es,
                children: [PD && (0, ED.jsx)(vD, {
                  schematics: KF.assets,
                  onManageSchematic: DD => {
                    WJ && iD.NotificationProvider.showCustomPopup({
                      body: JD => (0, ED.jsx)(hJ, {
                        initialPath: DD,
                        onChanged: MF,
                        onClose: JD
                      }),
                      unlockPointerKey: "worldCodeSchematics",
                      middleScreenPopupContainerClassName: gD.c
                    })
                  },
                  files: qF,
                  activePath: aF,
                  canEdit: !!WJ,
                  directoryLinked: sk,
                  pluginNames: null !== Ls && void 0 !== Ls ? Ls : Ds,
                  activePluginName: HF,
                  activePluginFile: gF,
                  onSelect: fk,
                  onSelectPlugin: nk,
                  onToggleDirectorySync: Os,
                  onCreate: DD => {
                    Fk.current = DD, dD.gameBridge.send("sendCodeCollab", {
                      Ps: ID.b.CreateFile,
                      ls: (0, ID.w)({
                        kind: "lobby",
                        path: XF.current
                      }),
                      ou: DD
                    })
                  },
                  onRename: (DD, JD) => {
                    XF.current === DD && (kk.current = {
                      fromPath: DD,
                      toPath: JD
                    }, RF(JD)), dD.gameBridge.send("sendCodeCollab", {
                      Ps: ID.b.RenameFile,
                      ls: (0, ID.w)({
                        kind: "lobby",
                        path: XF.current
                      }),
                      ou: DD,
                      gu: JD
                    })
                  },
                  onRenameFolder: (DD, JD) => {
                    const [FD] = (0, cD.m)([XF.current], DD, JD);
                    FD && (kk.current = {
                      fromPath: FD[0],
                      toPath: FD[1]
                    }, RF(FD[1])), dD.gameBridge.send("sendCodeCollab", {
                      Ps: ID.b.RenameFolder,
                      ls: (0, ID.w)({
                        kind: "lobby",
                        path: XF.current
                      }),
                      ou: DD,
                      gu: JD
                    })
                  },
                  onDelete: Lk
                }), (0, ED.jsx)(kD.Suspense, {
                  fallback: (0, ED.jsx)("div", {
                    className: "CodeEditorContent",
                    children: (0, ED.jsx)(BD.c, {})
                  }),
                  children: (0, ED.jsx)(Pk, {
                    isLobbyCode: PD,
                    code: LF ? LF.doc : lD.current,
                    files: PD ? qF : void 0,
                    activePath: PD ? aF : void 0,
                    pluginName: HF,
                    pluginFile: gF,
                    pluginSource: HF && gF ? null === (FD = ND.g[HF]) || void 0 === FD ? void 0 : FD.files[gF] : void 0,
                    onChange: Us,
                    canEditCode: WJ,
                    setTemporaryMessage: tk,
                    onEscape: ak,
                    showTooltips: UJ,
                    lightMode: zJ,
                    collabState: LF,
                    setActiveDocReplacer: Bs,
                    showAiHints: wJ && tJ,
                    canAiChangeCode: rs,
                    consoleStore: ys,
                    onRemoteDocChange: DD => {
                      var JD;
                      (lD.current = DD, PD) ? (IF((JD => ({
                        ...JD,
                        [XF.current]: DD
                      }))), null === (JD = pk.current) || void 0 === JD || JD.onDocTextChanged(XF.current, DD)) : PJ(DD)
                    }
                  })
                })]
              }), (0, ED.jsx)("div", {
                className: SD()("CodeEditorMessage", {
                  CodeEditorMessageHidden: !sJ.message,
                  CodeEditorMessageSuccess: "success" === sJ.type
                }),
                children: sJ.message && (0, ED.jsx)(tD.e, {
                  level: 2,
                  className: "CodeEditorMessageText",
                  children: sJ.message
                })
              })]
            }), !PD && WJ && XD.current && (0, ED.jsx)(GJ, {
              length: vJ.length
            }), PD && WJ && !HF && (0, ED.jsx)(GJ, {
              length: null !== (LD = null === (mD = qF[aF]) || void 0 === mD ? void 0 : mD.length) && void 0 !== LD ? LD : 0,
              worldCodeOtherFilesLength: (0, cD.q)(qF, aF)
            }), (null === WF || void 0 === WF ? void 0 : WF.fallback) && (0, ED.jsx)(BJ, {
              fallback: WF.fallback,
              onGoToLine: es
            }), (0, ED.jsxs)("div", {
              className: "CodeEditorButtons",
              "data-pad-hint-bar-avoid": !0,
              children: [(0, ED.jsx)(bF.f, {
                tooltipInner: ps(zJ ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                placement: "top",
                children: (0, ED.jsx)(hD.h, {
                  className: "CodeEditorButton CodeEditorThemeButton",
                  ariaLabel: ps(zJ ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                  onClick: () => {
                    jJ(!zJ)
                  },
                  children: (0, ED.jsx)(bD.e, {
                    name: zJ ? "moon" : "sun-bright"
                  })
                })
              }), (0, ED.jsx)(bF.f, {
                tooltipInner: ps(UU ? "codeEditorWorld:submitCodeTooltip" : "codeEditor:submitCodeTooltip"),
                placement: "top",
                children: (0, ED.jsx)(hD.q, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    Nk(UU), UU && lJ("worldView")
                  },
                  padDefaultFocus: !0,
                  children: ps("codeEditor:submitCode")
                })
              }), (0, ED.jsx)(bF.f, {
                tooltipInner: ws("docs") ? ps("codeEditor:hideDocsTooltip") : ps("codeEditor:showDocsTooltip"),
                placement: "top",
                hideTooltip: "docsButton" === kF || "hideDocsButton" === kF,
                children: (0, ED.jsx)(TF.f, {
                  tutorial: FF,
                  step: yJ ? "hideDocsButton" : "docsButton",
                  text: ps(yJ ? "codeEditor:tutorialHideDocs" : "codeEditor:tutorialDocs"),
                  enabled: !!WJ,
                  placement: "top",
                  waitForClick: !0,
                  onPrevious: yJ && "welcome" === FF ? ds : void 0,
                  children: (0, ED.jsx)(hD.F, {
                    className: "CodeEditorButton",
                    onClick: DU("docs", (() => {
                      (0, iF.e)(yJ ? "hideDocsButton" : "docsButton"), LJ(!yJ), EJ(!1)
                    })),
                    children: ws("docs") ? ps("codeEditor:hideDocs") : ps("codeEditor:showDocs")
                  })
                })
              }), wJ && (0, ED.jsx)(TF.f, {
                tutorial: UF,
                step: KJ ? "hideAiHelperButton" : "aiHelperButton",
                text: ps(KJ ? "codeEditorAiTutorial:hideAiHelperButton" : "welcome" === UF ? "codeEditorAiTutorial:welcomeAiHelperButton" : "codeEditorAiTutorial:aiHelperButton"),
                enabled: !!WJ,
                placement: "top",
                waitForClick: !0,
                onPrevious: KJ && "welcome" === UF ? us : void 0,
                children: (0, ED.jsx)(ts, {
                  className: "CodeEditorButton",
                  onClick: DU("ai", (() => {
                    (0, iF.e)(KJ ? "hideAiHelperButton" : "aiHelperButton"), EJ(!KJ), LJ(!1)
                  })),
                  children: KJ && !As("ai") ? "Hide AI Helper" : zs ? "Fix error with AI" : "AI Helper"
                })
              }), IJ && (0, ED.jsx)(bF.f, {
                tooltipInner: ws("chat") ? ps("codeEditorChat:hideChatTooltip") : ps("codeEditorChat:showChatTooltip"),
                placement: "top",
                children: (0, ED.jsx)(hD.F, {
                  className: "CodeEditorButton",
                  onClick: DU("chat", (() => {
                    qJ.current = !SJ, fJ(!SJ)
                  })),
                  children: ws("chat") ? ps("codeEditorChat:hideChat") : ps("codeEditorChat:showChat")
                })
              }), ys && (0, ED.jsx)(bF.f, {
                tooltipInner: ws("console") ? ps("codeEditorConsole:hideConsoleTooltip") : ps("codeEditorConsole:showConsoleTooltip"),
                placement: "top",
                children: (0, ED.jsx)(hD.F, {
                  className: "CodeEditorButton",
                  onClick: DU("console", Gs.toggle),
                  children: ws("console") ? ps("codeEditorConsole:hideConsole") : ps("codeEditorConsole:showConsole")
                })
              }), (0, ED.jsx)(bF.f, {
                tooltipInner: ps(Ws ? "codeEditorWorld:hideWorldTooltip" : "codeEditorWorld:showWorldTooltip"),
                placement: "top",
                children: (0, ED.jsx)(hD.F, {
                  className: "CodeEditorButton CodeEditorWorldButton",
                  onClick: DU("worldView", Ms),
                  children: ps(Ws ? "codeEditorWorld:hideWorld" : "codeEditorWorld:showWorld")
                })
              }), (0, ED.jsx)(bF.f, {
                tooltipInner: ps("codeEditor:formatCodeTooltip"),
                placement: "top",
                children: (0, ED.jsx)(hD.h, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    sD.h.zj("FormatCode")
                  },
                  children: ps("codeEditor:formatCode")
                })
              }), (0, ED.jsx)(bF.f, {
                tooltipInner: ps("codeEditor:copyCodeTooltip"),
                placement: "top",
                children: (0, ED.jsx)(hD.h, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    navigator.clipboard.writeText(lD.current).then((() => {
                      tk({
                        message: "Successfully copied code to clipboard",
                        type: "success"
                      })
                    })).catch((() => {
                      tk({
                        message: "Failed to copy code to clipboard",
                        type: "warning"
                      })
                    }))
                  },
                  children: ps("codeEditor:copyCode")
                })
              }), (0, ED.jsx)(bF.f, {
                tooltipInner: ps(UJ ? "codeEditor:hideTooltipsTooltip" : "codeEditor:showTooltipsTooltip"),
                placement: "top",
                children: (0, ED.jsx)(hD.h, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    dJ(!UJ)
                  },
                  children: ps(UJ ? "codeEditor:hideTooltips" : "codeEditor:showTooltips")
                })
              }), !PD && (0, ED.jsx)(bF.f, {
                tooltipInner: ps("codeEditor:worldCodeTooltip"),
                placement: "top",
                hideTooltip: "worldCodeButton" === DF,
                children: (0, ED.jsx)(TF.f, {
                  tutorial: "welcome",
                  step: "worldCodeButton",
                  text: ps("codeEditor:tutorialWorldCodeButton"),
                  enabled: !!WJ,
                  placement: "top",
                  waitForClick: !0,
                  children: (0, ED.jsx)(hD.F, {
                    className: "CodeEditorButton",
                    onClick: () => {
                      "worldCodeButton" === DF && ((0, iF.e)("worldCodeButton"), dF.current = !0), KD.b || ck(), sD.h.zj("EditLobbyCode", {
                        pos: OD
                      })
                    },
                    children: ps("codeEditor:worldCode")
                  })
                })
              }), (PD || AF || wJ) && (0, ED.jsx)(bF.f, {
                tooltipInner: ps("codeEditor:moreOptionsTooltip"),
                placement: "top",
                children: (0, ED.jsx)(hD.h, {
                  className: "CodeEditorButton CodeEditorMoreButton",
                  onClick: () => {
                    eF(!0)
                  },
                  children: (0, ED.jsx)(bD.e, {
                    name: "ellipsis"
                  })
                })
              })]
            }), tF && (0, ED.jsx)(TD.b, {
              middleScreenPopupContainerClassName: "CodeEditorMoreOptionsPopup",
              close: () => {
                eF(!1)
              },
              body: (0, ED.jsx)(VF, {
                engine: AF,
                onSetEngine: ss,
                aiHints: wJ ? {
                  shown: tJ,
                  setShown: eJ
                } : null,
                isWorldCode: PD,
                variation: BF ? {
                  name: zF,
                  setName: jF,
                  reload: ks
                } : null
              })
            })]
          });
        return PD && KD.b ? aD && (0, ED.jsxs)(mk.e, {
          className: SD()("CodeEditorBg", xU),
          bleed: !0,
          "data-taps-while-playing": "",
          children: [(0, ED.jsx)(Kk.e, {
            children: (0, ED.jsxs)("div", {
              className: "CodeEditorBarControls",
              children: [dU, uU]
            })
          }), pU]
        }) : (0, ED.jsxs)(eD.d, {
          className: SD()("CodeEditorBg", xU),
          close: ck,
          escDoesExit: !1,
          show: aD,
          togglePointerLock: !1,
          tapsWhilePlaying: !0,
          globallyUniqueKey: PD ? "LobbyCodeEditor" : "CodeBlockEditor",
          children: [(0, ED.jsx)("div", {
            className: "CodeEditorTitle",
            children: PD ? "World Code" : "Code Block"
          }), (0, ED.jsxs)("div", {
            className: "CodeEditorTopBar",
            children: [(0, ED.jsx)("div", {
              className: "CodeEditorTopLeft",
              children: dU
            }), (0, ED.jsxs)("div", {
              className: "CodeEditorTopRight",
              children: [uU, (0, ED.jsx)(bF.f, {
                tooltipInner: ps("codeEditor:closeTooltip"),
                children: (0, ED.jsx)("div", {
                  className: "CodeEditorCloseButtonClickZone",
                  onClick: () => {
                    ck()
                  },
                  children: (0, ED.jsx)(hD.m, {
                    className: "CodeEditorCloseButton"
                  })
                })
              })]
            })]
          }), pU]
        })
      }))
  },
  42336: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => jD,
      f: () => zD
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(1862),
      dD = FD(1349);
    const uD = 200,
      pD = 160;

    function zD() {
      return window.matchMedia("(max-width: 900px)").matches
    }

    function jD(DD) {
      let {
        side: JD,
        defaultSize: FD,
        covers: sD,
        onClose: zD,
        className: jD,
        children: tD
      } = DD;
      const eD = (0, kD.useRef)(null),
        [yD, hD] = (0, kD.useState)(null),
        [rD, GD] = (0, kD.useState)(FD);
      rD !== FD && (GD(FD), hD(null));
      const BD = (0, kD.useRef)(null),
        LD = "top" === JD || "bottom" === JD,
        SD = DD => LD ? DD.clientY : DD.clientX,
        fD = () => {
          BD.current = null
        };
      return (0, dD.jsxs)("div", {
        ref: eD,
        className: UD()("ResizableSidePanel", JD && `ResizableSidePanel-${JD}`, jD, {
          Covers: "always" === sD,
          CoversWhenNarrow: "narrow" === sD,
          Dragged: null !== yD
        }),
        style: {
          [LD ? "height" : "width"]: null !== yD && void 0 !== yD ? yD : FD
        },
        children: [tD, JD && (0, dD.jsx)("div", {
          className: "ResizableSidePanelHandle",
          role: "separator",
          "aria-orientation": LD ? "horizontal" : "vertical",
          onPointerDown: DD => {
            if (0 !== DD.button) return;
            DD.preventDefault();
            const JD = eD.current,
              FD = Array.from(JD.parentElement.children).reduce(((DD, FD) => {
                const kD = getComputedStyle(FD);
                if (FD === JD || "0" === kD.flexGrow) return DD;
                const sD = LD ? kD.minHeight : kD.minWidth,
                  UD = parseFloat(sD);
                "auto" === sD || sD.endsWith("px") || console.warn(`ResizableSidePanel: a neighbour's minimum ${sD} isn't a length, so it may be squeezed`);
                const xD = Math.max(pD, UD || 0);
                return DD + Math.max(0, (DD => LD ? DD.clientHeight : DD.clientWidth)(FD) - xD)
              }), 0),
              kD = LD ? JD.offsetHeight : JD.offsetWidth,
              sD = Math.min(uD, kD),
              UD = Math.max(sD, kD + FD);
            BD.current = {
              start: SD(DD),
              startSize: kD,
              minSize: sD,
              maxSize: UD
            }, DD.currentTarget.setPointerCapture(DD.pointerId)
          },
          onPointerMove: DD => {
            const FD = BD.current;
            if (!FD) return;
            const kD = "right" === JD || "bottom" === JD ? FD.start - SD(DD) : SD(DD) - FD.start;
            hD(Math.min(FD.maxSize, Math.max(FD.minSize, FD.startSize + kD)))
          },
          onPointerUp: fD,
          onPointerCancel: fD,
          onLostPointerCapture: fD
        }), zD && (0, dD.jsx)(xD.m, {
          className: "ResizableSidePanelClose",
          onClick: zD
        })]
      })
    }
  },
  42351: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => sD
    });
    var kD = FD(42268);

    function sD(DD, JD) {
      var FD;
      const kD = UD(DD, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]),
        sD = null === (FD = /^([\w$.]+) (?:needs|couldn't|didn't|isn't a function)/.exec(kD)) || void 0 === FD ? void 0 : FD[1],
        xD = sD && void 0 !== JD ? function(DD, JD) {
          const FD = JD.replace(/[$.]/g, "\\$&"),
            kD = new RegExp(`(^|[^\\w$.])${FD}\\s*\\(`),
            sD = DD.split("\n").flatMap(((DD, JD) => kD.test(DD) ? [JD + 1] : []));
          return 1 === sD.length ? sD[0] : void 0
        }(JD, sD) : void 0;
      return xD ? {
        text: UD(DD, !1),
        line: xD
      } : {
        text: kD
      }
    }

    function UD(DD, JD) {
      const FD = DD.replace(kD.j, ""),
        [sD, ...UD] = FD.split("\n"),
        {
          when: xD,
          rest: dD
        } = function(DD) {
          const JD = /^Error in world code init:\s*/.exec(DD);
          if (JD) return {
            when: "when your world started",
            rest: DD.slice(JD[0].length)
          };
          const FD = /^World code (?:error|could not start):\s*/.exec(DD);
          if (FD) return {
            when: "",
            rest: DD.slice(FD[0].length)
          };
          const kD = /^World code (\w+):\s*/.exec(DD);
          return kD ? {
            when: `in ${kD[1]}`,
            rest: DD.slice(kD[0].length)
          } : {
            when: "",
            rest: DD
          }
        }(sD.trim()),
        uD = xD && JD ? ` ${xD}` : "",
        pD = /(?:ApiError:\s*)?(\w+) didn't work/.exec(dD);
      if (pD) {
        var zD, jD, tD, eD, yD;
        const DD = /^Invalid argument #(\d+)(?:\s*\(([^)]*)\))?:?\s*(.*)$/.exec(null !== (zD = null === (jD = UD[0]) || void 0 === jD ? void 0 : jD.trim()) && void 0 !== zD ? zD : ""),
          JD = null === (tD = /^Expected(?: type)?:?\s*(.*)$/.exec(null !== (eD = null === (yD = UD[1]) || void 0 === yD ? void 0 : yD.trim()) && void 0 !== eD ? eD : "")) || void 0 === tD ? void 0 : tD[1],
          FD = JD ? function(DD) {
            const JD = DD.split(/\s+or\s+/)[0].trim();
            return /^(a|an|the)\s/i.test(JD) || !/^[a-z]/i.test(JD) ? JD : `${/^[aeiou]/i.test(JD)?"an":"a"} ${JD}`
          }(JD) : void 0;
        return FD && null !== DD && void 0 !== DD && DD[3] ? `api.${pD[1]} needs ${FD}, but it got ${DD[3]}${uD}.` : DD ? `api.${pD[1]} couldn't use its ${hD=Number(DD[1]),1===hD?"first":2===hD?"second":3===hD?"third":4===hD?"fourth":`#${hD}`} argument${uD}.${FD?` It needs ${FD}.`:""}` : `api.${pD[1]} didn't work${uD}.`
      }
      var hD;
      const rD = /TypeError:\s*(?:(.+?) is )?not a function/.exec(dD);
      if (rD) return rD[1] ? `${rD[1]} isn't a function${uD}. Check its name is spelt exactly right.` : `Your code called something that isn't a function${uD}. Check each name it calls is spelt exactly right.`;
      const GD = /ReferenceError:\s*'?([^'\s]+)'? is not defined/.exec(dD);
      if (GD) return `${GD[1]} isn't defined${uD}. Check the spelling, or create it before using it.`;
      const BD = /TypeError:\s*[Cc]annot read propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(reading '([^']+)'\))?/.exec(dD);
      if (BD) {
        var LD;
        const DD = null !== (LD = BD[1]) && void 0 !== LD ? LD : BD[3];
        return `Your code tried to read${DD?` .${DD}`:" something"} from ${BD[2]}${uD}: a value it expected wasn't there.`
      }
      const SD = /TypeError:\s*[Cc]annot set propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(setting '([^']+)'\))?/.exec(dD);
      if (SD) {
        var fD;
        const DD = null !== (fD = SD[1]) && void 0 !== fD ? fD : SD[3];
        return `Your code tried to set ${DD?`.${DD}`:"something"} on ${SD[2]}${uD}: a value it expected wasn't there.`
      }
      const nD = /TypeError:\s*[Cc]annot create property '([^']+)' on (number|string|boolean|bigint) '(.*)'/.exec(dD);
      if (nD) {
        const [, DD, JD, FD] = nD, {
          thing: kD,
          kind: sD
        } = function(DD, JD) {
          return "string" === DD ? {
            thing: `the text "${JD}"`,
            kind: "text"
          } : "boolean" === DD ? {
            thing: `the value ${JD}`,
            kind: "true or false"
          } : {
            thing: `the number ${JD}`,
            kind: "a number"
          }
        }(JD, FD);
        return `Your code tried to give ${kD} a .${DD}${uD}, but ${sD} can't hold anything.`
      }
      return /RangeError:\s*Maximum call stack size exceeded|InternalError:\s*stack overflow/.test(dD) ? `A function kept calling itself and never stopped${uD}.` : `Your code hit an error${uD}: ${dD.replace(/^\w*Error:\s*/,"")}`
    }
  },
  42312: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => uD,
      g: () => dD,
      h: () => xD
    });
    var kD = FD(42317),
      sD = FD(42324),
      UD = FD(1349);
    const xD = new kD.b("aiHelperMistralSafetyCheck"),
      dD = new sD.b((() => {
        xD.set(!0)
      }), {
        title: "aiHelperSafetyCheck:title",
        confirmText: "aiHelperSafetyCheck:turnOn",
        notice: async () => {
          const {
            WorldCodeAiMistralNotice: DD
          } = await FD.e(176).then((() => FD(9399)));
          return (0, UD.jsx)(DD, {})
        },
        optOut: {
          cancelText: "aiHelperSafetyCheck:noThanks",
          decline: () => {
            xD.set(!1)
          }
        }
      });
    async function uD() {
      return null !== await xD.refresh() ? xD.get() : null === xD.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await dD.ask(), xD.get())
    }
  },
  42324: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => sD
    });
    var kD = FD(42285);
    class sD {
      constructor(DD, JD) {
        this.accept = DD, this.popup = JD, this.isAsking = !1, this.closePopup = null
      }
      async ask() {
        if (this.isAsking) return !1;
        this.isAsking = !0;
        try {
          var DD, JD;
          const [{
            NotificationProvider: UD
          }, xD] = await Promise.all([Promise.resolve().then((() => FD(1748))), this.popup.notice()]), dD = UD.showPromptPopup({
            title: this.popup.title,
            subtitle: xD,
            confirmText: this.popup.confirmText,
            cancelText: null !== (DD = null === (JD = this.popup.optOut) || void 0 === JD ? void 0 : JD.cancelText) && void 0 !== DD ? DD : "general:cancel",
            neutral: void 0 !== this.popup.optOut,
            disablePressBackgroundToClose: void 0 !== this.popup.optOut,
            middleScreenPopupContainerClassName: kD.c
          });
          this.closePopup = dD.tearDownNotification;
          const uD = await dD.getResult();
          if (!0 === uD) this.accept();
          else if (!1 === uD) {
            var sD;
            null === (sD = this.popup.optOut) || void 0 === sD || sD.decline()
          }
          return !0 === uD
        } finally {
          this.isAsking = !1, this.closePopup = null
        }
      }
      close() {
        return !!this.closePopup && (this.closePopup(), !0)
      }
    }
  },
  42386: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD,
      d: () => kD
    });
    const kD = {
      key: "worldCode",
      label: "World Code",
      codeBlock: !1
    };

    function sD(DD, JD, FD) {
      return {
        key: DD,
        label: `Code block at ${JD.join(", ")}`,
        codeBlock: !0,
        pos: JD,
        canChangePos: FD
      }
    }
  },
  42382: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => kD,
      d: () => UD,
      f: () => xD,
      i: () => sD
    });
    const kD = "code block",
      sD = "World Code/";

    function UD(DD) {
      return DD.trim().toLowerCase().startsWith(sD.toLowerCase())
    }

    function xD(DD) {
      return DD.trim().slice(sD.length).replace(/^\.?\//, "")
    }
  },
  42317: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => uD,
      c: () => zD
    });
    var kD = FD(66),
      sD = FD(22),
      UD = FD(27);
    let xD = null;
    async function dD() {
      var DD, JD;
      return xD ??= Promise.resolve().then((() => FD(1393))).then((DD => DD.userContextManager)), null !== (DD = null === (JD = (await xD).peekCurrentUserContextOwner()) || void 0 === JD ? void 0 : JD.whamm) && void 0 !== DD ? DD : null
    }
    class uD {
      constructor(DD) {
        this.storageKey = DD, this.player = null, this.accountChanges = 0, this.unsaved = new Map, this.listeners = new Set, this.listening = !1, this.subscribe = DD => (this.listen(), this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        })
      }
      get() {
        var DD, JD;
        return null === this.player ? null : null !== (DD = null !== (JD = this.unsaved.get(this.player)) && void 0 !== JD ? JD : this.readAnswers()[this.player]) && void 0 !== DD ? DD : null
      }
      getPlayer() {
        return this.player
      }
      async refresh() {
        this.listen();
        const DD = this.accountChanges,
          JD = await dD().catch((DD => (console.error(`AI Helper: couldn't look up the player for ${this.storageKey}`, DD), null)));
        return null !== JD && JD !== this.player && DD === this.accountChanges && (this.player = JD, this.notify()), this.get()
      }
      set(DD) {
        null !== this.player ? (UD.h.setItem(this.storageKey, {
          ...this.readAnswers(),
          [this.player]: DD
        }) ? this.unsaved.delete(this.player) : this.unsaved.set(this.player, DD), this.notify()) : console.warn(`AI Helper: ${this.storageKey} answered before the player was known`)
      }
      readAnswers() {
        const DD = UD.h.getItem(this.storageKey);
        return null !== DD && "object" === typeof DD ? DD : {}
      }
      listen() {
        this.listening || (this.listening = !0, window.addEventListener("storage", (() => {
          this.notify()
        })), sD.h.subscribe("userContextUpdated", (() => {
          this.accountChanges++, null !== this.player && (this.player = null, this.notify()), this.refresh()
        })))
      }
      notify() {
        for (const DD of this.listeners) DD()
      }
    }

    function pD(DD) {
      return {
        answer: DD.get(),
        hasPlayer: null !== DD.getPlayer()
      }
    }

    function zD(DD) {
      const [JD, FD] = (0, kD.useState)((() => pD(DD)));
      return (0, kD.useEffect)((() => {
        const JD = DD.subscribe((() => {
          FD(pD(DD))
        }));
        return DD.refresh(), JD
      }), [DD]), JD
    }
  },
  42330: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => xD,
      e: () => pD,
      h: () => zD,
      i: () => yD,
      l: () => jD,
      n: () => uD,
      p: () => tD,
      t: () => eD,
      w: () => hD
    });
    var kD = FD(66),
      sD = FD(27),
      UD = FD(105);
    class xD {
      constructor(DD, JD, FD) {
        let kD = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this.storageKey = DD, this.defaultValue = JD, this.parse = FD, this.canChange = kD, this.value = null, this.listeners = new Set, this.get = () => {
          if (!this.canChange) return this.defaultValue;
          var DD;
          null === this.value && (this.value = null !== (DD = this.parse(sD.h.getItem(this.storageKey))) && void 0 !== DD ? DD : this.defaultValue);
          return this.value
        }, this.set = DD => {
          this.value = DD, sD.h.setItem(this.storageKey, DD);
          for (const JD of this.listeners) JD(DD)
        }
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
    }

    function dD(DD) {
      return "boolean" === typeof DD ? DD : null
    }
    const uD = new xD("codeEditorLightMode", !1, dD),
      pD = new xD("codeEditorAiHints", !0, dD),
      zD = new xD("codeEditorAiKeySafetyCheck", !0, dD, UD.featureFlags.isOwnTopLevelSite),
      jD = new xD("codeEditorErrorNotes", !0, dD),
      tD = new xD("codeEditorLogNotes", !1, dD),
      eD = new xD("codeEditorWhatRan", !1, dD),
      yD = new xD("codeEditorConsoleShown", !0, dD);

    function hD(DD) {
      const [JD, FD] = (0, kD.useState)(DD.get);
      return (0, kD.useEffect)((() => {
        const JD = DD.subscribe(FD);
        return FD(DD.get()), JD
      }), [DD]), [JD, DD.set]
    }
  },
  42285: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => kD
    });
    const kD = "CodeEditorPopup"
  },
  42334: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => pD,
      h: () => uD
    });
    var kD = FD(1748),
      sD = FD(42312),
      UD = FD(42330),
      xD = FD(42285);

    function dD(DD, JD, FD) {
      DD ? FD(!0) : kD.NotificationProvider.showPromptPopup({
        title: JD,
        confirmText: "general:yes",
        destructive: !0,
        cancelText: "general:no",
        middleScreenPopupContainerClassName: xD.c
      }).getResult().then((DD => {
        !0 === DD && FD(!1)
      }))
    }

    function uD(DD) {
      dD(DD, "aiHelperSafetyCheck:offWarning", (DD => {
        sD.h.set(DD)
      }))
    }

    function pD(DD) {
      dD(DD, "codeEditorAiKeySafetyCheck:offWarning", UD.h.set)
    }
  },
  42360: (DD, JD, FD) => {
    function kD(DD) {
      return "error" === DD || "notStarted" === DD
    }

    function sD(DD, JD) {
      return "errors" === JD ? kD(DD.kind) : "logs" !== JD || ("log" === DD.kind || "result" === DD.kind)
    }

    function UD(DD) {
      return "pending" === DD.verdict
    }

    function xD(DD) {
      return DD.findLast((DD => !UD(DD)))
    }
    FD.d(JD, {
      c: () => sD,
      d: () => kD,
      h: () => UD,
      l: () => xD
    })
  },
  42368: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD
    });
    var kD = FD(42268),
      sD = FD(42360);

    function UD(DD) {
      var JD;
      let {
        kind: FD,
        text: kD,
        callback: sD,
        codeBlock: UD,
        location: xD
      } = DD;
      return JSON.stringify([FD, null !== sD && void 0 !== sD ? sD : null, null !== UD && void 0 !== UD ? UD : null, xD ? [xD.path, xD.line, null !== (JD = xD.column) && void 0 !== JD ? JD : null] : null, kD])
    }
    class xD {
      constructor() {
        this.nextEntryId = 1, this.outputRunEntryIds = new Map
      }
      forgetRepeats() {
        this.outputRunEntryIds.clear()
      }
      add(DD, JD, FD, xD, dD, uD) {
        var pD, zD;
        const jD = function(DD, JD) {
            return "log" === DD ? JD.replace(/^Log: /, "") : "error" === DD ? JD.replace(kD.j, "") : JD
          }(FD.kind, xD),
          tD = null !== (pD = FD.repeats) && void 0 !== pD ? pD : 1,
          eD = null === (zD = FD.codeBlock) || void 0 === zD ? void 0 : zD.pos,
          yD = UD({
            kind: FD.kind,
            text: jD,
            callback: FD.callback,
            codeBlock: eD,
            location: FD.location
          }),
          hD = this.outputRunEntryIds.get(yD),
          rD = void 0 === hD ? -1 : DD.findIndex((DD => DD.id === hD));
        if (-1 !== rD) {
          const FD = {
            ...DD[rD],
            count: DD[rD].count + tD,
            lastAt: uD
          };
          return {
            entries: [...DD.slice(0, rD), FD, ...DD.slice(rD + 1)],
            runs: JD
          }
        }
        const GD = {
          id: this.nextEntryId++,
          kind: FD.kind,
          text: jD,
          ...void 0 !== FD.callback ? {
            callback: FD.callback
          } : {},
          ...eD ? {
            codeBlock: eD
          } : {},
          ...FD.location ? {
            location: FD.location
          } : {},
          count: tD,
          lastAt: uD,
          runId: dD
        };
        if (this.outputRunEntryIds.set(yD, GD.id), DD.length < 500) return {
          entries: [...DD, GD],
          runs: JD
        };
        const BD = [...DD, GD],
          LD = BD.findIndex((DD => {
            let {
              kind: JD
            } = DD;
            return !(0, sD.d)(JD)
          })),
          SD = -1 === LD ? 0 : LD,
          fD = BD[SD],
          nD = [...BD.slice(0, SD), ...BD.slice(SD + 1)],
          qD = UD(fD);
        return this.outputRunEntryIds.get(qD) === fD.id && this.outputRunEntryIds.delete(qD), {
          entries: nD,
          runs: JD.filter((DD => DD.id >= nD[0].runId))
        }
      }
    }
  },
  42362: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => pD,
      g: () => zD
    });
    var kD = FD(42268),
      sD = FD(5432),
      UD = FD(3331),
      xD = FD(42368),
      dD = FD(42360),
      uD = FD(42377);
    const pD = 2e4;
    const zD = new class {
      constructor(DD) {
        this.deps = DD, this.state = {
          entries: [],
          runs: [],
          activity: null
        }, this.listeners = new Set, this.errorListeners = new Set, this.stopListening = [], this.nextRunId = 1, this.entryMerger = new xD.c, this.outputLoad = null, this.lateRunId = null, this.leaveArmed = !1, this.getState = () => this.state, this.subscribe = DD => (this.listeners.add(DD), this.listen(), () => {
          this.listeners.delete(DD), this.stopIfUnheard()
        }), this.subscribeErrors = DD => (this.errorListeners.add(DD), this.listen(), () => {
          this.errorListeners.delete(DD), this.stopIfUnheard()
        })
      }
      startRun() {
        this.addRun("pending", !0), this.deps.setTimeout((() => {
          this.settleUnansweredRuns()
        }), pD)
      }
      clear() {
        var DD, JD;
        this.entryMerger.forgetRepeats();
        const FD = null !== (DD = null === (JD = (0, dD.l)(this.state.runs)) || void 0 === JD ? void 0 : JD.id) && void 0 !== DD ? DD : 0,
          kD = this.state.runs.filter((DD => DD.id >= FD));
        this.setState({
          ...this.state,
          entries: [],
          runs: kD
        })
      }
      listen() {
        this.stopListening.length > 0 || (this.stopListening = [this.deps.source.subscribeChat((DD => {
          this.addLine(DD)
        })), this.deps.source.subscribeActivity((DD => {
          this.addActivity(DD)
        }))])
      }
      stopIfUnheard() {
        if (!(this.listeners.size > 0 || this.errorListeners.size > 0)) {
          for (const DD of this.stopListening) DD();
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
      withoutEmptyRuns(DD) {
        const JD = (0, dD.l)(this.state.runs),
          FD = new Set(this.state.entries.map((DD => DD.runId)));
        return DD.filter((DD => (0, dD.h)(DD) || DD === JD || FD.has(DD.id)))
      }
      addRun(DD, JD) {
        this.armLeave();
        const FD = "pending" === DD,
          kD = this.withoutEmptyRuns(this.state.runs),
          sD = kD.findIndex(dD.h),
          UD = FD || -1 === sD ? kD.length : sD,
          xD = UD === kD.length ? this.nextRunId : kD[UD].id;
        this.nextRunId++;
        const uD = {
            id: xD,
            startedAt: this.deps.now(),
            verdict: DD,
            callbacks: [],
            mine: JD
          },
          pD = kD.slice(UD).map((DD => ({
            ...DD,
            id: DD.id + 1
          }))),
          zD = [...kD.slice(0, UD), uD, ...pD];
        return FD ? this.setState({
          ...this.state,
          runs: zD
        }) : this.beginOutputRun(zD, DD), xD
      }
      beginOutputRun(DD, JD) {
        this.entryMerger.forgetRepeats(), this.setState({
          ...this.state,
          runs: DD,
          activity: "notStarted" === JD ? this.state.activity : null
        })
      }
      updateRun(DD, JD) {
        const FD = this.state.runs.map((FD => FD.id === DD ? {
          ...FD,
          ...JD
        } : FD));
        this.setState({
          ...this.state,
          runs: FD
        })
      }
      answerRun(DD) {
        var JD, FD, kD;
        const sD = this.state.runs.at(-1),
          UD = (null === sD || void 0 === sD ? void 0 : sD.id) === this.lateRunId && "unchanged" === sD.verdict && this.deps.now() - sD.startedAt < 6e4,
          xD = null !== (JD = this.state.runs.findLast(dD.h)) && void 0 !== JD ? JD : UD ? sD : void 0;
        if (!xD) return null;
        this.lateRunId = null;
        const uD = null !== (FD = null === (kD = (0, dD.l)(this.state.runs)) || void 0 === kD ? void 0 : kD.callbacks) && void 0 !== FD ? FD : [];
        return this.beginOutputRun(this.state.runs.map((JD => JD === xD ? {
          ...JD,
          verdict: DD,
          callbacks: []
        } : (0, dD.h)(JD) ? {
          ...JD,
          verdict: "unchanged",
          callbacks: uD
        } : JD)), DD), xD.id
      }
      settleUnansweredRuns() {
        var DD, JD;
        const FD = this.deps.now(),
          kD = this.state.runs.filter((DD => (0, dD.h)(DD) && FD - DD.startedAt >= pD));
        if (0 === kD.length) {
          const DD = this.state.runs.find(dD.h);
          return void(DD && this.deps.setTimeout((() => {
            this.settleUnansweredRuns()
          }), DD.startedAt + pD - FD))
        }
        const sD = null !== (DD = null === (JD = (0, dD.l)(this.state.runs)) || void 0 === JD ? void 0 : JD.callbacks) && void 0 !== DD ? DD : [];
        this.entryMerger.forgetRepeats(), this.lateRunId = kD[kD.length - 1].id;
        const UD = this.state.runs.map((DD => kD.includes(DD) ? {
          ...DD,
          verdict: "unchanged",
          callbacks: sD
        } : DD));
        this.setState({
          ...this.state,
          runs: UD
        })
      }
      followLoad(DD, JD) {
        var FD;
        const kD = this.outputLoad;
        if (null !== kD && DD <= kD.load && (null !== kD.runId || !JD)) return this.outputLoad = {
          ...kD,
          started: kD.started || JD
        }, this.outputLoad;
        const sD = null === kD && !JD && !this.state.runs.some(dD.h) ? null : null !== (FD = this.answerRun("running")) && void 0 !== FD ? FD : this.addRun("running", !1);
        return this.outputLoad = {
          load: DD,
          runId: sD,
          started: JD
        }, this.outputLoad
      }
      addLine(DD) {
        var JD;
        let {
          content: FD,
          worldCodeOutput: UD
        } = DD;
        if (!UD) return;
        this.armLeave();
        const xD = void 0 === UD.load ? null : this.followLoad(UD.load, "started" === UD.kind);
        if ("started" === UD.kind) {
          var uD;
          if (xD && null !== xD.runId) this.updateRun(xD.runId, {
            verdict: "running",
            callbacks: null !== (uD = UD.callbacks) && void 0 !== uD ? uD : [],
            mine: !0 === UD.submittedByYou
          });
          return
        }
        const pD = "notStarted" === UD.kind || "error" === UD.kind && UD.callback === kD.i;
        xD && null !== xD.runId && pD && !xD.started ? this.updateRun(xD.runId, {
          verdict: "failed",
          callbacks: []
        }) : "notStarted" !== UD.kind || null !== (null === xD || void 0 === xD ? void 0 : xD.runId) && (xD || null !== this.answerRun("notStarted")) || this.addRun("notStarted", !1);
        const zD = (0, sD.e)(FD),
          jD = (0, dD.l)(this.state.runs),
          tD = null !== (JD = null === jD || void 0 === jD ? void 0 : jD.id) && void 0 !== JD ? JD : 0,
          eD = (0, dD.d)(UD.kind),
          {
            entries: yD,
            runs: hD
          } = this.entryMerger.add(this.state.entries, this.state.runs, UD, zD, tD, this.deps.now());
        if (this.setState({
            ...this.state,
            entries: yD,
            runs: hD
          }), eD) {
          var rD;
          const DD = {
            text: zD,
            runId: tD,
            mine: null !== (rD = null === jD || void 0 === jD ? void 0 : jD.mine) && void 0 !== rD && rD
          };
          for (const JD of this.errorListeners) JD(DD)
        }
      }
      addActivity(DD) {
        let {
          load: JD,
          windowMs: FD,
          callbacks: kD
        } = DD;
        if (this.armLeave(), this.followLoad(JD, !1).load !== JD) return;
        const sD = this.deps.now(),
          UD = {
            windowMs: FD,
            callbacks: kD.map((DD => {
              let {
                callback: JD,
                runs: FD,
                recentRuns: kD,
                errors: UD,
                ms: xD,
                lastRanMsAgo: dD
              } = DD;
              return {
                callback: JD,
                runs: FD,
                recentRuns: kD,
                errors: UD,
                ms: xD,
                lastRanAt: null === dD ? null : sD - dD
              }
            })).sort(((DD, JD) => DD.callback.localeCompare(JD.callback)))
          };
        this.setState({
          ...this.state,
          activity: UD
        })
      }
      setState(DD) {
        this.state = DD;
        for (const JD of this.listeners) JD()
      }
    }({
      source: new uD.d,
      onNextLeave: UD.e,
      now: Date.now,
      setTimeout: (DD, JD) => {
        window.setTimeout(DD, JD)
      }
    })
  },
  42377: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => sD
    });
    var kD = FD(22);
    class sD {
      subscribeChat(DD) {
        return (0, kD.j)("chat", DD)
      }
      subscribeActivity(DD) {
        return (0, kD.j)("worldCodeCallbackActivity", DD)
      }
      subscribeRuns(DD) {
        return (0, kD.j)("codeBlockRun", DD)
      }
    }
  },
  42301: (DD, JD, FD) => {
    FD.d(JD, {
      A: () => VD,
      D: () => CD,
      E: () => tD,
      G: () => mD,
      I: () => ID,
      M: () => cD,
      Q: () => iD,
      d: () => yD,
      e: () => uD,
      i: () => hD,
      j: () => ZD,
      m: () => dD,
      q: () => zD,
      r: () => eD,
      s: () => rD,
      w: () => SD
    });
    var kD = FD(4147),
      sD = FD(42292);
    const UD = "bloxd-world-code-directory-sync",
      xD = "handles",
      dD = "[INVALID SCHEMATIC PLACEHOLDER]";

    function uD(DD, JD) {
      return `${DD}::${JD}`
    }
    const pD = new Set(["node_modules", ".git"]);

    function zD() {
      return "undefined" !== typeof window && "function" === typeof window.showDirectoryPicker
    }

    function jD() {
      return new Promise(((DD, JD) => {
        const FD = indexedDB.open(UD, 1);
        FD.onupgradeneeded = () => {
          const DD = FD.result;
          DD.objectStoreNames.contains(xD) || DD.createObjectStore(xD)
        }, FD.onsuccess = () => {
          DD(FD.result)
        }, FD.onerror = () => {
          var DD;
          JD(null !== (DD = FD.error) && void 0 !== DD ? DD : new Error("Failed to open directory sync IndexedDB"))
        }
      }))
    }
    async function tD(DD, JD) {
      const FD = await jD();
      try {
        await new Promise(((kD, sD) => {
          const UD = FD.transaction(xD, "readwrite");
          UD.objectStore(xD).put(JD, DD), UD.oncomplete = () => {
            kD()
          }, UD.onerror = () => {
            var DD;
            sD(null !== (DD = UD.error) && void 0 !== DD ? DD : new Error("Failed to store directory handle"))
          }
        }))
      } finally {
        FD.close()
      }
    }
    async function eD(DD) {
      const JD = await jD();
      try {
        return await new Promise(((FD, kD) => {
          const sD = JD.transaction(xD, "readonly").objectStore(xD).get(DD);
          sD.onsuccess = () => {
            var DD;
            FD(null !== (DD = sD.result) && void 0 !== DD ? DD : null)
          }, sD.onerror = () => {
            var DD;
            kD(null !== (DD = sD.error) && void 0 !== DD ? DD : new Error("Failed to load directory handle"))
          }
        }))
      } finally {
        JD.close()
      }
    }
    async function yD(DD) {
      const JD = await jD();
      try {
        await new Promise(((FD, kD) => {
          const sD = JD.transaction(xD, "readwrite");
          sD.objectStore(xD).delete(DD), sD.oncomplete = () => {
            FD()
          }, sD.onerror = () => {
            var DD;
            kD(null !== (DD = sD.error) && void 0 !== DD ? DD : new Error("Failed to clear directory handle"))
          }
        }))
      } finally {
        JD.close()
      }
    }
    async function hD(DD) {
      const JD = {
        mode: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "readwrite"
      };
      return "granted" === await DD.queryPermission(JD) || "granted" === await DD.requestPermission(JD)
    }
    async function rD(DD) {
      if (!zD()) return null;
      try {
        const JD = await window.showDirectoryPicker({
          mode: "readwrite"
        });
        return await tD(DD, JD), JD
      } catch (JD) {
        if (function(DD) {
            return DD instanceof DOMException && "AbortError" === DD.name
          }(JD)) return null;
        throw JD
      }
    }

    function GD(DD) {
      return DD.startsWith(".") || pD.has(DD)
    }

    function BD(DD) {
      if (!DD) return !0;
      const JD = DD.split("/");
      for (const FD of JD)
        if ("" === FD || "." === FD || ".." === FD) return !1;
      return !0
    }
    async function LD(DD, JD, FD) {
      for await (const [UD, xD] of DD.entries()) {
        if ("directory" === xD.kind) {
          if (GD(UD)) continue;
          const DD = JD ? `${JD}/${UD}` : UD;
          if (!BD(DD)) continue;
          await LD(xD, DD, FD);
          continue
        }
        const DD = JD ? `${JD}/${UD}` : UD;
        if (!(0, kD.p)(DD) && !(0, sD.e)(DD)) continue;
        const dD = await xD.getFile();
        FD[DD] = (0, sD.e)(DD) ? await bD(dD) : await dD.text()
      }
    }
    async function SD(DD) {
      const JD = {};
      return await LD(DD, "", JD), JD
    }

    function fD(DD) {
      return !(!DD || DD !== DD.trim() || DD.startsWith("/") || DD.includes("\\") || DD.includes("\0")) && BD(DD)
    }
    async function nD(DD, JD, FD) {
      const kD = JD.split("/"),
        sD = kD[kD.length - 1];
      let UD = DD;
      for (let xD = 0; xD < kD.length - 1; xD++) UD = await UD.getDirectoryHandle(kD[xD], {
        create: FD
      });
      return {
        dir: UD,
        fileName: sD
      }
    }
    async function qD(DD, JD, FD) {
      if (!fD(JD)) throw new Error(`Refusing to write unsafe path: ${JD}`);
      const {
        dir: kD,
        fileName: sD
      } = await nD(DD, JD, !0), UD = await kD.getFileHandle(sD, {
        create: !0
      }), xD = await UD.createWritable();
      await xD.write(FD), await xD.close()
    }
    async function ID(DD, JD, FD) {
      const kD = await async function(DD, JD) {
        if (!fD(JD)) return null;
        try {
          const {
            dir: FD,
            fileName: kD
          } = await nD(DD, JD, !1), sD = await FD.getFileHandle(kD), UD = await sD.getFile();
          return await UD.text()
        } catch (FD) {
          if (FD instanceof DOMException && ("NotFoundError" === FD.name || "NotAllowedError" === FD.name)) return null;
          throw FD
        }
      }(DD, JD);
      kD !== FD && await qD(DD, JD, FD)
    }
    async function cD(DD, JD, FD) {
      if (!(0, kD.p)(JD) && !(0, sD.e)(JD)) throw new Error(`Refusing to write non-allowlisted path: ${JD}`);
      if ((0, sD.e)(JD)) {
        if (await TD(DD, JD) === dD) throw new Error(`Move the binary schematic ${JD} outside the linked folder before syncing its placeholder`)
      }
      await qD(DD, JD, FD)
    }
    async function CD(DD, JD) {
      if (!fD(JD)) throw new Error(`Refusing to remove unsafe path: ${JD}`);
      try {
        const {
          dir: FD,
          fileName: kD
        } = await nD(DD, JD, !1);
        await FD.removeEntry(kD)
      } catch (FD) {
        if (FD instanceof DOMException && ("NotFoundError" === FD.name || "NotAllowedError" === FD.name)) return;
        throw FD
      }
    }
    async function ZD(DD, JD) {
      if (!fD(JD)) return null;
      try {
        const FD = JD.split("/");
        let kD = DD;
        for (const DD of FD) kD = await kD.getDirectoryHandle(DD);
        return kD
      } catch (FD) {
        if (FD instanceof DOMException && ("NotFoundError" === FD.name || "NotAllowedError" === FD.name)) return null;
        throw FD
      }
    }
    async function VD(DD, JD) {
      if ((0, kD.p)(JD) || (0, sD.e)(JD)) {
        if ((0, sD.e)(JD)) {
          if (await TD(DD, JD) === dD) throw new Error(`Refusing to remove a binary schematic: ${JD}`)
        }
        await CD(DD, JD)
      }
    }
    async function bD(DD) {
      if (DD.size > 64) return dD;
      const JD = await DD.text();
      return Array.from(JD).some((DD => {
        const JD = DD.charCodeAt(0);
        return JD < 9 || JD > 13 && JD < 32 || 65533 === JD
      })) ? dD : JD
    }
    async function TD(DD, JD) {
      try {
        const {
          dir: FD,
          fileName: kD
        } = await nD(DD, JD, !1);
        return await bD(await (await FD.getFileHandle(kD)).getFile())
      } catch (FD) {
        if (FD instanceof DOMException && "NotFoundError" === FD.name) return null;
        throw FD
      }
    }
    async function iD(DD, JD) {
      const FD = await SD(DD);
      for (const kD of Object.keys(FD)) kD in JD || (0, sD.e)(kD) || await VD(DD, kD);
      for (const [UD, xD] of Object.entries(JD))((0, kD.p)(UD) || (0, sD.e)(UD)) && await cD(DD, UD, xD)
    }

    function mD(DD, JD) {
      var FD, kD;
      let sD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const UD = null !== (FD = sD.debounceMs) && void 0 !== FD ? FD : 300,
        xD = null !== (kD = sD.pollMs) && void 0 !== kD ? kD : 1e3;
      let dD = !1,
        uD = null,
        pD = null,
        zD = null;
      const jD = () => {
          dD || (uD && clearTimeout(uD), uD = setTimeout((() => {
            uD = null, tD()
          }), UD))
        },
        tD = async () => {
          if (!dD) try {
            if (!await hD(DD, "readwrite")) return;
            const FD = await SD(DD);
            dD || JD(FD)
          } catch (FD) {
            console.error("[WorldCodeDirectorySync] Failed to read watched directory", FD)
          }
        };
      tD();
      const eD = window.FileSystemObserver;
      if (eD) try {
        zD = new eD((() => {
          jD()
        })), zD.observe(DD, {
          recursive: !0
        })
      } catch (yD) {
        console.warn("[WorldCodeDirectorySync] FileSystemObserver unavailable, falling back to polling", yD), zD = null
      }
      return zD || (pD = setInterval((() => {
        jD()
      }), xD)), () => {
        dD = !0, uD && clearTimeout(uD), pD && clearInterval(pD), zD && zD.disconnect()
      }
    }
  },
  41935: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => GD
    });
    var kD = FD(1530),
      sD = FD(66),
      UD = FD(84),
      xD = FD(1447),
      dD = FD(1319),
      uD = FD.n(dD),
      pD = FD(2481),
      zD = FD(1788),
      jD = FD(1536),
      tD = FD(1902),
      eD = FD(2192),
      yD = FD(1896),
      hD = FD(1349);
    const rD = 14;

    function GD(DD) {
      let {
        className: JD,
        triggerElementRef: FD,
        options: dD
      } = DD;
      const {
        t: GD
      } = (0, xD.I)(), [BD, LD] = (0, sD.useState)(!1), [SD, fD] = (0, sD.useState)({
        x: 0,
        y: 0
      }), nD = (0, sD.useRef)(null);
      (0, sD.useEffect)((() => {
        let DD = null;
        const JD = JD => {
            DD = {
              x: JD.clientX,
              y: JD.clientY
            }
          },
          kD = JD => {
            if (null === DD || !(0, yD.e)(DD, JD)) return;
            DD = null;
            const FD = rD * (0, pD.getRemInPx)();
            fD({
              x: Math.min(JD.clientX, window.innerWidth - FD - 5),
              y: JD.clientY
            }), LD((DD => !DD))
          },
          sD = DD => {
            var JD;
            null !== (JD = nD.current) && void 0 !== JD && JD.contains(DD.relatedTarget) || LD(!1)
          },
          UD = FD.current;
        return UD.addEventListener("pointerdown", JD), UD.addEventListener("pointerup", kD), UD.addEventListener("mouseleave", sD), () => {
          UD.removeEventListener("pointerdown", JD), UD.removeEventListener("pointerup", kD), UD.removeEventListener("mouseleave", sD)
        }
      }), [FD]), (0, sD.useEffect)((() => {
        if (BD) return (0, eD.e)("pointerdown", (DD => {
          !nD.current || nD.current.contains(DD.target) || FD.current.contains(DD.target) || LD(!1)
        }))
      }), [BD, FD]), (0, sD.useLayoutEffect)((() => {
        if (!BD || !nD.current) return;
        const DD = nD.current.getBoundingClientRect().height,
          JD = Math.max(5, window.innerHeight - DD - 5);
        SD.y > JD && fD({
          x: SD.x,
          y: JD
        })
      }), [BD, SD]), (0, jD.o)("popup", nD, (() => {
        LD(!1)
      }), BD);
      const qD = dD.filter((DD => !1 !== DD.show));
      return BD && 0 !== qD.length ? (0, UD.createPortal)((0, hD.jsx)(kD.e, {
        level: 3,
        surface: "raised",
        ref: nD,
        className: uD()("FloatingActions", {
          [JD]: JD
        }),
        style: {
          width: `${rD}rem`,
          top: SD.y,
          left: SD.x
        },
        children: qD.map((DD => {
          let {
            icon: JD,
            text: FD,
            onPointerDown: kD,
            analyticsClick: sD
          } = DD;
          return (0, hD.jsxs)("div", {
            className: "FloatingAction",
            "data-pad-focusable": !0,
            onPointerUp: DD => {
              void 0 !== sD && (0, tD.reportAnalyticsClick)(sD), kD(DD), LD(!1), DD.stopPropagation()
            },
            children: [(0, hD.jsx)(zD.e, {
              name: JD
            }), (0, hD.jsx)("div", {
              children: GD(FD)
            })]
          }, FD)
        }))
      }), function() {
        var DD;
        return null !== (DD = document.querySelector(".WholeAppWrapperInner")) && void 0 !== DD ? DD : document.body
      }()) : null
    }
  },
  41944: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => jD
    });
    var kD = FD(2742),
      sD = FD(4173),
      UD = FD(41951),
      xD = FD(41959);
    const dD = {
      kick: "lobbyManageEntry:kicked",
      ban: "lobbyManageEntry:banned",
      unban: "lobbyManageEntry:unbanned"
    };

    function uD(DD, JD) {
      return async () => function(DD, JD, FD) {
        return null === JD ? {
          message: {
            key: "lobbyManageEntry:noAnswer"
          },
          next: null
        } : JD.ok ? {
          message: {
            key: dD[DD.type]
          },
          next: FD
        } : {
          message: {
            fromServer: JD.message
          },
          next: null
        }
      }(DD, await (0, UD.g)(DD), JD())
    }

    function pD(DD) {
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
        run: uD({
          type: "ban",
          name: DD
        }, (() => function(DD) {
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
            run: uD({
              type: "unban",
              name: DD
            }, (() => null))
          }
        }(DD)))
      }
    }

    function zD(DD, JD) {
      if (null === DD) return [];
      const FD = [],
        kD = function(DD, JD) {
          var FD, kD;
          return null !== (FD = null !== (kD = DD.here.find((DD => DD.name === JD))) && void 0 !== kD ? kD : DD.away.find((DD => DD.name === JD))) && void 0 !== FD ? FD : null
        }(DD, JD);
      var UD, dD;
      null !== kD && void 0 !== kD && kD.can.kick && FD.push((UD = JD, dD = kD.can.ban, {
        kind: "act",
        icon: "person-falling-burst",
        text: "lobbyManageEntry:kick",
        destructive: !1,
        confirm: null,
        analyticsClick: {
          id: "lobby_manage.kick",
          value: "profile_card"
        },
        run: uD({
          type: "kick",
          name: UD
        }, (() => dD ? pD(UD) : null))
      })), null !== kD && void 0 !== kD && kD.can.ban && FD.push(pD(JD));
      const zD = null !== kD && (0, xD.k)(kD).length > 0;
      let jD = "lobbyManageEntry:manageLobby";
      return zD && (jD = "none" === kD.role ? "lobbyManageEntry:giveRole" : "lobbyManageEntry:changeRole"), FD.push({
        kind: "leave",
        icon: "users-gear",
        text: jD,
        destructive: !1,
        onClick: () => {
          (0, sD.f)({
            page: "players",
            focusName: JD,
            source: zD ? "profile_card_role" : "profile_card"
          })
        }
      }), FD
    }

    function jD(DD) {
      var JD;
      return zD(null !== (JD = kD.e.get("lobbyManage")) && void 0 !== JD ? JD : null, DD)
    }
  },
  37991: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => tD,
      d: () => yD
    });
    var kD = FD(66),
      sD = FD(1748),
      UD = FD(1447),
      xD = FD(1875),
      dD = FD(6275),
      uD = FD(7673),
      pD = FD(1530),
      zD = FD(1558),
      jD = FD(1349);

    function tD(DD) {
      let {
        loading: JD,
        schematics: FD,
        onSchematicPicked: kD,
        selectedSchematicIdList: sD = [],
        disableAutoExport: uD
      } = DD;
      const {
        t: pD
      } = (0, UD.I)();
      return (0, jD.jsxs)("div", {
        className: "SchematicList",
        children: [JD && (0, jD.jsx)(xD.c, {}), !JD && 0 === FD.length && (0, jD.jsx)("div", {
          className: "NoSchematicsText",
          children: pD("worldBuilder:noSavedSchematic")
        }), !JD && FD.map((DD => (0, jD.jsx)(dD.h, {
          source: {
            type: "schematic",
            schematic: DD
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            kD(DD)
          },
          isSelected: sD.includes(DD.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: DD.isAutoExported && uD,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, DD.schematicId)))]
      })
    }

    function eD(DD) {
      let {
        ownedSchematics: JD,
        currentWorldSchematicId: FD,
        onClose: sD
      } = DD;
      const {
        t: xD
      } = (0, UD.I)(), [dD, eD] = (0, kD.useState)(null);
      return (0, jD.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === dD && (0, jD.jsxs)(jD.Fragment, {
          children: [(0, jD.jsx)(zD.c, {
            role: "heading",
            "aria-level": 1,
            children: xD("worldBuilder:schematicList")
          }), (0, jD.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, jD.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: xD("worldBuilder:clickSchematicForOptions")
            }), (0, jD.jsx)(pD.e, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, jD.jsx)(tD, {
                loading: !1,
                schematics: JD,
                onSchematicPicked: DD => {
                  eD(DD)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== dD && (0, jD.jsx)(uD.j, {
          schematic: dD,
          inSourceWorld: dD.schematicId === FD,
          onSchematicUpdate: DD => {
            eD(DD)
          },
          onClose: () => {
            eD(null), sD()
          }
        })]
      })
    }

    function yD(DD) {
      let {
        ownedSchematics: JD,
        currentWorldSchematicId: FD,
        onClose: kD
      } = DD;
      sD.NotificationProvider.showCustomPopup({
        body: DD => (0, jD.jsx)(eD, {
          ownedSchematics: JD,
          currentWorldSchematicId: FD,
          onClose: DD
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: kD,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  38212: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => ID,
      d: () => nD,
      f: () => qD,
      j: () => yD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(66),
      xD = FD(84),
      dD = FD(1763),
      uD = FD(1862),
      pD = FD(1761),
      zD = FD(1536),
      jD = FD(1447),
      tD = FD(38221),
      eD = FD(1349);

    function yD(DD) {
      const [JD, FD] = (0, UD.useState)((() => (0, tD.o)(DD)));
      return (0, UD.useEffect)((() => (FD((0, tD.o)(DD)), (0, tD.M)((() => {
        FD((0, tD.o)(DD))
      })))), [DD]), JD
    }

    function hD(DD, JD) {
      "function" === typeof DD ? DD(JD) : DD && (DD.current = JD)
    }

    function rD(DD) {
      let {
        tutorial: JD,
        step: FD,
        enabled: kD = !0
      } = DD;
      const sD = yD(JD);
      return kD && sD === FD
    }

    function GD(DD, JD) {
      const FD = (0, tD.r)(DD),
        kD = FD.indexOf(JD);
      return !FD.slice(kD + 1).some((JD => (0, tD.A)(DD, JD)))
    }

    function BD(DD, JD, FD, kD) {
      let {
        tutorial: sD,
        step: UD,
        waitForClick: xD = !1,
        onPrevious: dD
      } = DD;
      const uD = JD && (0, tD.w)(sD, UD),
        pD = JD && !GD(sD, UD),
        jD = xD ? kD : FD;
      let eD = null;
      uD ? eD = () => {
        null === dD || void 0 === dD || dD(), (0, tD.u)(sD, UD)
      } : pD && (eD = () => {
        (0, tD.l)(sD)
      }), (0, zD.o)("popup", null !== jD && void 0 !== jD ? jD : FD, eD, JD && null !== jD, null, uD ? void 0 : "controller:menusSkipTutorial")
    }

    function LD(DD) {
      let {
        tutorial: JD,
        step: FD,
        text: kD,
        waitForClick: sD = !1,
        onPrevious: UD
      } = DD;
      const {
        t: xD
      } = (0, jD.I)(), dD = GD(JD, FD);
      return (0, eD.jsxs)(eD.Fragment, {
        children: [(0, eD.jsx)("div", {
          className: "TutorialStepText",
          children: kD
        }), (0, eD.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, tD.w)(JD, FD) && (0, eD.jsx)(uD.l, {
            className: "TutorialStepButton",
            onClick: () => {
              null === UD || void 0 === UD || UD(), (0, tD.u)(JD, FD)
            },
            children: xD("tutorial:back")
          }), !sD && (0, eD.jsx)(uD.h, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, tD.e)(FD)
            },
            padDefaultFocus: !0,
            children: xD(dD ? "tutorial:done" : "tutorial:next")
          }), !dD && (0, eD.jsx)(uD.l, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, tD.l)(JD)
            },
            children: xD("tutorial:skip")
          })]
        })]
      })
    }
    const SD = 6;

    function fD(DD) {
      let {
        rect: JD,
        margin: FD
      } = DD;
      const kD = Math.max(0, JD.top - FD),
        sD = JD.bottom + FD,
        UD = Math.max(0, JD.left - FD),
        xD = JD.right + FD;
      return (0, eD.jsxs)(eD.Fragment, {
        children: [(0, eD.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: kD
          }
        }), (0, eD.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: sD,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, eD.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: kD,
            left: 0,
            width: UD,
            height: sD - kD
          }
        }), (0, eD.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: kD,
            left: xD,
            right: 0,
            height: sD - kD
          }
        })]
      })
    }

    function nD(DD) {
      let {
        target: JD,
        placement: FD,
        boxRef: kD,
        className: uD,
        spotlight: zD = !0,
        spotlightMargin: jD = SD,
        children: tD
      } = DD;
      const {
        getArrowProps: yD,
        getTooltipProps: hD,
        setTooltipRef: rD,
        setTriggerRef: GD,
        update: BD
      } = (0, dD.d)({
        placement: FD,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, jD]
      });
      (0, UD.useLayoutEffect)((() => {
        GD(JD)
      }), [JD, GD]);
      const LD = function(DD, JD) {
        const [FD, kD] = (0, UD.useState)(null);
        return (0, UD.useEffect)((() => {
          if (!JD || !DD) return void kD(null);
          let FD = 0,
            sD = null;
          const UD = () => {
            const JD = DD.getBoundingClientRect();
            sD && JD.left === sD.left && JD.top === sD.top && JD.width === sD.width && JD.height === sD.height || (sD = JD, kD(JD)), FD = requestAnimationFrame(UD)
          };
          return UD(), () => {
            cancelAnimationFrame(FD)
          }
        }), [DD, JD]), FD
      }(JD, zD);
      (0, UD.useEffect)((() => {
        null === BD || void 0 === BD || BD()
      }), [LD, BD]), (0, UD.useEffect)((() => {
        if (zD || !JD || !BD) return;
        const DD = new ResizeObserver((() => {
          BD()
        }));
        return DD.observe(JD), JD.parentElement && DD.observe(JD.parentElement), () => {
          DD.disconnect()
        }
      }), [JD, zD, BD]), (0, UD.useEffect)((() => {
        zD && (null === JD || void 0 === JD || JD.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [JD, zD]);
      const nD = (0, UD.useCallback)((DD => {
        rD(DD), kD && (kD.current = DD)
      }), [rD, kD]);
      return (0, xD.createPortal)((0, eD.jsxs)(eD.Fragment, {
        children: [LD && (0, eD.jsx)(fD, {
          rect: LD,
          margin: jD
        }), (0, eD.jsxs)("div", {
          ref: nD,
          ...hD({
            className: sD()("tooltip-container SmallTextLight TutorialStep", uD)
          }),
          children: [tD, (0, eD.jsx)("div", {
            ...yD({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, pD.k)())
    }
    const qD = (0, UD.forwardRef)((function(DD, JD) {
      let {
        placement: FD = "right",
        children: kD,
        ...sD
      } = DD;
      const xD = rD(sD),
        dD = (0, UD.useRef)(null),
        uD = (0, UD.useRef)(null);
      BD(sD, xD, dD, uD);
      const [pD, zD] = (0, UD.useState)(null), jD = kD.ref, tD = (0, UD.useCallback)((DD => {
        uD.current = DD, zD(DD), hD(JD, DD), hD(jD, DD)
      }), [JD, jD]);
      return (0, eD.jsxs)(eD.Fragment, {
        children: [(0, UD.cloneElement)(kD, {
          ref: tD
        }), xD && (0, eD.jsx)(nD, {
          target: pD,
          placement: FD,
          boxRef: dD,
          children: (0, eD.jsx)(LD, {
            ...sD
          })
        })]
      })
    }));

    function ID(DD) {
      const JD = rD(DD),
        FD = (0, UD.useRef)(null);
      return BD(DD, JD, FD, null), JD ? (0, xD.createPortal)((0, eD.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, eD.jsx)("div", {
          ref: FD,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, eD.jsx)(LD, {
            ...DD
          })
        })
      }), (0, pD.k)()) : null
    }
  },
  38221: (DD, JD, FD) => {
    FD.d(JD, {
      A: () => cD,
      C: () => ED,
      G: () => YD,
      I: () => MD,
      L: () => KD,
      M: () => ND,
      d: () => uD,
      e: () => VD,
      i: () => dD,
      l: () => mD,
      o: () => CD,
      r: () => nD,
      u: () => iD,
      w: () => TD
    });
    var kD = FD(27);
    const sD = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      UD = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      xD = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      dD = UD.filter((DD => "docsButton" !== DD)),
      uD = xD.filter((DD => "aiHelperButton" !== DD)),
      pD = "codeEditorTutorials",
      zD = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      jD = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let tD = null,
      eD = null;
    const yD = new Set,
      hD = new Set;
    let rD = null;
    const GD = new Set,
      BD = new Set;

    function LD() {
      BD.forEach((DD => {
        DD()
      }))
    }

    function SD() {
      if (!tD) {
        const DD = kD.h.getItem(pD);
        tD = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof DD && null !== DD ? DD : {}
        }
      }
      return tD
    }

    function fD(DD) {
      const JD = SD();
      JD[DD] || (tD = {
        ...JD,
        [DD]: !0
      }, kD.h.setItem(pD, tD))
    }

    function nD(DD) {
      return "docsOverview" === DD ? UD : "aiHelperOverview" === DD ? xD : eD ? sD[eD] : []
    }

    function qD(DD) {
      return ("worldCodeButton" !== DD || !SD().worldCodeIntroShown) && !GD.has(DD)
    }

    function ID(DD) {
      var JD;
      return (null === (JD = rD) || void 0 === JD ? void 0 : JD.name) === DD ? rD.stepsDone : yD
    }

    function cD(DD, JD) {
      if (! function(DD) {
          return rD ? rD.name === DD : "welcome" === DD
        }(DD) || !qD(JD) || ID(DD).has(JD)) return !1;
      if (rD) return !0;
      const FD = zD[JD];
      return FD ? !SD()[FD] || hD.has(JD) : !SD()[jD[DD]]
    }

    function CD(DD) {
      var JD;
      return null !== (JD = nD(DD).find((JD => cD(DD, JD)))) && void 0 !== JD ? JD : null
    }

    function ZD(DD) {
      var JD;
      fD(jD[DD]), (null === (JD = rD) || void 0 === JD ? void 0 : JD.name) === DD && (rD = null)
    }

    function VD(DD) {
      const JD = (rD ? [rD.name] : ["welcome", "docsOverview"]).find((JD => CD(JD) === DD));
      if (!JD) return;
      ID(JD).add(DD);
      const FD = zD[DD];
      FD && (fD(FD), rD || hD.add(DD)), null === CD(JD) && ZD(JD), LD()
    }

    function bD(DD, JD) {
      const FD = nD(DD),
        kD = ID(DD);
      for (let sD = FD.indexOf(JD) - 1; sD >= 0; sD--)
        if (kD.has(FD[sD]) && qD(FD[sD])) return FD[sD];
      return null
    }

    function TD(DD, JD) {
      return null !== bD(DD, JD)
    }

    function iD(DD, JD) {
      const FD = bD(DD, JD);
      FD && (ID(DD).delete(FD), LD())
    }

    function mD(DD) {
      ZD(DD), "welcome" === DD && nD("welcome").forEach((DD => {
        const JD = zD[DD];
        JD && fD(JD)
      })), LD()
    }

    function KD(DD) {
      rD = {
        name: DD,
        stepsDone: new Set
      }, LD()
    }

    function ED() {
      (rD || 0 !== yD.size || 0 !== hD.size) && (rD = null, yD.clear(), hD.clear(), LD())
    }

    function YD(DD, JD) {
      const FD = JD ? DD : eD === DD ? null : eD;
      FD !== eD && (eD = FD, LD())
    }

    function MD(DD, JD) {
      GD.has(DD) === JD && (JD ? GD.delete(DD) : GD.add(DD), LD())
    }

    function ND(DD) {
      return BD.add(DD), () => {
        BD.delete(DD)
      }
    }
  },
  41328: (DD, JD, FD) => {
    FD.d(JD, {
      B: () => jD,
      F: () => LD,
      J: () => GD,
      L: () => BD,
      P: () => fD,
      b: () => sD,
      e: () => yD,
      g: () => xD,
      k: () => hD,
      o: () => SD,
      r: () => tD,
      v: () => nD,
      w: () => UD,
      z: () => zD
    });
    var kD = FD(2673);
    const sD = [{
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

    function UD(DD) {
      return (0, kD.r)(DD.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function xD(DD, JD) {
      const {
        numLines: FD,
        charsPerLine: kD
      } = sD[JD];
      return qD(DD, FD, kD, !1)
    }
    const dD = 7 / 8,
      uD = .25,
      pD = 8;

    function zD(DD, JD) {
      return {
        width: Math.min(DD, pD) - 2 * uD,
        height: Math.min(JD, pD) - 2 * uD
      }
    }

    function jD(DD, JD, FD) {
      const kD = zD(DD, JD),
        {
          numLines: UD,
          charsPerLine: xD
        } = sD[FD];
      return {
        numLines: Math.max(1, Math.floor(UD / dD * kD.height)),
        charsPerLine: Math.max(1, Math.floor(xD * kD.width))
      }
    }

    function tD(DD, JD, FD, kD) {
      const {
        numLines: sD,
        charsPerLine: UD
      } = jD(FD, kD, JD);
      return qD(DD, sD, UD, !1)
    }
    const eD = Math.max(...sD.map(((DD, JD) => {
        const {
          numLines: FD,
          charsPerLine: kD
        } = jD(pD, pD, JD);
        return FD * (3 * kD + 1)
      }))),
      yD = (Math.max(17e3, eD + 1e3), 32e3);

    function hD(DD) {
      return DD.slice(0, yD)
    }
    const rD = 512e3,
      GD = 64,
      BD = rD;

    function LD(DD) {
      const JD = Math.max(0, BD - DD);
      return Math.min(rD, JD)
    }

    function SD(DD, JD) {
      return DD.slice(0, LD(JD))
    }
    const fD = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      wp: {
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

    function nD(DD, JD) {
      const {
        numLines: FD,
        charsPerLine: kD
      } = fD[JD];
      return qD(DD, FD, kD, !1)
    }

    function qD(DD, JD, FD, kD, sD) {
      (sD || kD) && (DD = DD.slice(0, null !== sD && void 0 !== sD ? sD : JD * FD));
      const UD = DD.split("\n");
      if (UD.length > JD && UD.splice(JD, UD.length - JD), !kD)
        for (let xD = 0; xD < UD.length; xD++) {
          const DD = UD[xD];
          DD.length > FD && (UD[xD] = DD.substring(0, FD), UD.length < JD && UD.splice(xD + 1, 0, DD.substring(FD)))
        }
      return UD.join("\n")
    }
  },
  42345: (DD, JD, FD) => {
    function kD(DD, JD) {
      return null === DD || null === JD ? DD === JD : DD[0] === JD[0] && DD[1] === JD[1] && DD[2] === JD[2]
    }

    function sD(DD) {
      return [DD[0] + .5, DD[1] + .5, DD[2] + .5]
    }
    FD.d(JD, {
      c: () => sD,
      f: () => kD
    })
  },
  42277: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => uD,
      g: () => dD
    });
    const kD = {
        files: {
          "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
          "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
        },
        dependencies: [],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  debugLog: () => debugLog\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:debugLog.ts\nfunction debugLog(message) {\n  console.log(`[debug] ${message}`);\n}\n\n// world-code-plugin:index.ts\nonPlayerJoin = (player) => {\n  api.log(`Player ${player} joined - Love from Debug Plugin!`);\n};\n',
        types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
      },
      sD = {
        files: {
          "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\n\nexport type DialogueOpts = {\n\t/** Shown above the line, such as a name. */\n\tspeakerName?: string | CustomTextStyling\n\t/** A preset such as "regular" or "gruff", or every synth parameter. Omit for a silent line. */\n\tvoice?: SpeechVoice\n\t/** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n\tdurationMs?: number\n}\n\nconst hideTimeouts: Record<PlayerId, TimeoutId> = {}\n\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item\'s icon inline\n * @param opts - The speaker\'s name, the voice that reads it out, and how long it stays up\n */\nexport function sayDialogue(playerId: PlayerId, text: DialogueText, opts: DialogueOpts = {}) {\n\tif (hideTimeouts[playerId] !== undefined) {\n\t\tclearTimeout(hideTimeouts[playerId])\n\t\t// Cleared first, so a line said again replays rather than matching the value already set\n\t\tapi.setClientOption(playerId, "dialogue", null)\n\t}\n\tapi.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice })\n\thideTimeouts[playerId] = setTimeout(\n\t\t() => {\n\t\t\tclearDialogue(playerId)\n\t\t},\n\t\topts.durationMs ?? DEFAULT_DURATION_MS,\n\t\tplayerId,\n\t)\n}\n\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\nexport function clearDialogue(playerId: PlayerId) {\n\tif (hideTimeouts[playerId] === undefined) {\n\t\treturn\n\t}\n\tclearTimeout(hideTimeouts[playerId])\n\tdelete hideTimeouts[playerId]\n\tapi.setClientOption(playerId, "dialogue", null)\n}\n\nonPlayerLeave = (playerId: PlayerId) => {\n\tdelete hideTimeouts[playerId]\n}\n'
        },
        dependencies: ["helpers"],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  clearDialogue: () => clearDialogue,\n  sayDialogue: () => sayDialogue\n});\nmodule.exports = __toCommonJS(index_exports);\nvar import_helpers = require("@plugins/helpers");\nvar DEFAULT_DURATION_MS = 6e3;\nvar hideTimeouts = {};\nfunction sayDialogue(playerId, text, opts = {}) {\n  if (hideTimeouts[playerId] !== void 0) {\n    (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n    api.setClientOption(playerId, "dialogue", null);\n  }\n  api.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice });\n  hideTimeouts[playerId] = (0, import_helpers.setTimeout)(\n    () => {\n      clearDialogue(playerId);\n    },\n    opts.durationMs ?? DEFAULT_DURATION_MS,\n    playerId\n  );\n}\nfunction clearDialogue(playerId) {\n  if (hideTimeouts[playerId] === void 0) {\n    return;\n  }\n  (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n  delete hideTimeouts[playerId];\n  api.setClientOption(playerId, "dialogue", null);\n}\nonPlayerLeave = (playerId) => {\n  delete hideTimeouts[playerId];\n};\n',
        types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every synth parameter. Omit for a silent line. */\n    voice?: SpeechVoice;\n    /** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n    durationMs?: number;\n};\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item's icon inline\n * @param opts - The speaker's name, the voice that reads it out, and how long it stays up\n */\ndeclare function sayDialogue(playerId: PlayerId, text: DialogueText, opts?: DialogueOpts): void;\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\ndeclare function clearDialogue(playerId: PlayerId): void;\n\nexport { clearDialogue, sayDialogue };\nexport type { DialogueOpts };\n"
      },
      UD = {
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
      xD = {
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
      dD = {
        debug: {
          name: "debug",
          specifier: "@plugins/debug",
          sourceVfsPath: "/node_modules/@plugins/debug/index.ts",
          typesVfsPath: "/node_modules/@plugins/debug/index.d.ts",
          files: kD.files,
          dependencies: kD.dependencies,
          bundledSource: kD.bundledSource,
          types: kD.types
        },
        dialogue: {
          name: "dialogue",
          specifier: "@plugins/dialogue",
          sourceVfsPath: "/node_modules/@plugins/dialogue/index.ts",
          typesVfsPath: "/node_modules/@plugins/dialogue/index.d.ts",
          files: sD.files,
          dependencies: sD.dependencies,
          bundledSource: sD.bundledSource,
          types: sD.types
        },
        helpers: {
          name: "helpers",
          specifier: "@plugins/helpers",
          sourceVfsPath: "/node_modules/@plugins/helpers/index.ts",
          typesVfsPath: "/node_modules/@plugins/helpers/index.d.ts",
          files: UD.files,
          dependencies: UD.dependencies,
          bundledSource: UD.bundledSource,
          types: UD.types
        },
        sessionBasedGame: {
          name: "sessionBasedGame",
          specifier: "@plugins/sessionBasedGame",
          sourceVfsPath: "/node_modules/@plugins/sessionBasedGame/index.ts",
          typesVfsPath: "/node_modules/@plugins/sessionBasedGame/index.d.ts",
          files: xD.files,
          dependencies: xD.dependencies,
          bundledSource: xD.bundledSource,
          types: xD.types
        }
      };

    function uD(DD) {
      const JD = [],
        FD = new Set,
        kD = DD => {
          if (FD.has(DD)) return;
          const sD = dD[DD];
          if (sD) {
            FD.add(DD);
            for (const DD of sD.dependencies) kD(DD);
            JD.push(DD)
          }
        };
      for (const sD of DD) kD(sD);
      return JD
    }
  },
  42287: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => uD,
      g: () => dD,
      h: () => xD,
      k: () => UD,
      m: () => pD,
      q: () => zD,
      u: () => yD,
      x: () => eD,
      z: () => tD
    });
    var kD = FD(757);
    const sD = ["quickjs", "ses"];

    function UD(DD) {
      return sD.includes(DD)
    }

    function xD(DD) {
      return DD === kD.g || DD === kD.j
    }

    function dD(DD, JD) {
      return DD === kD.g && JD === kD.j || DD === kD.j && JD === kD.g
    }

    function uD(DD) {
      const JD = kD.j in DD,
        FD = kD.g in DD;
      return JD && FD ? null : JD ? kD.j : FD ? kD.g : null
    }

    function pD(DD, JD, FD) {
      const kD = `${JD}/`;
      return DD.filter((DD => DD.startsWith(kD))).map((DD => [DD, `${FD}/${DD.slice(kD.length)}`]))
    }

    function zD(DD, JD) {
      let FD = 0;
      for (const [kD, sD] of Object.entries(DD)) kD !== JD && (FD += sD.length);
      return FD
    }
    const jD = "@plugins/";

    function tD(DD) {
      return `${jD}${DD}`
    }

    function eD(DD, JD) {
      return `/node_modules/@plugins/${DD}/${JD}`
    }

    function yD(DD) {
      if (!DD.startsWith(jD)) return null;
      const JD = DD.slice(jD.length);
      return function(DD) {
        return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(DD)
      }(JD) ? JD : null
    }
  },
  42292: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => dD,
      g: () => sD,
      i: () => xD,
      j: () => uD,
      l: () => UD
    });
    var kD = FD(4147);
    const sD = 5,
      UD = "[SCHEMATIC]",
      xD = 1024e4;

    function dD(DD) {
      return DD.endsWith(".bloxdschem") && (0, kD.p)(DD.slice(0, -11) + ".ts") && DD.length <= 64
    }

    function uD(DD) {
      return Object.fromEntries(Object.keys(DD).map((DD => [DD, UD])))
    }
  },
  41968: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);