export const id = 266;
export const ids = [266];
export const modules = {
  42267: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => cU
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(5701),
      KU = eU(22),
      TU = eU(3241),
      wU = eU(5487),
      qU = eU(2736),
      uU = eU(15),
      AU = eU(2648),
      lU = eU(42275),
      JU = eU(4093),
      WU = eU(5618),
      aU = eU(5037),
      zU = eU(5019),
      fU = eU(5010),
      tU = eU(6768),
      HU = eU(42278),
      DU = eU(3214),
      RU = eU(2742),
      LU = (eU(42295), eU(1435));

    function SU(UU) {
      for (let eU = UU.length - 1; eU >= 0; eU--) {
        const nU = "string" === typeof(jU = UU[eU]) ? jU : "str" in jU && "string" === typeof jU.str ? jU.str : "";
        if ("" !== nU.trim()) return nU
      }
      var jU;
      return ""
    }

    function cU(UU) {
      let {
        messages: jU,
        reportedPlayers: eU
      } = UU;
      return (0, LU.jsx)(LU.Fragment, {
        children: jU.map((UU => (0, LU.jsx)(NU, {
          message: UU,
          reportedPlayers: eU
        }, UU.clientChatMsgId)))
      })
    }
    const NU = (0, nU.memo)((function(UU) {
      var jU;
      let {
        message: eU,
        reportedPlayers: FU
      } = UU;
      const cU = (0, nU.useRef)(null),
        [NU] = (0, nU.useState)(DU.k),
        {
          author: XU
        } = eU,
        oU = null === XU || void 0 === XU ? void 0 : XU.id,
        EU = null !== (jU = null === XU || void 0 === XU ? void 0 : XU.name) && void 0 !== jU ? jU : void 0,
        BU = (0, qU.d)(EU),
        ZU = null !== XU && void 0 !== XU && XU.profileEffect ? JU.f[XU.profileEffect] : void 0,
        rU = null !== XU && !XU.local,
        {
          worldCodeLineId: YU
        } = eU,
        IU = (0, RU.h)("hiddenPlayerNames", (UU => (0, WU.m)(rU, EU, UU))),
        GU = null === eU.serverChatMsgId || null === XU ? null : {
          text: SU(eU.content),
          hiddenFromReplay: eU.hiddenFromReplay,
          serverChatMsgId: eU.serverChatMsgId,
          authorId: XU.id
        },
        hU = (0, wU.e)(rU && null !== EU && void 0 !== EU ? EU : null),
        VU = (0, fU.i)(cU);
      (0, nU.useEffect)((() => () => {
        fU.c.closeIfOwner(cU)
      }), []);
      const yU = null !== XU && null !== YU,
        iU = [];
      rU && null !== GU && !FU.includes(oU) && iU.push({
        icon: "flag",
        text: yU ? "general:reportPlayer" : "general:report",
        onClick: () => {
          KU.m.Au("OpenReportMenu", {
            playerEId: oU,
            playerName: EU,
            DK: GU,
            serverChatMsgId: GU.serverChatMsgId
          })
        }
      }), null !== YU && iU.push({
        icon: "flag",
        text: yU ? "general:reportGameMessage" : "general:report",
        onClick: () => {
          KU.m.Au("OpenReportMenu", {
            playerEId: null,
            playerName: void 0,
            DK: {
              text: (0, pU.b)(eU.content),
              hiddenFromReplay: eU.hiddenFromReplay
            },
            serverChatMsgId: YU
          })
        }
      });
      const gU = rU && void 0 !== EU ? (0, tU.b)(hU, EU, GU) : [];
      return (0, LU.jsxs)("div", {
        ref: cU,
        className: OU()("MessageWrapper", {
          ChatMsgSelectWrapper: oU,
          Still: NU
        }),
        "data-replay-hidden": eU.hiddenFromReplay ? "" : void 0,
        onContextMenu: IU ? UU => {
          (0, aU.e)(cU, UU, {
            ...(0, WU.i)(oU, EU),
            showLocation: !1,
            status: null,
            extraActions: iU,
            moderationActions: (0, HU.b)(EU),
            friendRequestSource: "chat"
          }, uU.e.get("isTouchScreen"))
        } : void 0,
        onPointerDown: IU ? UU => {
          (0, zU.b)(UU, (() => (0, WU.i)(oU, EU).playerSocialPreview))
        } : void 0,
        children: [ZU && (0, LU.jsx)(ZU, {
          className: "ChatMessageBackground",
          simple: !0
        }), (rU || null !== YU) && !VU && (0, LU.jsx)(lU.e, {
          className: "ChatFloatingActions",
          triggerElementRef: cU,
          options: [...iU.map((UU => {
            let {
              icon: jU,
              text: eU,
              onClick: nU
            } = UU;
            return {
              icon: jU,
              text: eU,
              onPointerDown: nU
            }
          })), ...gU, {
            icon: "user-plus",
            text: "socialBar:sendFriendRequest",
            onPointerDown: UU => {
              (0, TU.g)(EU, "chat")
            },
            analyticsClick: {
              id: "social.add_friend",
              value: "chat"
            },
            show: IU && "blocked" !== hU
          }]
        }), (0, LU.jsx)(AU.c, {
          text: eU.content,
          friendBadgeFor: BU ? EU : void 0
        }, eU.clientChatMsgId)]
      }, eU.clientChatMsgId)
    }))
  },
  42577: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      CodeEditor: () => wF
    });
    var nU = eU(70),
      FU = eU(22),
      OU = eU(1970),
      pU = eU(460),
      KU = eU(2690),
      TU = eU(42583),
      wU = eU(42598),
      qU = eU(2742),
      uU = eU(3536),
      AU = eU(1475),
      lU = eU(1621),
      JU = eU(7146),
      WU = eU(4340),
      aU = eU(1979),
      zU = eU(113),
      fU = eU(2656),
      tU = eU(1985),
      HU = eU(1406),
      DU = eU.n(HU),
      RU = eU(1527),
      LU = eU(448),
      SU = eU(811),
      cU = eU(4335),
      NU = eU(42618),
      XU = eU(789),
      oU = eU(41751),
      EU = eU(474),
      BU = eU(1899),
      ZU = eU(1858),
      rU = eU(1853),
      YU = eU(4290),
      IU = eU(1435);

    function GU(UU) {
      let {
        peers: jU
      } = UU;
      const [eU, FU] = (0, nU.useState)(null), OU = (0, qU.j)("players"), pU = (0, nU.useRef)(jU);
      jU.length > 0 && (pU.current = jU);
      const KU = pU.current;
      return 0 === KU.length ? null : (0, IU.jsx)("div", {
        className: "CodeEditorPresence",
        children: KU.map((UU => {
          var jU, nU;
          const pU = null !== (jU = null === (nU = OU.byId[UU.playerId]) || void 0 === nU ? void 0 : nU.cosmetics) && void 0 !== jU ? jU : {};
          return (0, IU.jsxs)("div", {
            className: DU()("PresenceIcon", {
              Viewer: !UU.isEditor
            }),
            style: {
              backgroundColor: UU.colour
            },
            onMouseEnter: () => {
              FU(UU.playerId)
            },
            onMouseLeave: () => {
              FU(null)
            },
            children: [(0, IU.jsx)(YU.b, {
              cosmetics: pU
            }), eU === UU.playerId && (0, IU.jsx)("div", {
              className: "PresenceTooltip",
              style: {
                backgroundColor: UU.colour
              },
              children: UU.playerName
            })]
          }, UU.playerId)
        }))
      })
    }
    var hU = eU(1162),
      VU = eU(42601),
      yU = eU(42275),
      iU = eU(42622);

    function gU(UU) {
      const jU = UU.split("/"),
        eU = [];
      for (let nU = 1; nU < jU.length; nU++) eU.push(jU.slice(0, nU).join("/"));
      return eU
    }

    function QU(UU) {
      return UU.slice(UU.lastIndexOf("/") + 1)
    }
    var CU = eU(42609);
    const mU = (0, nU.memo)((function(UU) {
      var jU;
      let {
        files: eU,
        activePath: FU,
        canEdit: OU,
        directoryLinked: pU,
        pluginNames: KU,
        activePluginName: TU,
        activePluginFile: wU,
        onSelect: qU,
        onSelectPlugin: uU,
        onCreate: AU,
        onRename: lU,
        onRenameFolder: JU,
        onDelete: WU,
        onToggleDirectorySync: zU,
        schematics: fU,
        onManageSchematic: tU
      } = UU;
      const {
        t: HU
      } = (0, RU.P)(), DU = null !== (jU = (0, NU.e)(eU)) && void 0 !== jU ? jU : SU.f, LU = Object.keys(eU), [XU, EU] = (0, nU.useState)((() => new Set)), ZU = function(UU, jU, eU) {
        const nU = {
          folders: new Map,
          files: []
        };
        for (const pU of UU) {
          if (pU === jU) continue;
          let UU = nU;
          for (const jU of gU(pU)) {
            let eU = UU.folders.get(jU);
            eU || (eU = {
              folders: new Map,
              files: []
            }, UU.folders.set(jU, eU)), UU = eU
          }
          UU.files.push(pU)
        }
        const FU = [];
        UU.includes(jU) && FU.push({
          kind: "file",
          path: jU,
          name: QU(jU),
          depth: 0
        });
        const OU = (UU, jU) => {
          const nU = [...UU.folders.entries()].sort(((UU, jU) => {
            let [eU] = UU, [nU] = jU;
            return eU.localeCompare(nU)
          }));
          for (const [pU, KU] of nU) {
            const UU = eU.has(pU);
            FU.push({
              kind: "folder",
              path: pU,
              name: QU(pU),
              depth: jU,
              collapsed: UU
            }), UU || OU(KU, jU + 1)
          }
          UU.files.sort(((UU, jU) => UU.localeCompare(jU)));
          for (const eU of UU.files) FU.push({
            kind: "file",
            path: eU,
            name: QU(eU),
            depth: jU
          })
        };
        return OU(nU, 0), FU
      }(LU, DU, XU);
      (0, nU.useEffect)((() => {
        EU((UU => {
          const jU = new Set(UU);
          let eU = !1;
          for (const nU of gU(FU)) eU = jU.delete(nU) || eU;
          return eU ? jU : UU
        }))
      }), [FU]);
      const YU = LU.length >= oU.L,
        GU = (UU, jU) => {
          if (UU.length > cU.t) return `Path must be at most ${cU.t} characters`;
          if (!(0, cU.s)(UU)) return "Use a relative .js, .ts, or .d.ts path, e.g. lib/util.js";
          if ("index.d.ts" === UU) return "index.d.ts cannot be the world-code entry";
          const nU = !!jU && (0, NU.h)(jU, UU);
          if (jU && (0, NU.k)(jU) && !nU) return `Cannot rename ${jU} (only swapping ${SU.f} and ${SU.i} is allowed)`;
          if (UU in eU) return "A file with that path already exists";
          if ((0, NU.k)(UU) && !nU) {
            if ((UU === SU.f ? SU.i : SU.f) in eU) return `World code cannot have both ${SU.f} and ${SU.i}`
          }
          return null
        },
        hU = UU => {
          rU.NotificationProvider.showInputPopup({
            title: "codeEditor:newFile",
            subtitle: "codeEditor:newFilePathHint",
            placeholderText: "lib/util.js",
            initialValue: void 0 === UU ? void 0 : `${UU}/`,
            submitText: "general:create",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${CU.b}`,
            validate: UU => GU(UU)
          }).getResult().then((UU => {
            "notificationTornDown" !== UU && null !== UU && "submit" === UU.type && AU(UU.value)
          }))
        },
        yU = UU => {
          rU.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFile",
            subtitle: "codeEditor:newFilePathHint",
            initialValue: UU,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${CU.b}`,
            validate: jU => jU === UU ? "That is already the file's path" : GU(jU, UU)
          }).getResult().then((jU => {
            "notificationTornDown" !== jU && null !== jU && "submit" === jU.type && lU(UU, jU.value)
          }))
        },
        mU = UU => {
          const jU = UU => UU.replace(/\/+$/, "");
          rU.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFolder",
            subtitle: "codeEditor:renameFolderHint",
            initialValue: UU,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${CU.b}`,
            validate: eU => {
              const nU = jU(eU);
              if (nU === UU) return "That is already the folder's path";
              for (const [jU, FU] of(0, NU.n)(LU, UU, nU)) {
                const UU = GU(FU, jU);
                if (null !== UU) return UU
              }
              return null
            }
          }).getResult().then((eU => {
            "notificationTornDown" !== eU && null !== eU && "submit" === eU.type && JU(UU, jU(eU.value))
          }))
        },
        kU = UU => {
          rU.NotificationProvider.showPromptPopup({
            title: "codeEditor:deleteFile",
            subtitle: "codeEditor:deleteFileConfirm",
            textOpts: {
              subtitle: {
                path: UU
              }
            },
            confirmText: "general:delete",
            tone: "destructive",
            cancelText: "general:cancel",
            middleScreenPopupContainerClassName: CU.b
          }).getResult().then((jU => {
            !0 === jU && WU(UU)
          }))
        };
      return (0, IU.jsxs)("div", {
        className: "CodeEditorFileTree",
        children: [(0, IU.jsxs)("div", {
          className: "FileTreeHeader",
          children: [(0, IU.jsx)("span", {
            children: "Files"
          }), OU && !YU && (0, IU.jsx)(aU.r, {
            className: "FileTreeHeaderButton",
            onClick: () => {
              hU()
            },
            children: (0, IU.jsx)(BU.c, {
              name: "plus"
            })
          })]
        }), (0, IU.jsxs)("div", {
          className: "FileTreeList",
          children: [ZU.map((UU => {
            const jU = UU.path;
            if ("folder" === UU.kind) return (0, IU.jsx)(bU, {
              path: jU,
              name: UU.name,
              depth: UU.depth,
              collapsed: UU.collapsed,
              onToggle: () => {
                var UU;
                UU = jU, EU((jU => {
                  const eU = new Set(jU);
                  return eU.delete(UU) || eU.add(UU), eU
                }))
              },
              canCreate: OU && !YU,
              canRename: OU,
              onCreate: hU,
              onRename: mU
            }, `folder:${jU}`);
            const nU = (0, NU.k)(jU),
              pU = SU.f in eU && SU.i in eU,
              KU = !nU || pU,
              wU = null === TU && jU === FU;
            return (0, IU.jsx)(xU, {
              path: jU,
              label: UU.name,
              depth: UU.depth,
              isActive: wU,
              canRename: OU,
              onSelect: qU,
              onRename: yU,
              onDelete: kU,
              canDelete: KU && OU
            }, jU)
          })), (0, IU.jsxs)("div", {
            className: "FileTreeHeader Secondary",
            children: [(0, IU.jsxs)("span", {
              children: ["Schematics (", Object.keys(fU).length, "/", iU.f, ")"]
            }), OU && (0, IU.jsx)(aU.r, {
              className: "FileTreeHeaderButton",
              disabled: Object.keys(fU).length >= iU.f,
              onClick: () => {
                tU("")
              },
              children: (0, IU.jsx)(BU.c, {
                name: "plus"
              })
            })]
          }), Object.keys(fU).sort().map((UU => (0, IU.jsx)(xU, {
            path: UU,
            isActive: !1,
            canRename: !1,
            canDelete: !1,
            onSelect: tU
          }, UU))), KU.length > 0 && (0, IU.jsxs)(IU.Fragment, {
            children: [(0, IU.jsx)("div", {
              className: "FileTreeHeader Secondary",
              children: (0, IU.jsx)("span", {
                children: "Plugins"
              })
            }), KU.map((UU => {
              var jU;
              const eU = VU.d[UU],
                nU = Object.keys(null !== (jU = null === eU || void 0 === eU ? void 0 : eU.files) && void 0 !== jU ? jU : {
                  "index.ts": ""
                }).sort(((UU, jU) => "index.ts" === UU ? -1 : "index.ts" === jU ? 1 : UU.localeCompare(jU)));
              return (0, IU.jsxs)("div", {
                children: [(0, IU.jsx)("div", {
                  className: "FileTreePluginName",
                  children: (0, NU.x)(UU)
                }), nU.map((jU => (0, IU.jsx)(xU, {
                  path: jU,
                  nested: !0,
                  isActive: TU === UU && wU === jU,
                  canRename: !1,
                  onSelect: () => {
                    uU(UU, jU)
                  },
                  canDelete: !1
                }, jU)))]
              }, UU)
            }))]
          })]
        }), (0, IU.jsx)("div", {
          className: "FileTreeFooter",
          children: (0, IU.jsx)(aU.f, {
            className: "FileTreeFooterButton",
            onClick: zU,
            children: HU(pU ? "codeEditor:directorySyncUnlink" : "codeEditor:directorySyncLink")
          })
        })]
      })
    }));

    function kU(UU) {
      return UU > 0 ? {
        className: "Indented",
        style: {
          "--tree-depth": UU
        }
      } : {
        className: void 0,
        style: void 0
      }
    }

    function sU(UU) {
      let {
        depth: jU
      } = UU;
      return (0, IU.jsx)(IU.Fragment, {
        children: Array.from({
          length: jU
        }, ((UU, jU) => (0, IU.jsx)("span", {
          className: "FileTreeIndentGuide",
          style: {
            "--guide-level": jU
          }
        }, jU)))
      })
    }

    function bU(UU) {
      let {
        path: jU,
        name: eU,
        depth: nU,
        collapsed: FU,
        onToggle: OU,
        canCreate: pU,
        canRename: KU,
        onCreate: TU,
        onRename: wU
      } = UU;
      const qU = [];
      pU && qU.push({
        icon: "plus",
        text: "codeEditor:newFile",
        onPointerDown: () => {
          TU(jU)
        }
      }), KU && qU.push({
        icon: "pen",
        text: "codeEditor:renameFolder",
        onPointerDown: () => {
          wU(jU)
        }
      });
      const uU = kU(nU);
      return (0, IU.jsxs)("div", {
        className: DU()("FileTreeItem FileTreeFolder", uU.className),
        style: uU.style,
        children: [(0, IU.jsx)(sU, {
          depth: nU
        }), (0, IU.jsxs)("button", {
          type: "button",
          className: "FileTreeItemName",
          "aria-expanded": !FU,
          onClick: OU,
          children: [(0, IU.jsx)(BU.c, {
            className: "FileTreeFolderCaret",
            name: FU ? "caret-right" : "caret-down"
          }), (0, IU.jsx)(BU.c, {
            className: "FileTreeFolderIcon",
            name: FU ? "folder" : "folder-open"
          }), eU]
        }), (0, IU.jsx)(MU, {
          path: jU,
          actions: qU
        })]
      })
    }

    function MU(UU) {
      let {
        path: jU,
        actions: eU
      } = UU;
      const FU = (0, nU.useRef)(null);
      return 0 === eU.length ? null : (0, IU.jsxs)("div", {
        ref: FU,
        className: "FileTreeItemActions",
        children: [(0, IU.jsx)("button", {
          type: "button",
          className: "FileTreeActionMenuButton",
          "aria-label": `Actions for ${jU}`,
          children: (0, IU.jsx)(BU.c, {
            name: "ellipsis"
          })
        }), (0, IU.jsx)(yU.e, {
          triggerElementRef: FU,
          options: eU
        })]
      })
    }

    function xU(UU) {
      let {
        path: jU,
        label: eU = jU,
        depth: nU = 0,
        isActive: FU,
        canRename: OU,
        onSelect: pU,
        onRename: KU,
        onDelete: TU,
        canDelete: wU,
        nested: qU
      } = UU;
      const uU = [];
      OU && KU && uU.push({
        icon: "pen",
        text: "codeEditor:rename",
        onPointerDown: () => {
          KU(jU)
        }
      }), wU && TU && uU.push({
        icon: "xmark",
        text: "general:delete",
        onPointerDown: () => {
          TU(jU)
        }
      });
      const AU = kU(nU);
      return (0, IU.jsxs)("div", {
        className: DU()("FileTreeItem", AU.className, {
          Active: FU,
          Nested: qU
        }),
        style: AU.style,
        children: [(0, IU.jsx)(sU, {
          depth: nU
        }), (0, IU.jsx)("button", {
          type: "button",
          className: "FileTreeItemName",
          title: eU === jU ? void 0 : jU,
          onClick: () => {
            pU(jU)
          },
          children: eU
        }), (0, IU.jsx)(MU, {
          path: jU,
          actions: uU
        })]
      })
    }
    async function vU(UU) {
      const jU = (0, NU.e)(UU);
      if (!jU || "" === UU[jU].trim()) return [];
      const {
        collectImportedWorldCodePluginNames: nU
      } = await Promise.all([eU.e(371), eU.e(372)]).then((() => eU(56127)));
      return (0, VU.b)(nU(UU))
    }
    var PU = eU(42628),
      dU = eU(783),
      Uj = eU(1662);

    function jj(UU, jU) {
      const eU = Object.keys(UU),
        nU = Object.keys(jU);
      if (eU.length !== nU.length) return !1;
      for (const FU of eU)
        if (!(FU in jU) || UU[FU] !== jU[FU]) return !1;
      return !0
    }

    function ej(UU, jU) {
      const eU = [],
        nU = [],
        FU = [];
      for (const OU of Object.keys(jU)) OU in UU ? UU[OU] !== jU[OU] && FU.push(OU) : eU.push(OU);
      for (const OU of Object.keys(UU)) OU in jU || nU.push(OU);
      return eU.sort(), nU.sort(), FU.sort(), {
        creates: eU,
        deletes: nU,
        updates: FU
      }
    }

    function nj(UU, jU) {
      var eU;
      const nU = {
          ...UU
        },
        FU = (0, NU.e)(jU),
        OU = (0, NU.e)(nU);
      if (SU.f in nU && SU.i in nU) {
        const UU = null !== FU && void 0 !== FU ? FU : SU.i,
          eU = UU === SU.f ? SU.i : SU.f;
        var pU;
        if (!(UU in nU)) nU[UU] = null !== (pU = jU[UU]) && void 0 !== pU ? pU : "";
        return delete nU[eU], nU
      }
      var KU;
      return FU && !(FU in nU) ? (OU || (nU[FU] = null !== (KU = jU[FU]) && void 0 !== KU ? KU : ""), nU) : (OU || FU || (nU[SU.f] = null !== (eU = nU[SU.f]) && void 0 !== eU ? eU : "", delete nU[SU.i]), nU)
    }

    function Fj(UU, jU) {
      const eU = (0, NU.e)(jU),
        nU = SU.f in jU && SU.i in jU;
      return UU.filter((UU => !(0, NU.k)(UU) || (!!nU || eU !== UU)))
    }
    async function Oj(UU, jU, nU) {
      const FU = UU.getLobbyFiles(),
        OU = (0, oU.o)(nU, (0, NU.q)(FU, jU)),
        pU = await UU.ensureJoined(jU),
        TU = (0, cU.x)(pU.docKey);
      if (pU.doc === OU) return;
      for (let eU = 0; eU < 100; eU++) {
        const eU = UU.getCollabSnapshot();
        if (eU && (0, cU.x)(eU.docKey) === TU && UU.getActivePath() === jU) {
          if (UU.replaceActiveDoc(TU, OU)) return;
          await (0, dU.L)(40)
        } else await (0, dU.L)(40)
      }
      const {
        ChangeSet: wU
      } = await eU.e(368).then((() => eU(55755))), qU = UU.getCollabSnapshot(), lU = qU && (0, cU.x)(qU.docKey) === TU ? qU : pU;
      await async function(UU, jU, eU, nU) {
        const FU = UU.of({
            from: 0,
            to: eU.length,
            insert: nU
          }, eU.length),
          OU = JSON.stringify([{
            clientID: jU.clientID,
            changes: FU.toJSON()
          }]),
          pU = (0, cU.x)(jU.docKey);
        OU.length <= cU.j ? KU.gameBridge.send("sendCodeCollab", {
          Zn: cU.e.Push,
          rn: pU,
          Yn: jU.version,
          Vn: OU
        }) : await (0, AU.postJsonWithMetricsCookiesAndJsonResponse)(`${jU.httpConfig.gsUrl}/code/collab-push`, uU.m["collab-push"].toBuffer({
          gameNameWithVariation: jU.httpConfig.gameNameWithVariation,
          lobbyName: jU.httpConfig.lobbyName,
          docKey: pU,
          version: jU.version,
          updates: OU
        }), {
          retries: 0
        })
      }(wU, lU, lU.doc, OU)
    }
    class pj {
      constructor(UU) {
        this.handle = null, this.lastSynced = {}, this.lastLobbySeen = null, this.pendingDocText = new Map, this.flushingDocText = !1, this.recheckingDisk = !1, this.stopWatch = null, this.lobbyPollTimer = null, this.running = !1, this.applying = !1, this.reconcileSettled = !1, this.reconcileInFlight = !1, this.linked = !1, this.scaffoldedPluginNamesKey = null, this.scaffoldingLocalTypes = Promise.resolve(), this.bridge = void 0, this.bridge = UU
      }
      async writeLobbyFiles(UU) {
        const jU = {
            ...this.bridge.getLobbyFiles()
          },
          eU = {
            ...jU
          };
        for (const {
            path: OU,
            text: pU
          }
          of UU) eU[OU] = pU;
        if (!UU.every((UU => {
            let {
              path: jU,
              text: nU
            } = UU;
            return (0, oU.o)(nU, (0, NU.q)(eU, jU)) === nU
          }))) return !1;
        const nU = [];
        try {
          for (const {
              path: jU,
              text: eU
            }
            of UU) nU.push(jU), jU in this.bridge.getLobbyFiles() || (this.bridge.createFile(jU, {
            focus: !1
          }), await this.bridge.waitForLobbyPath(jU, !0)), await Oj(this.bridge, jU, eU)
        } catch (FU) {
          for (const UU of nU) UU in jU ? await Oj(this.bridge, UU, jU[UU]).catch((jU => {
            console.error("World Code AI: couldn't put back", UU, jU)
          })) : this.bridge.deleteFile(UU);
          throw FU
        }
        return !0
      }
      isLinked() {
        return this.linked
      }
      async linkFolder() {
        if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), !1;
        const UU = await (0, PU.y)(this.bridge.getStorageKey());
        return !!UU && (this.handle = UU, this.linked = !0, this.reconcileSettled = !1, await this.scaffoldLocalTypes(UU), !0)
      }
      async unlinkFolder() {
        const UU = this.bridge.getStorageKey();
        this.pendingDocText.clear(), this.stopContinuousSync(), this.handle = null, this.linked = !1, this.reconcileSettled = !1, this.lastSynced = {}, this.lastLobbySeen = null, this.scaffoldedPluginNamesKey = null, await (0, PU.e)(UU), this.bridge.onUnlinked()
      }
      async tryRestoreHandle() {
        const UU = this.bridge.getStorageKey(),
          jU = await (0, PU.w)(UU);
        return !!jU && (!!await (0, PU.l)(jU, "readwrite") && (this.handle = jU, this.linked = !0, await (0, PU.G)(UU, jU), await this.scaffoldLocalTypes(jU), !0))
      }
      scaffoldLocalTypes(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bridge.getLobbyFiles();
        return this.scaffoldingLocalTypes = this.scaffoldingLocalTypes.then((async () => {
          try {
            const nU = (await vU(jU)).map((UU => VU.d[UU])),
              FU = nU.map((UU => {
                var jU;
                return `${UU.name}:${Object.keys(null!==(jU=null===UU||void 0===UU?void 0:UU.files)&&void 0!==jU?jU:{}).sort().join(",")}`
              })).join("\0");
            if (this.scaffoldedPluginNamesKey === FU) return;
            const {
              ensureLocalBloxdTypes: OU
            } = await Promise.all([eU.e(123), eU.e(369), eU.e(375)]).then((() => eU(56135)));
            await OU(UU, nU), this.scaffoldedPluginNamesKey = FU
          } catch (nU) {
            console.error("[WorldCodeDirectorySync] Failed to scaffold local @bloxd types", nU)
          }
        })), this.scaffoldingLocalTypes
      }
      async startWhenReady() {
        this.linked && this.handle && !this.running && !this.reconcileInFlight && this.bridge.getCollabSnapshot() && (this.reconcileSettled ? this.beginWatch() : await this.runInitialReconcileAndSync())
      }
      stopContinuousSync() {
        this.flushDocTextToDisk(), this.running = !1, this.stopWatch && (this.stopWatch(), this.stopWatch = null), this.lobbyPollTimer && (clearInterval(this.lobbyPollTimer), this.lobbyPollTimer = null)
      }
      async onLobbyFilesChanged(UU) {
        this.handle && await this.scaffoldLocalTypes(this.handle, UU), this.running && this.handle && !this.applying && await this.applyRemoteTreeToDisk(UU)
      }
      async onDocTextChanged(UU, jU) {
        if (!this.handle) return;
        const eU = [this.scaffoldLocalTypes(this.handle, {
          ...this.bridge.getLobbyFiles(),
          [UU]: jU
        })];
        this.running && (this.pendingDocText.set(UU, jU), eU.push(this.flushDocTextToDisk())), await Promise.all(eU)
      }
      async flushDocTextToDisk() {
        if (this.flushingDocText || this.applying || !this.handle || 0 === this.pendingDocText.size) return;
        const UU = this.handle;
        this.flushingDocText = !0, this.applying = !0;
        try {
          for (; this.pendingDocText.size > 0;) {
            const jU = [...this.pendingDocText];
            this.pendingDocText.clear();
            for (const [eU, nU] of jU) this.lastSynced[eU] !== nU && (await (0, PU.N)(UU, eU, nU), this.lastSynced = {
              ...this.lastSynced,
              [eU]: nU
            })
          }
        } catch (jU) {
          console.error("[WorldCodeDirectorySync] Failed to write remote doc to disk", jU), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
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
            await this.onDiskFilesChanged(await (0, PU.B)(this.handle))
          } catch (UU) {
            console.error("[WorldCodeDirectorySync] Failed to re-check disk after sync", UU)
          } finally {
            this.recheckingDisk = !1
          }
        }
      }
      async runInitialReconcileAndSync() {
        if (this.handle && !this.reconcileInFlight) {
          this.reconcileInFlight = !0;
          try {
            if (!await (0, PU.l)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
            await this.bridge.pullLobbyFiles();
            const jU = this.bridge.getLobbyFiles(),
              eU = await (0, PU.B)(this.handle);
            for (const UU of Object.keys(jU).filter(iU.e)) {
              if (eU[UU] === PU.q) return void this.bridge.setMessage(`Move ${UU} outside the linked folder before syncing its placeholder.`, "warning");
              eU[UU] = iU.k
            }
            if (jj(eU, jU)) {
              for (const UU of Object.keys(jU).filter(iU.e)) await (0, PU.N)(this.handle, UU, iU.k);
              return this.lastSynced = {
                ...eU
              }, void this.beginWatch()
            }
            const nU = await this.promptReconcile(function(UU) {
              return null !== (0, NU.e)(UU)
            }(eU));
            if ("unlink" === nU) return void await this.unlinkFolder();
            if ("dismissed" === nU) return void(this.reconcileSettled = !0);
            this.applying = !0;
            try {
              if ("local" === nU) {
                if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), void(this.reconcileSettled = !0);
                await this.applyLocalTreeToLobby(eU);
                for (const UU of Object.keys(jU).filter(iU.e)) await (0, PU.N)(this.handle, UU, iU.k);
                this.lastSynced = {
                  ...await (0, PU.B)(this.handle)
                }
              } else await (0, PU.O)(this.handle, jU), this.lastSynced = {
                ...jU
              }
            } catch (UU) {
              return console.error("[WorldCodeDirectorySync] Reconcile failed", UU), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning"), void(this.reconcileSettled = !0)
            } finally {
              this.applying = !1, this.settleAfterApplying()
            }
            this.beginWatch()
          } finally {
            this.reconcileInFlight = !1
          }
        }
      }
      async promptReconcile(UU) {
        return await new Promise((jU => {
          const eU = [{
              choice: "local",
              Button: aU.f,
              labelKey: "directorySyncUseLocal",
              descriptionKey: "directorySyncUseLocalDescription"
            }, {
              choice: "live",
              Button: aU.f,
              labelKey: "directorySyncUseLive",
              descriptionKey: "directorySyncUseLiveDescription"
            }, {
              choice: "unlink",
              Button: aU.f,
              labelKey: "directorySyncUseUnlink",
              descriptionKey: "directorySyncUseUnlinkDescription"
            }],
            nU = (0, IU.jsxs)("div", {
              className: "CodeEditorDirectorySyncPrompt",
              children: [(0, IU.jsx)(Uj.c, {
                children: this.bridge.t("codeEditor:directorySyncDifferTitle")
              }), (0, IU.jsx)("div", {
                className: "CodeEditorDirectorySyncPromptBody",
                children: UU ? this.bridge.t("codeEditor:directorySyncDifferBody") : this.bridge.t("codeEditor:directorySyncLocalInvalidEntry")
              }), (0, IU.jsx)("div", {
                className: "CodeEditorDirectorySyncOptions",
                children: eU.filter((jU => "local" !== jU.choice || UU)).map((UU => {
                  let {
                    choice: eU,
                    Button: nU,
                    labelKey: OU,
                    descriptionKey: pU
                  } = UU;
                  return (0, IU.jsxs)("div", {
                    className: "CodeEditorDirectorySyncOption",
                    children: [(0, IU.jsx)(nU, {
                      className: "CodeEditorButton",
                      onClick: () => {
                        (UU => {
                          FU.tearDownNotification(), jU(UU)
                        })(eU)
                      },
                      children: this.bridge.t(`codeEditor:${OU}`)
                    }), (0, IU.jsx)("div", {
                      className: "CodeEditorDirectorySyncOptionDescription",
                      children: this.bridge.t(`codeEditor:${pU}`)
                    })]
                  }, eU)
                }))
              })]
            }),
            FU = rU.NotificationProvider.showCustomPopup({
              body: nU,
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "worldCodeDirectorySync",
              middleScreenPopupContainerClassName: CU.b
            });
          FU.getResult().then((UU => {
            "notificationTornDown" === UU && jU("dismissed")
          }))
        }))
      }
      beginWatch() {
        this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, PU.J)(this.handle, (UU => {
          this.onDiskFilesChanged(UU)
        })), this.lobbyPollTimer = setInterval((() => {
          this.pollRemoteLobbyFiles()
        }), 2e3))
      }
      async pollRemoteLobbyFiles() {
        if (this.running && !this.applying) try {
          await this.bridge.pullLobbyFiles()
        } catch (UU) {
          console.error("[WorldCodeDirectorySync] Lobby poll failed", UU)
        }
      }
      async onDiskFilesChanged(UU) {
        if (!this.running || !this.handle || this.applying) return;
        if (!this.bridge.canEditCode()) return;
        const jU = this.bridge.getLobbyFiles();
        let eU = nj(UU, this.lastSynced);
        for (const OU in jU)
          if ((0, iU.e)(OU) && eU[OU] === PU.q) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
        const nU = Object.keys(eU).filter((UU => (0, iU.e)(UU) && !(UU in jU)));
        nU.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
        for (const OU of Object.keys(jU).filter(iU.e))(OU in eU || nU.length > 0 || !(OU in this.lastSynced)) && (eU[OU] = iU.k);
        if (!jj(eU, UU)) {
          this.applying = !0;
          try {
            await this.persistEntryRepair(UU, eU), eU = nj(await (0, PU.B)(this.handle), this.lastSynced)
          } finally {
            this.applying = !1
          }
        }
        if (!jj(eU, this.lastSynced)) {
          this.applying = !0;
          try {
            const UU = ej(this.lastSynced, eU);
            if (await this.pushDiskDeltaToLobby(eU, jU), null !== this.lastLobbySeen)
              for (const eU of [...UU.creates, ...UU.updates, ...UU.deletes])(0, iU.e)(eU) || (eU in jU ? this.lastLobbySeen[eU] = jU[eU] : delete this.lastLobbySeen[eU]);
            this.lastSynced = {
              ...eU
            }
          } catch (FU) {
            console.error("[WorldCodeDirectorySync] Disk\u2192lobby sync failed", FU), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async persistEntryRepair(UU, jU) {
        if (this.handle) {
          for (const eU of Object.keys(UU)) eU in jU || await (0, PU.D)(this.handle, eU);
          for (const [eU, nU] of Object.entries(jU)) UU[eU] !== nU && await (0, PU.N)(this.handle, eU, nU)
        }
      }
      async applyRemoteTreeToDisk(UU) {
        if (!this.handle) return;
        const jU = this.lastLobbySeen;
        if (null === jU) return void(this.lastLobbySeen = {
          ...UU
        });
        const eU = Object.keys(UU).filter((eU => jU[eU] !== UU[eU])),
          nU = Object.keys(jU).filter((jU => !(jU in UU)));
        if (0 !== eU.length || 0 !== nU.length) {
          this.applying = !0;
          try {
            for (const jU of [...nU, ...eU]) try {
              if (jU in UU) await (0, PU.N)(this.handle, jU, UU[jU]), this.lastSynced = {
                ...this.lastSynced,
                [jU]: UU[jU]
              }, this.lastLobbySeen = {
                ...this.lastLobbySeen,
                [jU]: UU[jU]
              };
              else {
                await (0, PU.D)(this.handle, jU);
                const UU = {
                  ...this.lastSynced
                };
                delete UU[jU], this.lastSynced = UU;
                const eU = {
                  ...this.lastLobbySeen
                };
                delete eU[jU], this.lastLobbySeen = eU
              }
            } catch (FU) {
              console.error("[WorldCodeDirectorySync] Lobby\u2192disk sync failed", FU), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
            }
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async renameLobbyEntryIfSwitched(UU, jU) {
        const eU = function(UU, jU) {
          const eU = (0, NU.e)(UU),
            nU = (0, NU.e)(jU);
          return eU && nU && eU !== nU ? {
            from: eU,
            to: nU
          } : null
        }(UU, jU);
        return !!eU && (this.bridge.renameFile(eU.from, eU.to), await this.bridge.waitForLobbyPath(eU.to, !0), !0)
      }
      async applyLocalTreeToLobby(UU) {
        var jU;
        const eU = this.bridge.getActivePath();
        await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), UU);
        const nU = this.bridge.getLobbyFiles(),
          FU = ej(nU, UU),
          OU = Fj(FU.deletes, nU);
        for (const wU of FU.creates)(0, iU.e)(wU) || (this.bridge.createFile(wU, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(wU, !0));
        for (const wU of OU)(0, iU.e)(wU) || (this.bridge.deleteFile(wU), await this.bridge.waitForLobbyPath(wU, !1));
        if (!(0, NU.e)(this.bridge.getLobbyFiles()) && !(0, NU.e)(UU)) {
          if (this.bridge.createFile(SU.f, {
              focus: !1
            }), await this.bridge.waitForLobbyPath(SU.f, !0), !this.handle) return;
          await (0, PU.N)(this.handle, SU.f, ""), UU = {
            ...UU,
            [SU.f]: ""
          }
        }
        const pU = this.bridge.getLobbyFiles();
        for (const wU of Object.keys(UU))(0, iU.e)(wU) || pU[wU] !== UU[wU] && await Oj(this.bridge, wU, UU[wU]);
        const KU = this.bridge.getLobbyFiles(),
          TU = eU in KU ? eU : null !== (jU = (0, NU.e)(KU)) && void 0 !== jU ? jU : SU.f;
        await this.bridge.ensureJoined(TU)
      }
      async pushDiskDeltaToLobby(UU, jU) {
        const eU = this.bridge.getActivePath(),
          nU = await this.renameLobbyEntryIfSwitched(jU, UU) ? this.bridge.getLobbyFiles() : jU,
          FU = ej(this.lastSynced, UU),
          OU = Fj(FU.deletes, nU).filter((UU => UU in nU));
        for (const pU of FU.creates)(0, iU.e)(pU) || (pU in this.bridge.getLobbyFiles() || (this.bridge.createFile(pU, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(pU, !0)), await Oj(this.bridge, pU, UU[pU]));
        for (const pU of OU)(0, iU.e)(pU) ? await this.bridge.deleteSchematic(pU) : (this.bridge.deleteFile(pU), await this.bridge.waitForLobbyPath(pU, !1));
        for (const pU of FU.updates)(0, iU.e)(pU) || await Oj(this.bridge, pU, UU[pU]);
        eU in this.bridge.getLobbyFiles() && this.bridge.getActivePath() !== eU && await this.bridge.ensureJoined(eU)
      }
    }
    var Kj = eU(1538);

    function Tj() {
      const {
        websocketUrl: UU,
        gameNameWithVariation: jU,
        lobbyName: eU
      } = KU.gameBridge.latest("connectedGame");
      return {
        gsUrl: Kj.clientSideServerUrls.getHttpUrlFromWebSocketUrl(UU),
        gameNameWithVariation: jU,
        lobbyName: eU
      }
    }
    async function wj(UU) {
      const {
        gsUrl: jU,
        gameNameWithVariation: eU,
        lobbyName: nU
      } = Tj();
      return await (0, AU.postBinaryWithMetricsCookiesAndCustomResponse)(`${jU}/code/schematics`, uU.Sc.schematics.toBuffer({
        gameNameWithVariation: eU,
        lobbyName: nU,
        request: JSON.stringify(UU)
      }), {
        retries: 0
      }, AU.HttpPayloadType.json)
    }
    var qj = eU(769),
      uj = eU(2351),
      Aj = eU(38819);

    function lj(UU) {
      let {
        path: jU,
        revision: eU
      } = UU;
      const [FU, OU] = (0, nU.useState)(""), [pU, KU] = (0, nU.useState)(!1), [TU, wU] = (0, nU.useState)(0);
      return (0, nU.useEffect)((() => {
        let UU = !1;
        return OU(""), KU(!1), wj({
          action: "preview",
          path: jU
        }).then((jU => {
          UU || OU(`data:image/webp;base64,${jU.previewBase64}`)
        })).catch((jU => {
          console.error("Could not load schematic preview", jU), UU || KU(!0)
        })), () => {
          UU = !0
        }
      }), [jU, eU, TU]), (0, IU.jsxs)("div", {
        className: "SchematicPreview",
        children: [FU && (0, IU.jsx)("img", {
          src: FU,
          alt: `Preview of ${jU}`
        }), !FU && !pU && (0, IU.jsx)(tU.e, {
          loaderType: "Secondary"
        }), pU && (0, IU.jsxs)(IU.Fragment, {
          children: [(0, IU.jsx)("div", {
            className: "SmallTextLight",
            role: "status",
            children: "Preview unavailable."
          }), (0, IU.jsx)(aU.f, {
            onClick: () => {
              wU(TU + 1)
            },
            children: "Retry preview"
          })]
        })]
      })
    }
    var Jj = eU(6202);

    function Wj(UU) {
      var jU;
      let {
        initialPath: eU,
        onChanged: FU,
        onClose: OU
      } = UU;
      const pU = "" === eU,
        [KU, TU] = (0, nU.useState)(null),
        [wU, qU] = (0, nU.useState)(eU),
        [uU, lU] = (0, nU.useState)(!1),
        [JU, WU] = (0, nU.useState)(!1),
        [zU, fU] = (0, nU.useState)(null),
        [tU, HU] = (0, nU.useState)(!1),
        [DU, RU] = (0, nU.useState)(""),
        LU = (0, nU.useRef)(null),
        SU = (0, nU.useRef)(!1),
        cU = (0, nU.useRef)(!0);
      (0, nU.useEffect)((() => (cU.current = !0, wj({
        action: "state"
      }).then((UU => {
        cU.current && TU(UU)
      })).catch((UU => {
        console.error("Could not load schematic assets", UU), cU.current && RU("Could not load schematics. Reopen this panel to retry.")
      })), () => {
        cU.current = !1
      })), []);
      const NU = null === KU || void 0 === KU ? void 0 : KU.assets[eU],
        XU = Object.keys(null !== (jU = null === KU || void 0 === KU ? void 0 : KU.assets) && void 0 !== jU ? jU : {}).length,
        oU = wU.trim(),
        EU = oU ? (0, iU.e)(oU) ? null !== KU && void 0 !== KU && KU.assets[oU] && (pU || oU !== eU) ? "A schematic already uses that path." : "" : "Use a relative path ending in .bloxdschem." : "",
        BU = !!oU && !EU && (pU ? XU < iU.f : oU !== eU),
        ZU = tU || !KU;
      async function rU(UU) {
        if (!SU.current && cU.current) {
          SU.current = !0, HU(!0), RU("");
          try {
            const jU = await wj({
              ...UU,
              expectedRevision: KU.revision
            });
            FU(jU), cU.current && OU()
          } catch (eU) {
            var jU;
            if (console.error("Schematic asset operation failed", eU), cU.current) RU(eU instanceof qj.e ? null !== (jU = eU.errorMessageForUser) && void 0 !== jU ? jU : eU.message : String(eU));
            try {
              const UU = await wj({
                action: "state"
              });
              FU(UU), cU.current && TU(UU)
            } catch (nU) {
              console.error("Could not refresh schematic assets", nU)
            }
          } finally {
            SU.current = !1, cU.current && HU(!1)
          }
        }
      }
      return (0, IU.jsxs)("div", {
        className: "WorldCodeSchematicPanel InputGenericPopup PromptGenericPopup FileTreePathPopup",
        children: [(0, IU.jsx)(Uj.c, {
          children: pU ? "New schematic" : uU ? "Rename schematic" : "Schematic"
        }), DU && (0, IU.jsx)("div", {
          className: "InputGenericPopupError SmallTextLight",
          role: "alert",
          children: DU
        }), !KU && !DU && (0, IU.jsx)("div", {
          className: "SmallTextLight",
          children: "Loading schematic\u2026"
        }), (0, IU.jsxs)("fieldset", {
          disabled: ZU,
          children: [pU || uU ? (0, IU.jsxs)("label", {
            className: "SchematicField",
            children: [(0, IU.jsx)("span", {
              className: "SmallTextBold",
              children: "Project path"
            }), (0, IU.jsx)("div", {
              className: "InputGenericPopupInputRow",
              children: (0, IU.jsx)(uj.c, {
                className: "InputGenericPopupInput",
                defaultValue: eU,
                placeholderText: "maps/arena.bloxdschem",
                maxLength: 64,
                onValueChange: qU
              }, uU ? "rename" : "create")
            })]
          }) : (0, IU.jsx)("div", {
            className: "SchematicPath SmallTextBold",
            children: eU
          }), (pU || uU) && EU && (0, IU.jsx)("div", {
            className: "InputGenericPopupError SmallTextLight",
            role: "alert",
            children: EU
          }), pU ? (0, IU.jsxs)(IU.Fragment, {
            children: [XU >= iU.f && (0, IU.jsxs)("div", {
              className: "SmallTextLight",
              children: ["Delete a schematic before adding another (", iU.f, " maximum)."]
            }), JU ? (0, IU.jsxs)(IU.Fragment, {
              children: [(0, IU.jsx)("div", {
                className: "SmallTextBold",
                children: "Choose from profile"
              }), (0, IU.jsx)("div", {
                className: "SchematicProfilePicker",
                "aria-disabled": ZU || !BU,
                children: (0, IU.jsx)(Aj.c, {
                  loading: null === zU,
                  schematics: null !== zU && void 0 !== zU ? zU : [],
                  disableAutoExport: !0,
                  onSchematicPicked: UU => {
                    !ZU && BU && rU({
                      action: "profile",
                      path: oU,
                      schematicId: UU.schematicId
                    })
                  }
                })
              }), (0, IU.jsx)("div", {
                className: "InputGenericPopupButtons",
                children: (0, IU.jsx)(aU.f, {
                  className: "InputGenericPopupButton",
                  disabled: ZU,
                  onClick: () => {
                    WU(!1)
                  },
                  children: "Back"
                })
              })]
            }) : (0, IU.jsxs)("div", {
              className: "InputGenericPopupButtons",
              children: [(0, IU.jsx)(aU.f, {
                className: "InputGenericPopupButton",
                disabled: ZU || !BU,
                onClick: () => {
                  (0, Jj.e)(LU.current)
                },
                children: "Upload Schematic"
              }), (0, IU.jsx)(aU.f, {
                className: "InputGenericPopupButton",
                disabled: ZU || !BU,
                onClick: () => {
                  !async function() {
                    if (WU(!0), RU(""), !zU) try {
                      const UU = await (0, AU.postJsonWithMetricsCookiesAndJsonResponse)(`${Kj.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
                        retries: 0,
                        minTimeout: 3e3
                      });
                      cU.current && fU(UU)
                    } catch (UU) {
                      console.error("Could not load profile schematics", UU), cU.current && (WU(!1), RU("Could not load your schematics. Try again."))
                    }
                  }()
                },
                children: "Choose from profile"
              })]
            }), (0, IU.jsx)("input", {
              ref: LU,
              type: "file",
              accept: ".bloxdschem",
              hidden: !0,
              onChange: UU => {
                var jU;
                const eU = null === (jU = UU.target.files) || void 0 === jU ? void 0 : jU[0];
                if (UU.target.value = "", !eU) return;
                if (eU.size > iU.g) return void RU("The schematic file is too large.");
                const nU = oU;
                HU(!0);
                const FU = new FileReader;
                FU.onload = () => {
                  rU({
                    action: "upload",
                    path: nU,
                    base64: String(FU.result).split(",")[1]
                  })
                }, FU.onerror = () => {
                  console.error("Could not read schematic file", FU.error), cU.current && (HU(!1), RU("Could not read the selected file."))
                }, FU.readAsDataURL(eU)
              }
            })]
          }) : NU ? (0, IU.jsxs)(IU.Fragment, {
            children: [!uU && (0, IU.jsx)(lj, {
              path: eU,
              revision: KU.revision
            }), !uU && (0, IU.jsxs)("p", {
              className: "SchematicDetails SmallTextLight",
              children: [Math.ceil(NU.byteSize / 1024), " KB \xb7 ", NU.dimensions.join(" \xd7 "), " blocks"]
            }), (0, IU.jsx)("div", {
              className: "InputGenericPopupButtons",
              children: uU ? (0, IU.jsxs)(IU.Fragment, {
                children: [(0, IU.jsx)(aU.f, {
                  className: "InputGenericPopupButton",
                  disabled: ZU || !BU,
                  onClick: () => {
                    rU({
                      action: "rename",
                      path: eU,
                      newPath: oU
                    })
                  },
                  children: "Rename"
                }), (0, IU.jsx)(aU.f, {
                  className: "InputGenericPopupButton",
                  disabled: ZU,
                  onClick: () => {
                    lU(!1), qU(eU)
                  },
                  children: "Cancel"
                })]
              }) : (0, IU.jsxs)(IU.Fragment, {
                children: [(0, IU.jsx)(aU.f, {
                  className: "InputGenericPopupButton",
                  disabled: ZU,
                  onClick: () => {
                    lU(!0)
                  },
                  children: "Rename"
                }), (0, IU.jsx)(aU.T, {
                  className: "InputGenericPopupButton",
                  disabled: ZU,
                  onClick: () => {
                    rU({
                      action: "remove",
                      path: eU
                    })
                  },
                  children: "Delete"
                })]
              })
            })]
          }) : KU && (0, IU.jsx)("div", {
            className: "SmallTextLight",
            children: "This schematic is no longer in the project."
          })]
        })]
      })
    }

    function aj(UU) {
      if ("string" !== typeof UU) return null;
      try {
        const jU = JSON.parse(UU);
        return (0, NU.l)(null === jU || void 0 === jU ? void 0 : jU.worldCodeEngine) && "boolean" === typeof jU.engineLocked && function(UU) {
          if (null === UU) return !0;
          const jU = null === UU || void 0 === UU ? void 0 : UU.location;
          return "string" === typeof(null === UU || void 0 === UU ? void 0 : UU.reason) && (null === jU || "string" === typeof(null === jU || void 0 === jU ? void 0 : jU.path) && Number.isInteger(jU.line))
        }(jU.fallback) ? jU : (console.error("[CodeCollab] Malformed engine settings", UU), null)
      } catch (jU) {
        return console.error("[CodeCollab] Failed to parse engine settings", jU), null
      }
    }

    function zj(UU) {
      let {
        length: jU,
        worldCodeOtherFilesLength: eU
      } = UU;
      const {
        t: nU,
        selectedLanguage: FU
      } = (0, RU.P)(), OU = void 0 !== eU, pU = OU ? (TU = eU, (KU = jU) >= (0, oU.H)(TU) ? "full" : KU + TU >= 48e4 ? "counter" : "none") : function(UU) {
        return UU >= oU.e ? "full" : UU >= 3e4 ? "counter" : "none"
      }(jU);
      var KU, TU;
      const wU = "full" === pU ? OU ? "codeEditor:worldCodeFull" : "codeEditor:codeBlockFull" : "codeEditor:codeBlockLength",
        qU = (0, RU.t)(FU.code, wU),
        uU = (OU ? oU.P : oU.e).toLocaleString(qU),
        AU = OU ? jU + eU : jU;
      return (0, IU.jsxs)(IU.Fragment, {
        children: ["counter" === pU && (0, IU.jsx)("div", {
          className: "CodeEditorLengthNotice CodeEditorLengthCounter",
          children: nU(wU, {
            length: AU.toLocaleString(qU),
            max: uU
          })
        }), (0, IU.jsx)("div", {
          className: "full" === pU ? "CodeEditorLengthNotice" : void 0,
          role: "status",
          children: "full" === pU && nU(wU, {
            max: uU
          })
        })]
      })
    }

    function fj(UU) {
      let {
        fallback: jU,
        onGoToLine: eU
      } = UU;
      const {
        t: nU
      } = (0, RU.P)(), {
        location: FU
      } = jU;
      return (0, IU.jsxs)("div", {
        className: "CodeEditorEngineNotice",
        children: [nU("codeEditorEngine:notice", {
          reason: jU.reason
        }), FU && (0, IU.jsxs)(IU.Fragment, {
          children: [" ", (0, IU.jsx)("button", {
            type: "button",
            className: "CodeEditorEngineNoticeLink",
            onClick: () => {
              eU(FU.path, FU.line)
            },
            children: nU("codeEditorEngine:goToLine", {
              line: String(FU.line)
            })
          })]
        })]
      })
    }
    var tj = eU(42588),
      Hj = eU(8137),
      Dj = eU(42635),
      Rj = eU(6948),
      Lj = eU(42641),
      Sj = eU(42643),
      cj = eU(42655),
      Nj = eU(42664),
      Xj = eU(91),
      oj = eU(1173),
      Ej = eU(42667);
    const Bj = ["chat", "console", "worldView", "docs", "ai"],
      Zj = {
        chat: "codeEditorChat:title",
        console: "codeEditorConsole:title",
        worldView: "codeEditorWorld:title",
        docs: "general:docs",
        ai: "codeEditorWorld:aiPane"
      },
      rj = {
        chat: "comment-dots",
        console: "terminal",
        worldView: "globe",
        docs: "file-lines",
        ai: "sparkle"
      },
      Yj = ["left", "right", "top", "bottom"];

    function Ij(UU) {
      return {
        ids: [UU],
        active: UU
      }
    }
    const Gj = {
      left: [Ij("chat")],
      right: [Ij("worldView"), Ij("docs"), Ij("ai")],
      top: [],
      bottom: [Ij("console")]
    };

    function hj(UU) {
      return "left" === UU || "right" === UU
    }

    function Vj(UU, jU) {
      return Yj.find((eU => UU[eU].some((UU => UU.ids.includes(jU)))))
    }

    function yj(UU, jU) {
      return UU[Vj(UU, jU)].find((UU => UU.ids.includes(jU)))
    }

    function ij(UU, jU) {
      return Object.fromEntries(Yj.map((eU => [eU, UU[eU].map(jU).filter((UU => UU.ids.length > 0))])))
    }

    function gj(UU, jU) {
      const eU = UU.ids.indexOf(jU);
      if (-1 === eU) return UU;
      const nU = UU.ids.filter((UU => UU !== jU));
      return {
        ids: nU,
        active: UU.active === jU ? nU[Math.min(eU, nU.length - 1)] : UU.active
      }
    }

    function Qj(UU, jU, eU) {
      if ("join" in eU) return eU.join === jU ? UU : ij(UU, (UU => {
        const nU = gj(UU, jU);
        return nU.ids.includes(eU.join) ? {
          ids: [...nU.ids, jU],
          active: jU
        } : nU
      }));
      const nU = ij(UU, (UU => gj(UU, jU)));
      return nU[eU.dock].push(Ij(jU)), nU
    }

    function Cj(UU, jU) {
      return yj(UU, jU).active === jU ? UU : ij(UU, (UU => UU.ids.includes(jU) ? {
        ...UU,
        active: jU
      } : UU))
    }

    function mj(UU, jU) {
      return ij(UU, (UU => {
        const eU = UU.ids.filter((UU => jU.includes(UU)));
        return {
          ids: eU,
          active: eU.includes(UU.active) ? UU.active : eU[0]
        }
      }))
    }

    function kj(UU, jU) {
      return Yj.every((eU => UU[eU].length === jU[eU].length && UU[eU].every(((UU, nU) => {
        const FU = jU[eU][nU];
        return UU.active === FU.active && UU.ids.length === FU.ids.length && UU.ids.every(((UU, jU) => FU.ids[jU] === UU))
      }))))
    }
    const sj = new cj.c("codeEditorPanelDocks", Gj, (function(UU) {
      if ("object" !== typeof UU || null === UU) return null;
      const jU = new Set,
        eU = Object.fromEntries(Yj.map((eU => {
          const nU = UU[eU],
            FU = (Array.isArray(nU) ? nU : []).flatMap((UU => {
              if ("object" !== typeof UU || null === UU) return [];
              const {
                ids: eU,
                active: nU
              } = UU, FU = (Array.isArray(eU) ? eU : []).filter((UU => !(!Bj.includes(UU) || jU.has(UU)) && (jU.add(UU), !0)));
              return 0 === FU.length ? [] : [{
                ids: FU,
                active: FU.includes(nU) ? nU : FU[0]
              }]
            }));
          return [eU, FU]
        })));
      for (const nU of Bj) jU.has(nU) || eU[Vj(Gj, nU)].push(Ij(nU));
      return eU
    }));

    function bj(UU) {
      sj.set(Cj(sj.get(), UU))
    }

    function Mj(UU) {
      let {
        ids: jU,
        front: eU,
        closers: nU,
        activate: FU,
        onPress: OU,
        consumeClick: pU
      } = UU;
      const {
        t: KU
      } = (0, RU.P)();
      return (0, IU.jsx)("div", {
        className: "PanelTabStrip",
        role: "tablist",
        "data-pad-tabs": "2",
        children: jU.map((UU => {
          const jU = KU(Zj[UU]),
            TU = nU[UU],
            wU = "worldView" === UU && UU !== eU;
          return (0, IU.jsxs)("div", {
            className: DU()("PanelTab", {
              Front: UU === eU,
              Closable: !!TU,
              Paused: wU
            }),
            children: [(0, IU.jsxs)("button", {
              type: "button",
              className: "PanelTabButton",
              role: "tab",
              "aria-selected": UU === eU,
              "data-pad-tab": !0,
              "data-pad-selected": UU === eU ? "true" : "false",
              "data-pad-key": `panelTab-${UU}`,
              onPointerDown: OU && (jU => {
                OU(UU, jU)
              }),
              onClick: () => {
                pU() || FU(UU)
              },
              children: [OU && (0, IU.jsx)(BU.c, {
                name: "grip-dots-vertical",
                className: "PanelTabGrip"
              }), (0, IU.jsx)(BU.c, {
                name: wU ? "pause" : rj[UU]
              }), (0, IU.jsx)("span", {
                className: "PanelTabTitle",
                children: wU ? KU("codeEditorPanels:worldPaused") : jU
              })]
            }), TU && (0, IU.jsx)("button", {
              type: "button",
              className: "PanelTabClose",
              "aria-label": KU("codeEditorPanels:closeTab", {
                panel: jU
              }),
              onClick: TU,
              children: (0, IU.jsx)(BU.c, {
                name: "xmark"
              })
            })]
          }, UU)
        }))
      })
    }
    const xj = [
        ["worldView", "max(18rem, 40%)"],
        ["docs", "40%"],
        ["ai", "max(18rem, 36%)"],
        ["console", "max(18rem, 28%)"],
        ["chat", "max(16rem, 24%)"]
      ],
      vj = ["ai", "docs"];

    function Pj(UU) {
      return UU.includes("console") ? "max(10rem, 45%)" : UU.some((UU => vj.includes(UU))) ? "max(18rem, 38%)" : "max(12rem, 30%)"
    }

    function dj(UU) {
      let {
        id: jU,
        host: eU,
        front: FU
      } = UU;
      const OU = (0, nU.useRef)(null);
      return (0, nU.useLayoutEffect)((() => {
        const UU = OU.current;
        return UU.appendChild(eU), () => {
          UU.removeChild(eU)
        }
      }), [eU]), (0, IU.jsx)("div", {
        ref: OU,
        className: DU()("CodeEditorPanelSlot", {
          Behind: !FU
        }),
        "data-panel-id": jU
      })
    }

    function Ue(UU) {
      let {
        dock: jU,
        groups: eU,
        groupKey: nU,
        size: FU,
        hostFor: OU,
        closers: pU,
        worldExpanded: KU,
        movable: TU,
        onPress: wU,
        consumeClick: qU,
        activate: uU,
        hint: AU
      } = UU;
      const JU = hj(jU),
        WU = eU.some((UU => "worldView" === UU.active)),
        aU = WU && KU,
        zU = UU => eU.some((jU => jU.ids.includes(UU)));
      return (0, IU.jsx)(Ej.d, {
        side: jU,
        defaultSize: FU,
        covers: aU ? "always" : zU("worldView") || zU("ai") ? "narrow" : void 0,
        className: DU()({
          HoldsWorld: zU("worldView")
        }),
        children: (0, IU.jsx)("div", {
          className: DU()("CodeEditorDock", JU ? "Vertical" : "Horizontal", {
            WorldInFront: WU,
            WorldExpanded: aU,
            Movable: TU
          }),
          "data-dock": jU,
          children: eU.map(((UU, jU) => {
            const FU = jU === eU.length - 1,
              KU = UU.active,
              WU = UU.ids.length > 1,
              aU = "worldView" === KU && !WU && JU ? void 0 : 100 / eU.length + "%";
            return (0, IU.jsx)(Ej.d, {
              side: FU ? void 0 : JU ? "top" : "left",
              defaultSize: FU ? void 0 : aU,
              onClose: WU ? void 0 : pU[KU],
              className: DU()("CodeEditorDockedPanel", {
                DockedWorld: "worldView" === KU,
                Tabbed: WU
              }),
              children: (0, IU.jsxs)("div", {
                className: "CodeEditorPanelGroup",
                "data-group-front": KU,
                children: [WU && (0, IU.jsx)(Mj, {
                  ids: UU.ids,
                  front: KU,
                  closers: pU,
                  activate: uU,
                  onPress: TU ? wU : void 0,
                  consumeClick: qU
                }), (0, IU.jsx)("div", {
                  className: "CodeEditorPanelGroupBody",
                  "data-pad-tab-panel": !0,
                  children: UU.ids.map((UU => (0, IU.jsx)(dj, {
                    id: UU,
                    host: OU(UU),
                    front: UU === KU
                  }, UU)))
                }), (null === AU || void 0 === AU ? void 0 : AU.front) === KU && (0, IU.jsx)(lU.c, {
                  level: 2,
                  className: "CodeEditorPanelGroupHint",
                  children: AU.content
                })]
              })
            }, nU(UU))
          }))
        })
      })
    }
    const je = 40,
      ee = {
        left: [-1, 0],
        right: [1, 0],
        top: [0, -1],
        bottom: [0, 1]
      };

    function ne(UU) {
      return [UU.left + UU.width / 2, UU.top + UU.height / 2]
    }

    function Fe(UU) {
      const [jU, eU] = ne(UU);
      return {
        left: jU - 70,
        top: eU - 70,
        width: 140,
        height: 140
      }
    }

    function Oe(UU, jU) {
      const {
        left: eU,
        top: nU,
        width: FU,
        height: OU
      } = UU;
      return jU ? {
        left: eU,
        top: nU + OU / 2,
        width: FU,
        height: OU / 2
      } : {
        left: eU + FU / 2,
        top: nU,
        width: FU / 2,
        height: OU
      }
    }

    function pe(UU, jU) {
      let {
        main: eU,
        centre: nU
      } = jU;
      if (hj(UU)) {
        const jU = .3 * nU.width;
        return {
          left: "left" === UU ? nU.left : nU.left + nU.width - jU,
          top: eU.top,
          width: jU,
          height: eU.height
        }
      }
      const FU = .3 * nU.height;
      return {
        left: nU.left,
        top: "top" === UU ? nU.top : nU.top + nU.height - FU,
        width: nU.width,
        height: FU
      }
    }

    function Ke(UU, jU, eU, nU) {
      return hj(UU) ? eU.codeWidth + nU - jU.width < 280 : eU.code.height + nU - jU.height < 160
    }

    function Te(UU, jU, eU) {
      const [nU, FU] = ne(jU), OU = UU.filter((UU => "worldView" !== UU));
      let pU = null,
        KU = 1 / 0;
      for (const TU of OU.length > 0 ? OU : UU) {
        const UU = eU.groups[TU];
        if (UU) {
          const [jU, eU] = ne(UU), OU = Math.hypot(jU - nU, eU - FU);
          OU < KU && (pU = TU, KU = OU)
        }
      }
      return pU
    }

    function we(UU, jU, eU, nU) {
      const FU = mj(UU, jU),
        OU = Yj.flatMap((UU => FU[UU].filter((UU => !UU.ids.includes(eU))).map((UU => UU.active)))),
        pU = UU => FU[UU].filter((UU => UU.ids.some((UU => UU !== eU)))).length + 1,
        KU = Vj(UU, eU),
        TU = 1 === FU[KU].length && 1 === FU[KU][0].ids.length && !!nU.docks[KU],
        wU = UU => TU && hj(UU) === hj(KU) ? hj(UU) ? nU.docks[KU].width : nU.docks[KU].height : 0,
        qU = FU[KU].some((UU => 1 === UU.ids.length && UU.ids[0] === eU)),
        uU = UU => {
          const jU = nU.docks[UU];
          if (!jU || UU === KU && qU) return !1;
          const OU = ((UU, jU) => {
            const OU = FU[UU].findIndex((UU => UU.ids.includes("worldView"))),
              pU = FU[UU][OU],
              KU = null === pU || void 0 === pU ? void 0 : pU.ids.filter((UU => UU !== eU));
            return hj(UU) && "worldView" !== eU && "worldView" === (null === KU || void 0 === KU ? void 0 : KU.join()) ? 1 === pU.ids.length && OU < FU[UU].length - 1 ? nU.groups.worldView.height : Math.min(9 * jU.width / 16, jU.height / 2) : 0
          })(UU, jU);
          return ((hj(UU) ? jU.height : jU.width) - OU) / (pU(UU) - (OU > 0 ? 1 : 0)) < 160
        },
        AU = [],
        lU = (OU, pU) => {
          var KU;
          pU ? AU.push({
            ...OU,
            place: {
              join: pU
            },
            preview: nU.groups[pU],
            keepsCodeRoom: !0
          }) : (KU = OU.place, kj(mj(Qj(UU, eU, KU), jU), FU) || AU.push({
            ...OU,
            keepsCodeRoom: !1
          }))
        },
        [JU, WU] = ne(nU.main),
        [aU, zU] = ne(nU.code),
        fU = {
          left: [nU.main.left + 10 + 20, WU],
          right: [nU.main.left + nU.main.width - 10 - 20, WU],
          top: [JU, nU.main.top + 10 + 20],
          bottom: [JU, nU.main.top + nU.main.height - 10 - 20]
        };
      for (const tU of Yj) {
        const UU = {
            dock: tU
          },
          jU = nU.docks[tU],
          eU = pU(tU) > 1 && jU ? Oe(jU, hj(tU)) : pe(tU, nU),
          KU = (0 === FU[tU].length ? Ke(tU, eU, nU, wU(tU)) : uU(tU)) ? Te(OU, eU, nU) : null,
          [TU, qU] = ee[tU];
        lU({
          key: `edge-${tU}`,
          kind: "edge",
          arrow: tU,
          x: fU[tU][0],
          y: fU[tU][1],
          place: UU,
          preview: eU
        }, KU), lU({
          key: `compass-${tU}`,
          kind: "compass",
          arrow: tU,
          x: aU + 44 * TU,
          y: zU + 44 * qU,
          place: UU,
          preview: eU
        }, KU)
      }
      for (const tU of OU) {
        const UU = nU.groups[tU];
        if (UU) {
          const [jU, eU] = ne(UU);
          AU.push({
            key: `tab-${tU}`,
            kind: "tab",
            arrow: null,
            x: jU,
            y: eU,
            place: {
              join: tU
            },
            preview: UU,
            keepsCodeRoom: !1
          })
        }
      }
      return AU
    }

    function qe(UU, jU, eU) {
      var nU, FU;
      return null !== (nU = null !== (FU = UU.find((UU => Math.abs(jU - UU.x) <= 20 && Math.abs(eU - UU.y) <= 20))) && void 0 !== FU ? FU : UU.find((UU => "tab" === UU.kind && (UU => {
        let {
          left: nU,
          top: FU,
          width: OU,
          height: pU
        } = UU;
        return jU >= nU && jU <= nU + OU && eU >= FU && eU <= FU + pU
      })(UU.preview)))) && void 0 !== nU ? nU : null
    }
    const ue = {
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

    function Ae(UU) {
      let {
        drag: jU
      } = UU;
      const {
        t: eU
      } = (0, RU.P)(), {
        main: nU,
        guides: FU,
        target: OU
      } = jU, pU = UU => ({
        left: UU.left - nU.left,
        top: UU.top - nU.top,
        width: UU.width,
        height: UU.height
      }), KU = FU.some((UU => "compass" === UU.kind)), TU = jU.x - nU.left > nU.width - 200;
      return (0, IU.jsxs)("div", {
        className: "PanelDockGuides",
        children: [OU && (0, IU.jsx)("div", {
          className: "PanelDockPreview",
          style: pU(OU.preview)
        }), KU && (0, IU.jsx)(lU.c, {
          level: 2,
          className: "PanelDockCompassPlate",
          style: pU(Fe(jU.code))
        }), FU.map((UU => {
          const jU = UU.arrow && ue[UU.arrow];
          return (0, IU.jsxs)("div", {
            className: DU()("PanelDockGuide", `PanelDockGuide-${UU.kind}`, {
              Targeted: UU === OU
            }),
            style: pU({
              left: UU.x - 20,
              top: UU.y - 20,
              width: je,
              height: je
            }),
            children: [jU && (0, IU.jsx)(BU.c, {
              name: jU.name,
              flip: jU.flip
            }), !jU && (0, IU.jsx)(BU.c, {
              name: "layer-group"
            })]
          }, UU.key)
        })), (0, IU.jsxs)(lU.c, {
          level: 2,
          className: DU()("PanelDockDragLabel", {
            Left: TU
          }),
          style: {
            left: jU.x - nU.left,
            top: jU.y - nU.top
          },
          children: [eU(Zj[jU.id]), OU && "join" in OU.place && (0, IU.jsx)("div", {
            className: "PanelDockDragNote",
            children: eU(OU.keepsCodeRoom ? "codeEditorPanels:joinsForCode" : "codeEditorPanels:joins", {
              group: eU(Zj[OU.place.join])
            })
          })]
        })]
      })
    }
    var le = eU(65),
      Je = eU(2228),
      We = eU(2427);

    function ae(UU, jU) {
      (0, nU.useEffect)((() => {
        if (!UU) return;
        const eU = UU => {
          if ("Escape" === UU.key) {
            if (!(0, Je.v)(jU)) return;
            UU.stopPropagation(), UU.preventDefault(), jU()
          } else eU = UU.code, Object.entries(fU.x).some((UU => {
            let [jU, nU] = UU;
            const FU = le.f[jU];
            return FU.includes("ui") && !FU.includes("core") && nU.includes(eU)
          })) && !(0, We.isTextEntry)(UU.target) && UU.preventDefault();
          var eU
        };
        window.addEventListener("keydown", eU, !0);
        const nU = (0, Je.p)(jU);
        return () => {
          window.removeEventListener("keydown", eU, !0), nU()
        }
      }), [UU, jU])
    }

    function ze(UU) {
      const {
        left: jU,
        top: eU,
        width: nU,
        height: FU
      } = UU.getBoundingClientRect();
      return {
        left: jU,
        top: eU,
        width: nU,
        height: FU
      }
    }

    function fe(UU) {
      var jU, eU;
      const nU = ze(UU.querySelector(".CodeEditorCentreRow")),
        FU = {
          main: ze(UU),
          centre: ze(UU.querySelector(".CodeEditorCentre")),
          code: nU,
          codeWidth: nU.width - (null !== (jU = null === (eU = UU.querySelector(".CodeEditorCentreRow > .CodeEditorFileTree")) || void 0 === eU ? void 0 : eU.getBoundingClientRect().width) && void 0 !== jU ? jU : 0),
          docks: {},
          groups: {}
        };
      for (const OU of UU.querySelectorAll("[data-dock]")) FU.docks[OU.dataset.dock] = ze(OU);
      for (const OU of UU.querySelectorAll("[data-group-front]")) FU.groups[OU.dataset.groupFront] = ze(OU);
      return FU
    }

    function te(UU, jU, eU) {
      const [FU, OU] = (0, nU.useState)(null), pU = (0, nU.useRef)({
        layout: UU,
        shown: jU,
        onDrop: eU
      });
      pU.current = {
        layout: UU,
        shown: jU,
        onDrop: eU
      };
      const KU = (0, nU.useRef)(null),
        TU = (0, nU.useRef)(!1);
      ae(null !== FU, (0, nU.useCallback)((() => {
        var UU;
        null === (UU = KU.current) || void 0 === UU || UU.call(KU)
      }), []));
      const wU = (0, nU.useCallback)(((UU, jU) => {
        if (0 !== jU.button || KU.current) return;
        jU.preventDefault();
        const eU = jU.currentTarget,
          nU = eU.closest(".CodeEditorMainArea"),
          {
            pointerId: FU,
            clientX: wU,
            clientY: qU
          } = jU;
        let uU = null;
        TU.current = !1;
        const AU = jU => {
            if (jU.pointerId === FU) {
              if (!uU) {
                if (Math.hypot(jU.clientX - wU, jU.clientY - qU) < 6) return;
                const {
                  layout: eU,
                  shown: FU
                } = pU.current, OU = fe(nU);
                uU = {
                  id: UU,
                  x: 0,
                  y: 0,
                  main: OU.main,
                  code: OU.code,
                  guides: we(eU, FU, UU, OU),
                  target: null
                }, TU.current = !0
              }
              jU.preventDefault(), uU = {
                ...uU,
                x: jU.clientX,
                y: jU.clientY,
                target: qe(uU.guides, jU.clientX, jU.clientY)
              }, OU(uU)
            }
          },
          lU = jU => {
            if (jU.pointerId !== FU) return;
            const eU = uU && qe(uU.guides, jU.clientX, jU.clientY);
            aU(), WU(), eU && pU.current.onDrop(UU, eU.place, eU.keepsCodeRoom)
          },
          JU = UU => {
            UU.pointerId === FU && zU()
          },
          WU = () => {
            setTimeout((() => {
              TU.current = !1
            }))
          },
          aU = () => {
            KU.current = null, window.removeEventListener("pointermove", AU), window.removeEventListener("pointerup", lU), window.removeEventListener("lostpointercapture", JU), eU.isConnected && eU.hasPointerCapture(FU) && eU.releasePointerCapture(FU), OU(null)
          },
          zU = () => {
            aU(), TU.current && window.addEventListener("pointerup", WU, {
              once: !0
            })
          };
        KU.current = zU, eU.setPointerCapture(FU), window.addEventListener("pointermove", AU), window.addEventListener("pointerup", lU), window.addEventListener("lostpointercapture", JU)
      }), []);
      return {
        drag: FU,
        press: wU,
        consumeClick: (0, nU.useCallback)((() => TU.current), [])
      }
    }

    function He() {
      const UU = (0, oj.o)(Ej.f),
        [jU, eU] = (0, cj.u)(sj),
        nU = UU ? Gj : jU,
        FU = kj(nU, Gj) ? null : () => {
          eU(Gj)
        };
      return {
        narrow: UU,
        layout: nU,
        setLayout: eU,
        reset: FU
      }
    }

    function De(UU) {
      const {
        layout: jU
      } = He();
      return function(UU, jU) {
        const eU = mj(UU, jU);
        return Yj.flatMap((UU => eU[UU].map((UU => UU.active))))
      }(jU, UU)
    }

    function Re(UU) {
      let {
        panels: jU,
        worldExpanded: eU,
        children: FU
      } = UU;
      const {
        t: OU
      } = (0, RU.P)(), {
        narrow: pU,
        layout: KU,
        setLayout: TU
      } = He(), wU = !pU && !eU, qU = Bj.filter((UU => !1 !== jU[UU])), uU = UU => jU[UU], [AU] = (0, nU.useState)((() => new Map)), lU = (0, nU.useRef)(KU), JU = (0, nU.useRef)(null);
      kj(lU.current, KU) || (JU.current ??= function(UU) {
        const jU = [],
          eU = document.activeElement;
        let nU = null;
        for (const FU of UU) {
          for (const UU of FU.querySelectorAll("*")) 0 === UU.scrollTop && 0 === UU.scrollLeft || jU.push([UU, UU.scrollTop, UU.scrollLeft]);
          eU instanceof HTMLElement && FU.contains(eU) && (nU = () => eU)
        }
        return () => {
          var UU, eU;
          for (const [nU, FU, OU] of jU) nU.scrollTop = FU, nU.scrollLeft = OU;
          null === (UU = nU) || void 0 === UU || null === (eU = UU()) || void 0 === eU || eU.focus({
            preventScroll: !0
          })
        }
      }(AU.values())), (0, nU.useLayoutEffect)((() => {
        var UU;
        lU.current = KU, null === (UU = JU.current) || void 0 === UU || UU.call(JU), JU.current = null
      }), [KU]);
      const [WU, aU] = (0, nU.useState)(null);
      (0, nU.useEffect)((() => {
        if (!WU) return;
        const UU = setTimeout((() => {
          aU(null)
        }), 5e3);
        return () => {
          clearTimeout(UU)
        }
      }), [WU]);
      const zU = (0, nU.useCallback)(((UU, jU) => {
          aU({
            front: UU,
            content: OU("codeEditorPanels:joinedForCode", {
              panel: OU(Zj[UU]),
              group: OU(Zj[jU])
            })
          })
        }), [OU]),
        fU = (0, nU.useCallback)(((UU, jU, eU) => {
          TU(Qj(sj.get(), UU, jU)), eU && "join" in jU && zU(UU, jU.join)
        }), [TU, zU]),
        {
          drag: tU,
          press: HU,
          consumeClick: LU
        } = te(KU, qU, fU),
        SU = (0, nU.useRef)(null);
      SU.current = (UU, jU) => {
        const eU = jU.target;
        wU && eU.closest("[data-panel-drag]") && !eU.closest("button, a, input, textarea, select, label, [role='button'], [data-pad-focusable]") && HU(UU, jU)
      };
      const cU = UU => {
          let jU = AU.get(UU);
          return jU || (jU = document.createElement("div"), jU.className = "CodeEditorPanelHost", jU.addEventListener("pointerdown", (jU => {
            SU.current(UU, jU)
          })), AU.set(UU, jU)), jU
        },
        NU = (UU, jU) => {
          const eU = function(UU, jU, eU, nU) {
            const FU = Vj(UU, eU),
              OU = mj(UU, jU)[FU],
              pU = nU.groups[eU];
            if (!OU.some((UU => 1 === UU.ids.length && UU.ids[0] === eU)) || !pU) return null;
            const KU = hj(FU);
            return (OU.length > 1 ? (KU ? pU.height : pU.width) < 160 : KU ? nU.codeWidth < 280 : nU.code.height < 160) ? Te(Object.keys(nU.groups).filter((UU => UU !== eU)), pU, nU) : null
          }(jU, qU, UU, fe(cU(UU).closest(".CodeEditorMainArea")));
          return eU ? (zU(UU, eU), Qj(jU, UU, {
            join: eU
          })) : jU
        },
        XU = (0, nU.useRef)(null),
        oU = qU.join();
      (0, nU.useLayoutEffect)((() => {
        const UU = XU.current;
        XU.current = qU;
        const jU = qU.filter((jU => UU && !UU.includes(jU)));
        if (pU || 0 === jU.length) return;
        const eU = sj.get(),
          nU = jU.reduce(Cj, eU),
          FU = 1 === jU.length ? NU(jU[0], nU) : nU;
        kj(FU, eU) || TU(FU)
      }), [oU, pU]);
      const EU = Object.fromEntries(qU.map((UU => [UU, uU(UU).close]))),
        BU = mj(KU, qU),
        ZU = UU => yj(KU, UU.ids[0]).ids[0],
        rU = function(UU) {
          const jU = jU => UU[jU].flatMap((UU => UU.ids)),
            eU = UU => {
              const eU = jU(UU);
              return eU.length > 0 ? xj.find((UU => {
                let [jU] = UU;
                return eU.includes(jU)
              }))[1] : "0px"
            },
            nU = jU("left").some((UU => "chat" !== UU));
          return {
            left: eU("left"),
            right: nU ? `min(${eU("right")}, calc(70% - ${eU("left")}))` : eU("right"),
            top: Pj(jU("top")),
            bottom: Pj(jU("bottom"))
          }
        }(BU),
        YU = UU => BU[UU].length > 0 && (0, IU.jsx)(Ue, {
          dock: UU,
          groups: BU[UU],
          groupKey: ZU,
          size: rU[UU],
          hostFor: cU,
          closers: EU,
          worldExpanded: eU,
          movable: wU,
          onPress: HU,
          consumeClick: LU,
          activate: bj,
          hint: WU
        });
      return (0, IU.jsxs)(IU.Fragment, {
        children: [YU("left"), (0, IU.jsxs)("div", {
          className: DU()("CodeEditorCentre", {
            HoldsWorld: [...BU.top, ...BU.bottom].some((UU => UU.ids.includes("worldView")))
          }),
          children: [YU("top"), (0, IU.jsx)("div", {
            className: "CodeEditorCentreRow",
            children: FU
          }), YU("bottom")]
        }), YU("right"), tU && (0, IU.jsx)(Ae, {
          drag: tU
        }), qU.map((UU => (0, Xj.createPortal)(uU(UU).content, cU(UU), UU)))]
      })
    }

    function Le(UU) {
      let {
        label: jU,
        hint: eU
      } = UU;
      return (0, IU.jsxs)("span", {
        className: "CodeEditorOptionText",
        children: [(0, IU.jsx)("span", {
          children: jU
        }), (0, IU.jsx)("span", {
          className: "CodeEditorOptionHint",
          children: eU
        })]
      })
    }

    function Se(UU) {
      let {
        label: jU,
        hint: eU,
        checked: nU,
        onChange: FU
      } = UU;
      return (0, IU.jsxs)("label", {
        className: "CodeEditorMoreOptionsRow CodeEditorOptionSwitch",
        children: [(0, IU.jsx)(Le, {
          label: jU,
          hint: eU
        }), (0, IU.jsx)(Rj.d, {
          checked: nU,
          onChange: UU => {
            FU(UU.target.checked)
          }
        })]
      })
    }

    function ce(UU) {
      let {
        setting: jU,
        label: eU,
        hint: nU
      } = UU;
      const [FU, OU] = (0, cj.u)(jU);
      return (0, IU.jsx)(Se, {
        label: eU,
        hint: nU,
        checked: FU,
        onChange: OU
      })
    }

    function Ne() {
      const {
        t: UU
      } = (0, RU.P)(), jU = (0, Dj.d)(), eU = (0, Dj.f)();
      return jU ? (0, IU.jsx)(IU.Fragment, {
        children: ["logs", "errors"].map((nU => {
          var FU;
          const OU = tj.q[nU],
            pU = jU.state.rules.find((UU => UU.key === OU));
          return pU ? (0, IU.jsx)(Se, {
            label: UU("logs" === nU ? "codeEditorConsole:logsInChat" : "codeEditorConsole:errorsInChat"),
            hint: UU("codeEditorConsole:inChatHint"),
            checked: null !== (FU = eU.get(OU)) && void 0 !== FU ? FU : !0 === pU.value,
            onChange: UU => {
              eU.hold(OU, UU, jU.send({
                type: "setRule",
                key: OU,
                value: UU
              }, `rule:${OU}`))
            }
          }, OU) : null
        }))
      }) : null
    }

    function Xe() {
      const {
        t: UU
      } = (0, RU.P)(), {
        reset: jU
      } = He();
      return jU ? (0, IU.jsxs)("div", {
        className: "CodeEditorMoreOptionsRow",
        children: [(0, IU.jsx)(Le, {
          label: UU("codeEditorPanels:panelLayout"),
          hint: UU("codeEditorPanels:panelLayoutHint")
        }), (0, IU.jsx)(aU.i, {
          className: "CodeEditorButton",
          onClick: jU,
          children: UU("codeEditorPanels:resetLayout")
        })]
      }) : null
    }

    function oe(UU) {
      let {
        engine: jU,
        onSetEngine: eU,
        aiHints: nU,
        isWorldCode: FU,
        variation: OU
      } = UU;
      const {
        t: pU
      } = (0, RU.P)(), [KU] = (0, cj.u)(cj.h), {
        answer: TU,
        hasPlayer: wU
      } = (0, Sj.d)(Lj.j);
      return (0, IU.jsxs)("div", {
        className: "CodeEditorMoreOptions",
        children: [(0, IU.jsx)(Uj.c, {
          children: pU("codeEditor:moreOptions")
        }), jU && (0, IU.jsx)(Se, {
          label: pU("codeEditorEngine:toggle"),
          hint: pU("codeEditorEngine:toggleHint"),
          checked: "ses" === jU,
          onChange: UU => {
            eU(UU ? "ses" : "quickjs")
          }
        }), nU && (0, IU.jsx)(Se, {
          label: pU("codeEditorAiHints:toggle"),
          hint: pU("codeEditorAiHints:toggleHint"),
          checked: nU.shown,
          onChange: nU.setShown
        }), nU && wU && (0, IU.jsx)(Se, {
          label: pU("aiHelperSafetyCheck:toggle"),
          hint: pU("aiHelperSafetyCheck:toggleHint"),
          checked: !0 === TU,
          onChange: Nj.e
        }), nU && cj.h.canChange && (0, IU.jsx)(Se, {
          label: pU("codeEditorAiKeySafetyCheck:toggle"),
          hint: pU("codeEditorAiKeySafetyCheck:toggleHint"),
          checked: KU,
          onChange: Nj.c
        }), (0, IU.jsx)(ce, {
          setting: cj.m,
          label: pU("codeEditorConsole:errorNotes"),
          hint: pU("codeEditorConsole:errorNotesHint")
        }), (0, IU.jsx)(ce, {
          setting: cj.r,
          label: pU("codeEditorConsole:logNotes"),
          hint: pU("codeEditorConsole:logNotesHint")
        }), FU && (0, IU.jsx)(ce, {
          setting: cj.s,
          label: pU("codeEditorWhatRan:toggle"),
          hint: pU("codeEditorWhatRan:toggleHint")
        }), (0, IU.jsx)(Ne, {}), (0, IU.jsx)(Xe, {}), OU && (0, IU.jsxs)("div", {
          className: "CodeEditorMoreOptionsRow",
          children: [(0, IU.jsx)(Hj.f, {
            label: "codeEditor:variationLabel",
            children: (0, IU.jsx)(uj.c, {
              className: "CodeEditorVariationInput",
              maxLength: 32,
              defaultValue: OU.name,
              onValueChange: OU.setName,
              onEnter: OU.reload
            })
          }), (0, IU.jsx)(aU.I, {
            className: "CodeEditorButton",
            onClick: OU.reload,
            children: pU("codeEditor:reloadAsVariation")
          })]
        })]
      })
    }
    var Ee = eU(1863),
      Be = eU(39120),
      Ze = eU(39122);

    function re(UU) {
      let {
        close: jU
      } = UU;
      const {
        t: eU
      } = (0, RU.P)(), nU = [{
        name: eU("codeEditor:welcomeTutorial"),
        tutorial: "welcome"
      }, {
        name: eU("codeEditor:docsOverviewTutorial"),
        tutorial: "docsOverview"
      }, {
        name: eU("codeEditorAiTutorial:tutorialName"),
        tutorial: "aiHelperOverview"
      }];
      return (0, IU.jsxs)("div", {
        className: "PromptGenericPopup CodeEditorTutorialsPopup",
        children: [(0, IU.jsx)(Uj.c, {
          children: eU("codeEditor:tutorialsTitle")
        }), (0, IU.jsx)("div", {
          className: "CodeEditorTutorialsList",
          children: nU.map((UU => (0, IU.jsx)(aU.f, {
            className: "CodeEditorTutorialsListButton",
            onClick: () => {
              jU(), (0, Ze.H)(UU.tutorial)
            },
            children: UU.name
          }, UU.tutorial)))
        })]
      })
    }
    var Ye = eU(32);

    function Ie() {
      const {
        t: UU
      } = (0, RU.P)();
      return (0, IU.jsxs)("div", {
        className: "WinterGameJamDescription",
        children: [(0, IU.jsx)("p", {
          children: UU("winterGameJam:enter")
        }), (0, IU.jsx)("p", {
          children: UU("winterGameJam:prize")
        })]
      })
    }
    const Ge = "winterGameJamPopupShown",
      he = ["welcome", "docsOverview", "aiHelperOverview"];

    function Ve(UU) {
      let {
        onExport: jU
      } = UU;
      const {
        t: eU
      } = (0, RU.P)(), FU = (0, nU.useRef)(null), OU = (0, nU.useRef)(jU);
      OU.current = jU;
      const pU = () => {
        Ye.g.setItem(Ge, !0), FU.current = function(UU) {
          let {
            onPublish: jU
          } = UU;
          return rU.NotificationProvider.showCustomPopup({
            body: UU => (0, IU.jsx)(ZU.n, {
              className: "WinterGameJamPopup",
              title: "winterGameJam:title",
              subtitle: (0, IU.jsx)(Ie, {}),
              confirm: {
                text: "winterGameJam:publish",
                onClick: () => {
                  UU(), jU()
                }
              }
            }),
            unlockPointerKey: "winterGameJam",
            middleScreenPopupContainerClassName: CU.b
          })
        }({
          onPublish: () => {
            OU.current("Holiday")
          }
        })
      };
      return (0, nU.useEffect)((() => {
        const UU = () => {
          !0 === Ye.g.getItem(Ge) || he.some((UU => null !== (0, Ze.m)(UU))) || rU.NotificationProvider.hasPopup() || pU()
        };
        let jU = setTimeout(UU, 0);
        const eU = () => {
            clearTimeout(jU), jU = setTimeout(UU, 0)
          },
          nU = (0, Ze.I)(eU),
          OU = rU.NotificationProvider.subscribePopupChanges(eU);
        return () => {
          var UU;
          clearTimeout(jU), nU(), OU(), null === (UU = FU.current) || void 0 === UU || UU.tearDownNotification()
        }
      }), []), (0, IU.jsxs)(aU.f, {
        className: "CodeEditorButton WinterGameJamButton",
        ariaLabel: eU("winterGameJam:button"),
        onClick: pU,
        children: [(0, IU.jsx)(BU.c, {
          name: "snowflake"
        }), (0, IU.jsx)("span", {
          className: "WinterGameJamButtonLabel",
          children: eU("winterGameJam:button")
        })]
      })
    }
    var ye = eU(819),
      ie = eU(2648),
      ge = eU(42267),
      Qe = eU(5699);
    const Ce = (0, nU.forwardRef)((function(UU, jU) {
      let {
        value: eU,
        onChange: nU,
        onSubmit: FU,
        placeholder: OU,
        maxLength: pU,
        rows: KU = 2,
        allowNewLines: TU = !1,
        onKeyDown: wU,
        before: qU
      } = UU;
      const {
        t: uU
      } = (0, RU.P)(), AU = "" !== eU.trim(), lU = () => {
        AU && FU()
      };
      return (0, IU.jsxs)("div", {
        className: "PanelPromptInputRow",
        children: [qU, (0, IU.jsx)("textarea", {
          ref: jU,
          className: "PanelPromptInput",
          value: eU,
          maxLength: pU,
          rows: KU,
          placeholder: OU,
          spellCheck: !1,
          autoComplete: "off",
          onChange: UU => {
            nU(TU ? UU.target.value : UU.target.value.replace(/\r?\n/g, " "))
          },
          onKeyDown: UU => {
            UU.nativeEvent.isComposing || 229 === UU.nativeEvent.keyCode ? UU.stopPropagation() : "Escape" !== UU.key && (UU.stopPropagation(), null === wU || void 0 === wU || wU(UU), UU.defaultPrevented || "Enter" !== UU.key || TU && UU.shiftKey || (UU.preventDefault(), lU()))
          }
        }), (0, IU.jsx)(aU.f, {
          className: "PanelPromptSend",
          disabled: !AU,
          onClick: lU,
          ariaLabel: uU("codeEditorPanels:send"),
          children: (0, IU.jsx)(BU.c, {
            name: "arrow-up"
          })
        })]
      })
    }));

    function me(UU) {
      let {
        inputRef: jU
      } = UU;
      const {
        t: eU
      } = (0, RU.P)(), {
        messages: FU,
        reportedPlayers: OU,
        channel: pU
      } = (0, Qe.m)(), [KU, TU] = (0, nU.useState)(""), wU = (0, nU.useRef)({
        stepsBack: 0,
        text: ""
      });
      return (0, IU.jsxs)("div", {
        className: "CodeEditorChatPanel",
        "data-replay-redact": !0,
        children: [(0, IU.jsx)("div", {
          className: "CodeEditorChatHeader",
          "data-panel-drag": !0,
          children: (0, IU.jsx)("span", {
            className: "CodeEditorChatTitle",
            children: eU("codeEditorChat:title")
          })
        }), 0 === FU.length ? (0, IU.jsx)("div", {
          className: "CodeEditorChatEmpty",
          children: eU("codeEditorChat:empty")
        }) : (0, IU.jsx)("div", {
          className: "ChatMessages CodeEditorChatMessages",
          children: (0, IU.jsx)(ge.b, {
            messages: FU,
            reportedPlayers: OU
          })
        }), (0, IU.jsx)(Ce, {
          ref: jU,
          value: KU,
          onChange: TU,
          onSubmit: () => {
            (0, Qe.k)(KU), TU(""), wU.current = {
              stepsBack: 0,
              text: ""
            }
          },
          maxLength: EU.Sc,
          rows: 1,
          placeholder: pU ? eU("touchOnly" === (0, ye.d)() ? "codeEditorChat:channelPlaceholderTouch" : "codeEditorChat:channelPlaceholder", {
            channel: pU.channelName
          }) : eU("codeEditorChat:placeholder"),
          before: pU && (0, IU.jsx)("button", {
            type: "button",
            className: "CodeEditorChatChannel",
            style: {
              backgroundColor: pU.elementBgColor
            },
            onClick: () => {
              Qe.b.selectNextChannel(), jU.current.focus()
            },
            children: (0, IU.jsx)(ie.c, {
              text: pU.elementContent
            })
          }),
          onKeyDown: UU => {
            const jU = KU === wU.current.text;
            if ("ArrowUp" !== UU.key && "ArrowDown" !== UU.key || !jU && "" !== KU) "Tab" === UU.key && !UU.shiftKey && pU && (UU.preventDefault(), Qe.b.selectNextChannel());
            else {
              UU.preventDefault();
              const eU = jU ? wU.current.stepsBack : 0;
              wU.current = (0, Qe.i)(eU + ("ArrowUp" === UU.key ? 1 : -1)), TU(wU.current.text)
            }
          }
        })]
      })
    }
    var ke = eU(15),
      se = eU(2650),
      be = eU(1679);
    class Me {
      constructor(UU, jU, eU) {
        this.measure = UU, this.apply = jU, this.now = eU, this.last = null, this.resizedAt = -1 / 0, this.resizing = !1, this.stretchedAt = null
      }
      get rect() {
        var UU, jU;
        return null !== (UU = null === (jU = this.last) || void 0 === jU ? void 0 : jU.rect) && void 0 !== UU ? UU : null
      }
      sync() {
        const UU = function(UU) {
          const jU = Math.round(UU.left),
            eU = Math.round(UU.top);
          return {
            left: jU,
            top: eU,
            width: Math.round(UU.right) - jU,
            height: Math.round(UU.bottom) - eU
          }
        }(this.measure());
        if (UU.width <= 0 || UU.height <= 0) return;
        const jU = this.now(),
          eU = this.last;
        let nU = {
          width: UU.width,
          height: UU.height
        };
        null === eU || UU.width === eU.rect.width && UU.height === eU.rect.height || (this.resizing = jU - this.resizedAt < 100, this.resizedAt = jU);
        const FU = null !== eU && this.resizing && jU - this.resizedAt < 100 && (UU.width !== eU.bufferSize.width || UU.height !== eU.bufferSize.height);
        FU && (this.stretchedAt ??= jU), FU && jU - this.stretchedAt < 250 ? nU = eU.bufferSize : this.stretchedAt = null;
        const OU = {
          rect: UU,
          bufferSize: nU
        };
        var pU, KU;
        null !== eU && (KU = OU, (pU = eU).rect.left === KU.rect.left && pU.rect.top === KU.rect.top && pU.rect.width === KU.rect.width && pU.rect.height === KU.rect.height && pU.bufferSize.width === KU.bufferSize.width && pU.bufferSize.height === KU.bufferSize.height) || (this.last = OU, this.apply(OU))
      }
      stop() {
        null !== this.last && (this.last = null, this.apply(null))
      }
    }

    function xe(UU) {
      const {
        style: jU
      } = document.documentElement;
      for (const [eU, nU] of [
          ["--worldViewLeft", null === UU || void 0 === UU ? void 0 : UU.left],
          ["--worldViewTop", null === UU || void 0 === UU ? void 0 : UU.top],
          ["--worldViewWidth", null === UU || void 0 === UU ? void 0 : UU.width],
          ["--worldViewHeight", null === UU || void 0 === UU ? void 0 : UU.height]
        ]) void 0 === nU ? jU.removeProperty(eU) : jU.setProperty(eU, `${nU}px`)
    }
    var ve = eU(1666);

    function Pe(UU) {
      return (0, ve.w)().some((jU => jU !== UU))
    }

    function de(UU, jU) {
      return UU.map((UU => jU ? String(UU) : UU.toFixed(1))).join(", ")
    }

    function Un(UU) {
      let {
        freeCamera: jU,
        picking: eU,
        hovered: FU
      } = UU;
      const {
        t: OU
      } = (0, RU.P)(), pU = (0, nU.useRef)(null), TU = (0, nU.useRef)(null);
      return (0, nU.useEffect)((() => {
        const UU = (UU, jU) => {
            UU.textContent !== jU && (UU.textContent = jU)
          },
          eU = () => {
            const eU = jU ? KU.gameBridge.lookup("freeCameraPos", null) : null;
            UU(pU.current, de(null !== eU && void 0 !== eU ? eU : KU.gameBridge.lookup("localPos", null), !1));
            const nU = KU.gameBridge.lookup("targetedBlockPos", null);
            UU(TU.current, nU ? de(nU, !0) : "-")
          };
        return eU(), (0, be.V)(eU)
      }), [jU]), (0, IU.jsxs)("div", {
        className: "WorldPanelCoordinates",
        children: [(0, IU.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: OU(jU ? "codeEditorWorld:camera" : "codeEditorWorld:position")
        }), (0, IU.jsx)("span", {
          ref: pU
        }), (0, IU.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: OU("codeEditorWorld:lookingAt")
        }), (0, IU.jsx)("span", {
          ref: TU,
          hidden: eU
        }), eU && (0, IU.jsxs)(IU.Fragment, {
          children: [(0, IU.jsx)("span", {
            children: FU ? de(FU.pos, !0) : "-"
          }), FU && (0, IU.jsx)("span", {
            className: "WorldPanelCoordsName",
            children: FU.name
          })]
        })]
      })
    }
    var jn = eU(42672),
      en = eU(1995);

    function nn(UU) {
      const jU = UU.currentTarget.getBoundingClientRect();
      return {
        x: (UU.clientX - jU.left) / jU.width,
        y: (UU.clientY - jU.top) / jU.height
      }
    }

    function Fn(UU) {
      const [jU, eU] = (0, nU.useState)(!1), [FU, OU] = (0, nU.useState)(null), pU = (0, nU.useRef)(null);
      (0, nU.useEffect)((() => {
        if (!jU) return;
        let UU = null,
          eU = null,
          nU = 1 / 0;
        const FU = (0, be.O)((jU => {
          nU += jU;
          const FU = pU.current;
          if (FU === eU && nU < 100) return;
          eU = FU, nU = 0;
          const TU = FU && KU.gameBridge.lookup("blockAtViewPoint", FU);
          var wU, qU;
          (wU = TU) === (qU = UU) || null !== wU && null !== qU && wU.name === qU.name && (0, jn.e)(wU.pos, qU.pos) && (0, jn.e)(wU.normal, qU.normal) || (UU = TU, OU(TU), KU.gameBridge.send("setBlockHighlight", TU))
        }));
        return () => {
          FU(), null !== UU && KU.gameBridge.send("setBlockHighlight", null), OU(null)
        }
      }), [jU]);
      const TU = (0, nU.useCallback)((() => {
        eU(!1)
      }), []);
      ae(jU, TU);
      const wU = nU => {
          if (!jU) return;
          const FU = KU.gameBridge.lookup("blockAtViewPoint", nn(nU));
          null !== FU && (eU(!1), UU(FU.pos))
        },
        qU = jU ? (0, en.h)(wU, "pointerup") : null,
        uU = {
          onPointerDown: UU => {
            null === qU || void 0 === qU || qU.onPointerDown(UU)
          },
          onPointerMove: UU => {
            pU.current = nn(UU)
          },
          onPointerLeave: () => {
            pU.current = null
          },
          onPointerUp: null === qU || void 0 === qU ? void 0 : qU.onPointerUp,
          onClick: UU => {
            "pointerType" in UU.nativeEvent && "touch" === UU.nativeEvent.pointerType || wU(UU)
          }
        };
      return {
        picking: jU,
        setPicking: eU,
        hovered: FU,
        slotHandlers: uU
      }
    }

    function On(UU) {
      KU.gameBridge.send("setFreeCameraMovesFly", UU)
    }

    function pn(UU) {
      let {
        shown: jU,
        inView: eU,
        setShown: pU,
        canInsertCode: KU,
        unlock: TU
      } = UU;
      const {
        t: wU
      } = (0, RU.P)(), {
        isTouchScreen: uU
      } = (0, ke.p)(["isTouchScreen"]), AU = (0, nU.useRef)(null), lU = (0, nU.useCallback)((() => {
        var UU;
        null === (UU = AU.current.closest(".CodeEditorBg").querySelector(".cm-content")) || void 0 === UU || UU.focus()
      }), []), {
        control: JU,
        take: zU,
        release: fU,
        blocked: tU
      } = function(UU, jU) {
        const [eU, FU] = (0, nU.useState)("none"), pU = (0, nU.useRef)("none"), [KU, TU] = (0, nU.useState)(!1), wU = UU => {
          pU.current = UU, FU(UU)
        }, qU = (0, nU.useCallback)((() => {
          const eU = pU.current;
          "none" !== eU && (wU("none"), (0, ve.B)(jU.request), "mouse" === eU && UU())
        }), [UU, jU]), uU = (0, nU.useCallback)((UU => {
          Pe(jU.request) ? TU(!0) : (wU("mouse" === UU && "touchOnly" !== (0, ye.d)() ? "mouse" : "touch"), (0, ve.z)(jU.request))
        }), [jU]);
        return (0, OU.f)("pointerLockUpdate", (UU => {
          UU && "touch" === pU.current && "touchOnly" !== (0, ye.d)() ? wU("mouse") : UU || "mouse" !== pU.current || qU()
        })), (0, nU.useEffect)((() => {
          if (!KU) return;
          const UU = () => {
            Pe(jU.request) || TU(!1)
          };
          return UU(), (0, ve.p)(UU)
        }), [KU, jU]), ae("none" !== eU, qU), (0, nU.useEffect)((() => {
          if ("none" === eU) return;
          const UU = UU => {
            (0, We.isTextEntry)(UU.target) && qU()
          };
          return document.addEventListener("focusin", UU), () => {
            document.removeEventListener("focusin", UU)
          }
        }), [eU, qU]), (0, nU.useEffect)((() => (document.addEventListener("pointerlockerror", qU), () => {
          document.removeEventListener("pointerlockerror", qU)
        })), [qU]), (0, nU.useEffect)((() => () => {
          "none" !== pU.current && jU.wanted() && (0, ve.B)(jU.request)
        }), [jU]), {
          control: eU,
          take: uU,
          release: qU,
          blocked: KU
        }
      }(lU, TU), HU = (0, oj.o)(Ej.f);
      (0, nU.useEffect)((() => {
        "touch" !== JU || "shown" !== jU || HU ? "none" === JU && "expanded" === jU && pU("shown") : pU("expanded")
      }), [JU, HU]),
      function(UU, jU, eU) {
        const FU = (0, nU.useRef)(jU);
        FU.current = jU;
        const OU = (0, nU.useRef)(null);
        (0, nU.useLayoutEffect)((() => {
          if (!eU) return;
          const jU = new Me((() => UU.current.getBoundingClientRect()), (UU => {
            var jU;
            "none" !== FU.current && xe(null !== (jU = null === UU || void 0 === UU ? void 0 : UU.rect) && void 0 !== jU ? jU : null), (0, be._)().setGameView(UU)
          }), (() => performance.now()));
          OU.current = jU, jU.sync();
          const nU = (0, be.N)((() => {
            jU.sync()
          }));
          return () => {
            nU(), ke.e.set({
              worldPanelHud: null
            }), jU.stop(), OU.current = null
          }
        }), [UU, eU]), (0, nU.useLayoutEffect)((() => {
          const UU = OU.current;
          UU && (UU.sync(), xe("none" === jU ? null : UU.rect), ke.e.set({
            worldPanelHud: jU
          }))
        }), [jU, eU])
      }(AU, "touch" === JU ? "touchControls" : "none", eU), (0, nU.useEffect)((() => {
        eU || fU()
      }), [eU, fU]);
      const {
        picking: LU,
        setPicking: SU,
        hovered: cU,
        slotHandlers: {
          onPointerDown: NU,
          ...XU
        }
      } = Fn((UU => {
        FU.m.Au("CodeEditorInsertText", {
          text: `[${UU.join(", ")}]`,
          focus: !uU
        }), (0, Ej.f)() && pU("hidden")
      })), oU = function() {
        const {
          allowed: UU,
          movesFly: jU
        } = (0, qU.j)("freeCamera"), eU = (0, nU.useRef)(jU), FU = (0, nU.useRef)(jU);
        return FU.current !== jU && (FU.current = jU, eU.current = jU), (0, nU.useEffect)((() => () => {
          eU.current && On(!1)
        }), []), {
          allowed: UU,
          on: jU,
          toggle: () => {
            eU.current = !jU, On(!jU)
          }
        }
      }(), EU = (0, WU.h)("hideCoordinates"), ZU = (0, qU.j)("localPlayerAlive"), rU = !ZU || tU;
      (0, nU.useEffect)((() => {
        ZU || fU()
      }), [ZU, fU]), (0, nU.useEffect)((() => {
        !rU && KU && eU || SU(!1)
      }), [rU, KU, eU, SU]);
      const YU = oU.on ? aU.o : aU.f,
        GU = LU ? aU.o : aU.f;
      return (0, IU.jsxs)("div", {
        className: "WorldPanel",
        children: [(0, IU.jsxs)("div", {
          className: "WorldPanelHeader",
          "data-panel-drag": !0,
          children: [(0, IU.jsx)("span", {
            className: "WorldPanelTitle",
            children: wU("codeEditorWorld:title")
          }), "touch" === JU && !HU && (0, IU.jsx)(aU.f, {
            className: "WorldPanelButton",
            onClick: fU,
            children: wU("codeEditorWorld:backToCode")
          }), !rU && oU.allowed && !uU && (0, IU.jsx)(Ee.f, {
            tooltipInner: wU("codeEditorWorld:freeCameraTooltip"),
            hoverOnly: !0,
            children: (0, IU.jsx)(YU, {
              className: "WorldPanelButton",
              ariaPressed: oU.on,
              ariaLabel: wU("codeEditorWorld:freeCamera"),
              onClick: oU.toggle,
              children: (0, IU.jsx)(BU.c, {
                name: "video"
              })
            })
          }), !rU && KU && (0, IU.jsx)(Ee.f, {
            tooltipInner: wU("codeEditorWorld:pickTooltip"),
            hoverOnly: !0,
            children: (0, IU.jsxs)(GU, {
              className: "WorldPanelButton",
              ariaPressed: LU,
              onClick: () => {
                fU(), SU(!LU)
              },
              children: [(0, IU.jsx)(BU.c, {
                name: "crosshairs"
              }), wU("codeEditorWorld:pick")]
            })
          })]
        }), !EU && (0, IU.jsx)(Un, {
          freeCamera: oU.on,
          picking: LU,
          hovered: cU
        }), (0, IU.jsxs)("div", {
          ref: AU,
          className: DU()("WorldPanelSlot", {
            TouchControl: "touch" === JU,
            Picking: LU
          }),
          onPointerDown: UU => {
            0 !== UU.button || rU || LU || zU(UU.pointerType), NU(UU)
          },
          ...XU,
          children: [!rU && !LU && (0, IU.jsx)("div", {
            className: "WorldPanelCrosshair",
            children: "+"
          }), !rU && "touch" !== JU && (0, IU.jsxs)("div", {
            className: "WorldPanelHint",
            children: [LU && wU(uU ? "codeEditorWorld:tapToPick" : "codeEditorWorld:clickToPick"), !LU && "none" === JU && !oU.on && wU(uU ? "codeEditorWorld:tapToPlay" : "codeEditorWorld:clickToPlay"), !LU && "none" === JU && oU.on && wU("codeEditorWorld:clickToFly"), "mouse" === JU && (0, IU.jsxs)(IU.Fragment, {
              children: [(0, IU.jsx)(se.d, {
                noaAction: "OpenLobbyLeaderboard"
              }), wU("codeEditorWorld:backToCode")]
            })]
          }), rU && (0, IU.jsxs)("div", {
            className: "WorldPanelWaiting",
            children: [(0, IU.jsx)("span", {
              children: wU(ZU ? "codeEditorWorld:gameWaiting" : "codeEditorWorld:died")
            }), (0, IU.jsx)(aU.f, {
              onClick: Je.h,
              children: wU("codeEditorWorld:toGame")
            })]
          })]
        })]
      })
    }
    var Kn = eU(5158),
      Tn = eU(4899),
      wn = eU(42677),
      qn = eU(42684);

    function un(UU) {
      return "notStarted" === UU.verdict || "failed" === UU.verdict || "notRun" === UU.verdict
    }

    function An(UU, jU) {
      return "pending" === jU.verdict ? UU("codeEditorConsole:blockRunPending", {
        n: jU.id
      }) : "failed" === jU.verdict ? UU("codeEditorConsole:blockRunFailed", {
        n: jU.id
      }) : "notRun" === jU.verdict ? void 0 === jU.reason ? UU("codeEditorConsole:blockRunNotRun", {
        n: jU.id
      }) : UU("codeEditorConsole:blockRunNotRunBecause", {
        n: jU.id,
        reason: jU.reason
      }) : UU("codeEditorConsole:blockRunRan", {
        n: jU.id
      })
    }

    function Jn(UU, jU) {
      return "pending" === jU.verdict ? UU("codeEditorConsole:runPending", {
        n: jU.id
      }) : un(jU) ? UU("failed" === jU.verdict ? "codeEditorConsole:runFailed" : "codeEditorConsole:runNotStarted", {
        n: jU.id
      }) : "unchanged" === jU.verdict ? UU("codeEditorConsole:runUnchanged", {
        n: jU.id
      }) : jU.callbacks.length > 0 ? UU("codeEditorConsole:runRunning", {
        n: jU.id,
        callbacks: jU.callbacks.join(", ")
      }) : UU("codeEditorConsole:runRunningNoCallbacks", {
        n: jU.id
      })
    }
    const Wn = (0, nU.memo)((function(UU) {
      let {
        entry: jU,
        goToLine: eU
      } = UU;
      const {
        t: FU
      } = (0, RU.P)(), [OU, pU] = (0, nU.useState)(!1), KU = (0, tj.n)(jU.kind), {
        location: TU
      } = jU;
      return (0, IU.jsxs)("div", {
        className: DU()("ConsoleRow", {
          ConsoleRowError: KU,
          ConsoleRowNotice: "notice" === jU.kind,
          ConsoleRowResult: "result" === jU.kind
        }),
        children: [(0, IU.jsxs)("div", {
          className: "ConsoleRowMain",
          children: [void 0 !== jU.callback && (0, IU.jsx)("span", {
            className: "ConsoleRowCallback",
            children: jU.callback
          }), (0, IU.jsx)("span", {
            className: "ConsoleRowText",
            children: KU ? (0, wn.b)(jU.text, void 0, void 0 === jU.callback).text : jU.text
          }), jU.count > 1 && (0, IU.jsxs)("span", {
            className: "ConsoleRowCount",
            "aria-label": FU("codeEditorConsole:repeats", {
              count: jU.count
            }),
            children: ["\xd7", jU.count]
          }), TU && (0, IU.jsx)("button", {
            type: "button",
            className: "ConsoleRowLine",
            "aria-label": jU.codeBlock ? FU("codeEditorConsole:goToBlockLine", {
              line: TU.line
            }) : FU("codeEditorConsole:goToLine", {
              path: TU.path,
              line: TU.line
            }),
            onClick: () => {
              eU(TU)
            },
            children: jU.codeBlock ? FU("codeEditorConsole:blockLine", {
              line: TU.line
            }) : `${TU.path}:${TU.line}`
          }), KU && (0, IU.jsx)("button", {
            type: "button",
            className: "ConsoleRowDetails",
            "aria-expanded": OU,
            onClick: () => {
              pU(!OU)
            },
            children: FU(OU ? "codeEditorConsole:hideDetails" : "codeEditorConsole:showDetails")
          })]
        }), OU && (0, IU.jsx)("pre", {
          className: "ConsoleRowRaw",
          children: jU.text
        })]
      })
    }));

    function an(UU) {
      var jU;
      let {
        state: eU,
        filter: FU,
        codeBlock: OU,
        goToLine: pU
      } = UU;
      const {
        t: KU
      } = (0, RU.P)(), TU = (0, nU.useRef)(null), wU = (0, nU.useRef)(!0), qU = (0, nU.useRef)(0);
      (0, nU.useLayoutEffect)((() => {
        const UU = TU.current;
        wU.current && (UU.scrollTop = UU.scrollHeight)
      }), [eU.entries, eU.runs, FU]), (0, nU.useEffect)((() => {
        const UU = TU.current,
          jU = new ResizeObserver((() => {
            wU.current && (UU.scrollTop = UU.scrollHeight)
          }));
        return jU.observe(UU), () => {
          jU.disconnect()
        }
      }), []);
      const uU = new Map;
      for (const nU of eU.entries) {
        if (!(0, qn.c)(nU, FU)) continue;
        const UU = uU.get(nU.runId);
        UU ? UU.push(nU) : uU.set(nU.runId, [nU])
      }
      const AU = UU => (0, IU.jsx)(Wn, {
        entry: UU,
        goToLine: pU
      }, UU.id);
      return (0, IU.jsx)("div", {
        className: "ConsoleListView",
        children: (0, IU.jsxs)("div", {
          ref: TU,
          className: "ConsoleList",
          onScroll: UU => {
            const jU = UU.currentTarget,
              eU = jU.scrollTop < qU.current;
            qU.current = jU.scrollTop, wU.current = jU.scrollHeight - jU.scrollTop - jU.clientHeight < 8 || wU.current && !eU
          },
          children: [(null !== (jU = uU.get(0)) && void 0 !== jU ? jU : []).map(AU), eU.runs.map((UU => {
            var jU;
            return (0, IU.jsxs)(nU.Fragment, {
              children: [(0, IU.jsx)("div", {
                className: DU()("ConsoleRunDivider", {
                  ConsoleRunFailed: un(UU)
                }),
                children: OU ? An(KU, UU) : Jn(KU, UU)
              }), (null !== (jU = uU.get(UU.id)) && void 0 !== jU ? jU : []).map(AU)]
            }, UU.id)
          }))]
        })
      })
    }

    function zn(UU) {
      let {
        store: jU,
        codeBlock: eU,
        run: FU,
        goToLine: OU
      } = UU;
      const {
        t: pU
      } = (0, RU.P)(), KU = (0, Tn.b)(jU), [TU, wU] = (0, nU.useState)("all"), qU = 0 === KU.entries.length && 0 === KU.runs.length;
      return (0, IU.jsxs)("div", {
        className: "CodeEditorConsolePanel",
        "data-replay-redact": !0,
        children: [(0, IU.jsxs)("div", {
          className: "CodeEditorConsoleHeader",
          "data-panel-drag": !0,
          children: [(0, IU.jsx)("span", {
            className: "CodeEditorConsoleTitle",
            children: pU("codeEditorConsole:title")
          }), FU && (0, IU.jsx)(Ee.f, {
            tooltipInner: pU(eU ? "codeEditorConsole:blockRunTooltip" : "codeEditorConsole:runTooltip"),
            hoverOnly: !0,
            children: (0, IU.jsxs)(aU.o, {
              className: "CodeEditorConsoleButton",
              onClick: FU,
              children: [(0, IU.jsx)(BU.c, {
                name: "play"
              }), pU("codeEditorConsole:run")]
            })
          }), (0, IU.jsx)(Ee.f, {
            tooltipInner: pU("codeEditorConsole:clearTooltip"),
            hoverOnly: !0,
            children: (0, IU.jsx)(aU.f, {
              className: "CodeEditorConsoleButton",
              ariaLabel: pU("codeEditorConsole:clear"),
              onClick: () => {
                jU.clear()
              },
              children: (0, IU.jsx)(BU.c, {
                name: "trash-can"
              })
            })
          })]
        }), (0, IU.jsx)("div", {
          className: "CodeEditorConsoleFilters",
          children: (0, IU.jsx)(Kn.b, {
            options: [{
              value: "all",
              label: pU("codeEditorConsole:filterAll")
            }, {
              value: "errors",
              label: pU("codeEditorConsole:filterErrors")
            }, {
              value: "logs",
              label: pU("codeEditorConsole:filterLogs")
            }],
            value: TU,
            onChange: wU,
            ariaLabel: pU("codeEditorConsole:filterLabel"),
            keepsFocus: !0
          })
        }), qU && (0, IU.jsx)("div", {
          className: "CodeEditorConsoleEmpty",
          children: pU(FU ? eU ? "codeEditorConsole:blockEmpty" : "codeEditorConsole:empty" : "codeEditorConsole:emptyViewOnly")
        }), !qU && (0, IU.jsx)(an, {
          state: KU,
          filter: TU,
          codeBlock: eU,
          goToLine: OU
        })]
      })
    }
    var fn = eU(42692);

    function tn(UU) {
      let {
        store: jU,
        codeBlock: eU,
        run: FU,
        goToLine: OU
      } = UU;
      const [pU, KU] = (0, cj.u)(cj.l), TU = null !== jU && pU, wU = (0, nU.useCallback)((() => {
        KU(!0), bj("console")
      }), [KU]), qU = (0, nU.useCallback)((() => {
        KU(!1)
      }), [KU]), uU = (0, nU.useCallback)((() => {
        pU ? qU() : wU()
      }), [pU, qU, wU]);
      (0, nU.useEffect)((() => {
        if (null !== jU) return function(UU, jU, eU) {
          var nU, FU;
          if (!jU) {
            let UU = 0;
            return fn.e.subscribeErrors((jU => {
              let {
                mine: nU,
                runId: FU
              } = jU;
              nU && FU !== UU && !(0, Ej.f)() && (UU = FU, eU())
            }))
          }
          let OU = null !== (nU = null === (FU = UU.getState().runs.at(-1)) || void 0 === FU ? void 0 : FU.id) && void 0 !== nU ? nU : 0;
          return UU.subscribe((() => {
            const jU = UU.getState().runs.at(-1);
            "failed" !== (null === jU || void 0 === jU ? void 0 : jU.verdict) || jU.id === OU || (0, Ej.f)() || (OU = jU.id, eU())
          }))
        }(jU, eU, wU)
      }), [jU, eU, wU]);
      const AU = (0, nU.useCallback)((UU => {
        let {
          path: jU,
          line: eU,
          column: nU
        } = UU;
        OU(jU, eU, void 0 === nU ? void 0 : nU - 1)
      }), [OU]);
      return {
        shown: TU,
        toggle: uU,
        close: qU,
        render: () => jU && (0, IU.jsx)(zn, {
          store: jU,
          codeBlock: eU,
          run: FU,
          goToLine: AU
        })
      }
    }
    var Hn = eU(5701),
      Dn = eU(3502),
      Rn = eU(42713),
      Ln = eU(42701),
      Sn = eU(42708);

    function cn(UU) {
      return UU.join(",")
    }
    const Nn = {
      entries: [],
      runs: [],
      activity: null
    };
    class Xn {
      constructor() {
        this.state = Nn, this.nextRunId = 1, this.merger = new Ln.d, this.listeners = new Set, this.getState = () => this.state, this.subscribe = UU => (this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }), this.clear = () => {
          this.merger.forgetRepeats();
          const UU = this.state.runs.at(-1);
          this.setState({
            ...this.state,
            entries: [],
            runs: this.state.runs.filter((jU => jU === UU || (0, qn.g)(jU)))
          })
        }
      }
      startRun(UU) {
        this.merger.forgetRepeats();
        const jU = {
            id: this.nextRunId++,
            startedAt: UU,
            verdict: "pending",
            callbacks: [],
            mine: !0
          },
          eU = [...this.state.runs, jU],
          nU = eU.length > 50 ? eU[0].id : null;
        return this.setState({
          ...this.state,
          runs: null === nU ? eU : eU.slice(1),
          entries: null === nU ? this.state.entries : this.state.entries.filter((UU => UU.runId > nU))
        }), jU
      }
      settle(UU, jU) {
        const eU = this.state.runs.find((jU => {
          let {
            id: eU
          } = jU;
          return eU === UU
        }));
        eU && (0, qn.g)(eU) && this.setState({
          ...this.state,
          runs: this.state.runs.map((UU => UU === eU ? {
            ...UU,
            ...jU
          } : UU))
        })
      }
      addLine(UU, jU, eU) {
        var nU, FU, OU;
        const pU = null === (nU = jU.codeBlock) || void 0 === nU ? void 0 : nU.line,
          KU = void 0 === pU ? jU : {
            ...jU,
            location: {
              path: Rn.e,
              line: pU
            }
          },
          TU = null !== (FU = null === (OU = this.state.runs.at(-1)) || void 0 === OU ? void 0 : OU.id) && void 0 !== FU ? FU : 0,
          {
            entries: wU,
            runs: qU
          } = this.merger.add(this.state.entries, this.state.runs, KU, UU, TU, eU);
        this.setState({
          ...this.state,
          entries: wU,
          runs: qU
        })
      }
      setState(UU) {
        this.state = UU;
        for (const jU of this.listeners) jU()
      }
    }
    const En = new class {
      constructor(UU) {
        this.deps = UU, this.blocks = new Map, this.leaveArmed = !1, UU.source.subscribeChat((UU => {
          this.addLine(UU)
        })), UU.source.subscribeRuns((UU => {
          this.settleRun(UU)
        }))
      }
      forBlock(UU) {
        return this.blockAt(UU)
      }
      startRun(UU) {
        const jU = this.blockAt(UU),
          eU = jU.startRun(this.deps.now());
        return this.deps.setTimeout((() => {
          jU.settle(eU.id, {
            verdict: "notRun"
          })
        }), fn.c), eU.id
      }
      blockAt(UU) {
        this.armLeave();
        const jU = cn(UU);
        let eU = this.blocks.get(jU);
        return eU || (eU = new Xn, this.blocks.set(jU, eU)), eU
      }
      armLeave() {
        this.leaveArmed || (this.leaveArmed = !0, this.deps.onNextLeave((() => {
          this.leaveArmed = !1, this.blocks.clear()
        })))
      }
      settleRun(UU) {
        var jU;
        null === (jU = this.blocks.get(cn(UU.pos))) || void 0 === jU || jU.settle(UU.runId, {
          verdict: UU.verdict,
          ..."notRun" === UU.verdict && null !== UU.reason ? {
            reason: UU.reason
          } : {}
        })
      }
      addLine(UU) {
        let {
          content: jU,
          worldCodeOutput: eU
        } = UU;
        var nU;
        null !== eU && void 0 !== eU && eU.codeBlock && (null === (nU = this.blocks.get(cn(eU.codeBlock.pos))) || void 0 === nU || nU.addLine((0, Hn.b)(jU), eU, this.deps.now()))
      }
    }({
      source: new Sn.b,
      onNextLeave: Dn.d,
      now: Date.now,
      setTimeout: (UU, jU) => {
        window.setTimeout(UU, jU)
      }
    });

    function Bn(UU) {
      let {
        Cu: jU,
        setWorld: eU,
        toggleWorld: nU,
        aiShown: FU,
        closeAi: OU
      } = UU;
      const {
        t: pU
      } = (0, RU.P)(), KU = FU ? "ai" : "hidden" !== jU ? "world" : "code", TU = [{
        value: "code",
        label: pU("codeEditorWorld:codePane")
      }, {
        value: "world",
        label: pU("codeEditorWorld:title")
      }];
      FU && TU.push({
        value: "ai",
        label: pU("codeEditorWorld:aiPane")
      });
      return (0, IU.jsx)("div", {
        className: "CodeEditorPaneSwitch",
        children: (0, IU.jsx)(Kn.b, {
          options: TU,
          value: KU,
          onChange: UU => {
            "world" !== UU ? (FU && OU(), eU("hidden")) : "hidden" === jU ? nU() : OU()
          },
          ariaLabel: pU("codeEditorWorld:panes"),
          keepsFocus: !0
        })
      })
    }
    var Zn = eU(1637),
      rn = eU(2997);

    function Yn(UU) {
      let {
        forceOpen: jU,
        children: eU
      } = UU;
      const {
        t: FU
      } = (0, RU.P)(), [OU, pU] = (0, nU.useState)(!1), KU = OU || jU, TU = (0, nU.useRef)(null), wU = (0, nU.useRef)(null), qU = (0, nU.useCallback)((() => {
        pU(!1)
      }), []);
      return (0, rn.e)(TU, qU), ae(OU, qU), (0, Zn.r)("popup", wU, qU, KU), (0, IU.jsxs)("div", {
        ref: TU,
        className: "CodeEditorWindowsMenu",
        children: [(0, IU.jsx)(Ee.f, {
          tooltipInner: FU("codeEditorPanels:windowsTooltip"),
          placement: "top",
          hideTooltip: KU,
          children: (0, IU.jsxs)(aU.I, {
            className: "CodeEditorButton",
            ariaExpanded: KU,
            onClick: () => {
              pU(!OU)
            },
            children: [FU("codeEditorPanels:windows"), (0, IU.jsx)(BU.c, {
              name: "caret-up",
              className: "CodeEditorWindowsCaret"
            })]
          })
        }), KU && (0, IU.jsx)(lU.c, {
          level: 3,
          surface: "raised",
          ref: wU,
          className: "CodeEditorWindowsList",
          children: eU
        })]
      })
    }
    const In = (0, nU.forwardRef)((function(UU, jU) {
      let {
        id: eU,
        shown: nU,
        toggle: FU,
        className: OU
      } = UU;
      const {
        t: pU
      } = (0, RU.P)();
      return (0, IU.jsxs)("label", {
        ref: jU,
        className: DU()("CodeEditorWindowEntry", OU),
        "data-pad-focusable": !0,
        children: [(0, IU.jsx)(BU.c, {
          name: rj[eU]
        }), (0, IU.jsx)("span", {
          className: "CodeEditorWindowName",
          children: pU(Zj[eU])
        }), (0, IU.jsx)(Rj.d, {
          checked: nU,
          onChange: FU
        })]
      })
    }));
    var Gn = eU(39262),
      hn = eU(6663),
      Vn = eU(1414),
      yn = eU(1424),
      gn = eU(39160),
      Qn = eU(39153);
    const Cn = {
        request: ve.d,
        wanted: () => (0, yn.e)(Vn.d.stack())
      },
      mn = {
        request: ve.g,
        wanted: () => null !== Vn.d.topDialog()
      };
    var kn = eU(1957),
      sn = eU(2436);

    function bn() {
      return (0, kn.o)({
        byPlayer: !0
      }), !0
    }

    function Mn(UU, jU) {
      const eU = (0, nU.useRef)(jU);
      eU.current = jU, (0, nU.useEffect)((() => {
        if (!UU) return;
        const jU = UU => {
          (0, We.isTextEntry)(UU.target) && !(0, sn.e)(UU) && (0, fU.v)(UU.code) && (UU.stopPropagation(), UU.preventDefault(), function(UU) {
            const jU = eU => {
              eU.code === UU && ("keyup" === eU.type ? (window.removeEventListener("keydown", jU, !0), window.removeEventListener("keyup", jU, !0)) : eU.repeat && eU.stopPropagation())
            };
            window.addEventListener("keydown", jU, !0), window.addEventListener("keyup", jU, !0)
          }(UU.code), eU.current())
        };
        window.addEventListener("keydown", jU, !0);
        const nU = (0, Je.d)(bn);
        return () => {
          window.removeEventListener("keydown", jU, !0), nU()
        }
      }), [UU])
    }
    var xn = eU(42721),
      vn = eU(2004),
      Pn = eU(4327);
    const dn = (0, nU.lazy)((() => Promise.all([eU.e(371), eU.e(368), eU.e(370), eU.e(367), eU.e(123), eU.e(369), eU.e(140), eU.e(167), eU.e(366)]).then((() => eU(55741))))),
      UF = (0, nU.lazy)((() => Promise.all([eU.e(118), eU.e(120), eU.e(121), eU.e(119), eU.e(373)]).then((() => eU(55902))))),
      jF = (0, nU.lazy)((() => Promise.all([eU.e(371), eU.e(370), eU.e(123), eU.e(120), eU.e(121), eU.e(119), eU.e(369), eU.e(140), eU.e(131)]).then((() => eU(55910)))));

    function eF(UU) {
      return KU.gameBridge.query("worldCodeAiChunk", UU)
    }

    function nF() {
      return KU.gameBridge.query("worldCodeAiGameState", null)
    }

    function FF(UU) {
      const {
        gsUrl: jU,
        gameNameWithVariation: eU,
        lobbyName: nU
      } = Tj();
      return (0, AU.postJsonWithMetricsCookiesAndJsonResponse)(`${jU}/code/get-lobby-code`, uU.Sc["get-lobby-code"].toBuffer({
        gameNameWithVariation: eU,
        lobbyName: nU,
        path: UU
      }), {
        retries: 1
      })
    }

    function OF(UU) {
      void 0 !== UU && (0, vn.reportAnalyticsClick)({
        id: "code_editor.open",
        value: UU
      })
    }
    let pF = !1;
    const KF = [],
      TF = {
        message: "You do not have permission to view the code.",
        type: "warning"
      },
      wF = (0, nU.memo)((function(UU) {
        var jU, eU, HU, YU;
        let {
          show: yU,
          onOpen: gU,
          onClose: QU,
          isLobbyCode: kU
        } = UU;
        const sU = (0, nU.useRef)(""),
          [bU, MU] = (0, nU.useState)(null),
          xU = (0, nU.useRef)(kU),
          [Uj, jj] = (0, nU.useState)({
            message: null,
            type: null
          }),
          [ej, nj] = (0, nU.useState)(""),
          Fj = Uj.message ? Uj : {
            message: ej,
            type: "warning"
          },
          [Oj, Kj] = (0, nU.useState)(!0),
          [qj, uj] = (0, cj.u)(cj.n),
          [Aj, lj] = (0, cj.u)(cj.f),
          [Jj, tj] = (0, nU.useState)(!1),
          [Hj, Dj] = (0, nU.useState)(!1),
          Rj = (0, nU.useRef)(null),
          Lj = (0, nU.useRef)(!1);
        (0, nU.useEffect)((() => {
          var UU;
          Hj && Lj.current && (Lj.current = !1, null === (UU = Rj.current) || void 0 === UU || UU.focus())
        }), [Hj]);
        const Sj = (0, Gn.e)(),
          Nj = (0, nU.useRef)(null),
          Xj = (0, nU.useRef)(null);
        (0, nU.useEffect)((() => {
          yU && (Nj.current = null)
        }), [yU]);
        const {
          worldPanelHud: oj
        } = (0, ke.p)(["worldPanelHud"]), Zj = (0, Vn.i)(), rj = UU => {
          !yU || "Hu" === UU && kU || (Nj.current = UU, Te.current = !0)
        };
        (0, OU.f)("OpenReportMenu", (() => {
          rj("Hu")
        })), (0, OU.f)("OpenStoreFromCodeEditor", (() => {
          rj("store")
        })), (0, nU.useEffect)((() => {
          const UU = Nj.current,
            jU = (0, yn.n)(Zj);
          null === UU || "Hu" === UU && ("makeReport" === jU || "makeDiscordReport" === jU) || "store" === UU && Zj.some((UU => "page" === UU.kind)) || (Nj.current = null, Zj.every((UU => "pause" === UU.kind)) ? kU ? (Xj.current = ve.current, FU.m.Au("EditLobbyCode", {
            pos: bU
          })) : FU.m.Au("EditCodeBlock", {
            pos: bU,
            canChangePos: xU.current
          }) : (0, Ze.z)())
        }), [Zj, kU, bU]), (0, nU.useEffect)((() => {
          if (yU) return () => {
            Xj.current = null
          }
        }), [yU]);
        const [Yj, Ij] = function() {
          const [UU, jU] = (0, nU.useState)(pF);
          return (0, OU.f)("CodeEditorAiHelperShown", (UU => {
            jU(UU)
          })), [UU, (0, nU.useCallback)((UU => {
            pF = UU, FU.m.Au("CodeEditorAiHelperShown", UU)
          }), [])]
        }(), [Gj, hj] = (0, nU.useState)(null), [Vj, yj] = (0, nU.useState)([]), [ij, gj] = (0, nU.useState)(0), [Qj, Cj] = (0, nU.useState)(0), [mj, kj] = (0, nU.useState)(""), sj = (0, nU.useRef)(null), [Mj, xj] = (0, nU.useState)(kU ? xn.f : null), vj = kU || null !== bU, Pj = (0, WU.h)("canEditCode"), dj = (0, WU.h)("canUseDevCreativeItems"), Ue = (0, Be.k)("welcome"), je = (0, Be.k)("docsOverview"), ee = je ? "docsOverview" : "welcome", ne = null !== je && void 0 !== je ? je : Ue, Fe = !!Pj && ("docsButton" === ne || "hideDocsButton" === ne), Oe = (0, Be.k)("aiHelperOverview"), pe = Oe ? "aiHelperOverview" : "welcome", Ke = null !== Oe && void 0 !== Oe ? Oe : Ue, Te = (0, nU.useRef)(!1), we = (0, nU.useRef)(!1), qe = (0, nU.useRef)(null), [ue, Ae] = (0, nU.useState)(""), [le, We] = (0, nU.useState)(!1), [ae, ze] = (0, nU.useState)(null), fe = (0, qU.j)("connectedGame"), te = kU && Pj && "classic" === fe.gameNameWithVariation && !(0, LU.z)(fe.lobbyName), [He, Le] = (0, nU.useState)(null), [Se, ce] = (0, nU.useState)({
          [SU.f]: ""
        }), [Ne, Xe] = (0, nU.useState)(void 0), Ye = `${fe.gameNameWithVariation}/${fe.lobbyName}`;
        (0, nU.useEffect)((() => {
          Xe(void 0)
        }), [Ye]);
        const [Ie, Ge] = (0, nU.useState)({
          assets: {},
          revision: 0
        }), he = (0, nU.useRef)(Ie), ye = (0, nU.useCallback)((UU => {
          var jU;
          UU.revision < he.current.revision || (he.current = UU, Ge(UU), nj(UU.startupError ? `Schematics could not load: ${UU.startupError}` : ""), null === (jU = qn.current) || void 0 === jU || jU.onLobbyFilesChanged({
            ...en.current,
            ...(0, iU.j)(UU.assets)
          }))
        }), []), [ie, ge] = (0, nU.useState)(SU.f), [Qe, Ce] = (0, nU.useState)(null), [se, be] = (0, nU.useState)(null), Me = (0, nU.useRef)(!1), xe = (0, nU.useRef)(null), ve = (0, nU.useRef)(ie);
        ve.current = ie;
        const Pe = (0, nU.useRef)(Qe);
        Pe.current = Qe;
        const de = Qe ? null : ae,
          Un = de && !de.engineLocked ? de.worldCodeEngine : null,
          jn = (0, nU.useRef)(se);
        jn.current = se;
        const en = (0, nU.useRef)(Se);
        en.current = Se;
        const nn = (0, nU.useRef)(null),
          Fn = (0, nU.useRef)(null),
          [On, Kn] = (0, nU.useState)(!1),
          Tn = (0, PU.t)(),
          wn = (0, nU.useRef)([]),
          qn = (0, nU.useRef)(null),
          un = (0, nU.useRef)(null),
          An = (0, nU.useRef)(null);

        function Jn(UU) {
          jj(UU), clearTimeout(qe.current), qe.current = setTimeout((() => {
            jj({
              message: null,
              type: null
            })
          }), 3e3)
        }
        const Wn = (0, nU.useCallback)((function() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            Me.current && xe.current && (KU.gameBridge.send("sendCodeCollab", {
              Zn: cU.e.Leave,
              rn: (0, cU.x)(xe.current),
              Eq: !!UU || null
            }), Me.current = !1, xe.current = null), Le(null)
          }), []),
          an = (0, nU.useCallback)((UU => {
            const jU = {
              kind: "lobby",
              path: UU
            };
            xe.current = jU, ge(UU), sU.current = "", KU.gameBridge.send("sendCodeCollab", {
              Zn: cU.e.Join,
              rn: (0, cU.x)(jU)
            }), Me.current = !0
          }), []),
          zn = (0, nU.useCallback)((UU => {
            var jU;
            const eU = null === (jU = un.current) || void 0 === jU ? void 0 : jU.collabState;
            return eU && "lobby" === eU.docKey.kind && eU.docKey.path === UU && ve.current === UU ? Promise.resolve({
              doc: eU.doc,
              version: eU.version,
              clientID: eU.clientID,
              docKey: eU.docKey,
              httpConfig: eU.httpConfig
            }) : new Promise(((jU, eU) => {
              const nU = setTimeout((() => {
                  wn.current = wn.current.filter((UU => UU !== FU)), eU(new Error(`Timed out joining ${UU}`))
                }), 15e3),
                FU = eU => {
                  "lobby" === eU.docKey.kind && eU.docKey.path === UU && (clearTimeout(nU), wn.current = wn.current.filter((UU => UU !== FU)), jU(eU))
                };
              wn.current.push(FU), ve.current !== UU ? (Wn(!0), an(UU)) : Me.current || an(UU)
            }))
          }), [an, Wn]),
          Hn = (0, nU.useCallback)((async function(UU, jU) {
            let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1e4;
            const nU = Date.now();
            let FU = UU in en.current;
            for (; FU !== jU;) {
              if (Date.now() - nU > eU) throw new Error(`Timed out waiting for lobby path ${UU} present=${jU}`);
              await (0, dU.L)(50), FU = UU in en.current
            }
          }), []),
          Dn = (0, nU.useCallback)((UU => {
            const jU = en.current,
              eU = SU.f in jU && SU.i in jU;
            if (!(0, NU.k)(UU) || eU) {
              if (ve.current === UU) {
                var nU;
                const FU = eU && (0, NU.k)(UU) ? UU === SU.f ? SU.i : SU.f : null !== (nU = (0, NU.e)(jU)) && void 0 !== nU ? nU : SU.f;
                Fn.current = {
                  fromPath: UU,
                  toPath: FU
                }, ge(FU)
              }
              KU.gameBridge.send("sendCodeCollab", {
                Zn: cU.e.DeleteFile,
                rn: (0, cU.x)({
                  kind: "lobby",
                  path: ve.current
                }),
                Bq: UU
              })
            }
          }), []),
          Ln = (0, nU.useCallback)((UU => {
            Xj.current = null, Ce(null), be(null), !kU || UU === ve.current && Me.current || (Wn(!0), an(UU))
          }), [kU, Wn, an]),
          Sn = (0, nU.useCallback)(((UU, jU) => {
            const eU = VU.d[UU],
              nU = eU && jU in eU.files ? jU : "index.ts";
            if (UU !== Pe.current || nU !== jn.current) {
              var FU;
              if (UU !== Pe.current) null === (FU = qn.current) || void 0 === FU || FU.stopContinuousSync(), Wn(!0);
              Ce(UU), be(nU)
            }
          }), [Wn]),
          cn = (0, nU.useCallback)((UU => {
            var jU;
            const eU = ve.current,
              nU = en.current[eU],
              FU = Me.current && !Pe.current && eU in UU && void 0 !== nU ? {
                ...UU,
                [eU]: nU
              } : UU;
            ce(FU);
            const OU = nn.current;
            if (OU && OU in UU) nn.current = null, OU !== ve.current && Ln(OU);
            else if (!(ve.current in UU) && Me.current && !Pe.current) {
              var pU;
              Ln(null !== (pU = (0, NU.e)(UU)) && void 0 !== pU ? pU : SU.f)
            }
            null === (jU = qn.current) || void 0 === jU || jU.onLobbyFilesChanged({
              ...FU,
              ...(0, iU.j)(he.current.assets)
            })
          }), [Ln]),
          Nn = (0, nU.useCallback)((() => FF(ve.current).then((async UU => {
            if (!Me.current || !UU.files) return null;
            cn(UU.files);
            const jU = await wj({
              action: "state"
            });
            return ye(jU), {
              ...UU.files,
              ...(0, iU.j)(jU.assets)
            }
          })).catch((UU => (console.error("[CodeCollab] Failed to fetch lobby files via HTTP", UU), Jn({
            message: "Could not refresh the file list",
            type: "warning"
          }), null)))), [cn, ye]),
          Xn = () => {
            QU()
          },
          Zn = yU && (0, Pn.l)(Zj);
        Mn(Zn, Xn), (0, nU.useEffect)((() => {
          if (nj(""), !yU || !kU) return;
          let UU = !1;
          return he.current = {
            assets: {},
            revision: 0
          }, Ge(he.current), wj({
            action: "state"
          }).then((jU => {
            UU || ye(jU)
          })).catch((jU => {
            console.error("Could not load project schematics", jU), UU || nj("Could not load schematics. Reopen the Code Editor to retry.")
          })), () => {
            UU = !0
          }
        }), [yU, kU, ye]);
        const rn = (0, nU.useCallback)((function() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            xe.current && ("lobby" === xe.current.kind && fn.e.startRun(), KU.gameBridge.send("sendCodeCollab", {
              Zn: cU.e.Submit,
              rn: (0, cU.x)(xe.current),
              ...UU ? {
                Vn: "keepOpen"
              } : {}
            }))
          }), []),
          kn = function() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
            "exportButton" === Ue && ((0, Ze.c)("exportButton"), Te.current = !0), (0, TU.l)(UU), we.current = !0, Xn()
          },
          sn = (0, nU.useCallback)((() => {
            if (!xe.current || "lobby" !== xe.current.kind) return;
            const UU = ue.trim();
            (0, XU.z)(UU) ? (KU.gameBridge.send("sendCodeCollab", {
              Zn: cU.e.ReloadAsVariation,
              rn: (0, cU.x)(xe.current),
              Vn: UU
            }), We(!1)) : Jn({
              message: "Variation must be 1-32 characters: A-Z, a-z, 0-9, _, -",
              type: "warning"
            })
          }), [ue]),
          vn = (0, nU.useCallback)((UU => {
            KU.gameBridge.send("sendCodeCollab", {
              Zn: cU.e.SetEngine,
              rn: (0, cU.x)({
                kind: "lobby",
                path: ve.current
              }),
              Vn: UU
            })
          }), []),
          wF = (0, nU.useCallback)((UU => {
            if (!Pe.current && Pj && (xU.current || kU)) {
              if (kU) {
                var jU;
                const eU = (0, NU.q)(en.current, ve.current),
                  nU = (0, oU.o)(UU, eU);
                return sU.current = nU, ce((UU => ({
                  ...UU,
                  [ve.current]: nU
                }))), void(null === (jU = qn.current) || void 0 === jU || jU.onDocTextChanged(ve.current, nU))
              }
              sU.current = UU, kj(UU)
            }
          }), [Pj, kU]);
        (0, OU.f)("EditLobbyCode", (UU => {
          var jU;
          let {
            pos: eU,
            source: nU
          } = UU;
          zU.featureFlags.canSeePlayerWrittenText && kU && (Wn(), MU(eU), sU.current = "", ce({
            [SU.f]: ""
          }), ze(null), ge(SU.f), Ce(null), be(null), nn.current = null, Fn.current = null, null === (jU = qn.current) || void 0 === jU || jU.stopContinuousSync(), (0, yn.g)(Vn.d.stack(), pU.q.WORLD_CODE) || gU(), OF(nU), an(SU.f))
        })), (0, OU.f)("EditCodeBlock", (UU => {
          let {
            pos: jU,
            canChangePos: eU,
            source: nU
          } = UU;
          if (zU.featureFlags.canSeePlayerWrittenText && !kU)
            if (Wn(), null !== jU && (jU = [...jU]), MU(jU), xU.current = eU, null !== jU) {
              var FU;
              sU.current = "", kj(""), gU(), "codeEditor" === (null === (FU = Vn.d.topDialog()) || void 0 === FU ? void 0 : FU.menu) && OF(nU);
              const UU = {
                  kind: "codeBlock",
                  pos: jU
                },
                OU = (0, cU.x)(UU);
              sj.current !== OU && (sj.current = OU, yj([]), Cj(ij)), xj((0, xn.c)(OU, [jU[0], jU[1], jU[2]], !!eU)), xe.current = UU, KU.gameBridge.send("sendCodeCollab", {
                Zn: cU.e.Join,
                rn: (0, cU.x)(UU)
              }), Me.current = !0
            } else yU && QU()
        })), (0, OU.f)("codeCollabRejoin", (UU => {
          const jU = xe.current ? (0, cU.x)(xe.current) : null;
          jU && UU.docKey === jU && (sU.current = UU.doc, kU || kj(UU.doc), Le((jU => jU ? {
            ...jU,
            doc: UU.doc,
            version: UU.version,
            clientID: (0, hU.d)()
          } : jU)))
        })), (0, OU.f)("codeCollab", (UU => {
          var jU;
          const eU = xe.current ? (0, cU.x)(xe.current) : null;
          if (UU.type === cU.h.LobbyFilesChanged && kU) {
            if ("string" !== typeof UU.files) return void Nn();
            try {
              cn(JSON.parse(UU.files))
            } catch (TU) {
              console.error("[CodeCollab] Failed to parse lobby files", TU), Nn()
            }
            return
          }
          if (UU.type === cU.h.EngineSettings && kU) return void ze(aj(UU.engineSettings));
          const nU = UU.type === cU.h.Joined ? (0, cU.k)(UU.docKey) : null,
            OU = kU && "lobby" === (null === (jU = xe.current) || void 0 === jU ? void 0 : jU.kind) && (0, NU.k)(xe.current.path) && "lobby" === (null === nU || void 0 === nU ? void 0 : nU.kind) && (0, NU.k)(nU.path);
          if (!eU || UU.docKey === eU || OU)
            if (UU.type !== cU.h.ForceClose) {
              if (yU)
                if (UU.type === cU.h.Joined) {
                  var pU;
                  const wU = JSON.parse(UU.peers),
                    qU = UU.existingCursors ? JSON.parse(UU.existingCursors) : [],
                    lU = (0, hU.d)(),
                    JU = Tj(),
                    {
                      gsUrl: WU,
                      gameNameWithVariation: aU,
                      lobbyName: zU
                    } = JU,
                    fU = null !== (pU = (0, cU.k)(UU.docKey)) && void 0 !== pU ? pU : xe.current;
                  fU && (xe.current = fU, "lobby" === fU.kind && (ge(fU.path), ve.current = fU.path));
                  const tU = fU || (kU ? {
                    kind: "lobby",
                    path: ve.current
                  } : {
                    kind: "codeBlock",
                    pos: bU
                  });

                  function HU(jU) {
                    var eU, nU;
                    if (jU.schematicId && Xe(jU.schematicId), !Me.current) return;
                    const FU = null !== (eU = jU.code) && void 0 !== eU ? eU : "",
                      OU = null !== (nU = jU.collabVersion) && void 0 !== nU ? nU : 0;
                    sU.current = FU, kU || kj(FU), kU && jU.files ? ce(jU.files) : kU && ce((UU => ({
                      ...UU,
                      [ve.current]: FU
                    })));
                    const pU = {
                      doc: FU,
                      version: OU,
                      clientID: lU,
                      docKey: tU,
                      peers: wU,
                      editorCount: UU.editorCount,
                      existingCursors: qU,
                      httpConfig: JU
                    };
                    if (Le(pU), "lobby" === tU.kind) {
                      var KU;
                      const UU = {
                        doc: FU,
                        version: OU,
                        clientID: lU,
                        docKey: tU,
                        httpConfig: JU
                      };
                      for (const jU of [...wn.current]) jU(UU);
                      null === (KU = qn.current) || void 0 === KU || KU.startWhenReady()
                    }
                    jU.canSeeCode ? (clearTimeout(qe.current), jj({
                      message: null,
                      type: null
                    })) : function(UU) {
                      clearTimeout(qe.current), jj(UU)
                    }(TF);
                    const TU = Xj.current;
                    Xj.current = null, kU && TU && jU.files && TU in jU.files && TU !== ve.current && Ln(TU)
                  }
                  kU ? FF(ve.current).then(HU).catch((UU => {
                    console.error("[CodeCollab] Failed to fetch lobby code via HTTP", UU), Wn()
                  })) : (0, AU.postJsonWithMetricsCookiesAndJsonResponse)(`${WU}/code/get-code-block`, uU.Sc["get-code-block"].toBuffer({
                    gameNameWithVariation: aU,
                    lobbyName: zU,
                    pos: bU
                  }), {
                    retries: 1
                  }).then(HU).catch((UU => {
                    console.error("[CodeCollab] Failed to fetch code block via HTTP", UU), Wn()
                  }))
                } else if (UU.type === cU.h.Presence) {
                if (!eU) return;
                const DU = JSON.parse(UU.peers);
                Le((jU => jU ? {
                  ...jU,
                  peers: DU,
                  editorCount: UU.editorCount
                } : jU))
              }
            } else {
              var KU;
              if (!eU) return;
              yU && kU && "keptOpen" === UU.updates && FU.m.Au("CodeEditorKeepEdits");
              const RU = xe.current;
              Me.current = !1, xe.current = null, Le(null);
              if (!kU || "close" === UU.updates) return (0, hn.k)(), void(yU && QU());
              if (!yU) return;
              const LU = en.current,
                XU = Fn.current;
              Fn.current = null;
              const oU = "lobby" === (null === RU || void 0 === RU ? void 0 : RU.kind) && RU.path === (null === XU || void 0 === XU ? void 0 : XU.fromPath),
                EU = XU && (oU || XU.toPath in LU || (0, NU.k)(XU.toPath)) ? XU.toPath : ve.current in LU ? ve.current : null !== (KU = (0, NU.e)(LU)) && void 0 !== KU ? KU : SU.f;
              an(EU)
            }
        })), (0, OU.f)("WorldLinkedSchematic", (UU => {
          Xe(UU)
        })), (0, OU.f)("refetchCode", (() => {
          zU.featureFlags.canSeePlayerWrittenText && yU && Me.current && (Pj || (Wn(), kU ? FU.m.Au("EditLobbyCode", {
            pos: bU
          }) : FU.m.Au("EditCodeBlock", {
            pos: bU,
            canChangePos: xU.current
          })))
        }));
        const qF = (0, nU.useCallback)((() => {
            yU && (tj(!1), window.open("/docs", "_blank", "popup=yes,width=1200,height=800"))
          }), [yU]),
          uF = (0, nU.useCallback)((() => {
            tj(!1)
          }), []);
        (0, nU.useEffect)((() => {
          yU && Pj && ("docsButton" === ne && Jj ? (0, Ze.c)("docsButton") : ne && Ze.f.includes(ne) && !Jj && (tj(!0), Ij(!1)))
        }), [yU, Pj, ne, Jj, Ij]);
        const AF = (0, nU.useCallback)((() => {
          Ij(!1)
        }), [Ij]);
        (0, nU.useEffect)((() => {
          yU && Pj && vj && ("aiHelperButton" === Ke && Yj ? (0, Ze.c)("aiHelperButton") : Ke && Ze.b.includes(Ke) && !Yj && (Ij(!0), tj(!1)))
        }), [yU, Pj, vj, Ke, Yj, Ij]), (0, nU.useEffect)((() => {
          if (!Zn || !Pj) return;
          const UU = kU ? "worldCode" : "codeBlock";
          return (0, Ze.C)(UU, !0), () => {
            (0, Ze.C)(UU, !1)
          }
        }), [Zn, Pj, kU]), (0, nU.useEffect)((() => {
          if (yU) return () => {
            Te.current ? Te.current = !1 : (0, Ze.z)()
          }
        }), [yU]), (0, nU.useEffect)((() => {
          (0, Ze.G)("exportButton", !!dj)
        }), [dj]);
        const {
          t: lF
        } = (0, RU.P)(), JF = !Yj && ij > Qj, WF = JF ? aU.T : aU.I, aF = (0, nU.useCallback)(((UU, jU, eU) => {
          FU.m.Au("CodeEditorGoToLine", {
            path: UU,
            line: jU,
            column: eU
          }), kU && Ln(UU)
        }), [kU, Ln]), zF = (0, nU.useMemo)((() => kU ? fn.e : bU && En.forBlock(bU)), [kU, bU]), fF = (0, nU.useCallback)((() => {
          const UU = xe.current;
          "codeBlock" === (null === UU || void 0 === UU ? void 0 : UU.kind) ? FU.m.Au("codeCollabRun", {
            docKey: (0, cU.x)(UU),
            runId: En.startRun(UU.pos)
          }): rn(!0)
        }), [rn]), tF = !!Pj && (kU || !!xU.current), HF = tn({
          store: zF,
          codeBlock: !kU,
          run: tF ? fF : null,
          goToLine: aF
        }), DF = (0, nU.useCallback)((UU => {
          An.current = UU
        }), []), RF = function(UU, jU) {
          const [eU, FU] = (0, nU.useState)(null);
          return (0, nU.useEffect)((() => {
            if (!jU) return void FU(null);
            let eU = !1;
            return vU(UU).then((UU => {
              eU || FU(UU)
            }), (UU => {
              console.error("[CodeEditor] could not collect the imported plugins", UU), eU || FU(null)
            })), () => {
              eU = !0
            }
          }), [UU, jU]), eU
        }(Se, yU);
        (0, nU.useEffect)((() => {
          RF && Qe && !RF.includes(Qe) && (Ce(null), be(null), kU && !Me.current && an(ve.current))
        }), [Qe, RF, kU, an]), un.current = {
          collabState: He,
          ensureJoinedPath: zn,
          waitForLobbyPath: Hn,
          pullLobbyFiles: Nn,
          t: lF,
          canEditCode: !!Pj
        }, qn.current || (qn.current = new pj({
          getLobbyFiles: () => ({
            ...en.current,
            ...(0, iU.j)(he.current.assets)
          }),
          deleteSchematic: async UU => {
            const jU = await wj({
              action: "remove",
              path: UU,
              expectedRevision: he.current.revision
            });
            ye(jU)
          },
          getActivePath: () => ve.current,
          getCollabSnapshot: () => {
            var UU;
            if (Pe.current) return null;
            const jU = null === (UU = un.current) || void 0 === UU ? void 0 : UU.collabState;
            return jU ? {
              doc: jU.doc,
              version: jU.version,
              clientID: jU.clientID,
              docKey: jU.docKey,
              httpConfig: jU.httpConfig
            } : null
          },
          replaceActiveDoc: (UU, jU) => {
            var eU, nU;
            return null !== (eU = null === (nU = An.current) || void 0 === nU ? void 0 : nU.call(An, UU, jU)) && void 0 !== eU && eU
          },
          ensureJoined: UU => un.current.ensureJoinedPath(UU),
          createFile: (UU, jU) => {
            !1 !== (null === jU || void 0 === jU ? void 0 : jU.focus) && (nn.current = UU), KU.gameBridge.send("sendCodeCollab", {
              Zn: cU.e.CreateFile,
              rn: (0, cU.x)({
                kind: "lobby",
                path: ve.current
              }),
              Bq: UU
            })
          },
          renameFile: (UU, jU) => {
            const eU = (0, cU.x)({
              kind: "lobby",
              path: ve.current
            });
            ve.current === UU && (Fn.current = {
              fromPath: UU,
              toPath: jU
            }, ge(jU)), KU.gameBridge.send("sendCodeCollab", {
              Zn: cU.e.RenameFile,
              rn: eU,
              Bq: UU,
              Zq: jU
            })
          },
          deleteFile: UU => {
            Dn(UU)
          },
          waitForLobbyPath: (UU, jU, eU) => un.current.waitForLobbyPath(UU, jU, eU),
          pullLobbyFiles: () => un.current.pullLobbyFiles(),
          setMessage: (UU, jU) => {
            Jn({
              message: UU,
              type: jU
            })
          },
          onUnlinked: () => {
            Kn(!1)
          },
          t: UU => un.current.t(UU),
          canEditCode: () => un.current.canEditCode,
          getStorageKey: () => {
            const {
              gameNameWithVariation: UU,
              lobbyName: jU
            } = KU.gameBridge.latest("connectedGame");
            return (0, PU.i)(UU, jU)
          }
        }));
        const LF = (0, nU.useCallback)((async UU => {
            const jU = qn.current;
            if (!jU) return !1;
            try {
              return await jU.writeLobbyFiles(UU)
            } catch (eU) {
              return console.error("World Code AI: couldn't write the change", eU), !1
            }
          }), []),
          SF = (0, nU.useCallback)((async UU => {
            var jU, eU;
            const nU = null === (jU = UU.find((UU => UU.path === Rn.e))) || void 0 === jU ? void 0 : jU.text,
              FU = xe.current;
            return void 0 !== nU && "codeBlock" === (null === FU || void 0 === FU ? void 0 : FU.kind) && (!(null === (eU = An.current) || void 0 === eU || !eU.call(An, (0, cU.x)(FU), nU)) && (sU.current = nU, kj(nU), !0))
          }), []),
          cF = (0, nU.useCallback)((async () => {
            try {
              var UU, jU;
              const eU = await FF(SU.f);
              return !1 === eU.canSeeCode ? null : null !== (UU = eU.files) && void 0 !== UU ? UU : {
                [SU.f]: null !== (jU = eU.code) && void 0 !== jU ? jU : ""
              }
            } catch (eU) {
              return console.error("World Code AI: couldn't read World Code for a code block", eU), null
            }
          }), []),
          NF = (0, nU.useMemo)((() => ({
            [Rn.e]: mj
          })), [mj]),
          XF = (0, nU.useCallback)(((UU, jU) => {
            FU.m.Au("CodeEditorGoToLine", {
              path: Rn.e,
              line: jU
            })
          }), []);
        (0, nU.useEffect)((() => {
          Yj && yU && Cj(ij)
        }), [Yj, yU, ij]);
        const oF = (0, nU.useCallback)((() => {
            var UU, jU;
            rn();
            const eU = (0, zU.isTouchscreen)() ? "open World Code again" : `press ${null!==(UU=null===(jU=fU.x.OpenCodeEditor)||void 0===jU?void 0:jU[0])&&void 0!==UU?UU:"F8"}`,
              nU = kU ? `\ud83e\udd16 Try out your change, then ${eU} to tell the AI Helper how it went.` : "\ud83e\udd16 Click the code block to try your change, then open it again to tell the AI Helper how it went.";
            FU.m.Au("chat", {
              content: [{
                str: nU,
                style: {
                  color: EU.B.cyanUiText
                }
              }]
            })
          }), [rn, kU]),
          EF = (0, nU.useCallback)((UU => {
            const jU = bU,
              eU = xU.current;
            kU || !jU || KU.gameBridge.lookup("codeBlockClickable", jU) ? (0, hn.n)(UU, {
              submit: () => {
                rn(), FU.m.Au("chat", {
                  content: [{
                    str: "\ud83e\udd16 Testing your change. The AI Helper comes back in a moment.",
                    style: {
                      color: EU.B.cyanUiText
                    }
                  }]
                }), !kU && jU && setTimeout((() => {
                  KU.gameBridge.send("clickCodeBlock", jU)
                }), 1e3)
              },
              reopen: () => {
                (0, Je.s)() || (kU ? FU.m.Au("EditLobbyCode", {
                  pos: jU
                }) : FU.m.Au("EditCodeBlock", {
                  pos: jU,
                  canChangePos: eU
                }))
              }
            }) : oF()
          }), [rn, kU, bU, oF]),
          BF = (0, nU.useCallback)((() => {
            Ij(!1)
          }), [Ij]),
          ZF = (0, nU.useRef)(Xn);
        ZF.current = Xn;
        const rF = (0, nU.useCallback)((function(UU) {
            let jU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            FU.m.Au("WorldCodeAiDraft", {
              text: UU,
              send: jU
            }), FU.m.Au("EditLobbyCode", {
              pos: bU
            })
          }), [bU]),
          YF = (0, nU.useCallback)((UU => {
            UU.codeBlock && !kU && ZF.current(), UU.codeBlock ? FU.m.Au("EditCodeBlock", {
              pos: [...UU.pos],
              canChangePos: UU.canChangePos
            }) : FU.m.Au("EditLobbyCode", {
              pos: bU
            })
          }), [bU, kU]);
        (0, OU.f)("WorldCodeAiDraft", (UU => {
          kU && (hj(UU), Ij(!0))
        }));
        const IF = !!Pj && !!ne && Ze.f.includes(ne),
          GF = !!Pj && !!Ke && Ze.b.includes(Ke);
        (0, nU.useEffect)((() => {
          yU && Yj && vj && !IF && tj(!1)
        }), [yU, Yj, vj, IF]);
        const hF = (0, nU.useCallback)((() => {
            Ij(!1), tj(!1)
          }), [Ij]),
          {
            Cu: VF,
            setWorld: yF,
            toggleWorld: iF
          } = function(UU) {
            let {
              showAi: jU,
              showDocs: eU,
              showChat: FU,
              showConsole: OU,
              hideOtherRightPanels: pU
            } = UU;
            const [KU, TU] = (0, nU.useState)("hidden"), wU = (0, nU.useRef)(null), qU = (0, nU.useCallback)((() => {
              wU.current = null, TU((UU => "hidden" === UU ? UU : (0, Ej.f)() ? "hidden" : "shown"))
            }), []);
            (0, nU.useEffect)((() => {
              (jU || eU) && qU()
            }), [jU, eU, qU]), (0, nU.useEffect)((() => {
              FU && qU()
            }), [FU, qU]), (0, nU.useEffect)((() => {
              OU && qU()
            }), [OU, qU]);
            const uU = "hidden" !== KU && (0, Ej.f)();
            (0, nU.useLayoutEffect)((() => {
              if (uU) {
                const UU = document.activeElement;
                UU instanceof HTMLElement && UU.closest(".cm-content") && (wU.current = UU, UU.blur())
              } else {
                var UU;
                null === (UU = wU.current) || void 0 === UU || UU.focus(), wU.current = null
              }
            }), [uU]);
            const AU = (0, nU.useCallback)((() => {
              "hidden" === KU ? (TU("shown"), (0, Ej.f)() && pU()) : TU("hidden")
            }), [KU, pU]);
            return {
              Cu: KU,
              setWorld: TU,
              toggleWorld: AU
            }
          }({
            showAi: Yj,
            showDocs: Jj,
            showChat: Hj,
            showConsole: HF.shown,
            hideOtherRightPanels: hF
          }),
          gF = (0, nU.useCallback)((() => {
            yF("hidden")
          }), [yF]),
          QF = (0, nU.useCallback)((() => {
            Dj(!1)
          }), []),
          CF = Yj && null !== Mj && vj,
          mF = (0, nU.useCallback)((() => {
            hj(null)
          }), []),
          [kF, sF] = (0, nU.useState)(null);
        (0, OU.f)("WorldCodeAiSelection", (UU => {
          yU && (sF(UU), Ij(!0), tj(!1))
        }));
        const bF = (0, nU.useCallback)((() => {
          sF(null)
        }), []);
        (0, nU.useEffect)((() => fn.e.subscribeErrors((UU => {
          let {
            text: jU
          } = UU;
          (kU || null !== sj.current) && (yj((UU => [...UU, jU].slice(-10))), gj((UU => UU + 1)), (0, hn.i)(jU))
        }))), [kU]), (0, nU.useEffect)((() => {
          if (!yU || !kU || !Tn) return;
          let UU = !1;
          return (async (jU, eU) => {
            const nU = await (null === (jU = qn.current) || void 0 === jU ? void 0 : jU.tryRestoreHandle());
            !UU && nU && (Kn(!0), null === (eU = qn.current) || void 0 === eU || eU.startWhenReady())
          })(), () => {
            UU = !0
          }
        }), [yU, kU, Tn]), (0, nU.useEffect)((() => {
          var UU;
          yU || (null === (UU = qn.current) || void 0 === UU || UU.stopContinuousSync(), Wn(!1), we.current && (we.current = !1, (0, wU.c)()))
        }), [yU, Wn]);
        const MF = (0, nU.useCallback)((async () => {
            if (Tn && qn.current) try {
              if (!await qn.current.linkFolder()) return;
              Kn(!0), await qn.current.startWhenReady()
            } catch (UU) {
              console.error("[WorldCodeDirectorySync] Link failed", UU), Jn({
                message: lF("codeEditor:directorySyncError"),
                type: "warning"
              })
            }
          }), [Tn, lF]),
          xF = (0, nU.useCallback)((async () => {
            qn.current && await qn.current.unlinkFolder()
          }), []),
          vF = (0, nU.useCallback)((() => {
            Tn ? On ? xF() : MF() : rU.NotificationProvider.showAlertPopup({
              title: "codeEditor:directorySyncUnsupported",
              subtitle: "codeEditor:directorySyncUnsupportedBody",
              confirmText: "general:ok",
              middleScreenPopupContainerClassName: CU.b
            })
          }), [Tn, On, MF, xF]),
          PF = {
            chat: Hj && Sj,
            console: HF.shown,
            worldView: "hidden" !== VF,
            docs: Jj,
            ai: CF
          },
          dF = De(Bj.filter((UU => PF[UU]))),
          UO = UU => dF.includes(UU),
          jO = UO("worldView") && !(kU && null !== (0, yn.w)(Zj)),
          eO = UU => PF[UU] && !UO(UU),
          nO = (UU, jU) => () => {
            eO(UU) ? bj(UU) : jU()
          },
          FO = IF && eO("docs") ? "docs" : GF && eO("ai") && "ai";
        (0, nU.useEffect)((() => {
          FO && bj(FO)
        }), [FO]);
        const OO = (0, IU.jsx)(pn, {
            shown: VF,
            inView: jO,
            setShown: yF,
            canInsertCode: !!Pj && !Qe,
            unlock: kU ? Cn : mn
          }),
          pO = (0, IU.jsx)(nU.Suspense, {
            fallback: (0, IU.jsx)("div", {
              className: "DocsPanel",
              children: (0, IU.jsx)(tU.e, {})
            }),
            children: (0, IU.jsx)(UF, {
              popOutDocs: qF,
              hideDocs: uF,
              tutorialEnabled: !!Pj
            })
          }),
          KO = CF && (0, IU.jsx)(nU.Suspense, {
            fallback: (0, IU.jsx)("div", {
              className: "CodeEditorPanelLoading",
              children: (0, IU.jsx)(tU.e, {})
            }),
            children: (0, IU.jsx)(jF, {
              target: Mj,
              chatKey: `${fe.gameNameWithVariation}/${fe.lobbyName}/aiHelper`,
              historyKey: `${fe.gameNameWithVariation}/${fe.lobbyName}/${Mj.key}`,
              schematicId: Ne,
              files: Mj.codeBlock ? NF : Se,
              activePath: Mj.codeBlock ? Rn.e : ie,
              canEdit: !!Pj && (Mj.codeBlock ? !!xU.current : !Qe),
              isLoaded: null !== He,
              errors: Vj,
              errorCount: ij,
              applyFiles: Mj.codeBlock ? SF : LF,
              submit: oF,
              testRun: EF,
              close: BF,
              goToLine: Mj.codeBlock ? XF : aF,
              openWorldCode: Mj.codeBlock ? rF : void 0,
              readWorldCode: Mj.codeBlock ? cF : void 0,
              viewChunk: eF,
              viewGameState: nF,
              openTarget: Pj ? YF : void 0,
              draft: Gj,
              onDraftUsed: mF,
              selection: kF,
              onSelectionUsed: bF
            }, Mj.key)
          }),
          TO = kU && "hidden" !== VF,
          wO = {
            CodeEditorLight: qj,
            WorldShown: jO,
            WorldTouchControl: "touchControls" === oj
          },
          qO = (0, IU.jsxs)(IU.Fragment, {
            children: [(0, IU.jsx)(Ee.f, {
              tooltipInner: lF(dj ? "codeEditor:exportTooltip" : "codeEditor:exportOwnerOnly"),
              delayShow: dj ? void 0 : 0,
              hideTooltip: "exportButton" === Ue,
              children: (0, IU.jsx)(Be.j, {
                tutorial: "welcome",
                step: "exportButton",
                text: lF("codeEditor:tutorialExport"),
                enabled: !!Pj,
                children: (0, IU.jsx)(aU.o, {
                  className: "CodeEditorButton",
                  disabled: !dj,
                  onClick: () => {
                    kn()
                  },
                  padDestructive: !0,
                  children: lF("codeEditor:exportWorld")
                })
              })
            }), dj && Date.now() < Date.UTC(2027, 0, 1) && (0, IU.jsx)(Ve, {
              onExport: kn
            }), (0, IU.jsx)(Bn, {
              Cu: VF,
              setWorld: yF,
              toggleWorld: iF,
              aiShown: CF,
              closeAi: BF
            })]
          }),
          uO = Pj && (0, IU.jsx)(Ee.f, {
            tooltipInner: lF("codeEditor:helpTooltip"),
            hideTooltip: "helpButton" === Ue,
            children: (0, IU.jsx)(Be.j, {
              tutorial: "welcome",
              step: "helpButton",
              text: lF("codeEditor:tutorialHelpButton"),
              placement: "bottom",
              children: (0, IU.jsx)(aU.f, {
                className: "CodeEditorHelpButton",
                ariaLabel: lF("codeEditor:helpTooltip"),
                onClick: () => {
                  (0, Ze.c)("helpButton"), rU.NotificationProvider.showCustomPopup({
                    body: UU => (0, IU.jsx)(re, {
                      close: UU
                    }),
                    unlockPointerKey: "codeEditorTutorials",
                    middleScreenPopupContainerClassName: CU.b
                  })
                },
                children: (0, IU.jsx)("div", {
                  className: "CodeEditorHelpButtonInner",
                  children: (0, IU.jsx)(BU.c, {
                    name: "circle-question"
                  })
                })
              })
            })
          }),
          AO = (0, IU.jsxs)(IU.Fragment, {
            children: [(0, IU.jsx)(Be.d, {
              tutorial: "welcome",
              step: "codeBlockIntro",
              text: lF("codeEditor:tutorialCodeBlockIntro"),
              enabled: !!Pj && !kU
            }), (0, IU.jsx)(Be.d, {
              tutorial: "welcome",
              step: "worldCodeIntro",
              text: (0, IU.jsxs)(IU.Fragment, {
                children: [(0, IU.jsx)("p", {
                  children: lF("codeEditor:tutorialWorldCodeWelcome")
                }), (0, IU.jsxs)("ul", {
                  className: "TutorialStepList",
                  children: [(0, IU.jsx)("li", {
                    children: lF("codeEditor:tutorialWorldCodeUseSetUp")
                  }), (0, IU.jsx)("li", {
                    children: lF("codeEditor:tutorialWorldCodeUseReact")
                  }), (0, IU.jsx)("li", {
                    children: lF("codeEditor:tutorialWorldCodeUseRun")
                  })]
                })]
              }),
              enabled: !!Pj && kU
            }), (0, IU.jsx)(GU, {
              peers: null !== (jU = null === He || void 0 === He ? void 0 : He.peers) && void 0 !== jU ? jU : []
            }), (0, IU.jsxs)("div", {
              className: DU()("CodeEditorMainArea", {
                WorldCovers: jO && "expanded" === VF,
                WorldCoversWhenNarrow: jO && "shown" === VF
              }),
              children: [(0, IU.jsxs)(Re, {
                panels: {
                  chat: PF.chat && {
                    content: (0, IU.jsx)(me, {
                      inputRef: Rj
                    }),
                    close: QF
                  },
                  console: PF.console && {
                    content: HF.render(),
                    close: HF.close
                  },
                  worldView: PF.worldView && {
                    content: OO,
                    close: gF
                  },
                  docs: PF.docs && {
                    content: pO,
                    close: IF ? void 0 : uF
                  },
                  ai: PF.ai && {
                    content: KO,
                    close: GF ? void 0 : BF
                  }
                },
                worldExpanded: "expanded" === VF,
                children: [kU && (0, IU.jsx)(mU, {
                  schematics: Ie.assets,
                  onManageSchematic: UU => {
                    Pj && rU.NotificationProvider.showCustomPopup({
                      body: jU => (0, IU.jsx)(Wj, {
                        initialPath: UU,
                        onChanged: ye,
                        onClose: jU
                      }),
                      unlockPointerKey: "worldCodeSchematics",
                      middleScreenPopupContainerClassName: CU.b
                    })
                  },
                  files: Se,
                  activePath: ie,
                  canEdit: !!Pj,
                  directoryLinked: On,
                  pluginNames: null !== RF && void 0 !== RF ? RF : KF,
                  activePluginName: Qe,
                  activePluginFile: se,
                  onSelect: Ln,
                  onSelectPlugin: Sn,
                  onToggleDirectorySync: vF,
                  onCreate: UU => {
                    nn.current = UU, KU.gameBridge.send("sendCodeCollab", {
                      Zn: cU.e.CreateFile,
                      rn: (0, cU.x)({
                        kind: "lobby",
                        path: ve.current
                      }),
                      Bq: UU
                    })
                  },
                  onRename: (UU, jU) => {
                    ve.current === UU && (Fn.current = {
                      fromPath: UU,
                      toPath: jU
                    }, ge(jU)), KU.gameBridge.send("sendCodeCollab", {
                      Zn: cU.e.RenameFile,
                      rn: (0, cU.x)({
                        kind: "lobby",
                        path: ve.current
                      }),
                      Bq: UU,
                      Zq: jU
                    })
                  },
                  onRenameFolder: (UU, jU) => {
                    const [eU] = (0, NU.n)([ve.current], UU, jU);
                    eU && (Fn.current = {
                      fromPath: eU[0],
                      toPath: eU[1]
                    }, ge(eU[1])), KU.gameBridge.send("sendCodeCollab", {
                      Zn: cU.e.RenameFolder,
                      rn: (0, cU.x)({
                        kind: "lobby",
                        path: ve.current
                      }),
                      Bq: UU,
                      Zq: jU
                    })
                  },
                  onDelete: Dn
                }), (0, IU.jsx)(nU.Suspense, {
                  fallback: (0, IU.jsx)("div", {
                    className: "CodeEditorContent",
                    children: (0, IU.jsx)(tU.e, {})
                  }),
                  children: (0, IU.jsx)(dn, {
                    isLobbyCode: kU,
                    code: He ? He.doc : sU.current,
                    files: kU ? Se : void 0,
                    activePath: kU ? ie : void 0,
                    pluginName: Qe,
                    pluginFile: se,
                    pluginSource: Qe && se ? null === (eU = VU.d[Qe]) || void 0 === eU ? void 0 : eU.files[se] : void 0,
                    onChange: wF,
                    canEditCode: Pj,
                    setTemporaryMessage: Jn,
                    onEscape: bn,
                    showTooltips: Oj,
                    lightMode: qj,
                    collabState: He,
                    setActiveDocReplacer: DF,
                    showAiHints: vj && Aj,
                    canAiChangeCode: tF,
                    consoleStore: zF,
                    onRemoteDocChange: UU => {
                      var jU;
                      (sU.current = UU, kU) ? (ce((jU => ({
                        ...jU,
                        [ve.current]: UU
                      }))), null === (jU = qn.current) || void 0 === jU || jU.onDocTextChanged(ve.current, UU)) : kj(UU)
                    }
                  })
                })]
              }), (0, IU.jsx)("div", {
                className: DU()("CodeEditorMessage", {
                  CodeEditorMessageHidden: !Fj.message,
                  CodeEditorMessageSuccess: "success" === Fj.type
                }),
                children: Fj.message && (0, IU.jsx)(lU.c, {
                  level: 2,
                  className: "CodeEditorMessageText",
                  children: Fj.message
                })
              })]
            }), !kU && Pj && xU.current && (0, IU.jsx)(zj, {
              length: mj.length
            }), kU && Pj && !Qe && (0, IU.jsx)(zj, {
              length: null !== (HU = null === (YU = Se[ie]) || void 0 === YU ? void 0 : YU.length) && void 0 !== HU ? HU : 0,
              worldCodeOtherFilesLength: (0, NU.q)(Se, ie)
            }), (null === de || void 0 === de ? void 0 : de.fallback) && (0, IU.jsx)(fj, {
              fallback: de.fallback,
              onGoToLine: aF
            }), (0, IU.jsxs)("div", {
              className: "CodeEditorButtons",
              "data-pad-hint-bar-avoid": !0,
              children: [(0, IU.jsx)(Ee.f, {
                tooltipInner: lF(qj ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                placement: "top",
                children: (0, IU.jsx)(aU.f, {
                  className: "CodeEditorButton CodeEditorThemeButton",
                  ariaLabel: lF(qj ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                  onClick: () => {
                    uj(!qj)
                  },
                  children: (0, IU.jsx)(BU.c, {
                    name: qj ? "moon" : "sun-bright"
                  })
                })
              }), (0, IU.jsx)(Ee.f, {
                tooltipInner: lF(TO ? "codeEditorWorld:submitCodeTooltip" : "codeEditor:submitCodeTooltip"),
                placement: "top",
                children: (0, IU.jsx)(aU.o, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    rn(TO), TO && bj("worldView")
                  },
                  padDefaultFocus: !0,
                  children: lF("codeEditor:submitCode")
                })
              }), (0, IU.jsxs)(Yn, {
                forceOpen: Fe,
                children: [(0, IU.jsx)(Be.j, {
                  tutorial: ee,
                  step: Jj ? "hideDocsButton" : "docsButton",
                  text: lF(Jj ? "codeEditor:tutorialHideDocs" : "codeEditor:tutorialDocs"),
                  enabled: !!Pj,
                  placement: "top",
                  waitForClick: !0,
                  onPrevious: Jj && "welcome" === ee ? uF : void 0,
                  children: (0, IU.jsx)(In, {
                    id: "docs",
                    shown: UO("docs"),
                    toggle: nO("docs", (() => {
                      (0, Ze.c)(Jj ? "hideDocsButton" : "docsButton"), tj(!Jj), Ij(!1)
                    }))
                  })
                }), Sj && (0, IU.jsx)(In, {
                  id: "chat",
                  shown: UO("chat"),
                  toggle: nO("chat", (() => {
                    Lj.current = !Hj, Dj(!Hj)
                  }))
                }), zF && (0, IU.jsx)(In, {
                  id: "console",
                  shown: UO("console"),
                  toggle: nO("console", HF.toggle)
                }), (0, IU.jsx)(In, {
                  id: "worldView",
                  className: "CodeEditorWorldEntry",
                  shown: jO,
                  toggle: nO("worldView", iF)
                })]
              }), vj && (0, IU.jsx)(Be.j, {
                tutorial: pe,
                step: Yj ? "hideAiHelperButton" : "aiHelperButton",
                text: lF(Yj ? "codeEditorAiTutorial:hideAiHelperButton" : "welcome" === pe ? "codeEditorAiTutorial:welcomeAiHelperButton" : "codeEditorAiTutorial:aiHelperButton"),
                enabled: !!Pj,
                placement: "top",
                waitForClick: !0,
                onPrevious: Yj && "welcome" === pe ? AF : void 0,
                children: (0, IU.jsx)(WF, {
                  className: "CodeEditorButton",
                  onClick: nO("ai", (() => {
                    (0, Ze.c)(Yj ? "hideAiHelperButton" : "aiHelperButton"), Ij(!Yj), tj(!1)
                  })),
                  children: Yj && !eO("ai") ? "Hide AI Helper" : JF ? "Fix error with AI" : "AI Helper"
                })
              }), (0, IU.jsx)(Ee.f, {
                tooltipInner: lF("codeEditor:formatCodeTooltip"),
                placement: "top",
                children: (0, IU.jsx)(aU.f, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    FU.m.Au("FormatCode")
                  },
                  children: lF("codeEditor:formatCode")
                })
              }), (0, IU.jsx)(Ee.f, {
                tooltipInner: lF("codeEditor:copyCodeTooltip"),
                placement: "top",
                children: (0, IU.jsx)(aU.f, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    navigator.clipboard.writeText(sU.current).then((() => {
                      Jn({
                        message: "Successfully copied code to clipboard",
                        type: "success"
                      })
                    })).catch((() => {
                      Jn({
                        message: "Failed to copy code to clipboard",
                        type: "warning"
                      })
                    }))
                  },
                  children: lF("codeEditor:copyCode")
                })
              }), (0, IU.jsx)(Ee.f, {
                tooltipInner: lF(Oj ? "codeEditor:hideTooltipsTooltip" : "codeEditor:showTooltipsTooltip"),
                placement: "top",
                children: (0, IU.jsx)(aU.f, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    Kj(!Oj)
                  },
                  children: lF(Oj ? "codeEditor:hideTooltips" : "codeEditor:showTooltips")
                })
              }), !kU && (0, IU.jsx)(Ee.f, {
                tooltipInner: lF("codeEditor:worldCodeTooltip"),
                placement: "top",
                hideTooltip: "worldCodeButton" === Ue,
                children: (0, IU.jsx)(Be.j, {
                  tutorial: "welcome",
                  step: "worldCodeButton",
                  text: lF("codeEditor:tutorialWorldCodeButton"),
                  enabled: !!Pj,
                  placement: "top",
                  waitForClick: !0,
                  children: (0, IU.jsx)(aU.I, {
                    className: "CodeEditorButton",
                    onClick: () => {
                      "worldCodeButton" === Ue && ((0, Ze.c)("worldCodeButton"), Te.current = !0), FU.m.Au("EditLobbyCode", {
                        pos: bU
                      })
                    },
                    children: lF("codeEditor:worldCode")
                  })
                })
              }), (kU || Un || vj) && (0, IU.jsx)(Ee.f, {
                tooltipInner: lF("codeEditor:moreOptionsTooltip"),
                placement: "top",
                children: (0, IU.jsx)(aU.f, {
                  className: "CodeEditorButton CodeEditorMoreButton",
                  onClick: () => {
                    We(!0)
                  },
                  children: (0, IU.jsx)(BU.c, {
                    name: "ellipsis"
                  })
                })
              })]
            }), le && (0, IU.jsx)(ZU.d, {
              middleScreenPopupContainerClassName: "CodeEditorMoreOptionsPopup",
              close: () => {
                We(!1)
              },
              body: (0, IU.jsx)(oe, {
                engine: Un,
                onSetEngine: vn,
                aiHints: vj ? {
                  shown: Aj,
                  setShown: lj
                } : null,
                isWorldCode: kU,
                variation: te ? {
                  name: ue,
                  setName: Ae,
                  reload: sn
                } : null
              })
            })]
          });
        return kU ? yU && (0, IU.jsxs)(gn.c, {
          className: DU()("CodeEditorBg", wO),
          bleed: !0,
          "data-taps-while-playing": "",
          children: [(0, IU.jsx)(Qn.e, {
            children: (0, IU.jsxs)("div", {
              className: "CodeEditorBarControls",
              children: [qO, uO]
            })
          }), AO]
        }) : (0, IU.jsxs)(JU.d, {
          className: DU()("CodeEditorBg", wO),
          close: Xn,
          escDoesExit: !1,
          show: yU,
          togglePointerLock: !1,
          tapsWhilePlaying: !0,
          globallyUniqueKey: "CodeBlockEditor",
          children: [(0, IU.jsx)("div", {
            className: "CodeEditorTitle",
            children: "Code Block"
          }), (0, IU.jsxs)("div", {
            className: "CodeEditorTopBar",
            children: [(0, IU.jsx)("div", {
              className: "CodeEditorTopLeft",
              children: qO
            }), (0, IU.jsxs)("div", {
              className: "CodeEditorTopRight",
              children: [uO, (0, IU.jsx)(Ee.f, {
                tooltipInner: lF("codeEditor:closeTooltip"),
                children: (0, IU.jsx)("div", {
                  className: "CodeEditorCloseButtonClickZone",
                  onClick: () => {
                    Xn()
                  },
                  children: (0, IU.jsx)(aU.l, {
                    className: "CodeEditorCloseButton"
                  })
                })
              })]
            })]
          }), AO]
        })
      }))
  },
  42667: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => uU,
      f: () => qU
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(1979),
      KU = eU(1435);
    const TU = 200,
      wU = 160;

    function qU() {
      return window.matchMedia("(max-width: 900px)").matches
    }

    function uU(UU) {
      let {
        side: jU,
        defaultSize: eU,
        covers: FU,
        onClose: qU,
        className: uU,
        children: AU
      } = UU;
      const lU = (0, nU.useRef)(null),
        [JU, WU] = (0, nU.useState)(null),
        [aU, zU] = (0, nU.useState)(eU);
      aU !== eU && (zU(eU), WU(null));
      const fU = (0, nU.useRef)(null),
        tU = "top" === jU || "bottom" === jU,
        HU = UU => tU ? UU.clientY : UU.clientX,
        DU = () => {
          fU.current = null
        };
      return (0, KU.jsxs)("div", {
        ref: lU,
        className: OU()("ResizableSidePanel", jU && `ResizableSidePanel-${jU}`, uU, {
          Covers: "always" === FU,
          CoversWhenNarrow: "narrow" === FU,
          Dragged: null !== JU
        }),
        style: {
          [tU ? "height" : "width"]: null !== JU && void 0 !== JU ? JU : eU
        },
        children: [AU, jU && (0, KU.jsx)("div", {
          className: "ResizableSidePanelHandle",
          role: "separator",
          "aria-orientation": tU ? "horizontal" : "vertical",
          onPointerDown: UU => {
            if (0 !== UU.button) return;
            UU.preventDefault();
            const jU = lU.current,
              eU = Array.from(jU.parentElement.children).reduce(((UU, eU) => {
                const nU = getComputedStyle(eU);
                if (eU === jU || "0" === nU.flexGrow) return UU;
                const FU = tU ? nU.minHeight : nU.minWidth,
                  OU = parseFloat(FU);
                "auto" === FU || FU.endsWith("px") || console.warn(`ResizableSidePanel: a neighbour's minimum ${FU} isn't a length, so it may be squeezed`);
                const pU = Math.max(wU, OU || 0);
                return UU + Math.max(0, (UU => tU ? UU.clientHeight : UU.clientWidth)(eU) - pU)
              }), 0),
              nU = tU ? jU.offsetHeight : jU.offsetWidth,
              FU = Math.min(TU, nU),
              OU = Math.max(FU, nU + eU);
            fU.current = {
              start: HU(UU),
              startSize: nU,
              minSize: FU,
              maxSize: OU
            }, UU.currentTarget.setPointerCapture(UU.pointerId)
          },
          onPointerMove: UU => {
            const eU = fU.current;
            if (!eU) return;
            const nU = "right" === jU || "bottom" === jU ? eU.start - HU(UU) : HU(UU) - eU.start;
            WU(Math.min(eU.maxSize, Math.max(eU.minSize, eU.startSize + nU)))
          },
          onPointerUp: DU,
          onPointerCancel: DU,
          onLostPointerCapture: DU
        }), qU && (0, KU.jsx)(pU.l, {
          className: "ResizableSidePanelClose",
          onClick: qU
        })]
      })
    }
  },
  42677: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU
    });
    var nU = eU(42588);

    function FU(UU, jU) {
      var eU;
      const nU = OU(UU, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]),
        FU = null === (eU = /^([\w$.]+) (?:needs|couldn't|didn't|isn't a function)/.exec(nU)) || void 0 === eU ? void 0 : eU[1],
        pU = FU && void 0 !== jU ? function(UU, jU) {
          const eU = jU.replace(/[$.]/g, "\\$&"),
            nU = new RegExp(`(^|[^\\w$.])${eU}\\s*\\(`),
            FU = UU.split("\n").flatMap(((UU, jU) => nU.test(UU) ? [jU + 1] : []));
          return 1 === FU.length ? FU[0] : void 0
        }(jU, FU) : void 0;
      return pU ? {
        text: OU(UU, !1),
        line: pU
      } : {
        text: nU
      }
    }

    function OU(UU, jU) {
      const eU = UU.replace(nU.m, ""),
        [FU, ...OU] = eU.split("\n"),
        {
          when: pU,
          rest: KU
        } = function(UU) {
          const jU = /^Error in world code init:\s*/.exec(UU);
          if (jU) return {
            when: "when your world started",
            rest: UU.slice(jU[0].length)
          };
          const eU = /^World code (?:error|could not start):\s*/.exec(UU);
          if (eU) return {
            when: "",
            rest: UU.slice(eU[0].length)
          };
          const nU = /^World code (\w+):\s*/.exec(UU);
          return nU ? {
            when: `in ${nU[1]}`,
            rest: UU.slice(nU[0].length)
          } : {
            when: "",
            rest: UU
          }
        }(FU.trim()),
        TU = pU && jU ? ` ${pU}` : "",
        wU = /(?:ApiError:\s*)?(\w+) didn't work/.exec(KU);
      if (wU) {
        var qU, uU, AU, lU, JU;
        const UU = /^Invalid argument #(\d+)(?:\s*\(([^)]*)\))?:?\s*(.*)$/.exec(null !== (qU = null === (uU = OU[0]) || void 0 === uU ? void 0 : uU.trim()) && void 0 !== qU ? qU : ""),
          jU = null === (AU = /^Expected(?: type)?:?\s*(.*)$/.exec(null !== (lU = null === (JU = OU[1]) || void 0 === JU ? void 0 : JU.trim()) && void 0 !== lU ? lU : "")) || void 0 === AU ? void 0 : AU[1],
          eU = jU ? function(UU) {
            const jU = UU.split(/\s+or\s+/)[0].trim();
            return /^(a|an|the)\s/i.test(jU) || !/^[a-z]/i.test(jU) ? jU : `${/^[aeiou]/i.test(jU)?"an":"a"} ${jU}`
          }(jU) : void 0;
        return eU && null !== UU && void 0 !== UU && UU[3] ? `api.${wU[1]} needs ${eU}, but it got ${UU[3]}${TU}.` : UU ? `api.${wU[1]} couldn't use its ${WU=Number(UU[1]),1===WU?"first":2===WU?"second":3===WU?"third":4===WU?"fourth":`#${WU}`} argument${TU}.${eU?` It needs ${eU}.`:""}` : `api.${wU[1]} didn't work${TU}.`
      }
      var WU;
      const aU = /TypeError:\s*(?:(.+?) is )?not a function/.exec(KU);
      if (aU) return aU[1] ? `${aU[1]} isn't a function${TU}. Check its name is spelt exactly right.` : `Your code called something that isn't a function${TU}. Check each name it calls is spelt exactly right.`;
      const zU = /ReferenceError:\s*'?([^'\s]+)'? is not defined/.exec(KU);
      if (zU) return `${zU[1]} isn't defined${TU}. Check the spelling, or create it before using it.`;
      const fU = /TypeError:\s*[Cc]annot read propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(reading '([^']+)'\))?/.exec(KU);
      if (fU) {
        var tU;
        const UU = null !== (tU = fU[1]) && void 0 !== tU ? tU : fU[3];
        return `Your code tried to read${UU?` .${UU}`:" something"} from ${fU[2]}${TU}: a value it expected wasn't there.`
      }
      const HU = /TypeError:\s*[Cc]annot set propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(setting '([^']+)'\))?/.exec(KU);
      if (HU) {
        var DU;
        const UU = null !== (DU = HU[1]) && void 0 !== DU ? DU : HU[3];
        return `Your code tried to set ${UU?`.${UU}`:"something"} on ${HU[2]}${TU}: a value it expected wasn't there.`
      }
      const RU = /TypeError:\s*[Cc]annot create property '([^']+)' on (number|string|boolean|bigint) '(.*)'/.exec(KU);
      if (RU) {
        const [, UU, jU, eU] = RU, {
          thing: nU,
          kind: FU
        } = function(UU, jU) {
          return "string" === UU ? {
            thing: `the text "${jU}"`,
            kind: "text"
          } : "boolean" === UU ? {
            thing: `the value ${jU}`,
            kind: "true or false"
          } : {
            thing: `the number ${jU}`,
            kind: "a number"
          }
        }(jU, eU);
        return `Your code tried to give ${nU} a .${UU}${TU}, but ${FU} can't hold anything.`
      }
      return /RangeError:\s*Maximum call stack size exceeded|InternalError:\s*stack overflow/.test(KU) ? `A function kept calling itself and never stopped${TU}.` : `Your code hit an error${TU}: ${KU.replace(/^\w*Error:\s*/,"")}`
    }
  },
  42641: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => TU,
      g: () => KU,
      j: () => pU
    });
    var nU = eU(42643),
      FU = eU(42648),
      OU = eU(1435);
    const pU = new nU.b("aiHelperMistralSafetyCheck"),
      KU = new FU.b((() => {
        pU.set(!0)
      }), {
        title: "aiHelperSafetyCheck:title",
        confirmText: "aiHelperSafetyCheck:turnOn",
        notice: async () => {
          const {
            WorldCodeAiMistralNotice: UU
          } = await eU.e(191).then((() => eU(10322)));
          return (0, OU.jsx)(UU, {})
        },
        optOut: {
          cancelText: "aiHelperSafetyCheck:noThanks",
          decline: () => {
            pU.set(!1)
          }
        }
      });
    async function TU() {
      return null !== await pU.refresh() ? pU.get() : null === pU.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await KU.ask(), pU.get())
    }
  },
  42648: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU
    });
    var nU = eU(42609);
    class FU {
      constructor(UU, jU) {
        this.accept = UU, this.popup = jU, this.isAsking = !1, this.closePopup = null
      }
      async ask() {
        if (this.isAsking) return !1;
        this.isAsking = !0;
        try {
          var UU, jU;
          const [{
            NotificationProvider: OU
          }, pU] = await Promise.all([Promise.resolve().then((() => eU(1853))), this.popup.notice()]), KU = OU.showPromptPopup({
            title: this.popup.title,
            subtitle: pU,
            confirmText: this.popup.confirmText,
            cancelText: null !== (UU = null === (jU = this.popup.optOut) || void 0 === jU ? void 0 : jU.cancelText) && void 0 !== UU ? UU : "general:cancel",
            tone: void 0 === this.popup.optOut ? "default" : "neutral",
            disablePressBackgroundToClose: void 0 !== this.popup.optOut,
            middleScreenPopupContainerClassName: nU.b
          });
          this.closePopup = KU.tearDownNotification;
          const TU = await KU.getResult();
          if (!0 === TU) this.accept();
          else if (!1 === TU) {
            var FU;
            null === (FU = this.popup.optOut) || void 0 === FU || FU.decline()
          }
          return !0 === TU
        } finally {
          this.isAsking = !1, this.closePopup = null
        }
      }
      close() {
        return !!this.closePopup && (this.closePopup(), !0)
      }
    }
  },
  42721: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => FU,
      f: () => nU
    });
    const nU = {
      key: "worldCode",
      label: "World Code",
      codeBlock: !1
    };

    function FU(UU, jU, eU) {
      return {
        key: UU,
        label: `Code block at ${jU.join(", ")}`,
        codeBlock: !0,
        pos: jU,
        canChangePos: eU
      }
    }
  },
  42713: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => nU,
      f: () => OU,
      j: () => pU,
      k: () => FU
    });
    const nU = "code block",
      FU = "World Code/";

    function OU(UU) {
      return UU.trim().toLowerCase().startsWith(FU.toLowerCase())
    }

    function pU(UU) {
      return UU.trim().slice(FU.length).replace(/^\.?\//, "")
    }
  },
  42643: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => TU,
      d: () => qU
    });
    var nU = eU(70),
      FU = eU(22),
      OU = eU(32);
    let pU = null;
    async function KU() {
      var UU, jU;
      return pU ??= Promise.resolve().then((() => eU(1475))).then((UU => UU.userContextManager)), null !== (UU = null === (jU = (await pU).peekCurrentUserContextOwner()) || void 0 === jU ? void 0 : jU.whamm) && void 0 !== UU ? UU : null
    }
    class TU {
      constructor(UU) {
        this.storageKey = UU, this.player = null, this.accountChanges = 0, this.unsaved = new Map, this.listeners = new Set, this.listening = !1, this.subscribe = UU => (this.listen(), this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        })
      }
      get() {
        var UU, jU;
        return null === this.player ? null : null !== (UU = null !== (jU = this.unsaved.get(this.player)) && void 0 !== jU ? jU : this.readAnswers()[this.player]) && void 0 !== UU ? UU : null
      }
      getPlayer() {
        return this.player
      }
      async refresh() {
        this.listen();
        const UU = this.accountChanges,
          jU = await KU().catch((UU => (console.error(`AI Helper: couldn't look up the player for ${this.storageKey}`, UU), null)));
        return null !== jU && jU !== this.player && UU === this.accountChanges && (this.player = jU, this.notify()), this.get()
      }
      set(UU) {
        null !== this.player ? (OU.g.setItem(this.storageKey, {
          ...this.readAnswers(),
          [this.player]: UU
        }) ? this.unsaved.delete(this.player) : this.unsaved.set(this.player, UU), this.notify()) : console.warn(`AI Helper: ${this.storageKey} answered before the player was known`)
      }
      readAnswers() {
        const UU = OU.g.getItem(this.storageKey);
        return null !== UU && "object" === typeof UU ? UU : {}
      }
      listen() {
        this.listening || (this.listening = !0, window.addEventListener("storage", (() => {
          this.notify()
        })), FU.m.subscribe("userContextUpdated", (() => {
          this.accountChanges++, null !== this.player && (this.player = null, this.notify()), this.refresh()
        })))
      }
      notify() {
        for (const UU of this.listeners) UU()
      }
    }

    function wU(UU) {
      return {
        answer: UU.get(),
        hasPlayer: null !== UU.getPlayer()
      }
    }

    function qU(UU) {
      const [jU, eU] = (0, nU.useState)((() => wU(UU)));
      return (0, nU.useEffect)((() => {
        const jU = UU.subscribe((() => {
          eU(wU(UU))
        }));
        return UU.refresh(), jU
      }), [UU]), jU
    }
  },
  42655: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => pU,
      f: () => wU,
      h: () => qU,
      l: () => JU,
      m: () => uU,
      n: () => TU,
      r: () => AU,
      s: () => lU,
      u: () => WU
    });
    var nU = eU(70),
      FU = eU(32),
      OU = eU(113);
    class pU {
      constructor(UU, jU, eU) {
        let nU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this.storageKey = UU, this.defaultValue = jU, this.parse = eU, this.canChange = nU, this.value = null, this.listeners = new Set, this.get = () => {
          if (!this.canChange) return this.defaultValue;
          var UU;
          null === this.value && (this.value = null !== (UU = this.parse(FU.g.getItem(this.storageKey))) && void 0 !== UU ? UU : this.defaultValue);
          return this.value
        }, this.set = UU => {
          this.value = UU, FU.g.setItem(this.storageKey, UU);
          for (const jU of this.listeners) jU(UU)
        }
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
    }

    function KU(UU) {
      return "boolean" === typeof UU ? UU : null
    }
    const TU = new pU("codeEditorLightMode", !1, KU),
      wU = new pU("codeEditorAiHints", !0, KU),
      qU = new pU("codeEditorAiKeySafetyCheck", !0, KU, OU.featureFlags.isOwnTopLevelSite),
      uU = new pU("codeEditorErrorNotes", !0, KU),
      AU = new pU("codeEditorLogNotes", !1, KU),
      lU = new pU("codeEditorWhatRan", !1, KU),
      JU = new pU("codeEditorConsoleShown", !0, KU);

    function WU(UU) {
      const [jU, eU] = (0, nU.useState)(UU.get);
      return (0, nU.useEffect)((() => {
        const jU = UU.subscribe(eU);
        return eU(UU.get()), jU
      }), [UU]), [jU, UU.set]
    }
  },
  42609: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => nU
    });
    const nU = "CodeEditorPopup"
  },
  42664: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => wU,
      e: () => TU
    });
    var nU = eU(1853),
      FU = eU(42641),
      OU = eU(42655),
      pU = eU(42609);

    function KU(UU, jU, eU) {
      UU ? eU(!0) : nU.NotificationProvider.showPromptPopup({
        title: jU,
        confirmText: "general:yes",
        tone: "destructive",
        cancelText: "general:no",
        middleScreenPopupContainerClassName: pU.b
      }).getResult().then((UU => {
        !0 === UU && eU(!1)
      }))
    }

    function TU(UU) {
      KU(UU, "aiHelperSafetyCheck:offWarning", (UU => {
        FU.j.set(UU)
      }))
    }

    function wU(UU) {
      KU(UU, "codeEditorAiKeySafetyCheck:offWarning", OU.h.set)
    }
  },
  42684: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => FU,
      g: () => OU,
      i: () => pU
    });
    var nU = eU(42588);

    function FU(UU, jU) {
      return "errors" === jU ? (0, nU.n)(UU.kind) : "logs" !== jU || ("log" === UU.kind || "result" === UU.kind)
    }

    function OU(UU) {
      return "pending" === UU.verdict
    }

    function pU(UU) {
      return UU.findLast((UU => !OU(UU)))
    }
  },
  42701: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => OU
    });
    var nU = eU(42588);

    function FU(UU) {
      var jU;
      let {
        kind: eU,
        text: nU,
        callback: FU,
        codeBlock: OU,
        location: pU
      } = UU;
      return JSON.stringify([eU, null !== FU && void 0 !== FU ? FU : null, null !== OU && void 0 !== OU ? OU : null, pU ? [pU.path, pU.line, null !== (jU = pU.column) && void 0 !== jU ? jU : null] : null, nU])
    }
    class OU {
      constructor() {
        this.nextEntryId = 1, this.outputRunEntryIds = new Map
      }
      forgetRepeats() {
        this.outputRunEntryIds.clear()
      }
      add(UU, jU, eU, OU, pU, KU) {
        var TU, wU;
        const qU = function(UU, jU) {
            return "log" === UU ? jU.replace(/^Log: /, "") : "error" === UU ? jU.replace(nU.m, "") : jU
          }(eU.kind, OU),
          uU = null !== (TU = eU.repeats) && void 0 !== TU ? TU : 1,
          AU = null === (wU = eU.codeBlock) || void 0 === wU ? void 0 : wU.pos,
          lU = FU({
            kind: eU.kind,
            text: qU,
            callback: eU.callback,
            codeBlock: AU,
            location: eU.location
          }),
          JU = this.outputRunEntryIds.get(lU),
          WU = void 0 === JU ? -1 : UU.findIndex((UU => UU.id === JU));
        if (-1 !== WU) {
          const eU = {
            ...UU[WU],
            count: UU[WU].count + uU,
            lastAt: KU
          };
          return {
            entries: [...UU.slice(0, WU), eU, ...UU.slice(WU + 1)],
            runs: jU
          }
        }
        const aU = {
          id: this.nextEntryId++,
          kind: eU.kind,
          text: qU,
          ...void 0 !== eU.callback ? {
            callback: eU.callback
          } : {},
          ...AU ? {
            codeBlock: AU
          } : {},
          ...eU.location ? {
            location: eU.location
          } : {},
          count: uU,
          lastAt: KU,
          runId: pU
        };
        if (this.outputRunEntryIds.set(lU, aU.id), UU.length < 500) return {
          entries: [...UU, aU],
          runs: jU
        };
        const zU = [...UU, aU],
          fU = zU.findIndex((UU => {
            let {
              kind: jU
            } = UU;
            return !(0, nU.n)(jU)
          })),
          tU = -1 === fU ? 0 : fU,
          HU = zU[tU],
          DU = [...zU.slice(0, tU), ...zU.slice(tU + 1)],
          RU = FU(HU);
        return this.outputRunEntryIds.get(RU) === HU.id && this.outputRunEntryIds.delete(RU), {
          entries: DU,
          runs: jU.filter((UU => UU.id >= DU[0].runId))
        }
      }
    }
  },
  42692: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => wU,
      e: () => qU
    });
    var nU = eU(42588),
      FU = eU(5701),
      OU = eU(3502),
      pU = eU(42701),
      KU = eU(42684),
      TU = eU(42708);
    const wU = 2e4;
    const qU = new class {
      constructor(UU) {
        this.deps = UU, this.state = {
          entries: [],
          runs: [],
          activity: null
        }, this.listeners = new Set, this.errorListeners = new Set, this.stopListening = [], this.nextRunId = 1, this.entryMerger = new pU.d, this.outputLoad = null, this.lateRunId = null, this.leaveArmed = !1, this.getState = () => this.state, this.subscribe = UU => (this.listeners.add(UU), this.listen(), () => {
          this.listeners.delete(UU), this.stopIfUnheard()
        }), this.subscribeErrors = UU => (this.errorListeners.add(UU), this.listen(), () => {
          this.errorListeners.delete(UU), this.stopIfUnheard()
        })
      }
      startRun() {
        this.addRun("pending", !0), this.deps.setTimeout((() => {
          this.settleUnansweredRuns()
        }), wU)
      }
      clear() {
        var UU, jU;
        this.entryMerger.forgetRepeats();
        const eU = null !== (UU = null === (jU = (0, KU.i)(this.state.runs)) || void 0 === jU ? void 0 : jU.id) && void 0 !== UU ? UU : 0,
          nU = this.state.runs.filter((UU => UU.id >= eU));
        this.setState({
          ...this.state,
          entries: [],
          runs: nU
        })
      }
      listen() {
        this.stopListening.length > 0 || (this.stopListening = [this.deps.source.subscribeChat((UU => {
          this.addLine(UU)
        })), this.deps.source.subscribeActivity((UU => {
          this.addActivity(UU)
        }))])
      }
      stopIfUnheard() {
        if (!(this.listeners.size > 0 || this.errorListeners.size > 0)) {
          for (const UU of this.stopListening) UU();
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
      withoutEmptyRuns(UU) {
        const jU = (0, KU.i)(this.state.runs),
          eU = new Set(this.state.entries.map((UU => UU.runId)));
        return UU.filter((UU => (0, KU.g)(UU) || UU === jU || eU.has(UU.id)))
      }
      addRun(UU, jU) {
        this.armLeave();
        const eU = "pending" === UU,
          nU = this.withoutEmptyRuns(this.state.runs),
          FU = nU.findIndex(KU.g),
          OU = eU || -1 === FU ? nU.length : FU,
          pU = OU === nU.length ? this.nextRunId : nU[OU].id;
        this.nextRunId++;
        const TU = {
            id: pU,
            startedAt: this.deps.now(),
            verdict: UU,
            callbacks: [],
            mine: jU
          },
          wU = nU.slice(OU).map((UU => ({
            ...UU,
            id: UU.id + 1
          }))),
          qU = [...nU.slice(0, OU), TU, ...wU];
        return eU ? this.setState({
          ...this.state,
          runs: qU
        }) : this.beginOutputRun(qU, UU), pU
      }
      beginOutputRun(UU, jU) {
        this.entryMerger.forgetRepeats(), this.setState({
          ...this.state,
          runs: UU,
          activity: "notStarted" === jU ? this.state.activity : null
        })
      }
      updateRun(UU, jU) {
        const eU = this.state.runs.map((eU => eU.id === UU ? {
          ...eU,
          ...jU
        } : eU));
        this.setState({
          ...this.state,
          runs: eU
        })
      }
      answerRun(UU) {
        var jU, eU, nU;
        const FU = this.state.runs.at(-1),
          OU = (null === FU || void 0 === FU ? void 0 : FU.id) === this.lateRunId && "unchanged" === FU.verdict && this.deps.now() - FU.startedAt < 6e4,
          pU = null !== (jU = this.state.runs.findLast(KU.g)) && void 0 !== jU ? jU : OU ? FU : void 0;
        if (!pU) return null;
        this.lateRunId = null;
        const TU = null !== (eU = null === (nU = (0, KU.i)(this.state.runs)) || void 0 === nU ? void 0 : nU.callbacks) && void 0 !== eU ? eU : [];
        return this.beginOutputRun(this.state.runs.map((jU => jU === pU ? {
          ...jU,
          verdict: UU,
          callbacks: []
        } : (0, KU.g)(jU) ? {
          ...jU,
          verdict: "unchanged",
          callbacks: TU
        } : jU)), UU), pU.id
      }
      settleUnansweredRuns() {
        var UU, jU;
        const eU = this.deps.now(),
          nU = this.state.runs.filter((UU => (0, KU.g)(UU) && eU - UU.startedAt >= wU));
        if (0 === nU.length) {
          const UU = this.state.runs.find(KU.g);
          return void(UU && this.deps.setTimeout((() => {
            this.settleUnansweredRuns()
          }), UU.startedAt + wU - eU))
        }
        const FU = null !== (UU = null === (jU = (0, KU.i)(this.state.runs)) || void 0 === jU ? void 0 : jU.callbacks) && void 0 !== UU ? UU : [];
        this.entryMerger.forgetRepeats(), this.lateRunId = nU[nU.length - 1].id;
        const OU = this.state.runs.map((UU => nU.includes(UU) ? {
          ...UU,
          verdict: "unchanged",
          callbacks: FU
        } : UU));
        this.setState({
          ...this.state,
          runs: OU
        })
      }
      followLoad(UU, jU) {
        var eU;
        const nU = this.outputLoad;
        if (null !== nU && UU <= nU.load && (null !== nU.runId || !jU)) return this.outputLoad = {
          ...nU,
          started: nU.started || jU
        }, this.outputLoad;
        const FU = null === nU && !jU && !this.state.runs.some(KU.g) ? null : null !== (eU = this.answerRun("running")) && void 0 !== eU ? eU : this.addRun("running", !1);
        return this.outputLoad = {
          load: UU,
          runId: FU,
          started: jU
        }, this.outputLoad
      }
      addLine(UU) {
        var jU;
        let {
          content: eU,
          worldCodeOutput: OU
        } = UU;
        if (!OU) return;
        this.armLeave();
        const pU = void 0 === OU.load ? null : this.followLoad(OU.load, "started" === OU.kind);
        if ("started" === OU.kind) {
          var TU;
          if (pU && null !== pU.runId) this.updateRun(pU.runId, {
            verdict: "running",
            callbacks: null !== (TU = OU.callbacks) && void 0 !== TU ? TU : [],
            mine: !0 === OU.submittedByYou
          });
          return
        }
        const wU = "notStarted" === OU.kind || "error" === OU.kind && OU.callback === nU.j;
        pU && null !== pU.runId && wU && !pU.started ? this.updateRun(pU.runId, {
          verdict: "failed",
          callbacks: []
        }) : "notStarted" !== OU.kind || null !== (null === pU || void 0 === pU ? void 0 : pU.runId) && (pU || null !== this.answerRun("notStarted")) || this.addRun("notStarted", !1);
        const qU = (0, FU.b)(eU),
          uU = (0, KU.i)(this.state.runs),
          AU = null !== (jU = null === uU || void 0 === uU ? void 0 : uU.id) && void 0 !== jU ? jU : 0,
          lU = (0, nU.n)(OU.kind),
          {
            entries: JU,
            runs: WU
          } = this.entryMerger.add(this.state.entries, this.state.runs, OU, qU, AU, this.deps.now());
        if (this.setState({
            ...this.state,
            entries: JU,
            runs: WU
          }), lU) {
          var aU;
          const UU = {
            text: qU,
            runId: AU,
            mine: null !== (aU = null === uU || void 0 === uU ? void 0 : uU.mine) && void 0 !== aU && aU
          };
          for (const jU of this.errorListeners) jU(UU)
        }
      }
      addActivity(UU) {
        let {
          load: jU,
          windowMs: eU,
          callbacks: nU
        } = UU;
        if (this.armLeave(), this.followLoad(jU, !1).load !== jU) return;
        const FU = this.deps.now(),
          OU = {
            windowMs: eU,
            callbacks: nU.map((UU => {
              let {
                callback: jU,
                runs: eU,
                recentRuns: nU,
                errors: OU,
                ms: pU,
                lastRanMsAgo: KU
              } = UU;
              return {
                callback: jU,
                runs: eU,
                recentRuns: nU,
                errors: OU,
                ms: pU,
                lastRanAt: null === KU ? null : FU - KU
              }
            })).sort(((UU, jU) => UU.callback.localeCompare(jU.callback)))
          };
        this.setState({
          ...this.state,
          activity: OU
        })
      }
      setState(UU) {
        this.state = UU;
        for (const jU of this.listeners) jU()
      }
    }({
      source: new TU.b,
      onNextLeave: OU.d,
      now: Date.now,
      setTimeout: (UU, jU) => {
        window.setTimeout(UU, jU)
      }
    })
  },
  42708: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU
    });
    var nU = eU(22);
    class FU {
      subscribeChat(UU) {
        return (0, nU.q)("chat", UU)
      }
      subscribeActivity(UU) {
        return (0, nU.q)("worldCodeCallbackActivity", UU)
      }
      subscribeRuns(UU) {
        return (0, nU.q)("codeBlockRun", UU)
      }
    }
  },
  42628: (UU, jU, eU) => {
    eU.d(jU, {
      B: () => HU,
      D: () => oU,
      E: () => NU,
      G: () => AU,
      J: () => rU,
      M: () => SU,
      N: () => cU,
      O: () => ZU,
      e: () => JU,
      i: () => TU,
      l: () => WU,
      n: () => XU,
      q: () => KU,
      t: () => qU,
      w: () => lU,
      y: () => aU
    });
    var nU = eU(4335),
      FU = eU(42622);
    const OU = "bloxd-world-code-directory-sync",
      pU = "handles",
      KU = "[INVALID SCHEMATIC PLACEHOLDER]";

    function TU(UU, jU) {
      return `${UU}::${jU}`
    }
    const wU = new Set(["node_modules", ".git"]);

    function qU() {
      return "undefined" !== typeof window && "function" === typeof window.showDirectoryPicker
    }

    function uU() {
      return new Promise(((UU, jU) => {
        const eU = indexedDB.open(OU, 1);
        eU.onupgradeneeded = () => {
          const UU = eU.result;
          UU.objectStoreNames.contains(pU) || UU.createObjectStore(pU)
        }, eU.onsuccess = () => {
          UU(eU.result)
        }, eU.onerror = () => {
          var UU;
          jU(null !== (UU = eU.error) && void 0 !== UU ? UU : new Error("Failed to open directory sync IndexedDB"))
        }
      }))
    }
    async function AU(UU, jU) {
      const eU = await uU();
      try {
        await new Promise(((nU, FU) => {
          const OU = eU.transaction(pU, "readwrite");
          OU.objectStore(pU).put(jU, UU), OU.oncomplete = () => {
            nU()
          }, OU.onerror = () => {
            var UU;
            FU(null !== (UU = OU.error) && void 0 !== UU ? UU : new Error("Failed to store directory handle"))
          }
        }))
      } finally {
        eU.close()
      }
    }
    async function lU(UU) {
      const jU = await uU();
      try {
        return await new Promise(((eU, nU) => {
          const FU = jU.transaction(pU, "readonly").objectStore(pU).get(UU);
          FU.onsuccess = () => {
            var UU;
            eU(null !== (UU = FU.result) && void 0 !== UU ? UU : null)
          }, FU.onerror = () => {
            var UU;
            nU(null !== (UU = FU.error) && void 0 !== UU ? UU : new Error("Failed to load directory handle"))
          }
        }))
      } finally {
        jU.close()
      }
    }
    async function JU(UU) {
      const jU = await uU();
      try {
        await new Promise(((eU, nU) => {
          const FU = jU.transaction(pU, "readwrite");
          FU.objectStore(pU).delete(UU), FU.oncomplete = () => {
            eU()
          }, FU.onerror = () => {
            var UU;
            nU(null !== (UU = FU.error) && void 0 !== UU ? UU : new Error("Failed to clear directory handle"))
          }
        }))
      } finally {
        jU.close()
      }
    }
    async function WU(UU) {
      const jU = {
        mode: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "readwrite"
      };
      return "granted" === await UU.queryPermission(jU) || "granted" === await UU.requestPermission(jU)
    }
    async function aU(UU) {
      if (!qU()) return null;
      try {
        const jU = await window.showDirectoryPicker({
          mode: "readwrite"
        });
        return await AU(UU, jU), jU
      } catch (jU) {
        if (function(UU) {
            return UU instanceof DOMException && "AbortError" === UU.name
          }(jU)) return null;
        throw jU
      }
    }

    function zU(UU) {
      return UU.startsWith(".") || wU.has(UU)
    }

    function fU(UU) {
      if (!UU) return !0;
      const jU = UU.split("/");
      for (const eU of jU)
        if ("" === eU || "." === eU || ".." === eU) return !1;
      return !0
    }
    async function tU(UU, jU, eU) {
      for await (const [OU, pU] of UU.entries()) {
        if ("directory" === pU.kind) {
          if (zU(OU)) continue;
          const UU = jU ? `${jU}/${OU}` : OU;
          if (!fU(UU)) continue;
          await tU(pU, UU, eU);
          continue
        }
        const UU = jU ? `${jU}/${OU}` : OU;
        if (!(0, nU.s)(UU) && !(0, FU.e)(UU)) continue;
        const KU = await pU.getFile();
        eU[UU] = (0, FU.e)(UU) ? await EU(KU) : await KU.text()
      }
    }
    async function HU(UU) {
      const jU = {};
      return await tU(UU, "", jU), jU
    }

    function DU(UU) {
      return !(!UU || UU !== UU.trim() || UU.startsWith("/") || UU.includes("\\") || UU.includes("\0")) && fU(UU)
    }
    async function RU(UU, jU, eU) {
      const nU = jU.split("/"),
        FU = nU[nU.length - 1];
      let OU = UU;
      for (let pU = 0; pU < nU.length - 1; pU++) OU = await OU.getDirectoryHandle(nU[pU], {
        create: eU
      });
      return {
        dir: OU,
        fileName: FU
      }
    }
    async function LU(UU, jU, eU) {
      if (!DU(jU)) throw new Error(`Refusing to write unsafe path: ${jU}`);
      const {
        dir: nU,
        fileName: FU
      } = await RU(UU, jU, !0), OU = await nU.getFileHandle(FU, {
        create: !0
      }), pU = await OU.createWritable();
      await pU.write(eU), await pU.close()
    }
    async function SU(UU, jU, eU) {
      const nU = await async function(UU, jU) {
        if (!DU(jU)) return null;
        try {
          const {
            dir: eU,
            fileName: nU
          } = await RU(UU, jU, !1), FU = await eU.getFileHandle(nU), OU = await FU.getFile();
          return await OU.text()
        } catch (eU) {
          if (eU instanceof DOMException && ("NotFoundError" === eU.name || "NotAllowedError" === eU.name)) return null;
          throw eU
        }
      }(UU, jU);
      nU !== eU && await LU(UU, jU, eU)
    }
    async function cU(UU, jU, eU) {
      if (!(0, nU.s)(jU) && !(0, FU.e)(jU)) throw new Error(`Refusing to write non-allowlisted path: ${jU}`);
      if ((0, FU.e)(jU)) {
        if (await BU(UU, jU) === KU) throw new Error(`Move the binary schematic ${jU} outside the linked folder before syncing its placeholder`)
      }
      await LU(UU, jU, eU)
    }
    async function NU(UU, jU) {
      if (!DU(jU)) throw new Error(`Refusing to remove unsafe path: ${jU}`);
      try {
        const {
          dir: eU,
          fileName: nU
        } = await RU(UU, jU, !1);
        await eU.removeEntry(nU)
      } catch (eU) {
        if (eU instanceof DOMException && ("NotFoundError" === eU.name || "NotAllowedError" === eU.name)) return;
        throw eU
      }
    }
    async function XU(UU, jU) {
      if (!DU(jU)) return null;
      try {
        const eU = jU.split("/");
        let nU = UU;
        for (const UU of eU) nU = await nU.getDirectoryHandle(UU);
        return nU
      } catch (eU) {
        if (eU instanceof DOMException && ("NotFoundError" === eU.name || "NotAllowedError" === eU.name)) return null;
        throw eU
      }
    }
    async function oU(UU, jU) {
      if ((0, nU.s)(jU) || (0, FU.e)(jU)) {
        if ((0, FU.e)(jU)) {
          if (await BU(UU, jU) === KU) throw new Error(`Refusing to remove a binary schematic: ${jU}`)
        }
        await NU(UU, jU)
      }
    }
    async function EU(UU) {
      if (UU.size > 64) return KU;
      const jU = await UU.text();
      return Array.from(jU).some((UU => {
        const jU = UU.charCodeAt(0);
        return jU < 9 || jU > 13 && jU < 32 || 65533 === jU
      })) ? KU : jU
    }
    async function BU(UU, jU) {
      try {
        const {
          dir: eU,
          fileName: nU
        } = await RU(UU, jU, !1);
        return await EU(await (await eU.getFileHandle(nU)).getFile())
      } catch (eU) {
        if (eU instanceof DOMException && "NotFoundError" === eU.name) return null;
        throw eU
      }
    }
    async function ZU(UU, jU) {
      const eU = await HU(UU);
      for (const nU of Object.keys(eU)) nU in jU || (0, FU.e)(nU) || await oU(UU, nU);
      for (const [OU, pU] of Object.entries(jU))((0, nU.s)(OU) || (0, FU.e)(OU)) && await cU(UU, OU, pU)
    }

    function rU(UU, jU) {
      var eU, nU;
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const OU = null !== (eU = FU.debounceMs) && void 0 !== eU ? eU : 300,
        pU = null !== (nU = FU.pollMs) && void 0 !== nU ? nU : 1e3;
      let KU = !1,
        TU = null,
        wU = null,
        qU = null;
      const uU = () => {
          KU || (TU && clearTimeout(TU), TU = setTimeout((() => {
            TU = null, AU()
          }), OU))
        },
        AU = async () => {
          if (!KU) try {
            if (!await WU(UU, "readwrite")) return;
            const eU = await HU(UU);
            KU || jU(eU)
          } catch (eU) {
            console.error("[WorldCodeDirectorySync] Failed to read watched directory", eU)
          }
        };
      AU();
      const lU = window.FileSystemObserver;
      if (lU) try {
        qU = new lU((() => {
          uU()
        })), qU.observe(UU, {
          recursive: !0
        })
      } catch (JU) {
        console.warn("[WorldCodeDirectorySync] FileSystemObserver unavailable, falling back to polling", JU), qU = null
      }
      return qU || (wU = setInterval((() => {
        uU()
      }), pU)), () => {
        KU = !0, TU && clearTimeout(TU), wU && clearInterval(wU), qU && qU.disconnect()
      }
    }
  },
  42275: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => fU
    });
    var nU = eU(1621),
      FU = eU(70),
      OU = eU(91),
      pU = eU(1527),
      KU = eU(1406),
      TU = eU.n(KU),
      wU = eU(2427),
      qU = eU(1899),
      uU = eU(1637),
      AU = eU(2004),
      lU = eU(2332),
      JU = eU(1995),
      WU = eU(1972),
      aU = eU(1435);
    const zU = 14;

    function fU(UU) {
      let {
        className: jU,
        triggerElementRef: eU,
        options: KU
      } = UU;
      const {
        t: fU
      } = (0, pU.P)(), [tU, HU] = (0, FU.useState)(!1), [DU, RU] = (0, FU.useState)({
        x: 0,
        y: 0
      }), LU = (0, FU.useRef)(null);
      (0, FU.useEffect)((() => {
        let UU = null;
        const jU = jU => {
            UU = {
              x: jU.clientX,
              y: jU.clientY
            }
          },
          nU = jU => {
            if (null === UU || !(0, JU.d)(UU, jU)) return;
            UU = null;
            const eU = zU * (0, wU.getRemInPx)();
            RU({
              x: Math.min(jU.clientX, window.innerWidth - eU - 5),
              y: jU.clientY
            }), HU((UU => !UU))
          },
          FU = UU => {
            var jU;
            null !== (jU = LU.current) && void 0 !== jU && jU.contains(UU.relatedTarget) || HU(!1)
          },
          OU = eU.current;
        return OU.addEventListener("pointerdown", jU), OU.addEventListener("pointerup", nU), OU.addEventListener("mouseleave", FU), () => {
          OU.removeEventListener("pointerdown", jU), OU.removeEventListener("pointerup", nU), OU.removeEventListener("mouseleave", FU)
        }
      }), [eU]), (0, FU.useEffect)((() => {
        if (tU) return (0, lU.c)("pointerdown", (UU => {
          !LU.current || LU.current.contains(UU.target) || eU.current.contains(UU.target) || HU(!1)
        }))
      }), [tU, eU]), (0, FU.useLayoutEffect)((() => {
        if (!tU || !LU.current) return;
        const UU = LU.current.getBoundingClientRect().height,
          jU = Math.max(5, window.innerHeight - UU - 5);
        DU.y > jU && RU({
          x: DU.x,
          y: jU
        })
      }), [tU, DU]), (0, uU.r)("popup", LU, (() => {
        HU(!1)
      }), tU);
      const SU = KU.filter((UU => !1 !== UU.show));
      return tU && 0 !== SU.length ? (0, OU.createPortal)((0, aU.jsx)(nU.c, {
        level: 3,
        surface: "raised",
        ref: LU,
        className: TU()("FloatingActions", {
          [jU]: jU
        }),
        style: {
          width: `${zU}rem`,
          top: DU.y,
          left: DU.x
        },
        children: SU.map((UU => {
          let {
            icon: jU,
            text: eU,
            onPointerDown: nU,
            analyticsClick: FU
          } = UU;
          return (0, aU.jsxs)("div", {
            className: "FloatingAction",
            "data-pad-focusable": !0,
            onPointerUp: UU => {
              void 0 !== FU && (0, AU.reportAnalyticsClick)(FU), nU(UU), HU(!1), UU.stopPropagation()
            },
            children: [(0, aU.jsx)(qU.c, {
              name: jU
            }), (0, aU.jsx)("div", {
              children: fU(eU)
            })]
          }, eU)
        }))
      }), (0, WU.e)()) : null
    }
  },
  42278: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => uU
    });
    var nU = eU(2719),
      FU = eU(4364),
      OU = eU(42284),
      pU = eU(42292);
    const KU = {
      kick: "lobbyManageEntry:kicked",
      ban: "lobbyManageEntry:banned",
      unban: "lobbyManageEntry:unbanned"
    };

    function TU(UU, jU) {
      return async () => function(UU, jU, eU) {
        return null === jU ? {
          message: {
            key: "lobbyManageEntry:noAnswer"
          },
          next: null
        } : jU.ok ? {
          message: {
            key: KU[UU.type]
          },
          next: eU
        } : {
          message: {
            fromServer: jU.message
          },
          next: null
        }
      }(UU, await (0, OU.f)(UU), jU())
    }

    function wU(UU) {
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
        run: TU({
          type: "ban",
          name: UU
        }, (() => function(UU) {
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
            run: TU({
              type: "unban",
              name: UU
            }, (() => null))
          }
        }(UU)))
      }
    }

    function qU(UU, jU) {
      if (null === UU) return [];
      const eU = [],
        nU = function(UU, jU) {
          var eU, nU;
          return null !== (eU = null !== (nU = UU.here.find((UU => UU.name === jU))) && void 0 !== nU ? nU : UU.away.find((UU => UU.name === jU))) && void 0 !== eU ? eU : null
        }(UU, jU);
      var OU, KU;
      null !== nU && void 0 !== nU && nU.can.kick && eU.push((OU = jU, KU = nU.can.ban, {
        kind: "act",
        icon: "person-falling-burst",
        text: "lobbyManageEntry:kick",
        destructive: !1,
        confirm: null,
        analyticsClick: {
          id: "lobby_manage.kick",
          value: "profile_card"
        },
        run: TU({
          type: "kick",
          name: OU
        }, (() => KU ? wU(OU) : null))
      })), null !== nU && void 0 !== nU && nU.can.ban && eU.push(wU(jU));
      const qU = null !== nU && (0, pU.i)(nU).length > 0;
      let uU = "lobbyManageEntry:manageLobby";
      return qU && (uU = "none" === nU.role ? "lobbyManageEntry:giveRole" : "lobbyManageEntry:changeRole"), eU.push({
        kind: "leave",
        icon: "users-gear",
        text: uU,
        destructive: !1,
        onClick: () => {
          (0, FU.i)({
            page: "players",
            focusName: jU,
            source: qU ? "profile_card_role" : "profile_card"
          })
        }
      }), eU
    }

    function uU(UU) {
      var jU;
      return qU(null !== (jU = nU.e.get("lobbyManage")) && void 0 !== jU ? jU : null, UU)
    }
  },
  42284: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => qU,
      f: () => TU
    });
    var nU = eU(2004),
      FU = eU(2719),
      OU = eU(2690);
    const pU = 1e4;
    let KU = 0;

    function TU(UU) {
      const jU = ++KU;
      return new Promise((eU => {
        const KU = jU => {
            TU(), clearTimeout(wU), !1 === (null === jU || void 0 === jU ? void 0 : jU.ok) && (0, nU.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: UU.type
            }), eU(jU)
          },
          TU = FU.e.subscribe("lobbyManage", (UU => {
            const eU = function(UU, jU) {
              var eU;
              return null !== (eU = null === UU || void 0 === UU ? void 0 : UU.results.find((UU => UU.requestId === jU))) && void 0 !== eU ? eU : null
            }(UU, jU);
            null !== eU && KU(eU)
          })),
          wU = setTimeout((() => {
            KU(null)
          }), pU);
        OU.gameBridge.send("lobbyManage", {
          ...UU,
          requestId: jU
        })
      }))
    }
    const wU = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class qU {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TU;
        this.onChange = UU, this.sendAction = jU, this.pending = new Map, this.statuses = new Map
      }
      send(UU, jU, eU) {
        var nU;
        return this.statuses.delete(jU), this.pending.set(jU, (null !== (nU = this.pending.get(jU)) && void 0 !== nU ? nU : 0) + 1), this.sendAction(UU).then((UU => {
          var nU;
          const FU = null !== UU && void 0 !== UU ? UU : {
              requestId: -1,
              ok: !1,
              message: wU
            },
            OU = (null !== (nU = this.pending.get(jU)) && void 0 !== nU ? nU : 1) - 1;
          OU > 0 ? this.pending.set(jU, OU) : this.pending.delete(jU);
          const pU = !FU.ok || FU.message.length > 0 ? FU.message : null === eU ? null : [eU];
          return null !== pU && this.statuses.set(jU, {
            ok: FU.ok,
            text: pU,
            until: Date.now() + 4e3
          }), this.onChange(), FU
        }))
      }
      show(UU, jU) {
        this.statuses.set(UU, {
          ...jU,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(UU) {
        for (const [jU, eU] of this.statuses) eU.until <= UU && this.statuses.delete(jU)
      }
      nextDeadline() {
        let UU = null;
        for (const eU of this.statuses.values()) {
          var jU;
          UU = Math.min(null !== (jU = UU) && void 0 !== jU ? jU : 1 / 0, eU.until)
        }
        return UU
      }
      statusOf(UU, jU) {
        const eU = this.statuses.get(UU);
        return !eU || eU.until <= jU ? null : {
          ok: eU.ok,
          text: eU.text
        }
      }
      isPending(UU) {
        return this.pending.has(UU)
      }
    }
  },
  42292: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => KU,
      f: () => uU,
      g: () => qU,
      i: () => wU,
      j: () => pU,
      n: () => nU,
      p: () => OU
    });
    const nU = 2;

    function FU(UU, jU, eU) {
      const nU = UU.filter((UU => UU.name !== jU)),
        FU = nU.filter((UU => "none" === UU.role)).sort(((UU, jU) => jU.at - UU.at)),
        OU = nU.filter((UU => "none" !== UU.role)).sort(((UU, jU) => eU.indexOf(UU.role) - eU.indexOf(jU.role) || jU.at - UU.at));
      return [...UU.some((UU => UU.name === jU)) && null !== jU ? [jU] : [], ...[...FU, ...OU].map((UU => UU.name))]
    }

    function OU(UU, jU) {
      const eU = UU.banned.map((UU => UU.name)),
        nU = new Set(eU);
      return {
        here: FU(UU.here, jU, UU.roles.map((UU => UU.role))),
        away: UU.away.filter((UU => !nU.has(UU.name))).map((UU => UU.name)),
        banned: eU
      }
    }

    function pU(UU, jU, eU) {
      const nU = new Set([...UU.here, ...UU.away, ...UU.banned]),
        FU = OU(jU, eU),
        pU = jU => {
          const eU = FU[jU].filter((UU => !nU.has(UU)));
          for (const UU of eU) nU.add(UU);
          return [...UU[jU], ...eU]
        };
      return {
        here: pU("here"),
        away: pU("away"),
        banned: pU("banned")
      }
    }

    function KU(UU, jU) {
      const eU = UU.here.find((UU => UU.name === jU));
      if (eU) return {
        section: "here",
        player: eU
      };
      const nU = UU.banned.find((UU => UU.name === jU));
      if (nU) return {
        section: "banned",
        bannedAt: nU.at
      };
      const FU = UU.away.find((UU => UU.name === jU));
      return FU ? {
        section: "away",
        player: FU
      } : {
        section: "gone"
      }
    }
    const TU = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function wU(UU) {
      const jU = UU.can.roles.filter((jU => "none" !== jU || "none" !== UU.role));
      return jU.some((jU => jU !== UU.role)) ? jU : []
    }

    function qU(UU, jU) {
      if ("banned" === UU.section) return {
        ...TU,
        unban: !0
      };
      if ("gone" === UU.section) return TU;
      const {
        player: eU
      } = UU, nU = "here" === UU.section, FU = wU(eU), OU = nU && jU && null !== eU.gamemode && eU.can.gamemode;
      return {
        gamemode: OU,
        roles: FU,
        fixedRole: 0 !== FU.length || "none" === eU.role && !OU ? null : eU.role,
        kick: nU && eU.can.kick,
        ban: eU.can.ban,
        unban: !1
      }
    }

    function uU(UU, jU) {
      return UU.here.filter((UU => UU.name !== jU && "none" === UU.role && UU.can.kick)).length
    }
  },
  42635: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU,
      f: () => KU
    });
    var nU = eU(70),
      FU = eU(4340),
      OU = eU(42284);

    function pU() {
      const UU = (0, FU.h)("lobbyManage"),
        [jU, eU] = (0, nU.useReducer)((UU => UU + 1), 0),
        [pU] = (0, nU.useState)((() => new OU.c(eU)));
      return (0, nU.useEffect)((() => {
        const UU = pU.nextDeadline();
        if (null === UU) return;
        const jU = setTimeout((() => {
          pU.expire(Date.now()), eU()
        }), Math.max(0, UU - Date.now()));
        return () => {
          clearTimeout(jU)
        }
      })), (0, nU.useMemo)((() => null === UU ? null : {
        state: UU,
        send: (UU, jU, nU) => {
          const FU = pU.send(UU, jU, null !== nU && void 0 !== nU ? nU : null);
          return eU(), FU
        },
        statusOf: UU => pU.statusOf(UU, Date.now()),
        showStatus: (UU, jU) => {
          pU.show(UU, jU)
        },
        isPending: UU => pU.isPending(UU)
      }), [UU, jU, pU])
    }

    function KU() {
      const [UU, jU] = (0, nU.useState)(new Map);
      return {
        get: jU => UU.get(jU),
        hold: (0, nU.useCallback)(((UU, eU, nU) => {
          jU((jU => new Map(jU).set(UU, eU))), nU.then((() => {
            jU((jU => {
              const eU = new Map(jU);
              return eU.delete(UU), eU
            }))
          }))
        }), [])
      }
    }
  },
  38819: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => AU,
      f: () => JU
    });
    var nU = eU(70),
      FU = eU(1853),
      OU = eU(1527),
      pU = eU(1985),
      KU = eU(6668),
      TU = eU(8131),
      wU = eU(1621),
      qU = eU(1662),
      uU = eU(1435);

    function AU(UU) {
      let {
        loading: jU,
        schematics: eU,
        onSchematicPicked: nU,
        selectedSchematicIdList: FU = [],
        disableAutoExport: TU
      } = UU;
      const {
        t: wU
      } = (0, OU.P)();
      return (0, uU.jsxs)("div", {
        className: "SchematicList",
        children: [jU && (0, uU.jsx)(pU.e, {}), !jU && 0 === eU.length && (0, uU.jsx)("div", {
          className: "NoSchematicsText",
          children: wU("worldBuilder:noSavedSchematic")
        }), !jU && eU.map((UU => (0, uU.jsx)(KU.e, {
          source: {
            type: "schematic",
            schematic: UU
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            nU(UU)
          },
          isSelected: FU.includes(UU.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: UU.isAutoExported && TU,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, UU.schematicId)))]
      })
    }

    function lU(UU) {
      let {
        ownedSchematics: jU,
        currentWorldSchematicId: eU,
        onClose: FU
      } = UU;
      const {
        t: pU
      } = (0, OU.P)(), [KU, lU] = (0, nU.useState)(null);
      return (0, uU.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === KU && (0, uU.jsxs)(uU.Fragment, {
          children: [(0, uU.jsx)(qU.c, {
            role: "heading",
            "aria-level": 1,
            children: pU("worldBuilder:schematicList")
          }), (0, uU.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, uU.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: pU("worldBuilder:clickSchematicForOptions")
            }), (0, uU.jsx)(wU.c, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, uU.jsx)(AU, {
                loading: !1,
                schematics: jU,
                onSchematicPicked: UU => {
                  lU(UU)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== KU && (0, uU.jsx)(TU.j, {
          schematic: KU,
          inSourceWorld: KU.schematicId === eU,
          onSchematicUpdate: UU => {
            lU(UU)
          },
          onClose: () => {
            lU(null), FU()
          }
        })]
      })
    }

    function JU(UU) {
      let {
        ownedSchematics: jU,
        currentWorldSchematicId: eU,
        onClose: nU
      } = UU;
      FU.NotificationProvider.showCustomPopup({
        body: UU => (0, uU.jsx)(lU, {
          ownedSchematics: jU,
          currentWorldSchematicId: eU,
          onClose: UU
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: nU,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  39120: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => SU,
      g: () => RU,
      j: () => LU,
      k: () => JU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(70),
      pU = eU(91),
      KU = eU(1868),
      TU = eU(1979),
      wU = eU(1863),
      qU = eU(1637),
      uU = eU(1527),
      AU = eU(39122),
      lU = eU(1435);

    function JU(UU) {
      const [jU, eU] = (0, OU.useState)((() => (0, AU.m)(UU)));
      return (0, OU.useEffect)((() => (eU((0, AU.m)(UU)), (0, AU.I)((() => {
        eU((0, AU.m)(UU))
      })))), [UU]), jU
    }

    function WU(UU, jU) {
      "function" === typeof UU ? UU(jU) : UU && (UU.current = jU)
    }

    function aU(UU) {
      let {
        tutorial: jU,
        step: eU,
        enabled: nU = !0
      } = UU;
      const FU = JU(jU);
      return nU && FU === eU
    }

    function zU(UU, jU) {
      const eU = (0, AU.n)(UU),
        nU = eU.indexOf(jU);
      return !eU.slice(nU + 1).some((jU => (0, AU.v)(UU, jU)))
    }

    function fU(UU, jU, eU, nU) {
      let {
        tutorial: FU,
        step: OU,
        waitForClick: pU = !1,
        onPrevious: KU
      } = UU;
      const TU = jU && (0, AU.s)(FU, OU),
        wU = jU && !zU(FU, OU),
        uU = pU ? nU : eU;
      let lU = null;
      TU ? lU = () => {
        null === KU || void 0 === KU || KU(), (0, AU.q)(FU, OU)
      } : wU && (lU = () => {
        (0, AU.j)(FU)
      }), (0, qU.r)("popup", null !== uU && void 0 !== uU ? uU : eU, lU, jU && null !== uU, null, TU ? void 0 : "controller:menusSkipTutorial")
    }

    function tU(UU) {
      let {
        tutorial: jU,
        step: eU,
        text: nU,
        waitForClick: FU = !1,
        onPrevious: OU
      } = UU;
      const {
        t: pU
      } = (0, uU.P)(), KU = zU(jU, eU);
      return (0, lU.jsxs)(lU.Fragment, {
        children: [(0, lU.jsx)("div", {
          className: "TutorialStepText",
          children: nU
        }), (0, lU.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, AU.s)(jU, eU) && (0, lU.jsx)(TU.i, {
            className: "TutorialStepButton",
            onClick: () => {
              null === OU || void 0 === OU || OU(), (0, AU.q)(jU, eU)
            },
            children: pU("tutorial:back")
          }), !FU && (0, lU.jsx)(TU.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, AU.c)(eU)
            },
            padDefaultFocus: !0,
            children: pU(KU ? "tutorial:done" : "tutorial:next")
          }), !KU && (0, lU.jsx)(TU.i, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, AU.j)(jU)
            },
            children: pU("tutorial:skip")
          })]
        })]
      })
    }
    const HU = 6;

    function DU(UU) {
      let {
        rect: jU,
        margin: eU
      } = UU;
      const nU = Math.max(0, jU.top - eU),
        FU = jU.bottom + eU,
        OU = Math.max(0, jU.left - eU),
        pU = jU.right + eU;
      return (0, lU.jsxs)(lU.Fragment, {
        children: [(0, lU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: nU
          }
        }), (0, lU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: FU,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, lU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: nU,
            left: 0,
            width: OU,
            height: FU - nU
          }
        }), (0, lU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: nU,
            left: pU,
            right: 0,
            height: FU - nU
          }
        })]
      })
    }

    function RU(UU) {
      let {
        target: jU,
        placement: eU,
        boxRef: nU,
        className: TU,
        spotlight: qU = !0,
        spotlightMargin: uU = HU,
        children: AU
      } = UU;
      const {
        getArrowProps: JU,
        getTooltipProps: WU,
        setTooltipRef: aU,
        setTriggerRef: zU,
        update: fU
      } = (0, KU.b)({
        placement: eU,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, uU]
      });
      (0, OU.useLayoutEffect)((() => {
        zU(jU)
      }), [jU, zU]);
      const tU = function(UU, jU) {
        const [eU, nU] = (0, OU.useState)(null);
        return (0, OU.useEffect)((() => {
          if (!jU || !UU) return void nU(null);
          let eU = 0,
            FU = null;
          const OU = () => {
            const jU = UU.getBoundingClientRect();
            FU && jU.left === FU.left && jU.top === FU.top && jU.width === FU.width && jU.height === FU.height || (FU = jU, nU(jU)), eU = requestAnimationFrame(OU)
          };
          return OU(), () => {
            cancelAnimationFrame(eU)
          }
        }), [UU, jU]), eU
      }(jU, qU);
      (0, OU.useEffect)((() => {
        null === fU || void 0 === fU || fU()
      }), [tU, fU]), (0, OU.useEffect)((() => {
        if (qU || !jU || !fU) return;
        const UU = new ResizeObserver((() => {
          fU()
        }));
        return UU.observe(jU), jU.parentElement && UU.observe(jU.parentElement), () => {
          UU.disconnect()
        }
      }), [jU, qU, fU]), (0, OU.useEffect)((() => {
        qU && (null === jU || void 0 === jU || jU.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [jU, qU]);
      const RU = (0, OU.useCallback)((UU => {
        aU(UU), nU && (nU.current = UU)
      }), [aU, nU]);
      return (0, pU.createPortal)((0, lU.jsxs)(lU.Fragment, {
        children: [tU && (0, lU.jsx)(DU, {
          rect: tU,
          margin: uU
        }), (0, lU.jsxs)("div", {
          ref: RU,
          ...WU({
            className: FU()("tooltip-container SmallTextLight TutorialStep", TU)
          }),
          children: [AU, (0, lU.jsx)("div", {
            ...JU({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, wU.j)())
    }
    const LU = (0, OU.forwardRef)((function(UU, jU) {
      let {
        placement: eU = "right",
        children: nU,
        ...FU
      } = UU;
      const pU = aU(FU),
        KU = (0, OU.useRef)(null),
        TU = (0, OU.useRef)(null);
      fU(FU, pU, KU, TU);
      const [wU, qU] = (0, OU.useState)(null), uU = nU.ref, AU = (0, OU.useCallback)((UU => {
        TU.current = UU, qU(UU), WU(jU, UU), WU(uU, UU)
      }), [jU, uU]);
      return (0, lU.jsxs)(lU.Fragment, {
        children: [(0, OU.cloneElement)(nU, {
          ref: AU
        }), pU && (0, lU.jsx)(RU, {
          target: wU,
          placement: eU,
          boxRef: KU,
          children: (0, lU.jsx)(tU, {
            ...FU
          })
        })]
      })
    }));

    function SU(UU) {
      const jU = aU(UU),
        eU = (0, OU.useRef)(null);
      return fU(UU, jU, eU, null), jU ? (0, pU.createPortal)((0, lU.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, lU.jsx)("div", {
          ref: eU,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, lU.jsx)(tU, {
            ...UU
          })
        })
      }), (0, wU.j)()) : null
    }
  },
  42598: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => pU
    });
    var nU = eU(2723),
      FU = eU(2719),
      OU = eU(2690);

    function pU() {
      var UU, jU;
      const eU = null === (UU = FU.e.get("shopInfo")) || void 0 === UU || null === (jU = UU[nU.p]) || void 0 === jU ? void 0 : jU.items[nU.t];
      !eU || eU.hidden ? OU.gameBridge.send("sendChatMessage", {
        DK: "//export",
        channelName: null
      }) : OU.gameBridge.send("buyShopItem", {
        categoryKey: nU.p,
        itemKey: nU.t,
        userInput: ""
      })
    }
  },
  39122: (UU, jU, eU) => {
    eU.d(jU, {
      C: () => GU,
      G: () => hU,
      H: () => YU,
      I: () => VU,
      b: () => TU,
      c: () => oU,
      f: () => KU,
      j: () => rU,
      m: () => NU,
      n: () => RU,
      q: () => ZU,
      s: () => BU,
      v: () => cU,
      z: () => IU
    });
    var nU = eU(32);
    const FU = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      OU = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      pU = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      KU = OU.filter((UU => "docsButton" !== UU)),
      TU = pU.filter((UU => "aiHelperButton" !== UU)),
      wU = "codeEditorTutorials",
      qU = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      uU = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let AU = null,
      lU = null;
    const JU = new Set,
      WU = new Set;
    let aU = null;
    const zU = new Set,
      fU = new Set;

    function tU() {
      fU.forEach((UU => {
        UU()
      }))
    }

    function HU() {
      if (!AU) {
        const UU = nU.g.getItem(wU);
        AU = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof UU && null !== UU ? UU : {}
        }
      }
      return AU
    }

    function DU(UU) {
      const jU = HU();
      jU[UU] || (AU = {
        ...jU,
        [UU]: !0
      }, nU.g.setItem(wU, AU))
    }

    function RU(UU) {
      return "docsOverview" === UU ? OU : "aiHelperOverview" === UU ? pU : lU ? FU[lU] : []
    }

    function LU(UU) {
      return ("worldCodeButton" !== UU || !HU().worldCodeIntroShown) && !zU.has(UU)
    }

    function SU(UU) {
      var jU;
      return (null === (jU = aU) || void 0 === jU ? void 0 : jU.name) === UU ? aU.stepsDone : JU
    }

    function cU(UU, jU) {
      if (! function(UU) {
          return aU ? aU.name === UU : "welcome" === UU
        }(UU) || !LU(jU) || SU(UU).has(jU)) return !1;
      if (aU) return !0;
      const eU = qU[jU];
      return eU ? !HU()[eU] || WU.has(jU) : !HU()[uU[UU]]
    }

    function NU(UU) {
      var jU;
      return null !== (jU = RU(UU).find((jU => cU(UU, jU)))) && void 0 !== jU ? jU : null
    }

    function XU(UU) {
      var jU;
      DU(uU[UU]), (null === (jU = aU) || void 0 === jU ? void 0 : jU.name) === UU && (aU = null)
    }

    function oU(UU) {
      const jU = (aU ? [aU.name] : ["welcome", "docsOverview"]).find((jU => NU(jU) === UU));
      if (!jU) return;
      SU(jU).add(UU);
      const eU = qU[UU];
      eU && (DU(eU), aU || WU.add(UU)), null === NU(jU) && XU(jU), tU()
    }

    function EU(UU, jU) {
      const eU = RU(UU),
        nU = SU(UU);
      for (let FU = eU.indexOf(jU) - 1; FU >= 0; FU--)
        if (nU.has(eU[FU]) && LU(eU[FU])) return eU[FU];
      return null
    }

    function BU(UU, jU) {
      return null !== EU(UU, jU)
    }

    function ZU(UU, jU) {
      const eU = EU(UU, jU);
      eU && (SU(UU).delete(eU), tU())
    }

    function rU(UU) {
      XU(UU), "welcome" === UU && RU("welcome").forEach((UU => {
        const jU = qU[UU];
        jU && DU(jU)
      })), tU()
    }

    function YU(UU) {
      aU = {
        name: UU,
        stepsDone: new Set
      }, tU()
    }

    function IU() {
      (aU || 0 !== JU.size || 0 !== WU.size) && (aU = null, JU.clear(), WU.clear(), tU())
    }

    function GU(UU, jU) {
      const eU = jU ? UU : lU === UU ? null : lU;
      eU !== lU && (lU = eU, tU())
    }

    function hU(UU, jU) {
      zU.has(UU) === jU && (jU ? zU.delete(UU) : zU.add(UU), tU())
    }

    function VU(UU) {
      return fU.add(UU), () => {
        fU.delete(UU)
      }
    }
  },
  41751: (UU, jU, eU) => {
    eU.d(jU, {
      B: () => qU,
      D: () => uU,
      H: () => tU,
      L: () => zU,
      P: () => fU,
      Q: () => DU,
      d: () => FU,
      e: () => JU,
      i: () => pU,
      l: () => WU,
      o: () => HU,
      s: () => AU,
      w: () => RU,
      x: () => OU
    });
    var nU = eU(2641);
    const FU = [{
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

    function OU(UU) {
      return (0, nU.k)(UU.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function pU(UU, jU) {
      const {
        numLines: eU,
        charsPerLine: nU
      } = FU[jU];
      return LU(UU, eU, nU, !1)
    }
    const KU = 7 / 8,
      TU = .25,
      wU = 8;

    function qU(UU, jU) {
      return {
        width: Math.min(UU, wU) - 2 * TU,
        height: Math.min(jU, wU) - 2 * TU
      }
    }

    function uU(UU, jU, eU) {
      const nU = qU(UU, jU),
        {
          numLines: OU,
          charsPerLine: pU
        } = FU[eU];
      return {
        numLines: Math.max(1, Math.floor(OU / KU * nU.height)),
        charsPerLine: Math.max(1, Math.floor(pU * nU.width))
      }
    }

    function AU(UU, jU, eU, nU) {
      const {
        numLines: FU,
        charsPerLine: OU
      } = uU(eU, nU, jU);
      return LU(UU, FU, OU, !1)
    }
    const lU = Math.max(...FU.map(((UU, jU) => {
        const {
          numLines: eU,
          charsPerLine: nU
        } = uU(wU, wU, jU);
        return eU * (3 * nU + 1)
      }))),
      JU = (Math.max(17e3, lU + 1e3), 32e3);

    function WU(UU) {
      return UU.slice(0, JU)
    }
    const aU = 512e3,
      zU = 64,
      fU = aU;

    function tU(UU) {
      const jU = Math.max(0, fU - UU);
      return Math.min(aU, jU)
    }

    function HU(UU, jU) {
      return UU.slice(0, tU(jU))
    }
    const DU = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      Hp: {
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

    function RU(UU, jU) {
      const {
        numLines: eU,
        charsPerLine: nU
      } = DU[jU];
      return LU(UU, eU, nU, !1)
    }

    function LU(UU, jU, eU, nU, FU) {
      (FU || nU) && (UU = UU.slice(0, null !== FU && void 0 !== FU ? FU : jU * eU));
      const OU = UU.split("\n");
      if (OU.length > jU && OU.splice(jU, OU.length - jU), !nU)
        for (let pU = 0; pU < OU.length; pU++) {
          const UU = OU[pU];
          UU.length > eU && (OU[pU] = UU.substring(0, eU), OU.length < jU && OU.splice(pU + 1, 0, UU.substring(eU)))
        }
      return OU.join("\n")
    }
  },
  42672: (UU, jU, eU) => {
    function nU(UU, jU) {
      return null === UU || null === jU ? UU === jU : UU[0] === jU[0] && UU[1] === jU[1] && UU[2] === jU[2]
    }

    function FU(UU) {
      return [UU[0] + .5, UU[1] + .5, UU[2] + .5]
    }
    eU.d(jU, {
      c: () => FU,
      e: () => nU
    })
  },
  42601: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => TU,
      d: () => KU
    });
    const nU = {
        files: {
          "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
          "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
        },
        dependencies: [],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  debugLog: () => debugLog\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:debugLog.ts\nfunction debugLog(message) {\n  console.log(`[debug] ${message}`);\n}\n\n// world-code-plugin:index.ts\nonPlayerJoin = (player) => {\n  api.log(`Player ${player} joined - Love from Debug Plugin!`);\n};\n',
        types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
      },
      FU = {
        files: {
          "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\n\nexport type DialogueOpts = {\n\t/** Shown above the line, such as a name. */\n\tspeakerName?: string | CustomTextStyling\n\t/** A preset such as "regular" or "gruff", or every synth parameter. Omit for a silent line. */\n\tvoice?: SpeechVoice\n\t/** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n\tdurationMs?: number\n}\n\nconst hideTimeouts: Record<PlayerId, TimeoutId> = {}\n\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item\'s icon inline\n * @param opts - The speaker\'s name, the voice that reads it out, and how long it stays up\n */\nexport function sayDialogue(playerId: PlayerId, text: DialogueText, opts: DialogueOpts = {}) {\n\tif (hideTimeouts[playerId] !== undefined) {\n\t\tclearTimeout(hideTimeouts[playerId])\n\t\t// Cleared first, so a line said again replays rather than matching the value already set\n\t\tapi.setClientOption(playerId, "dialogue", null)\n\t}\n\tapi.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice })\n\thideTimeouts[playerId] = setTimeout(\n\t\t() => {\n\t\t\tclearDialogue(playerId)\n\t\t},\n\t\topts.durationMs ?? DEFAULT_DURATION_MS,\n\t\tplayerId,\n\t)\n}\n\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\nexport function clearDialogue(playerId: PlayerId) {\n\tif (hideTimeouts[playerId] === undefined) {\n\t\treturn\n\t}\n\tclearTimeout(hideTimeouts[playerId])\n\tdelete hideTimeouts[playerId]\n\tapi.setClientOption(playerId, "dialogue", null)\n}\n\nonPlayerLeave = (playerId: PlayerId) => {\n\tdelete hideTimeouts[playerId]\n}\n'
        },
        dependencies: ["helpers"],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  clearDialogue: () => clearDialogue,\n  sayDialogue: () => sayDialogue\n});\nmodule.exports = __toCommonJS(index_exports);\nvar import_helpers = require("@plugins/helpers");\nvar DEFAULT_DURATION_MS = 6e3;\nvar hideTimeouts = {};\nfunction sayDialogue(playerId, text, opts = {}) {\n  if (hideTimeouts[playerId] !== void 0) {\n    (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n    api.setClientOption(playerId, "dialogue", null);\n  }\n  api.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice });\n  hideTimeouts[playerId] = (0, import_helpers.setTimeout)(\n    () => {\n      clearDialogue(playerId);\n    },\n    opts.durationMs ?? DEFAULT_DURATION_MS,\n    playerId\n  );\n}\nfunction clearDialogue(playerId) {\n  if (hideTimeouts[playerId] === void 0) {\n    return;\n  }\n  (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n  delete hideTimeouts[playerId];\n  api.setClientOption(playerId, "dialogue", null);\n}\nonPlayerLeave = (playerId) => {\n  delete hideTimeouts[playerId];\n};\n',
        types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every synth parameter. Omit for a silent line. */\n    voice?: SpeechVoice;\n    /** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n    durationMs?: number;\n};\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item's icon inline\n * @param opts - The speaker's name, the voice that reads it out, and how long it stays up\n */\ndeclare function sayDialogue(playerId: PlayerId, text: DialogueText, opts?: DialogueOpts): void;\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\ndeclare function clearDialogue(playerId: PlayerId): void;\n\nexport { clearDialogue, sayDialogue };\nexport type { DialogueOpts };\n"
      },
      OU = {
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
      pU = {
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
      KU = {
        debug: {
          name: "debug",
          specifier: "@plugins/debug",
          sourceVfsPath: "/node_modules/@plugins/debug/index.ts",
          typesVfsPath: "/node_modules/@plugins/debug/index.d.ts",
          files: nU.files,
          dependencies: nU.dependencies,
          bundledSource: nU.bundledSource,
          types: nU.types
        },
        dialogue: {
          name: "dialogue",
          specifier: "@plugins/dialogue",
          sourceVfsPath: "/node_modules/@plugins/dialogue/index.ts",
          typesVfsPath: "/node_modules/@plugins/dialogue/index.d.ts",
          files: FU.files,
          dependencies: FU.dependencies,
          bundledSource: FU.bundledSource,
          types: FU.types
        },
        helpers: {
          name: "helpers",
          specifier: "@plugins/helpers",
          sourceVfsPath: "/node_modules/@plugins/helpers/index.ts",
          typesVfsPath: "/node_modules/@plugins/helpers/index.d.ts",
          files: OU.files,
          dependencies: OU.dependencies,
          bundledSource: OU.bundledSource,
          types: OU.types
        },
        sessionBasedGame: {
          name: "sessionBasedGame",
          specifier: "@plugins/sessionBasedGame",
          sourceVfsPath: "/node_modules/@plugins/sessionBasedGame/index.ts",
          typesVfsPath: "/node_modules/@plugins/sessionBasedGame/index.d.ts",
          files: pU.files,
          dependencies: pU.dependencies,
          bundledSource: pU.bundledSource,
          types: pU.types
        }
      };

    function TU(UU) {
      const jU = [],
        eU = new Set,
        nU = UU => {
          if (eU.has(UU)) return;
          const FU = KU[UU];
          if (FU) {
            eU.add(UU);
            for (const UU of FU.dependencies) nU(UU);
            jU.push(UU)
          }
        };
      for (const FU of UU) nU(FU);
      return jU
    }
  },
  42618: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => TU,
      h: () => KU,
      k: () => pU,
      l: () => OU,
      n: () => wU,
      q: () => qU,
      s: () => JU,
      t: () => lU,
      x: () => AU
    });
    var nU = eU(811);
    const FU = ["quickjs", "ses"];

    function OU(UU) {
      return FU.includes(UU)
    }

    function pU(UU) {
      return UU === nU.f || UU === nU.i
    }

    function KU(UU, jU) {
      return UU === nU.f && jU === nU.i || UU === nU.i && jU === nU.f
    }

    function TU(UU) {
      const jU = nU.i in UU,
        eU = nU.f in UU;
      return jU && eU ? null : jU ? nU.i : eU ? nU.f : null
    }

    function wU(UU, jU, eU) {
      const nU = `${jU}/`;
      return UU.filter((UU => UU.startsWith(nU))).map((UU => [UU, `${eU}/${UU.slice(nU.length)}`]))
    }

    function qU(UU, jU) {
      let eU = 0;
      for (const [nU, FU] of Object.entries(UU)) nU !== jU && (eU += FU.length);
      return eU
    }
    const uU = "@plugins/";

    function AU(UU) {
      return `${uU}${UU}`
    }

    function lU(UU, jU) {
      return `/node_modules/@plugins/${UU}/${jU}`
    }

    function JU(UU) {
      if (!UU.startsWith(uU)) return null;
      const jU = UU.slice(uU.length);
      return function(UU) {
        return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(UU)
      }(jU) ? jU : null
    }
  },
  42622: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => KU,
      f: () => FU,
      g: () => pU,
      j: () => TU,
      k: () => OU
    });
    var nU = eU(4335);
    const FU = 5,
      OU = "[SCHEMATIC]",
      pU = 1024e4;

    function KU(UU) {
      return UU.endsWith(".bloxdschem") && (0, nU.s)(UU.slice(0, -11) + ".ts") && UU.length <= 64
    }

    function TU(UU) {
      return Object.fromEntries(Object.keys(UU).map((UU => [UU, OU])))
    }
  },
  42295: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);