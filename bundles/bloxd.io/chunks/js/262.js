export const id = 262;
export const ids = [262];
export const modules = {
  41815: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Hw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(5559),
      pw = Uw(25),
      ow = Uw(3167),
      Lw = Uw(5367),
      Kw = Uw(2675),
      tw = Uw(18),
      ew = Uw(2581),
      Qw = Uw(41822),
      hw = Uw(4118),
      Ew = Uw(5488),
      Zw = Uw(4978),
      gw = Uw(4964),
      Ww = Uw(4957),
      nw = Uw(6545),
      sw = Uw(41824),
      aw = Uw(3135),
      Aw = Uw(2683),
      lw = (Uw(41839), Uw(1428));

    function dw(ww) {
      for (let Uw = ww.length - 1; Uw >= 0; Uw--) {
        const Fw = "string" === typeof(Pw = ww[Uw]) ? Pw : "str" in Pw && "string" === typeof Pw.str ? Pw.str : "";
        if ("" !== Fw.trim()) return Fw
      }
      var Pw;
      return ""
    }

    function Hw(ww) {
      let {
        messages: Pw,
        reportedPlayers: Uw
      } = ww;
      return (0, lw.jsx)(lw.Fragment, {
        children: Pw.map((ww => (0, lw.jsx)(qw, {
          message: ww,
          reportedPlayers: Uw
        }, ww.clientChatMsgId)))
      })
    }
    const qw = (0, Fw.memo)((function(ww) {
      var Pw;
      let {
        message: Uw,
        reportedPlayers: Dw
      } = ww;
      const Hw = (0, Fw.useRef)(null),
        [qw] = (0, Fw.useState)(aw.j),
        {
          author: Mw
        } = Uw,
        mw = null === Mw || void 0 === Mw ? void 0 : Mw.id,
        fw = null !== (Pw = null === Mw || void 0 === Mw ? void 0 : Mw.name) && void 0 !== Pw ? Pw : void 0,
        Bw = (0, Kw.d)(fw),
        zw = null !== Mw && void 0 !== Mw && Mw.profileEffect ? hw.i[Mw.profileEffect] : void 0,
        Yw = null !== Mw && !Mw.local,
        {
          worldCodeLineId: Sw
        } = Uw,
        iw = (0, Aw.h)("hiddenPlayerNames", (ww => (0, Ew.m)(Yw, fw, ww))),
        kw = null === Uw.serverChatMsgId || null === Mw ? null : {
          text: dw(Uw.content),
          hiddenFromReplay: Uw.hiddenFromReplay,
          serverChatMsgId: Uw.serverChatMsgId,
          authorId: Mw.id
        },
        xw = (0, Lw.e)(Yw && null !== fw && void 0 !== fw ? fw : null),
        Gw = (0, Ww.f)(Hw);
      (0, Fw.useEffect)((() => () => {
        Ww.c.closeIfOwner(Hw)
      }), []);
      const vw = null !== Mw && null !== Sw,
        Cw = [];
      Yw && null !== kw && !Dw.includes(mw) && Cw.push({
        icon: "flag",
        text: vw ? "general:reportPlayer" : "general:report",
        onClick: () => {
          pw.l.Kt("OpenReportMenu", {
            playerEId: mw,
            playerName: fw,
            Uj: kw,
            serverChatMsgId: kw.serverChatMsgId
          })
        }
      }), null !== Sw && Cw.push({
        icon: "flag",
        text: vw ? "general:reportGameMessage" : "general:report",
        onClick: () => {
          pw.l.Kt("OpenReportMenu", {
            playerEId: null,
            playerName: void 0,
            Uj: {
              text: (0, jw.b)(Uw.content),
              hiddenFromReplay: Uw.hiddenFromReplay
            },
            serverChatMsgId: Sw
          })
        }
      });
      const yw = Yw && void 0 !== fw ? (0, nw.c)(xw, fw, kw) : [];
      return (0, lw.jsxs)("div", {
        ref: Hw,
        className: uw()("MessageWrapper", {
          ChatMsgSelectWrapper: mw,
          Still: qw
        }),
        "data-replay-hidden": Uw.hiddenFromReplay ? "" : void 0,
        onContextMenu: iw ? ww => {
          (0, Zw.d)(Hw, ww, {
            ...(0, Ew.j)(mw, fw),
            showLocation: !1,
            status: null,
            extraActions: Cw,
            moderationActions: (0, sw.c)(fw),
            friendRequestSource: "chat"
          }, tw.d.get("isTouchScreen"))
        } : void 0,
        onPointerDown: iw ? ww => {
          (0, gw.e)(ww, (() => (0, Ew.j)(mw, fw).playerSocialPreview))
        } : void 0,
        children: [zw && (0, lw.jsx)(zw, {
          className: "ChatMessageBackground",
          simple: !0
        }), (Yw || null !== Sw) && !Gw && (0, lw.jsx)(Qw.e, {
          className: "ChatFloatingActions",
          triggerElementRef: Hw,
          options: [...Cw.map((ww => {
            let {
              icon: Pw,
              text: Uw,
              onClick: Fw
            } = ww;
            return {
              icon: Pw,
              text: Uw,
              onPointerDown: Fw
            }
          })), ...yw, {
            icon: "user-plus",
            text: "socialBar:sendFriendRequest",
            onPointerDown: ww => {
              (0, ow.j)(fw, "chat")
            },
            analyticsClick: {
              id: "social.add_friend",
              value: "chat"
            },
            show: iw && "blocked" !== xw
          }]
        }), (0, lw.jsx)(ew.d, {
          text: Uw.content,
          friendBadgeFor: Bw ? fw : void 0
        }, Uw.clientChatMsgId)]
      }, Uw.clientChatMsgId)
    }))
  },
  42132: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      CodeEditor: () => jD
    });
    var Fw = Uw(76),
      Dw = Uw(25),
      uw = Uw(1938),
      jw = Uw(459),
      pw = Uw(2629),
      ow = Uw(42141),
      Lw = Uw(2683),
      Kw = Uw(3474),
      tw = Uw(1462),
      ew = Uw(1597),
      Qw = Uw(6985),
      hw = Uw(4325),
      Ew = Uw(1943),
      Zw = Uw(127),
      gw = Uw(2597),
      Ww = Uw(1951),
      nw = Uw(1390),
      sw = Uw.n(nw),
      aw = Uw(1527),
      Aw = Uw(448),
      lw = Uw(824),
      dw = Uw(4323),
      Hw = Uw(42167),
      qw = Uw(810),
      Mw = Uw(41247),
      mw = Uw(472),
      fw = Uw(1853),
      Bw = Uw(1817),
      zw = Uw(1813),
      Yw = Uw(4290),
      Sw = Uw(1401),
      iw = Uw(1428);

    function kw(ww) {
      let {
        peers: Pw
      } = ww;
      const [Uw, Dw] = (0, Fw.useState)(null), uw = (0, Lw.i)("players"), jw = (0, Fw.useRef)(Pw);
      (Pw.length > 0 || !Sw.b) && (jw.current = Pw);
      const pw = jw.current;
      return 0 === pw.length && Sw.b ? null : (0, iw.jsx)("div", {
        className: "CodeEditorPresence",
        children: pw.map((ww => {
          var Pw, Fw;
          const jw = null !== (Pw = null === (Fw = uw.byId[ww.playerId]) || void 0 === Fw ? void 0 : Fw.cosmetics) && void 0 !== Pw ? Pw : {};
          return (0, iw.jsxs)("div", {
            className: sw()("PresenceIcon", {
              Viewer: !ww.isEditor
            }),
            style: {
              backgroundColor: ww.colour
            },
            onMouseEnter: () => {
              Dw(ww.playerId)
            },
            onMouseLeave: () => {
              Dw(null)
            },
            children: [(0, iw.jsx)(Yw.d, {
              cosmetics: jw
            }), Uw === ww.playerId && (0, iw.jsx)("div", {
              className: "PresenceTooltip",
              style: {
                backgroundColor: ww.colour
              },
              children: ww.playerName
            })]
          }, ww.playerId)
        }))
      })
    }
    var xw = Uw(1153),
      Gw = Uw(42156),
      vw = Uw(41822),
      Cw = Uw(42170);

    function yw(ww) {
      const Pw = ww.split("/"),
        Uw = [];
      for (let Fw = 1; Fw < Pw.length; Fw++) Uw.push(Pw.slice(0, Fw).join("/"));
      return Uw
    }

    function Rw(ww) {
      return ww.slice(ww.lastIndexOf("/") + 1)
    }
    var Ow = Uw(42158);
    const Tw = (0, Fw.memo)((function(ww) {
      var Pw;
      let {
        files: Uw,
        activePath: Dw,
        canEdit: uw,
        directoryLinked: jw,
        pluginNames: pw,
        activePluginName: ow,
        activePluginFile: Lw,
        onSelect: Kw,
        onSelectPlugin: tw,
        onCreate: ew,
        onRename: Qw,
        onRenameFolder: hw,
        onDelete: Zw,
        onToggleDirectorySync: gw,
        schematics: Ww,
        onManageSchematic: nw
      } = ww;
      const {
        t: sw
      } = (0, aw.F)(), Aw = null !== (Pw = (0, Hw.e)(Uw)) && void 0 !== Pw ? Pw : lw.g, qw = Object.keys(Uw), [mw, Bw] = (0, Fw.useState)((() => new Set)), Yw = function(ww, Pw, Uw) {
        const Fw = {
          folders: new Map,
          files: []
        };
        for (const jw of ww) {
          if (jw === Pw) continue;
          let ww = Fw;
          for (const Pw of yw(jw)) {
            let Uw = ww.folders.get(Pw);
            Uw || (Uw = {
              folders: new Map,
              files: []
            }, ww.folders.set(Pw, Uw)), ww = Uw
          }
          ww.files.push(jw)
        }
        const Dw = [];
        ww.includes(Pw) && Dw.push({
          kind: "file",
          path: Pw,
          name: Rw(Pw),
          depth: 0
        });
        const uw = (ww, Pw) => {
          const Fw = [...ww.folders.entries()].sort(((ww, Pw) => {
            let [Uw] = ww, [Fw] = Pw;
            return Uw.localeCompare(Fw)
          }));
          for (const [jw, pw] of Fw) {
            const ww = Uw.has(jw);
            Dw.push({
              kind: "folder",
              path: jw,
              name: Rw(jw),
              depth: Pw,
              collapsed: ww
            }), ww || uw(pw, Pw + 1)
          }
          ww.files.sort(((ww, Pw) => ww.localeCompare(Pw)));
          for (const Uw of ww.files) Dw.push({
            kind: "file",
            path: Uw,
            name: Rw(Uw),
            depth: Pw
          })
        };
        return uw(Fw, 0), Dw
      }(qw, Aw, mw);
      (0, Fw.useEffect)((() => {
        Bw((ww => {
          const Pw = new Set(ww);
          let Uw = !1;
          for (const Fw of yw(Dw)) Uw = Pw.delete(Fw) || Uw;
          return Uw ? Pw : ww
        }))
      }), [Dw]);
      const Sw = qw.length >= Mw.I,
        kw = (ww, Pw) => {
          if (ww.length > dw.p) return `Path must be at most ${dw.p} characters`;
          if (!(0, dw.o)(ww)) return "Use a relative .js, .ts, or .d.ts path, e.g. lib/util.js";
          if ("index.d.ts" === ww) return "index.d.ts cannot be the world-code entry";
          const Fw = !!Pw && (0, Hw.g)(Pw, ww);
          if (Pw && (0, Hw.k)(Pw) && !Fw) return `Cannot rename ${Pw} (only swapping ${lw.g} and ${lw.j} is allowed)`;
          if (ww in Uw) return "A file with that path already exists";
          if ((0, Hw.k)(ww) && !Fw) {
            if ((ww === lw.g ? lw.j : lw.g) in Uw) return `World code cannot have both ${lw.g} and ${lw.j}`
          }
          return null
        },
        xw = ww => {
          zw.NotificationProvider.showInputPopup({
            title: "codeEditor:newFile",
            subtitle: "codeEditor:newFilePathHint",
            placeholderText: "lib/util.js",
            initialValue: void 0 === ww ? void 0 : `${ww}/`,
            submitText: "general:create",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${Ow.b}`,
            validate: ww => kw(ww)
          }).getResult().then((ww => {
            "notificationTornDown" !== ww && null !== ww && "submit" === ww.type && ew(ww.value)
          }))
        },
        vw = ww => {
          zw.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFile",
            subtitle: "codeEditor:newFilePathHint",
            initialValue: ww,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${Ow.b}`,
            validate: Pw => Pw === ww ? "That is already the file's path" : kw(Pw, ww)
          }).getResult().then((Pw => {
            "notificationTornDown" !== Pw && null !== Pw && "submit" === Pw.type && Qw(ww, Pw.value)
          }))
        },
        Tw = ww => {
          const Pw = ww => ww.replace(/\/+$/, "");
          zw.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFolder",
            subtitle: "codeEditor:renameFolderHint",
            initialValue: ww,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${Ow.b}`,
            validate: Uw => {
              const Fw = Pw(Uw);
              if (Fw === ww) return "That is already the folder's path";
              for (const [Pw, Dw] of(0, Hw.o)(qw, ww, Fw)) {
                const ww = kw(Dw, Pw);
                if (null !== ww) return ww
              }
              return null
            }
          }).getResult().then((Uw => {
            "notificationTornDown" !== Uw && null !== Uw && "submit" === Uw.type && hw(ww, Pw(Uw.value))
          }))
        },
        Jw = ww => {
          zw.NotificationProvider.showPromptPopup({
            title: "codeEditor:deleteFile",
            subtitle: "codeEditor:deleteFileConfirm",
            textOpts: {
              subtitle: {
                path: ww
              }
            },
            confirmText: "general:delete",
            destructive: !0,
            cancelText: "general:cancel",
            middleScreenPopupContainerClassName: Ow.b
          }).getResult().then((Pw => {
            !0 === Pw && Zw(ww)
          }))
        };
      return (0, iw.jsxs)("div", {
        className: "CodeEditorFileTree",
        children: [(0, iw.jsxs)("div", {
          className: "FileTreeHeader",
          children: [(0, iw.jsx)("span", {
            children: "Files"
          }), uw && !Sw && (0, iw.jsx)(Ew.r, {
            className: "FileTreeHeaderButton",
            onClick: () => {
              xw()
            },
            children: (0, iw.jsx)(fw.b, {
              name: "plus"
            })
          })]
        }), (0, iw.jsxs)("div", {
          className: "FileTreeList",
          children: [Yw.map((ww => {
            const Pw = ww.path;
            if ("folder" === ww.kind) return (0, iw.jsx)(rw, {
              path: Pw,
              name: ww.name,
              depth: ww.depth,
              collapsed: ww.collapsed,
              onToggle: () => {
                var ww;
                ww = Pw, Bw((Pw => {
                  const Uw = new Set(Pw);
                  return Uw.delete(ww) || Uw.add(ww), Uw
                }))
              },
              canCreate: uw && !Sw,
              canRename: uw,
              onCreate: xw,
              onRename: Tw
            }, `folder:${Pw}`);
            const Fw = (0, Hw.k)(Pw),
              jw = lw.g in Uw && lw.j in Uw,
              pw = !Fw || jw,
              Lw = null === ow && Pw === Dw;
            return (0, iw.jsx)(Xw, {
              path: Pw,
              label: ww.name,
              depth: ww.depth,
              isActive: Lw,
              canRename: uw,
              onSelect: Kw,
              onRename: vw,
              onDelete: Jw,
              canDelete: pw && uw
            }, Pw)
          })), (0, iw.jsxs)("div", {
            className: "FileTreeHeader Secondary",
            children: [(0, iw.jsxs)("span", {
              children: ["Schematics (", Object.keys(Ww).length, "/", Cw.f, ")"]
            }), uw && (0, iw.jsx)(Ew.r, {
              className: "FileTreeHeaderButton",
              disabled: Object.keys(Ww).length >= Cw.f,
              onClick: () => {
                nw("")
              },
              children: (0, iw.jsx)(fw.b, {
                name: "plus"
              })
            })]
          }), Object.keys(Ww).sort().map((ww => (0, iw.jsx)(Xw, {
            path: ww,
            isActive: !1,
            canRename: !1,
            canDelete: !1,
            onSelect: nw
          }, ww))), pw.length > 0 && (0, iw.jsxs)(iw.Fragment, {
            children: [(0, iw.jsx)("div", {
              className: "FileTreeHeader Secondary",
              children: (0, iw.jsx)("span", {
                children: "Plugins"
              })
            }), pw.map((ww => {
              var Pw;
              const Uw = Gw.g[ww],
                Fw = Object.keys(null !== (Pw = null === Uw || void 0 === Uw ? void 0 : Uw.files) && void 0 !== Pw ? Pw : {
                  "index.ts": ""
                }).sort(((ww, Pw) => "index.ts" === ww ? -1 : "index.ts" === Pw ? 1 : ww.localeCompare(Pw)));
              return (0, iw.jsxs)("div", {
                children: [(0, iw.jsx)("div", {
                  className: "FileTreePluginName",
                  children: (0, Hw.y)(ww)
                }), Fw.map((Pw => (0, iw.jsx)(Xw, {
                  path: Pw,
                  nested: !0,
                  isActive: ow === ww && Lw === Pw,
                  canRename: !1,
                  onSelect: () => {
                    tw(ww, Pw)
                  },
                  canDelete: !1
                }, Pw)))]
              }, ww)
            }))]
          })]
        }), (0, iw.jsx)("div", {
          className: "FileTreeFooter",
          children: (0, iw.jsx)(Ew.g, {
            className: "FileTreeFooterButton",
            onClick: gw,
            children: sw(jw ? "codeEditor:directorySyncUnlink" : "codeEditor:directorySyncLink")
          })
        })]
      })
    }));

    function Jw(ww) {
      return ww > 0 ? {
        className: "Indented",
        style: {
          "--tree-depth": ww
        }
      } : {
        className: void 0,
        style: void 0
      }
    }

    function Vw(ww) {
      let {
        depth: Pw
      } = ww;
      return (0, iw.jsx)(iw.Fragment, {
        children: Array.from({
          length: Pw
        }, ((ww, Pw) => (0, iw.jsx)("span", {
          className: "FileTreeIndentGuide",
          style: {
            "--guide-level": Pw
          }
        }, Pw)))
      })
    }

    function rw(ww) {
      let {
        path: Pw,
        name: Uw,
        depth: Fw,
        collapsed: Dw,
        onToggle: uw,
        canCreate: jw,
        canRename: pw,
        onCreate: ow,
        onRename: Lw
      } = ww;
      const Kw = [];
      jw && Kw.push({
        icon: "plus",
        text: "codeEditor:newFile",
        onPointerDown: () => {
          ow(Pw)
        }
      }), pw && Kw.push({
        icon: "pen",
        text: "codeEditor:renameFolder",
        onPointerDown: () => {
          Lw(Pw)
        }
      });
      const tw = Jw(Fw);
      return (0, iw.jsxs)("div", {
        className: sw()("FileTreeItem FileTreeFolder", tw.className),
        style: tw.style,
        children: [(0, iw.jsx)(Vw, {
          depth: Fw
        }), (0, iw.jsxs)("button", {
          type: "button",
          className: "FileTreeItemName",
          "aria-expanded": !Dw,
          onClick: uw,
          children: [(0, iw.jsx)(fw.b, {
            className: "FileTreeFolderCaret",
            name: Dw ? "caret-right" : "caret-down"
          }), (0, iw.jsx)(fw.b, {
            className: "FileTreeFolderIcon",
            name: Dw ? "folder" : "folder-open"
          }), Uw]
        }), (0, iw.jsx)(Iw, {
          path: Pw,
          actions: Kw
        })]
      })
    }

    function Iw(ww) {
      let {
        path: Pw,
        actions: Uw
      } = ww;
      const Dw = (0, Fw.useRef)(null);
      return 0 === Uw.length ? null : (0, iw.jsxs)("div", {
        ref: Dw,
        className: "FileTreeItemActions",
        children: [(0, iw.jsx)("button", {
          type: "button",
          className: "FileTreeActionMenuButton",
          "aria-label": `Actions for ${Pw}`,
          children: (0, iw.jsx)(fw.b, {
            name: "ellipsis"
          })
        }), (0, iw.jsx)(vw.e, {
          triggerElementRef: Dw,
          options: Uw
        })]
      })
    }

    function Xw(ww) {
      let {
        path: Pw,
        label: Uw = Pw,
        depth: Fw = 0,
        isActive: Dw,
        canRename: uw,
        onSelect: jw,
        onRename: pw,
        onDelete: ow,
        canDelete: Lw,
        nested: Kw
      } = ww;
      const tw = [];
      uw && pw && tw.push({
        icon: "pen",
        text: "codeEditor:rename",
        onPointerDown: () => {
          pw(Pw)
        }
      }), Lw && ow && tw.push({
        icon: "xmark",
        text: "general:delete",
        onPointerDown: () => {
          ow(Pw)
        }
      });
      const ew = Jw(Fw);
      return (0, iw.jsxs)("div", {
        className: sw()("FileTreeItem", ew.className, {
          Active: Dw,
          Nested: Kw
        }),
        style: ew.style,
        children: [(0, iw.jsx)(Vw, {
          depth: Fw
        }), (0, iw.jsx)("button", {
          type: "button",
          className: "FileTreeItemName",
          title: Uw === Pw ? void 0 : Pw,
          onClick: () => {
            jw(Pw)
          },
          children: Uw
        }), (0, iw.jsx)(Iw, {
          path: Pw,
          actions: tw
        })]
      })
    }
    async function Nw(ww) {
      const Pw = (0, Hw.e)(ww);
      if (!Pw || "" === ww[Pw].trim()) return [];
      const {
        collectImportedWorldCodePluginNames: Fw
      } = await Promise.all([Uw.e(374), Uw.e(375)]).then((() => Uw(55785)));
      return (0, Gw.c)(Fw(ww))
    }
    var bw = Uw(42179),
      wP = Uw(797),
      PP = Uw(1629);

    function UP(ww, Pw) {
      const Uw = Object.keys(ww),
        Fw = Object.keys(Pw);
      if (Uw.length !== Fw.length) return !1;
      for (const Dw of Uw)
        if (!(Dw in Pw) || ww[Dw] !== Pw[Dw]) return !1;
      return !0
    }

    function FP(ww, Pw) {
      const Uw = [],
        Fw = [],
        Dw = [];
      for (const uw of Object.keys(Pw)) uw in ww ? ww[uw] !== Pw[uw] && Dw.push(uw) : Uw.push(uw);
      for (const uw of Object.keys(ww)) uw in Pw || Fw.push(uw);
      return Uw.sort(), Fw.sort(), Dw.sort(), {
        creates: Uw,
        deletes: Fw,
        updates: Dw
      }
    }

    function DP(ww, Pw) {
      var Uw;
      const Fw = {
          ...ww
        },
        Dw = (0, Hw.e)(Pw),
        uw = (0, Hw.e)(Fw);
      if (lw.g in Fw && lw.j in Fw) {
        const ww = null !== Dw && void 0 !== Dw ? Dw : lw.j,
          Uw = ww === lw.g ? lw.j : lw.g;
        var jw;
        if (!(ww in Fw)) Fw[ww] = null !== (jw = Pw[ww]) && void 0 !== jw ? jw : "";
        return delete Fw[Uw], Fw
      }
      var pw;
      return Dw && !(Dw in Fw) ? (uw || (Fw[Dw] = null !== (pw = Pw[Dw]) && void 0 !== pw ? pw : ""), Fw) : (uw || Dw || (Fw[lw.g] = null !== (Uw = Fw[lw.g]) && void 0 !== Uw ? Uw : "", delete Fw[lw.j]), Fw)
    }

    function uP(ww, Pw) {
      const Uw = (0, Hw.e)(Pw),
        Fw = lw.g in Pw && lw.j in Pw;
      return ww.filter((ww => !(0, Hw.k)(ww) || (!!Fw || Uw !== ww)))
    }
    async function jP(ww, Pw, Fw) {
      const Dw = ww.getLobbyFiles(),
        uw = (0, Mw.l)(Fw, (0, Hw.r)(Dw, Pw)),
        jw = await ww.ensureJoined(Pw),
        ow = (0, dw.r)(jw.docKey);
      if (jw.doc === uw) return;
      for (let Uw = 0; Uw < 100; Uw++) {
        const Uw = ww.getCollabSnapshot();
        if (Uw && (0, dw.r)(Uw.docKey) === ow && ww.getActivePath() === Pw) {
          if (ww.replaceActiveDoc(ow, uw)) return;
          await (0, wP.H)(40)
        } else await (0, wP.H)(40)
      }
      const {
        ChangeSet: Lw
      } = await Uw.e(371).then((() => Uw(55385))), ew = ww.getCollabSnapshot(), Qw = ew && (0, dw.r)(ew.docKey) === ow ? ew : jw;
      await async function(ww, Pw, Uw, Fw) {
        const Dw = ww.of({
            from: 0,
            to: Uw.length,
            insert: Fw
          }, Uw.length),
          uw = JSON.stringify([{
            clientID: Pw.clientID,
            changes: Dw.toJSON()
          }]),
          jw = (0, dw.r)(Pw.docKey);
        uw.length <= dw.g ? pw.gameBridge.send("sendCodeCollab", {
          sF: dw.b.Push,
          aF: jw,
          AF: Pw.version,
          HF: uw
        }) : await (0, tw.postJsonWithMetricsCookiesAndJsonResponse)(`${Pw.httpConfig.gsUrl}/code/collab-push`, Kw.i["collab-push"].toBuffer({
          gameNameWithVariation: Pw.httpConfig.gameNameWithVariation,
          lobbyName: Pw.httpConfig.lobbyName,
          docKey: jw,
          version: Pw.version,
          updates: uw
        }), {
          retries: 0
        })
      }(Lw, Qw, Qw.doc, uw)
    }
    class pP {
      constructor(ww) {
        this.handle = null, this.lastSynced = {}, this.lastLobbySeen = null, this.pendingDocText = new Map, this.flushingDocText = !1, this.recheckingDisk = !1, this.stopWatch = null, this.lobbyPollTimer = null, this.running = !1, this.applying = !1, this.reconcileSettled = !1, this.reconcileInFlight = !1, this.linked = !1, this.scaffoldedPluginNamesKey = null, this.scaffoldingLocalTypes = Promise.resolve(), this.bridge = void 0, this.bridge = ww
      }
      async writeLobbyFiles(ww) {
        const Pw = {
            ...this.bridge.getLobbyFiles()
          },
          Uw = {
            ...Pw
          };
        for (const {
            path: uw,
            text: jw
          }
          of ww) Uw[uw] = jw;
        if (!ww.every((ww => {
            let {
              path: Pw,
              text: Fw
            } = ww;
            return (0, Mw.l)(Fw, (0, Hw.r)(Uw, Pw)) === Fw
          }))) return !1;
        const Fw = [];
        try {
          for (const {
              path: Pw,
              text: Uw
            }
            of ww) Fw.push(Pw), Pw in this.bridge.getLobbyFiles() || (this.bridge.createFile(Pw, {
            focus: !1
          }), await this.bridge.waitForLobbyPath(Pw, !0)), await jP(this.bridge, Pw, Uw)
        } catch (Dw) {
          for (const ww of Fw) ww in Pw ? await jP(this.bridge, ww, Pw[ww]).catch((Pw => {
            console.error("World Code AI: couldn't put back", ww, Pw)
          })) : this.bridge.deleteFile(ww);
          throw Dw
        }
        return !0
      }
      isLinked() {
        return this.linked
      }
      async linkFolder() {
        if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), !1;
        const ww = await (0, bw.x)(this.bridge.getStorageKey());
        return !!ww && (this.handle = ww, this.linked = !0, this.reconcileSettled = !1, await this.scaffoldLocalTypes(ww), !0)
      }
      async unlinkFolder() {
        const ww = this.bridge.getStorageKey();
        this.pendingDocText.clear(), this.stopContinuousSync(), this.handle = null, this.linked = !1, this.reconcileSettled = !1, this.lastSynced = {}, this.lastLobbySeen = null, this.scaffoldedPluginNamesKey = null, await (0, bw.e)(ww), this.bridge.onUnlinked()
      }
      async tryRestoreHandle() {
        const ww = this.bridge.getStorageKey(),
          Pw = await (0, bw.t)(ww);
        return !!Pw && (!!await (0, bw.h)(Pw, "readwrite") && (this.handle = Pw, this.linked = !0, await (0, bw.L)(ww, Pw), await this.scaffoldLocalTypes(Pw), !0))
      }
      scaffoldLocalTypes(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bridge.getLobbyFiles();
        return this.scaffoldingLocalTypes = this.scaffoldingLocalTypes.then((async () => {
          try {
            const Fw = (await Nw(Pw)).map((ww => Gw.g[ww])),
              Dw = Fw.map((ww => {
                var Pw;
                return `${ww.name}:${Object.keys(null!==(Pw=null===ww||void 0===ww?void 0:ww.files)&&void 0!==Pw?Pw:{}).sort().join(",")}`
              })).join("\0");
            if (this.scaffoldedPluginNamesKey === Dw) return;
            const {
              ensureLocalBloxdTypes: uw
            } = await Promise.all([Uw.e(123), Uw.e(372), Uw.e(378)]).then((() => Uw(55790)));
            await uw(ww, Fw), this.scaffoldedPluginNamesKey = Dw
          } catch (Fw) {
            console.error("[WorldCodeDirectorySync] Failed to scaffold local @bloxd types", Fw)
          }
        })), this.scaffoldingLocalTypes
      }
      async startWhenReady() {
        this.linked && this.handle && !this.running && !this.reconcileInFlight && this.bridge.getCollabSnapshot() && (this.reconcileSettled ? this.beginWatch() : await this.runInitialReconcileAndSync())
      }
      stopContinuousSync() {
        this.flushDocTextToDisk(), this.running = !1, this.stopWatch && (this.stopWatch(), this.stopWatch = null), this.lobbyPollTimer && (clearInterval(this.lobbyPollTimer), this.lobbyPollTimer = null)
      }
      async onLobbyFilesChanged(ww) {
        this.handle && await this.scaffoldLocalTypes(this.handle, ww), this.running && this.handle && !this.applying && await this.applyRemoteTreeToDisk(ww)
      }
      async onDocTextChanged(ww, Pw) {
        if (!this.handle) return;
        const Uw = [this.scaffoldLocalTypes(this.handle, {
          ...this.bridge.getLobbyFiles(),
          [ww]: Pw
        })];
        this.running && (this.pendingDocText.set(ww, Pw), Uw.push(this.flushDocTextToDisk())), await Promise.all(Uw)
      }
      async flushDocTextToDisk() {
        if (this.flushingDocText || this.applying || !this.handle || 0 === this.pendingDocText.size) return;
        const ww = this.handle;
        this.flushingDocText = !0, this.applying = !0;
        try {
          for (; this.pendingDocText.size > 0;) {
            const Pw = [...this.pendingDocText];
            this.pendingDocText.clear();
            for (const [Uw, Fw] of Pw) this.lastSynced[Uw] !== Fw && (await (0, bw.S)(ww, Uw, Fw), this.lastSynced = {
              ...this.lastSynced,
              [Uw]: Fw
            })
          }
        } catch (Pw) {
          console.error("[WorldCodeDirectorySync] Failed to write remote doc to disk", Pw), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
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
            await this.onDiskFilesChanged(await (0, bw.B)(this.handle))
          } catch (ww) {
            console.error("[WorldCodeDirectorySync] Failed to re-check disk after sync", ww)
          } finally {
            this.recheckingDisk = !1
          }
        }
      }
      async runInitialReconcileAndSync() {
        if (this.handle && !this.reconcileInFlight) {
          this.reconcileInFlight = !0;
          try {
            if (!await (0, bw.h)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
            await this.bridge.pullLobbyFiles();
            const Pw = this.bridge.getLobbyFiles(),
              Uw = await (0, bw.B)(this.handle);
            for (const ww of Object.keys(Pw).filter(Cw.b)) {
              if (Uw[ww] === bw.p) return void this.bridge.setMessage(`Move ${ww} outside the linked folder before syncing its placeholder.`, "warning");
              Uw[ww] = Cw.p
            }
            if (UP(Uw, Pw)) {
              for (const ww of Object.keys(Pw).filter(Cw.b)) await (0, bw.S)(this.handle, ww, Cw.p);
              return this.lastSynced = {
                ...Uw
              }, void this.beginWatch()
            }
            const Fw = await this.promptReconcile(function(ww) {
              return null !== (0, Hw.e)(ww)
            }(Uw));
            if ("unlink" === Fw) return void await this.unlinkFolder();
            if ("dismissed" === Fw) return void(this.reconcileSettled = !0);
            this.applying = !0;
            try {
              if ("local" === Fw) {
                if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), void(this.reconcileSettled = !0);
                await this.applyLocalTreeToLobby(Uw);
                for (const ww of Object.keys(Pw).filter(Cw.b)) await (0, bw.S)(this.handle, ww, Cw.p);
                this.lastSynced = {
                  ...await (0, bw.B)(this.handle)
                }
              } else await (0, bw.V)(this.handle, Pw), this.lastSynced = {
                ...Pw
              }
            } catch (ww) {
              return console.error("[WorldCodeDirectorySync] Reconcile failed", ww), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning"), void(this.reconcileSettled = !0)
            } finally {
              this.applying = !1, this.settleAfterApplying()
            }
            this.beginWatch()
          } finally {
            this.reconcileInFlight = !1
          }
        }
      }
      async promptReconcile(ww) {
        return await new Promise((Pw => {
          const Uw = [{
              choice: "local",
              Button: Ew.g,
              labelKey: "directorySyncUseLocal",
              descriptionKey: "directorySyncUseLocalDescription"
            }, {
              choice: "live",
              Button: Ew.g,
              labelKey: "directorySyncUseLive",
              descriptionKey: "directorySyncUseLiveDescription"
            }, {
              choice: "unlink",
              Button: Ew.g,
              labelKey: "directorySyncUseUnlink",
              descriptionKey: "directorySyncUseUnlinkDescription"
            }],
            Fw = (0, iw.jsxs)("div", {
              className: "CodeEditorDirectorySyncPrompt",
              children: [(0, iw.jsx)(PP.c, {
                children: this.bridge.t("codeEditor:directorySyncDifferTitle")
              }), (0, iw.jsx)("div", {
                className: "CodeEditorDirectorySyncPromptBody",
                children: ww ? this.bridge.t("codeEditor:directorySyncDifferBody") : this.bridge.t("codeEditor:directorySyncLocalInvalidEntry")
              }), (0, iw.jsx)("div", {
                className: "CodeEditorDirectorySyncOptions",
                children: Uw.filter((Pw => "local" !== Pw.choice || ww)).map((ww => {
                  let {
                    choice: Uw,
                    Button: Fw,
                    labelKey: uw,
                    descriptionKey: jw
                  } = ww;
                  return (0, iw.jsxs)("div", {
                    className: "CodeEditorDirectorySyncOption",
                    children: [(0, iw.jsx)(Fw, {
                      className: "CodeEditorButton",
                      onClick: () => {
                        (ww => {
                          Dw.tearDownNotification(), Pw(ww)
                        })(Uw)
                      },
                      children: this.bridge.t(`codeEditor:${uw}`)
                    }), (0, iw.jsx)("div", {
                      className: "CodeEditorDirectorySyncOptionDescription",
                      children: this.bridge.t(`codeEditor:${jw}`)
                    })]
                  }, Uw)
                }))
              })]
            }),
            Dw = zw.NotificationProvider.showCustomPopup({
              body: Fw,
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "worldCodeDirectorySync",
              middleScreenPopupContainerClassName: Ow.b
            });
          Dw.getResult().then((ww => {
            "notificationTornDown" === ww && Pw("dismissed")
          }))
        }))
      }
      beginWatch() {
        this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, bw.N)(this.handle, (ww => {
          this.onDiskFilesChanged(ww)
        })), this.lobbyPollTimer = setInterval((() => {
          this.pollRemoteLobbyFiles()
        }), 2e3))
      }
      async pollRemoteLobbyFiles() {
        if (this.running && !this.applying) try {
          await this.bridge.pullLobbyFiles()
        } catch (ww) {
          console.error("[WorldCodeDirectorySync] Lobby poll failed", ww)
        }
      }
      async onDiskFilesChanged(ww) {
        if (!this.running || !this.handle || this.applying) return;
        if (!this.bridge.canEditCode()) return;
        const Pw = this.bridge.getLobbyFiles();
        let Uw = DP(ww, this.lastSynced);
        for (const uw in Pw)
          if ((0, Cw.b)(uw) && Uw[uw] === bw.p) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
        const Fw = Object.keys(Uw).filter((ww => (0, Cw.b)(ww) && !(ww in Pw)));
        Fw.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
        for (const uw of Object.keys(Pw).filter(Cw.b))(uw in Uw || Fw.length > 0 || !(uw in this.lastSynced)) && (Uw[uw] = Cw.p);
        if (!UP(Uw, ww)) {
          this.applying = !0;
          try {
            await this.persistEntryRepair(ww, Uw), Uw = DP(await (0, bw.B)(this.handle), this.lastSynced)
          } finally {
            this.applying = !1
          }
        }
        if (!UP(Uw, this.lastSynced)) {
          this.applying = !0;
          try {
            const ww = FP(this.lastSynced, Uw);
            if (await this.pushDiskDeltaToLobby(Uw, Pw), null !== this.lastLobbySeen)
              for (const Uw of [...ww.creates, ...ww.updates, ...ww.deletes])(0, Cw.b)(Uw) || (Uw in Pw ? this.lastLobbySeen[Uw] = Pw[Uw] : delete this.lastLobbySeen[Uw]);
            this.lastSynced = {
              ...Uw
            }
          } catch (Dw) {
            console.error("[WorldCodeDirectorySync] Disk\u2192lobby sync failed", Dw), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async persistEntryRepair(ww, Pw) {
        if (this.handle) {
          for (const Uw of Object.keys(ww)) Uw in Pw || await (0, bw.F)(this.handle, Uw);
          for (const [Uw, Fw] of Object.entries(Pw)) ww[Uw] !== Fw && await (0, bw.S)(this.handle, Uw, Fw)
        }
      }
      async applyRemoteTreeToDisk(ww) {
        if (!this.handle) return;
        const Pw = this.lastLobbySeen;
        if (null === Pw) return void(this.lastLobbySeen = {
          ...ww
        });
        const Uw = Object.keys(ww).filter((Uw => Pw[Uw] !== ww[Uw])),
          Fw = Object.keys(Pw).filter((Pw => !(Pw in ww)));
        if (0 !== Uw.length || 0 !== Fw.length) {
          this.applying = !0;
          try {
            for (const Pw of [...Fw, ...Uw]) try {
              if (Pw in ww) await (0, bw.S)(this.handle, Pw, ww[Pw]), this.lastSynced = {
                ...this.lastSynced,
                [Pw]: ww[Pw]
              }, this.lastLobbySeen = {
                ...this.lastLobbySeen,
                [Pw]: ww[Pw]
              };
              else {
                await (0, bw.F)(this.handle, Pw);
                const ww = {
                  ...this.lastSynced
                };
                delete ww[Pw], this.lastSynced = ww;
                const Uw = {
                  ...this.lastLobbySeen
                };
                delete Uw[Pw], this.lastLobbySeen = Uw
              }
            } catch (Dw) {
              console.error("[WorldCodeDirectorySync] Lobby\u2192disk sync failed", Dw), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
            }
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async renameLobbyEntryIfSwitched(ww, Pw) {
        const Uw = function(ww, Pw) {
          const Uw = (0, Hw.e)(ww),
            Fw = (0, Hw.e)(Pw);
          return Uw && Fw && Uw !== Fw ? {
            from: Uw,
            to: Fw
          } : null
        }(ww, Pw);
        return !!Uw && (this.bridge.renameFile(Uw.from, Uw.to), await this.bridge.waitForLobbyPath(Uw.to, !0), !0)
      }
      async applyLocalTreeToLobby(ww) {
        var Pw;
        const Uw = this.bridge.getActivePath();
        await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), ww);
        const Fw = this.bridge.getLobbyFiles(),
          Dw = FP(Fw, ww),
          uw = uP(Dw.deletes, Fw);
        for (const Lw of Dw.creates)(0, Cw.b)(Lw) || (this.bridge.createFile(Lw, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(Lw, !0));
        for (const Lw of uw)(0, Cw.b)(Lw) || (this.bridge.deleteFile(Lw), await this.bridge.waitForLobbyPath(Lw, !1));
        if (!(0, Hw.e)(this.bridge.getLobbyFiles()) && !(0, Hw.e)(ww)) {
          if (this.bridge.createFile(lw.g, {
              focus: !1
            }), await this.bridge.waitForLobbyPath(lw.g, !0), !this.handle) return;
          await (0, bw.S)(this.handle, lw.g, ""), ww = {
            ...ww,
            [lw.g]: ""
          }
        }
        const jw = this.bridge.getLobbyFiles();
        for (const Lw of Object.keys(ww))(0, Cw.b)(Lw) || jw[Lw] !== ww[Lw] && await jP(this.bridge, Lw, ww[Lw]);
        const pw = this.bridge.getLobbyFiles(),
          ow = Uw in pw ? Uw : null !== (Pw = (0, Hw.e)(pw)) && void 0 !== Pw ? Pw : lw.g;
        await this.bridge.ensureJoined(ow)
      }
      async pushDiskDeltaToLobby(ww, Pw) {
        const Uw = this.bridge.getActivePath(),
          Fw = await this.renameLobbyEntryIfSwitched(Pw, ww) ? this.bridge.getLobbyFiles() : Pw,
          Dw = FP(this.lastSynced, ww),
          uw = uP(Dw.deletes, Fw).filter((ww => ww in Fw));
        for (const jw of Dw.creates)(0, Cw.b)(jw) || (jw in this.bridge.getLobbyFiles() || (this.bridge.createFile(jw, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(jw, !0)), await jP(this.bridge, jw, ww[jw]));
        for (const jw of uw)(0, Cw.b)(jw) ? await this.bridge.deleteSchematic(jw) : (this.bridge.deleteFile(jw), await this.bridge.waitForLobbyPath(jw, !1));
        for (const jw of Dw.updates)(0, Cw.b)(jw) || await jP(this.bridge, jw, ww[jw]);
        Uw in this.bridge.getLobbyFiles() && this.bridge.getActivePath() !== Uw && await this.bridge.ensureJoined(Uw)
      }
    }
    var oP = Uw(1538);

    function LP() {
      const {
        websocketUrl: ww,
        gameNameWithVariation: Pw,
        lobbyName: Uw
      } = pw.gameBridge.latest("connectedGame");
      return {
        gsUrl: oP.clientSideServerUrls.getHttpUrlFromWebSocketUrl(ww),
        gameNameWithVariation: Pw,
        lobbyName: Uw
      }
    }
    async function KP(ww) {
      const {
        gsUrl: Pw,
        gameNameWithVariation: Uw,
        lobbyName: Fw
      } = LP();
      return await (0, tw.postBinaryWithMetricsCookiesAndCustomResponse)(`${Pw}/code/schematics`, Kw.Lc.schematics.toBuffer({
        gameNameWithVariation: Uw,
        lobbyName: Fw,
        request: JSON.stringify(ww)
      }), {
        retries: 0
      }, tw.HttpPayloadType.json)
    }
    var tP = Uw(776),
      eP = Uw(2289),
      QP = Uw(37959);

    function hP(ww) {
      let {
        path: Pw,
        revision: Uw
      } = ww;
      const [Dw, uw] = (0, Fw.useState)(""), [jw, pw] = (0, Fw.useState)(!1), [ow, Lw] = (0, Fw.useState)(0);
      return (0, Fw.useEffect)((() => {
        let ww = !1;
        return uw(""), pw(!1), KP({
          action: "preview",
          path: Pw
        }).then((Pw => {
          ww || uw(`data:image/webp;base64,${Pw.previewBase64}`)
        })).catch((Pw => {
          console.error("Could not load schematic preview", Pw), ww || pw(!0)
        })), () => {
          ww = !0
        }
      }), [Pw, Uw, ow]), (0, iw.jsxs)("div", {
        className: "SchematicPreview",
        children: [Dw && (0, iw.jsx)("img", {
          src: Dw,
          alt: `Preview of ${Pw}`
        }), !Dw && !jw && (0, iw.jsx)(Ww.d, {
          loaderType: "Secondary"
        }), jw && (0, iw.jsxs)(iw.Fragment, {
          children: [(0, iw.jsx)("div", {
            className: "SmallTextLight",
            role: "status",
            children: "Preview unavailable."
          }), (0, iw.jsx)(Ew.g, {
            onClick: () => {
              Lw(ow + 1)
            },
            children: "Retry preview"
          })]
        })]
      })
    }
    var EP = Uw(6022);

    function ZP(ww) {
      var Pw;
      let {
        initialPath: Uw,
        onChanged: Dw,
        onClose: uw
      } = ww;
      const jw = "" === Uw,
        [pw, ow] = (0, Fw.useState)(null),
        [Lw, Kw] = (0, Fw.useState)(Uw),
        [ew, Qw] = (0, Fw.useState)(!1),
        [hw, Zw] = (0, Fw.useState)(!1),
        [gw, Ww] = (0, Fw.useState)(null),
        [nw, sw] = (0, Fw.useState)(!1),
        [aw, Aw] = (0, Fw.useState)(""),
        lw = (0, Fw.useRef)(null),
        dw = (0, Fw.useRef)(!1),
        Hw = (0, Fw.useRef)(!0);
      (0, Fw.useEffect)((() => (Hw.current = !0, KP({
        action: "state"
      }).then((ww => {
        Hw.current && ow(ww)
      })).catch((ww => {
        console.error("Could not load schematic assets", ww), Hw.current && Aw("Could not load schematics. Reopen this panel to retry.")
      })), () => {
        Hw.current = !1
      })), []);
      const qw = null === pw || void 0 === pw ? void 0 : pw.assets[Uw],
        Mw = Object.keys(null !== (Pw = null === pw || void 0 === pw ? void 0 : pw.assets) && void 0 !== Pw ? Pw : {}).length,
        mw = Lw.trim(),
        fw = mw ? (0, Cw.b)(mw) ? null !== pw && void 0 !== pw && pw.assets[mw] && (jw || mw !== Uw) ? "A schematic already uses that path." : "" : "Use a relative path ending in .bloxdschem." : "",
        Bw = !!mw && !fw && (jw ? Mw < Cw.f : mw !== Uw),
        zw = nw || !pw;
      async function Yw(ww) {
        if (!dw.current && Hw.current) {
          dw.current = !0, sw(!0), Aw("");
          try {
            const Pw = await KP({
              ...ww,
              expectedRevision: pw.revision
            });
            Dw(Pw), Hw.current && uw()
          } catch (Uw) {
            var Pw;
            if (console.error("Schematic asset operation failed", Uw), Hw.current) Aw(Uw instanceof tP.d ? null !== (Pw = Uw.errorMessageForUser) && void 0 !== Pw ? Pw : Uw.message : String(Uw));
            try {
              const ww = await KP({
                action: "state"
              });
              Dw(ww), Hw.current && ow(ww)
            } catch (Fw) {
              console.error("Could not refresh schematic assets", Fw)
            }
          } finally {
            dw.current = !1, Hw.current && sw(!1)
          }
        }
      }
      return (0, iw.jsxs)("div", {
        className: "WorldCodeSchematicPanel InputGenericPopup PromptGenericPopup FileTreePathPopup",
        children: [(0, iw.jsx)(PP.c, {
          children: jw ? "New schematic" : ew ? "Rename schematic" : "Schematic"
        }), aw && (0, iw.jsx)("div", {
          className: "InputGenericPopupError SmallTextLight",
          role: "alert",
          children: aw
        }), !pw && !aw && (0, iw.jsx)("div", {
          className: "SmallTextLight",
          children: "Loading schematic\u2026"
        }), (0, iw.jsxs)("fieldset", {
          disabled: zw,
          children: [jw || ew ? (0, iw.jsxs)("label", {
            className: "SchematicField",
            children: [(0, iw.jsx)("span", {
              className: "SmallTextBold",
              children: "Project path"
            }), (0, iw.jsx)("div", {
              className: "InputGenericPopupInputRow",
              children: (0, iw.jsx)(eP.e, {
                className: "InputGenericPopupInput",
                defaultValue: Uw,
                placeholderText: "maps/arena.bloxdschem",
                maxLength: 64,
                onValueChange: Kw
              }, ew ? "rename" : "create")
            })]
          }) : (0, iw.jsx)("div", {
            className: "SchematicPath SmallTextBold",
            children: Uw
          }), (jw || ew) && fw && (0, iw.jsx)("div", {
            className: "InputGenericPopupError SmallTextLight",
            role: "alert",
            children: fw
          }), jw ? (0, iw.jsxs)(iw.Fragment, {
            children: [Mw >= Cw.f && (0, iw.jsxs)("div", {
              className: "SmallTextLight",
              children: ["Delete a schematic before adding another (", Cw.f, " maximum)."]
            }), hw ? (0, iw.jsxs)(iw.Fragment, {
              children: [(0, iw.jsx)("div", {
                className: "SmallTextBold",
                children: "Choose from profile"
              }), (0, iw.jsx)("div", {
                className: "SchematicProfilePicker",
                "aria-disabled": zw || !Bw,
                children: (0, iw.jsx)(QP.e, {
                  loading: null === gw,
                  schematics: null !== gw && void 0 !== gw ? gw : [],
                  disableAutoExport: !0,
                  onSchematicPicked: ww => {
                    !zw && Bw && Yw({
                      action: "profile",
                      path: mw,
                      schematicId: ww.schematicId
                    })
                  }
                })
              }), (0, iw.jsx)("div", {
                className: "InputGenericPopupButtons",
                children: (0, iw.jsx)(Ew.g, {
                  className: "InputGenericPopupButton",
                  disabled: zw,
                  onClick: () => {
                    Zw(!1)
                  },
                  children: "Back"
                })
              })]
            }) : (0, iw.jsxs)("div", {
              className: "InputGenericPopupButtons",
              children: [(0, iw.jsx)(Ew.g, {
                className: "InputGenericPopupButton",
                disabled: zw || !Bw,
                onClick: () => {
                  (0, EP.f)(lw.current)
                },
                children: "Upload Schematic"
              }), (0, iw.jsx)(Ew.g, {
                className: "InputGenericPopupButton",
                disabled: zw || !Bw,
                onClick: () => {
                  !async function() {
                    if (Zw(!0), Aw(""), !gw) try {
                      const ww = await (0, tw.postJsonWithMetricsCookiesAndJsonResponse)(`${oP.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
                        retries: 0,
                        minTimeout: 3e3
                      });
                      Hw.current && Ww(ww)
                    } catch (ww) {
                      console.error("Could not load profile schematics", ww), Hw.current && (Zw(!1), Aw("Could not load your schematics. Try again."))
                    }
                  }()
                },
                children: "Choose from profile"
              })]
            }), (0, iw.jsx)("input", {
              ref: lw,
              type: "file",
              accept: ".bloxdschem",
              hidden: !0,
              onChange: ww => {
                var Pw;
                const Uw = null === (Pw = ww.target.files) || void 0 === Pw ? void 0 : Pw[0];
                if (ww.target.value = "", !Uw) return;
                if (Uw.size > Cw.i) return void Aw("The schematic file is too large.");
                const Fw = mw;
                sw(!0);
                const Dw = new FileReader;
                Dw.onload = () => {
                  Yw({
                    action: "upload",
                    path: Fw,
                    base64: String(Dw.result).split(",")[1]
                  })
                }, Dw.onerror = () => {
                  console.error("Could not read schematic file", Dw.error), Hw.current && (sw(!1), Aw("Could not read the selected file."))
                }, Dw.readAsDataURL(Uw)
              }
            })]
          }) : qw ? (0, iw.jsxs)(iw.Fragment, {
            children: [!ew && (0, iw.jsx)(hP, {
              path: Uw,
              revision: pw.revision
            }), !ew && (0, iw.jsxs)("p", {
              className: "SchematicDetails SmallTextLight",
              children: [Math.ceil(qw.byteSize / 1024), " KB \xb7 ", qw.dimensions.join(" \xd7 "), " blocks"]
            }), (0, iw.jsx)("div", {
              className: "InputGenericPopupButtons",
              children: ew ? (0, iw.jsxs)(iw.Fragment, {
                children: [(0, iw.jsx)(Ew.g, {
                  className: "InputGenericPopupButton",
                  disabled: zw || !Bw,
                  onClick: () => {
                    Yw({
                      action: "rename",
                      path: Uw,
                      newPath: mw
                    })
                  },
                  children: "Rename"
                }), (0, iw.jsx)(Ew.g, {
                  className: "InputGenericPopupButton",
                  disabled: zw,
                  onClick: () => {
                    Qw(!1), Kw(Uw)
                  },
                  children: "Cancel"
                })]
              }) : (0, iw.jsxs)(iw.Fragment, {
                children: [(0, iw.jsx)(Ew.g, {
                  className: "InputGenericPopupButton",
                  disabled: zw,
                  onClick: () => {
                    Qw(!0)
                  },
                  children: "Rename"
                }), (0, iw.jsx)(Ew.P, {
                  className: "InputGenericPopupButton",
                  disabled: zw,
                  onClick: () => {
                    Yw({
                      action: "remove",
                      path: Uw
                    })
                  },
                  children: "Delete"
                })]
              })
            })]
          }) : pw && (0, iw.jsx)("div", {
            className: "SmallTextLight",
            children: "This schematic is no longer in the project."
          })]
        })]
      })
    }

    function gP(ww) {
      if ("string" !== typeof ww) return null;
      try {
        const Pw = JSON.parse(ww);
        return (0, Hw.n)(null === Pw || void 0 === Pw ? void 0 : Pw.worldCodeEngine) && "boolean" === typeof Pw.engineLocked && function(ww) {
          if (null === ww) return !0;
          const Pw = null === ww || void 0 === ww ? void 0 : ww.location;
          return "string" === typeof(null === ww || void 0 === ww ? void 0 : ww.reason) && (null === Pw || "string" === typeof(null === Pw || void 0 === Pw ? void 0 : Pw.path) && Number.isInteger(Pw.line))
        }(Pw.fallback) ? Pw : (console.error("[CodeCollab] Malformed engine settings", ww), null)
      } catch (Pw) {
        return console.error("[CodeCollab] Failed to parse engine settings", Pw), null
      }
    }

    function WP(ww) {
      let {
        length: Pw,
        worldCodeOtherFilesLength: Uw
      } = ww;
      const {
        t: Fw,
        selectedLanguage: Dw
      } = (0, aw.F)(), uw = void 0 !== Uw, jw = uw ? (ow = Uw, (pw = Pw) >= (0, Mw.E)(ow) ? "full" : pw + ow >= 48e4 ? "counter" : "none") : function(ww) {
        return ww >= Mw.c ? "full" : ww >= 3e4 ? "counter" : "none"
      }(Pw);
      var pw, ow;
      const Lw = "full" === jw ? uw ? "codeEditor:worldCodeFull" : "codeEditor:codeBlockFull" : "codeEditor:codeBlockLength",
        Kw = (0, aw.r)(Dw.code, Lw),
        tw = (uw ? Mw.L : Mw.c).toLocaleString(Kw),
        ew = uw ? Pw + Uw : Pw;
      return (0, iw.jsxs)(iw.Fragment, {
        children: ["counter" === jw && (0, iw.jsx)("div", {
          className: "CodeEditorLengthNotice CodeEditorLengthCounter",
          children: Fw(Lw, {
            length: ew.toLocaleString(Kw),
            max: tw
          })
        }), (0, iw.jsx)("div", {
          className: "full" === jw ? "CodeEditorLengthNotice" : void 0,
          role: "status",
          children: "full" === jw && Fw(Lw, {
            max: tw
          })
        })]
      })
    }

    function nP(ww) {
      let {
        fallback: Pw,
        onGoToLine: Uw
      } = ww;
      const {
        t: Fw
      } = (0, aw.F)(), {
        location: Dw
      } = Pw;
      return (0, iw.jsxs)("div", {
        className: "CodeEditorEngineNotice",
        children: [Fw("codeEditorEngine:notice", {
          reason: Pw.reason
        }), Dw && (0, iw.jsxs)(iw.Fragment, {
          children: [" ", (0, iw.jsx)("button", {
            type: "button",
            className: "CodeEditorEngineNoticeLink",
            onClick: () => {
              Uw(Dw.path, Dw.line)
            },
            children: Fw("codeEditorEngine:goToLine", {
              line: String(Dw.line)
            })
          })]
        })]
      })
    }
    var sP = Uw(42147),
      aP = Uw(7931),
      AP = Uw(42186),
      lP = Uw(6783),
      dP = Uw(42194),
      HP = Uw(42197),
      qP = Uw(42208),
      MP = Uw(42212),
      mP = Uw(97),
      fP = Uw(1182),
      BP = Uw(42219);
    const zP = ["chat", "console", "worldView", "docs", "ai"],
      YP = {
        chat: "codeEditorChat:title",
        console: "codeEditorConsole:title",
        worldView: "codeEditorWorld:title",
        docs: "general:docs",
        ai: "codeEditorWorld:aiPane"
      },
      SP = {
        chat: "comment-dots",
        console: "terminal",
        worldView: "globe",
        docs: "file-lines",
        ai: "sparkle"
      },
      iP = ["left", "right", "top", "bottom"];

    function kP(ww) {
      return {
        ids: [ww],
        active: ww
      }
    }
    const xP = {
      left: [kP("chat")],
      right: [kP("worldView"), kP("docs"), kP("ai")],
      top: [],
      bottom: [kP("console")]
    };

    function GP(ww) {
      return "left" === ww || "right" === ww
    }

    function vP(ww, Pw) {
      return iP.find((Uw => ww[Uw].some((ww => ww.ids.includes(Pw)))))
    }

    function CP(ww, Pw) {
      return ww[vP(ww, Pw)].find((ww => ww.ids.includes(Pw)))
    }

    function yP(ww, Pw) {
      return Object.fromEntries(iP.map((Uw => [Uw, ww[Uw].map(Pw).filter((ww => ww.ids.length > 0))])))
    }

    function RP(ww, Pw) {
      const Uw = ww.ids.indexOf(Pw);
      if (-1 === Uw) return ww;
      const Fw = ww.ids.filter((ww => ww !== Pw));
      return {
        ids: Fw,
        active: ww.active === Pw ? Fw[Math.min(Uw, Fw.length - 1)] : ww.active
      }
    }

    function OP(ww, Pw, Uw) {
      if ("join" in Uw) return Uw.join === Pw ? ww : yP(ww, (ww => {
        const Fw = RP(ww, Pw);
        return Fw.ids.includes(Uw.join) ? {
          ids: [...Fw.ids, Pw],
          active: Pw
        } : Fw
      }));
      const Fw = yP(ww, (ww => RP(ww, Pw)));
      return Fw[Uw.dock].push(kP(Pw)), Fw
    }

    function cP(ww, Pw) {
      return CP(ww, Pw).active === Pw ? ww : yP(ww, (ww => ww.ids.includes(Pw) ? {
        ...ww,
        active: Pw
      } : ww))
    }

    function TP(ww, Pw) {
      return yP(ww, (ww => {
        const Uw = ww.ids.filter((ww => Pw.includes(ww)));
        return {
          ids: Uw,
          active: Uw.includes(ww.active) ? ww.active : Uw[0]
        }
      }))
    }

    function JP(ww, Pw) {
      return iP.every((Uw => ww[Uw].length === Pw[Uw].length && ww[Uw].every(((ww, Fw) => {
        const Dw = Pw[Uw][Fw];
        return ww.active === Dw.active && ww.ids.length === Dw.ids.length && ww.ids.every(((ww, Pw) => Dw.ids[Pw] === ww))
      }))))
    }
    const VP = new qP.d("codeEditorPanelDocks", xP, (function(ww) {
      if ("object" !== typeof ww || null === ww) return null;
      const Pw = new Set,
        Uw = Object.fromEntries(iP.map((Uw => {
          const Fw = ww[Uw],
            Dw = (Array.isArray(Fw) ? Fw : []).flatMap((ww => {
              if ("object" !== typeof ww || null === ww) return [];
              const {
                ids: Uw,
                active: Fw
              } = ww, Dw = (Array.isArray(Uw) ? Uw : []).filter((ww => !(!zP.includes(ww) || Pw.has(ww)) && (Pw.add(ww), !0)));
              return 0 === Dw.length ? [] : [{
                ids: Dw,
                active: Dw.includes(Fw) ? Fw : Dw[0]
              }]
            }));
          return [Uw, Dw]
        })));
      for (const Fw of zP) Pw.has(Fw) || Uw[vP(xP, Fw)].push(kP(Fw));
      return Uw
    }));

    function rP(ww) {
      VP.set(cP(VP.get(), ww))
    }

    function IP(ww) {
      let {
        ids: Pw,
        front: Uw,
        closers: Fw,
        activate: Dw,
        onPress: uw,
        consumeClick: jw
      } = ww;
      const {
        t: pw
      } = (0, aw.F)();
      return (0, iw.jsx)("div", {
        className: "PanelTabStrip",
        role: "tablist",
        "data-pad-tabs": "2",
        children: Pw.map((ww => {
          const Pw = pw(YP[ww]),
            ow = Fw[ww],
            Lw = "worldView" === ww && ww !== Uw;
          return (0, iw.jsxs)("div", {
            className: sw()("PanelTab", {
              Front: ww === Uw,
              Closable: !!ow,
              Paused: Lw
            }),
            children: [(0, iw.jsxs)("button", {
              type: "button",
              className: "PanelTabButton",
              role: "tab",
              "aria-selected": ww === Uw,
              "data-pad-tab": !0,
              "data-pad-selected": ww === Uw ? "true" : "false",
              "data-pad-key": `panelTab-${ww}`,
              onPointerDown: uw && (Pw => {
                uw(ww, Pw)
              }),
              onClick: () => {
                jw() || Dw(ww)
              },
              children: [uw && (0, iw.jsx)(fw.b, {
                name: "grip-dots-vertical",
                className: "PanelTabGrip"
              }), (0, iw.jsx)(fw.b, {
                name: Lw ? "pause" : SP[ww]
              }), (0, iw.jsx)("span", {
                className: "PanelTabTitle",
                children: Lw ? pw("codeEditorPanels:worldPaused") : Pw
              })]
            }), ow && (0, iw.jsx)("button", {
              type: "button",
              className: "PanelTabClose",
              "aria-label": pw("codeEditorPanels:closeTab", {
                panel: Pw
              }),
              onClick: ow,
              children: (0, iw.jsx)(fw.b, {
                name: "xmark"
              })
            })]
          }, ww)
        }))
      })
    }
    const XP = [
        ["worldView", "max(18rem, 40%)"],
        ["docs", "40%"],
        ["ai", "max(18rem, 36%)"],
        ["console", "max(18rem, 28%)"],
        ["chat", "max(16rem, 24%)"]
      ],
      NP = ["ai", "docs"];

    function bP(ww) {
      return ww.includes("console") ? "max(10rem, 45%)" : ww.some((ww => NP.includes(ww))) ? "max(18rem, 38%)" : "max(12rem, 30%)"
    }

    function wU(ww) {
      let {
        id: Pw,
        host: Uw,
        front: Dw
      } = ww;
      const uw = (0, Fw.useRef)(null);
      return (0, Fw.useLayoutEffect)((() => {
        const ww = uw.current;
        return ww.appendChild(Uw), () => {
          ww.removeChild(Uw)
        }
      }), [Uw]), (0, iw.jsx)("div", {
        ref: uw,
        className: sw()("CodeEditorPanelSlot", {
          Behind: !Dw
        }),
        "data-panel-id": Pw
      })
    }

    function PU(ww) {
      let {
        dock: Pw,
        groups: Uw,
        groupKey: Fw,
        size: Dw,
        hostFor: uw,
        closers: jw,
        worldExpanded: pw,
        movable: ow,
        onPress: Lw,
        consumeClick: Kw,
        activate: tw,
        hint: Qw
      } = ww;
      const hw = GP(Pw),
        Ew = Uw.some((ww => "worldView" === ww.active)),
        Zw = Ew && pw,
        gw = ww => Uw.some((Pw => Pw.ids.includes(ww)));
      return (0, iw.jsx)(BP.d, {
        side: Pw,
        defaultSize: Dw,
        covers: Zw ? "always" : gw("worldView") || gw("ai") ? "narrow" : void 0,
        className: sw()({
          HoldsWorld: gw("worldView")
        }),
        children: (0, iw.jsx)("div", {
          className: sw()("CodeEditorDock", hw ? "Vertical" : "Horizontal", {
            WorldInFront: Ew,
            WorldExpanded: Zw,
            Movable: ow
          }),
          "data-dock": Pw,
          children: Uw.map(((ww, Pw) => {
            const Dw = Pw === Uw.length - 1,
              pw = ww.active,
              Ew = ww.ids.length > 1,
              Zw = "worldView" === pw && !Ew && hw ? void 0 : 100 / Uw.length + "%";
            return (0, iw.jsx)(BP.d, {
              side: Dw ? void 0 : hw ? "top" : "left",
              defaultSize: Dw ? void 0 : Zw,
              onClose: Ew ? void 0 : jw[pw],
              className: sw()("CodeEditorDockedPanel", {
                DockedWorld: "worldView" === pw,
                Tabbed: Ew
              }),
              children: (0, iw.jsxs)("div", {
                className: "CodeEditorPanelGroup",
                "data-group-front": pw,
                children: [Ew && (0, iw.jsx)(IP, {
                  ids: ww.ids,
                  front: pw,
                  closers: jw,
                  activate: tw,
                  onPress: ow ? Lw : void 0,
                  consumeClick: Kw
                }), (0, iw.jsx)("div", {
                  className: "CodeEditorPanelGroupBody",
                  children: ww.ids.map((ww => (0, iw.jsx)(wU, {
                    id: ww,
                    host: uw(ww),
                    front: ww === pw
                  }, ww)))
                }), (null === Qw || void 0 === Qw ? void 0 : Qw.front) === pw && (0, iw.jsx)(ew.d, {
                  level: 2,
                  className: "CodeEditorPanelGroupHint",
                  children: Qw.content
                })]
              })
            }, Fw(ww))
          }))
        })
      })
    }
    const UU = 40,
      FU = {
        left: [-1, 0],
        right: [1, 0],
        top: [0, -1],
        bottom: [0, 1]
      };

    function DU(ww) {
      return [ww.left + ww.width / 2, ww.top + ww.height / 2]
    }

    function uU(ww) {
      const [Pw, Uw] = DU(ww);
      return {
        left: Pw - 70,
        top: Uw - 70,
        width: 140,
        height: 140
      }
    }

    function jU(ww, Pw) {
      const {
        left: Uw,
        top: Fw,
        width: Dw,
        height: uw
      } = ww;
      return Pw ? {
        left: Uw,
        top: Fw + uw / 2,
        width: Dw,
        height: uw / 2
      } : {
        left: Uw + Dw / 2,
        top: Fw,
        width: Dw / 2,
        height: uw
      }
    }

    function pU(ww, Pw) {
      let {
        main: Uw,
        centre: Fw
      } = Pw;
      if (GP(ww)) {
        const Pw = .3 * Fw.width;
        return {
          left: "left" === ww ? Fw.left : Fw.left + Fw.width - Pw,
          top: Uw.top,
          width: Pw,
          height: Uw.height
        }
      }
      const Dw = .3 * Fw.height;
      return {
        left: Fw.left,
        top: "top" === ww ? Fw.top : Fw.top + Fw.height - Dw,
        width: Fw.width,
        height: Dw
      }
    }

    function oU(ww, Pw, Uw, Fw) {
      return GP(ww) ? Uw.codeWidth + Fw - Pw.width < 280 : Uw.code.height + Fw - Pw.height < 160
    }

    function LU(ww, Pw, Uw) {
      const [Fw, Dw] = DU(Pw), uw = ww.filter((ww => "worldView" !== ww));
      let jw = null,
        pw = 1 / 0;
      for (const ow of uw.length > 0 ? uw : ww) {
        const ww = Uw.groups[ow];
        if (ww) {
          const [Pw, Uw] = DU(ww), uw = Math.hypot(Pw - Fw, Uw - Dw);
          uw < pw && (jw = ow, pw = uw)
        }
      }
      return jw
    }

    function KU(ww, Pw, Uw, Fw) {
      const Dw = TP(ww, Pw),
        uw = iP.flatMap((ww => Dw[ww].filter((ww => !ww.ids.includes(Uw))).map((ww => ww.active)))),
        jw = ww => Dw[ww].filter((ww => ww.ids.some((ww => ww !== Uw)))).length + 1,
        pw = vP(ww, Uw),
        ow = 1 === Dw[pw].length && 1 === Dw[pw][0].ids.length && !!Fw.docks[pw],
        Lw = ww => ow && GP(ww) === GP(pw) ? GP(ww) ? Fw.docks[pw].width : Fw.docks[pw].height : 0,
        Kw = Dw[pw].some((ww => 1 === ww.ids.length && ww.ids[0] === Uw)),
        tw = ww => {
          const Pw = Fw.docks[ww];
          if (!Pw || ww === pw && Kw) return !1;
          const uw = ((ww, Pw) => {
            const uw = Dw[ww].findIndex((ww => ww.ids.includes("worldView"))),
              jw = Dw[ww][uw],
              pw = null === jw || void 0 === jw ? void 0 : jw.ids.filter((ww => ww !== Uw));
            return GP(ww) && "worldView" !== Uw && "worldView" === (null === pw || void 0 === pw ? void 0 : pw.join()) ? 1 === jw.ids.length && uw < Dw[ww].length - 1 ? Fw.groups.worldView.height : Math.min(9 * Pw.width / 16, Pw.height / 2) : 0
          })(ww, Pw);
          return ((GP(ww) ? Pw.height : Pw.width) - uw) / (jw(ww) - (uw > 0 ? 1 : 0)) < 160
        },
        ew = [],
        Qw = (uw, jw) => {
          var pw;
          jw ? ew.push({
            ...uw,
            place: {
              join: jw
            },
            preview: Fw.groups[jw],
            keepsCodeRoom: !0
          }) : (pw = uw.place, JP(TP(OP(ww, Uw, pw), Pw), Dw) || ew.push({
            ...uw,
            keepsCodeRoom: !1
          }))
        },
        [hw, Ew] = DU(Fw.main),
        [Zw, gw] = DU(Fw.code),
        Ww = {
          left: [Fw.main.left + 10 + 20, Ew],
          right: [Fw.main.left + Fw.main.width - 10 - 20, Ew],
          top: [hw, Fw.main.top + 10 + 20],
          bottom: [hw, Fw.main.top + Fw.main.height - 10 - 20]
        };
      for (const nw of iP) {
        const ww = {
            dock: nw
          },
          Pw = Fw.docks[nw],
          Uw = jw(nw) > 1 && Pw ? jU(Pw, GP(nw)) : pU(nw, Fw),
          pw = (0 === Dw[nw].length ? oU(nw, Uw, Fw, Lw(nw)) : tw(nw)) ? LU(uw, Uw, Fw) : null,
          [ow, Kw] = FU[nw];
        Qw({
          key: `edge-${nw}`,
          kind: "edge",
          arrow: nw,
          x: Ww[nw][0],
          y: Ww[nw][1],
          place: ww,
          preview: Uw
        }, pw), Qw({
          key: `compass-${nw}`,
          kind: "compass",
          arrow: nw,
          x: Zw + 44 * ow,
          y: gw + 44 * Kw,
          place: ww,
          preview: Uw
        }, pw)
      }
      for (const nw of uw) {
        const ww = Fw.groups[nw];
        if (ww) {
          const [Pw, Uw] = DU(ww);
          ew.push({
            key: `tab-${nw}`,
            kind: "tab",
            arrow: null,
            x: Pw,
            y: Uw,
            place: {
              join: nw
            },
            preview: ww,
            keepsCodeRoom: !1
          })
        }
      }
      return ew
    }

    function tU(ww, Pw, Uw) {
      var Fw, Dw;
      return null !== (Fw = null !== (Dw = ww.find((ww => Math.abs(Pw - ww.x) <= 20 && Math.abs(Uw - ww.y) <= 20))) && void 0 !== Dw ? Dw : ww.find((ww => "tab" === ww.kind && (ww => {
        let {
          left: Fw,
          top: Dw,
          width: uw,
          height: jw
        } = ww;
        return Pw >= Fw && Pw <= Fw + uw && Uw >= Dw && Uw <= Dw + jw
      })(ww.preview)))) && void 0 !== Fw ? Fw : null
    }
    const eU = {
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

    function QU(ww) {
      let {
        drag: Pw
      } = ww;
      const {
        t: Uw
      } = (0, aw.F)(), {
        main: Fw,
        guides: Dw,
        target: uw
      } = Pw, jw = ww => ({
        left: ww.left - Fw.left,
        top: ww.top - Fw.top,
        width: ww.width,
        height: ww.height
      }), pw = Dw.some((ww => "compass" === ww.kind)), ow = Pw.x - Fw.left > Fw.width - 200;
      return (0, iw.jsxs)("div", {
        className: "PanelDockGuides",
        children: [uw && (0, iw.jsx)("div", {
          className: "PanelDockPreview",
          style: jw(uw.preview)
        }), pw && (0, iw.jsx)(ew.d, {
          level: 2,
          className: "PanelDockCompassPlate",
          style: jw(uU(Pw.code))
        }), Dw.map((ww => {
          const Pw = ww.arrow && eU[ww.arrow];
          return (0, iw.jsxs)("div", {
            className: sw()("PanelDockGuide", `PanelDockGuide-${ww.kind}`, {
              Targeted: ww === uw
            }),
            style: jw({
              left: ww.x - 20,
              top: ww.y - 20,
              width: UU,
              height: UU
            }),
            children: [Pw && (0, iw.jsx)(fw.b, {
              name: Pw.name,
              flip: Pw.flip
            }), !Pw && (0, iw.jsx)(fw.b, {
              name: "layer-group"
            })]
          }, ww.key)
        })), (0, iw.jsxs)(ew.d, {
          level: 2,
          className: sw()("PanelDockDragLabel", {
            Left: ow
          }),
          style: {
            left: Pw.x - Fw.left,
            top: Pw.y - Fw.top
          },
          children: [Uw(YP[Pw.id]), uw && "join" in uw.place && (0, iw.jsx)("div", {
            className: "PanelDockDragNote",
            children: Uw(uw.keepsCodeRoom ? "codeEditorPanels:joinsForCode" : "codeEditorPanels:joins", {
              group: Uw(YP[uw.place.join])
            })
          })]
        })]
      })
    }
    var hU = Uw(63),
      EU = Uw(2162),
      ZU = Uw(2360);

    function gU(ww, Pw) {
      (0, Fw.useEffect)((() => {
        if (!ww) return;
        const Uw = ww => {
          if ("Escape" === ww.key) {
            if (!(0, EU.w)(Pw)) return;
            ww.stopPropagation(), ww.preventDefault(), Pw()
          } else Uw = ww.code, Object.entries(gw.A).some((ww => {
            let [Pw, Fw] = ww;
            const Dw = hU.e[Pw];
            return Dw.includes("ui") && !Dw.includes("core") && Fw.includes(Uw)
          })) && !(0, ZU.isTextEntry)(ww.target) && ww.preventDefault();
          var Uw
        };
        window.addEventListener("keydown", Uw, !0);
        const Fw = (0, EU.o)(Pw);
        return () => {
          window.removeEventListener("keydown", Uw, !0), Fw()
        }
      }), [ww, Pw])
    }

    function WU(ww) {
      const {
        left: Pw,
        top: Uw,
        width: Fw,
        height: Dw
      } = ww.getBoundingClientRect();
      return {
        left: Pw,
        top: Uw,
        width: Fw,
        height: Dw
      }
    }

    function nU(ww) {
      var Pw, Uw;
      const Fw = WU(ww.querySelector(".CodeEditorCentreRow")),
        Dw = {
          main: WU(ww),
          centre: WU(ww.querySelector(".CodeEditorCentre")),
          code: Fw,
          codeWidth: Fw.width - (null !== (Pw = null === (Uw = ww.querySelector(".CodeEditorCentreRow > .CodeEditorFileTree")) || void 0 === Uw ? void 0 : Uw.getBoundingClientRect().width) && void 0 !== Pw ? Pw : 0),
          docks: {},
          groups: {}
        };
      for (const uw of ww.querySelectorAll("[data-dock]")) Dw.docks[uw.dataset.dock] = WU(uw);
      for (const uw of ww.querySelectorAll("[data-group-front]")) Dw.groups[uw.dataset.groupFront] = WU(uw);
      return Dw
    }

    function sU(ww, Pw, Uw) {
      const [Dw, uw] = (0, Fw.useState)(null), jw = (0, Fw.useRef)({
        layout: ww,
        shown: Pw,
        onDrop: Uw
      });
      jw.current = {
        layout: ww,
        shown: Pw,
        onDrop: Uw
      };
      const pw = (0, Fw.useRef)(null),
        ow = (0, Fw.useRef)(!1);
      gU(null !== Dw, (0, Fw.useCallback)((() => {
        var ww;
        null === (ww = pw.current) || void 0 === ww || ww.call(pw)
      }), []));
      const Lw = (0, Fw.useCallback)(((ww, Pw) => {
        if (0 !== Pw.button || pw.current) return;
        Pw.preventDefault();
        const Uw = Pw.currentTarget,
          Fw = Uw.closest(".CodeEditorMainArea"),
          {
            pointerId: Dw,
            clientX: Lw,
            clientY: Kw
          } = Pw;
        let tw = null;
        ow.current = !1;
        const ew = Pw => {
            if (Pw.pointerId === Dw) {
              if (!tw) {
                if (Math.hypot(Pw.clientX - Lw, Pw.clientY - Kw) < 6) return;
                const {
                  layout: Uw,
                  shown: Dw
                } = jw.current, uw = nU(Fw);
                tw = {
                  id: ww,
                  x: 0,
                  y: 0,
                  main: uw.main,
                  code: uw.code,
                  guides: KU(Uw, Dw, ww, uw),
                  target: null
                }, ow.current = !0
              }
              Pw.preventDefault(), tw = {
                ...tw,
                x: Pw.clientX,
                y: Pw.clientY,
                target: tU(tw.guides, Pw.clientX, Pw.clientY)
              }, uw(tw)
            }
          },
          Qw = Pw => {
            if (Pw.pointerId !== Dw) return;
            const Uw = tw && tU(tw.guides, Pw.clientX, Pw.clientY);
            Zw(), Ew(), Uw && jw.current.onDrop(ww, Uw.place, Uw.keepsCodeRoom)
          },
          hw = ww => {
            ww.pointerId === Dw && gw()
          },
          Ew = () => {
            setTimeout((() => {
              ow.current = !1
            }))
          },
          Zw = () => {
            pw.current = null, window.removeEventListener("pointermove", ew), window.removeEventListener("pointerup", Qw), window.removeEventListener("lostpointercapture", hw), Uw.isConnected && Uw.hasPointerCapture(Dw) && Uw.releasePointerCapture(Dw), uw(null)
          },
          gw = () => {
            Zw(), ow.current && window.addEventListener("pointerup", Ew, {
              once: !0
            })
          };
        pw.current = gw, Uw.setPointerCapture(Dw), window.addEventListener("pointermove", ew), window.addEventListener("pointerup", Qw), window.addEventListener("lostpointercapture", hw)
      }), []);
      return {
        drag: Dw,
        press: Lw,
        consumeClick: (0, Fw.useCallback)((() => ow.current), [])
      }
    }

    function aU() {
      const ww = (0, fP.k)(BP.f),
        [Pw, Uw] = (0, qP.v)(VP),
        Fw = ww ? xP : Pw,
        Dw = JP(Fw, xP) ? null : () => {
          Uw(xP)
        };
      return {
        narrow: ww,
        layout: Fw,
        setLayout: Uw,
        reset: Dw
      }
    }

    function AU(ww) {
      const {
        layout: Pw
      } = aU();
      return function(ww, Pw) {
        const Uw = TP(ww, Pw);
        return iP.flatMap((ww => Uw[ww].map((ww => ww.active))))
      }(Pw, ww)
    }

    function lU(ww) {
      let {
        panels: Pw,
        worldExpanded: Uw,
        children: Dw
      } = ww;
      const {
        t: uw
      } = (0, aw.F)(), {
        narrow: jw,
        layout: pw,
        setLayout: ow
      } = aU(), Lw = !jw && !Uw, Kw = zP.filter((ww => !1 !== Pw[ww])), tw = ww => Pw[ww], [ew] = (0, Fw.useState)((() => new Map)), Qw = (0, Fw.useRef)(pw), hw = (0, Fw.useRef)(null);
      JP(Qw.current, pw) || (hw.current ??= function(ww) {
        const Pw = [],
          Uw = document.activeElement;
        let Fw = null;
        for (const Dw of ww) {
          for (const ww of Dw.querySelectorAll("*")) 0 === ww.scrollTop && 0 === ww.scrollLeft || Pw.push([ww, ww.scrollTop, ww.scrollLeft]);
          Uw instanceof HTMLElement && Dw.contains(Uw) && (Fw = () => Uw)
        }
        return () => {
          var ww, Uw;
          for (const [Fw, Dw, uw] of Pw) Fw.scrollTop = Dw, Fw.scrollLeft = uw;
          null === (ww = Fw) || void 0 === ww || null === (Uw = ww()) || void 0 === Uw || Uw.focus({
            preventScroll: !0
          })
        }
      }(ew.values())), (0, Fw.useLayoutEffect)((() => {
        var ww;
        Qw.current = pw, null === (ww = hw.current) || void 0 === ww || ww.call(hw), hw.current = null
      }), [pw]);
      const [Ew, Zw] = (0, Fw.useState)(null);
      (0, Fw.useEffect)((() => {
        if (!Ew) return;
        const ww = setTimeout((() => {
          Zw(null)
        }), 5e3);
        return () => {
          clearTimeout(ww)
        }
      }), [Ew]);
      const gw = (0, Fw.useCallback)(((ww, Pw) => {
          Zw({
            front: ww,
            content: uw("codeEditorPanels:joinedForCode", {
              panel: uw(YP[ww]),
              group: uw(YP[Pw])
            })
          })
        }), [uw]),
        Ww = (0, Fw.useCallback)(((ww, Pw, Uw) => {
          ow(OP(VP.get(), ww, Pw)), Uw && "join" in Pw && gw(ww, Pw.join)
        }), [ow, gw]),
        {
          drag: nw,
          press: Aw,
          consumeClick: lw
        } = sU(pw, Kw, Ww),
        dw = (0, Fw.useRef)(null);
      dw.current = (ww, Pw) => {
        const Uw = Pw.target;
        Lw && Uw.closest("[data-panel-drag]") && !Uw.closest("button, a, input, textarea, select, label, [role='button'], [data-pad-focusable]") && Aw(ww, Pw)
      };
      const Hw = ww => {
          let Pw = ew.get(ww);
          return Pw || (Pw = document.createElement("div"), Pw.className = "CodeEditorPanelHost", Pw.addEventListener("pointerdown", (Pw => {
            dw.current(ww, Pw)
          })), ew.set(ww, Pw)), Pw
        },
        qw = (ww, Pw) => {
          const Uw = function(ww, Pw, Uw, Fw) {
            const Dw = vP(ww, Uw),
              uw = TP(ww, Pw)[Dw],
              jw = Fw.groups[Uw];
            if (!uw.some((ww => 1 === ww.ids.length && ww.ids[0] === Uw)) || !jw) return null;
            const pw = GP(Dw);
            return (uw.length > 1 ? (pw ? jw.height : jw.width) < 160 : pw ? Fw.codeWidth < 280 : Fw.code.height < 160) ? LU(Object.keys(Fw.groups).filter((ww => ww !== Uw)), jw, Fw) : null
          }(Pw, Kw, ww, nU(Hw(ww).closest(".CodeEditorMainArea")));
          return Uw ? (gw(ww, Uw), OP(Pw, ww, {
            join: Uw
          })) : Pw
        },
        Mw = (0, Fw.useRef)(null),
        mw = Kw.join();
      (0, Fw.useLayoutEffect)((() => {
        const ww = Mw.current;
        Mw.current = Kw;
        const Pw = Kw.filter((Pw => ww && !ww.includes(Pw)));
        if (jw || 0 === Pw.length) return;
        const Uw = VP.get(),
          Fw = Pw.reduce(cP, Uw),
          Dw = 1 === Pw.length ? qw(Pw[0], Fw) : Fw;
        JP(Dw, Uw) || ow(Dw)
      }), [mw, jw]);
      const fw = Object.fromEntries(Kw.map((ww => [ww, tw(ww).close]))),
        Bw = TP(pw, Kw),
        zw = ww => CP(pw, ww.ids[0]).ids[0],
        Yw = function(ww) {
          const Pw = Pw => ww[Pw].flatMap((ww => ww.ids)),
            Uw = ww => {
              const Uw = Pw(ww);
              return Uw.length > 0 ? XP.find((ww => {
                let [Pw] = ww;
                return Uw.includes(Pw)
              }))[1] : "0px"
            },
            Fw = Pw("left").some((ww => "chat" !== ww));
          return {
            left: Uw("left"),
            right: Fw ? `min(${Uw("right")}, calc(70% - ${Uw("left")}))` : Uw("right"),
            top: bP(Pw("top")),
            bottom: bP(Pw("bottom"))
          }
        }(Bw),
        Sw = ww => Bw[ww].length > 0 && (0, iw.jsx)(PU, {
          dock: ww,
          groups: Bw[ww],
          groupKey: zw,
          size: Yw[ww],
          hostFor: Hw,
          closers: fw,
          worldExpanded: Uw,
          movable: Lw,
          onPress: Aw,
          consumeClick: lw,
          activate: rP,
          hint: Ew
        });
      return (0, iw.jsxs)(iw.Fragment, {
        children: [Sw("left"), (0, iw.jsxs)("div", {
          className: sw()("CodeEditorCentre", {
            HoldsWorld: [...Bw.top, ...Bw.bottom].some((ww => ww.ids.includes("worldView")))
          }),
          children: [Sw("top"), (0, iw.jsx)("div", {
            className: "CodeEditorCentreRow",
            children: Dw
          }), Sw("bottom")]
        }), Sw("right"), nw && (0, iw.jsx)(QU, {
          drag: nw
        }), Kw.map((ww => (0, mP.createPortal)(tw(ww).content, Hw(ww), ww)))]
      })
    }

    function dU(ww) {
      let {
        label: Pw,
        hint: Uw
      } = ww;
      return (0, iw.jsxs)("span", {
        className: "CodeEditorOptionText",
        children: [(0, iw.jsx)("span", {
          children: Pw
        }), (0, iw.jsx)("span", {
          className: "CodeEditorOptionHint",
          children: Uw
        })]
      })
    }

    function HU(ww) {
      let {
        label: Pw,
        hint: Uw,
        checked: Fw,
        onChange: Dw
      } = ww;
      return (0, iw.jsxs)("label", {
        className: "CodeEditorMoreOptionsRow CodeEditorOptionSwitch",
        children: [(0, iw.jsx)(dU, {
          label: Pw,
          hint: Uw
        }), (0, iw.jsx)(lP.b, {
          checked: Fw,
          onChange: ww => {
            Dw(ww.target.checked)
          }
        })]
      })
    }

    function qU(ww) {
      let {
        setting: Pw,
        label: Uw,
        hint: Fw
      } = ww;
      const [Dw, uw] = (0, qP.v)(Pw);
      return (0, iw.jsx)(HU, {
        label: Uw,
        hint: Fw,
        checked: Dw,
        onChange: uw
      })
    }

    function MU() {
      const {
        t: ww
      } = (0, aw.F)(), Pw = (0, AP.c)(), Uw = (0, AP.d)();
      return Pw ? (0, iw.jsx)(iw.Fragment, {
        children: ["logs", "errors"].map((Fw => {
          var Dw;
          const uw = sP.t[Fw],
            jw = Pw.state.rules.find((ww => ww.key === uw));
          return jw ? (0, iw.jsx)(HU, {
            label: ww("logs" === Fw ? "codeEditorConsole:logsInChat" : "codeEditorConsole:errorsInChat"),
            hint: ww("codeEditorConsole:inChatHint"),
            checked: null !== (Dw = Uw.get(uw)) && void 0 !== Dw ? Dw : !0 === jw.value,
            onChange: ww => {
              Uw.hold(uw, ww, Pw.send({
                type: "setRule",
                key: uw,
                value: ww
              }, `rule:${uw}`))
            }
          }, uw) : null
        }))
      }) : null
    }

    function mU() {
      const {
        t: ww
      } = (0, aw.F)(), {
        reset: Pw
      } = aU();
      return Pw ? (0, iw.jsxs)("div", {
        className: "CodeEditorMoreOptionsRow",
        children: [(0, iw.jsx)(dU, {
          label: ww("codeEditorPanels:panelLayout"),
          hint: ww("codeEditorPanels:panelLayoutHint")
        }), (0, iw.jsx)(Ew.k, {
          className: "CodeEditorButton",
          onClick: Pw,
          children: ww("codeEditorPanels:resetLayout")
        })]
      }) : null
    }

    function fU(ww) {
      let {
        engine: Pw,
        onSetEngine: Uw,
        aiHints: Fw,
        isWorldCode: Dw,
        variation: uw
      } = ww;
      const {
        t: jw
      } = (0, aw.F)(), [pw] = (0, qP.v)(qP.f), {
        answer: ow,
        hasPlayer: Lw
      } = (0, HP.i)(dP.h);
      return (0, iw.jsxs)("div", {
        className: "CodeEditorMoreOptions",
        children: [(0, iw.jsx)(PP.c, {
          children: jw("codeEditor:moreOptions")
        }), Pw && (0, iw.jsx)(HU, {
          label: jw("codeEditorEngine:toggle"),
          hint: jw("codeEditorEngine:toggleHint"),
          checked: "ses" === Pw,
          onChange: ww => {
            Uw(ww ? "ses" : "quickjs")
          }
        }), Fw && (0, iw.jsx)(HU, {
          label: jw("codeEditorAiHints:toggle"),
          hint: jw("codeEditorAiHints:toggleHint"),
          checked: Fw.shown,
          onChange: Fw.setShown
        }), Fw && Lw && (0, iw.jsx)(HU, {
          label: jw("aiHelperSafetyCheck:toggle"),
          hint: jw("aiHelperSafetyCheck:toggleHint"),
          checked: !0 === ow,
          onChange: MP.g
        }), Fw && qP.f.canChange && (0, iw.jsx)(HU, {
          label: jw("codeEditorAiKeySafetyCheck:toggle"),
          hint: jw("codeEditorAiKeySafetyCheck:toggleHint"),
          checked: pw,
          onChange: MP.c
        }), (0, iw.jsx)(qU, {
          setting: qP.j,
          label: jw("codeEditorConsole:errorNotes"),
          hint: jw("codeEditorConsole:errorNotesHint")
        }), (0, iw.jsx)(qU, {
          setting: qP.o,
          label: jw("codeEditorConsole:logNotes"),
          hint: jw("codeEditorConsole:logNotesHint")
        }), Dw && (0, iw.jsxs)(iw.Fragment, {
          children: [(0, iw.jsx)(qU, {
            setting: qP.r,
            label: jw("codeEditorWhatRan:toggle"),
            hint: jw("codeEditorWhatRan:toggleHint")
          }), (0, iw.jsx)(MU, {})]
        }), (0, iw.jsx)(mU, {}), uw && (0, iw.jsxs)("div", {
          className: "CodeEditorMoreOptionsRow",
          children: [(0, iw.jsx)(aP.g, {
            label: "codeEditor:variationLabel",
            children: (0, iw.jsx)(eP.e, {
              className: "CodeEditorVariationInput",
              maxLength: 32,
              defaultValue: uw.name,
              onValueChange: uw.setName,
              onEnter: uw.reload
            })
          }), (0, iw.jsx)(Ew.F, {
            className: "CodeEditorButton",
            onClick: uw.reload,
            children: jw("codeEditor:reloadAsVariation")
          })]
        })]
      })
    }
    var BU = Uw(1825),
      zU = Uw(38232),
      YU = Uw(38238);

    function SU(ww) {
      let {
        close: Pw
      } = ww;
      const {
        t: Uw
      } = (0, aw.F)(), Fw = [{
        name: Uw("codeEditor:welcomeTutorial"),
        tutorial: "welcome"
      }, {
        name: Uw("codeEditor:docsOverviewTutorial"),
        tutorial: "docsOverview"
      }, {
        name: Uw("codeEditorAiTutorial:tutorialName"),
        tutorial: "aiHelperOverview"
      }];
      return (0, iw.jsxs)("div", {
        className: "PromptGenericPopup CodeEditorTutorialsPopup",
        children: [(0, iw.jsx)(PP.c, {
          children: Uw("codeEditor:tutorialsTitle")
        }), (0, iw.jsx)("div", {
          className: "CodeEditorTutorialsList",
          children: Fw.map((ww => (0, iw.jsx)(Ew.g, {
            className: "CodeEditorTutorialsListButton",
            onClick: () => {
              Pw(), (0, YU.I)(ww.tutorial)
            },
            children: ww.name
          }, ww.tutorial)))
        })]
      })
    }
    var iU = Uw(36);

    function kU() {
      const {
        t: ww
      } = (0, aw.F)();
      return (0, iw.jsxs)("div", {
        className: "WinterGameJamDescription",
        children: [(0, iw.jsx)("p", {
          children: ww("winterGameJam:enter")
        }), (0, iw.jsx)("p", {
          children: ww("winterGameJam:prize")
        })]
      })
    }
    const xU = "winterGameJamPopupShown",
      GU = ["welcome", "docsOverview", "aiHelperOverview"];

    function vU(ww) {
      let {
        onExport: Pw
      } = ww;
      const {
        t: Uw
      } = (0, aw.F)(), Dw = (0, Fw.useRef)(null), uw = (0, Fw.useRef)(Pw);
      uw.current = Pw;
      const jw = () => {
        iU.h.setItem(xU, !0), Dw.current = function(ww) {
          let {
            onPublish: Pw
          } = ww;
          return zw.NotificationProvider.showCustomPopup({
            body: ww => (0, iw.jsx)(Bw.g, {
              className: "WinterGameJamPopup",
              title: "winterGameJam:title",
              subtitle: (0, iw.jsx)(kU, {}),
              confirm: {
                text: "winterGameJam:publish",
                onClick: () => {
                  ww(), Pw()
                }
              }
            }),
            unlockPointerKey: "winterGameJam",
            middleScreenPopupContainerClassName: Ow.b
          })
        }({
          onPublish: () => {
            uw.current("Holiday")
          }
        })
      };
      return (0, Fw.useEffect)((() => {
        const ww = () => {
          !0 === iU.h.getItem(xU) || GU.some((ww => null !== (0, YU.m)(ww))) || zw.NotificationProvider.hasPopup() || jw()
        };
        let Pw = setTimeout(ww, 0);
        const Uw = () => {
            clearTimeout(Pw), Pw = setTimeout(ww, 0)
          },
          Fw = (0, YU.L)(Uw),
          uw = zw.NotificationProvider.subscribePopupChanges(Uw);
        return () => {
          var ww;
          clearTimeout(Pw), Fw(), uw(), null === (ww = Dw.current) || void 0 === ww || ww.tearDownNotification()
        }
      }), []), (0, iw.jsxs)(Ew.g, {
        className: "CodeEditorButton WinterGameJamButton",
        ariaLabel: Uw("winterGameJam:button"),
        onClick: jw,
        children: [(0, iw.jsx)(fw.b, {
          name: "snowflake"
        }), (0, iw.jsx)("span", {
          className: "WinterGameJamButtonLabel",
          children: Uw("winterGameJam:button")
        })]
      })
    }
    var CU = Uw(833),
      yU = Uw(2581),
      RU = Uw(41815),
      OU = Uw(5552);
    const cU = (0, Fw.forwardRef)((function(ww, Pw) {
      let {
        value: Uw,
        onChange: Fw,
        onSubmit: Dw,
        placeholder: uw,
        maxLength: jw,
        rows: pw = 2,
        allowNewLines: ow = !1,
        onKeyDown: Lw,
        before: Kw
      } = ww;
      const {
        t: tw
      } = (0, aw.F)(), ew = "" !== Uw.trim(), Qw = () => {
        ew && Dw()
      };
      return (0, iw.jsxs)("div", {
        className: "PanelPromptInputRow",
        children: [Kw, (0, iw.jsx)("textarea", {
          ref: Pw,
          className: "PanelPromptInput",
          value: Uw,
          maxLength: jw,
          rows: pw,
          placeholder: uw,
          spellCheck: !1,
          autoComplete: "off",
          onChange: ww => {
            Fw(ow ? ww.target.value : ww.target.value.replace(/\r?\n/g, " "))
          },
          onKeyDown: ww => {
            ww.nativeEvent.isComposing || 229 === ww.nativeEvent.keyCode ? ww.stopPropagation() : "Escape" !== ww.key && (ww.stopPropagation(), null === Lw || void 0 === Lw || Lw(ww), ww.defaultPrevented || "Enter" !== ww.key || ow && ww.shiftKey || (ww.preventDefault(), Qw()))
          }
        }), (0, iw.jsx)(Ew.g, {
          className: "PanelPromptSend",
          disabled: !ew,
          onClick: Qw,
          ariaLabel: tw("codeEditorPanels:send"),
          children: (0, iw.jsx)(fw.b, {
            name: "arrow-up"
          })
        })]
      })
    }));

    function TU(ww) {
      let {
        inputRef: Pw
      } = ww;
      const {
        t: Uw
      } = (0, aw.F)(), {
        messages: Dw,
        reportedPlayers: uw,
        channel: jw
      } = (0, OU.o)(), [pw, ow] = (0, Fw.useState)(""), Lw = (0, Fw.useRef)({
        stepsBack: 0,
        text: ""
      });
      return (0, iw.jsxs)("div", {
        className: "CodeEditorChatPanel",
        "data-replay-redact": !0,
        children: [(0, iw.jsx)("div", {
          className: "CodeEditorChatHeader",
          "data-panel-drag": !0,
          children: (0, iw.jsx)("span", {
            className: "CodeEditorChatTitle",
            children: Uw("codeEditorChat:title")
          })
        }), 0 === Dw.length ? (0, iw.jsx)("div", {
          className: "CodeEditorChatEmpty",
          children: Uw("codeEditorChat:empty")
        }) : (0, iw.jsx)("div", {
          className: "ChatMessages CodeEditorChatMessages",
          children: (0, iw.jsx)(RU.c, {
            messages: Dw,
            reportedPlayers: uw
          })
        }), (0, iw.jsx)(cU, {
          ref: Pw,
          value: pw,
          onChange: ow,
          onSubmit: () => {
            (0, OU.l)(pw), ow(""), Lw.current = {
              stepsBack: 0,
              text: ""
            }
          },
          maxLength: mw.Tc,
          rows: 1,
          placeholder: jw ? Uw("touchOnly" === (0, CU.d)() ? "codeEditorChat:channelPlaceholderTouch" : "codeEditorChat:channelPlaceholder", {
            channel: jw.channelName
          }) : Uw("codeEditorChat:placeholder"),
          before: jw && (0, iw.jsx)("button", {
            type: "button",
            className: "CodeEditorChatChannel",
            style: {
              backgroundColor: jw.elementBgColor
            },
            onClick: () => {
              OU.d.selectNextChannel(), Pw.current.focus()
            },
            children: (0, iw.jsx)(yU.d, {
              text: jw.elementContent
            })
          }),
          onKeyDown: ww => {
            const Pw = pw === Lw.current.text;
            if ("ArrowUp" !== ww.key && "ArrowDown" !== ww.key || !Pw && "" !== pw) "Tab" === ww.key && !ww.shiftKey && jw && (ww.preventDefault(), OU.d.selectNextChannel());
            else {
              ww.preventDefault();
              const Uw = Pw ? Lw.current.stepsBack : 0;
              Lw.current = (0, OU.k)(Uw + ("ArrowUp" === ww.key ? 1 : -1)), ow(Lw.current.text)
            }
          }
        })]
      })
    }
    var JU = Uw(18),
      VU = Uw(2590),
      rU = Uw(1644);
    class IU {
      constructor(ww, Pw, Uw) {
        this.measure = ww, this.apply = Pw, this.now = Uw, this.last = null, this.resizedAt = -1 / 0, this.resizing = !1, this.stretchedAt = null
      }
      get rect() {
        var ww, Pw;
        return null !== (ww = null === (Pw = this.last) || void 0 === Pw ? void 0 : Pw.rect) && void 0 !== ww ? ww : null
      }
      sync() {
        const ww = function(ww) {
          const Pw = Math.round(ww.left),
            Uw = Math.round(ww.top);
          return {
            left: Pw,
            top: Uw,
            width: Math.round(ww.right) - Pw,
            height: Math.round(ww.bottom) - Uw
          }
        }(this.measure());
        if (ww.width <= 0 || ww.height <= 0) return;
        const Pw = this.now(),
          Uw = this.last;
        let Fw = {
          width: ww.width,
          height: ww.height
        };
        null === Uw || ww.width === Uw.rect.width && ww.height === Uw.rect.height || (this.resizing = Pw - this.resizedAt < 100, this.resizedAt = Pw);
        const Dw = null !== Uw && this.resizing && Pw - this.resizedAt < 100 && (ww.width !== Uw.bufferSize.width || ww.height !== Uw.bufferSize.height);
        Dw && (this.stretchedAt ??= Pw), Dw && Pw - this.stretchedAt < 250 ? Fw = Uw.bufferSize : this.stretchedAt = null;
        const uw = {
          rect: ww,
          bufferSize: Fw
        };
        var jw, pw;
        null !== Uw && (pw = uw, (jw = Uw).rect.left === pw.rect.left && jw.rect.top === pw.rect.top && jw.rect.width === pw.rect.width && jw.rect.height === pw.rect.height && jw.bufferSize.width === pw.bufferSize.width && jw.bufferSize.height === pw.bufferSize.height) || (this.last = uw, this.apply(uw))
      }
      stop() {
        null !== this.last && (this.last = null, this.apply(null))
      }
    }

    function XU(ww) {
      const {
        style: Pw
      } = document.documentElement;
      for (const [Uw, Fw] of [
          ["--worldViewLeft", null === ww || void 0 === ww ? void 0 : ww.left],
          ["--worldViewTop", null === ww || void 0 === ww ? void 0 : ww.top],
          ["--worldViewWidth", null === ww || void 0 === ww ? void 0 : ww.width],
          ["--worldViewHeight", null === ww || void 0 === ww ? void 0 : ww.height]
        ]) void 0 === Fw ? Pw.removeProperty(Uw) : Pw.setProperty(Uw, `${Fw}px`)
    }
    var NU = Uw(1632);

    function bU(ww) {
      return (0, NU.s)().some((Pw => Pw !== ww))
    }

    function wF(ww, Pw) {
      return ww.map((ww => Pw ? String(ww) : ww.toFixed(1))).join(", ")
    }

    function PF(ww) {
      let {
        freeCamera: Pw,
        picking: Uw,
        hovered: Dw
      } = ww;
      const {
        t: uw
      } = (0, aw.F)(), jw = (0, Fw.useRef)(null), ow = (0, Fw.useRef)(null);
      return (0, Fw.useEffect)((() => {
        const ww = (ww, Pw) => {
            ww.textContent !== Pw && (ww.textContent = Pw)
          },
          Uw = () => {
            const Uw = Pw ? pw.gameBridge.lookup("freeCameraPos", null) : null;
            ww(jw.current, wF(null !== Uw && void 0 !== Uw ? Uw : pw.gameBridge.lookup("localPos", null), !1));
            const Fw = pw.gameBridge.lookup("targetedBlockPos", null);
            ww(ow.current, Fw ? wF(Fw, !0) : "-")
          };
        return Uw(), (0, rU.ab)(Uw)
      }), [Pw]), (0, iw.jsxs)("div", {
        className: "WorldPanelCoordinates",
        children: [(0, iw.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: uw(Pw ? "codeEditorWorld:camera" : "codeEditorWorld:position")
        }), (0, iw.jsx)("span", {
          ref: jw
        }), (0, iw.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: uw("codeEditorWorld:lookingAt")
        }), (0, iw.jsx)("span", {
          ref: ow,
          hidden: Uw
        }), Uw && (0, iw.jsxs)(iw.Fragment, {
          children: [(0, iw.jsx)("span", {
            children: Dw ? wF(Dw.pos, !0) : "-"
          }), Dw && (0, iw.jsx)("span", {
            className: "WorldPanelCoordsName",
            children: Dw.name
          })]
        })]
      })
    }
    var UF = Uw(42225),
      FF = Uw(1966);

    function DF(ww) {
      const Pw = ww.currentTarget.getBoundingClientRect();
      return {
        x: (ww.clientX - Pw.left) / Pw.width,
        y: (ww.clientY - Pw.top) / Pw.height
      }
    }

    function uF(ww) {
      const [Pw, Uw] = (0, Fw.useState)(!1), [Dw, uw] = (0, Fw.useState)(null), jw = (0, Fw.useRef)(null);
      (0, Fw.useEffect)((() => {
        if (!Pw) return;
        let ww = null,
          Uw = null,
          Fw = 1 / 0;
        const Dw = (0, rU.X)((Pw => {
          Fw += Pw;
          const Dw = jw.current;
          if (Dw === Uw && Fw < 100) return;
          Uw = Dw, Fw = 0;
          const ow = Dw && pw.gameBridge.lookup("blockAtViewPoint", Dw);
          var Lw, Kw;
          (Lw = ow) === (Kw = ww) || null !== Lw && null !== Kw && Lw.name === Kw.name && (0, UF.i)(Lw.pos, Kw.pos) && (0, UF.i)(Lw.normal, Kw.normal) || (ww = ow, uw(ow), pw.gameBridge.send("setBlockHighlight", ow))
        }));
        return () => {
          Dw(), null !== ww && pw.gameBridge.send("setBlockHighlight", null), uw(null)
        }
      }), [Pw]);
      const ow = (0, Fw.useCallback)((() => {
        Uw(!1)
      }), []);
      gU(Pw, ow);
      const Lw = Fw => {
          if (!Pw) return;
          const Dw = pw.gameBridge.lookup("blockAtViewPoint", DF(Fw));
          null !== Dw && (Uw(!1), ww(Dw.pos))
        },
        Kw = Pw ? (0, FF.f)(Lw, "pointerup") : null,
        tw = {
          onPointerDown: ww => {
            null === Kw || void 0 === Kw || Kw.onPointerDown(ww)
          },
          onPointerMove: ww => {
            jw.current = DF(ww)
          },
          onPointerLeave: () => {
            jw.current = null
          },
          onPointerUp: null === Kw || void 0 === Kw ? void 0 : Kw.onPointerUp,
          onClick: ww => {
            "pointerType" in ww.nativeEvent && "touch" === ww.nativeEvent.pointerType || Lw(ww)
          }
        };
      return {
        picking: Pw,
        setPicking: Uw,
        hovered: Dw,
        slotHandlers: tw
      }
    }

    function jF(ww) {
      pw.gameBridge.send("setFreeCameraMovesFly", ww)
    }

    function pF(ww) {
      let {
        shown: Pw,
        inView: Uw,
        setShown: jw,
        canInsertCode: pw,
        unlock: ow
      } = ww;
      const {
        t: Kw
      } = (0, aw.F)(), {
        isTouchScreen: tw
      } = (0, JU.p)(["isTouchScreen"]), ew = (0, Fw.useRef)(null), Qw = (0, Fw.useCallback)((() => {
        var ww;
        null === (ww = ew.current.closest(".CodeEditorBg").querySelector(".cm-content")) || void 0 === ww || ww.focus()
      }), []), {
        control: Zw,
        take: gw,
        release: Ww,
        blocked: nw
      } = function(ww, Pw) {
        const [Uw, Dw] = (0, Fw.useState)("none"), jw = (0, Fw.useRef)("none"), [pw, ow] = (0, Fw.useState)(!1), Lw = ww => {
          jw.current = ww, Dw(ww)
        }, Kw = (0, Fw.useCallback)((() => {
          const Uw = jw.current;
          "none" !== Uw && (Lw("none"), (0, NU.y)(Pw.request), "mouse" === Uw && ww())
        }), [ww, Pw]), tw = (0, Fw.useCallback)((ww => {
          bU(Pw.request) ? ow(!0) : (Lw("mouse" === ww && "touchOnly" !== (0, CU.d)() ? "mouse" : "touch"), (0, NU.w)(Pw.request))
        }), [Pw]);
        return (0, uw.i)("pointerLockUpdate", (ww => {
          ww && "touch" === jw.current && "touchOnly" !== (0, CU.d)() ? Lw("mouse") : ww || "mouse" !== jw.current || Kw()
        })), (0, Fw.useEffect)((() => {
          if (!pw) return;
          const ww = () => {
            bU(Pw.request) || ow(!1)
          };
          return ww(), (0, NU.n)(ww)
        }), [pw, Pw]), gU("none" !== Uw, Kw), (0, Fw.useEffect)((() => {
          if ("none" === Uw) return;
          const ww = ww => {
            (0, ZU.isTextEntry)(ww.target) && Kw()
          };
          return document.addEventListener("focusin", ww), () => {
            document.removeEventListener("focusin", ww)
          }
        }), [Uw, Kw]), (0, Fw.useEffect)((() => (document.addEventListener("pointerlockerror", Kw), () => {
          document.removeEventListener("pointerlockerror", Kw)
        })), [Kw]), (0, Fw.useEffect)((() => () => {
          "none" !== jw.current && Pw.wanted() && (0, NU.y)(Pw.request)
        }), [Pw]), {
          control: Uw,
          take: tw,
          release: Kw,
          blocked: pw
        }
      }(Qw, ow), Aw = (0, fP.k)(BP.f);
      (0, Fw.useEffect)((() => {
        "touch" !== Zw || "shown" !== Pw || Aw ? "none" === Zw && "expanded" === Pw && jw("shown") : jw("expanded")
      }), [Zw, Aw]),
      function(ww, Pw, Uw) {
        const Dw = (0, Fw.useRef)(Pw);
        Dw.current = Pw;
        const uw = (0, Fw.useRef)(null);
        (0, Fw.useLayoutEffect)((() => {
          if (!Uw) return;
          const Pw = new IU((() => ww.current.getBoundingClientRect()), (ww => {
            var Pw;
            "none" !== Dw.current && XU(null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.rect) && void 0 !== Pw ? Pw : null), (0, rU.eb)().setGameView(ww)
          }), (() => performance.now()));
          uw.current = Pw, Pw.sync();
          const Fw = (0, rU.T)((() => {
            Pw.sync()
          }));
          return () => {
            Fw(), JU.d.set({
              worldPanelHud: null
            }), Pw.stop(), uw.current = null
          }
        }), [ww, Uw]), (0, Fw.useLayoutEffect)((() => {
          const ww = uw.current;
          ww && (ww.sync(), XU("none" === Pw ? null : ww.rect), JU.d.set({
            worldPanelHud: Pw
          }))
        }), [Pw, Uw])
      }(ew, "touch" === Zw ? "touchControls" : "none", Uw), (0, Fw.useEffect)((() => {
        Uw || Ww()
      }), [Uw, Ww]);
      const {
        picking: lw,
        setPicking: dw,
        hovered: Hw,
        slotHandlers: {
          onPointerDown: qw,
          ...Mw
        }
      } = uF((ww => {
        Dw.l.Kt("CodeEditorInsertText", {
          text: `[${ww.join(", ")}]`,
          focus: !tw
        }), (0, BP.f)() && jw("hidden")
      })), mw = function() {
        const {
          allowed: ww,
          movesFly: Pw
        } = (0, Lw.i)("freeCamera"), Uw = (0, Fw.useRef)(Pw), Dw = (0, Fw.useRef)(Pw);
        return Dw.current !== Pw && (Dw.current = Pw, Uw.current = Pw), (0, Fw.useEffect)((() => () => {
          Uw.current && jF(!1)
        }), []), {
          allowed: ww,
          on: Pw,
          toggle: () => {
            Uw.current = !Pw, jF(!Pw)
          }
        }
      }(), Bw = (0, hw.n)("hideCoordinates"), zw = (0, Lw.i)("localPlayerAlive"), Yw = !zw || nw;
      (0, Fw.useEffect)((() => {
        zw || Ww()
      }), [zw, Ww]), (0, Fw.useEffect)((() => {
        !Yw && pw && Uw || dw(!1)
      }), [Yw, pw, Uw, dw]);
      const Sw = mw.on ? Ew.n : Ew.g,
        kw = lw ? Ew.n : Ew.g;
      return (0, iw.jsxs)("div", {
        className: "WorldPanel",
        children: [(0, iw.jsxs)("div", {
          className: "WorldPanelHeader",
          "data-panel-drag": !0,
          children: [(0, iw.jsx)("span", {
            className: "WorldPanelTitle",
            children: Kw("codeEditorWorld:title")
          }), "touch" === Zw && !Aw && (0, iw.jsx)(Ew.g, {
            className: "WorldPanelButton",
            onClick: Ww,
            children: Kw("codeEditorWorld:backToCode")
          }), !Yw && mw.allowed && !tw && (0, iw.jsx)(BU.f, {
            tooltipInner: Kw("codeEditorWorld:freeCameraTooltip"),
            hoverOnly: !0,
            children: (0, iw.jsx)(Sw, {
              className: "WorldPanelButton",
              ariaPressed: mw.on,
              ariaLabel: Kw("codeEditorWorld:freeCamera"),
              onClick: mw.toggle,
              children: (0, iw.jsx)(fw.b, {
                name: "video"
              })
            })
          }), !Yw && pw && (0, iw.jsx)(BU.f, {
            tooltipInner: Kw("codeEditorWorld:pickTooltip"),
            hoverOnly: !0,
            children: (0, iw.jsxs)(kw, {
              className: "WorldPanelButton",
              ariaPressed: lw,
              onClick: () => {
                Ww(), dw(!lw)
              },
              children: [(0, iw.jsx)(fw.b, {
                name: "crosshairs"
              }), Kw("codeEditorWorld:pick")]
            })
          })]
        }), !Bw && (0, iw.jsx)(PF, {
          freeCamera: mw.on,
          picking: lw,
          hovered: Hw
        }), (0, iw.jsxs)("div", {
          ref: ew,
          className: sw()("WorldPanelSlot", {
            TouchControl: "touch" === Zw,
            Picking: lw
          }),
          onPointerDown: ww => {
            0 !== ww.button || Yw || lw || gw(ww.pointerType), qw(ww)
          },
          ...Mw,
          children: [!Yw && !lw && (0, iw.jsx)("div", {
            className: "WorldPanelCrosshair",
            children: "+"
          }), !Yw && "touch" !== Zw && (0, iw.jsxs)("div", {
            className: "WorldPanelHint",
            children: [lw && Kw(tw ? "codeEditorWorld:tapToPick" : "codeEditorWorld:clickToPick"), !lw && "none" === Zw && !mw.on && Kw(tw ? "codeEditorWorld:tapToPlay" : "codeEditorWorld:clickToPlay"), !lw && "none" === Zw && mw.on && Kw("codeEditorWorld:clickToFly"), "mouse" === Zw && (0, iw.jsxs)(iw.Fragment, {
              children: [(0, iw.jsx)(VU.e, {
                noaAction: "OpenLobbyLeaderboard"
              }), Kw("codeEditorWorld:backToCode")]
            })]
          }), Yw && (0, iw.jsxs)("div", {
            className: "WorldPanelWaiting",
            children: [(0, iw.jsx)("span", {
              children: Kw(zw ? "codeEditorWorld:gameWaiting" : "codeEditorWorld:died")
            }), (0, iw.jsx)(Ew.g, {
              onClick: EU.i,
              children: Kw("codeEditorWorld:toGame")
            })]
          })]
        })]
      })
    }
    var oF = Uw(5074);
    var LF = Uw(42233),
      KF = Uw(42239);

    function tF(ww) {
      return "notStarted" === ww.verdict || "failed" === ww.verdict || "notRun" === ww.verdict
    }

    function eF(ww, Pw) {
      return "pending" === Pw.verdict ? ww("codeEditorConsole:blockRunPending", {
        n: Pw.id
      }) : "failed" === Pw.verdict ? ww("codeEditorConsole:blockRunFailed", {
        n: Pw.id
      }) : "notRun" === Pw.verdict ? void 0 === Pw.reason ? ww("codeEditorConsole:blockRunNotRun", {
        n: Pw.id
      }) : ww("codeEditorConsole:blockRunNotRunBecause", {
        n: Pw.id,
        reason: Pw.reason
      }) : ww("codeEditorConsole:blockRunRan", {
        n: Pw.id
      })
    }

    function QF(ww, Pw) {
      return "pending" === Pw.verdict ? ww("codeEditorConsole:runPending", {
        n: Pw.id
      }) : tF(Pw) ? ww("failed" === Pw.verdict ? "codeEditorConsole:runFailed" : "codeEditorConsole:runNotStarted", {
        n: Pw.id
      }) : "unchanged" === Pw.verdict ? ww("codeEditorConsole:runUnchanged", {
        n: Pw.id
      }) : Pw.callbacks.length > 0 ? ww("codeEditorConsole:runRunning", {
        n: Pw.id,
        callbacks: Pw.callbacks.join(", ")
      }) : ww("codeEditorConsole:runRunningNoCallbacks", {
        n: Pw.id
      })
    }
    const hF = (0, Fw.memo)((function(ww) {
      let {
        entry: Pw,
        goToLine: Uw
      } = ww;
      const {
        t: Dw
      } = (0, aw.F)(), [uw, jw] = (0, Fw.useState)(!1), pw = (0, KF.h)(Pw.kind), {
        location: ow
      } = Pw;
      return (0, iw.jsxs)("div", {
        className: sw()("ConsoleRow", {
          ConsoleRowError: pw,
          ConsoleRowNotice: "notice" === Pw.kind,
          ConsoleRowResult: "result" === Pw.kind
        }),
        children: [(0, iw.jsxs)("div", {
          className: "ConsoleRowMain",
          children: [void 0 !== Pw.callback && (0, iw.jsx)("span", {
            className: "ConsoleRowCallback",
            children: Pw.callback
          }), (0, iw.jsx)("span", {
            className: "ConsoleRowText",
            children: pw ? (0, LF.d)(Pw.text, void 0, void 0 === Pw.callback).text : Pw.text
          }), Pw.count > 1 && (0, iw.jsxs)("span", {
            className: "ConsoleRowCount",
            "aria-label": Dw("codeEditorConsole:repeats", {
              count: Pw.count
            }),
            children: ["\xd7", Pw.count]
          }), ow && (0, iw.jsx)("button", {
            type: "button",
            className: "ConsoleRowLine",
            "aria-label": Pw.codeBlock ? Dw("codeEditorConsole:goToBlockLine", {
              line: ow.line
            }) : Dw("codeEditorConsole:goToLine", {
              path: ow.path,
              line: ow.line
            }),
            onClick: () => {
              Uw(ow)
            },
            children: Pw.codeBlock ? Dw("codeEditorConsole:blockLine", {
              line: ow.line
            }) : `${ow.path}:${ow.line}`
          }), pw && (0, iw.jsx)("button", {
            type: "button",
            className: "ConsoleRowDetails",
            "aria-expanded": uw,
            onClick: () => {
              jw(!uw)
            },
            children: Dw(uw ? "codeEditorConsole:hideDetails" : "codeEditorConsole:showDetails")
          })]
        }), uw && (0, iw.jsx)("pre", {
          className: "ConsoleRowRaw",
          children: Pw.text
        })]
      })
    }));

    function EF(ww) {
      var Pw;
      let {
        state: Uw,
        filter: Dw,
        codeBlock: uw,
        goToLine: jw
      } = ww;
      const {
        t: pw
      } = (0, aw.F)(), ow = (0, Fw.useRef)(null), Lw = (0, Fw.useRef)(!0), Kw = (0, Fw.useRef)(0);
      (0, Fw.useLayoutEffect)((() => {
        const ww = ow.current;
        Lw.current && (ww.scrollTop = ww.scrollHeight)
      }), [Uw.entries, Uw.runs, Dw]), (0, Fw.useEffect)((() => {
        const ww = ow.current,
          Pw = new ResizeObserver((() => {
            Lw.current && (ww.scrollTop = ww.scrollHeight)
          }));
        return Pw.observe(ww), () => {
          Pw.disconnect()
        }
      }), []);
      const tw = new Map;
      for (const Fw of Uw.entries) {
        if (!(0, KF.e)(Fw, Dw)) continue;
        const ww = tw.get(Fw.runId);
        ww ? ww.push(Fw) : tw.set(Fw.runId, [Fw])
      }
      const ew = ww => (0, iw.jsx)(hF, {
        entry: ww,
        goToLine: jw
      }, ww.id);
      return (0, iw.jsx)("div", {
        className: "ConsoleListView",
        children: (0, iw.jsxs)("div", {
          ref: ow,
          className: "ConsoleList",
          onScroll: ww => {
            const Pw = ww.currentTarget,
              Uw = Pw.scrollTop < Kw.current;
            Kw.current = Pw.scrollTop, Lw.current = Pw.scrollHeight - Pw.scrollTop - Pw.clientHeight < 8 || Lw.current && !Uw
          },
          children: [(null !== (Pw = tw.get(0)) && void 0 !== Pw ? Pw : []).map(ew), Uw.runs.map((ww => {
            var Pw;
            return (0, iw.jsxs)(Fw.Fragment, {
              children: [(0, iw.jsx)("div", {
                className: sw()("ConsoleRunDivider", {
                  ConsoleRunFailed: tF(ww)
                }),
                children: uw ? eF(pw, ww) : QF(pw, ww)
              }), (null !== (Pw = tw.get(ww.id)) && void 0 !== Pw ? Pw : []).map(ew)]
            }, ww.id)
          }))]
        })
      })
    }

    function ZF(ww) {
      let {
        store: Pw,
        codeBlock: Uw,
        run: Dw,
        goToLine: uw
      } = ww;
      const {
        t: jw
      } = (0, aw.F)(), pw = function(ww) {
        const [Pw, Uw] = (0, Fw.useState)((() => ww.getState()));
        return (0, Fw.useEffect)((() => {
          const Pw = ww.subscribe((() => {
            Uw(ww.getState())
          }));
          return Uw(ww.getState()), Pw
        }), [ww]), Pw
      }(Pw), [ow, Lw] = (0, Fw.useState)("all"), Kw = 0 === pw.entries.length && 0 === pw.runs.length;
      return (0, iw.jsxs)("div", {
        className: "CodeEditorConsolePanel",
        "data-replay-redact": !0,
        children: [(0, iw.jsxs)("div", {
          className: "CodeEditorConsoleHeader",
          "data-panel-drag": !0,
          children: [(0, iw.jsx)("span", {
            className: "CodeEditorConsoleTitle",
            children: jw("codeEditorConsole:title")
          }), Dw && (0, iw.jsx)(BU.f, {
            tooltipInner: jw(Uw ? "codeEditorConsole:blockRunTooltip" : "codeEditorConsole:runTooltip"),
            hoverOnly: !0,
            children: (0, iw.jsxs)(Ew.n, {
              className: "CodeEditorConsoleButton",
              onClick: Dw,
              children: [(0, iw.jsx)(fw.b, {
                name: "play"
              }), jw("codeEditorConsole:run")]
            })
          }), (0, iw.jsx)(BU.f, {
            tooltipInner: jw("codeEditorConsole:clearTooltip"),
            hoverOnly: !0,
            children: (0, iw.jsx)(Ew.g, {
              className: "CodeEditorConsoleButton",
              ariaLabel: jw("codeEditorConsole:clear"),
              onClick: () => {
                Pw.clear()
              },
              children: (0, iw.jsx)(fw.b, {
                name: "trash-can"
              })
            })
          })]
        }), (0, iw.jsx)("div", {
          className: "CodeEditorConsoleFilters",
          children: (0, iw.jsx)(oF.c, {
            options: [{
              value: "all",
              label: jw("codeEditorConsole:filterAll")
            }, {
              value: "errors",
              label: jw("codeEditorConsole:filterErrors")
            }, {
              value: "logs",
              label: jw("codeEditorConsole:filterLogs")
            }],
            value: ow,
            onChange: Lw,
            ariaLabel: jw("codeEditorConsole:filterLabel"),
            keepsFocus: !0
          })
        }), Kw && (0, iw.jsx)("div", {
          className: "CodeEditorConsoleEmpty",
          children: jw(Dw ? Uw ? "codeEditorConsole:blockEmpty" : "codeEditorConsole:empty" : "codeEditorConsole:emptyViewOnly")
        }), !Kw && (0, iw.jsx)(EF, {
          state: pw,
          filter: ow,
          codeBlock: Uw,
          goToLine: uw
        })]
      })
    }
    var gF = Uw(42243);

    function WF(ww) {
      let {
        store: Pw,
        codeBlock: Uw,
        run: Dw,
        goToLine: uw
      } = ww;
      const [jw, pw] = (0, qP.v)(qP.g), ow = null !== Pw && jw, Lw = (0, Fw.useCallback)((() => {
        pw(!0), rP("console")
      }), [pw]), Kw = (0, Fw.useCallback)((() => {
        pw(!1)
      }), [pw]), tw = (0, Fw.useCallback)((() => {
        jw ? Kw() : Lw()
      }), [jw, Kw, Lw]);
      (0, Fw.useEffect)((() => {
        if (null !== Pw) return function(ww, Pw, Uw) {
          var Fw, Dw;
          if (!Pw) {
            let ww = 0;
            return gF.g.subscribeErrors((Pw => {
              let {
                mine: Fw,
                runId: Dw
              } = Pw;
              Fw && Dw !== ww && !(0, BP.f)() && (ww = Dw, Uw())
            }))
          }
          let uw = null !== (Fw = null === (Dw = ww.getState().runs.at(-1)) || void 0 === Dw ? void 0 : Dw.id) && void 0 !== Fw ? Fw : 0;
          return ww.subscribe((() => {
            const Pw = ww.getState().runs.at(-1);
            "failed" !== (null === Pw || void 0 === Pw ? void 0 : Pw.verdict) || Pw.id === uw || (0, BP.f)() || (uw = Pw.id, Uw())
          }))
        }(Pw, Uw, Lw)
      }), [Pw, Uw, Lw]);
      const ew = (0, Fw.useCallback)((ww => {
        let {
          path: Pw,
          line: Uw,
          column: Fw
        } = ww;
        uw(Pw, Uw, void 0 === Fw ? void 0 : Fw - 1)
      }), [uw]);
      return {
        shown: ow,
        toggle: tw,
        close: Kw,
        render: () => Pw && (0, iw.jsx)(ZF, {
          store: Pw,
          codeBlock: Uw,
          run: Dw,
          goToLine: ew
        })
      }
    }
    var nF = Uw(5559),
      sF = Uw(3435),
      aF = Uw(42262),
      AF = Uw(42251),
      lF = Uw(42258);

    function dF(ww) {
      return ww.join(",")
    }
    const HF = {
      entries: [],
      runs: [],
      activity: null
    };
    class qF {
      constructor() {
        this.state = HF, this.nextRunId = 1, this.merger = new AF.b, this.listeners = new Set, this.getState = () => this.state, this.subscribe = ww => (this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }), this.clear = () => {
          this.merger.forgetRepeats();
          const ww = this.state.runs.at(-1);
          this.setState({
            ...this.state,
            entries: [],
            runs: this.state.runs.filter((Pw => Pw === ww || (0, KF.k)(Pw)))
          })
        }
      }
      startRun(ww) {
        this.merger.forgetRepeats();
        const Pw = {
            id: this.nextRunId++,
            startedAt: ww,
            verdict: "pending",
            callbacks: [],
            mine: !0
          },
          Uw = [...this.state.runs, Pw],
          Fw = Uw.length > 50 ? Uw[0].id : null;
        return this.setState({
          ...this.state,
          runs: null === Fw ? Uw : Uw.slice(1),
          entries: null === Fw ? this.state.entries : this.state.entries.filter((ww => ww.runId > Fw))
        }), Pw
      }
      settle(ww, Pw) {
        const Uw = this.state.runs.find((Pw => {
          let {
            id: Uw
          } = Pw;
          return Uw === ww
        }));
        Uw && (0, KF.k)(Uw) && this.setState({
          ...this.state,
          runs: this.state.runs.map((ww => ww === Uw ? {
            ...ww,
            ...Pw
          } : ww))
        })
      }
      addLine(ww, Pw, Uw) {
        var Fw, Dw, uw;
        const jw = null === (Fw = Pw.codeBlock) || void 0 === Fw ? void 0 : Fw.line,
          pw = void 0 === jw ? Pw : {
            ...Pw,
            location: {
              path: aF.d,
              line: jw
            }
          },
          ow = null !== (Dw = null === (uw = this.state.runs.at(-1)) || void 0 === uw ? void 0 : uw.id) && void 0 !== Dw ? Dw : 0,
          {
            entries: Lw,
            runs: Kw
          } = this.merger.add(this.state.entries, this.state.runs, pw, ww, ow, Uw);
        this.setState({
          ...this.state,
          entries: Lw,
          runs: Kw
        })
      }
      setState(ww) {
        this.state = ww;
        for (const Pw of this.listeners) Pw()
      }
    }
    const MF = new class {
      constructor(ww) {
        this.deps = ww, this.blocks = new Map, this.leaveArmed = !1, ww.source.subscribeChat((ww => {
          this.addLine(ww)
        })), ww.source.subscribeRuns((ww => {
          this.settleRun(ww)
        }))
      }
      forBlock(ww) {
        return this.blockAt(ww)
      }
      startRun(ww) {
        const Pw = this.blockAt(ww),
          Uw = Pw.startRun(this.deps.now());
        return this.deps.setTimeout((() => {
          Pw.settle(Uw.id, {
            verdict: "notRun"
          })
        }), gF.d), Uw.id
      }
      blockAt(ww) {
        this.armLeave();
        const Pw = dF(ww);
        let Uw = this.blocks.get(Pw);
        return Uw || (Uw = new qF, this.blocks.set(Pw, Uw)), Uw
      }
      armLeave() {
        this.leaveArmed || (this.leaveArmed = !0, this.deps.onNextLeave((() => {
          this.leaveArmed = !1, this.blocks.clear()
        })))
      }
      settleRun(ww) {
        var Pw;
        null === (Pw = this.blocks.get(dF(ww.pos))) || void 0 === Pw || Pw.settle(ww.runId, {
          verdict: ww.verdict,
          ..."notRun" === ww.verdict && null !== ww.reason ? {
            reason: ww.reason
          } : {}
        })
      }
      addLine(ww) {
        let {
          content: Pw,
          worldCodeOutput: Uw
        } = ww;
        var Fw;
        null !== Uw && void 0 !== Uw && Uw.codeBlock && (null === (Fw = this.blocks.get(dF(Uw.codeBlock.pos))) || void 0 === Fw || Fw.addLine((0, nF.b)(Pw), Uw, this.deps.now()))
      }
    }({
      source: new lF.e,
      onNextLeave: sF.d,
      now: Date.now,
      setTimeout: (ww, Pw) => {
        window.setTimeout(ww, Pw)
      }
    });

    function mF(ww) {
      let {
        Tt: Pw,
        setWorld: Uw,
        toggleWorld: Fw,
        aiShown: Dw,
        closeAi: uw
      } = ww;
      const {
        t: jw
      } = (0, aw.F)(), pw = Dw ? "ai" : "hidden" !== Pw ? "world" : "code", ow = [{
        value: "code",
        label: jw("codeEditorWorld:codePane")
      }, {
        value: "world",
        label: jw("codeEditorWorld:title")
      }];
      Dw && ow.push({
        value: "ai",
        label: jw("codeEditorWorld:aiPane")
      });
      return (0, iw.jsx)("div", {
        className: "CodeEditorPaneSwitch",
        children: (0, iw.jsx)(oF.c, {
          options: ow,
          value: pw,
          onChange: ww => {
            "world" !== ww ? (Dw && uw(), Uw("hidden")) : "hidden" === Pw ? Fw() : uw()
          },
          ariaLabel: jw("codeEditorWorld:panes"),
          keepsFocus: !0
        })
      })
    }
    var fF = Uw(1612),
      BF = Uw(2921);

    function zF(ww) {
      let {
        forceOpen: Pw,
        children: Uw
      } = ww;
      const {
        t: Dw
      } = (0, aw.F)(), [uw, jw] = (0, Fw.useState)(!1), pw = uw || Pw, ow = (0, Fw.useRef)(null), Lw = (0, Fw.useRef)(null), Kw = (0, Fw.useCallback)((() => {
        jw(!1)
      }), []);
      return (0, BF.e)(ow, Kw), gU(uw, Kw), (0, fF.r)("popup", Lw, Kw, pw), (0, iw.jsxs)("div", {
        ref: ow,
        className: "CodeEditorWindowsMenu",
        children: [(0, iw.jsx)(BU.f, {
          tooltipInner: Dw("codeEditorPanels:windowsTooltip"),
          placement: "top",
          hideTooltip: pw,
          children: (0, iw.jsxs)(Ew.F, {
            className: "CodeEditorButton",
            ariaExpanded: pw,
            onClick: () => {
              jw(!uw)
            },
            children: [Dw("codeEditorPanels:windows"), (0, iw.jsx)(fw.b, {
              name: "caret-up",
              className: "CodeEditorWindowsCaret"
            })]
          })
        }), pw && (0, iw.jsx)(ew.d, {
          level: 3,
          surface: "raised",
          ref: Lw,
          className: "CodeEditorWindowsList",
          children: Uw
        })]
      })
    }
    const YF = (0, Fw.forwardRef)((function(ww, Pw) {
      let {
        id: Uw,
        shown: Fw,
        toggle: Dw,
        className: uw
      } = ww;
      const {
        t: jw
      } = (0, aw.F)();
      return (0, iw.jsxs)("label", {
        ref: Pw,
        className: sw()("CodeEditorWindowEntry", uw),
        "data-pad-focusable": !0,
        children: [(0, iw.jsx)(fw.b, {
          name: SP[Uw]
        }), (0, iw.jsx)("span", {
          className: "CodeEditorWindowName",
          children: jw(YP[Uw])
        }), (0, iw.jsx)(lP.b, {
          checked: Fw,
          onChange: Dw
        })]
      })
    }));
    var SF = Uw(38447),
      iF = Uw(6433),
      kF = Uw(1392),
      xF = Uw(1409),
      GF = Uw(38285),
      vF = Uw(38281);
    const CF = {
        request: NU.d,
        wanted: () => (0, xF.f)(kF.b.stack())
      },
      yF = {
        request: NU.f,
        wanted: () => null !== kF.b.topDialog()
      };
    var RF = Uw(1927),
      OF = Uw(2368);

    function cF() {
      return (0, RF.l)(), !0
    }

    function TF(ww, Pw) {
      const Uw = (0, Fw.useRef)(Pw);
      Uw.current = Pw, (0, Fw.useEffect)((() => {
        if (!ww) return;
        const Pw = ww => {
          (0, ZU.isTextEntry)(ww.target) && !(0, OF.d)(ww) && (0, gw.y)(ww.code) && (ww.stopPropagation(), ww.preventDefault(), function(ww) {
            const Pw = Uw => {
              Uw.code === ww && ("keyup" === Uw.type ? (window.removeEventListener("keydown", Pw, !0), window.removeEventListener("keyup", Pw, !0)) : Uw.repeat && Uw.stopPropagation())
            };
            window.addEventListener("keydown", Pw, !0), window.addEventListener("keyup", Pw, !0)
          }(ww.code), Uw.current())
        };
        window.addEventListener("keydown", Pw, !0);
        const Fw = (0, EU.c)(cF);
        return () => {
          window.removeEventListener("keydown", Pw, !0), Fw()
        }
      }), [ww])
    }
    var JF = Uw(42270),
      VF = Uw(1972),
      rF = Uw(4321);
    const IF = (0, Fw.lazy)((() => Promise.all([Uw.e(374), Uw.e(371), Uw.e(373), Uw.e(370), Uw.e(123), Uw.e(372), Uw.e(138), Uw.e(165), Uw.e(369)]).then((() => Uw(55379))))),
      XF = (0, Fw.lazy)((() => Promise.all([Uw.e(117), Uw.e(119), Uw.e(120), Uw.e(118), Uw.e(376)]).then((() => Uw(55561))))),
      NF = (0, Fw.lazy)((() => Promise.all([Uw.e(374), Uw.e(373), Uw.e(123), Uw.e(119), Uw.e(120), Uw.e(118), Uw.e(372), Uw.e(138), Uw.e(121)]).then((() => Uw(55570)))));

    function bF(ww) {
      return pw.gameBridge.query("worldCodeAiChunk", ww)
    }

    function wD() {
      return pw.gameBridge.query("worldCodeAiGameState", null)
    }

    function PD(ww) {
      const {
        gsUrl: Pw,
        gameNameWithVariation: Uw,
        lobbyName: Fw
      } = LP();
      return (0, tw.postJsonWithMetricsCookiesAndJsonResponse)(`${Pw}/code/get-lobby-code`, Kw.Lc["get-lobby-code"].toBuffer({
        gameNameWithVariation: Uw,
        lobbyName: Fw,
        path: ww
      }), {
        retries: 1
      })
    }

    function UD(ww, Pw) {
      void 0 !== ww && Pw && (0, VF.reportAnalyticsClick)({
        id: "code_editor.open",
        value: ww
      })
    }
    let FD = !1;
    const DD = [],
      uD = {
        message: "You do not have permission to view the code.",
        type: "warning"
      },
      jD = (0, Fw.memo)((function(ww) {
        var Pw, Uw, nw, Yw;
        let {
          show: vw,
          onOpen: yw,
          onClose: Rw,
          isLobbyCode: Jw
        } = ww;
        const Vw = (0, Fw.useRef)(""),
          [rw, Iw] = (0, Fw.useState)(null),
          Xw = (0, Fw.useRef)(Jw),
          [PP, UP] = (0, Fw.useState)({
            message: null,
            type: null
          }),
          [FP, DP] = (0, Fw.useState)(""),
          uP = PP.message ? PP : {
            message: FP,
            type: "warning"
          },
          [jP, oP] = (0, Fw.useState)(!0),
          [tP, eP] = (0, qP.v)(qP.l),
          [QP, hP] = (0, qP.v)(qP.e),
          [EP, sP] = (0, Fw.useState)(!1),
          [aP, AP] = (0, Fw.useState)(!1),
          lP = (0, Fw.useRef)(null),
          dP = (0, Fw.useRef)(!1);
        (0, Fw.useEffect)((() => {
          var ww;
          aP && dP.current && (dP.current = !1, null === (ww = lP.current) || void 0 === ww || ww.focus())
        }), [aP]);
        const HP = (0, SF.d)(),
          MP = (0, Fw.useRef)(null),
          mP = (0, Fw.useRef)(null);
        (0, Fw.useEffect)((() => {
          vw && Sw.b && (MP.current = null)
        }), [vw]);
        const {
          worldPanelHud: fP
        } = (0, JU.p)(["worldPanelHud"]), YP = (0, kF.i)(), SP = ww => {
          !vw || "Wt" === ww && Jw && Sw.b || (MP.current = ww, LU.current = !0)
        };
        (0, uw.i)("OpenReportMenu", (() => {
          SP("Wt")
        })), (0, uw.i)("OpenStoreFromCodeEditor", (() => {
          SP("store")
        })), (0, Fw.useEffect)((() => {
          const ww = MP.current,
            Pw = (0, xF.n)(YP);
          null === ww || "Wt" === ww && ("makeReport" === Pw || "makeDiscordReport" === Pw) || "store" === ww && (Sw.b ? YP.some((ww => "page" === ww.kind)) : null !== (0, xF.p)(YP)) || (MP.current = null, YP.every((ww => "pause" === ww.kind)) ? Jw ? (mP.current = NU.current, Dw.l.Kt("EditLobbyCode", {
            pos: rw
          })) : Dw.l.Kt("EditCodeBlock", {
            pos: rw,
            canChangePos: Xw.current
          }) : (0, YU.B)())
        }), [YP, Jw, rw]), (0, Fw.useEffect)((() => {
          if (vw) return () => {
            mP.current = null
          }
        }), [vw]);
        const [iP, kP] = function() {
          const [ww, Pw] = (0, Fw.useState)(FD);
          return (0, uw.i)("CodeEditorAiHelperShown", (ww => {
            Pw(ww)
          })), [ww, (0, Fw.useCallback)((ww => {
            FD = ww, Dw.l.Kt("CodeEditorAiHelperShown", ww)
          }), [])]
        }(), [xP, GP] = (0, Fw.useState)(null), [vP, CP] = (0, Fw.useState)([]), [yP, RP] = (0, Fw.useState)(0), [OP, cP] = (0, Fw.useState)(0), [TP, JP] = (0, Fw.useState)(""), VP = (0, Fw.useRef)(null), [IP, XP] = (0, Fw.useState)(Jw ? JF.h : null), NP = Jw || null !== rw, bP = (0, hw.n)("canEditCode"), wU = (0, hw.n)("canUseDevCreativeItems"), PU = (0, zU.k)("welcome"), UU = (0, zU.k)("docsOverview"), FU = UU ? "docsOverview" : "welcome", DU = null !== UU && void 0 !== UU ? UU : PU, uU = !!bP && ("docsButton" === DU || "hideDocsButton" === DU), jU = (0, zU.k)("aiHelperOverview"), pU = jU ? "aiHelperOverview" : "welcome", oU = null !== jU && void 0 !== jU ? jU : PU, LU = (0, Fw.useRef)(!1), KU = (0, Fw.useRef)(!1), tU = (0, Fw.useRef)(null), [eU, QU] = (0, Fw.useState)(""), [hU, ZU] = (0, Fw.useState)(!1), [gU, WU] = (0, Fw.useState)(null), nU = (0, Lw.i)("connectedGame"), sU = Jw && bP && "classic" === nU.gameNameWithVariation && !(0, Aw.I)(nU.lobbyName), [aU, dU] = (0, Fw.useState)(null), [HU, qU] = (0, Fw.useState)({
          [lw.g]: ""
        }), [MU, mU] = (0, Fw.useState)(void 0), iU = `${nU.gameNameWithVariation}/${nU.lobbyName}`;
        (0, Fw.useEffect)((() => {
          mU(void 0)
        }), [iU]);
        const [kU, xU] = (0, Fw.useState)({
          assets: {},
          revision: 0
        }), GU = (0, Fw.useRef)(kU), CU = (0, Fw.useCallback)((ww => {
          var Pw;
          ww.revision < GU.current.revision || (GU.current = ww, xU(ww), DP(ww.startupError ? `Schematics could not load: ${ww.startupError}` : ""), null === (Pw = tF.current) || void 0 === Pw || Pw.onLobbyFilesChanged({
            ...FF.current,
            ...(0, Cw.m)(ww.assets)
          }))
        }), []), [yU, RU] = (0, Fw.useState)(lw.g), [OU, cU] = (0, Fw.useState)(null), [VU, rU] = (0, Fw.useState)(null), IU = (0, Fw.useRef)(!1), XU = (0, Fw.useRef)(null), NU = (0, Fw.useRef)(yU);
        NU.current = yU;
        const bU = (0, Fw.useRef)(OU);
        bU.current = OU;
        const wF = OU ? null : gU,
          PF = wF && !wF.engineLocked ? wF.worldCodeEngine : null,
          UF = (0, Fw.useRef)(VU);
        UF.current = VU;
        const FF = (0, Fw.useRef)(HU);
        FF.current = HU;
        const DF = (0, Fw.useRef)(null),
          uF = (0, Fw.useRef)(null),
          [jF, oF] = (0, Fw.useState)(!1),
          LF = (0, bw.q)(),
          KF = (0, Fw.useRef)([]),
          tF = (0, Fw.useRef)(null),
          eF = (0, Fw.useRef)(null),
          QF = (0, Fw.useRef)(null);

        function hF(ww) {
          UP(ww), clearTimeout(tU.current), tU.current = setTimeout((() => {
            UP({
              message: null,
              type: null
            })
          }), 3e3)
        }
        const EF = (0, Fw.useCallback)((function() {
            let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            IU.current && XU.current && (pw.gameBridge.send("sendCodeCollab", {
              sF: dw.b.Leave,
              aF: (0, dw.r)(XU.current),
              Bp: !!ww || null
            }), IU.current = !1, XU.current = null), dU(null)
          }), []),
          ZF = (0, Fw.useCallback)((ww => {
            const Pw = {
              kind: "lobby",
              path: ww
            };
            XU.current = Pw, RU(ww), Vw.current = "", pw.gameBridge.send("sendCodeCollab", {
              sF: dw.b.Join,
              aF: (0, dw.r)(Pw)
            }), IU.current = !0
          }), []),
          nF = (0, Fw.useCallback)((ww => {
            var Pw;
            const Uw = null === (Pw = eF.current) || void 0 === Pw ? void 0 : Pw.collabState;
            return Uw && "lobby" === Uw.docKey.kind && Uw.docKey.path === ww && NU.current === ww ? Promise.resolve({
              doc: Uw.doc,
              version: Uw.version,
              clientID: Uw.clientID,
              docKey: Uw.docKey,
              httpConfig: Uw.httpConfig
            }) : new Promise(((Pw, Uw) => {
              const Fw = setTimeout((() => {
                  KF.current = KF.current.filter((ww => ww !== Dw)), Uw(new Error(`Timed out joining ${ww}`))
                }), 15e3),
                Dw = Uw => {
                  "lobby" === Uw.docKey.kind && Uw.docKey.path === ww && (clearTimeout(Fw), KF.current = KF.current.filter((ww => ww !== Dw)), Pw(Uw))
                };
              KF.current.push(Dw), NU.current !== ww ? (EF(!0), ZF(ww)) : IU.current || ZF(ww)
            }))
          }), [ZF, EF]),
          sF = (0, Fw.useCallback)((async function(ww, Pw) {
            let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1e4;
            const Fw = Date.now();
            let Dw = ww in FF.current;
            for (; Dw !== Pw;) {
              if (Date.now() - Fw > Uw) throw new Error(`Timed out waiting for lobby path ${ww} present=${Pw}`);
              await (0, wP.H)(50), Dw = ww in FF.current
            }
          }), []),
          AF = (0, Fw.useCallback)((ww => {
            const Pw = FF.current,
              Uw = lw.g in Pw && lw.j in Pw;
            if (!(0, Hw.k)(ww) || Uw) {
              if (NU.current === ww) {
                var Fw;
                const Dw = Uw && (0, Hw.k)(ww) ? ww === lw.g ? lw.j : lw.g : null !== (Fw = (0, Hw.e)(Pw)) && void 0 !== Fw ? Fw : lw.g;
                uF.current = {
                  fromPath: ww,
                  toPath: Dw
                }, RU(Dw)
              }
              pw.gameBridge.send("sendCodeCollab", {
                sF: dw.b.DeleteFile,
                aF: (0, dw.r)({
                  kind: "lobby",
                  path: NU.current
                }),
                zp: ww
              })
            }
          }), []),
          lF = (0, Fw.useCallback)((ww => {
            mP.current = null, cU(null), rU(null), !Jw || ww === NU.current && IU.current || (EF(!0), ZF(ww))
          }), [Jw, EF, ZF]),
          dF = (0, Fw.useCallback)(((ww, Pw) => {
            const Uw = Gw.g[ww],
              Fw = Uw && Pw in Uw.files ? Pw : "index.ts";
            if (ww !== bU.current || Fw !== UF.current) {
              var Dw;
              if (ww !== bU.current) null === (Dw = tF.current) || void 0 === Dw || Dw.stopContinuousSync(), EF(!0);
              cU(ww), rU(Fw)
            }
          }), [EF]),
          HF = (0, Fw.useCallback)((ww => {
            var Pw;
            const Uw = NU.current,
              Fw = FF.current[Uw],
              Dw = IU.current && !bU.current && Uw in ww && void 0 !== Fw ? {
                ...ww,
                [Uw]: Fw
              } : ww;
            qU(Dw);
            const uw = DF.current;
            if (uw && uw in ww) DF.current = null, uw !== NU.current && lF(uw);
            else if (!(NU.current in ww) && IU.current && !bU.current) {
              var jw;
              lF(null !== (jw = (0, Hw.e)(ww)) && void 0 !== jw ? jw : lw.g)
            }
            null === (Pw = tF.current) || void 0 === Pw || Pw.onLobbyFilesChanged({
              ...Dw,
              ...(0, Cw.m)(GU.current.assets)
            })
          }), [lF]),
          qF = (0, Fw.useCallback)((() => PD(NU.current).then((async ww => {
            if (!IU.current || !ww.files) return null;
            HF(ww.files);
            const Pw = await KP({
              action: "state"
            });
            return CU(Pw), {
              ...ww.files,
              ...(0, Cw.m)(Pw.assets)
            }
          })).catch((ww => (console.error("[CodeCollab] Failed to fetch lobby files via HTTP", ww), hF({
            message: "Could not refresh the file list",
            type: "warning"
          }), null)))), [HF, CU]),
          fF = () => {
            Rw()
          },
          BF = vw && (0, rF.i)(YP);
        TF(BF, fF), (0, Fw.useEffect)((() => {
          if (DP(""), !vw || !Jw) return;
          let ww = !1;
          return GU.current = {
            assets: {},
            revision: 0
          }, xU(GU.current), KP({
            action: "state"
          }).then((Pw => {
            ww || CU(Pw)
          })).catch((Pw => {
            console.error("Could not load project schematics", Pw), ww || DP("Could not load schematics. Reopen the Code Editor to retry.")
          })), () => {
            ww = !0
          }
        }), [vw, Jw, CU]);
        const RF = (0, Fw.useCallback)((function() {
            let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            XU.current && ("lobby" === XU.current.kind && gF.g.startRun(), pw.gameBridge.send("sendCodeCollab", {
              sF: dw.b.Submit,
              aF: (0, dw.r)(XU.current),
              ...ww ? {
                HF: "keepOpen"
              } : {}
            }))
          }), []),
          OF = function() {
            let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
            "exportButton" === PU && ((0, YU.f)("exportButton"), LU.current = !0), (0, ow.h)(ww), KU.current = !0, fF()
          },
          VF = (0, Fw.useCallback)((() => {
            if (!XU.current || "lobby" !== XU.current.kind) return;
            const ww = eU.trim();
            (0, qw.w)(ww) ? (pw.gameBridge.send("sendCodeCollab", {
              sF: dw.b.ReloadAsVariation,
              aF: (0, dw.r)(XU.current),
              HF: ww
            }), ZU(!1)) : hF({
              message: "Variation must be 1-32 characters: A-Z, a-z, 0-9, _, -",
              type: "warning"
            })
          }), [eU]),
          jD = (0, Fw.useCallback)((ww => {
            pw.gameBridge.send("sendCodeCollab", {
              sF: dw.b.SetEngine,
              aF: (0, dw.r)({
                kind: "lobby",
                path: NU.current
              }),
              HF: ww
            })
          }), []),
          pD = (0, Fw.useCallback)((ww => {
            if (!bU.current && bP && (Xw.current || Jw)) {
              if (Jw) {
                var Pw;
                const Uw = (0, Hw.r)(FF.current, NU.current),
                  Fw = (0, Mw.l)(ww, Uw);
                return Vw.current = Fw, qU((ww => ({
                  ...ww,
                  [NU.current]: Fw
                }))), void(null === (Pw = tF.current) || void 0 === Pw || Pw.onDocTextChanged(NU.current, Fw))
              }
              Vw.current = ww, JP(ww)
            }
          }), [bP, Jw]);
        (0, uw.i)("EditLobbyCode", (ww => {
          var Pw;
          let {
            pos: Uw,
            source: Fw
          } = ww;
          Zw.featureFlags.canSeePlayerWrittenText && Jw && (EF(), Iw(Uw), Vw.current = "", qU({
            [lw.g]: ""
          }), WU(null), RU(lw.g), cU(null), rU(null), DF.current = null, uF.current = null, null === (Pw = tF.current) || void 0 === Pw || Pw.stopContinuousSync(), Sw.b && (0, xF.i)(kF.b.stack(), jw.p.WORLD_CODE) || yw(), UD(Fw, Sw.b || "lobbyCodeEditor" === (0, xF.n)(kF.b.stack())), ZF(lw.g))
        })), (0, uw.i)("EditCodeBlock", (ww => {
          let {
            pos: Pw,
            canChangePos: Uw,
            source: Fw
          } = ww;
          if (Zw.featureFlags.canSeePlayerWrittenText && !Jw)
            if (EF(), null !== Pw && (Pw = [...Pw]), Iw(Pw), Xw.current = Uw, null !== Pw) {
              var Dw;
              Vw.current = "", JP(""), yw(), UD(Fw, "codeEditor" === (null === (Dw = kF.b.topDialog()) || void 0 === Dw ? void 0 : Dw.menu));
              const ww = {
                  kind: "codeBlock",
                  pos: Pw
                },
                uw = (0, dw.r)(ww);
              VP.current !== uw && (VP.current = uw, CP([]), cP(yP)), XP((0, JF.d)(uw, [Pw[0], Pw[1], Pw[2]], !!Uw)), XU.current = ww, pw.gameBridge.send("sendCodeCollab", {
                sF: dw.b.Join,
                aF: (0, dw.r)(ww)
              }), IU.current = !0
            } else vw && Rw()
        })), (0, uw.i)("codeCollabRejoin", (ww => {
          const Pw = XU.current ? (0, dw.r)(XU.current) : null;
          Pw && ww.docKey === Pw && (Vw.current = ww.doc, Jw || JP(ww.doc), dU((Pw => Pw ? {
            ...Pw,
            doc: ww.doc,
            version: ww.version,
            clientID: (0, xw.d)()
          } : Pw)))
        })), (0, uw.i)("codeCollab", (ww => {
          var Pw;
          const Uw = XU.current ? (0, dw.r)(XU.current) : null;
          if (ww.type === dw.e.LobbyFilesChanged && Jw) {
            if ("string" !== typeof ww.files) return void qF();
            try {
              HF(JSON.parse(ww.files))
            } catch (ow) {
              console.error("[CodeCollab] Failed to parse lobby files", ow), qF()
            }
            return
          }
          if (ww.type === dw.e.EngineSettings && Jw) return void WU(gP(ww.engineSettings));
          const Fw = ww.type === dw.e.Joined ? (0, dw.h)(ww.docKey) : null,
            uw = Jw && "lobby" === (null === (Pw = XU.current) || void 0 === Pw ? void 0 : Pw.kind) && (0, Hw.k)(XU.current.path) && "lobby" === (null === Fw || void 0 === Fw ? void 0 : Fw.kind) && (0, Hw.k)(Fw.path);
          if (!Uw || ww.docKey === Uw || uw)
            if (ww.type !== dw.e.ForceClose) {
              if (vw)
                if (ww.type === dw.e.Joined) {
                  var jw;
                  const Lw = JSON.parse(ww.peers),
                    ew = ww.existingCursors ? JSON.parse(ww.existingCursors) : [],
                    Qw = (0, xw.d)(),
                    hw = LP(),
                    {
                      gsUrl: Ew,
                      gameNameWithVariation: Zw,
                      lobbyName: gw
                    } = hw,
                    Ww = null !== (jw = (0, dw.h)(ww.docKey)) && void 0 !== jw ? jw : XU.current;
                  Ww && (XU.current = Ww, "lobby" === Ww.kind && (RU(Ww.path), NU.current = Ww.path));
                  const nw = Ww || (Jw ? {
                    kind: "lobby",
                    path: NU.current
                  } : {
                    kind: "codeBlock",
                    pos: rw
                  });

                  function sw(Pw) {
                    var Uw, Fw;
                    if (Pw.schematicId && mU(Pw.schematicId), !IU.current) return;
                    const Dw = null !== (Uw = Pw.code) && void 0 !== Uw ? Uw : "",
                      uw = null !== (Fw = Pw.collabVersion) && void 0 !== Fw ? Fw : 0;
                    Vw.current = Dw, Jw || JP(Dw), Jw && Pw.files ? qU(Pw.files) : Jw && qU((ww => ({
                      ...ww,
                      [NU.current]: Dw
                    })));
                    const jw = {
                      doc: Dw,
                      version: uw,
                      clientID: Qw,
                      docKey: nw,
                      peers: Lw,
                      editorCount: ww.editorCount,
                      existingCursors: ew,
                      httpConfig: hw
                    };
                    if (dU(jw), "lobby" === nw.kind) {
                      var pw;
                      const ww = {
                        doc: Dw,
                        version: uw,
                        clientID: Qw,
                        docKey: nw,
                        httpConfig: hw
                      };
                      for (const Pw of [...KF.current]) Pw(ww);
                      null === (pw = tF.current) || void 0 === pw || pw.startWhenReady()
                    }
                    Pw.canSeeCode ? (clearTimeout(tU.current), UP({
                      message: null,
                      type: null
                    })) : function(ww) {
                      clearTimeout(tU.current), UP(ww)
                    }(uD);
                    const ow = mP.current;
                    mP.current = null, Jw && ow && Pw.files && ow in Pw.files && ow !== NU.current && lF(ow)
                  }
                  Jw ? PD(NU.current).then(sw).catch((ww => {
                    console.error("[CodeCollab] Failed to fetch lobby code via HTTP", ww), EF()
                  })) : (0, tw.postJsonWithMetricsCookiesAndJsonResponse)(`${Ew}/code/get-code-block`, Kw.Lc["get-code-block"].toBuffer({
                    gameNameWithVariation: Zw,
                    lobbyName: gw,
                    pos: rw
                  }), {
                    retries: 1
                  }).then(sw).catch((ww => {
                    console.error("[CodeCollab] Failed to fetch code block via HTTP", ww), EF()
                  }))
                } else if (ww.type === dw.e.Presence) {
                if (!Uw) return;
                const aw = JSON.parse(ww.peers);
                dU((Pw => Pw ? {
                  ...Pw,
                  peers: aw,
                  editorCount: ww.editorCount
                } : Pw))
              }
            } else {
              var pw;
              if (!Uw) return;
              vw && Jw && "keptOpen" === ww.updates && Dw.l.Kt("CodeEditorKeepEdits");
              const Aw = XU.current;
              IU.current = !1, XU.current = null, dU(null);
              if (!Jw || "close" === ww.updates) return (0, iF.h)(), void(vw && Rw());
              if (!vw) return;
              const qw = FF.current,
                Mw = uF.current;
              uF.current = null;
              const mw = "lobby" === (null === Aw || void 0 === Aw ? void 0 : Aw.kind) && Aw.path === (null === Mw || void 0 === Mw ? void 0 : Mw.fromPath),
                fw = Mw && (mw || Mw.toPath in qw || (0, Hw.k)(Mw.toPath)) ? Mw.toPath : NU.current in qw ? NU.current : null !== (pw = (0, Hw.e)(qw)) && void 0 !== pw ? pw : lw.g;
              ZF(fw)
            }
        })), (0, uw.i)("WorldLinkedSchematic", (ww => {
          mU(ww)
        })), (0, uw.i)("refetchCode", (() => {
          Zw.featureFlags.canSeePlayerWrittenText && vw && IU.current && (bP || (EF(), Jw ? Dw.l.Kt("EditLobbyCode", {
            pos: rw
          }) : Dw.l.Kt("EditCodeBlock", {
            pos: rw,
            canChangePos: Xw.current
          })))
        }));
        const oD = (0, Fw.useCallback)((() => {
            vw && (sP(!1), window.open("/docs", "_blank", "popup=yes,width=1200,height=800"))
          }), [vw]),
          LD = (0, Fw.useCallback)((() => {
            sP(!1)
          }), []);
        (0, Fw.useEffect)((() => {
          vw && bP && ("docsButton" === DU && EP ? (0, YU.f)("docsButton") : DU && YU.i.includes(DU) && !EP && (sP(!0), kP(!1)))
        }), [vw, bP, DU, EP, kP]);
        const KD = (0, Fw.useCallback)((() => {
          kP(!1)
        }), [kP]);
        (0, Fw.useEffect)((() => {
          vw && bP && NP && ("aiHelperButton" === oU && iP ? (0, YU.f)("aiHelperButton") : oU && YU.b.includes(oU) && !iP && (kP(!0), sP(!1)))
        }), [vw, bP, NP, oU, iP, kP]), (0, Fw.useEffect)((() => {
          if (!BF || !bP) return;
          const ww = Jw ? "worldCode" : "codeBlock";
          return (0, YU.F)(ww, !0), () => {
            (0, YU.F)(ww, !1)
          }
        }), [BF, bP, Jw]), (0, Fw.useEffect)((() => {
          if (vw) return () => {
            LU.current ? LU.current = !1 : (0, YU.B)()
          }
        }), [vw]), (0, Fw.useEffect)((() => {
          (0, YU.H)("exportButton", !!wU)
        }), [wU]);
        const {
          t: tD
        } = (0, aw.F)(), eD = !iP && yP > OP, QD = eD ? Ew.P : Ew.F, hD = (0, Fw.useCallback)(((ww, Pw, Uw) => {
          Dw.l.Kt("CodeEditorGoToLine", {
            path: ww,
            line: Pw,
            column: Uw
          }), Jw && lF(ww)
        }), [Jw, lF]), ED = (0, Fw.useMemo)((() => Jw ? gF.g : rw && MF.forBlock(rw)), [Jw, rw]), ZD = (0, Fw.useCallback)((() => {
          const ww = XU.current;
          "codeBlock" === (null === ww || void 0 === ww ? void 0 : ww.kind) ? Dw.l.Kt("codeCollabRun", {
            docKey: (0, dw.r)(ww),
            runId: MF.startRun(ww.pos)
          }): RF(!0)
        }), [RF]), gD = !!bP && (Jw || !!Xw.current), WD = WF({
          store: ED,
          codeBlock: !Jw,
          run: gD ? ZD : null,
          goToLine: hD
        }), nD = (0, Fw.useCallback)((ww => {
          QF.current = ww
        }), []), sD = function(ww, Pw) {
          const [Uw, Dw] = (0, Fw.useState)(null);
          return (0, Fw.useEffect)((() => {
            if (!Pw) return void Dw(null);
            let Uw = !1;
            return Nw(ww).then((ww => {
              Uw || Dw(ww)
            }), (ww => {
              console.error("[CodeEditor] could not collect the imported plugins", ww), Uw || Dw(null)
            })), () => {
              Uw = !0
            }
          }), [ww, Pw]), Uw
        }(HU, vw);
        (0, Fw.useEffect)((() => {
          sD && OU && !sD.includes(OU) && (cU(null), rU(null), Jw && !IU.current && ZF(NU.current))
        }), [OU, sD, Jw, ZF]), eF.current = {
          collabState: aU,
          ensureJoinedPath: nF,
          waitForLobbyPath: sF,
          pullLobbyFiles: qF,
          t: tD,
          canEditCode: !!bP
        }, tF.current || (tF.current = new pP({
          getLobbyFiles: () => ({
            ...FF.current,
            ...(0, Cw.m)(GU.current.assets)
          }),
          deleteSchematic: async ww => {
            const Pw = await KP({
              action: "remove",
              path: ww,
              expectedRevision: GU.current.revision
            });
            CU(Pw)
          },
          getActivePath: () => NU.current,
          getCollabSnapshot: () => {
            var ww;
            if (bU.current) return null;
            const Pw = null === (ww = eF.current) || void 0 === ww ? void 0 : ww.collabState;
            return Pw ? {
              doc: Pw.doc,
              version: Pw.version,
              clientID: Pw.clientID,
              docKey: Pw.docKey,
              httpConfig: Pw.httpConfig
            } : null
          },
          replaceActiveDoc: (ww, Pw) => {
            var Uw, Fw;
            return null !== (Uw = null === (Fw = QF.current) || void 0 === Fw ? void 0 : Fw.call(QF, ww, Pw)) && void 0 !== Uw && Uw
          },
          ensureJoined: ww => eF.current.ensureJoinedPath(ww),
          createFile: (ww, Pw) => {
            !1 !== (null === Pw || void 0 === Pw ? void 0 : Pw.focus) && (DF.current = ww), pw.gameBridge.send("sendCodeCollab", {
              sF: dw.b.CreateFile,
              aF: (0, dw.r)({
                kind: "lobby",
                path: NU.current
              }),
              zp: ww
            })
          },
          renameFile: (ww, Pw) => {
            const Uw = (0, dw.r)({
              kind: "lobby",
              path: NU.current
            });
            NU.current === ww && (uF.current = {
              fromPath: ww,
              toPath: Pw
            }, RU(Pw)), pw.gameBridge.send("sendCodeCollab", {
              sF: dw.b.RenameFile,
              aF: Uw,
              zp: ww,
              Yp: Pw
            })
          },
          deleteFile: ww => {
            AF(ww)
          },
          waitForLobbyPath: (ww, Pw, Uw) => eF.current.waitForLobbyPath(ww, Pw, Uw),
          pullLobbyFiles: () => eF.current.pullLobbyFiles(),
          setMessage: (ww, Pw) => {
            hF({
              message: ww,
              type: Pw
            })
          },
          onUnlinked: () => {
            oF(!1)
          },
          t: ww => eF.current.t(ww),
          canEditCode: () => eF.current.canEditCode,
          getStorageKey: () => {
            const {
              gameNameWithVariation: ww,
              lobbyName: Pw
            } = pw.gameBridge.latest("connectedGame");
            return (0, bw.g)(ww, Pw)
          }
        }));
        const aD = (0, Fw.useCallback)((async ww => {
            const Pw = tF.current;
            if (!Pw) return !1;
            try {
              return await Pw.writeLobbyFiles(ww)
            } catch (Uw) {
              return console.error("World Code AI: couldn't write the change", Uw), !1
            }
          }), []),
          AD = (0, Fw.useCallback)((async ww => {
            var Pw, Uw;
            const Fw = null === (Pw = ww.find((ww => ww.path === aF.d))) || void 0 === Pw ? void 0 : Pw.text,
              Dw = XU.current;
            return void 0 !== Fw && "codeBlock" === (null === Dw || void 0 === Dw ? void 0 : Dw.kind) && (!(null === (Uw = QF.current) || void 0 === Uw || !Uw.call(QF, (0, dw.r)(Dw), Fw)) && (Vw.current = Fw, JP(Fw), !0))
          }), []),
          lD = (0, Fw.useCallback)((async () => {
            try {
              var ww, Pw;
              const Uw = await PD(lw.g);
              return !1 === Uw.canSeeCode ? null : null !== (ww = Uw.files) && void 0 !== ww ? ww : {
                [lw.g]: null !== (Pw = Uw.code) && void 0 !== Pw ? Pw : ""
              }
            } catch (Uw) {
              return console.error("World Code AI: couldn't read World Code for a code block", Uw), null
            }
          }), []),
          dD = (0, Fw.useMemo)((() => ({
            [aF.d]: TP
          })), [TP]),
          HD = (0, Fw.useCallback)(((ww, Pw) => {
            Dw.l.Kt("CodeEditorGoToLine", {
              path: aF.d,
              line: Pw
            })
          }), []);
        (0, Fw.useEffect)((() => {
          iP && vw && cP(yP)
        }), [iP, vw, yP]);
        const qD = (0, Fw.useCallback)((() => {
            var ww, Pw;
            RF();
            const Uw = (0, Zw.isTouchscreen)() ? "open World Code again" : `press ${null!==(ww=null===(Pw=gw.A.OpenCodeEditor)||void 0===Pw?void 0:Pw[0])&&void 0!==ww?ww:"F8"}`,
              Fw = Jw ? `\ud83e\udd16 Try out your change, then ${Uw} to tell the AI Helper how it went.` : "\ud83e\udd16 Click the code block to try your change, then open it again to tell the AI Helper how it went.";
            Dw.l.Kt("chat", {
              content: [{
                str: Fw,
                style: {
                  color: mw.z.cyanUiText
                }
              }]
            })
          }), [RF, Jw]),
          MD = (0, Fw.useCallback)((ww => {
            const Pw = rw,
              Uw = Xw.current;
            Jw || !Pw || pw.gameBridge.lookup("codeBlockClickable", Pw) ? (0, iF.l)(ww, {
              submit: () => {
                RF(), Dw.l.Kt("chat", {
                  content: [{
                    str: "\ud83e\udd16 Testing your change. The AI Helper comes back in a moment.",
                    style: {
                      color: mw.z.cyanUiText
                    }
                  }]
                }), !Jw && Pw && setTimeout((() => {
                  pw.gameBridge.send("clickCodeBlock", Pw)
                }), 1e3)
              },
              reopen: () => {
                (0, EU.q)() || (Jw ? Dw.l.Kt("EditLobbyCode", {
                  pos: Pw
                }) : Dw.l.Kt("EditCodeBlock", {
                  pos: Pw,
                  canChangePos: Uw
                }))
              }
            }) : qD()
          }), [RF, Jw, rw, qD]),
          mD = (0, Fw.useCallback)((() => {
            kP(!1)
          }), [kP]),
          fD = (0, Fw.useRef)(fF);
        fD.current = fF;
        const BD = (0, Fw.useCallback)((function(ww) {
            let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            Dw.l.Kt("WorldCodeAiDraft", {
              text: ww,
              send: Pw
            }), Sw.b || fD.current(), Dw.l.Kt("EditLobbyCode", {
              pos: rw
            })
          }), [rw]),
          zD = (0, Fw.useCallback)((ww => {
            (!Sw.b || ww.codeBlock && !Jw) && fD.current(), ww.codeBlock ? Dw.l.Kt("EditCodeBlock", {
              pos: [...ww.pos],
              canChangePos: ww.canChangePos
            }) : Dw.l.Kt("EditLobbyCode", {
              pos: rw
            })
          }), [rw, Jw]);
        (0, uw.i)("WorldCodeAiDraft", (ww => {
          Jw && (GP(ww), kP(!0))
        }));
        const YD = !!bP && !!DU && YU.i.includes(DU),
          SD = !!bP && !!oU && YU.b.includes(oU);
        (0, Fw.useEffect)((() => {
          vw && iP && NP && !YD && sP(!1)
        }), [vw, iP, NP, YD]);
        const iD = (0, Fw.useCallback)((() => {
            kP(!1), sP(!1)
          }), [kP]),
          {
            Tt: kD,
            setWorld: xD,
            toggleWorld: GD
          } = function(ww) {
            let {
              showAi: Pw,
              showDocs: Uw,
              showChat: Dw,
              showConsole: uw,
              hideOtherRightPanels: jw
            } = ww;
            const [pw, ow] = (0, Fw.useState)("hidden"), Lw = (0, Fw.useRef)(null), Kw = (0, Fw.useCallback)((() => {
              Lw.current = null, ow((ww => "hidden" === ww ? ww : (0, BP.f)() ? "hidden" : "shown"))
            }), []);
            (0, Fw.useEffect)((() => {
              (Pw || Uw) && Kw()
            }), [Pw, Uw, Kw]), (0, Fw.useEffect)((() => {
              Dw && Kw()
            }), [Dw, Kw]), (0, Fw.useEffect)((() => {
              uw && Kw()
            }), [uw, Kw]);
            const tw = "hidden" !== pw && (0, BP.f)();
            (0, Fw.useLayoutEffect)((() => {
              if (tw) {
                const ww = document.activeElement;
                ww instanceof HTMLElement && ww.closest(".cm-content") && (Lw.current = ww, ww.blur())
              } else {
                var ww;
                null === (ww = Lw.current) || void 0 === ww || ww.focus(), Lw.current = null
              }
            }), [tw]);
            const ew = (0, Fw.useCallback)((() => {
              "hidden" === pw ? (ow("shown"), (0, BP.f)() && jw()) : ow("hidden")
            }), [pw, jw]);
            return {
              Tt: pw,
              setWorld: ow,
              toggleWorld: ew
            }
          }({
            showAi: iP,
            showDocs: EP,
            showChat: aP,
            showConsole: WD.shown,
            hideOtherRightPanels: iD
          }),
          vD = (0, Fw.useCallback)((() => {
            xD("hidden")
          }), [xD]),
          CD = (0, Fw.useCallback)((() => {
            AP(!1)
          }), []),
          yD = iP && null !== IP && NP,
          RD = (0, Fw.useCallback)((() => {
            GP(null)
          }), []),
          [OD, cD] = (0, Fw.useState)(null);
        (0, uw.i)("WorldCodeAiSelection", (ww => {
          vw && (cD(ww), kP(!0), sP(!1))
        }));
        const TD = (0, Fw.useCallback)((() => {
          cD(null)
        }), []);
        (0, Fw.useEffect)((() => gF.g.subscribeErrors((ww => {
          let {
            text: Pw
          } = ww;
          (Jw || null !== VP.current) && (CP((ww => [...ww, Pw].slice(-10))), RP((ww => ww + 1)), (0, iF.g)(Pw))
        }))), [Jw]), (0, Fw.useEffect)((() => {
          if (!vw || !Jw || !LF) return;
          let ww = !1;
          return (async (Pw, Uw) => {
            const Fw = await (null === (Pw = tF.current) || void 0 === Pw ? void 0 : Pw.tryRestoreHandle());
            !ww && Fw && (oF(!0), null === (Uw = tF.current) || void 0 === Uw || Uw.startWhenReady())
          })(), () => {
            ww = !0
          }
        }), [vw, Jw, LF]), (0, Fw.useEffect)((() => {
          var ww;
          vw || (null === (ww = tF.current) || void 0 === ww || ww.stopContinuousSync(), EF(!1), KU.current && (KU.current = !1, pw.gameBridge.send("sendChatMessage", {
            Uj: "//export",
            channelName: null
          })))
        }), [vw, EF]);
        const JD = (0, Fw.useCallback)((async () => {
            if (LF && tF.current) try {
              if (!await tF.current.linkFolder()) return;
              oF(!0), await tF.current.startWhenReady()
            } catch (ww) {
              console.error("[WorldCodeDirectorySync] Link failed", ww), hF({
                message: tD("codeEditor:directorySyncError"),
                type: "warning"
              })
            }
          }), [LF, tD]),
          VD = (0, Fw.useCallback)((async () => {
            tF.current && await tF.current.unlinkFolder()
          }), []),
          rD = (0, Fw.useCallback)((() => {
            LF ? jF ? VD() : JD() : zw.NotificationProvider.showAlertPopup({
              title: "codeEditor:directorySyncUnsupported",
              subtitle: "codeEditor:directorySyncUnsupportedBody",
              confirmText: "general:ok",
              middleScreenPopupContainerClassName: Ow.b
            })
          }), [LF, jF, JD, VD]),
          ID = {
            chat: aP && HP,
            console: WD.shown,
            worldView: "hidden" !== kD,
            docs: EP,
            ai: yD
          },
          XD = AU(zP.filter((ww => ID[ww]))),
          ND = ww => XD.includes(ww),
          bD = ND("worldView") && !(Jw && Sw.b && null !== (0, xF.x)(YP)),
          wu = ww => ID[ww] && !ND(ww),
          Pu = (ww, Pw) => () => {
            wu(ww) ? rP(ww) : Pw()
          },
          Uu = YD && wu("docs") ? "docs" : SD && wu("ai") && "ai";
        (0, Fw.useEffect)((() => {
          Uu && rP(Uu)
        }), [Uu]);
        const Fu = (0, iw.jsx)(pF, {
            shown: kD,
            inView: bD,
            setShown: xD,
            canInsertCode: !!bP && !OU,
            unlock: Jw && Sw.b ? CF : yF
          }),
          Du = (0, iw.jsx)(Fw.Suspense, {
            fallback: (0, iw.jsx)("div", {
              className: "DocsPanel",
              children: (0, iw.jsx)(Ww.d, {})
            }),
            children: (0, iw.jsx)(XF, {
              popOutDocs: oD,
              hideDocs: LD,
              tutorialEnabled: !!bP
            })
          }),
          uu = yD && (0, iw.jsx)(Fw.Suspense, {
            fallback: (0, iw.jsx)("div", {
              className: "CodeEditorPanelLoading",
              children: (0, iw.jsx)(Ww.d, {})
            }),
            children: (0, iw.jsx)(NF, {
              target: IP,
              chatKey: `${nU.gameNameWithVariation}/${nU.lobbyName}/aiHelper`,
              historyKey: `${nU.gameNameWithVariation}/${nU.lobbyName}/${IP.key}`,
              schematicId: MU,
              files: IP.codeBlock ? dD : HU,
              activePath: IP.codeBlock ? aF.d : yU,
              canEdit: !!bP && (IP.codeBlock ? !!Xw.current : !OU),
              isLoaded: null !== aU,
              errors: vP,
              errorCount: yP,
              applyFiles: IP.codeBlock ? AD : aD,
              submit: qD,
              testRun: MD,
              close: mD,
              goToLine: IP.codeBlock ? HD : hD,
              openWorldCode: IP.codeBlock ? BD : void 0,
              readWorldCode: IP.codeBlock ? lD : void 0,
              viewChunk: bF,
              viewGameState: wD,
              openTarget: bP ? zD : void 0,
              draft: xP,
              onDraftUsed: RD,
              selection: OD,
              onSelectionUsed: TD
            }, IP.key)
          }),
          ju = Jw && "hidden" !== kD,
          pu = {
            CodeEditorLight: tP,
            WorldShown: bD,
            WorldTouchControl: "touchControls" === fP,
            ButtonsWrapUpright: Sw.b
          },
          ou = (0, iw.jsxs)(iw.Fragment, {
            children: [(0, iw.jsx)(BU.f, {
              tooltipInner: tD(wU ? "codeEditor:exportTooltip" : "codeEditor:exportOwnerOnly"),
              delayShow: wU ? void 0 : 0,
              hideTooltip: "exportButton" === PU,
              children: (0, iw.jsx)(zU.j, {
                tutorial: "welcome",
                step: "exportButton",
                text: tD("codeEditor:tutorialExport"),
                enabled: !!bP,
                children: (0, iw.jsx)(Ew.n, {
                  className: "CodeEditorButton",
                  disabled: !wU,
                  onClick: () => {
                    OF()
                  },
                  padDestructive: !0,
                  children: tD("codeEditor:exportWorld")
                })
              })
            }), wU && Date.now() < Date.UTC(2027, 0, 1) && (0, iw.jsx)(vU, {
              onExport: OF
            }), (0, iw.jsx)(mF, {
              Tt: kD,
              setWorld: xD,
              toggleWorld: GD,
              aiShown: yD,
              closeAi: mD
            })]
          }),
          Lu = bP && (0, iw.jsx)(BU.f, {
            tooltipInner: tD("codeEditor:helpTooltip"),
            hideTooltip: "helpButton" === PU,
            children: (0, iw.jsx)(zU.j, {
              tutorial: "welcome",
              step: "helpButton",
              text: tD("codeEditor:tutorialHelpButton"),
              placement: "bottom",
              children: (0, iw.jsx)(Ew.g, {
                className: "CodeEditorHelpButton",
                ariaLabel: tD("codeEditor:helpTooltip"),
                onClick: () => {
                  (0, YU.f)("helpButton"), zw.NotificationProvider.showCustomPopup({
                    body: ww => (0, iw.jsx)(SU, {
                      close: ww
                    }),
                    unlockPointerKey: "codeEditorTutorials",
                    middleScreenPopupContainerClassName: Ow.b
                  })
                },
                children: (0, iw.jsx)("div", {
                  className: "CodeEditorHelpButtonInner",
                  children: (0, iw.jsx)(fw.b, {
                    name: "circle-question"
                  })
                })
              })
            })
          }),
          Ku = (0, iw.jsxs)(iw.Fragment, {
            children: [(0, iw.jsx)(zU.e, {
              tutorial: "welcome",
              step: "codeBlockIntro",
              text: tD("codeEditor:tutorialCodeBlockIntro"),
              enabled: !!bP && !Jw
            }), (0, iw.jsx)(zU.e, {
              tutorial: "welcome",
              step: "worldCodeIntro",
              text: (0, iw.jsxs)(iw.Fragment, {
                children: [(0, iw.jsx)("p", {
                  children: tD("codeEditor:tutorialWorldCodeWelcome")
                }), (0, iw.jsxs)("ul", {
                  className: "TutorialStepList",
                  children: [(0, iw.jsx)("li", {
                    children: tD("codeEditor:tutorialWorldCodeUseSetUp")
                  }), (0, iw.jsx)("li", {
                    children: tD("codeEditor:tutorialWorldCodeUseReact")
                  }), (0, iw.jsx)("li", {
                    children: tD("codeEditor:tutorialWorldCodeUseRun")
                  })]
                })]
              }),
              enabled: !!bP && Jw
            }), (0, iw.jsx)(kw, {
              peers: null !== (Pw = null === aU || void 0 === aU ? void 0 : aU.peers) && void 0 !== Pw ? Pw : []
            }), (0, iw.jsxs)("div", {
              className: sw()("CodeEditorMainArea", {
                WorldCovers: bD && "expanded" === kD,
                WorldCoversWhenNarrow: bD && "shown" === kD
              }),
              children: [(0, iw.jsxs)(lU, {
                panels: {
                  chat: ID.chat && {
                    content: (0, iw.jsx)(TU, {
                      inputRef: lP
                    }),
                    close: CD
                  },
                  console: ID.console && {
                    content: WD.render(),
                    close: WD.close
                  },
                  worldView: ID.worldView && {
                    content: Fu,
                    close: vD
                  },
                  docs: ID.docs && {
                    content: Du,
                    close: YD ? void 0 : LD
                  },
                  ai: ID.ai && {
                    content: uu,
                    close: SD ? void 0 : mD
                  }
                },
                worldExpanded: "expanded" === kD,
                children: [Jw && (0, iw.jsx)(Tw, {
                  schematics: kU.assets,
                  onManageSchematic: ww => {
                    bP && zw.NotificationProvider.showCustomPopup({
                      body: Pw => (0, iw.jsx)(ZP, {
                        initialPath: ww,
                        onChanged: CU,
                        onClose: Pw
                      }),
                      unlockPointerKey: "worldCodeSchematics",
                      middleScreenPopupContainerClassName: Ow.b
                    })
                  },
                  files: HU,
                  activePath: yU,
                  canEdit: !!bP,
                  directoryLinked: jF,
                  pluginNames: null !== sD && void 0 !== sD ? sD : DD,
                  activePluginName: OU,
                  activePluginFile: VU,
                  onSelect: lF,
                  onSelectPlugin: dF,
                  onToggleDirectorySync: rD,
                  onCreate: ww => {
                    DF.current = ww, pw.gameBridge.send("sendCodeCollab", {
                      sF: dw.b.CreateFile,
                      aF: (0, dw.r)({
                        kind: "lobby",
                        path: NU.current
                      }),
                      zp: ww
                    })
                  },
                  onRename: (ww, Pw) => {
                    NU.current === ww && (uF.current = {
                      fromPath: ww,
                      toPath: Pw
                    }, RU(Pw)), pw.gameBridge.send("sendCodeCollab", {
                      sF: dw.b.RenameFile,
                      aF: (0, dw.r)({
                        kind: "lobby",
                        path: NU.current
                      }),
                      zp: ww,
                      Yp: Pw
                    })
                  },
                  onRenameFolder: (ww, Pw) => {
                    const [Uw] = (0, Hw.o)([NU.current], ww, Pw);
                    Uw && (uF.current = {
                      fromPath: Uw[0],
                      toPath: Uw[1]
                    }, RU(Uw[1])), pw.gameBridge.send("sendCodeCollab", {
                      sF: dw.b.RenameFolder,
                      aF: (0, dw.r)({
                        kind: "lobby",
                        path: NU.current
                      }),
                      zp: ww,
                      Yp: Pw
                    })
                  },
                  onDelete: AF
                }), (0, iw.jsx)(Fw.Suspense, {
                  fallback: (0, iw.jsx)("div", {
                    className: "CodeEditorContent",
                    children: (0, iw.jsx)(Ww.d, {})
                  }),
                  children: (0, iw.jsx)(IF, {
                    isLobbyCode: Jw,
                    code: aU ? aU.doc : Vw.current,
                    files: Jw ? HU : void 0,
                    activePath: Jw ? yU : void 0,
                    pluginName: OU,
                    pluginFile: VU,
                    pluginSource: OU && VU ? null === (Uw = Gw.g[OU]) || void 0 === Uw ? void 0 : Uw.files[VU] : void 0,
                    onChange: pD,
                    canEditCode: bP,
                    setTemporaryMessage: hF,
                    onEscape: cF,
                    showTooltips: jP,
                    lightMode: tP,
                    collabState: aU,
                    setActiveDocReplacer: nD,
                    showAiHints: NP && QP,
                    canAiChangeCode: gD,
                    consoleStore: ED,
                    onRemoteDocChange: ww => {
                      var Pw;
                      (Vw.current = ww, Jw) ? (qU((Pw => ({
                        ...Pw,
                        [NU.current]: ww
                      }))), null === (Pw = tF.current) || void 0 === Pw || Pw.onDocTextChanged(NU.current, ww)) : JP(ww)
                    }
                  })
                })]
              }), (0, iw.jsx)("div", {
                className: sw()("CodeEditorMessage", {
                  CodeEditorMessageHidden: !uP.message,
                  CodeEditorMessageSuccess: "success" === uP.type
                }),
                children: uP.message && (0, iw.jsx)(ew.d, {
                  level: 2,
                  className: "CodeEditorMessageText",
                  children: uP.message
                })
              })]
            }), !Jw && bP && Xw.current && (0, iw.jsx)(WP, {
              length: TP.length
            }), Jw && bP && !OU && (0, iw.jsx)(WP, {
              length: null !== (nw = null === (Yw = HU[yU]) || void 0 === Yw ? void 0 : Yw.length) && void 0 !== nw ? nw : 0,
              worldCodeOtherFilesLength: (0, Hw.r)(HU, yU)
            }), (null === wF || void 0 === wF ? void 0 : wF.fallback) && (0, iw.jsx)(nP, {
              fallback: wF.fallback,
              onGoToLine: hD
            }), (0, iw.jsxs)("div", {
              className: "CodeEditorButtons",
              "data-pad-hint-bar-avoid": !0,
              children: [(0, iw.jsx)(BU.f, {
                tooltipInner: tD(tP ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                placement: "top",
                children: (0, iw.jsx)(Ew.g, {
                  className: "CodeEditorButton CodeEditorThemeButton",
                  ariaLabel: tD(tP ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                  onClick: () => {
                    eP(!tP)
                  },
                  children: (0, iw.jsx)(fw.b, {
                    name: tP ? "moon" : "sun-bright"
                  })
                })
              }), (0, iw.jsx)(BU.f, {
                tooltipInner: tD(ju ? "codeEditorWorld:submitCodeTooltip" : "codeEditor:submitCodeTooltip"),
                placement: "top",
                children: (0, iw.jsx)(Ew.n, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    RF(ju), ju && rP("worldView")
                  },
                  padDefaultFocus: !0,
                  children: tD("codeEditor:submitCode")
                })
              }), (0, iw.jsxs)(zF, {
                forceOpen: uU,
                children: [(0, iw.jsx)(zU.j, {
                  tutorial: FU,
                  step: EP ? "hideDocsButton" : "docsButton",
                  text: tD(EP ? "codeEditor:tutorialHideDocs" : "codeEditor:tutorialDocs"),
                  enabled: !!bP,
                  placement: "top",
                  waitForClick: !0,
                  onPrevious: EP && "welcome" === FU ? LD : void 0,
                  children: (0, iw.jsx)(YF, {
                    id: "docs",
                    shown: ND("docs"),
                    toggle: Pu("docs", (() => {
                      (0, YU.f)(EP ? "hideDocsButton" : "docsButton"), sP(!EP), kP(!1)
                    }))
                  })
                }), HP && (0, iw.jsx)(YF, {
                  id: "chat",
                  shown: ND("chat"),
                  toggle: Pu("chat", (() => {
                    dP.current = !aP, AP(!aP)
                  }))
                }), ED && (0, iw.jsx)(YF, {
                  id: "console",
                  shown: ND("console"),
                  toggle: Pu("console", WD.toggle)
                }), (0, iw.jsx)(YF, {
                  id: "worldView",
                  className: "CodeEditorWorldEntry",
                  shown: bD,
                  toggle: Pu("worldView", GD)
                })]
              }), NP && (0, iw.jsx)(zU.j, {
                tutorial: pU,
                step: iP ? "hideAiHelperButton" : "aiHelperButton",
                text: tD(iP ? "codeEditorAiTutorial:hideAiHelperButton" : "welcome" === pU ? "codeEditorAiTutorial:welcomeAiHelperButton" : "codeEditorAiTutorial:aiHelperButton"),
                enabled: !!bP,
                placement: "top",
                waitForClick: !0,
                onPrevious: iP && "welcome" === pU ? KD : void 0,
                children: (0, iw.jsx)(QD, {
                  className: "CodeEditorButton",
                  onClick: Pu("ai", (() => {
                    (0, YU.f)(iP ? "hideAiHelperButton" : "aiHelperButton"), kP(!iP), sP(!1)
                  })),
                  children: iP && !wu("ai") ? "Hide AI Helper" : eD ? "Fix error with AI" : "AI Helper"
                })
              }), (0, iw.jsx)(BU.f, {
                tooltipInner: tD("codeEditor:formatCodeTooltip"),
                placement: "top",
                children: (0, iw.jsx)(Ew.g, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    Dw.l.Kt("FormatCode")
                  },
                  children: tD("codeEditor:formatCode")
                })
              }), (0, iw.jsx)(BU.f, {
                tooltipInner: tD("codeEditor:copyCodeTooltip"),
                placement: "top",
                children: (0, iw.jsx)(Ew.g, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    navigator.clipboard.writeText(Vw.current).then((() => {
                      hF({
                        message: "Successfully copied code to clipboard",
                        type: "success"
                      })
                    })).catch((() => {
                      hF({
                        message: "Failed to copy code to clipboard",
                        type: "warning"
                      })
                    }))
                  },
                  children: tD("codeEditor:copyCode")
                })
              }), (0, iw.jsx)(BU.f, {
                tooltipInner: tD(jP ? "codeEditor:hideTooltipsTooltip" : "codeEditor:showTooltipsTooltip"),
                placement: "top",
                children: (0, iw.jsx)(Ew.g, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    oP(!jP)
                  },
                  children: tD(jP ? "codeEditor:hideTooltips" : "codeEditor:showTooltips")
                })
              }), !Jw && (0, iw.jsx)(BU.f, {
                tooltipInner: tD("codeEditor:worldCodeTooltip"),
                placement: "top",
                hideTooltip: "worldCodeButton" === PU,
                children: (0, iw.jsx)(zU.j, {
                  tutorial: "welcome",
                  step: "worldCodeButton",
                  text: tD("codeEditor:tutorialWorldCodeButton"),
                  enabled: !!bP,
                  placement: "top",
                  waitForClick: !0,
                  children: (0, iw.jsx)(Ew.F, {
                    className: "CodeEditorButton",
                    onClick: () => {
                      "worldCodeButton" === PU && ((0, YU.f)("worldCodeButton"), LU.current = !0), Sw.b || fF(), Dw.l.Kt("EditLobbyCode", {
                        pos: rw
                      })
                    },
                    children: tD("codeEditor:worldCode")
                  })
                })
              }), (Jw || PF || NP) && (0, iw.jsx)(BU.f, {
                tooltipInner: tD("codeEditor:moreOptionsTooltip"),
                placement: "top",
                children: (0, iw.jsx)(Ew.g, {
                  className: "CodeEditorButton CodeEditorMoreButton",
                  onClick: () => {
                    ZU(!0)
                  },
                  children: (0, iw.jsx)(fw.b, {
                    name: "ellipsis"
                  })
                })
              })]
            }), hU && (0, iw.jsx)(Bw.c, {
              middleScreenPopupContainerClassName: "CodeEditorMoreOptionsPopup",
              close: () => {
                ZU(!1)
              },
              body: (0, iw.jsx)(fU, {
                engine: PF,
                onSetEngine: jD,
                aiHints: NP ? {
                  shown: QP,
                  setShown: hP
                } : null,
                isWorldCode: Jw,
                variation: sU ? {
                  name: eU,
                  setName: QU,
                  reload: VF
                } : null
              })
            })]
          });
        return Jw && Sw.b ? vw && (0, iw.jsxs)(GF.b, {
          className: sw()("CodeEditorBg", pu),
          bleed: !0,
          "data-taps-while-playing": "",
          children: [(0, iw.jsx)(vF.g, {
            children: (0, iw.jsxs)("div", {
              className: "CodeEditorBarControls",
              children: [ou, Lu]
            })
          }), Ku]
        }) : (0, iw.jsxs)(Qw.e, {
          className: sw()("CodeEditorBg", pu),
          close: fF,
          escDoesExit: !1,
          show: vw,
          togglePointerLock: !1,
          tapsWhilePlaying: !0,
          globallyUniqueKey: Jw ? "LobbyCodeEditor" : "CodeBlockEditor",
          children: [(0, iw.jsx)("div", {
            className: "CodeEditorTitle",
            children: Jw ? "World Code" : "Code Block"
          }), (0, iw.jsxs)("div", {
            className: "CodeEditorTopBar",
            children: [(0, iw.jsx)("div", {
              className: "CodeEditorTopLeft",
              children: ou
            }), (0, iw.jsxs)("div", {
              className: "CodeEditorTopRight",
              children: [Lu, (0, iw.jsx)(BU.f, {
                tooltipInner: tD("codeEditor:closeTooltip"),
                children: (0, iw.jsx)("div", {
                  className: "CodeEditorCloseButtonClickZone",
                  onClick: () => {
                    fF()
                  },
                  children: (0, iw.jsx)(Ew.l, {
                    className: "CodeEditorCloseButton"
                  })
                })
              })]
            })]
          }), Ku]
        })
      }))
  },
  42219: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => tw,
      f: () => Kw
    });
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(1943),
      pw = Uw(1428);
    const ow = 200,
      Lw = 160;

    function Kw() {
      return window.matchMedia("(max-width: 900px)").matches
    }

    function tw(ww) {
      let {
        side: Pw,
        defaultSize: Uw,
        covers: Dw,
        onClose: Kw,
        className: tw,
        children: ew
      } = ww;
      const Qw = (0, Fw.useRef)(null),
        [hw, Ew] = (0, Fw.useState)(null),
        [Zw, gw] = (0, Fw.useState)(Uw);
      Zw !== Uw && (gw(Uw), Ew(null));
      const Ww = (0, Fw.useRef)(null),
        nw = "top" === Pw || "bottom" === Pw,
        sw = ww => nw ? ww.clientY : ww.clientX,
        aw = () => {
          Ww.current = null
        };
      return (0, pw.jsxs)("div", {
        ref: Qw,
        className: uw()("ResizableSidePanel", Pw && `ResizableSidePanel-${Pw}`, tw, {
          Covers: "always" === Dw,
          CoversWhenNarrow: "narrow" === Dw,
          Dragged: null !== hw
        }),
        style: {
          [nw ? "height" : "width"]: null !== hw && void 0 !== hw ? hw : Uw
        },
        children: [ew, Pw && (0, pw.jsx)("div", {
          className: "ResizableSidePanelHandle",
          role: "separator",
          "aria-orientation": nw ? "horizontal" : "vertical",
          onPointerDown: ww => {
            if (0 !== ww.button) return;
            ww.preventDefault();
            const Pw = Qw.current,
              Uw = Array.from(Pw.parentElement.children).reduce(((ww, Uw) => {
                const Fw = getComputedStyle(Uw);
                if (Uw === Pw || "0" === Fw.flexGrow) return ww;
                const Dw = nw ? Fw.minHeight : Fw.minWidth,
                  uw = parseFloat(Dw);
                "auto" === Dw || Dw.endsWith("px") || console.warn(`ResizableSidePanel: a neighbour's minimum ${Dw} isn't a length, so it may be squeezed`);
                const jw = Math.max(Lw, uw || 0);
                return ww + Math.max(0, (ww => nw ? ww.clientHeight : ww.clientWidth)(Uw) - jw)
              }), 0),
              Fw = nw ? Pw.offsetHeight : Pw.offsetWidth,
              Dw = Math.min(ow, Fw),
              uw = Math.max(Dw, Fw + Uw);
            Ww.current = {
              start: sw(ww),
              startSize: Fw,
              minSize: Dw,
              maxSize: uw
            }, ww.currentTarget.setPointerCapture(ww.pointerId)
          },
          onPointerMove: ww => {
            const Uw = Ww.current;
            if (!Uw) return;
            const Fw = "right" === Pw || "bottom" === Pw ? Uw.start - sw(ww) : sw(ww) - Uw.start;
            Ew(Math.min(Uw.maxSize, Math.max(Uw.minSize, Uw.startSize + Fw)))
          },
          onPointerUp: aw,
          onPointerCancel: aw,
          onLostPointerCapture: aw
        }), Kw && (0, pw.jsx)(jw.l, {
          className: "ResizableSidePanelClose",
          onClick: Kw
        })]
      })
    }
  },
  42233: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Dw
    });
    var Fw = Uw(42147);

    function Dw(ww, Pw) {
      var Uw;
      const Fw = uw(ww, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]),
        Dw = null === (Uw = /^([\w$.]+) (?:needs|couldn't|didn't|isn't a function)/.exec(Fw)) || void 0 === Uw ? void 0 : Uw[1],
        jw = Dw && void 0 !== Pw ? function(ww, Pw) {
          const Uw = Pw.replace(/[$.]/g, "\\$&"),
            Fw = new RegExp(`(^|[^\\w$.])${Uw}\\s*\\(`),
            Dw = ww.split("\n").flatMap(((ww, Pw) => Fw.test(ww) ? [Pw + 1] : []));
          return 1 === Dw.length ? Dw[0] : void 0
        }(Pw, Dw) : void 0;
      return jw ? {
        text: uw(ww, !1),
        line: jw
      } : {
        text: Fw
      }
    }

    function uw(ww, Pw) {
      const Uw = ww.replace(Fw.q, ""),
        [Dw, ...uw] = Uw.split("\n"),
        {
          when: jw,
          rest: pw
        } = function(ww) {
          const Pw = /^Error in world code init:\s*/.exec(ww);
          if (Pw) return {
            when: "when your world started",
            rest: ww.slice(Pw[0].length)
          };
          const Uw = /^World code (?:error|could not start):\s*/.exec(ww);
          if (Uw) return {
            when: "",
            rest: ww.slice(Uw[0].length)
          };
          const Fw = /^World code (\w+):\s*/.exec(ww);
          return Fw ? {
            when: `in ${Fw[1]}`,
            rest: ww.slice(Fw[0].length)
          } : {
            when: "",
            rest: ww
          }
        }(Dw.trim()),
        ow = jw && Pw ? ` ${jw}` : "",
        Lw = /(?:ApiError:\s*)?(\w+) didn't work/.exec(pw);
      if (Lw) {
        var Kw, tw, ew, Qw, hw;
        const ww = /^Invalid argument #(\d+)(?:\s*\(([^)]*)\))?:?\s*(.*)$/.exec(null !== (Kw = null === (tw = uw[0]) || void 0 === tw ? void 0 : tw.trim()) && void 0 !== Kw ? Kw : ""),
          Pw = null === (ew = /^Expected(?: type)?:?\s*(.*)$/.exec(null !== (Qw = null === (hw = uw[1]) || void 0 === hw ? void 0 : hw.trim()) && void 0 !== Qw ? Qw : "")) || void 0 === ew ? void 0 : ew[1],
          Uw = Pw ? function(ww) {
            const Pw = ww.split(/\s+or\s+/)[0].trim();
            return /^(a|an|the)\s/i.test(Pw) || !/^[a-z]/i.test(Pw) ? Pw : `${/^[aeiou]/i.test(Pw)?"an":"a"} ${Pw}`
          }(Pw) : void 0;
        return Uw && null !== ww && void 0 !== ww && ww[3] ? `api.${Lw[1]} needs ${Uw}, but it got ${ww[3]}${ow}.` : ww ? `api.${Lw[1]} couldn't use its ${Ew=Number(ww[1]),1===Ew?"first":2===Ew?"second":3===Ew?"third":4===Ew?"fourth":`#${Ew}`} argument${ow}.${Uw?` It needs ${Uw}.`:""}` : `api.${Lw[1]} didn't work${ow}.`
      }
      var Ew;
      const Zw = /TypeError:\s*(?:(.+?) is )?not a function/.exec(pw);
      if (Zw) return Zw[1] ? `${Zw[1]} isn't a function${ow}. Check its name is spelt exactly right.` : `Your code called something that isn't a function${ow}. Check each name it calls is spelt exactly right.`;
      const gw = /ReferenceError:\s*'?([^'\s]+)'? is not defined/.exec(pw);
      if (gw) return `${gw[1]} isn't defined${ow}. Check the spelling, or create it before using it.`;
      const Ww = /TypeError:\s*[Cc]annot read propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(reading '([^']+)'\))?/.exec(pw);
      if (Ww) {
        var nw;
        const ww = null !== (nw = Ww[1]) && void 0 !== nw ? nw : Ww[3];
        return `Your code tried to read${ww?` .${ww}`:" something"} from ${Ww[2]}${ow}: a value it expected wasn't there.`
      }
      const sw = /TypeError:\s*[Cc]annot set propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(setting '([^']+)'\))?/.exec(pw);
      if (sw) {
        var aw;
        const ww = null !== (aw = sw[1]) && void 0 !== aw ? aw : sw[3];
        return `Your code tried to set ${ww?`.${ww}`:"something"} on ${sw[2]}${ow}: a value it expected wasn't there.`
      }
      const Aw = /TypeError:\s*[Cc]annot create property '([^']+)' on (number|string|boolean|bigint) '(.*)'/.exec(pw);
      if (Aw) {
        const [, ww, Pw, Uw] = Aw, {
          thing: Fw,
          kind: Dw
        } = function(ww, Pw) {
          return "string" === ww ? {
            thing: `the text "${Pw}"`,
            kind: "text"
          } : "boolean" === ww ? {
            thing: `the value ${Pw}`,
            kind: "true or false"
          } : {
            thing: `the number ${Pw}`,
            kind: "a number"
          }
        }(Pw, Uw);
        return `Your code tried to give ${Fw} a .${ww}${ow}, but ${Dw} can't hold anything.`
      }
      return /RangeError:\s*Maximum call stack size exceeded|InternalError:\s*stack overflow/.test(pw) ? `A function kept calling itself and never stopped${ow}.` : `Your code hit an error${ow}: ${pw.replace(/^\w*Error:\s*/,"")}`
    }
  },
  42194: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => ow,
      e: () => pw,
      h: () => jw
    });
    var Fw = Uw(42197),
      Dw = Uw(42201),
      uw = Uw(1428);
    const jw = new Fw.e("aiHelperMistralSafetyCheck"),
      pw = new Dw.c((() => {
        jw.set(!0)
      }), {
        title: "aiHelperSafetyCheck:title",
        confirmText: "aiHelperSafetyCheck:turnOn",
        notice: async () => {
          const {
            WorldCodeAiMistralNotice: ww
          } = await Uw.e(181).then((() => Uw(9556)));
          return (0, uw.jsx)(ww, {})
        },
        optOut: {
          cancelText: "aiHelperSafetyCheck:noThanks",
          decline: () => {
            jw.set(!1)
          }
        }
      });
    async function ow() {
      return null !== await jw.refresh() ? jw.get() : null === jw.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await pw.ask(), jw.get())
    }
  },
  42201: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Dw
    });
    var Fw = Uw(42158);
    class Dw {
      constructor(ww, Pw) {
        this.accept = ww, this.popup = Pw, this.isAsking = !1, this.closePopup = null
      }
      async ask() {
        if (this.isAsking) return !1;
        this.isAsking = !0;
        try {
          var ww, Pw;
          const [{
            NotificationProvider: uw
          }, jw] = await Promise.all([Promise.resolve().then((() => Uw(1813))), this.popup.notice()]), pw = uw.showPromptPopup({
            title: this.popup.title,
            subtitle: jw,
            confirmText: this.popup.confirmText,
            cancelText: null !== (ww = null === (Pw = this.popup.optOut) || void 0 === Pw ? void 0 : Pw.cancelText) && void 0 !== ww ? ww : "general:cancel",
            neutral: void 0 !== this.popup.optOut,
            disablePressBackgroundToClose: void 0 !== this.popup.optOut,
            middleScreenPopupContainerClassName: Fw.b
          });
          this.closePopup = pw.tearDownNotification;
          const ow = await pw.getResult();
          if (!0 === ow) this.accept();
          else if (!1 === ow) {
            var Dw;
            null === (Dw = this.popup.optOut) || void 0 === Dw || Dw.decline()
          }
          return !0 === ow
        } finally {
          this.isAsking = !1, this.closePopup = null
        }
      }
      close() {
        return !!this.closePopup && (this.closePopup(), !0)
      }
    }
  },
  42270: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Dw,
      h: () => Fw
    });
    const Fw = {
      key: "worldCode",
      label: "World Code",
      codeBlock: !1
    };

    function Dw(ww, Pw, Uw) {
      return {
        key: ww,
        label: `Code block at ${Pw.join(", ")}`,
        codeBlock: !0,
        pos: Pw,
        canChangePos: Uw
      }
    }
  },
  42262: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Fw,
      h: () => uw,
      i: () => jw,
      l: () => Dw
    });
    const Fw = "code block",
      Dw = "World Code/";

    function uw(ww) {
      return ww.trim().toLowerCase().startsWith(Dw.toLowerCase())
    }

    function jw(ww) {
      return ww.trim().slice(Dw.length).replace(/^\.?\//, "")
    }
  },
  42197: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ow,
      i: () => Kw
    });
    var Fw = Uw(76),
      Dw = Uw(25),
      uw = Uw(36);
    let jw = null;
    async function pw() {
      var ww, Pw;
      return jw ??= Promise.resolve().then((() => Uw(1462))).then((ww => ww.userContextManager)), null !== (ww = null === (Pw = (await jw).peekCurrentUserContextOwner()) || void 0 === Pw ? void 0 : Pw.whamm) && void 0 !== ww ? ww : null
    }
    class ow {
      constructor(ww) {
        this.storageKey = ww, this.player = null, this.accountChanges = 0, this.unsaved = new Map, this.listeners = new Set, this.listening = !1, this.subscribe = ww => (this.listen(), this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        })
      }
      get() {
        var ww, Pw;
        return null === this.player ? null : null !== (ww = null !== (Pw = this.unsaved.get(this.player)) && void 0 !== Pw ? Pw : this.readAnswers()[this.player]) && void 0 !== ww ? ww : null
      }
      getPlayer() {
        return this.player
      }
      async refresh() {
        this.listen();
        const ww = this.accountChanges,
          Pw = await pw().catch((ww => (console.error(`AI Helper: couldn't look up the player for ${this.storageKey}`, ww), null)));
        return null !== Pw && Pw !== this.player && ww === this.accountChanges && (this.player = Pw, this.notify()), this.get()
      }
      set(ww) {
        null !== this.player ? (uw.h.setItem(this.storageKey, {
          ...this.readAnswers(),
          [this.player]: ww
        }) ? this.unsaved.delete(this.player) : this.unsaved.set(this.player, ww), this.notify()) : console.warn(`AI Helper: ${this.storageKey} answered before the player was known`)
      }
      readAnswers() {
        const ww = uw.h.getItem(this.storageKey);
        return null !== ww && "object" === typeof ww ? ww : {}
      }
      listen() {
        this.listening || (this.listening = !0, window.addEventListener("storage", (() => {
          this.notify()
        })), Dw.l.subscribe("userContextUpdated", (() => {
          this.accountChanges++, null !== this.player && (this.player = null, this.notify()), this.refresh()
        })))
      }
      notify() {
        for (const ww of this.listeners) ww()
      }
    }

    function Lw(ww) {
      return {
        answer: ww.get(),
        hasPlayer: null !== ww.getPlayer()
      }
    }

    function Kw(ww) {
      const [Pw, Uw] = (0, Fw.useState)((() => Lw(ww)));
      return (0, Fw.useEffect)((() => {
        const Pw = ww.subscribe((() => {
          Uw(Lw(ww))
        }));
        return ww.refresh(), Pw
      }), [ww]), Pw
    }
  },
  42208: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => jw,
      e: () => Lw,
      f: () => Kw,
      g: () => hw,
      j: () => tw,
      l: () => ow,
      o: () => ew,
      r: () => Qw,
      v: () => Ew
    });
    var Fw = Uw(76),
      Dw = Uw(36),
      uw = Uw(127);
    class jw {
      constructor(ww, Pw, Uw) {
        let Fw = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this.storageKey = ww, this.defaultValue = Pw, this.parse = Uw, this.canChange = Fw, this.value = null, this.listeners = new Set, this.get = () => {
          if (!this.canChange) return this.defaultValue;
          var ww;
          null === this.value && (this.value = null !== (ww = this.parse(Dw.h.getItem(this.storageKey))) && void 0 !== ww ? ww : this.defaultValue);
          return this.value
        }, this.set = ww => {
          this.value = ww, Dw.h.setItem(this.storageKey, ww);
          for (const Pw of this.listeners) Pw(ww)
        }
      }
      subscribe(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
    }

    function pw(ww) {
      return "boolean" === typeof ww ? ww : null
    }
    const ow = new jw("codeEditorLightMode", !1, pw),
      Lw = new jw("codeEditorAiHints", !0, pw),
      Kw = new jw("codeEditorAiKeySafetyCheck", !0, pw, uw.featureFlags.isOwnTopLevelSite),
      tw = new jw("codeEditorErrorNotes", !0, pw),
      ew = new jw("codeEditorLogNotes", !1, pw),
      Qw = new jw("codeEditorWhatRan", !1, pw),
      hw = new jw("codeEditorConsoleShown", !0, pw);

    function Ew(ww) {
      const [Pw, Uw] = (0, Fw.useState)(ww.get);
      return (0, Fw.useEffect)((() => {
        const Pw = ww.subscribe(Uw);
        return Uw(ww.get()), Pw
      }), [ww]), [Pw, ww.set]
    }
  },
  42158: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw
    });
    const Fw = "CodeEditorPopup"
  },
  42212: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Lw,
      g: () => ow
    });
    var Fw = Uw(1813),
      Dw = Uw(42194),
      uw = Uw(42208),
      jw = Uw(42158);

    function pw(ww, Pw, Uw) {
      ww ? Uw(!0) : Fw.NotificationProvider.showPromptPopup({
        title: Pw,
        confirmText: "general:yes",
        destructive: !0,
        cancelText: "general:no",
        middleScreenPopupContainerClassName: jw.b
      }).getResult().then((ww => {
        !0 === ww && Uw(!1)
      }))
    }

    function ow(ww) {
      pw(ww, "aiHelperSafetyCheck:offWarning", (ww => {
        Dw.h.set(ww)
      }))
    }

    function Lw(ww) {
      pw(ww, "codeEditorAiKeySafetyCheck:offWarning", uw.f.set)
    }
  },
  42239: (ww, Pw, Uw) => {
    function Fw(ww) {
      return "error" === ww || "notStarted" === ww
    }

    function Dw(ww, Pw) {
      return "errors" === Pw ? Fw(ww.kind) : "logs" !== Pw || ("log" === ww.kind || "result" === ww.kind)
    }

    function uw(ww) {
      return "pending" === ww.verdict
    }

    function jw(ww) {
      return ww.findLast((ww => !uw(ww)))
    }
    Uw.d(Pw, {
      e: () => Dw,
      h: () => Fw,
      k: () => uw,
      n: () => jw
    })
  },
  42251: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => jw
    });
    var Fw = Uw(42147),
      Dw = Uw(42239);

    function uw(ww) {
      var Pw;
      let {
        kind: Uw,
        text: Fw,
        callback: Dw,
        codeBlock: uw,
        location: jw
      } = ww;
      return JSON.stringify([Uw, null !== Dw && void 0 !== Dw ? Dw : null, null !== uw && void 0 !== uw ? uw : null, jw ? [jw.path, jw.line, null !== (Pw = jw.column) && void 0 !== Pw ? Pw : null] : null, Fw])
    }
    class jw {
      constructor() {
        this.nextEntryId = 1, this.outputRunEntryIds = new Map
      }
      forgetRepeats() {
        this.outputRunEntryIds.clear()
      }
      add(ww, Pw, Uw, jw, pw, ow) {
        var Lw, Kw;
        const tw = function(ww, Pw) {
            return "log" === ww ? Pw.replace(/^Log: /, "") : "error" === ww ? Pw.replace(Fw.q, "") : Pw
          }(Uw.kind, jw),
          ew = null !== (Lw = Uw.repeats) && void 0 !== Lw ? Lw : 1,
          Qw = null === (Kw = Uw.codeBlock) || void 0 === Kw ? void 0 : Kw.pos,
          hw = uw({
            kind: Uw.kind,
            text: tw,
            callback: Uw.callback,
            codeBlock: Qw,
            location: Uw.location
          }),
          Ew = this.outputRunEntryIds.get(hw),
          Zw = void 0 === Ew ? -1 : ww.findIndex((ww => ww.id === Ew));
        if (-1 !== Zw) {
          const Uw = {
            ...ww[Zw],
            count: ww[Zw].count + ew,
            lastAt: ow
          };
          return {
            entries: [...ww.slice(0, Zw), Uw, ...ww.slice(Zw + 1)],
            runs: Pw
          }
        }
        const gw = {
          id: this.nextEntryId++,
          kind: Uw.kind,
          text: tw,
          ...void 0 !== Uw.callback ? {
            callback: Uw.callback
          } : {},
          ...Qw ? {
            codeBlock: Qw
          } : {},
          ...Uw.location ? {
            location: Uw.location
          } : {},
          count: ew,
          lastAt: ow,
          runId: pw
        };
        if (this.outputRunEntryIds.set(hw, gw.id), ww.length < 500) return {
          entries: [...ww, gw],
          runs: Pw
        };
        const Ww = [...ww, gw],
          nw = Ww.findIndex((ww => {
            let {
              kind: Pw
            } = ww;
            return !(0, Dw.h)(Pw)
          })),
          sw = -1 === nw ? 0 : nw,
          aw = Ww[sw],
          Aw = [...Ww.slice(0, sw), ...Ww.slice(sw + 1)],
          lw = uw(aw);
        return this.outputRunEntryIds.get(lw) === aw.id && this.outputRunEntryIds.delete(lw), {
          entries: Aw,
          runs: Pw.filter((ww => ww.id >= Aw[0].runId))
        }
      }
    }
  },
  42243: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Lw,
      g: () => Kw
    });
    var Fw = Uw(42147),
      Dw = Uw(5559),
      uw = Uw(3435),
      jw = Uw(42251),
      pw = Uw(42239),
      ow = Uw(42258);
    const Lw = 2e4;
    const Kw = new class {
      constructor(ww) {
        this.deps = ww, this.state = {
          entries: [],
          runs: [],
          activity: null
        }, this.listeners = new Set, this.errorListeners = new Set, this.stopListening = [], this.nextRunId = 1, this.entryMerger = new jw.b, this.outputLoad = null, this.lateRunId = null, this.leaveArmed = !1, this.getState = () => this.state, this.subscribe = ww => (this.listeners.add(ww), this.listen(), () => {
          this.listeners.delete(ww), this.stopIfUnheard()
        }), this.subscribeErrors = ww => (this.errorListeners.add(ww), this.listen(), () => {
          this.errorListeners.delete(ww), this.stopIfUnheard()
        })
      }
      startRun() {
        this.addRun("pending", !0), this.deps.setTimeout((() => {
          this.settleUnansweredRuns()
        }), Lw)
      }
      clear() {
        var ww, Pw;
        this.entryMerger.forgetRepeats();
        const Uw = null !== (ww = null === (Pw = (0, pw.n)(this.state.runs)) || void 0 === Pw ? void 0 : Pw.id) && void 0 !== ww ? ww : 0,
          Fw = this.state.runs.filter((ww => ww.id >= Uw));
        this.setState({
          ...this.state,
          entries: [],
          runs: Fw
        })
      }
      listen() {
        this.stopListening.length > 0 || (this.stopListening = [this.deps.source.subscribeChat((ww => {
          this.addLine(ww)
        })), this.deps.source.subscribeActivity((ww => {
          this.addActivity(ww)
        }))])
      }
      stopIfUnheard() {
        if (!(this.listeners.size > 0 || this.errorListeners.size > 0)) {
          for (const ww of this.stopListening) ww();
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
      withoutEmptyRuns(ww) {
        const Pw = (0, pw.n)(this.state.runs),
          Uw = new Set(this.state.entries.map((ww => ww.runId)));
        return ww.filter((ww => (0, pw.k)(ww) || ww === Pw || Uw.has(ww.id)))
      }
      addRun(ww, Pw) {
        this.armLeave();
        const Uw = "pending" === ww,
          Fw = this.withoutEmptyRuns(this.state.runs),
          Dw = Fw.findIndex(pw.k),
          uw = Uw || -1 === Dw ? Fw.length : Dw,
          jw = uw === Fw.length ? this.nextRunId : Fw[uw].id;
        this.nextRunId++;
        const ow = {
            id: jw,
            startedAt: this.deps.now(),
            verdict: ww,
            callbacks: [],
            mine: Pw
          },
          Lw = Fw.slice(uw).map((ww => ({
            ...ww,
            id: ww.id + 1
          }))),
          Kw = [...Fw.slice(0, uw), ow, ...Lw];
        return Uw ? this.setState({
          ...this.state,
          runs: Kw
        }) : this.beginOutputRun(Kw, ww), jw
      }
      beginOutputRun(ww, Pw) {
        this.entryMerger.forgetRepeats(), this.setState({
          ...this.state,
          runs: ww,
          activity: "notStarted" === Pw ? this.state.activity : null
        })
      }
      updateRun(ww, Pw) {
        const Uw = this.state.runs.map((Uw => Uw.id === ww ? {
          ...Uw,
          ...Pw
        } : Uw));
        this.setState({
          ...this.state,
          runs: Uw
        })
      }
      answerRun(ww) {
        var Pw, Uw, Fw;
        const Dw = this.state.runs.at(-1),
          uw = (null === Dw || void 0 === Dw ? void 0 : Dw.id) === this.lateRunId && "unchanged" === Dw.verdict && this.deps.now() - Dw.startedAt < 6e4,
          jw = null !== (Pw = this.state.runs.findLast(pw.k)) && void 0 !== Pw ? Pw : uw ? Dw : void 0;
        if (!jw) return null;
        this.lateRunId = null;
        const ow = null !== (Uw = null === (Fw = (0, pw.n)(this.state.runs)) || void 0 === Fw ? void 0 : Fw.callbacks) && void 0 !== Uw ? Uw : [];
        return this.beginOutputRun(this.state.runs.map((Pw => Pw === jw ? {
          ...Pw,
          verdict: ww,
          callbacks: []
        } : (0, pw.k)(Pw) ? {
          ...Pw,
          verdict: "unchanged",
          callbacks: ow
        } : Pw)), ww), jw.id
      }
      settleUnansweredRuns() {
        var ww, Pw;
        const Uw = this.deps.now(),
          Fw = this.state.runs.filter((ww => (0, pw.k)(ww) && Uw - ww.startedAt >= Lw));
        if (0 === Fw.length) {
          const ww = this.state.runs.find(pw.k);
          return void(ww && this.deps.setTimeout((() => {
            this.settleUnansweredRuns()
          }), ww.startedAt + Lw - Uw))
        }
        const Dw = null !== (ww = null === (Pw = (0, pw.n)(this.state.runs)) || void 0 === Pw ? void 0 : Pw.callbacks) && void 0 !== ww ? ww : [];
        this.entryMerger.forgetRepeats(), this.lateRunId = Fw[Fw.length - 1].id;
        const uw = this.state.runs.map((ww => Fw.includes(ww) ? {
          ...ww,
          verdict: "unchanged",
          callbacks: Dw
        } : ww));
        this.setState({
          ...this.state,
          runs: uw
        })
      }
      followLoad(ww, Pw) {
        var Uw;
        const Fw = this.outputLoad;
        if (null !== Fw && ww <= Fw.load && (null !== Fw.runId || !Pw)) return this.outputLoad = {
          ...Fw,
          started: Fw.started || Pw
        }, this.outputLoad;
        const Dw = null === Fw && !Pw && !this.state.runs.some(pw.k) ? null : null !== (Uw = this.answerRun("running")) && void 0 !== Uw ? Uw : this.addRun("running", !1);
        return this.outputLoad = {
          load: ww,
          runId: Dw,
          started: Pw
        }, this.outputLoad
      }
      addLine(ww) {
        var Pw;
        let {
          content: Uw,
          worldCodeOutput: uw
        } = ww;
        if (!uw) return;
        this.armLeave();
        const jw = void 0 === uw.load ? null : this.followLoad(uw.load, "started" === uw.kind);
        if ("started" === uw.kind) {
          var ow;
          if (jw && null !== jw.runId) this.updateRun(jw.runId, {
            verdict: "running",
            callbacks: null !== (ow = uw.callbacks) && void 0 !== ow ? ow : [],
            mine: !0 === uw.submittedByYou
          });
          return
        }
        const Lw = "notStarted" === uw.kind || "error" === uw.kind && uw.callback === Fw.m;
        jw && null !== jw.runId && Lw && !jw.started ? this.updateRun(jw.runId, {
          verdict: "failed",
          callbacks: []
        }) : "notStarted" !== uw.kind || null !== (null === jw || void 0 === jw ? void 0 : jw.runId) && (jw || null !== this.answerRun("notStarted")) || this.addRun("notStarted", !1);
        const Kw = (0, Dw.b)(Uw),
          tw = (0, pw.n)(this.state.runs),
          ew = null !== (Pw = null === tw || void 0 === tw ? void 0 : tw.id) && void 0 !== Pw ? Pw : 0,
          Qw = (0, pw.h)(uw.kind),
          {
            entries: hw,
            runs: Ew
          } = this.entryMerger.add(this.state.entries, this.state.runs, uw, Kw, ew, this.deps.now());
        if (this.setState({
            ...this.state,
            entries: hw,
            runs: Ew
          }), Qw) {
          var Zw;
          const ww = {
            text: Kw,
            runId: ew,
            mine: null !== (Zw = null === tw || void 0 === tw ? void 0 : tw.mine) && void 0 !== Zw && Zw
          };
          for (const Pw of this.errorListeners) Pw(ww)
        }
      }
      addActivity(ww) {
        let {
          load: Pw,
          windowMs: Uw,
          callbacks: Fw
        } = ww;
        if (this.armLeave(), this.followLoad(Pw, !1).load !== Pw) return;
        const Dw = this.deps.now(),
          uw = {
            windowMs: Uw,
            callbacks: Fw.map((ww => {
              let {
                callback: Pw,
                runs: Uw,
                recentRuns: Fw,
                errors: uw,
                ms: jw,
                lastRanMsAgo: pw
              } = ww;
              return {
                callback: Pw,
                runs: Uw,
                recentRuns: Fw,
                errors: uw,
                ms: jw,
                lastRanAt: null === pw ? null : Dw - pw
              }
            })).sort(((ww, Pw) => ww.callback.localeCompare(Pw.callback)))
          };
        this.setState({
          ...this.state,
          activity: uw
        })
      }
      setState(ww) {
        this.state = ww;
        for (const Pw of this.listeners) Pw()
      }
    }({
      source: new ow.e,
      onNextLeave: uw.d,
      now: Date.now,
      setTimeout: (ww, Pw) => {
        window.setTimeout(ww, Pw)
      }
    })
  },
  42258: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Dw
    });
    var Fw = Uw(25);
    class Dw {
      subscribeChat(ww) {
        return (0, Fw.o)("chat", ww)
      }
      subscribeActivity(ww) {
        return (0, Fw.o)("worldCodeCallbackActivity", ww)
      }
      subscribeRuns(ww) {
        return (0, Fw.o)("codeBlockRun", ww)
      }
    }
  },
  42179: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      B: () => sw,
      F: () => mw,
      J: () => qw,
      L: () => ew,
      N: () => Yw,
      R: () => dw,
      S: () => Hw,
      V: () => zw,
      e: () => hw,
      g: () => ow,
      h: () => Ew,
      l: () => Mw,
      p: () => pw,
      q: () => Kw,
      t: () => Qw,
      x: () => Zw
    });
    var Fw = Uw(4323),
      Dw = Uw(42170);
    const uw = "bloxd-world-code-directory-sync",
      jw = "handles",
      pw = "[INVALID SCHEMATIC PLACEHOLDER]";

    function ow(ww, Pw) {
      return `${ww}::${Pw}`
    }
    const Lw = new Set(["node_modules", ".git"]);

    function Kw() {
      return "undefined" !== typeof window && "function" === typeof window.showDirectoryPicker
    }

    function tw() {
      return new Promise(((ww, Pw) => {
        const Uw = indexedDB.open(uw, 1);
        Uw.onupgradeneeded = () => {
          const ww = Uw.result;
          ww.objectStoreNames.contains(jw) || ww.createObjectStore(jw)
        }, Uw.onsuccess = () => {
          ww(Uw.result)
        }, Uw.onerror = () => {
          var ww;
          Pw(null !== (ww = Uw.error) && void 0 !== ww ? ww : new Error("Failed to open directory sync IndexedDB"))
        }
      }))
    }
    async function ew(ww, Pw) {
      const Uw = await tw();
      try {
        await new Promise(((Fw, Dw) => {
          const uw = Uw.transaction(jw, "readwrite");
          uw.objectStore(jw).put(Pw, ww), uw.oncomplete = () => {
            Fw()
          }, uw.onerror = () => {
            var ww;
            Dw(null !== (ww = uw.error) && void 0 !== ww ? ww : new Error("Failed to store directory handle"))
          }
        }))
      } finally {
        Uw.close()
      }
    }
    async function Qw(ww) {
      const Pw = await tw();
      try {
        return await new Promise(((Uw, Fw) => {
          const Dw = Pw.transaction(jw, "readonly").objectStore(jw).get(ww);
          Dw.onsuccess = () => {
            var ww;
            Uw(null !== (ww = Dw.result) && void 0 !== ww ? ww : null)
          }, Dw.onerror = () => {
            var ww;
            Fw(null !== (ww = Dw.error) && void 0 !== ww ? ww : new Error("Failed to load directory handle"))
          }
        }))
      } finally {
        Pw.close()
      }
    }
    async function hw(ww) {
      const Pw = await tw();
      try {
        await new Promise(((Uw, Fw) => {
          const Dw = Pw.transaction(jw, "readwrite");
          Dw.objectStore(jw).delete(ww), Dw.oncomplete = () => {
            Uw()
          }, Dw.onerror = () => {
            var ww;
            Fw(null !== (ww = Dw.error) && void 0 !== ww ? ww : new Error("Failed to clear directory handle"))
          }
        }))
      } finally {
        Pw.close()
      }
    }
    async function Ew(ww) {
      const Pw = {
        mode: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "readwrite"
      };
      return "granted" === await ww.queryPermission(Pw) || "granted" === await ww.requestPermission(Pw)
    }
    async function Zw(ww) {
      if (!Kw()) return null;
      try {
        const Pw = await window.showDirectoryPicker({
          mode: "readwrite"
        });
        return await ew(ww, Pw), Pw
      } catch (Pw) {
        if (function(ww) {
            return ww instanceof DOMException && "AbortError" === ww.name
          }(Pw)) return null;
        throw Pw
      }
    }

    function gw(ww) {
      return ww.startsWith(".") || Lw.has(ww)
    }

    function Ww(ww) {
      if (!ww) return !0;
      const Pw = ww.split("/");
      for (const Uw of Pw)
        if ("" === Uw || "." === Uw || ".." === Uw) return !1;
      return !0
    }
    async function nw(ww, Pw, Uw) {
      for await (const [uw, jw] of ww.entries()) {
        if ("directory" === jw.kind) {
          if (gw(uw)) continue;
          const ww = Pw ? `${Pw}/${uw}` : uw;
          if (!Ww(ww)) continue;
          await nw(jw, ww, Uw);
          continue
        }
        const ww = Pw ? `${Pw}/${uw}` : uw;
        if (!(0, Fw.o)(ww) && !(0, Dw.b)(ww)) continue;
        const pw = await jw.getFile();
        Uw[ww] = (0, Dw.b)(ww) ? await fw(pw) : await pw.text()
      }
    }
    async function sw(ww) {
      const Pw = {};
      return await nw(ww, "", Pw), Pw
    }

    function aw(ww) {
      return !(!ww || ww !== ww.trim() || ww.startsWith("/") || ww.includes("\\") || ww.includes("\0")) && Ww(ww)
    }
    async function Aw(ww, Pw, Uw) {
      const Fw = Pw.split("/"),
        Dw = Fw[Fw.length - 1];
      let uw = ww;
      for (let jw = 0; jw < Fw.length - 1; jw++) uw = await uw.getDirectoryHandle(Fw[jw], {
        create: Uw
      });
      return {
        dir: uw,
        fileName: Dw
      }
    }
    async function lw(ww, Pw, Uw) {
      if (!aw(Pw)) throw new Error(`Refusing to write unsafe path: ${Pw}`);
      const {
        dir: Fw,
        fileName: Dw
      } = await Aw(ww, Pw, !0), uw = await Fw.getFileHandle(Dw, {
        create: !0
      }), jw = await uw.createWritable();
      await jw.write(Uw), await jw.close()
    }
    async function dw(ww, Pw, Uw) {
      const Fw = await async function(ww, Pw) {
        if (!aw(Pw)) return null;
        try {
          const {
            dir: Uw,
            fileName: Fw
          } = await Aw(ww, Pw, !1), Dw = await Uw.getFileHandle(Fw), uw = await Dw.getFile();
          return await uw.text()
        } catch (Uw) {
          if (Uw instanceof DOMException && ("NotFoundError" === Uw.name || "NotAllowedError" === Uw.name)) return null;
          throw Uw
        }
      }(ww, Pw);
      Fw !== Uw && await lw(ww, Pw, Uw)
    }
    async function Hw(ww, Pw, Uw) {
      if (!(0, Fw.o)(Pw) && !(0, Dw.b)(Pw)) throw new Error(`Refusing to write non-allowlisted path: ${Pw}`);
      if ((0, Dw.b)(Pw)) {
        if (await Bw(ww, Pw) === pw) throw new Error(`Move the binary schematic ${Pw} outside the linked folder before syncing its placeholder`)
      }
      await lw(ww, Pw, Uw)
    }
    async function qw(ww, Pw) {
      if (!aw(Pw)) throw new Error(`Refusing to remove unsafe path: ${Pw}`);
      try {
        const {
          dir: Uw,
          fileName: Fw
        } = await Aw(ww, Pw, !1);
        await Uw.removeEntry(Fw)
      } catch (Uw) {
        if (Uw instanceof DOMException && ("NotFoundError" === Uw.name || "NotAllowedError" === Uw.name)) return;
        throw Uw
      }
    }
    async function Mw(ww, Pw) {
      if (!aw(Pw)) return null;
      try {
        const Uw = Pw.split("/");
        let Fw = ww;
        for (const ww of Uw) Fw = await Fw.getDirectoryHandle(ww);
        return Fw
      } catch (Uw) {
        if (Uw instanceof DOMException && ("NotFoundError" === Uw.name || "NotAllowedError" === Uw.name)) return null;
        throw Uw
      }
    }
    async function mw(ww, Pw) {
      if ((0, Fw.o)(Pw) || (0, Dw.b)(Pw)) {
        if ((0, Dw.b)(Pw)) {
          if (await Bw(ww, Pw) === pw) throw new Error(`Refusing to remove a binary schematic: ${Pw}`)
        }
        await qw(ww, Pw)
      }
    }
    async function fw(ww) {
      if (ww.size > 64) return pw;
      const Pw = await ww.text();
      return Array.from(Pw).some((ww => {
        const Pw = ww.charCodeAt(0);
        return Pw < 9 || Pw > 13 && Pw < 32 || 65533 === Pw
      })) ? pw : Pw
    }
    async function Bw(ww, Pw) {
      try {
        const {
          dir: Uw,
          fileName: Fw
        } = await Aw(ww, Pw, !1);
        return await fw(await (await Uw.getFileHandle(Fw)).getFile())
      } catch (Uw) {
        if (Uw instanceof DOMException && "NotFoundError" === Uw.name) return null;
        throw Uw
      }
    }
    async function zw(ww, Pw) {
      const Uw = await sw(ww);
      for (const Fw of Object.keys(Uw)) Fw in Pw || (0, Dw.b)(Fw) || await mw(ww, Fw);
      for (const [uw, jw] of Object.entries(Pw))((0, Fw.o)(uw) || (0, Dw.b)(uw)) && await Hw(ww, uw, jw)
    }

    function Yw(ww, Pw) {
      var Uw, Fw;
      let Dw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const uw = null !== (Uw = Dw.debounceMs) && void 0 !== Uw ? Uw : 300,
        jw = null !== (Fw = Dw.pollMs) && void 0 !== Fw ? Fw : 1e3;
      let pw = !1,
        ow = null,
        Lw = null,
        Kw = null;
      const tw = () => {
          pw || (ow && clearTimeout(ow), ow = setTimeout((() => {
            ow = null, ew()
          }), uw))
        },
        ew = async () => {
          if (!pw) try {
            if (!await Ew(ww, "readwrite")) return;
            const Uw = await sw(ww);
            pw || Pw(Uw)
          } catch (Uw) {
            console.error("[WorldCodeDirectorySync] Failed to read watched directory", Uw)
          }
        };
      ew();
      const Qw = window.FileSystemObserver;
      if (Qw) try {
        Kw = new Qw((() => {
          tw()
        })), Kw.observe(ww, {
          recursive: !0
        })
      } catch (hw) {
        console.warn("[WorldCodeDirectorySync] FileSystemObserver unavailable, falling back to polling", hw), Kw = null
      }
      return Kw || (Lw = setInterval((() => {
        tw()
      }), jw)), () => {
        pw = !0, ow && clearTimeout(ow), Lw && clearInterval(Lw), Kw && Kw.disconnect()
      }
    }
  },
  41822: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => gw
    });
    var Fw = Uw(1597),
      Dw = Uw(76),
      uw = Uw(97),
      jw = Uw(1527),
      pw = Uw(1390),
      ow = Uw.n(pw),
      Lw = Uw(2360),
      Kw = Uw(1853),
      tw = Uw(1612),
      ew = Uw(1972),
      Qw = Uw(2274),
      hw = Uw(1966),
      Ew = Uw(1428);
    const Zw = 14;

    function gw(ww) {
      let {
        className: Pw,
        triggerElementRef: Uw,
        options: pw
      } = ww;
      const {
        t: gw
      } = (0, jw.F)(), [Ww, nw] = (0, Dw.useState)(!1), [sw, aw] = (0, Dw.useState)({
        x: 0,
        y: 0
      }), Aw = (0, Dw.useRef)(null);
      (0, Dw.useEffect)((() => {
        let ww = null;
        const Pw = Pw => {
            ww = {
              x: Pw.clientX,
              y: Pw.clientY
            }
          },
          Fw = Pw => {
            if (null === ww || !(0, hw.e)(ww, Pw)) return;
            ww = null;
            const Uw = Zw * (0, Lw.getRemInPx)();
            aw({
              x: Math.min(Pw.clientX, window.innerWidth - Uw - 5),
              y: Pw.clientY
            }), nw((ww => !ww))
          },
          Dw = ww => {
            var Pw;
            null !== (Pw = Aw.current) && void 0 !== Pw && Pw.contains(ww.relatedTarget) || nw(!1)
          },
          uw = Uw.current;
        return uw.addEventListener("pointerdown", Pw), uw.addEventListener("pointerup", Fw), uw.addEventListener("mouseleave", Dw), () => {
          uw.removeEventListener("pointerdown", Pw), uw.removeEventListener("pointerup", Fw), uw.removeEventListener("mouseleave", Dw)
        }
      }), [Uw]), (0, Dw.useEffect)((() => {
        if (Ww) return (0, Qw.d)("pointerdown", (ww => {
          !Aw.current || Aw.current.contains(ww.target) || Uw.current.contains(ww.target) || nw(!1)
        }))
      }), [Ww, Uw]), (0, Dw.useLayoutEffect)((() => {
        if (!Ww || !Aw.current) return;
        const ww = Aw.current.getBoundingClientRect().height,
          Pw = Math.max(5, window.innerHeight - ww - 5);
        sw.y > Pw && aw({
          x: sw.x,
          y: Pw
        })
      }), [Ww, sw]), (0, tw.r)("popup", Aw, (() => {
        nw(!1)
      }), Ww);
      const lw = pw.filter((ww => !1 !== ww.show));
      return Ww && 0 !== lw.length ? (0, uw.createPortal)((0, Ew.jsx)(Fw.d, {
        level: 3,
        surface: "raised",
        ref: Aw,
        className: ow()("FloatingActions", {
          [Pw]: Pw
        }),
        style: {
          width: `${Zw}rem`,
          top: sw.y,
          left: sw.x
        },
        children: lw.map((ww => {
          let {
            icon: Pw,
            text: Uw,
            onPointerDown: Fw,
            analyticsClick: Dw
          } = ww;
          return (0, Ew.jsxs)("div", {
            className: "FloatingAction",
            "data-pad-focusable": !0,
            onPointerUp: ww => {
              void 0 !== Dw && (0, ew.reportAnalyticsClick)(Dw), Fw(ww), nw(!1), ww.stopPropagation()
            },
            children: [(0, Ew.jsx)(Kw.b, {
              name: Pw
            }), (0, Ew.jsx)("div", {
              children: gw(Uw)
            })]
          }, Uw)
        }))
      }), function() {
        var ww;
        return null !== (ww = document.querySelector(".WholeAppWrapperInner")) && void 0 !== ww ? ww : document.body
      }()) : null
    }
  },
  41824: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => tw
    });
    var Fw = Uw(2654),
      Dw = Uw(4341),
      uw = Uw(41830),
      jw = Uw(41836);
    const pw = {
      kick: "lobbyManageEntry:kicked",
      ban: "lobbyManageEntry:banned",
      unban: "lobbyManageEntry:unbanned"
    };

    function ow(ww, Pw) {
      return async () => function(ww, Pw, Uw) {
        return null === Pw ? {
          message: {
            key: "lobbyManageEntry:noAnswer"
          },
          next: null
        } : Pw.ok ? {
          message: {
            key: pw[ww.type]
          },
          next: Uw
        } : {
          message: {
            fromServer: Pw.message
          },
          next: null
        }
      }(ww, await (0, uw.g)(ww), Pw())
    }

    function Lw(ww) {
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
        run: ow({
          type: "ban",
          name: ww
        }, (() => function(ww) {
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
            run: ow({
              type: "unban",
              name: ww
            }, (() => null))
          }
        }(ww)))
      }
    }

    function Kw(ww, Pw) {
      if (null === ww) return [];
      const Uw = [],
        Fw = function(ww, Pw) {
          var Uw, Fw;
          return null !== (Uw = null !== (Fw = ww.here.find((ww => ww.name === Pw))) && void 0 !== Fw ? Fw : ww.away.find((ww => ww.name === Pw))) && void 0 !== Uw ? Uw : null
        }(ww, Pw);
      var uw, pw;
      null !== Fw && void 0 !== Fw && Fw.can.kick && Uw.push((uw = Pw, pw = Fw.can.ban, {
        kind: "act",
        icon: "person-falling-burst",
        text: "lobbyManageEntry:kick",
        destructive: !1,
        confirm: null,
        analyticsClick: {
          id: "lobby_manage.kick",
          value: "profile_card"
        },
        run: ow({
          type: "kick",
          name: uw
        }, (() => pw ? Lw(uw) : null))
      })), null !== Fw && void 0 !== Fw && Fw.can.ban && Uw.push(Lw(Pw));
      const Kw = null !== Fw && (0, jw.h)(Fw).length > 0;
      let tw = "lobbyManageEntry:manageLobby";
      return Kw && (tw = "none" === Fw.role ? "lobbyManageEntry:giveRole" : "lobbyManageEntry:changeRole"), Uw.push({
        kind: "leave",
        icon: "users-gear",
        text: tw,
        destructive: !1,
        onClick: () => {
          (0, Dw.h)({
            page: "players",
            focusName: Pw,
            source: Kw ? "profile_card_role" : "profile_card"
          })
        }
      }), Uw
    }

    function tw(ww) {
      var Pw;
      return Kw(null !== (Pw = Fw.b.get("lobbyManage")) && void 0 !== Pw ? Pw : null, ww)
    }
  },
  37959: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ew,
      f: () => hw
    });
    var Fw = Uw(76),
      Dw = Uw(1813),
      uw = Uw(1527),
      jw = Uw(1951),
      pw = Uw(6436),
      ow = Uw(7923),
      Lw = Uw(1597),
      Kw = Uw(1629),
      tw = Uw(1428);

    function ew(ww) {
      let {
        loading: Pw,
        schematics: Uw,
        onSchematicPicked: Fw,
        selectedSchematicIdList: Dw = [],
        disableAutoExport: ow
      } = ww;
      const {
        t: Lw
      } = (0, uw.F)();
      return (0, tw.jsxs)("div", {
        className: "SchematicList",
        children: [Pw && (0, tw.jsx)(jw.d, {}), !Pw && 0 === Uw.length && (0, tw.jsx)("div", {
          className: "NoSchematicsText",
          children: Lw("worldBuilder:noSavedSchematic")
        }), !Pw && Uw.map((ww => (0, tw.jsx)(pw.h, {
          source: {
            type: "schematic",
            schematic: ww
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            Fw(ww)
          },
          isSelected: Dw.includes(ww.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: ww.isAutoExported && ow,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, ww.schematicId)))]
      })
    }

    function Qw(ww) {
      let {
        ownedSchematics: Pw,
        currentWorldSchematicId: Uw,
        onClose: Dw
      } = ww;
      const {
        t: jw
      } = (0, uw.F)(), [pw, Qw] = (0, Fw.useState)(null);
      return (0, tw.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === pw && (0, tw.jsxs)(tw.Fragment, {
          children: [(0, tw.jsx)(Kw.c, {
            role: "heading",
            "aria-level": 1,
            children: jw("worldBuilder:schematicList")
          }), (0, tw.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, tw.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: jw("worldBuilder:clickSchematicForOptions")
            }), (0, tw.jsx)(Lw.d, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, tw.jsx)(ew, {
                loading: !1,
                schematics: Pw,
                onSchematicPicked: ww => {
                  Qw(ww)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== pw && (0, tw.jsx)(ow.k, {
          schematic: pw,
          inSourceWorld: pw.schematicId === Uw,
          onSchematicUpdate: ww => {
            Qw(ww)
          },
          onClose: () => {
            Qw(null), Dw()
          }
        })]
      })
    }

    function hw(ww) {
      let {
        ownedSchematics: Pw,
        currentWorldSchematicId: Uw,
        onClose: Fw
      } = ww;
      Dw.NotificationProvider.showCustomPopup({
        body: ww => (0, tw.jsx)(Qw, {
          ownedSchematics: Pw,
          currentWorldSchematicId: Uw,
          onClose: ww
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Fw,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  38232: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => dw,
      h: () => Aw,
      j: () => lw,
      k: () => hw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(76),
      jw = Uw(97),
      pw = Uw(1831),
      ow = Uw(1943),
      Lw = Uw(1825),
      Kw = Uw(1612),
      tw = Uw(1527),
      ew = Uw(38238),
      Qw = Uw(1428);

    function hw(ww) {
      const [Pw, Uw] = (0, uw.useState)((() => (0, ew.m)(ww)));
      return (0, uw.useEffect)((() => (Uw((0, ew.m)(ww)), (0, ew.L)((() => {
        Uw((0, ew.m)(ww))
      })))), [ww]), Pw
    }

    function Ew(ww, Pw) {
      "function" === typeof ww ? ww(Pw) : ww && (ww.current = Pw)
    }

    function Zw(ww) {
      let {
        tutorial: Pw,
        step: Uw,
        enabled: Fw = !0
      } = ww;
      const Dw = hw(Pw);
      return Fw && Dw === Uw
    }

    function gw(ww, Pw) {
      const Uw = (0, ew.p)(ww),
        Fw = Uw.indexOf(Pw);
      return !Uw.slice(Fw + 1).some((Pw => (0, ew.x)(ww, Pw)))
    }

    function Ww(ww, Pw, Uw, Fw) {
      let {
        tutorial: Dw,
        step: uw,
        waitForClick: jw = !1,
        onPrevious: pw
      } = ww;
      const ow = Pw && (0, ew.u)(Dw, uw),
        Lw = Pw && !gw(Dw, uw),
        tw = jw ? Fw : Uw;
      let Qw = null;
      ow ? Qw = () => {
        null === pw || void 0 === pw || pw(), (0, ew.r)(Dw, uw)
      } : Lw && (Qw = () => {
        (0, ew.k)(Dw)
      }), (0, Kw.r)("popup", null !== tw && void 0 !== tw ? tw : Uw, Qw, Pw && null !== tw, null, ow ? void 0 : "controller:menusSkipTutorial")
    }

    function nw(ww) {
      let {
        tutorial: Pw,
        step: Uw,
        text: Fw,
        waitForClick: Dw = !1,
        onPrevious: uw
      } = ww;
      const {
        t: jw
      } = (0, tw.F)(), pw = gw(Pw, Uw);
      return (0, Qw.jsxs)(Qw.Fragment, {
        children: [(0, Qw.jsx)("div", {
          className: "TutorialStepText",
          children: Fw
        }), (0, Qw.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, ew.u)(Pw, Uw) && (0, Qw.jsx)(ow.k, {
            className: "TutorialStepButton",
            onClick: () => {
              null === uw || void 0 === uw || uw(), (0, ew.r)(Pw, Uw)
            },
            children: jw("tutorial:back")
          }), !Dw && (0, Qw.jsx)(ow.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, ew.f)(Uw)
            },
            padDefaultFocus: !0,
            children: jw(pw ? "tutorial:done" : "tutorial:next")
          }), !pw && (0, Qw.jsx)(ow.k, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, ew.k)(Pw)
            },
            children: jw("tutorial:skip")
          })]
        })]
      })
    }
    const sw = 6;

    function aw(ww) {
      let {
        rect: Pw,
        margin: Uw
      } = ww;
      const Fw = Math.max(0, Pw.top - Uw),
        Dw = Pw.bottom + Uw,
        uw = Math.max(0, Pw.left - Uw),
        jw = Pw.right + Uw;
      return (0, Qw.jsxs)(Qw.Fragment, {
        children: [(0, Qw.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: Fw
          }
        }), (0, Qw.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Dw,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Qw.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Fw,
            left: 0,
            width: uw,
            height: Dw - Fw
          }
        }), (0, Qw.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Fw,
            left: jw,
            right: 0,
            height: Dw - Fw
          }
        })]
      })
    }

    function Aw(ww) {
      let {
        target: Pw,
        placement: Uw,
        boxRef: Fw,
        className: ow,
        spotlight: Kw = !0,
        spotlightMargin: tw = sw,
        children: ew
      } = ww;
      const {
        getArrowProps: hw,
        getTooltipProps: Ew,
        setTooltipRef: Zw,
        setTriggerRef: gw,
        update: Ww
      } = (0, pw.d)({
        placement: Uw,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, tw]
      });
      (0, uw.useLayoutEffect)((() => {
        gw(Pw)
      }), [Pw, gw]);
      const nw = function(ww, Pw) {
        const [Uw, Fw] = (0, uw.useState)(null);
        return (0, uw.useEffect)((() => {
          if (!Pw || !ww) return void Fw(null);
          let Uw = 0,
            Dw = null;
          const uw = () => {
            const Pw = ww.getBoundingClientRect();
            Dw && Pw.left === Dw.left && Pw.top === Dw.top && Pw.width === Dw.width && Pw.height === Dw.height || (Dw = Pw, Fw(Pw)), Uw = requestAnimationFrame(uw)
          };
          return uw(), () => {
            cancelAnimationFrame(Uw)
          }
        }), [ww, Pw]), Uw
      }(Pw, Kw);
      (0, uw.useEffect)((() => {
        null === Ww || void 0 === Ww || Ww()
      }), [nw, Ww]), (0, uw.useEffect)((() => {
        if (Kw || !Pw || !Ww) return;
        const ww = new ResizeObserver((() => {
          Ww()
        }));
        return ww.observe(Pw), Pw.parentElement && ww.observe(Pw.parentElement), () => {
          ww.disconnect()
        }
      }), [Pw, Kw, Ww]), (0, uw.useEffect)((() => {
        Kw && (null === Pw || void 0 === Pw || Pw.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [Pw, Kw]);
      const Aw = (0, uw.useCallback)((ww => {
        Zw(ww), Fw && (Fw.current = ww)
      }), [Zw, Fw]);
      return (0, jw.createPortal)((0, Qw.jsxs)(Qw.Fragment, {
        children: [nw && (0, Qw.jsx)(aw, {
          rect: nw,
          margin: tw
        }), (0, Qw.jsxs)("div", {
          ref: Aw,
          ...Ew({
            className: Dw()("tooltip-container SmallTextLight TutorialStep", ow)
          }),
          children: [ew, (0, Qw.jsx)("div", {
            ...hw({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Lw.l)())
    }
    const lw = (0, uw.forwardRef)((function(ww, Pw) {
      let {
        placement: Uw = "right",
        children: Fw,
        ...Dw
      } = ww;
      const jw = Zw(Dw),
        pw = (0, uw.useRef)(null),
        ow = (0, uw.useRef)(null);
      Ww(Dw, jw, pw, ow);
      const [Lw, Kw] = (0, uw.useState)(null), tw = Fw.ref, ew = (0, uw.useCallback)((ww => {
        ow.current = ww, Kw(ww), Ew(Pw, ww), Ew(tw, ww)
      }), [Pw, tw]);
      return (0, Qw.jsxs)(Qw.Fragment, {
        children: [(0, uw.cloneElement)(Fw, {
          ref: ew
        }), jw && (0, Qw.jsx)(Aw, {
          target: Lw,
          placement: Uw,
          boxRef: pw,
          children: (0, Qw.jsx)(nw, {
            ...Dw
          })
        })]
      })
    }));

    function dw(ww) {
      const Pw = Zw(ww),
        Uw = (0, uw.useRef)(null);
      return Ww(ww, Pw, Uw, null), Pw ? (0, jw.createPortal)((0, Qw.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Qw.jsx)("div", {
          ref: Uw,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Qw.jsx)(nw, {
            ...ww
          })
        })
      }), (0, Lw.l)()) : null
    }
  },
  38238: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      B: () => iw,
      F: () => kw,
      H: () => xw,
      I: () => Sw,
      L: () => Gw,
      b: () => ow,
      f: () => mw,
      i: () => pw,
      k: () => Yw,
      m: () => qw,
      p: () => Aw,
      r: () => zw,
      u: () => Bw,
      x: () => Hw
    });
    var Fw = Uw(36);
    const Dw = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      uw = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      jw = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      pw = uw.filter((ww => "docsButton" !== ww)),
      ow = jw.filter((ww => "aiHelperButton" !== ww)),
      Lw = "codeEditorTutorials",
      Kw = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      tw = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let ew = null,
      Qw = null;
    const hw = new Set,
      Ew = new Set;
    let Zw = null;
    const gw = new Set,
      Ww = new Set;

    function nw() {
      Ww.forEach((ww => {
        ww()
      }))
    }

    function sw() {
      if (!ew) {
        const ww = Fw.h.getItem(Lw);
        ew = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof ww && null !== ww ? ww : {}
        }
      }
      return ew
    }

    function aw(ww) {
      const Pw = sw();
      Pw[ww] || (ew = {
        ...Pw,
        [ww]: !0
      }, Fw.h.setItem(Lw, ew))
    }

    function Aw(ww) {
      return "docsOverview" === ww ? uw : "aiHelperOverview" === ww ? jw : Qw ? Dw[Qw] : []
    }

    function lw(ww) {
      return ("worldCodeButton" !== ww || !sw().worldCodeIntroShown) && !gw.has(ww)
    }

    function dw(ww) {
      var Pw;
      return (null === (Pw = Zw) || void 0 === Pw ? void 0 : Pw.name) === ww ? Zw.stepsDone : hw
    }

    function Hw(ww, Pw) {
      if (! function(ww) {
          return Zw ? Zw.name === ww : "welcome" === ww
        }(ww) || !lw(Pw) || dw(ww).has(Pw)) return !1;
      if (Zw) return !0;
      const Uw = Kw[Pw];
      return Uw ? !sw()[Uw] || Ew.has(Pw) : !sw()[tw[ww]]
    }

    function qw(ww) {
      var Pw;
      return null !== (Pw = Aw(ww).find((Pw => Hw(ww, Pw)))) && void 0 !== Pw ? Pw : null
    }

    function Mw(ww) {
      var Pw;
      aw(tw[ww]), (null === (Pw = Zw) || void 0 === Pw ? void 0 : Pw.name) === ww && (Zw = null)
    }

    function mw(ww) {
      const Pw = (Zw ? [Zw.name] : ["welcome", "docsOverview"]).find((Pw => qw(Pw) === ww));
      if (!Pw) return;
      dw(Pw).add(ww);
      const Uw = Kw[ww];
      Uw && (aw(Uw), Zw || Ew.add(ww)), null === qw(Pw) && Mw(Pw), nw()
    }

    function fw(ww, Pw) {
      const Uw = Aw(ww),
        Fw = dw(ww);
      for (let Dw = Uw.indexOf(Pw) - 1; Dw >= 0; Dw--)
        if (Fw.has(Uw[Dw]) && lw(Uw[Dw])) return Uw[Dw];
      return null
    }

    function Bw(ww, Pw) {
      return null !== fw(ww, Pw)
    }

    function zw(ww, Pw) {
      const Uw = fw(ww, Pw);
      Uw && (dw(ww).delete(Uw), nw())
    }

    function Yw(ww) {
      Mw(ww), "welcome" === ww && Aw("welcome").forEach((ww => {
        const Pw = Kw[ww];
        Pw && aw(Pw)
      })), nw()
    }

    function Sw(ww) {
      Zw = {
        name: ww,
        stepsDone: new Set
      }, nw()
    }

    function iw() {
      (Zw || 0 !== hw.size || 0 !== Ew.size) && (Zw = null, hw.clear(), Ew.clear(), nw())
    }

    function kw(ww, Pw) {
      const Uw = Pw ? ww : Qw === ww ? null : Qw;
      Uw !== Qw && (Qw = Uw, nw())
    }

    function xw(ww, Pw) {
      gw.has(ww) === Pw && (Pw ? gw.delete(ww) : gw.add(ww), nw())
    }

    function Gw(ww) {
      return Ww.add(ww), () => {
        Ww.delete(ww)
      }
    }
  },
  41247: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      A: () => tw,
      E: () => nw,
      I: () => gw,
      L: () => Ww,
      P: () => aw,
      b: () => Dw,
      c: () => hw,
      g: () => jw,
      k: () => Ew,
      l: () => sw,
      n: () => ew,
      r: () => Aw,
      v: () => uw,
      w: () => Kw
    });
    var Fw = Uw(2577);
    const Dw = [{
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

    function uw(ww) {
      return (0, Fw.n)(ww.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function jw(ww, Pw) {
      const {
        numLines: Uw,
        charsPerLine: Fw
      } = Dw[Pw];
      return lw(ww, Uw, Fw, !1)
    }
    const pw = 7 / 8,
      ow = .25,
      Lw = 8;

    function Kw(ww, Pw) {
      return {
        width: Math.min(ww, Lw) - 2 * ow,
        height: Math.min(Pw, Lw) - 2 * ow
      }
    }

    function tw(ww, Pw, Uw) {
      const Fw = Kw(ww, Pw),
        {
          numLines: uw,
          charsPerLine: jw
        } = Dw[Uw];
      return {
        numLines: Math.max(1, Math.floor(uw / pw * Fw.height)),
        charsPerLine: Math.max(1, Math.floor(jw * Fw.width))
      }
    }

    function ew(ww, Pw, Uw, Fw) {
      const {
        numLines: Dw,
        charsPerLine: uw
      } = tw(Uw, Fw, Pw);
      return lw(ww, Dw, uw, !1)
    }
    const Qw = Math.max(...Dw.map(((ww, Pw) => {
        const {
          numLines: Uw,
          charsPerLine: Fw
        } = tw(Lw, Lw, Pw);
        return Uw * (3 * Fw + 1)
      }))),
      hw = (Math.max(17e3, Qw + 1e3), 32e3);

    function Ew(ww) {
      return ww.slice(0, hw)
    }
    const Zw = 512e3,
      gw = 64,
      Ww = Zw;

    function nw(ww) {
      const Pw = Math.max(0, Ww - ww);
      return Math.min(Zw, Pw)
    }

    function sw(ww, Pw) {
      return ww.slice(0, nw(Pw))
    }
    const aw = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      wj: {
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

    function Aw(ww, Pw) {
      const {
        numLines: Uw,
        charsPerLine: Fw
      } = aw[Pw];
      return lw(ww, Uw, Fw, !1)
    }

    function lw(ww, Pw, Uw, Fw, Dw) {
      (Dw || Fw) && (ww = ww.slice(0, null !== Dw && void 0 !== Dw ? Dw : Pw * Uw));
      const uw = ww.split("\n");
      if (uw.length > Pw && uw.splice(Pw, uw.length - Pw), !Fw)
        for (let jw = 0; jw < uw.length; jw++) {
          const ww = uw[jw];
          ww.length > Uw && (uw[jw] = ww.substring(0, Uw), uw.length < Pw && uw.splice(jw + 1, 0, ww.substring(Uw)))
        }
      return uw.join("\n")
    }
  },
  42225: (ww, Pw, Uw) => {
    function Fw(ww, Pw) {
      return null === ww || null === Pw ? ww === Pw : ww[0] === Pw[0] && ww[1] === Pw[1] && ww[2] === Pw[2]
    }

    function Dw(ww) {
      return [ww[0] + .5, ww[1] + .5, ww[2] + .5]
    }
    Uw.d(Pw, {
      e: () => Dw,
      i: () => Fw
    })
  },
  42156: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => ow,
      g: () => pw
    });
    const Fw = {
        files: {
          "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
          "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
        },
        dependencies: [],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  debugLog: () => debugLog\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:debugLog.ts\nfunction debugLog(message) {\n  console.log(`[debug] ${message}`);\n}\n\n// world-code-plugin:index.ts\nonPlayerJoin = (player) => {\n  api.log(`Player ${player} joined - Love from Debug Plugin!`);\n};\n',
        types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
      },
      Dw = {
        files: {
          "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\n\nexport type DialogueOpts = {\n\t/** Shown above the line, such as a name. */\n\tspeakerName?: string | CustomTextStyling\n\t/** A preset such as "regular" or "gruff", or every synth parameter. Omit for a silent line. */\n\tvoice?: SpeechVoice\n\t/** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n\tdurationMs?: number\n}\n\nconst hideTimeouts: Record<PlayerId, TimeoutId> = {}\n\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item\'s icon inline\n * @param opts - The speaker\'s name, the voice that reads it out, and how long it stays up\n */\nexport function sayDialogue(playerId: PlayerId, text: DialogueText, opts: DialogueOpts = {}) {\n\tif (hideTimeouts[playerId] !== undefined) {\n\t\tclearTimeout(hideTimeouts[playerId])\n\t\t// Cleared first, so a line said again replays rather than matching the value already set\n\t\tapi.setClientOption(playerId, "dialogue", null)\n\t}\n\tapi.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice })\n\thideTimeouts[playerId] = setTimeout(\n\t\t() => {\n\t\t\tclearDialogue(playerId)\n\t\t},\n\t\topts.durationMs ?? DEFAULT_DURATION_MS,\n\t\tplayerId,\n\t)\n}\n\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\nexport function clearDialogue(playerId: PlayerId) {\n\tif (hideTimeouts[playerId] === undefined) {\n\t\treturn\n\t}\n\tclearTimeout(hideTimeouts[playerId])\n\tdelete hideTimeouts[playerId]\n\tapi.setClientOption(playerId, "dialogue", null)\n}\n\nonPlayerLeave = (playerId: PlayerId) => {\n\tdelete hideTimeouts[playerId]\n}\n'
        },
        dependencies: ["helpers"],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  clearDialogue: () => clearDialogue,\n  sayDialogue: () => sayDialogue\n});\nmodule.exports = __toCommonJS(index_exports);\nvar import_helpers = require("@plugins/helpers");\nvar DEFAULT_DURATION_MS = 6e3;\nvar hideTimeouts = {};\nfunction sayDialogue(playerId, text, opts = {}) {\n  if (hideTimeouts[playerId] !== void 0) {\n    (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n    api.setClientOption(playerId, "dialogue", null);\n  }\n  api.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice });\n  hideTimeouts[playerId] = (0, import_helpers.setTimeout)(\n    () => {\n      clearDialogue(playerId);\n    },\n    opts.durationMs ?? DEFAULT_DURATION_MS,\n    playerId\n  );\n}\nfunction clearDialogue(playerId) {\n  if (hideTimeouts[playerId] === void 0) {\n    return;\n  }\n  (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n  delete hideTimeouts[playerId];\n  api.setClientOption(playerId, "dialogue", null);\n}\nonPlayerLeave = (playerId) => {\n  delete hideTimeouts[playerId];\n};\n',
        types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every synth parameter. Omit for a silent line. */\n    voice?: SpeechVoice;\n    /** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n    durationMs?: number;\n};\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item's icon inline\n * @param opts - The speaker's name, the voice that reads it out, and how long it stays up\n */\ndeclare function sayDialogue(playerId: PlayerId, text: DialogueText, opts?: DialogueOpts): void;\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\ndeclare function clearDialogue(playerId: PlayerId): void;\n\nexport { clearDialogue, sayDialogue };\nexport type { DialogueOpts };\n"
      },
      uw = {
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
      jw = {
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
      pw = {
        debug: {
          name: "debug",
          specifier: "@plugins/debug",
          sourceVfsPath: "/node_modules/@plugins/debug/index.ts",
          typesVfsPath: "/node_modules/@plugins/debug/index.d.ts",
          files: Fw.files,
          dependencies: Fw.dependencies,
          bundledSource: Fw.bundledSource,
          types: Fw.types
        },
        dialogue: {
          name: "dialogue",
          specifier: "@plugins/dialogue",
          sourceVfsPath: "/node_modules/@plugins/dialogue/index.ts",
          typesVfsPath: "/node_modules/@plugins/dialogue/index.d.ts",
          files: Dw.files,
          dependencies: Dw.dependencies,
          bundledSource: Dw.bundledSource,
          types: Dw.types
        },
        helpers: {
          name: "helpers",
          specifier: "@plugins/helpers",
          sourceVfsPath: "/node_modules/@plugins/helpers/index.ts",
          typesVfsPath: "/node_modules/@plugins/helpers/index.d.ts",
          files: uw.files,
          dependencies: uw.dependencies,
          bundledSource: uw.bundledSource,
          types: uw.types
        },
        sessionBasedGame: {
          name: "sessionBasedGame",
          specifier: "@plugins/sessionBasedGame",
          sourceVfsPath: "/node_modules/@plugins/sessionBasedGame/index.ts",
          typesVfsPath: "/node_modules/@plugins/sessionBasedGame/index.d.ts",
          files: jw.files,
          dependencies: jw.dependencies,
          bundledSource: jw.bundledSource,
          types: jw.types
        }
      };

    function ow(ww) {
      const Pw = [],
        Uw = new Set,
        Fw = ww => {
          if (Uw.has(ww)) return;
          const Dw = pw[ww];
          if (Dw) {
            Uw.add(ww);
            for (const ww of Dw.dependencies) Fw(ww);
            Pw.push(ww)
          }
        };
      for (const Dw of ww) Fw(Dw);
      return Pw
    }
  },
  42167: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => ow,
      g: () => pw,
      k: () => jw,
      n: () => uw,
      o: () => Lw,
      r: () => Kw,
      s: () => hw,
      u: () => Qw,
      y: () => ew
    });
    var Fw = Uw(824);
    const Dw = ["quickjs", "ses"];

    function uw(ww) {
      return Dw.includes(ww)
    }

    function jw(ww) {
      return ww === Fw.g || ww === Fw.j
    }

    function pw(ww, Pw) {
      return ww === Fw.g && Pw === Fw.j || ww === Fw.j && Pw === Fw.g
    }

    function ow(ww) {
      const Pw = Fw.j in ww,
        Uw = Fw.g in ww;
      return Pw && Uw ? null : Pw ? Fw.j : Uw ? Fw.g : null
    }

    function Lw(ww, Pw, Uw) {
      const Fw = `${Pw}/`;
      return ww.filter((ww => ww.startsWith(Fw))).map((ww => [ww, `${Uw}/${ww.slice(Fw.length)}`]))
    }

    function Kw(ww, Pw) {
      let Uw = 0;
      for (const [Fw, Dw] of Object.entries(ww)) Fw !== Pw && (Uw += Dw.length);
      return Uw
    }
    const tw = "@plugins/";

    function ew(ww) {
      return `${tw}${ww}`
    }

    function Qw(ww, Pw) {
      return `/node_modules/@plugins/${ww}/${Pw}`
    }

    function hw(ww) {
      if (!ww.startsWith(tw)) return null;
      const Pw = ww.slice(tw.length);
      return function(ww) {
        return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(ww)
      }(Pw) ? Pw : null
    }
  },
  42170: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => pw,
      f: () => Dw,
      i: () => jw,
      m: () => ow,
      p: () => uw
    });
    var Fw = Uw(4323);
    const Dw = 5,
      uw = "[SCHEMATIC]",
      jw = 1024e4;

    function pw(ww) {
      return ww.endsWith(".bloxdschem") && (0, Fw.o)(ww.slice(0, -11) + ".ts") && ww.length <= 64
    }

    function ow(ww) {
      return Object.fromEntries(Object.keys(ww).map((ww => [ww, uw])))
    }
  },
  41839: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);