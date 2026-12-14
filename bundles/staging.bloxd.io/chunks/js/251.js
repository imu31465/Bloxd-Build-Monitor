export const id = 251;
export const ids = [251];
export const modules = {
  41526: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => rY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(5354),
      BY = bY(18),
      VY = bY(3002),
      yY = bY(5133),
      pY = bY(2588),
      ZY = bY(16),
      fY = bY(2503),
      CY = bY(41535),
      oY = bY(3937),
      FY = bY(5279),
      xY = bY(4764),
      KY = bY(4749),
      eY = bY(4742),
      DY = bY(6284),
      GY = bY(41537),
      AY = bY(2989),
      LY = bY(2596),
      mY = (bY(41552), bY(1418));

    function PY(YY) {
      for (let bY = YY.length - 1; bY >= 0; bY--) {
        const lY = "string" === typeof(QY = YY[bY]) ? QY : "str" in QY && "string" === typeof QY.str ? QY.str : "";
        if ("" !== lY.trim()) return lY
      }
      var QY;
      return ""
    }

    function rY(YY) {
      let {
        messages: QY,
        reportedPlayers: bY
      } = YY;
      return (0, mY.jsx)(mY.Fragment, {
        children: QY.map((YY => (0, mY.jsx)(jY, {
          message: YY,
          reportedPlayers: bY
        }, YY.clientChatMsgId)))
      })
    }
    const jY = (0, lY.memo)((function(YY) {
      var QY;
      let {
        message: bY,
        reportedPlayers: HY
      } = YY;
      const rY = (0, lY.useRef)(null),
        [jY] = (0, lY.useState)(AY.k),
        {
          author: cY
        } = bY,
        hY = null === cY || void 0 === cY ? void 0 : cY.id,
        wY = null !== (QY = null === cY || void 0 === cY ? void 0 : cY.name) && void 0 !== QY ? QY : void 0,
        dY = (0, pY.d)(wY),
        gY = null !== cY && void 0 !== cY && cY.profileEffect ? oY.f[cY.profileEffect] : void 0,
        zY = null !== cY && !cY.local,
        {
          worldCodeLineId: iY
        } = bY,
        uY = (0, LY.h)("hiddenPlayerNames", (YY => (0, FY.j)(zY, wY, YY))),
        OY = null === bY.serverChatMsgId || null === cY ? null : {
          text: PY(bY.content),
          hiddenFromReplay: bY.hiddenFromReplay,
          serverChatMsgId: bY.serverChatMsgId,
          authorId: cY.id
        },
        WY = (0, yY.j)(zY && null !== wY && void 0 !== wY ? wY : null),
        tY = (0, eY.j)(rY);
      (0, lY.useEffect)((() => () => {
        eY.e.closeIfOwner(rY)
      }), []);
      const EY = null !== cY && null !== iY,
        UY = [];
      zY && null !== OY && !HY.includes(hY) && UY.push({
        icon: "flag",
        text: EY ? "general:reportPlayer" : "general:report",
        onClick: () => {
          BY.n.Rp("OpenReportMenu", {
            playerEId: hY,
            playerName: wY,
            vB: OY,
            serverChatMsgId: OY.serverChatMsgId
          })
        }
      }), null !== iY && UY.push({
        icon: "flag",
        text: EY ? "general:reportGameMessage" : "general:report",
        onClick: () => {
          BY.n.Rp("OpenReportMenu", {
            playerEId: null,
            playerName: void 0,
            vB: {
              text: (0, qY.b)(bY.content),
              hiddenFromReplay: bY.hiddenFromReplay
            },
            serverChatMsgId: iY
          })
        }
      });
      const NY = zY && void 0 !== wY ? (0, DY.c)(WY, wY, OY) : [];
      return (0, mY.jsxs)("div", {
        ref: rY,
        className: vY()("MessageWrapper", {
          ChatMsgSelectWrapper: hY,
          Still: jY
        }),
        "data-replay-hidden": bY.hiddenFromReplay ? "" : void 0,
        onContextMenu: uY ? YY => {
          (0, xY.f)(rY, YY, {
            ...(0, FY.f)(hY, wY),
            showLocation: !1,
            status: null,
            extraActions: UY,
            moderationActions: (0, GY.d)(wY),
            friendRequestSource: "chat"
          }, ZY.d.get("isTouchScreen"))
        } : void 0,
        onPointerDown: uY ? YY => {
          (0, KY.b)(YY, (() => (0, FY.f)(hY, wY).playerSocialPreview))
        } : void 0,
        children: [gY && (0, mY.jsx)(gY, {
          className: "ChatMessageBackground",
          simple: !0
        }), (zY || null !== iY) && !tY && (0, mY.jsx)(CY.b, {
          className: "ChatFloatingActions",
          triggerElementRef: rY,
          options: [...UY.map((YY => {
            let {
              icon: QY,
              text: bY,
              onClick: lY
            } = YY;
            return {
              icon: QY,
              text: bY,
              onPointerDown: lY
            }
          })), ...NY, {
            icon: "user-plus",
            text: "socialBar:sendFriendRequest",
            onPointerDown: YY => {
              (0, VY.m)(wY, "chat")
            },
            analyticsClick: {
              id: "social.add_friend",
              value: "chat"
            },
            show: uY && "blocked" !== WY
          }]
        }), (0, mY.jsx)(fY.b, {
          text: bY.content,
          friendBadgeFor: dY ? wY : void 0
        }, bY.clientChatMsgId)]
      }, bY.clientChatMsgId)
    }))
  },
  41867: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      CodeEditor: () => gl
    });
    var lY = bY(64),
      HY = bY(18),
      vY = bY(1897),
      qY = bY(438),
      BY = bY(2547),
      VY = bY(41874),
      yY = bY(2596),
      pY = bY(3302),
      ZY = bY(1447),
      fY = bY(1587),
      CY = bY(6682),
      oY = bY(4158),
      FY = bY(1900),
      xY = bY(105),
      KY = bY(2520),
      eY = bY(1914),
      DY = bY(1391),
      GY = bY.n(DY),
      AY = bY(1517),
      LY = bY(425),
      mY = bY(769),
      PY = bY(4151),
      rY = bY(41899),
      jY = bY(753),
      cY = bY(40946),
      hY = bY(446),
      wY = bY(1813),
      dY = bY(1785),
      gY = bY(1776),
      zY = bY(4110),
      iY = bY(1400),
      uY = bY(1418);

    function OY(YY) {
      let {
        peers: QY
      } = YY;
      const [bY, HY] = (0, lY.useState)(null), vY = (0, yY.k)("players"), qY = (0, lY.useRef)(QY);
      (QY.length > 0 || !iY.b) && (qY.current = QY);
      const BY = qY.current;
      return 0 === BY.length && iY.b ? null : (0, uY.jsx)("div", {
        className: "CodeEditorPresence",
        children: BY.map((YY => {
          var QY, lY;
          const qY = null !== (QY = null === (lY = vY.byId[YY.playerId]) || void 0 === lY ? void 0 : lY.cosmetics) && void 0 !== QY ? QY : {};
          return (0, uY.jsxs)("div", {
            className: GY()("PresenceIcon", {
              Viewer: !YY.isEditor
            }),
            style: {
              backgroundColor: YY.colour
            },
            onMouseEnter: () => {
              HY(YY.playerId)
            },
            onMouseLeave: () => {
              HY(null)
            },
            children: [(0, uY.jsx)(zY.e, {
              cosmetics: qY
            }), bY === YY.playerId && (0, uY.jsx)("div", {
              className: "PresenceTooltip",
              style: {
                backgroundColor: YY.colour
              },
              children: YY.playerName
            })]
          }, YY.playerId)
        }))
      })
    }
    var WY = bY(1171),
      tY = bY(41884),
      EY = bY(41535),
      UY = bY(41907);

    function NY(YY) {
      const QY = YY.split("/"),
        bY = [];
      for (let lY = 1; lY < QY.length; lY++) bY.push(QY.slice(0, lY).join("/"));
      return bY
    }

    function IY(YY) {
      return YY.slice(YY.lastIndexOf("/") + 1)
    }
    var sY = bY(41890);
    const nY = (0, lY.memo)((function(YY) {
      var QY;
      let {
        files: bY,
        activePath: HY,
        canEdit: vY,
        directoryLinked: qY,
        pluginNames: BY,
        activePluginName: VY,
        activePluginFile: yY,
        onSelect: pY,
        onSelectPlugin: ZY,
        onCreate: fY,
        onRename: CY,
        onRenameFolder: oY,
        onDelete: xY,
        onToggleDirectorySync: KY,
        schematics: eY,
        onManageSchematic: DY
      } = YY;
      const {
        t: GY
      } = (0, AY.B)(), LY = null !== (QY = (0, rY.b)(bY)) && void 0 !== QY ? QY : mY.i, jY = Object.keys(bY), [hY, dY] = (0, lY.useState)((() => new Set)), zY = function(YY, QY, bY) {
        const lY = {
          folders: new Map,
          files: []
        };
        for (const qY of YY) {
          if (qY === QY) continue;
          let YY = lY;
          for (const QY of NY(qY)) {
            let bY = YY.folders.get(QY);
            bY || (bY = {
              folders: new Map,
              files: []
            }, YY.folders.set(QY, bY)), YY = bY
          }
          YY.files.push(qY)
        }
        const HY = [];
        YY.includes(QY) && HY.push({
          kind: "file",
          path: QY,
          name: IY(QY),
          depth: 0
        });
        const vY = (YY, QY) => {
          const lY = [...YY.folders.entries()].sort(((YY, QY) => {
            let [bY] = YY, [lY] = QY;
            return bY.localeCompare(lY)
          }));
          for (const [qY, BY] of lY) {
            const YY = bY.has(qY);
            HY.push({
              kind: "folder",
              path: qY,
              name: IY(qY),
              depth: QY,
              collapsed: YY
            }), YY || vY(BY, QY + 1)
          }
          YY.files.sort(((YY, QY) => YY.localeCompare(QY)));
          for (const bY of YY.files) HY.push({
            kind: "file",
            path: bY,
            name: IY(bY),
            depth: QY
          })
        };
        return vY(lY, 0), HY
      }(jY, LY, hY);
      (0, lY.useEffect)((() => {
        dY((YY => {
          const QY = new Set(YY);
          let bY = !1;
          for (const lY of NY(HY)) bY = QY.delete(lY) || bY;
          return bY ? QY : YY
        }))
      }), [HY]);
      const iY = jY.length >= cY.D,
        OY = (YY, QY) => {
          if (YY.length > PY.r) return `Path must be at most ${PY.r} characters`;
          if (!(0, PY.o)(YY)) return "Use a relative .js, .ts, or .d.ts path, e.g. lib/util.js";
          if ("index.d.ts" === YY) return "index.d.ts cannot be the world-code entry";
          const lY = !!QY && (0, rY.e)(QY, YY);
          if (QY && (0, rY.f)(QY) && !lY) return `Cannot rename ${QY} (only swapping ${mY.i} and ${mY.j} is allowed)`;
          if (YY in bY) return "A file with that path already exists";
          if ((0, rY.f)(YY) && !lY) {
            if ((YY === mY.i ? mY.j : mY.i) in bY) return `World code cannot have both ${mY.i} and ${mY.j}`
          }
          return null
        },
        WY = YY => {
          gY.NotificationProvider.showInputPopup({
            title: "codeEditor:newFile",
            subtitle: "codeEditor:newFilePathHint",
            placeholderText: "lib/util.js",
            initialValue: void 0 === YY ? void 0 : `${YY}/`,
            submitText: "general:create",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${sY.c}`,
            validate: YY => OY(YY)
          }).getResult().then((YY => {
            "notificationTornDown" !== YY && null !== YY && "submit" === YY.type && fY(YY.value)
          }))
        },
        EY = YY => {
          gY.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFile",
            subtitle: "codeEditor:newFilePathHint",
            initialValue: YY,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${sY.c}`,
            validate: QY => QY === YY ? "That is already the file's path" : OY(QY, YY)
          }).getResult().then((QY => {
            "notificationTornDown" !== QY && null !== QY && "submit" === QY.type && CY(YY, QY.value)
          }))
        },
        nY = YY => {
          const QY = YY => YY.replace(/\/+$/, "");
          gY.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFolder",
            subtitle: "codeEditor:renameFolderHint",
            initialValue: YY,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${sY.c}`,
            validate: bY => {
              const lY = QY(bY);
              if (lY === YY) return "That is already the folder's path";
              for (const [QY, HY] of(0, rY.m)(jY, YY, lY)) {
                const YY = OY(HY, QY);
                if (null !== YY) return YY
              }
              return null
            }
          }).getResult().then((bY => {
            "notificationTornDown" !== bY && null !== bY && "submit" === bY.type && oY(YY, QY(bY.value))
          }))
        },
        MY = YY => {
          gY.NotificationProvider.showPromptPopup({
            title: "codeEditor:deleteFile",
            subtitle: "codeEditor:deleteFileConfirm",
            textOpts: {
              subtitle: {
                path: YY
              }
            },
            confirmText: "general:delete",
            destructive: !0,
            cancelText: "general:cancel",
            middleScreenPopupContainerClassName: sY.c
          }).getResult().then((QY => {
            !0 === QY && xY(YY)
          }))
        };
      return (0, uY.jsxs)("div", {
        className: "CodeEditorFileTree",
        children: [(0, uY.jsxs)("div", {
          className: "FileTreeHeader",
          children: [(0, uY.jsx)("span", {
            children: "Files"
          }), vY && !iY && (0, uY.jsx)(FY.s, {
            className: "FileTreeHeaderButton",
            onClick: () => {
              WY()
            },
            children: (0, uY.jsx)(wY.e, {
              name: "plus"
            })
          })]
        }), (0, uY.jsxs)("div", {
          className: "FileTreeList",
          children: [zY.map((YY => {
            const QY = YY.path;
            if ("folder" === YY.kind) return (0, uY.jsx)(XY, {
              path: QY,
              name: YY.name,
              depth: YY.depth,
              collapsed: YY.collapsed,
              onToggle: () => {
                var YY;
                YY = QY, dY((QY => {
                  const bY = new Set(QY);
                  return bY.delete(YY) || bY.add(YY), bY
                }))
              },
              canCreate: vY && !iY,
              canRename: vY,
              onCreate: WY,
              onRename: nY
            }, `folder:${QY}`);
            const lY = (0, rY.f)(QY),
              qY = mY.i in bY && mY.j in bY,
              BY = !lY || qY,
              yY = null === VY && QY === HY;
            return (0, uY.jsx)(RY, {
              path: QY,
              label: YY.name,
              depth: YY.depth,
              isActive: yY,
              canRename: vY,
              onSelect: pY,
              onRename: EY,
              onDelete: MY,
              canDelete: BY && vY
            }, QY)
          })), (0, uY.jsxs)("div", {
            className: "FileTreeHeader Secondary",
            children: [(0, uY.jsxs)("span", {
              children: ["Schematics (", Object.keys(eY).length, "/", UY.e, ")"]
            }), vY && (0, uY.jsx)(FY.s, {
              className: "FileTreeHeaderButton",
              disabled: Object.keys(eY).length >= UY.e,
              onClick: () => {
                DY("")
              },
              children: (0, uY.jsx)(wY.e, {
                name: "plus"
              })
            })]
          }), Object.keys(eY).sort().map((YY => (0, uY.jsx)(RY, {
            path: YY,
            isActive: !1,
            canRename: !1,
            canDelete: !1,
            onSelect: DY
          }, YY))), BY.length > 0 && (0, uY.jsxs)(uY.Fragment, {
            children: [(0, uY.jsx)("div", {
              className: "FileTreeHeader Secondary",
              children: (0, uY.jsx)("span", {
                children: "Plugins"
              })
            }), BY.map((YY => {
              var QY;
              const bY = tY.i[YY],
                lY = Object.keys(null !== (QY = null === bY || void 0 === bY ? void 0 : bY.files) && void 0 !== QY ? QY : {
                  "index.ts": ""
                }).sort(((YY, QY) => "index.ts" === YY ? -1 : "index.ts" === QY ? 1 : YY.localeCompare(QY)));
              return (0, uY.jsxs)("div", {
                children: [(0, uY.jsx)("div", {
                  className: "FileTreePluginName",
                  children: (0, rY.t)(YY)
                }), lY.map((QY => (0, uY.jsx)(RY, {
                  path: QY,
                  nested: !0,
                  isActive: VY === YY && yY === QY,
                  canRename: !1,
                  onSelect: () => {
                    ZY(YY, QY)
                  },
                  canDelete: !1
                }, QY)))]
              }, YY)
            }))]
          })]
        }), (0, uY.jsx)("div", {
          className: "FileTreeFooter",
          children: (0, uY.jsx)(FY.e, {
            className: "FileTreeFooterButton",
            onClick: KY,
            children: GY(qY ? "codeEditor:directorySyncUnlink" : "codeEditor:directorySyncLink")
          })
        })]
      })
    }));

    function MY(YY) {
      return YY > 0 ? {
        className: "Indented",
        style: {
          "--tree-depth": YY
        }
      } : {
        className: void 0,
        style: void 0
      }
    }

    function aY(YY) {
      let {
        depth: QY
      } = YY;
      return (0, uY.jsx)(uY.Fragment, {
        children: Array.from({
          length: QY
        }, ((YY, QY) => (0, uY.jsx)("span", {
          className: "FileTreeIndentGuide",
          style: {
            "--guide-level": QY
          }
        }, QY)))
      })
    }

    function XY(YY) {
      let {
        path: QY,
        name: bY,
        depth: lY,
        collapsed: HY,
        onToggle: vY,
        canCreate: qY,
        canRename: BY,
        onCreate: VY,
        onRename: yY
      } = YY;
      const pY = [];
      qY && pY.push({
        icon: "plus",
        text: "codeEditor:newFile",
        onPointerDown: () => {
          VY(QY)
        }
      }), BY && pY.push({
        icon: "pen",
        text: "codeEditor:renameFolder",
        onPointerDown: () => {
          yY(QY)
        }
      });
      const ZY = MY(lY);
      return (0, uY.jsxs)("div", {
        className: GY()("FileTreeItem FileTreeFolder", ZY.className),
        style: ZY.style,
        children: [(0, uY.jsx)(aY, {
          depth: lY
        }), (0, uY.jsxs)("button", {
          type: "button",
          className: "FileTreeItemName",
          "aria-expanded": !HY,
          onClick: vY,
          children: [(0, uY.jsx)(wY.e, {
            className: "FileTreeFolderCaret",
            name: HY ? "caret-right" : "caret-down"
          }), (0, uY.jsx)(wY.e, {
            className: "FileTreeFolderIcon",
            name: HY ? "folder" : "folder-open"
          }), bY]
        }), (0, uY.jsx)(TY, {
          path: QY,
          actions: pY
        })]
      })
    }

    function TY(YY) {
      let {
        path: QY,
        actions: bY
      } = YY;
      const HY = (0, lY.useRef)(null);
      return 0 === bY.length ? null : (0, uY.jsxs)("div", {
        ref: HY,
        className: "FileTreeItemActions",
        children: [(0, uY.jsx)("button", {
          type: "button",
          className: "FileTreeActionMenuButton",
          "aria-label": `Actions for ${QY}`,
          children: (0, uY.jsx)(wY.e, {
            name: "ellipsis"
          })
        }), (0, uY.jsx)(EY.b, {
          triggerElementRef: HY,
          options: bY
        })]
      })
    }

    function RY(YY) {
      let {
        path: QY,
        label: bY = QY,
        depth: lY = 0,
        isActive: HY,
        canRename: vY,
        onSelect: qY,
        onRename: BY,
        onDelete: VY,
        canDelete: yY,
        nested: pY
      } = YY;
      const ZY = [];
      vY && BY && ZY.push({
        icon: "pen",
        text: "codeEditor:rename",
        onPointerDown: () => {
          BY(QY)
        }
      }), yY && VY && ZY.push({
        icon: "xmark",
        text: "general:delete",
        onPointerDown: () => {
          VY(QY)
        }
      });
      const fY = MY(lY);
      return (0, uY.jsxs)("div", {
        className: GY()("FileTreeItem", fY.className, {
          Active: HY,
          Nested: pY
        }),
        style: fY.style,
        children: [(0, uY.jsx)(aY, {
          depth: lY
        }), (0, uY.jsx)("button", {
          type: "button",
          className: "FileTreeItemName",
          title: bY === QY ? void 0 : QY,
          onClick: () => {
            qY(QY)
          },
          children: bY
        }), (0, uY.jsx)(TY, {
          path: QY,
          actions: ZY
        })]
      })
    }
    async function SY(YY) {
      const QY = (0, rY.b)(YY);
      if (!QY || "" === YY[QY].trim()) return [];
      const {
        collectImportedWorldCodePluginNames: lY
      } = await Promise.all([bY.e(355), bY.e(356)]).then((() => bY(55161)));
      return (0, tY.e)(lY(YY))
    }
    var JY = bY(41912),
      kY = bY(739),
      YQ = bY(1621);

    function QQ(YY, QY) {
      const bY = Object.keys(YY),
        lY = Object.keys(QY);
      if (bY.length !== lY.length) return !1;
      for (const HY of bY)
        if (!(HY in QY) || YY[HY] !== QY[HY]) return !1;
      return !0
    }

    function bQ(YY, QY) {
      const bY = [],
        lY = [],
        HY = [];
      for (const vY of Object.keys(QY)) vY in YY ? YY[vY] !== QY[vY] && HY.push(vY) : bY.push(vY);
      for (const vY of Object.keys(YY)) vY in QY || lY.push(vY);
      return bY.sort(), lY.sort(), HY.sort(), {
        creates: bY,
        deletes: lY,
        updates: HY
      }
    }

    function lQ(YY, QY) {
      var bY;
      const lY = {
          ...YY
        },
        HY = (0, rY.b)(QY),
        vY = (0, rY.b)(lY);
      if (mY.i in lY && mY.j in lY) {
        const YY = null !== HY && void 0 !== HY ? HY : mY.j,
          bY = YY === mY.i ? mY.j : mY.i;
        var qY;
        if (!(YY in lY)) lY[YY] = null !== (qY = QY[YY]) && void 0 !== qY ? qY : "";
        return delete lY[bY], lY
      }
      var BY;
      return HY && !(HY in lY) ? (vY || (lY[HY] = null !== (BY = QY[HY]) && void 0 !== BY ? BY : ""), lY) : (vY || HY || (lY[mY.i] = null !== (bY = lY[mY.i]) && void 0 !== bY ? bY : "", delete lY[mY.j]), lY)
    }

    function HQ(YY, QY) {
      const bY = (0, rY.b)(QY),
        lY = mY.i in QY && mY.j in QY;
      return YY.filter((YY => !(0, rY.f)(YY) || (!!lY || bY !== YY)))
    }
    async function vQ(YY, QY, lY) {
      const HY = YY.getLobbyFiles(),
        vY = (0, cY.j)(lY, (0, rY.n)(HY, QY)),
        qY = await YY.ensureJoined(QY),
        VY = (0, PY.t)(qY.docKey);
      if (qY.doc === vY) return;
      for (let bY = 0; bY < 100; bY++) {
        const bY = YY.getCollabSnapshot();
        if (bY && (0, PY.t)(bY.docKey) === VY && YY.getActivePath() === QY) {
          if (YY.replaceActiveDoc(VY, vY)) return;
          await (0, kY.M)(40)
        } else await (0, kY.M)(40)
      }
      const {
        ChangeSet: yY
      } = await bY.e(351).then((() => bY(54799))), fY = YY.getCollabSnapshot(), CY = fY && (0, PY.t)(fY.docKey) === VY ? fY : qY;
      await async function(YY, QY, bY, lY) {
        const HY = YY.of({
            from: 0,
            to: bY.length,
            insert: lY
          }, bY.length),
          vY = JSON.stringify([{
            clientID: QY.clientID,
            changes: HY.toJSON()
          }]),
          qY = (0, PY.t)(QY.docKey);
        vY.length <= PY.f ? BY.gameBridge.send("sendCodeCollab", {
          Vv: PY.b.Push,
          yv: qY,
          pv: QY.version,
          Cv: vY
        }) : await (0, ZY.postJsonWithMetricsCookiesAndJsonResponse)(`${QY.httpConfig.gsUrl}/code/collab-push`, pY.h["collab-push"].toBuffer({
          gameNameWithVariation: QY.httpConfig.gameNameWithVariation,
          lobbyName: QY.httpConfig.lobbyName,
          docKey: qY,
          version: QY.version,
          updates: vY
        }), {
          retries: 0
        })
      }(yY, CY, CY.doc, vY)
    }
    class qQ {
      constructor(YY) {
        this.handle = null, this.lastSynced = {}, this.lastLobbySeen = null, this.pendingDocText = new Map, this.flushingDocText = !1, this.recheckingDisk = !1, this.stopWatch = null, this.lobbyPollTimer = null, this.running = !1, this.applying = !1, this.reconcileSettled = !1, this.reconcileInFlight = !1, this.linked = !1, this.scaffoldedPluginNamesKey = null, this.scaffoldingLocalTypes = Promise.resolve(), this.bridge = void 0, this.bridge = YY
      }
      async writeLobbyFiles(YY) {
        const QY = {
            ...this.bridge.getLobbyFiles()
          },
          bY = {
            ...QY
          };
        for (const {
            path: vY,
            text: qY
          }
          of YY) bY[vY] = qY;
        if (!YY.every((YY => {
            let {
              path: QY,
              text: lY
            } = YY;
            return (0, cY.j)(lY, (0, rY.n)(bY, QY)) === lY
          }))) return !1;
        const lY = [];
        try {
          for (const {
              path: QY,
              text: bY
            }
            of YY) lY.push(QY), QY in this.bridge.getLobbyFiles() || (this.bridge.createFile(QY, {
            focus: !1
          }), await this.bridge.waitForLobbyPath(QY, !0)), await vQ(this.bridge, QY, bY)
        } catch (HY) {
          for (const YY of lY) YY in QY ? await vQ(this.bridge, YY, QY[YY]).catch((QY => {
            console.error("World Code AI: couldn't put back", YY, QY)
          })) : this.bridge.deleteFile(YY);
          throw HY
        }
        return !0
      }
      isLinked() {
        return this.linked
      }
      async linkFolder() {
        if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), !1;
        const YY = await (0, JY.v)(this.bridge.getStorageKey());
        return !!YY && (this.handle = YY, this.linked = !0, this.reconcileSettled = !1, await this.scaffoldLocalTypes(YY), !0)
      }
      async unlinkFolder() {
        const YY = this.bridge.getStorageKey();
        this.pendingDocText.clear(), this.stopContinuousSync(), this.handle = null, this.linked = !1, this.reconcileSettled = !1, this.lastSynced = {}, this.lastLobbySeen = null, this.scaffoldedPluginNamesKey = null, await (0, JY.c)(YY), this.bridge.onUnlinked()
      }
      async tryRestoreHandle() {
        const YY = this.bridge.getStorageKey(),
          QY = await (0, JY.t)(YY);
        return !!QY && (!!await (0, JY.g)(QY, "readwrite") && (this.handle = QY, this.linked = !0, await (0, JY.F)(YY, QY), await this.scaffoldLocalTypes(QY), !0))
      }
      scaffoldLocalTypes(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bridge.getLobbyFiles();
        return this.scaffoldingLocalTypes = this.scaffoldingLocalTypes.then((async () => {
          try {
            const lY = (await SY(QY)).map((YY => tY.i[YY])),
              HY = lY.map((YY => {
                var QY;
                return `${YY.name}:${Object.keys(null!==(QY=null===YY||void 0===YY?void 0:YY.files)&&void 0!==QY?QY:{}).sort().join(",")}`
              })).join("\0");
            if (this.scaffoldedPluginNamesKey === HY) return;
            const {
              ensureLocalBloxdTypes: vY
            } = await Promise.all([bY.e(116), bY.e(353), bY.e(359)]).then((() => bY(55163)));
            await vY(YY, lY), this.scaffoldedPluginNamesKey = HY
          } catch (lY) {
            console.error("[WorldCodeDirectorySync] Failed to scaffold local @bloxd types", lY)
          }
        })), this.scaffoldingLocalTypes
      }
      async startWhenReady() {
        this.linked && this.handle && !this.running && !this.reconcileInFlight && this.bridge.getCollabSnapshot() && (this.reconcileSettled ? this.beginWatch() : await this.runInitialReconcileAndSync())
      }
      stopContinuousSync() {
        this.flushDocTextToDisk(), this.running = !1, this.stopWatch && (this.stopWatch(), this.stopWatch = null), this.lobbyPollTimer && (clearInterval(this.lobbyPollTimer), this.lobbyPollTimer = null)
      }
      async onLobbyFilesChanged(YY) {
        this.handle && await this.scaffoldLocalTypes(this.handle, YY), this.running && this.handle && !this.applying && await this.applyRemoteTreeToDisk(YY)
      }
      async onDocTextChanged(YY, QY) {
        if (!this.handle) return;
        const bY = [this.scaffoldLocalTypes(this.handle, {
          ...this.bridge.getLobbyFiles(),
          [YY]: QY
        })];
        this.running && (this.pendingDocText.set(YY, QY), bY.push(this.flushDocTextToDisk())), await Promise.all(bY)
      }
      async flushDocTextToDisk() {
        if (this.flushingDocText || this.applying || !this.handle || 0 === this.pendingDocText.size) return;
        const YY = this.handle;
        this.flushingDocText = !0, this.applying = !0;
        try {
          for (; this.pendingDocText.size > 0;) {
            const QY = [...this.pendingDocText];
            this.pendingDocText.clear();
            for (const [bY, lY] of QY) this.lastSynced[bY] !== lY && (await (0, JY.N)(YY, bY, lY), this.lastSynced = {
              ...this.lastSynced,
              [bY]: lY
            })
          }
        } catch (QY) {
          console.error("[WorldCodeDirectorySync] Failed to write remote doc to disk", QY), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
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
            await this.onDiskFilesChanged(await (0, JY.x)(this.handle))
          } catch (YY) {
            console.error("[WorldCodeDirectorySync] Failed to re-check disk after sync", YY)
          } finally {
            this.recheckingDisk = !1
          }
        }
      }
      async runInitialReconcileAndSync() {
        if (this.handle && !this.reconcileInFlight) {
          this.reconcileInFlight = !0;
          try {
            if (!await (0, JY.g)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
            await this.bridge.pullLobbyFiles();
            const QY = this.bridge.getLobbyFiles(),
              bY = await (0, JY.x)(this.handle);
            for (const YY of Object.keys(QY).filter(UY.c)) {
              if (bY[YY] === JY.n) return void this.bridge.setMessage(`Move ${YY} outside the linked folder before syncing its placeholder.`, "warning");
              bY[YY] = UY.j
            }
            if (QQ(bY, QY)) {
              for (const YY of Object.keys(QY).filter(UY.c)) await (0, JY.N)(this.handle, YY, UY.j);
              return this.lastSynced = {
                ...bY
              }, void this.beginWatch()
            }
            const lY = await this.promptReconcile(function(YY) {
              return null !== (0, rY.b)(YY)
            }(bY));
            if ("unlink" === lY) return void await this.unlinkFolder();
            if ("dismissed" === lY) return void(this.reconcileSettled = !0);
            this.applying = !0;
            try {
              if ("local" === lY) {
                if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), void(this.reconcileSettled = !0);
                await this.applyLocalTreeToLobby(bY);
                for (const YY of Object.keys(QY).filter(UY.c)) await (0, JY.N)(this.handle, YY, UY.j);
                this.lastSynced = {
                  ...await (0, JY.x)(this.handle)
                }
              } else await (0, JY.O)(this.handle, QY), this.lastSynced = {
                ...QY
              }
            } catch (YY) {
              return console.error("[WorldCodeDirectorySync] Reconcile failed", YY), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning"), void(this.reconcileSettled = !0)
            } finally {
              this.applying = !1, this.settleAfterApplying()
            }
            this.beginWatch()
          } finally {
            this.reconcileInFlight = !1
          }
        }
      }
      async promptReconcile(YY) {
        return await new Promise((QY => {
          const bY = [{
              choice: "local",
              Button: FY.e,
              labelKey: "directorySyncUseLocal",
              descriptionKey: "directorySyncUseLocalDescription"
            }, {
              choice: "live",
              Button: FY.e,
              labelKey: "directorySyncUseLive",
              descriptionKey: "directorySyncUseLiveDescription"
            }, {
              choice: "unlink",
              Button: FY.e,
              labelKey: "directorySyncUseUnlink",
              descriptionKey: "directorySyncUseUnlinkDescription"
            }],
            lY = (0, uY.jsxs)("div", {
              className: "CodeEditorDirectorySyncPrompt",
              children: [(0, uY.jsx)(YQ.e, {
                children: this.bridge.t("codeEditor:directorySyncDifferTitle")
              }), (0, uY.jsx)("div", {
                className: "CodeEditorDirectorySyncPromptBody",
                children: YY ? this.bridge.t("codeEditor:directorySyncDifferBody") : this.bridge.t("codeEditor:directorySyncLocalInvalidEntry")
              }), (0, uY.jsx)("div", {
                className: "CodeEditorDirectorySyncOptions",
                children: bY.filter((QY => "local" !== QY.choice || YY)).map((YY => {
                  let {
                    choice: bY,
                    Button: lY,
                    labelKey: vY,
                    descriptionKey: qY
                  } = YY;
                  return (0, uY.jsxs)("div", {
                    className: "CodeEditorDirectorySyncOption",
                    children: [(0, uY.jsx)(lY, {
                      className: "CodeEditorButton",
                      onClick: () => {
                        (YY => {
                          HY.tearDownNotification(), QY(YY)
                        })(bY)
                      },
                      children: this.bridge.t(`codeEditor:${vY}`)
                    }), (0, uY.jsx)("div", {
                      className: "CodeEditorDirectorySyncOptionDescription",
                      children: this.bridge.t(`codeEditor:${qY}`)
                    })]
                  }, bY)
                }))
              })]
            }),
            HY = gY.NotificationProvider.showCustomPopup({
              body: lY,
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "worldCodeDirectorySync",
              middleScreenPopupContainerClassName: sY.c
            });
          HY.getResult().then((YY => {
            "notificationTornDown" === YY && QY("dismissed")
          }))
        }))
      }
      beginWatch() {
        this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, JY.I)(this.handle, (YY => {
          this.onDiskFilesChanged(YY)
        })), this.lobbyPollTimer = setInterval((() => {
          this.pollRemoteLobbyFiles()
        }), 2e3))
      }
      async pollRemoteLobbyFiles() {
        if (this.running && !this.applying) try {
          await this.bridge.pullLobbyFiles()
        } catch (YY) {
          console.error("[WorldCodeDirectorySync] Lobby poll failed", YY)
        }
      }
      async onDiskFilesChanged(YY) {
        if (!this.running || !this.handle || this.applying) return;
        if (!this.bridge.canEditCode()) return;
        const QY = this.bridge.getLobbyFiles();
        let bY = lQ(YY, this.lastSynced);
        for (const vY in QY)
          if ((0, UY.c)(vY) && bY[vY] === JY.n) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
        const lY = Object.keys(bY).filter((YY => (0, UY.c)(YY) && !(YY in QY)));
        lY.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
        for (const vY of Object.keys(QY).filter(UY.c))(vY in bY || lY.length > 0 || !(vY in this.lastSynced)) && (bY[vY] = UY.j);
        if (!QQ(bY, YY)) {
          this.applying = !0;
          try {
            await this.persistEntryRepair(YY, bY), bY = lQ(await (0, JY.x)(this.handle), this.lastSynced)
          } finally {
            this.applying = !1
          }
        }
        if (!QQ(bY, this.lastSynced)) {
          this.applying = !0;
          try {
            const YY = bQ(this.lastSynced, bY);
            if (await this.pushDiskDeltaToLobby(bY, QY), null !== this.lastLobbySeen)
              for (const bY of [...YY.creates, ...YY.updates, ...YY.deletes])(0, UY.c)(bY) || (bY in QY ? this.lastLobbySeen[bY] = QY[bY] : delete this.lastLobbySeen[bY]);
            this.lastSynced = {
              ...bY
            }
          } catch (HY) {
            console.error("[WorldCodeDirectorySync] Disk\u2192lobby sync failed", HY), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async persistEntryRepair(YY, QY) {
        if (this.handle) {
          for (const bY of Object.keys(YY)) bY in QY || await (0, JY.A)(this.handle, bY);
          for (const [bY, lY] of Object.entries(QY)) YY[bY] !== lY && await (0, JY.N)(this.handle, bY, lY)
        }
      }
      async applyRemoteTreeToDisk(YY) {
        if (!this.handle) return;
        const QY = this.lastLobbySeen;
        if (null === QY) return void(this.lastLobbySeen = {
          ...YY
        });
        const bY = Object.keys(YY).filter((bY => QY[bY] !== YY[bY])),
          lY = Object.keys(QY).filter((QY => !(QY in YY)));
        if (0 !== bY.length || 0 !== lY.length) {
          this.applying = !0;
          try {
            for (const QY of [...lY, ...bY]) try {
              if (QY in YY) await (0, JY.N)(this.handle, QY, YY[QY]), this.lastSynced = {
                ...this.lastSynced,
                [QY]: YY[QY]
              }, this.lastLobbySeen = {
                ...this.lastLobbySeen,
                [QY]: YY[QY]
              };
              else {
                await (0, JY.A)(this.handle, QY);
                const YY = {
                  ...this.lastSynced
                };
                delete YY[QY], this.lastSynced = YY;
                const bY = {
                  ...this.lastLobbySeen
                };
                delete bY[QY], this.lastLobbySeen = bY
              }
            } catch (HY) {
              console.error("[WorldCodeDirectorySync] Lobby\u2192disk sync failed", HY), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
            }
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async renameLobbyEntryIfSwitched(YY, QY) {
        const bY = function(YY, QY) {
          const bY = (0, rY.b)(YY),
            lY = (0, rY.b)(QY);
          return bY && lY && bY !== lY ? {
            from: bY,
            to: lY
          } : null
        }(YY, QY);
        return !!bY && (this.bridge.renameFile(bY.from, bY.to), await this.bridge.waitForLobbyPath(bY.to, !0), !0)
      }
      async applyLocalTreeToLobby(YY) {
        var QY;
        const bY = this.bridge.getActivePath();
        await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), YY);
        const lY = this.bridge.getLobbyFiles(),
          HY = bQ(lY, YY),
          vY = HQ(HY.deletes, lY);
        for (const yY of HY.creates)(0, UY.c)(yY) || (this.bridge.createFile(yY, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(yY, !0));
        for (const yY of vY)(0, UY.c)(yY) || (this.bridge.deleteFile(yY), await this.bridge.waitForLobbyPath(yY, !1));
        if (!(0, rY.b)(this.bridge.getLobbyFiles()) && !(0, rY.b)(YY)) {
          if (this.bridge.createFile(mY.i, {
              focus: !1
            }), await this.bridge.waitForLobbyPath(mY.i, !0), !this.handle) return;
          await (0, JY.N)(this.handle, mY.i, ""), YY = {
            ...YY,
            [mY.i]: ""
          }
        }
        const qY = this.bridge.getLobbyFiles();
        for (const yY of Object.keys(YY))(0, UY.c)(yY) || qY[yY] !== YY[yY] && await vQ(this.bridge, yY, YY[yY]);
        const BY = this.bridge.getLobbyFiles(),
          VY = bY in BY ? bY : null !== (QY = (0, rY.b)(BY)) && void 0 !== QY ? QY : mY.i;
        await this.bridge.ensureJoined(VY)
      }
      async pushDiskDeltaToLobby(YY, QY) {
        const bY = this.bridge.getActivePath(),
          lY = await this.renameLobbyEntryIfSwitched(QY, YY) ? this.bridge.getLobbyFiles() : QY,
          HY = bQ(this.lastSynced, YY),
          vY = HQ(HY.deletes, lY).filter((YY => YY in lY));
        for (const qY of HY.creates)(0, UY.c)(qY) || (qY in this.bridge.getLobbyFiles() || (this.bridge.createFile(qY, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(qY, !0)), await vQ(this.bridge, qY, YY[qY]));
        for (const qY of vY)(0, UY.c)(qY) ? await this.bridge.deleteSchematic(qY) : (this.bridge.deleteFile(qY), await this.bridge.waitForLobbyPath(qY, !1));
        for (const qY of HY.updates)(0, UY.c)(qY) || await vQ(this.bridge, qY, YY[qY]);
        bY in this.bridge.getLobbyFiles() && this.bridge.getActivePath() !== bY && await this.bridge.ensureJoined(bY)
      }
    }
    var BQ = bY(1521);

    function VQ() {
      const {
        websocketUrl: YY,
        gameNameWithVariation: QY,
        lobbyName: bY
      } = BY.gameBridge.latest("connectedGame");
      return {
        gsUrl: BQ.clientSideServerUrls.getHttpUrlFromWebSocketUrl(YY),
        gameNameWithVariation: QY,
        lobbyName: bY
      }
    }
    async function yQ(YY) {
      const {
        gsUrl: QY,
        gameNameWithVariation: bY,
        lobbyName: lY
      } = VQ();
      return await (0, ZY.postBinaryWithMetricsCookiesAndCustomResponse)(`${QY}/code/schematics`, pY.Uc.schematics.toBuffer({
        gameNameWithVariation: bY,
        lobbyName: lY,
        request: JSON.stringify(YY)
      }), {
        retries: 0
      }, ZY.HttpPayloadType.json)
    }
    var pQ = bY(720),
      ZQ = bY(2213),
      fQ = bY(37793);

    function CQ(YY) {
      let {
        path: QY,
        revision: bY
      } = YY;
      const [HY, vY] = (0, lY.useState)(""), [qY, BY] = (0, lY.useState)(!1), [VY, yY] = (0, lY.useState)(0);
      return (0, lY.useEffect)((() => {
        let YY = !1;
        return vY(""), BY(!1), yQ({
          action: "preview",
          path: QY
        }).then((QY => {
          YY || vY(`data:image/webp;base64,${QY.previewBase64}`)
        })).catch((QY => {
          console.error("Could not load schematic preview", QY), YY || BY(!0)
        })), () => {
          YY = !0
        }
      }), [QY, bY, VY]), (0, uY.jsxs)("div", {
        className: "SchematicPreview",
        children: [HY && (0, uY.jsx)("img", {
          src: HY,
          alt: `Preview of ${QY}`
        }), !HY && !qY && (0, uY.jsx)(eY.d, {
          loaderType: "Secondary"
        }), qY && (0, uY.jsxs)(uY.Fragment, {
          children: [(0, uY.jsx)("div", {
            className: "SmallTextLight",
            role: "status",
            children: "Preview unavailable."
          }), (0, uY.jsx)(FY.e, {
            onClick: () => {
              yY(VY + 1)
            },
            children: "Retry preview"
          })]
        })]
      })
    }
    var oQ = bY(5767);

    function FQ(YY) {
      var QY;
      let {
        initialPath: bY,
        onChanged: HY,
        onClose: vY
      } = YY;
      const qY = "" === bY,
        [BY, VY] = (0, lY.useState)(null),
        [yY, pY] = (0, lY.useState)(bY),
        [fY, CY] = (0, lY.useState)(!1),
        [oY, xY] = (0, lY.useState)(!1),
        [KY, eY] = (0, lY.useState)(null),
        [DY, GY] = (0, lY.useState)(!1),
        [AY, LY] = (0, lY.useState)(""),
        mY = (0, lY.useRef)(null),
        PY = (0, lY.useRef)(!1),
        rY = (0, lY.useRef)(!0);
      (0, lY.useEffect)((() => (rY.current = !0, yQ({
        action: "state"
      }).then((YY => {
        rY.current && VY(YY)
      })).catch((YY => {
        console.error("Could not load schematic assets", YY), rY.current && LY("Could not load schematics. Reopen this panel to retry.")
      })), () => {
        rY.current = !1
      })), []);
      const jY = null === BY || void 0 === BY ? void 0 : BY.assets[bY],
        cY = Object.keys(null !== (QY = null === BY || void 0 === BY ? void 0 : BY.assets) && void 0 !== QY ? QY : {}).length,
        hY = yY.trim(),
        wY = hY ? (0, UY.c)(hY) ? null !== BY && void 0 !== BY && BY.assets[hY] && (qY || hY !== bY) ? "A schematic already uses that path." : "" : "Use a relative path ending in .bloxdschem." : "",
        dY = !!hY && !wY && (qY ? cY < UY.e : hY !== bY),
        gY = DY || !BY;
      async function zY(YY) {
        if (!PY.current && rY.current) {
          PY.current = !0, GY(!0), LY("");
          try {
            const QY = await yQ({
              ...YY,
              expectedRevision: BY.revision
            });
            HY(QY), rY.current && vY()
          } catch (bY) {
            var QY;
            if (console.error("Schematic asset operation failed", bY), rY.current) LY(bY instanceof pQ.d ? null !== (QY = bY.errorMessageForUser) && void 0 !== QY ? QY : bY.message : String(bY));
            try {
              const YY = await yQ({
                action: "state"
              });
              HY(YY), rY.current && VY(YY)
            } catch (lY) {
              console.error("Could not refresh schematic assets", lY)
            }
          } finally {
            PY.current = !1, rY.current && GY(!1)
          }
        }
      }
      return (0, uY.jsxs)("div", {
        className: "WorldCodeSchematicPanel InputGenericPopup PromptGenericPopup FileTreePathPopup",
        children: [(0, uY.jsx)(YQ.e, {
          children: qY ? "New schematic" : fY ? "Rename schematic" : "Schematic"
        }), AY && (0, uY.jsx)("div", {
          className: "InputGenericPopupError SmallTextLight",
          role: "alert",
          children: AY
        }), !BY && !AY && (0, uY.jsx)("div", {
          className: "SmallTextLight",
          children: "Loading schematic\u2026"
        }), (0, uY.jsxs)("fieldset", {
          disabled: gY,
          children: [qY || fY ? (0, uY.jsxs)("label", {
            className: "SchematicField",
            children: [(0, uY.jsx)("span", {
              className: "SmallTextBold",
              children: "Project path"
            }), (0, uY.jsx)("div", {
              className: "InputGenericPopupInputRow",
              children: (0, uY.jsx)(ZQ.b, {
                className: "InputGenericPopupInput",
                defaultValue: bY,
                placeholderText: "maps/arena.bloxdschem",
                maxLength: 64,
                onValueChange: pY
              }, fY ? "rename" : "create")
            })]
          }) : (0, uY.jsx)("div", {
            className: "SchematicPath SmallTextBold",
            children: bY
          }), (qY || fY) && wY && (0, uY.jsx)("div", {
            className: "InputGenericPopupError SmallTextLight",
            role: "alert",
            children: wY
          }), qY ? (0, uY.jsxs)(uY.Fragment, {
            children: [cY >= UY.e && (0, uY.jsxs)("div", {
              className: "SmallTextLight",
              children: ["Delete a schematic before adding another (", UY.e, " maximum)."]
            }), oY ? (0, uY.jsxs)(uY.Fragment, {
              children: [(0, uY.jsx)("div", {
                className: "SmallTextBold",
                children: "Choose from profile"
              }), (0, uY.jsx)("div", {
                className: "SchematicProfilePicker",
                "aria-disabled": gY || !dY,
                children: (0, uY.jsx)(fQ.c, {
                  loading: null === KY,
                  schematics: null !== KY && void 0 !== KY ? KY : [],
                  disableAutoExport: !0,
                  onSchematicPicked: YY => {
                    !gY && dY && zY({
                      action: "profile",
                      path: hY,
                      schematicId: YY.schematicId
                    })
                  }
                })
              }), (0, uY.jsx)("div", {
                className: "InputGenericPopupButtons",
                children: (0, uY.jsx)(FY.e, {
                  className: "InputGenericPopupButton",
                  disabled: gY,
                  onClick: () => {
                    xY(!1)
                  },
                  children: "Back"
                })
              })]
            }) : (0, uY.jsxs)("div", {
              className: "InputGenericPopupButtons",
              children: [(0, uY.jsx)(FY.e, {
                className: "InputGenericPopupButton",
                disabled: gY || !dY,
                onClick: () => {
                  (0, oQ.e)(mY.current)
                },
                children: "Upload Schematic"
              }), (0, uY.jsx)(FY.e, {
                className: "InputGenericPopupButton",
                disabled: gY || !dY,
                onClick: () => {
                  !async function() {
                    if (xY(!0), LY(""), !KY) try {
                      const YY = await (0, ZY.postJsonWithMetricsCookiesAndJsonResponse)(`${BQ.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
                        retries: 0,
                        minTimeout: 3e3
                      });
                      rY.current && eY(YY)
                    } catch (YY) {
                      console.error("Could not load profile schematics", YY), rY.current && (xY(!1), LY("Could not load your schematics. Try again."))
                    }
                  }()
                },
                children: "Choose from profile"
              })]
            }), (0, uY.jsx)("input", {
              ref: mY,
              type: "file",
              accept: ".bloxdschem",
              hidden: !0,
              onChange: YY => {
                var QY;
                const bY = null === (QY = YY.target.files) || void 0 === QY ? void 0 : QY[0];
                if (YY.target.value = "", !bY) return;
                if (bY.size > UY.f) return void LY("The schematic file is too large.");
                const lY = hY;
                GY(!0);
                const HY = new FileReader;
                HY.onload = () => {
                  zY({
                    action: "upload",
                    path: lY,
                    base64: String(HY.result).split(",")[1]
                  })
                }, HY.onerror = () => {
                  console.error("Could not read schematic file", HY.error), rY.current && (GY(!1), LY("Could not read the selected file."))
                }, HY.readAsDataURL(bY)
              }
            })]
          }) : jY ? (0, uY.jsxs)(uY.Fragment, {
            children: [!fY && (0, uY.jsx)(CQ, {
              path: bY,
              revision: BY.revision
            }), !fY && (0, uY.jsxs)("p", {
              className: "SchematicDetails SmallTextLight",
              children: [Math.ceil(jY.byteSize / 1024), " KB \xb7 ", jY.dimensions.join(" \xd7 "), " blocks"]
            }), (0, uY.jsx)("div", {
              className: "InputGenericPopupButtons",
              children: fY ? (0, uY.jsxs)(uY.Fragment, {
                children: [(0, uY.jsx)(FY.e, {
                  className: "InputGenericPopupButton",
                  disabled: gY || !dY,
                  onClick: () => {
                    zY({
                      action: "rename",
                      path: bY,
                      newPath: hY
                    })
                  },
                  children: "Rename"
                }), (0, uY.jsx)(FY.e, {
                  className: "InputGenericPopupButton",
                  disabled: gY,
                  onClick: () => {
                    CY(!1), pY(bY)
                  },
                  children: "Cancel"
                })]
              }) : (0, uY.jsxs)(uY.Fragment, {
                children: [(0, uY.jsx)(FY.e, {
                  className: "InputGenericPopupButton",
                  disabled: gY,
                  onClick: () => {
                    CY(!0)
                  },
                  children: "Rename"
                }), (0, uY.jsx)(FY.R, {
                  className: "InputGenericPopupButton",
                  disabled: gY,
                  onClick: () => {
                    zY({
                      action: "remove",
                      path: bY
                    })
                  },
                  children: "Delete"
                })]
              })
            })]
          }) : BY && (0, uY.jsx)("div", {
            className: "SmallTextLight",
            children: "This schematic is no longer in the project."
          })]
        })]
      })
    }

    function xQ(YY) {
      if ("string" !== typeof YY) return null;
      try {
        const QY = JSON.parse(YY);
        return (0, rY.j)(null === QY || void 0 === QY ? void 0 : QY.worldCodeEngine) && "boolean" === typeof QY.engineLocked && function(YY) {
          if (null === YY) return !0;
          const QY = null === YY || void 0 === YY ? void 0 : YY.location;
          return "string" === typeof(null === YY || void 0 === YY ? void 0 : YY.reason) && (null === QY || "string" === typeof(null === QY || void 0 === QY ? void 0 : QY.path) && Number.isInteger(QY.line))
        }(QY.fallback) ? QY : (console.error("[CodeCollab] Malformed engine settings", YY), null)
      } catch (QY) {
        return console.error("[CodeCollab] Failed to parse engine settings", QY), null
      }
    }

    function KQ(YY) {
      let {
        length: QY,
        worldCodeOtherFilesLength: bY
      } = YY;
      const {
        t: lY,
        selectedLanguage: HY
      } = (0, AY.B)(), vY = void 0 !== bY, qY = vY ? (VY = bY, (BY = QY) >= (0, cY.z)(VY) ? "full" : BY + VY >= 48e4 ? "counter" : "none") : function(YY) {
        return YY >= cY.c ? "full" : YY >= 3e4 ? "counter" : "none"
      }(QY);
      var BY, VY;
      const yY = "full" === qY ? vY ? "codeEditor:worldCodeFull" : "codeEditor:codeBlockFull" : "codeEditor:codeBlockLength",
        pY = (0, AY.p)(HY.code, yY),
        ZY = (vY ? cY.E : cY.c).toLocaleString(pY),
        fY = vY ? QY + bY : QY;
      return (0, uY.jsxs)(uY.Fragment, {
        children: ["counter" === qY && (0, uY.jsx)("div", {
          className: "CodeEditorLengthNotice CodeEditorLengthCounter",
          children: lY(yY, {
            length: fY.toLocaleString(pY),
            max: ZY
          })
        }), (0, uY.jsx)("div", {
          className: "full" === qY ? "CodeEditorLengthNotice" : void 0,
          role: "status",
          children: "full" === qY && lY(yY, {
            max: ZY
          })
        })]
      })
    }

    function eQ(YY) {
      let {
        fallback: QY,
        onGoToLine: bY
      } = YY;
      const {
        t: lY
      } = (0, AY.B)(), {
        location: HY
      } = QY;
      return (0, uY.jsxs)("div", {
        className: "CodeEditorEngineNotice",
        children: [lY("codeEditorEngine:notice", {
          reason: QY.reason
        }), HY && (0, uY.jsxs)(uY.Fragment, {
          children: [" ", (0, uY.jsx)("button", {
            type: "button",
            className: "CodeEditorEngineNoticeLink",
            onClick: () => {
              bY(HY.path, HY.line)
            },
            children: lY("codeEditorEngine:goToLine", {
              line: String(HY.line)
            })
          })]
        })]
      })
    }
    var DQ = bY(7595),
      GQ = bY(6488),
      AQ = bY(41917),
      LQ = bY(41923),
      mQ = bY(41933),
      PQ = bY(41940),
      rQ = bY(84),
      jQ = bY(1197),
      cQ = bY(41949);
    const hQ = ["chat", "worldView", "docs", "ai"],
      wQ = {
        chat: "codeEditorChat:title",
        worldView: "codeEditorWorld:title",
        docs: "general:docs",
        ai: "codeEditorWorld:aiPane"
      },
      dQ = ["left", "right", "top", "bottom"];

    function gQ(YY) {
      return {
        ids: [YY],
        active: YY
      }
    }
    const zQ = {
      left: [gQ("chat")],
      right: [gQ("worldView"), gQ("docs"), gQ("ai")],
      top: [],
      bottom: []
    };

    function iQ(YY) {
      return "left" === YY || "right" === YY
    }

    function uQ(YY, QY) {
      return dQ.find((bY => YY[bY].some((YY => YY.ids.includes(QY)))))
    }

    function OQ(YY, QY) {
      return YY[uQ(YY, QY)].find((YY => YY.ids.includes(QY)))
    }

    function WQ(YY, QY) {
      return Object.fromEntries(dQ.map((bY => [bY, YY[bY].map(QY).filter((YY => YY.ids.length > 0))])))
    }

    function tQ(YY, QY) {
      const bY = YY.ids.indexOf(QY);
      if (-1 === bY) return YY;
      const lY = YY.ids.filter((YY => YY !== QY));
      return {
        ids: lY,
        active: YY.active === QY ? lY[Math.min(bY, lY.length - 1)] : YY.active
      }
    }

    function EQ(YY, QY, bY) {
      if ("join" in bY) return bY.join === QY ? YY : WQ(YY, (YY => {
        const lY = tQ(YY, QY);
        return lY.ids.includes(bY.join) ? {
          ids: [...lY.ids, QY],
          active: QY
        } : lY
      }));
      const lY = WQ(YY, (YY => tQ(YY, QY)));
      return lY[bY.dock].push(gQ(QY)), lY
    }

    function UQ(YY, QY) {
      return OQ(YY, QY).active === QY ? YY : WQ(YY, (YY => YY.ids.includes(QY) ? {
        ...YY,
        active: QY
      } : YY))
    }

    function NQ(YY, QY) {
      return WQ(YY, (YY => {
        const bY = YY.ids.filter((YY => QY.includes(YY)));
        return {
          ids: bY,
          active: bY.includes(YY.active) ? YY.active : bY[0]
        }
      }))
    }

    function IQ(YY, QY) {
      return dQ.every((bY => YY[bY].length === QY[bY].length && YY[bY].every(((YY, lY) => {
        const HY = QY[bY][lY];
        return YY.active === HY.active && YY.ids.length === HY.ids.length && YY.ids.every(((YY, QY) => HY.ids[QY] === YY))
      }))))
    }
    const sQ = new mQ.d("codeEditorPanelDocks", zQ, (function(YY) {
      if ("object" !== typeof YY || null === YY) return null;
      const QY = new Set,
        bY = Object.fromEntries(dQ.map((bY => {
          const lY = YY[bY],
            HY = (Array.isArray(lY) ? lY : []).flatMap((YY => {
              if ("object" !== typeof YY || null === YY) return [];
              const {
                ids: bY,
                active: lY
              } = YY, HY = (Array.isArray(bY) ? bY : []).filter((YY => !(!hQ.includes(YY) || QY.has(YY)) && (QY.add(YY), !0)));
              return 0 === HY.length ? [] : [{
                ids: HY,
                active: HY.includes(lY) ? lY : HY[0]
              }]
            }));
          return [bY, HY]
        })));
      for (const lY of hQ) QY.has(lY) || bY[uQ(zQ, lY)].push(gQ(lY));
      return bY
    }));

    function nQ(YY) {
      sQ.set(UQ(sQ.get(), YY))
    }
    const MQ = {
      chat: "comment-dots",
      worldView: "globe",
      docs: "file-lines",
      ai: "sparkle"
    };

    function aQ(YY) {
      let {
        ids: QY,
        front: bY,
        closers: lY,
        activate: HY,
        onPress: vY,
        consumeClick: qY
      } = YY;
      const {
        t: BY
      } = (0, AY.B)();
      return (0, uY.jsx)("div", {
        className: "PanelTabStrip",
        role: "tablist",
        "data-pad-tabs": "2",
        children: QY.map((YY => {
          const QY = BY(wQ[YY]),
            VY = lY[YY],
            yY = "worldView" === YY && YY !== bY;
          return (0, uY.jsxs)("div", {
            className: GY()("PanelTab", {
              Front: YY === bY,
              Closable: !!VY,
              Paused: yY
            }),
            children: [(0, uY.jsxs)("button", {
              type: "button",
              className: "PanelTabButton",
              role: "tab",
              "aria-selected": YY === bY,
              "data-pad-tab": !0,
              "data-pad-selected": YY === bY ? "true" : "false",
              "data-pad-key": `panelTab-${YY}`,
              onPointerDown: vY && (QY => {
                vY(YY, QY)
              }),
              onClick: () => {
                qY() || HY(YY)
              },
              children: [vY && (0, uY.jsx)(wY.e, {
                name: "grip-dots-vertical",
                className: "PanelTabGrip"
              }), (0, uY.jsx)(wY.e, {
                name: yY ? "pause" : MQ[YY]
              }), (0, uY.jsx)("span", {
                className: "PanelTabTitle",
                children: yY ? BY("codeEditorPanels:worldPaused") : QY
              })]
            }), VY && (0, uY.jsx)("button", {
              type: "button",
              className: "PanelTabClose",
              "aria-label": BY("codeEditorPanels:closeTab", {
                panel: QY
              }),
              onClick: VY,
              children: (0, uY.jsx)(wY.e, {
                name: "xmark"
              })
            })]
          }, YY)
        }))
      })
    }
    const XQ = [
        ["worldView", "max(18rem, 40%)"],
        ["docs", "40%"],
        ["ai", "max(18rem, 36%)"],
        ["chat", "max(16rem, 24%)"]
      ],
      TQ = ["ai", "docs"];

    function RQ(YY) {
      return YY.some((YY => TQ.includes(YY))) ? "max(18rem, 38%)" : "max(12rem, 30%)"
    }

    function SQ(YY) {
      let {
        id: QY,
        host: bY,
        front: HY
      } = YY;
      const vY = (0, lY.useRef)(null);
      return (0, lY.useLayoutEffect)((() => {
        const YY = vY.current;
        return YY.appendChild(bY), () => {
          YY.removeChild(bY)
        }
      }), [bY]), (0, uY.jsx)("div", {
        ref: vY,
        className: GY()("CodeEditorPanelSlot", {
          Behind: !HY
        }),
        "data-panel-id": QY
      })
    }

    function JQ(YY) {
      let {
        dock: QY,
        groups: bY,
        groupKey: lY,
        size: HY,
        hostFor: vY,
        closers: qY,
        worldExpanded: BY,
        movable: VY,
        onPress: yY,
        consumeClick: pY,
        activate: ZY,
        hint: CY
      } = YY;
      const oY = iQ(QY),
        FY = bY.some((YY => "worldView" === YY.active)),
        xY = FY && BY,
        KY = YY => bY.some((QY => QY.ids.includes(YY)));
      return (0, uY.jsx)(cQ.c, {
        side: QY,
        defaultSize: HY,
        covers: xY ? "always" : KY("worldView") || KY("ai") ? "narrow" : void 0,
        className: GY()({
          HoldsWorld: KY("worldView")
        }),
        children: (0, uY.jsx)("div", {
          className: GY()("CodeEditorDock", oY ? "Vertical" : "Horizontal", {
            WorldInFront: FY,
            WorldExpanded: xY,
            Movable: VY
          }),
          "data-dock": QY,
          children: bY.map(((YY, QY) => {
            const HY = QY === bY.length - 1,
              BY = YY.active,
              FY = YY.ids.length > 1,
              xY = "worldView" === BY && !FY && oY ? void 0 : 100 / bY.length + "%";
            return (0, uY.jsx)(cQ.c, {
              side: HY ? void 0 : oY ? "top" : "left",
              defaultSize: HY ? void 0 : xY,
              onClose: FY ? void 0 : qY[BY],
              className: GY()("CodeEditorDockedPanel", {
                DockedWorld: "worldView" === BY,
                Tabbed: FY
              }),
              children: (0, uY.jsxs)("div", {
                className: "CodeEditorPanelGroup",
                "data-group-front": BY,
                children: [FY && (0, uY.jsx)(aQ, {
                  ids: YY.ids,
                  front: BY,
                  closers: qY,
                  activate: ZY,
                  onPress: VY ? yY : void 0,
                  consumeClick: pY
                }), (0, uY.jsx)("div", {
                  className: "CodeEditorPanelGroupBody",
                  children: YY.ids.map((YY => (0, uY.jsx)(SQ, {
                    id: YY,
                    host: vY(YY),
                    front: YY === BY
                  }, YY)))
                }), (null === CY || void 0 === CY ? void 0 : CY.front) === BY && (0, uY.jsx)(fY.c, {
                  level: 2,
                  className: "CodeEditorPanelGroupHint",
                  children: CY.content
                })]
              })
            }, lY(YY))
          }))
        })
      })
    }
    const kQ = 40,
      Yb = {
        left: [-1, 0],
        right: [1, 0],
        top: [0, -1],
        bottom: [0, 1]
      };

    function Qb(YY) {
      return [YY.left + YY.width / 2, YY.top + YY.height / 2]
    }

    function bb(YY) {
      const [QY, bY] = Qb(YY);
      return {
        left: QY - 70,
        top: bY - 70,
        width: 140,
        height: 140
      }
    }

    function lb(YY, QY) {
      const {
        left: bY,
        top: lY,
        width: HY,
        height: vY
      } = YY;
      return QY ? {
        left: bY,
        top: lY + vY / 2,
        width: HY,
        height: vY / 2
      } : {
        left: bY + HY / 2,
        top: lY,
        width: HY / 2,
        height: vY
      }
    }

    function Hb(YY, QY) {
      let {
        main: bY,
        centre: lY
      } = QY;
      if (iQ(YY)) {
        const QY = .3 * lY.width;
        return {
          left: "left" === YY ? lY.left : lY.left + lY.width - QY,
          top: bY.top,
          width: QY,
          height: bY.height
        }
      }
      const HY = .3 * lY.height;
      return {
        left: lY.left,
        top: "top" === YY ? lY.top : lY.top + lY.height - HY,
        width: lY.width,
        height: HY
      }
    }

    function vb(YY, QY, bY, lY) {
      return iQ(YY) ? bY.codeWidth + lY - QY.width < 280 : bY.code.height + lY - QY.height < 160
    }

    function qb(YY, QY, bY) {
      const [lY, HY] = Qb(QY), vY = YY.filter((YY => "worldView" !== YY));
      let qY = null,
        BY = 1 / 0;
      for (const VY of vY.length > 0 ? vY : YY) {
        const YY = bY.groups[VY];
        if (YY) {
          const [QY, bY] = Qb(YY), vY = Math.hypot(QY - lY, bY - HY);
          vY < BY && (qY = VY, BY = vY)
        }
      }
      return qY
    }

    function Bb(YY, QY, bY, lY) {
      const HY = NQ(YY, QY),
        vY = dQ.flatMap((YY => HY[YY].filter((YY => !YY.ids.includes(bY))).map((YY => YY.active)))),
        qY = YY => HY[YY].filter((YY => YY.ids.some((YY => YY !== bY)))).length + 1,
        BY = uQ(YY, bY),
        VY = 1 === HY[BY].length && 1 === HY[BY][0].ids.length && !!lY.docks[BY],
        yY = YY => VY && iQ(YY) === iQ(BY) ? iQ(YY) ? lY.docks[BY].width : lY.docks[BY].height : 0,
        pY = HY[BY].some((YY => 1 === YY.ids.length && YY.ids[0] === bY)),
        ZY = YY => {
          const QY = lY.docks[YY];
          if (!QY || YY === BY && pY) return !1;
          const vY = ((YY, QY) => {
            const vY = HY[YY].findIndex((YY => YY.ids.includes("worldView"))),
              qY = HY[YY][vY],
              BY = null === qY || void 0 === qY ? void 0 : qY.ids.filter((YY => YY !== bY));
            return iQ(YY) && "worldView" !== bY && "worldView" === (null === BY || void 0 === BY ? void 0 : BY.join()) ? 1 === qY.ids.length && vY < HY[YY].length - 1 ? lY.groups.worldView.height : Math.min(9 * QY.width / 16, QY.height / 2) : 0
          })(YY, QY);
          return ((iQ(YY) ? QY.height : QY.width) - vY) / (qY(YY) - (vY > 0 ? 1 : 0)) < 160
        },
        fY = [],
        CY = (vY, qY) => {
          var BY;
          qY ? fY.push({
            ...vY,
            place: {
              join: qY
            },
            preview: lY.groups[qY],
            keepsCodeRoom: !0
          }) : (BY = vY.place, IQ(NQ(EQ(YY, bY, BY), QY), HY) || fY.push({
            ...vY,
            keepsCodeRoom: !1
          }))
        },
        [oY, FY] = Qb(lY.main),
        [xY, KY] = Qb(lY.code),
        eY = {
          left: [lY.main.left + 10 + 20, FY],
          right: [lY.main.left + lY.main.width - 10 - 20, FY],
          top: [oY, lY.main.top + 10 + 20],
          bottom: [oY, lY.main.top + lY.main.height - 10 - 20]
        };
      for (const DY of dQ) {
        const YY = {
            dock: DY
          },
          QY = lY.docks[DY],
          bY = qY(DY) > 1 && QY ? lb(QY, iQ(DY)) : Hb(DY, lY),
          BY = (0 === HY[DY].length ? vb(DY, bY, lY, yY(DY)) : ZY(DY)) ? qb(vY, bY, lY) : null,
          [VY, pY] = Yb[DY];
        CY({
          key: `edge-${DY}`,
          kind: "edge",
          arrow: DY,
          x: eY[DY][0],
          y: eY[DY][1],
          place: YY,
          preview: bY
        }, BY), CY({
          key: `compass-${DY}`,
          kind: "compass",
          arrow: DY,
          x: xY + 44 * VY,
          y: KY + 44 * pY,
          place: YY,
          preview: bY
        }, BY)
      }
      for (const DY of vY) {
        const YY = lY.groups[DY];
        if (YY) {
          const [QY, bY] = Qb(YY);
          fY.push({
            key: `tab-${DY}`,
            kind: "tab",
            arrow: null,
            x: QY,
            y: bY,
            place: {
              join: DY
            },
            preview: YY,
            keepsCodeRoom: !1
          })
        }
      }
      return fY
    }

    function Vb(YY, QY, bY) {
      var lY, HY;
      return null !== (lY = null !== (HY = YY.find((YY => Math.abs(QY - YY.x) <= 20 && Math.abs(bY - YY.y) <= 20))) && void 0 !== HY ? HY : YY.find((YY => "tab" === YY.kind && (YY => {
        let {
          left: lY,
          top: HY,
          width: vY,
          height: qY
        } = YY;
        return QY >= lY && QY <= lY + vY && bY >= HY && bY <= HY + qY
      })(YY.preview)))) && void 0 !== lY ? lY : null
    }
    const yb = {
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

    function pb(YY) {
      let {
        drag: QY
      } = YY;
      const {
        t: bY
      } = (0, AY.B)(), {
        main: lY,
        guides: HY,
        target: vY
      } = QY, qY = YY => ({
        left: YY.left - lY.left,
        top: YY.top - lY.top,
        width: YY.width,
        height: YY.height
      }), BY = HY.some((YY => "compass" === YY.kind)), VY = QY.x - lY.left > lY.width - 200;
      return (0, uY.jsxs)("div", {
        className: "PanelDockGuides",
        children: [vY && (0, uY.jsx)("div", {
          className: "PanelDockPreview",
          style: qY(vY.preview)
        }), BY && (0, uY.jsx)(fY.c, {
          level: 2,
          className: "PanelDockCompassPlate",
          style: qY(bb(QY.code))
        }), HY.map((YY => {
          const QY = YY.arrow && yb[YY.arrow];
          return (0, uY.jsxs)("div", {
            className: GY()("PanelDockGuide", `PanelDockGuide-${YY.kind}`, {
              Targeted: YY === vY
            }),
            style: qY({
              left: YY.x - 20,
              top: YY.y - 20,
              width: kQ,
              height: kQ
            }),
            children: [QY && (0, uY.jsx)(wY.e, {
              name: QY.name,
              flip: QY.flip
            }), !QY && (0, uY.jsx)(wY.e, {
              name: "layer-group"
            })]
          }, YY.key)
        })), (0, uY.jsxs)(fY.c, {
          level: 2,
          className: GY()("PanelDockDragLabel", {
            Left: VY
          }),
          style: {
            left: QY.x - lY.left,
            top: QY.y - lY.top
          },
          children: [bY(wQ[QY.id]), vY && "join" in vY.place && (0, uY.jsx)("div", {
            className: "PanelDockDragNote",
            children: bY(vY.keepsCodeRoom ? "codeEditorPanels:joinsForCode" : "codeEditorPanels:joins", {
              group: bY(wQ[vY.place.join])
            })
          })]
        })]
      })
    }
    var Zb = bY(55),
      fb = bY(2092),
      Cb = bY(2297);

    function ob(YY, QY) {
      (0, lY.useEffect)((() => {
        if (!YY) return;
        const bY = YY => {
          if ("Escape" === YY.key) {
            if (!(0, fb.z)(QY)) return;
            YY.stopPropagation(), YY.preventDefault(), QY()
          } else bY = YY.code, Object.entries(KY.v).some((YY => {
            let [QY, lY] = YY;
            const HY = Zb.f[QY];
            return HY.includes("ui") && !HY.includes("core") && lY.includes(bY)
          })) && !(0, Cb.isTextEntry)(YY.target) && YY.preventDefault();
          var bY
        };
        window.addEventListener("keydown", bY, !0);
        const lY = (0, fb.u)(QY);
        return () => {
          window.removeEventListener("keydown", bY, !0), lY()
        }
      }), [YY, QY])
    }

    function Fb(YY) {
      const {
        left: QY,
        top: bY,
        width: lY,
        height: HY
      } = YY.getBoundingClientRect();
      return {
        left: QY,
        top: bY,
        width: lY,
        height: HY
      }
    }

    function xb(YY) {
      var QY, bY;
      const lY = Fb(YY.querySelector(".CodeEditorCentreRow")),
        HY = {
          main: Fb(YY),
          centre: Fb(YY.querySelector(".CodeEditorCentre")),
          code: lY,
          codeWidth: lY.width - (null !== (QY = null === (bY = YY.querySelector(".CodeEditorCentreRow > .CodeEditorFileTree")) || void 0 === bY ? void 0 : bY.getBoundingClientRect().width) && void 0 !== QY ? QY : 0),
          docks: {},
          groups: {}
        };
      for (const vY of YY.querySelectorAll("[data-dock]")) HY.docks[vY.dataset.dock] = Fb(vY);
      for (const vY of YY.querySelectorAll("[data-group-front]")) HY.groups[vY.dataset.groupFront] = Fb(vY);
      return HY
    }

    function Kb(YY, QY, bY) {
      const [HY, vY] = (0, lY.useState)(null), qY = (0, lY.useRef)({
        layout: YY,
        shown: QY,
        onDrop: bY
      });
      qY.current = {
        layout: YY,
        shown: QY,
        onDrop: bY
      };
      const BY = (0, lY.useRef)(null),
        VY = (0, lY.useRef)(!1);
      ob(null !== HY, (0, lY.useCallback)((() => {
        var YY;
        null === (YY = BY.current) || void 0 === YY || YY.call(BY)
      }), []));
      const yY = (0, lY.useCallback)(((YY, QY) => {
        if (0 !== QY.button || BY.current) return;
        QY.preventDefault();
        const bY = QY.currentTarget,
          lY = bY.closest(".CodeEditorMainArea"),
          {
            pointerId: HY,
            clientX: yY,
            clientY: pY
          } = QY;
        let ZY = null;
        VY.current = !1;
        const fY = QY => {
            if (QY.pointerId === HY) {
              if (!ZY) {
                if (Math.hypot(QY.clientX - yY, QY.clientY - pY) < 6) return;
                const {
                  layout: bY,
                  shown: HY
                } = qY.current, vY = xb(lY);
                ZY = {
                  id: YY,
                  x: 0,
                  y: 0,
                  main: vY.main,
                  code: vY.code,
                  guides: Bb(bY, HY, YY, vY),
                  target: null
                }, VY.current = !0
              }
              QY.preventDefault(), ZY = {
                ...ZY,
                x: QY.clientX,
                y: QY.clientY,
                target: Vb(ZY.guides, QY.clientX, QY.clientY)
              }, vY(ZY)
            }
          },
          CY = QY => {
            if (QY.pointerId !== HY) return;
            const bY = ZY && Vb(ZY.guides, QY.clientX, QY.clientY);
            xY(), FY(), bY && qY.current.onDrop(YY, bY.place, bY.keepsCodeRoom)
          },
          oY = YY => {
            YY.pointerId === HY && KY()
          },
          FY = () => {
            setTimeout((() => {
              VY.current = !1
            }))
          },
          xY = () => {
            BY.current = null, window.removeEventListener("pointermove", fY), window.removeEventListener("pointerup", CY), window.removeEventListener("lostpointercapture", oY), bY.isConnected && bY.hasPointerCapture(HY) && bY.releasePointerCapture(HY), vY(null)
          },
          KY = () => {
            xY(), VY.current && window.addEventListener("pointerup", FY, {
              once: !0
            })
          };
        BY.current = KY, bY.setPointerCapture(HY), window.addEventListener("pointermove", fY), window.addEventListener("pointerup", CY), window.addEventListener("lostpointercapture", oY)
      }), []);
      return {
        drag: HY,
        press: yY,
        consumeClick: (0, lY.useCallback)((() => VY.current), [])
      }
    }

    function eb() {
      const YY = (0, jQ.n)(cQ.d),
        [QY, bY] = (0, mQ.o)(sQ),
        lY = YY ? zQ : QY,
        HY = IQ(lY, zQ) ? null : () => {
          bY(zQ)
        };
      return {
        narrow: YY,
        layout: lY,
        setLayout: bY,
        reset: HY
      }
    }

    function Db(YY) {
      const {
        layout: QY
      } = eb();
      return function(YY, QY) {
        const bY = NQ(YY, QY);
        return dQ.flatMap((YY => bY[YY].map((YY => YY.active))))
      }(QY, YY)
    }

    function Gb(YY) {
      let {
        panels: QY,
        worldExpanded: bY,
        children: HY
      } = YY;
      const {
        t: vY
      } = (0, AY.B)(), {
        narrow: qY,
        layout: BY,
        setLayout: VY
      } = eb(), yY = !qY && !bY, pY = hQ.filter((YY => !1 !== QY[YY])), ZY = YY => QY[YY], [fY] = (0, lY.useState)((() => new Map)), CY = (0, lY.useRef)(BY), oY = (0, lY.useRef)(null);
      IQ(CY.current, BY) || (oY.current ??= function(YY) {
        const QY = [],
          bY = document.activeElement;
        let lY = null;
        for (const HY of YY) {
          for (const YY of HY.querySelectorAll("*")) 0 === YY.scrollTop && 0 === YY.scrollLeft || QY.push([YY, YY.scrollTop, YY.scrollLeft]);
          bY instanceof HTMLElement && HY.contains(bY) && (lY = () => bY)
        }
        return () => {
          var YY, bY;
          for (const [lY, HY, vY] of QY) lY.scrollTop = HY, lY.scrollLeft = vY;
          null === (YY = lY) || void 0 === YY || null === (bY = YY()) || void 0 === bY || bY.focus({
            preventScroll: !0
          })
        }
      }(fY.values())), (0, lY.useLayoutEffect)((() => {
        var YY;
        CY.current = BY, null === (YY = oY.current) || void 0 === YY || YY.call(oY), oY.current = null
      }), [BY]);
      const [FY, xY] = (0, lY.useState)(null);
      (0, lY.useEffect)((() => {
        if (!FY) return;
        const YY = setTimeout((() => {
          xY(null)
        }), 5e3);
        return () => {
          clearTimeout(YY)
        }
      }), [FY]);
      const KY = (0, lY.useCallback)(((YY, QY) => {
          xY({
            front: YY,
            content: vY("codeEditorPanels:joinedForCode", {
              panel: vY(wQ[YY]),
              group: vY(wQ[QY])
            })
          })
        }), [vY]),
        eY = (0, lY.useCallback)(((YY, QY, bY) => {
          VY(EQ(sQ.get(), YY, QY)), bY && "join" in QY && KY(YY, QY.join)
        }), [VY, KY]),
        {
          drag: DY,
          press: LY,
          consumeClick: mY
        } = Kb(BY, pY, eY),
        PY = (0, lY.useRef)(null);
      PY.current = (YY, QY) => {
        const bY = QY.target;
        yY && bY.closest("[data-panel-drag]") && !bY.closest("button, a, input, textarea, select, label, [role='button'], [data-pad-focusable]") && LY(YY, QY)
      };
      const rY = YY => {
          let QY = fY.get(YY);
          return QY || (QY = document.createElement("div"), QY.className = "CodeEditorPanelHost", QY.addEventListener("pointerdown", (QY => {
            PY.current(YY, QY)
          })), fY.set(YY, QY)), QY
        },
        jY = (YY, QY) => {
          const bY = function(YY, QY, bY, lY) {
            const HY = uQ(YY, bY),
              vY = NQ(YY, QY)[HY],
              qY = lY.groups[bY];
            if (!vY.some((YY => 1 === YY.ids.length && YY.ids[0] === bY)) || !qY) return null;
            const BY = iQ(HY);
            return (vY.length > 1 ? (BY ? qY.height : qY.width) < 160 : BY ? lY.codeWidth < 280 : lY.code.height < 160) ? qb(Object.keys(lY.groups).filter((YY => YY !== bY)), qY, lY) : null
          }(QY, pY, YY, xb(rY(YY).closest(".CodeEditorMainArea")));
          return bY ? (KY(YY, bY), EQ(QY, YY, {
            join: bY
          })) : QY
        },
        cY = (0, lY.useRef)(null),
        hY = pY.join();
      (0, lY.useLayoutEffect)((() => {
        const YY = cY.current;
        cY.current = pY;
        const QY = pY.filter((QY => YY && !YY.includes(QY)));
        if (qY || 0 === QY.length) return;
        const bY = sQ.get(),
          lY = QY.reduce(UQ, bY),
          HY = 1 === QY.length ? jY(QY[0], lY) : lY;
        IQ(HY, bY) || VY(HY)
      }), [hY, qY]);
      const wY = Object.fromEntries(pY.map((YY => [YY, ZY(YY).close]))),
        dY = NQ(BY, pY),
        gY = YY => OQ(BY, YY.ids[0]).ids[0],
        zY = function(YY) {
          const QY = QY => YY[QY].flatMap((YY => YY.ids)),
            bY = YY => {
              const bY = QY(YY);
              return bY.length > 0 ? XQ.find((YY => {
                let [QY] = YY;
                return bY.includes(QY)
              }))[1] : "0px"
            },
            lY = QY("left").some((YY => "chat" !== YY));
          return {
            left: bY("left"),
            right: lY ? `min(${bY("right")}, calc(70% - ${bY("left")}))` : bY("right"),
            top: RQ(QY("top")),
            bottom: RQ(QY("bottom"))
          }
        }(dY),
        iY = YY => dY[YY].length > 0 && (0, uY.jsx)(JQ, {
          dock: YY,
          groups: dY[YY],
          groupKey: gY,
          size: zY[YY],
          hostFor: rY,
          closers: wY,
          worldExpanded: bY,
          movable: yY,
          onPress: LY,
          consumeClick: mY,
          activate: nQ,
          hint: FY
        });
      return (0, uY.jsxs)(uY.Fragment, {
        children: [iY("left"), (0, uY.jsxs)("div", {
          className: GY()("CodeEditorCentre", {
            HoldsWorld: [...dY.top, ...dY.bottom].some((YY => YY.ids.includes("worldView")))
          }),
          children: [iY("top"), (0, uY.jsx)("div", {
            className: "CodeEditorCentreRow",
            children: HY
          }), iY("bottom")]
        }), iY("right"), DY && (0, uY.jsx)(pb, {
          drag: DY
        }), pY.map((YY => (0, rQ.createPortal)(ZY(YY).content, rY(YY), YY)))]
      })
    }

    function Ab(YY) {
      let {
        label: QY,
        hint: bY
      } = YY;
      return (0, uY.jsxs)("span", {
        className: "CodeEditorOptionText",
        children: [(0, uY.jsx)("span", {
          children: QY
        }), (0, uY.jsx)("span", {
          className: "CodeEditorOptionHint",
          children: bY
        })]
      })
    }

    function Lb(YY) {
      let {
        label: QY,
        hint: bY,
        checked: lY,
        onChange: HY
      } = YY;
      return (0, uY.jsxs)("label", {
        className: "CodeEditorMoreOptionsRow CodeEditorOptionSwitch",
        children: [(0, uY.jsx)(Ab, {
          label: QY,
          hint: bY
        }), (0, uY.jsx)(GQ.c, {
          checked: lY,
          onChange: YY => {
            HY(YY.target.checked)
          }
        })]
      })
    }

    function mb() {
      const {
        t: YY
      } = (0, AY.B)(), {
        reset: QY
      } = eb();
      return QY ? (0, uY.jsxs)("div", {
        className: "CodeEditorMoreOptionsRow",
        children: [(0, uY.jsx)(Ab, {
          label: YY("codeEditorPanels:panelLayout"),
          hint: YY("codeEditorPanels:panelLayoutHint")
        }), (0, uY.jsx)(FY.g, {
          className: "CodeEditorButton",
          onClick: QY,
          children: YY("codeEditorPanels:resetLayout")
        })]
      }) : null
    }

    function Pb(YY) {
      let {
        engine: QY,
        onSetEngine: bY,
        aiHints: lY,
        variation: HY
      } = YY;
      const {
        t: vY
      } = (0, AY.B)(), [qY] = (0, mQ.o)(mQ.k), {
        answer: BY,
        hasPlayer: VY
      } = (0, LQ.h)(AQ.g);
      return (0, uY.jsxs)("div", {
        className: "CodeEditorMoreOptions",
        children: [(0, uY.jsx)(YQ.e, {
          children: vY("codeEditor:moreOptions")
        }), QY && (0, uY.jsx)(Lb, {
          label: vY("codeEditorEngine:toggle"),
          hint: vY("codeEditorEngine:toggleHint"),
          checked: "ses" === QY,
          onChange: YY => {
            bY(YY ? "ses" : "quickjs")
          }
        }), lY && (0, uY.jsx)(Lb, {
          label: vY("codeEditorAiHints:toggle"),
          hint: vY("codeEditorAiHints:toggleHint"),
          checked: lY.shown,
          onChange: lY.setShown
        }), lY && VY && (0, uY.jsx)(Lb, {
          label: vY("aiHelperSafetyCheck:toggle"),
          hint: vY("aiHelperSafetyCheck:toggleHint"),
          checked: !0 === BY,
          onChange: PQ.d
        }), lY && mQ.k.canChange && (0, uY.jsx)(Lb, {
          label: vY("codeEditorAiKeySafetyCheck:toggle"),
          hint: vY("codeEditorAiKeySafetyCheck:toggleHint"),
          checked: qY,
          onChange: PQ.c
        }), (0, uY.jsx)(mb, {}), HY && (0, uY.jsxs)("div", {
          className: "CodeEditorMoreOptionsRow",
          children: [(0, uY.jsx)(DQ.g, {
            label: "codeEditor:variationLabel",
            children: (0, uY.jsx)(ZQ.b, {
              className: "CodeEditorVariationInput",
              maxLength: 32,
              defaultValue: HY.name,
              onValueChange: HY.setName,
              onEnter: HY.reload
            })
          }), (0, uY.jsx)(FY.G, {
            className: "CodeEditorButton",
            onClick: HY.reload,
            children: vY("codeEditor:reloadAsVariation")
          })]
        })]
      })
    }
    var rb = bY(1792),
      jb = bY(37987),
      cb = bY(37989);

    function hb(YY) {
      let {
        close: QY
      } = YY;
      const {
        t: bY
      } = (0, AY.B)(), lY = [{
        name: bY("codeEditor:welcomeTutorial"),
        tutorial: "welcome"
      }, {
        name: bY("codeEditor:docsOverviewTutorial"),
        tutorial: "docsOverview"
      }, {
        name: bY("codeEditorAiTutorial:tutorialName"),
        tutorial: "aiHelperOverview"
      }];
      return (0, uY.jsxs)("div", {
        className: "PromptGenericPopup CodeEditorTutorialsPopup",
        children: [(0, uY.jsx)(YQ.e, {
          children: bY("codeEditor:tutorialsTitle")
        }), (0, uY.jsx)("div", {
          className: "CodeEditorTutorialsList",
          children: lY.map((YY => (0, uY.jsx)(FY.e, {
            className: "CodeEditorTutorialsListButton",
            onClick: () => {
              QY(), (0, cb.H)(YY.tutorial)
            },
            children: YY.name
          }, YY.tutorial)))
        })]
      })
    }
    var wb = bY(29);

    function db() {
      const {
        t: YY
      } = (0, AY.B)();
      return (0, uY.jsxs)("div", {
        className: "WinterGameJamDescription",
        children: [(0, uY.jsx)("p", {
          children: YY("winterGameJam:enter")
        }), (0, uY.jsx)("p", {
          children: YY("winterGameJam:prize")
        })]
      })
    }
    const gb = "winterGameJamPopupShown",
      zb = ["welcome", "docsOverview", "aiHelperOverview"];

    function ib(YY) {
      let {
        onExport: QY
      } = YY;
      const {
        t: bY
      } = (0, AY.B)(), HY = (0, lY.useRef)(null), vY = (0, lY.useRef)(QY);
      vY.current = QY;
      const qY = () => {
        wb.k.setItem(gb, !0), HY.current = function(YY) {
          let {
            onPublish: QY
          } = YY;
          return gY.NotificationProvider.showCustomPopup({
            body: YY => (0, uY.jsx)(dY.h, {
              className: "WinterGameJamPopup",
              title: "winterGameJam:title",
              subtitle: (0, uY.jsx)(db, {}),
              confirm: {
                text: "winterGameJam:publish",
                onClick: () => {
                  YY(), QY()
                }
              }
            }),
            unlockPointerKey: "winterGameJam",
            middleScreenPopupContainerClassName: sY.c
          })
        }({
          onPublish: () => {
            vY.current("Holiday")
          }
        })
      };
      return (0, lY.useEffect)((() => {
        const YY = () => {
          !0 === wb.k.getItem(gb) || zb.some((YY => null !== (0, cb.o)(YY))) || gY.NotificationProvider.hasPopup() || qY()
        };
        let QY = setTimeout(YY, 0);
        const bY = () => {
            clearTimeout(QY), QY = setTimeout(YY, 0)
          },
          lY = (0, cb.L)(bY),
          vY = gY.NotificationProvider.subscribePopupChanges(bY);
        return () => {
          var YY;
          clearTimeout(QY), lY(), vY(), null === (YY = HY.current) || void 0 === YY || YY.tearDownNotification()
        }
      }), []), (0, uY.jsxs)(FY.e, {
        className: "CodeEditorButton WinterGameJamButton",
        ariaLabel: bY("winterGameJam:button"),
        onClick: qY,
        children: [(0, uY.jsx)(wY.e, {
          name: "snowflake"
        }), (0, uY.jsx)("span", {
          className: "WinterGameJamButtonLabel",
          children: bY("winterGameJam:button")
        })]
      })
    }
    var ub = bY(781),
      Ob = bY(2503),
      Wb = bY(41526),
      tb = bY(5345);
    const Eb = (0, lY.forwardRef)((function(YY, QY) {
      let {
        value: bY,
        onChange: lY,
        onSubmit: HY,
        placeholder: vY,
        maxLength: qY,
        rows: BY = 2,
        allowNewLines: VY = !1,
        onKeyDown: yY,
        before: pY
      } = YY;
      const {
        t: ZY
      } = (0, AY.B)(), fY = "" !== bY.trim(), CY = () => {
        fY && HY()
      };
      return (0, uY.jsxs)("div", {
        className: "PanelPromptInputRow",
        children: [pY, (0, uY.jsx)("textarea", {
          ref: QY,
          className: "PanelPromptInput",
          value: bY,
          maxLength: qY,
          rows: BY,
          placeholder: vY,
          spellCheck: !1,
          autoComplete: "off",
          onChange: YY => {
            lY(VY ? YY.target.value : YY.target.value.replace(/\r?\n/g, " "))
          },
          onKeyDown: YY => {
            YY.nativeEvent.isComposing || 229 === YY.nativeEvent.keyCode ? YY.stopPropagation() : "Escape" !== YY.key && (YY.stopPropagation(), null === yY || void 0 === yY || yY(YY), YY.defaultPrevented || "Enter" !== YY.key || VY && YY.shiftKey || (YY.preventDefault(), CY()))
          }
        }), (0, uY.jsx)(FY.e, {
          className: "PanelPromptSend",
          disabled: !fY,
          onClick: CY,
          ariaLabel: ZY("codeEditorPanels:send"),
          children: (0, uY.jsx)(wY.e, {
            name: "arrow-up"
          })
        })]
      })
    }));

    function Ub(YY) {
      let {
        inputRef: QY
      } = YY;
      const {
        t: bY
      } = (0, AY.B)(), {
        messages: HY,
        reportedPlayers: vY,
        channel: qY
      } = (0, tb.q)(), [BY, VY] = (0, lY.useState)(""), yY = (0, lY.useRef)({
        stepsBack: 0,
        text: ""
      });
      return (0, uY.jsxs)("div", {
        className: "CodeEditorChatPanel",
        "data-replay-redact": !0,
        children: [(0, uY.jsx)("div", {
          className: "CodeEditorChatHeader",
          "data-panel-drag": !0,
          children: (0, uY.jsx)("span", {
            className: "CodeEditorChatTitle",
            children: bY("codeEditorChat:title")
          })
        }), 0 === HY.length ? (0, uY.jsx)("div", {
          className: "CodeEditorChatEmpty",
          children: bY("codeEditorChat:empty")
        }) : (0, uY.jsx)("div", {
          className: "ChatMessages CodeEditorChatMessages",
          children: (0, uY.jsx)(Wb.d, {
            messages: HY,
            reportedPlayers: vY
          })
        }), (0, uY.jsx)(Eb, {
          ref: QY,
          value: BY,
          onChange: VY,
          onSubmit: () => {
            (0, tb.m)(BY), VY(""), yY.current = {
              stepsBack: 0,
              text: ""
            }
          },
          maxLength: hY._c,
          rows: 1,
          placeholder: qY ? bY("touchOnly" === (0, ub.c)() ? "codeEditorChat:channelPlaceholderTouch" : "codeEditorChat:channelPlaceholder", {
            channel: qY.channelName
          }) : bY("codeEditorChat:placeholder"),
          before: qY && (0, uY.jsx)("button", {
            type: "button",
            className: "CodeEditorChatChannel",
            style: {
              backgroundColor: qY.elementBgColor
            },
            onClick: () => {
              tb.e.selectNextChannel(), QY.current.focus()
            },
            children: (0, uY.jsx)(Ob.b, {
              text: qY.elementContent
            })
          }),
          onKeyDown: YY => {
            const QY = BY === yY.current.text;
            if ("ArrowUp" !== YY.key && "ArrowDown" !== YY.key || !QY && "" !== BY) "Tab" === YY.key && !YY.shiftKey && qY && (YY.preventDefault(), tb.e.selectNextChannel());
            else {
              YY.preventDefault();
              const bY = QY ? yY.current.stepsBack : 0;
              yY.current = (0, tb.k)(bY + ("ArrowUp" === YY.key ? 1 : -1)), VY(yY.current.text)
            }
          }
        })]
      })
    }
    var Nb = bY(16),
      Ib = bY(2506),
      sb = bY(1636);
    class nb {
      constructor(YY, QY, bY) {
        this.measure = YY, this.apply = QY, this.now = bY, this.last = null, this.resizedAt = -1 / 0, this.resizing = !1, this.stretchedAt = null
      }
      get rect() {
        var YY, QY;
        return null !== (YY = null === (QY = this.last) || void 0 === QY ? void 0 : QY.rect) && void 0 !== YY ? YY : null
      }
      sync() {
        const YY = function(YY) {
          const QY = Math.round(YY.left),
            bY = Math.round(YY.top);
          return {
            left: QY,
            top: bY,
            width: Math.round(YY.right) - QY,
            height: Math.round(YY.bottom) - bY
          }
        }(this.measure());
        if (YY.width <= 0 || YY.height <= 0) return;
        const QY = this.now(),
          bY = this.last;
        let lY = {
          width: YY.width,
          height: YY.height
        };
        null === bY || YY.width === bY.rect.width && YY.height === bY.rect.height || (this.resizing = QY - this.resizedAt < 100, this.resizedAt = QY);
        const HY = null !== bY && this.resizing && QY - this.resizedAt < 100 && (YY.width !== bY.bufferSize.width || YY.height !== bY.bufferSize.height);
        HY && (this.stretchedAt ??= QY), HY && QY - this.stretchedAt < 250 ? lY = bY.bufferSize : this.stretchedAt = null;
        const vY = {
          rect: YY,
          bufferSize: lY
        };
        var qY, BY;
        null !== bY && (BY = vY, (qY = bY).rect.left === BY.rect.left && qY.rect.top === BY.rect.top && qY.rect.width === BY.rect.width && qY.rect.height === BY.rect.height && qY.bufferSize.width === BY.bufferSize.width && qY.bufferSize.height === BY.bufferSize.height) || (this.last = vY, this.apply(vY))
      }
      stop() {
        null !== this.last && (this.last = null, this.apply(null))
      }
    }

    function Mb(YY) {
      const {
        style: QY
      } = document.documentElement;
      for (const [bY, lY] of [
          ["--worldViewLeft", null === YY || void 0 === YY ? void 0 : YY.left],
          ["--worldViewTop", null === YY || void 0 === YY ? void 0 : YY.top],
          ["--worldViewWidth", null === YY || void 0 === YY ? void 0 : YY.width],
          ["--worldViewHeight", null === YY || void 0 === YY ? void 0 : YY.height]
        ]) void 0 === lY ? QY.removeProperty(bY) : QY.setProperty(bY, `${lY}px`)
    }
    var ab = bY(1626);

    function Xb(YY) {
      return (0, ab.r)().some((QY => QY !== YY))
    }

    function Tb(YY, QY) {
      return YY.map((YY => QY ? String(YY) : YY.toFixed(1))).join(", ")
    }

    function Rb(YY) {
      let {
        freeCamera: QY,
        picking: bY,
        hovered: HY
      } = YY;
      const {
        t: vY
      } = (0, AY.B)(), qY = (0, lY.useRef)(null), VY = (0, lY.useRef)(null);
      return (0, lY.useEffect)((() => {
        const YY = (YY, QY) => {
            YY.textContent !== QY && (YY.textContent = QY)
          },
          bY = () => {
            const bY = QY ? BY.gameBridge.lookup("freeCameraPos", null) : null;
            YY(qY.current, Tb(null !== bY && void 0 !== bY ? bY : BY.gameBridge.lookup("localPos", null), !1));
            const lY = BY.gameBridge.lookup("targetedBlockPos", null);
            YY(VY.current, lY ? Tb(lY, !0) : "-")
          };
        return bY(), (0, sb.V)(bY)
      }), [QY]), (0, uY.jsxs)("div", {
        className: "WorldPanelCoordinates",
        children: [(0, uY.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: vY(QY ? "codeEditorWorld:camera" : "codeEditorWorld:position")
        }), (0, uY.jsx)("span", {
          ref: qY
        }), (0, uY.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: vY("codeEditorWorld:lookingAt")
        }), (0, uY.jsx)("span", {
          ref: VY,
          hidden: bY
        }), bY && (0, uY.jsxs)(uY.Fragment, {
          children: [(0, uY.jsx)("span", {
            children: HY ? Tb(HY.pos, !0) : "-"
          }), HY && (0, uY.jsx)("span", {
            className: "WorldPanelCoordsName",
            children: HY.name
          })]
        })]
      })
    }
    var Sb = bY(41957),
      Jb = bY(1929);

    function kb(YY) {
      const QY = YY.currentTarget.getBoundingClientRect();
      return {
        x: (YY.clientX - QY.left) / QY.width,
        y: (YY.clientY - QY.top) / QY.height
      }
    }

    function Yl(YY) {
      const [QY, bY] = (0, lY.useState)(!1), [HY, vY] = (0, lY.useState)(null), qY = (0, lY.useRef)(null);
      (0, lY.useEffect)((() => {
        if (!QY) return;
        let YY = null,
          bY = null,
          lY = 1 / 0;
        const HY = (0, sb.Q)((QY => {
          lY += QY;
          const HY = qY.current;
          if (HY === bY && lY < 100) return;
          bY = HY, lY = 0;
          const VY = HY && BY.gameBridge.lookup("blockAtViewPoint", HY);
          var yY, pY;
          (yY = VY) === (pY = YY) || null !== yY && null !== pY && yY.name === pY.name && (0, Sb.f)(yY.pos, pY.pos) && (0, Sb.f)(yY.normal, pY.normal) || (YY = VY, vY(VY), BY.gameBridge.send("setBlockHighlight", VY))
        }));
        return () => {
          HY(), null !== YY && BY.gameBridge.send("setBlockHighlight", null), vY(null)
        }
      }), [QY]);
      const VY = (0, lY.useCallback)((() => {
        bY(!1)
      }), []);
      ob(QY, VY);
      const yY = lY => {
          if (!QY) return;
          const HY = BY.gameBridge.lookup("blockAtViewPoint", kb(lY));
          null !== HY && (bY(!1), YY(HY.pos))
        },
        pY = QY ? (0, Jb.i)(yY, "pointerup") : null,
        ZY = {
          onPointerDown: YY => {
            null === pY || void 0 === pY || pY.onPointerDown(YY)
          },
          onPointerMove: YY => {
            qY.current = kb(YY)
          },
          onPointerLeave: () => {
            qY.current = null
          },
          onPointerUp: null === pY || void 0 === pY ? void 0 : pY.onPointerUp,
          onClick: YY => {
            "pointerType" in YY.nativeEvent && "touch" === YY.nativeEvent.pointerType || yY(YY)
          }
        };
      return {
        picking: QY,
        setPicking: bY,
        hovered: HY,
        slotHandlers: ZY
      }
    }

    function Ql(YY) {
      BY.gameBridge.send("setFreeCameraMovesFly", YY)
    }

    function bl(YY) {
      let {
        shown: QY,
        inView: bY,
        setShown: qY,
        canInsertCode: BY,
        unlock: VY
      } = YY;
      const {
        t: pY
      } = (0, AY.B)(), {
        isTouchScreen: ZY
      } = (0, Nb.o)(["isTouchScreen"]), fY = (0, lY.useRef)(null), CY = (0, lY.useCallback)((() => {
        var YY;
        null === (YY = fY.current.closest(".CodeEditorBg").querySelector(".cm-content")) || void 0 === YY || YY.focus()
      }), []), {
        control: xY,
        take: KY,
        release: eY,
        blocked: DY
      } = function(YY, QY) {
        const [bY, HY] = (0, lY.useState)("none"), qY = (0, lY.useRef)("none"), [BY, VY] = (0, lY.useState)(!1), yY = YY => {
          qY.current = YY, HY(YY)
        }, pY = (0, lY.useCallback)((() => {
          const bY = qY.current;
          "none" !== bY && (yY("none"), (0, ab.v)(QY.request), "mouse" === bY && YY())
        }), [YY, QY]), ZY = (0, lY.useCallback)((YY => {
          Xb(QY.request) ? VY(!0) : (yY("mouse" === YY && "touchOnly" !== (0, ub.c)() ? "mouse" : "touch"), (0, ab.u)(QY.request))
        }), [QY]);
        return (0, vY.e)("pointerLockUpdate", (YY => {
          YY && "touch" === qY.current && "touchOnly" !== (0, ub.c)() ? yY("mouse") : YY || "mouse" !== qY.current || pY()
        })), (0, lY.useEffect)((() => {
          if (!BY) return;
          const YY = () => {
            Xb(QY.request) || VY(!1)
          };
          return YY(), (0, ab.p)(YY)
        }), [BY, QY]), ob("none" !== bY, pY), (0, lY.useEffect)((() => {
          if ("none" === bY) return;
          const YY = YY => {
            (0, Cb.isTextEntry)(YY.target) && pY()
          };
          return document.addEventListener("focusin", YY), () => {
            document.removeEventListener("focusin", YY)
          }
        }), [bY, pY]), (0, lY.useEffect)((() => (document.addEventListener("pointerlockerror", pY), () => {
          document.removeEventListener("pointerlockerror", pY)
        })), [pY]), (0, lY.useEffect)((() => () => {
          "none" !== qY.current && QY.wanted() && (0, ab.v)(QY.request)
        }), [QY]), {
          control: bY,
          take: ZY,
          release: pY,
          blocked: BY
        }
      }(CY, VY), LY = (0, jQ.n)(cQ.d);
      (0, lY.useEffect)((() => {
        "touch" !== xY || "shown" !== QY || LY ? "none" === xY && "expanded" === QY && qY("shown") : qY("expanded")
      }), [xY, LY]),
      function(YY, QY, bY) {
        const HY = (0, lY.useRef)(QY);
        HY.current = QY;
        const vY = (0, lY.useRef)(null);
        (0, lY.useLayoutEffect)((() => {
          if (!bY) return;
          const QY = new nb((() => YY.current.getBoundingClientRect()), (YY => {
            var QY;
            "none" !== HY.current && Mb(null !== (QY = null === YY || void 0 === YY ? void 0 : YY.rect) && void 0 !== QY ? QY : null), (0, sb.Y)().setGameView(YY)
          }), (() => performance.now()));
          vY.current = QY, QY.sync();
          const lY = (0, sb.O)((() => {
            QY.sync()
          }));
          return () => {
            lY(), Nb.d.set({
              worldPanelHud: null
            }), QY.stop(), vY.current = null
          }
        }), [YY, bY]), (0, lY.useLayoutEffect)((() => {
          const YY = vY.current;
          YY && (YY.sync(), Mb("none" === QY ? null : YY.rect), Nb.d.set({
            worldPanelHud: QY
          }))
        }), [QY, bY])
      }(fY, "touch" === xY ? "touchControls" : "none", bY), (0, lY.useEffect)((() => {
        bY || eY()
      }), [bY, eY]);
      const {
        picking: mY,
        setPicking: PY,
        hovered: rY,
        slotHandlers: {
          onPointerDown: jY,
          ...cY
        }
      } = Yl((YY => {
        HY.n.Rp("CodeEditorInsertText", {
          text: `[${YY.join(", ")}]`,
          focus: !ZY
        }), (0, cQ.d)() && qY("hidden")
      })), hY = function() {
        const {
          allowed: YY,
          movesFly: QY
        } = (0, yY.k)("freeCamera"), bY = (0, lY.useRef)(QY), HY = (0, lY.useRef)(QY);
        return HY.current !== QY && (HY.current = QY, bY.current = QY), (0, lY.useEffect)((() => () => {
          bY.current && Ql(!1)
        }), []), {
          allowed: YY,
          on: QY,
          toggle: () => {
            bY.current = !QY, Ql(!QY)
          }
        }
      }(), dY = (0, oY.k)("hideCoordinates"), gY = (0, yY.k)("localPlayerAlive"), zY = !gY || DY;
      (0, lY.useEffect)((() => {
        gY || eY()
      }), [gY, eY]), (0, lY.useEffect)((() => {
        !zY && BY && bY || PY(!1)
      }), [zY, BY, bY, PY]);
      const iY = hY.on ? FY.n : FY.e,
        OY = mY ? FY.n : FY.e;
      return (0, uY.jsxs)("div", {
        className: "WorldPanel",
        children: [(0, uY.jsxs)("div", {
          className: "WorldPanelHeader",
          "data-panel-drag": !0,
          children: [(0, uY.jsx)("span", {
            className: "WorldPanelTitle",
            children: pY("codeEditorWorld:title")
          }), "touch" === xY && !LY && (0, uY.jsx)(FY.e, {
            className: "WorldPanelButton",
            onClick: eY,
            children: pY("codeEditorWorld:backToCode")
          }), !zY && hY.allowed && !ZY && (0, uY.jsx)(rb.g, {
            tooltipInner: pY("codeEditorWorld:freeCameraTooltip"),
            hoverOnly: !0,
            children: (0, uY.jsx)(iY, {
              className: "WorldPanelButton",
              ariaPressed: hY.on,
              ariaLabel: pY("codeEditorWorld:freeCamera"),
              onClick: hY.toggle,
              children: (0, uY.jsx)(wY.e, {
                name: "video"
              })
            })
          }), !zY && BY && (0, uY.jsx)(rb.g, {
            tooltipInner: pY("codeEditorWorld:pickTooltip"),
            hoverOnly: !0,
            children: (0, uY.jsxs)(OY, {
              className: "WorldPanelButton",
              ariaPressed: mY,
              onClick: () => {
                eY(), PY(!mY)
              },
              children: [(0, uY.jsx)(wY.e, {
                name: "crosshairs"
              }), pY("codeEditorWorld:pick")]
            })
          })]
        }), !dY && (0, uY.jsx)(Rb, {
          freeCamera: hY.on,
          picking: mY,
          hovered: rY
        }), (0, uY.jsxs)("div", {
          ref: fY,
          className: GY()("WorldPanelSlot", {
            TouchControl: "touch" === xY,
            Picking: mY
          }),
          onPointerDown: YY => {
            0 !== YY.button || zY || mY || KY(YY.pointerType), jY(YY)
          },
          ...cY,
          children: [!zY && !mY && (0, uY.jsx)("div", {
            className: "WorldPanelCrosshair",
            children: "+"
          }), !zY && "touch" !== xY && (0, uY.jsxs)("div", {
            className: "WorldPanelHint",
            children: [mY && pY(ZY ? "codeEditorWorld:tapToPick" : "codeEditorWorld:clickToPick"), !mY && "none" === xY && !hY.on && pY(ZY ? "codeEditorWorld:tapToPlay" : "codeEditorWorld:clickToPlay"), !mY && "none" === xY && hY.on && pY("codeEditorWorld:clickToFly"), "mouse" === xY && (0, uY.jsxs)(uY.Fragment, {
              children: [(0, uY.jsx)(Ib.b, {
                noaAction: "OpenLobbyLeaderboard"
              }), pY("codeEditorWorld:backToCode")]
            })]
          }), zY && (0, uY.jsxs)("div", {
            className: "WorldPanelWaiting",
            children: [(0, uY.jsx)("span", {
              children: pY(gY ? "codeEditorWorld:gameWaiting" : "codeEditorWorld:died")
            }), (0, uY.jsx)(FY.e, {
              onClick: fb.l,
              children: pY("codeEditorWorld:toGame")
            })]
          })]
        })]
      })
    }
    var ll = bY(4846);

    function Hl(YY) {
      let {
        rZ: QY,
        setWorld: bY,
        toggleWorld: lY,
        aiShown: HY,
        closeAi: vY
      } = YY;
      const {
        t: qY
      } = (0, AY.B)(), BY = HY ? "ai" : "hidden" !== QY ? "world" : "code", VY = [{
        value: "code",
        label: qY("codeEditorWorld:codePane")
      }, {
        value: "world",
        label: qY("codeEditorWorld:title")
      }];
      HY && VY.push({
        value: "ai",
        label: qY("codeEditorWorld:aiPane")
      });
      return (0, uY.jsx)("div", {
        className: "CodeEditorPaneSwitch",
        children: (0, uY.jsx)(ll.e, {
          options: VY,
          value: BY,
          onChange: YY => {
            "world" !== YY ? (HY && vY(), bY("hidden")) : "hidden" === QY ? lY() : vY()
          },
          ariaLabel: qY("codeEditorWorld:panes"),
          keepsFocus: !0
        })
      })
    }
    var vl = bY(41963),
      ql = bY(41966),
      Bl = bY(6168),
      Vl = bY(1393),
      yl = bY(1406),
      pl = bY(38038),
      Zl = bY(38036);
    const fl = {
        request: ab.e,
        wanted: () => (0, yl.j)(Vl.c.stack())
      },
      Cl = {
        request: ab.h,
        wanted: () => null !== Vl.c.topDialog()
      };
    var ol = bY(1882),
      Fl = bY(2305);

    function xl() {
      return (0, ol.m)(), !0
    }

    function Kl(YY, QY) {
      const bY = (0, lY.useRef)(QY);
      bY.current = QY, (0, lY.useEffect)((() => {
        if (!YY) return;
        const QY = YY => {
          (0, Cb.isTextEntry)(YY.target) && !(0, Fl.e)(YY) && (0, KY.r)(YY.code) && (YY.stopPropagation(), YY.preventDefault(), function(YY) {
            const QY = bY => {
              bY.code === YY && ("keyup" === bY.type ? (window.removeEventListener("keydown", QY, !0), window.removeEventListener("keyup", QY, !0)) : bY.repeat && bY.stopPropagation())
            };
            window.addEventListener("keydown", QY, !0), window.addEventListener("keyup", QY, !0)
          }(YY.code), bY.current())
        };
        window.addEventListener("keydown", QY, !0);
        const lY = (0, fb.e)(xl);
        return () => {
          window.removeEventListener("keydown", QY, !0), lY()
        }
      }), [YY])
    }
    var el = bY(41968),
      Dl = bY(1932),
      Gl = bY(4148);
    const Al = (0, lY.lazy)((() => Promise.all([bY.e(355), bY.e(351), bY.e(354), bY.e(350), bY.e(116), bY.e(353), bY.e(352), bY.e(349)]).then((() => bY(54791))))),
      Ll = (0, lY.lazy)((() => Promise.all([bY.e(110), bY.e(112), bY.e(113), bY.e(111), bY.e(357)]).then((() => bY(54954))))),
      ml = (0, lY.lazy)((() => Promise.all([bY.e(355), bY.e(354), bY.e(116), bY.e(112), bY.e(113), bY.e(111), bY.e(353), bY.e(352), bY.e(114)]).then((() => bY(54959)))));

    function Pl(YY) {
      return BY.gameBridge.query("worldCodeAiChunk", YY)
    }

    function rl() {
      return BY.gameBridge.query("worldCodeAiGameState", null)
    }

    function jl(YY) {
      const {
        gsUrl: QY,
        gameNameWithVariation: bY,
        lobbyName: lY
      } = VQ();
      return (0, ZY.postJsonWithMetricsCookiesAndJsonResponse)(`${QY}/code/get-lobby-code`, pY.Uc["get-lobby-code"].toBuffer({
        gameNameWithVariation: bY,
        lobbyName: lY,
        path: YY
      }), {
        retries: 1
      })
    }

    function cl(YY, QY) {
      void 0 !== YY && QY && (0, Dl.reportAnalyticsClick)({
        id: "code_editor.open",
        value: YY
      })
    }
    let hl = !1;
    const wl = [],
      dl = {
        message: "You do not have permission to view the code.",
        type: "warning"
      },
      gl = (0, lY.memo)((function(YY) {
        var QY, bY, DY, zY;
        let {
          show: EY,
          onOpen: NY,
          onClose: IY,
          isLobbyCode: MY
        } = YY;
        const aY = (0, lY.useRef)(""),
          [XY, TY] = (0, lY.useState)(null),
          RY = (0, lY.useRef)(MY),
          [YQ, QQ] = (0, lY.useState)({
            message: null,
            type: null
          }),
          [bQ, lQ] = (0, lY.useState)(""),
          HQ = YQ.message ? YQ : {
            message: bQ,
            type: "warning"
          },
          [vQ, BQ] = (0, lY.useState)(!0),
          [pQ, ZQ] = (0, mQ.o)(mQ.m),
          [fQ, CQ] = (0, mQ.o)(mQ.g),
          [oQ, DQ] = (0, lY.useState)(!1),
          [GQ, AQ] = (0, lY.useState)(!1),
          LQ = (0, lY.useRef)(null),
          PQ = (0, lY.useRef)(!1);
        (0, lY.useEffect)((() => {
          var YY;
          GQ && PQ.current && (PQ.current = !1, null === (YY = LQ.current) || void 0 === YY || YY.focus())
        }), [GQ]);
        const rQ = (0, vl.d)(),
          jQ = (0, lY.useRef)(null),
          wQ = (0, lY.useRef)(null);
        (0, lY.useEffect)((() => {
          EY && iY.b && (jQ.current = null)
        }), [EY]);
        const {
          worldPanelHud: dQ
        } = (0, Nb.o)(["worldPanelHud"]), gQ = (0, Vl.h)(), zQ = YY => {
          !EY || "HZ" === YY && MY && iY.b || (jQ.current = YY, Bb.current = !0)
        };
        (0, vY.e)("OpenReportMenu", (() => {
          zQ("HZ")
        })), (0, vY.e)("OpenStoreFromCodeEditor", (() => {
          zQ("store")
        })), (0, lY.useEffect)((() => {
          const YY = jQ.current,
            QY = (0, yl.s)(gQ);
          null === YY || "HZ" === YY && ("makeReport" === QY || "makeDiscordReport" === QY) || "store" === YY && (iY.b ? gQ.some((YY => "page" === YY.kind)) : null !== (0, yl.w)(gQ)) || (jQ.current = null, gQ.every((YY => "pause" === YY.kind)) ? MY ? (wQ.current = Rb.current, HY.n.Rp("EditLobbyCode", {
            pos: XY
          })) : HY.n.Rp("EditCodeBlock", {
            pos: XY,
            canChangePos: RY.current
          }) : (0, cb.z)())
        }), [gQ, MY, XY]), (0, lY.useEffect)((() => {
          if (EY) return () => {
            wQ.current = null
          }
        }), [EY]);
        const [iQ, uQ] = function() {
          const [YY, QY] = (0, lY.useState)(hl);
          return (0, vY.e)("CodeEditorAiHelperShown", (YY => {
            QY(YY)
          })), [YY, (0, lY.useCallback)((YY => {
            hl = YY, HY.n.Rp("CodeEditorAiHelperShown", YY)
          }), [])]
        }(), [OQ, WQ] = (0, lY.useState)(null), [tQ, EQ] = (0, lY.useState)([]), [UQ, NQ] = (0, lY.useState)(0), [IQ, sQ] = (0, lY.useState)(0), [MQ, aQ] = (0, lY.useState)(""), XQ = (0, lY.useRef)(null), [TQ, RQ] = (0, lY.useState)(MY ? el.e : null), SQ = MY || null !== XY, JQ = (0, oY.k)("canEditCode"), kQ = (0, oY.k)("canUseDevCreativeItems"), Yb = (0, jb.m)("welcome"), Qb = (0, jb.m)("docsOverview"), bb = Qb ? "docsOverview" : "welcome", lb = null !== Qb && void 0 !== Qb ? Qb : Yb, Hb = (0, jb.m)("aiHelperOverview"), vb = Hb ? "aiHelperOverview" : "welcome", qb = null !== Hb && void 0 !== Hb ? Hb : Yb, Bb = (0, lY.useRef)(!1), Vb = (0, lY.useRef)(!1), yb = (0, lY.useRef)(null), [pb, Zb] = (0, lY.useState)(""), [Cb, ob] = (0, lY.useState)(!1), [Fb, xb] = (0, lY.useState)(null), Kb = (0, yY.k)("connectedGame"), eb = MY && JQ && "classic" === Kb.gameNameWithVariation && !(0, LY.B)(Kb.lobbyName), [Ab, Lb] = (0, lY.useState)(null), [mb, wb] = (0, lY.useState)({
          [mY.i]: ""
        }), [db, gb] = (0, lY.useState)(void 0), zb = `${Kb.gameNameWithVariation}/${Kb.lobbyName}`;
        (0, lY.useEffect)((() => {
          gb(void 0)
        }), [zb]);
        const [ub, Ob] = (0, lY.useState)({
          assets: {},
          revision: 0
        }), Wb = (0, lY.useRef)(ub), tb = (0, lY.useCallback)((YY => {
          var QY;
          YY.revision < Wb.current.revision || (Wb.current = YY, Ob(YY), lQ(YY.startupError ? `Schematics could not load: ${YY.startupError}` : ""), null === (QY = il.current) || void 0 === QY || QY.onLobbyFilesChanged({
            ...Ql.current,
            ...(0, UY.i)(YY.assets)
          }))
        }), []), [Eb, Ib] = (0, lY.useState)(mY.i), [sb, nb] = (0, lY.useState)(null), [Mb, ab] = (0, lY.useState)(null), Xb = (0, lY.useRef)(!1), Tb = (0, lY.useRef)(null), Rb = (0, lY.useRef)(Eb);
        Rb.current = Eb;
        const Sb = (0, lY.useRef)(sb);
        Sb.current = sb;
        const Jb = sb ? null : Fb,
          kb = Jb && !Jb.engineLocked ? Jb.worldCodeEngine : null,
          Yl = (0, lY.useRef)(Mb);
        Yl.current = Mb;
        const Ql = (0, lY.useRef)(mb);
        Ql.current = mb;
        const ll = (0, lY.useRef)(null),
          ol = (0, lY.useRef)(null),
          [Fl, Dl] = (0, lY.useState)(!1),
          gl = (0, JY.r)(),
          zl = (0, lY.useRef)([]),
          il = (0, lY.useRef)(null),
          ul = (0, lY.useRef)(null),
          Ol = (0, lY.useRef)(null);

        function Wl(YY) {
          QQ(YY), clearTimeout(yb.current), yb.current = setTimeout((() => {
            QQ({
              message: null,
              type: null
            })
          }), 3e3)
        }
        const tl = (0, lY.useCallback)((function() {
            let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            Xb.current && Tb.current && (BY.gameBridge.send("sendCodeCollab", {
              Vv: PY.b.Leave,
              yv: (0, PY.t)(Tb.current),
              Sv: !!YY || null
            }), Xb.current = !1, Tb.current = null), Lb(null)
          }), []),
          El = (0, lY.useCallback)((YY => {
            const QY = {
              kind: "lobby",
              path: YY
            };
            Tb.current = QY, Ib(YY), aY.current = "", BY.gameBridge.send("sendCodeCollab", {
              Vv: PY.b.Join,
              yv: (0, PY.t)(QY)
            }), Xb.current = !0
          }), []),
          Ul = (0, lY.useCallback)((YY => {
            var QY;
            const bY = null === (QY = ul.current) || void 0 === QY ? void 0 : QY.collabState;
            return bY && "lobby" === bY.docKey.kind && bY.docKey.path === YY && Rb.current === YY ? Promise.resolve({
              doc: bY.doc,
              version: bY.version,
              clientID: bY.clientID,
              docKey: bY.docKey,
              httpConfig: bY.httpConfig
            }) : new Promise(((QY, bY) => {
              const lY = setTimeout((() => {
                  zl.current = zl.current.filter((YY => YY !== HY)), bY(new Error(`Timed out joining ${YY}`))
                }), 15e3),
                HY = bY => {
                  "lobby" === bY.docKey.kind && bY.docKey.path === YY && (clearTimeout(lY), zl.current = zl.current.filter((YY => YY !== HY)), QY(bY))
                };
              zl.current.push(HY), Rb.current !== YY ? (tl(!0), El(YY)) : Xb.current || El(YY)
            }))
          }), [El, tl]),
          Nl = (0, lY.useCallback)((async function(YY, QY) {
            let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1e4;
            const lY = Date.now();
            let HY = YY in Ql.current;
            for (; HY !== QY;) {
              if (Date.now() - lY > bY) throw new Error(`Timed out waiting for lobby path ${YY} present=${QY}`);
              await (0, kY.M)(50), HY = YY in Ql.current
            }
          }), []),
          Il = (0, lY.useCallback)((YY => {
            const QY = Ql.current,
              bY = mY.i in QY && mY.j in QY;
            if (!(0, rY.f)(YY) || bY) {
              if (Rb.current === YY) {
                var lY;
                const HY = bY && (0, rY.f)(YY) ? YY === mY.i ? mY.j : mY.i : null !== (lY = (0, rY.b)(QY)) && void 0 !== lY ? lY : mY.i;
                ol.current = {
                  fromPath: YY,
                  toPath: HY
                }, Ib(HY)
              }
              BY.gameBridge.send("sendCodeCollab", {
                Vv: PY.b.DeleteFile,
                yv: (0, PY.t)({
                  kind: "lobby",
                  path: Rb.current
                }),
                Jv: YY
              })
            }
          }), []),
          sl = (0, lY.useCallback)((YY => {
            wQ.current = null, nb(null), ab(null), !MY || YY === Rb.current && Xb.current || (tl(!0), El(YY))
          }), [MY, tl, El]),
          nl = (0, lY.useCallback)(((YY, QY) => {
            const bY = tY.i[YY],
              lY = bY && QY in bY.files ? QY : "index.ts";
            if (YY !== Sb.current || lY !== Yl.current) {
              var HY;
              if (YY !== Sb.current) null === (HY = il.current) || void 0 === HY || HY.stopContinuousSync(), tl(!0);
              nb(YY), ab(lY)
            }
          }), [tl]),
          Ml = (0, lY.useCallback)((YY => {
            var QY;
            const bY = Rb.current,
              lY = Ql.current[bY],
              HY = Xb.current && !Sb.current && bY in YY && void 0 !== lY ? {
                ...YY,
                [bY]: lY
              } : YY;
            wb(HY);
            const vY = ll.current;
            if (vY && vY in YY) ll.current = null, vY !== Rb.current && sl(vY);
            else if (!(Rb.current in YY) && Xb.current && !Sb.current) {
              var qY;
              sl(null !== (qY = (0, rY.b)(YY)) && void 0 !== qY ? qY : mY.i)
            }
            null === (QY = il.current) || void 0 === QY || QY.onLobbyFilesChanged({
              ...HY,
              ...(0, UY.i)(Wb.current.assets)
            })
          }), [sl]),
          al = (0, lY.useCallback)((() => jl(Rb.current).then((async YY => {
            if (!Xb.current || !YY.files) return null;
            Ml(YY.files);
            const QY = await yQ({
              action: "state"
            });
            return tb(QY), {
              ...YY.files,
              ...(0, UY.i)(QY.assets)
            }
          })).catch((YY => (console.error("[CodeCollab] Failed to fetch lobby files via HTTP", YY), Wl({
            message: "Could not refresh the file list",
            type: "warning"
          }), null)))), [Ml, tb]),
          Xl = () => {
            IY()
          },
          Tl = EY && (0, Gl.j)(gQ);
        Kl(Tl, Xl), (0, lY.useEffect)((() => {
          if (lQ(""), !EY || !MY) return;
          let YY = !1;
          return Wb.current = {
            assets: {},
            revision: 0
          }, Ob(Wb.current), yQ({
            action: "state"
          }).then((QY => {
            YY || tb(QY)
          })).catch((QY => {
            console.error("Could not load project schematics", QY), YY || lQ("Could not load schematics. Reopen the Code Editor to retry.")
          })), () => {
            YY = !0
          }
        }), [EY, MY, tb]);
        const Rl = (0, lY.useCallback)((function() {
            let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            Tb.current && BY.gameBridge.send("sendCodeCollab", {
              Vv: PY.b.Submit,
              yv: (0, PY.t)(Tb.current),
              ...YY ? {
                Cv: "keepOpen"
              } : {}
            })
          }), []),
          Sl = function() {
            let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
            "exportButton" === Yb && ((0, cb.h)("exportButton"), Bb.current = !0), (0, VY.i)(YY), Vb.current = !0, Xl()
          },
          Jl = (0, lY.useCallback)((() => {
            if (!Tb.current || "lobby" !== Tb.current.kind) return;
            const YY = pb.trim();
            (0, jY.B)(YY) ? (BY.gameBridge.send("sendCodeCollab", {
              Vv: PY.b.ReloadAsVariation,
              yv: (0, PY.t)(Tb.current),
              Cv: YY
            }), ob(!1)) : Wl({
              message: "Variation must be 1-32 characters: A-Z, a-z, 0-9, _, -",
              type: "warning"
            })
          }), [pb]),
          kl = (0, lY.useCallback)((YY => {
            BY.gameBridge.send("sendCodeCollab", {
              Vv: PY.b.SetEngine,
              yv: (0, PY.t)({
                kind: "lobby",
                path: Rb.current
              }),
              Cv: YY
            })
          }), []),
          YH = (0, lY.useCallback)((YY => {
            if (!Sb.current && JQ && (RY.current || MY)) {
              if (MY) {
                var QY;
                const bY = (0, rY.n)(Ql.current, Rb.current),
                  lY = (0, cY.j)(YY, bY);
                return aY.current = lY, wb((YY => ({
                  ...YY,
                  [Rb.current]: lY
                }))), void(null === (QY = il.current) || void 0 === QY || QY.onDocTextChanged(Rb.current, lY))
              }
              aY.current = YY, aQ(YY)
            }
          }), [JQ, MY]);
        (0, vY.e)("EditLobbyCode", (YY => {
          var QY;
          let {
            pos: bY,
            source: lY
          } = YY;
          xY.featureFlags.canSeePlayerWrittenText && MY && (tl(), TY(bY), aY.current = "", wb({
            [mY.i]: ""
          }), xb(null), Ib(mY.i), nb(null), ab(null), ll.current = null, ol.current = null, null === (QY = il.current) || void 0 === QY || QY.stopContinuousSync(), iY.b && (0, yl.k)(Vl.c.stack(), qY.n.WORLD_CODE) || NY(), cl(lY, iY.b || "lobbyCodeEditor" === (0, yl.s)(Vl.c.stack())), El(mY.i))
        })), (0, vY.e)("EditCodeBlock", (YY => {
          let {
            pos: QY,
            canChangePos: bY,
            source: lY
          } = YY;
          if (xY.featureFlags.canSeePlayerWrittenText && !MY)
            if (tl(), null !== QY && (QY = [...QY]), TY(QY), RY.current = bY, null !== QY) {
              var HY;
              aY.current = "", aQ(""), NY(), cl(lY, "codeEditor" === (null === (HY = Vl.c.topDialog()) || void 0 === HY ? void 0 : HY.menu));
              const YY = {
                  kind: "codeBlock",
                  pos: QY
                },
                vY = (0, PY.t)(YY);
              XQ.current !== vY && (XQ.current = vY, EQ([]), sQ(UQ)), RQ((0, el.c)(vY, [QY[0], QY[1], QY[2]], !!bY)), Tb.current = YY, BY.gameBridge.send("sendCodeCollab", {
                Vv: PY.b.Join,
                yv: (0, PY.t)(YY)
              }), Xb.current = !0
            } else EY && IY()
        })), (0, vY.e)("codeCollabRejoin", (YY => {
          const QY = Tb.current ? (0, PY.t)(Tb.current) : null;
          QY && YY.docKey === QY && (aY.current = YY.doc, MY || aQ(YY.doc), Lb((QY => QY ? {
            ...QY,
            doc: YY.doc,
            version: YY.version,
            clientID: (0, WY.f)()
          } : QY)))
        })), (0, vY.e)("codeCollab", (YY => {
          var QY;
          const bY = Tb.current ? (0, PY.t)(Tb.current) : null;
          if (YY.type === PY.c.LobbyFilesChanged && MY) {
            if ("string" !== typeof YY.files) return void al();
            try {
              Ml(JSON.parse(YY.files))
            } catch (VY) {
              console.error("[CodeCollab] Failed to parse lobby files", VY), al()
            }
            return
          }
          if (YY.type === PY.c.EngineSettings && MY) return void xb(xQ(YY.engineSettings));
          const lY = YY.type === PY.c.Joined ? (0, PY.h)(YY.docKey) : null,
            vY = MY && "lobby" === (null === (QY = Tb.current) || void 0 === QY ? void 0 : QY.kind) && (0, rY.f)(Tb.current.path) && "lobby" === (null === lY || void 0 === lY ? void 0 : lY.kind) && (0, rY.f)(lY.path);
          if (!bY || YY.docKey === bY || vY)
            if (YY.type !== PY.c.ForceClose) {
              if (EY)
                if (YY.type === PY.c.Joined) {
                  var qY;
                  const yY = JSON.parse(YY.peers),
                    fY = YY.existingCursors ? JSON.parse(YY.existingCursors) : [],
                    CY = (0, WY.f)(),
                    oY = VQ(),
                    {
                      gsUrl: FY,
                      gameNameWithVariation: xY,
                      lobbyName: KY
                    } = oY,
                    eY = null !== (qY = (0, PY.h)(YY.docKey)) && void 0 !== qY ? qY : Tb.current;
                  eY && (Tb.current = eY, "lobby" === eY.kind && (Ib(eY.path), Rb.current = eY.path));
                  const DY = eY || (MY ? {
                    kind: "lobby",
                    path: Rb.current
                  } : {
                    kind: "codeBlock",
                    pos: XY
                  });

                  function GY(QY) {
                    var bY, lY;
                    if (QY.schematicId && gb(QY.schematicId), !Xb.current) return;
                    const HY = null !== (bY = QY.code) && void 0 !== bY ? bY : "",
                      vY = null !== (lY = QY.collabVersion) && void 0 !== lY ? lY : 0;
                    aY.current = HY, MY || aQ(HY), MY && QY.files ? wb(QY.files) : MY && wb((YY => ({
                      ...YY,
                      [Rb.current]: HY
                    })));
                    const qY = {
                      doc: HY,
                      version: vY,
                      clientID: CY,
                      docKey: DY,
                      peers: yY,
                      editorCount: YY.editorCount,
                      existingCursors: fY,
                      httpConfig: oY
                    };
                    if (Lb(qY), "lobby" === DY.kind) {
                      var BY;
                      const YY = {
                        doc: HY,
                        version: vY,
                        clientID: CY,
                        docKey: DY,
                        httpConfig: oY
                      };
                      for (const QY of [...zl.current]) QY(YY);
                      null === (BY = il.current) || void 0 === BY || BY.startWhenReady()
                    }
                    QY.canSeeCode ? (clearTimeout(yb.current), QQ({
                      message: null,
                      type: null
                    })) : function(YY) {
                      clearTimeout(yb.current), QQ(YY)
                    }(dl);
                    const VY = wQ.current;
                    wQ.current = null, MY && VY && QY.files && VY in QY.files && VY !== Rb.current && sl(VY)
                  }
                  MY ? jl(Rb.current).then(GY).catch((YY => {
                    console.error("[CodeCollab] Failed to fetch lobby code via HTTP", YY), tl()
                  })) : (0, ZY.postJsonWithMetricsCookiesAndJsonResponse)(`${FY}/code/get-code-block`, pY.Uc["get-code-block"].toBuffer({
                    gameNameWithVariation: xY,
                    lobbyName: KY,
                    pos: XY
                  }), {
                    retries: 1
                  }).then(GY).catch((YY => {
                    console.error("[CodeCollab] Failed to fetch code block via HTTP", YY), tl()
                  }))
                } else if (YY.type === PY.c.Presence) {
                if (!bY) return;
                const AY = JSON.parse(YY.peers);
                Lb((QY => QY ? {
                  ...QY,
                  peers: AY,
                  editorCount: YY.editorCount
                } : QY))
              }
            } else {
              var BY;
              if (!bY) return;
              EY && MY && "keptOpen" === YY.updates && HY.n.Rp("CodeEditorKeepEdits");
              const LY = Tb.current;
              Xb.current = !1, Tb.current = null, Lb(null);
              if (!MY || "close" === YY.updates) return (0, Bl.d)(), void(EY && IY());
              if (!EY) return;
              const jY = Ql.current,
                cY = ol.current;
              ol.current = null;
              const hY = "lobby" === (null === LY || void 0 === LY ? void 0 : LY.kind) && LY.path === (null === cY || void 0 === cY ? void 0 : cY.fromPath),
                wY = cY && (hY || cY.toPath in jY || (0, rY.f)(cY.toPath)) ? cY.toPath : Rb.current in jY ? Rb.current : null !== (BY = (0, rY.b)(jY)) && void 0 !== BY ? BY : mY.i;
              El(wY)
            }
        })), (0, vY.e)("WorldLinkedSchematic", (YY => {
          gb(YY)
        })), (0, vY.e)("refetchCode", (() => {
          xY.featureFlags.canSeePlayerWrittenText && EY && Xb.current && (JQ || (tl(), MY ? HY.n.Rp("EditLobbyCode", {
            pos: XY
          }) : HY.n.Rp("EditCodeBlock", {
            pos: XY,
            canChangePos: RY.current
          })))
        }));
        const QH = (0, lY.useCallback)((() => {
            EY && (DQ(!1), window.open("/docs", "_blank", "popup=yes,width=1200,height=800"))
          }), [EY]),
          bH = (0, lY.useCallback)((() => {
            DQ(!1)
          }), []);
        (0, lY.useEffect)((() => {
          EY && JQ && ("docsButton" === lb && oQ ? (0, cb.h)("docsButton") : lb && cb.j.includes(lb) && !oQ && (DQ(!0), uQ(!1)))
        }), [EY, JQ, lb, oQ, uQ]);
        const lH = (0, lY.useCallback)((() => {
          uQ(!1)
        }), [uQ]);
        (0, lY.useEffect)((() => {
          EY && JQ && SQ && ("aiHelperButton" === qb && iQ ? (0, cb.h)("aiHelperButton") : qb && cb.e.includes(qb) && !iQ && (uQ(!0), DQ(!1)))
        }), [EY, JQ, SQ, qb, iQ, uQ]), (0, lY.useEffect)((() => {
          if (!Tl || !JQ) return;
          const YY = MY ? "worldCode" : "codeBlock";
          return (0, cb.C)(YY, !0), () => {
            (0, cb.C)(YY, !1)
          }
        }), [Tl, JQ, MY]), (0, lY.useEffect)((() => {
          if (EY) return () => {
            Bb.current ? Bb.current = !1 : (0, cb.z)()
          }
        }), [EY]), (0, lY.useEffect)((() => {
          (0, cb.F)("exportButton", !!kQ)
        }), [kQ]);
        const {
          t: HH
        } = (0, AY.B)(), vH = !iQ && UQ > IQ, qH = vH ? FY.R : FY.G, BH = (0, lY.useCallback)(((YY, QY) => {
          HY.n.Rp("CodeEditorGoToLine", {
            path: YY,
            line: QY
          }), sl(YY)
        }), [sl]), VH = (0, lY.useCallback)((YY => {
          Ol.current = YY
        }), []), yH = function(YY, QY) {
          const [bY, HY] = (0, lY.useState)(null);
          return (0, lY.useEffect)((() => {
            if (!QY) return void HY(null);
            let bY = !1;
            return SY(YY).then((YY => {
              bY || HY(YY)
            }), (YY => {
              console.error("[CodeEditor] could not collect the imported plugins", YY), bY || HY(null)
            })), () => {
              bY = !0
            }
          }), [YY, QY]), bY
        }(mb, EY);
        (0, lY.useEffect)((() => {
          yH && sb && !yH.includes(sb) && (nb(null), ab(null), MY && !Xb.current && El(Rb.current))
        }), [sb, yH, MY, El]), ul.current = {
          collabState: Ab,
          ensureJoinedPath: Ul,
          waitForLobbyPath: Nl,
          pullLobbyFiles: al,
          t: HH,
          canEditCode: !!JQ
        }, il.current || (il.current = new qQ({
          getLobbyFiles: () => ({
            ...Ql.current,
            ...(0, UY.i)(Wb.current.assets)
          }),
          deleteSchematic: async YY => {
            const QY = await yQ({
              action: "remove",
              path: YY,
              expectedRevision: Wb.current.revision
            });
            tb(QY)
          },
          getActivePath: () => Rb.current,
          getCollabSnapshot: () => {
            var YY;
            if (Sb.current) return null;
            const QY = null === (YY = ul.current) || void 0 === YY ? void 0 : YY.collabState;
            return QY ? {
              doc: QY.doc,
              version: QY.version,
              clientID: QY.clientID,
              docKey: QY.docKey,
              httpConfig: QY.httpConfig
            } : null
          },
          replaceActiveDoc: (YY, QY) => {
            var bY, lY;
            return null !== (bY = null === (lY = Ol.current) || void 0 === lY ? void 0 : lY.call(Ol, YY, QY)) && void 0 !== bY && bY
          },
          ensureJoined: YY => ul.current.ensureJoinedPath(YY),
          createFile: (YY, QY) => {
            !1 !== (null === QY || void 0 === QY ? void 0 : QY.focus) && (ll.current = YY), BY.gameBridge.send("sendCodeCollab", {
              Vv: PY.b.CreateFile,
              yv: (0, PY.t)({
                kind: "lobby",
                path: Rb.current
              }),
              Jv: YY
            })
          },
          renameFile: (YY, QY) => {
            const bY = (0, PY.t)({
              kind: "lobby",
              path: Rb.current
            });
            Rb.current === YY && (ol.current = {
              fromPath: YY,
              toPath: QY
            }, Ib(QY)), BY.gameBridge.send("sendCodeCollab", {
              Vv: PY.b.RenameFile,
              yv: bY,
              Jv: YY,
              kv: QY
            })
          },
          deleteFile: YY => {
            Il(YY)
          },
          waitForLobbyPath: (YY, QY, bY) => ul.current.waitForLobbyPath(YY, QY, bY),
          pullLobbyFiles: () => ul.current.pullLobbyFiles(),
          setMessage: (YY, QY) => {
            Wl({
              message: YY,
              type: QY
            })
          },
          onUnlinked: () => {
            Dl(!1)
          },
          t: YY => ul.current.t(YY),
          canEditCode: () => ul.current.canEditCode,
          getStorageKey: () => {
            const {
              gameNameWithVariation: YY,
              lobbyName: QY
            } = BY.gameBridge.latest("connectedGame");
            return (0, JY.f)(YY, QY)
          }
        }));
        const pH = (0, lY.useCallback)((async YY => {
            const QY = il.current;
            if (!QY) return !1;
            try {
              return await QY.writeLobbyFiles(YY)
            } catch (bY) {
              return console.error("World Code AI: couldn't write the change", bY), !1
            }
          }), []),
          ZH = (0, lY.useCallback)((async YY => {
            var QY, bY;
            const lY = null === (QY = YY.find((YY => YY.path === ql.b))) || void 0 === QY ? void 0 : QY.text,
              HY = Tb.current;
            return void 0 !== lY && "codeBlock" === (null === HY || void 0 === HY ? void 0 : HY.kind) && (!(null === (bY = Ol.current) || void 0 === bY || !bY.call(Ol, (0, PY.t)(HY), lY)) && (aY.current = lY, aQ(lY), !0))
          }), []),
          fH = (0, lY.useCallback)((async () => {
            try {
              var YY, QY;
              const bY = await jl(mY.i);
              return !1 === bY.canSeeCode ? null : null !== (YY = bY.files) && void 0 !== YY ? YY : {
                [mY.i]: null !== (QY = bY.code) && void 0 !== QY ? QY : ""
              }
            } catch (bY) {
              return console.error("World Code AI: couldn't read World Code for a code block", bY), null
            }
          }), []),
          CH = (0, lY.useMemo)((() => ({
            [ql.b]: MQ
          })), [MQ]),
          oH = (0, lY.useCallback)(((YY, QY) => {
            HY.n.Rp("CodeEditorGoToLine", {
              path: ql.b,
              line: QY
            })
          }), []);
        (0, lY.useEffect)((() => {
          iQ && EY && sQ(UQ)
        }), [iQ, EY, UQ]);
        const FH = (0, lY.useCallback)((() => {
            var YY, QY;
            Rl();
            const bY = (0, xY.isTouchscreen)() ? "open World Code again" : `press ${null!==(YY=null===(QY=KY.v.OpenCodeEditor)||void 0===QY?void 0:QY[0])&&void 0!==YY?YY:"F8"}`,
              lY = MY ? `\ud83e\udd16 Try out your change, then ${bY} to tell the AI Helper how it went.` : "\ud83e\udd16 Click the code block to try your change, then open it again to tell the AI Helper how it went.";
            HY.n.Rp("chat", {
              content: [{
                str: lY,
                style: {
                  color: hY.C.cyanUiText
                }
              }]
            })
          }), [Rl, MY]),
          xH = (0, lY.useCallback)((YY => {
            const QY = XY,
              bY = RY.current;
            MY || !QY || BY.gameBridge.lookup("codeBlockClickable", QY) ? (0, Bl.h)(YY, {
              submit: () => {
                Rl(), HY.n.Rp("chat", {
                  content: [{
                    str: "\ud83e\udd16 Testing your change. The AI Helper comes back in a moment.",
                    style: {
                      color: hY.C.cyanUiText
                    }
                  }]
                }), !MY && QY && setTimeout((() => {
                  BY.gameBridge.send("clickCodeBlock", QY)
                }), 1e3)
              },
              reopen: () => {
                (0, fb.w)() || (MY ? HY.n.Rp("EditLobbyCode", {
                  pos: QY
                }) : HY.n.Rp("EditCodeBlock", {
                  pos: QY,
                  canChangePos: bY
                }))
              }
            }) : FH()
          }), [Rl, MY, XY, FH]),
          KH = (0, lY.useCallback)((() => {
            uQ(!1)
          }), [uQ]),
          eH = (0, lY.useRef)(Xl);
        eH.current = Xl;
        const DH = (0, lY.useCallback)((function(YY) {
            let QY = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            HY.n.Rp("WorldCodeAiDraft", {
              text: YY,
              send: QY
            }), iY.b || eH.current(), HY.n.Rp("EditLobbyCode", {
              pos: XY
            })
          }), [XY]),
          GH = (0, lY.useCallback)((YY => {
            (!iY.b || YY.codeBlock && !MY) && eH.current(), YY.codeBlock ? HY.n.Rp("EditCodeBlock", {
              pos: [...YY.pos],
              canChangePos: YY.canChangePos
            }) : HY.n.Rp("EditLobbyCode", {
              pos: XY
            })
          }), [XY, MY]);
        (0, vY.e)("WorldCodeAiDraft", (YY => {
          MY && (WQ(YY), uQ(!0))
        }));
        const AH = !!JQ && !!lb && cb.j.includes(lb),
          LH = !!JQ && !!qb && cb.e.includes(qb);
        (0, lY.useEffect)((() => {
          EY && iQ && SQ && !AH && DQ(!1)
        }), [EY, iQ, SQ, AH]);
        const mH = (0, lY.useCallback)((() => {
            uQ(!1), DQ(!1)
          }), [uQ]),
          {
            rZ: PH,
            setWorld: rH,
            toggleWorld: jH
          } = function(YY) {
            let {
              showAi: QY,
              showDocs: bY,
              showChat: HY,
              hideOtherRightPanels: vY
            } = YY;
            const [qY, BY] = (0, lY.useState)("hidden"), VY = (0, lY.useRef)(null), yY = (0, lY.useCallback)((() => {
              VY.current = null, BY((YY => "hidden" === YY ? YY : (0, cQ.d)() ? "hidden" : "shown"))
            }), []);
            (0, lY.useEffect)((() => {
              (QY || bY) && yY()
            }), [QY, bY, yY]), (0, lY.useEffect)((() => {
              HY && yY()
            }), [HY, yY]);
            const pY = "hidden" !== qY && (0, cQ.d)();
            (0, lY.useLayoutEffect)((() => {
              if (pY) {
                const YY = document.activeElement;
                YY instanceof HTMLElement && YY.closest(".cm-content") && (VY.current = YY, YY.blur())
              } else {
                var YY;
                null === (YY = VY.current) || void 0 === YY || YY.focus(), VY.current = null
              }
            }), [pY]);
            const ZY = (0, lY.useCallback)((() => {
              "hidden" === qY ? (BY("shown"), (0, cQ.d)() && vY()) : BY("hidden")
            }), [qY, vY]);
            return {
              rZ: qY,
              setWorld: BY,
              toggleWorld: ZY
            }
          }({
            showAi: iQ,
            showDocs: oQ,
            showChat: GQ,
            hideOtherRightPanels: mH
          }),
          cH = (0, lY.useCallback)((() => {
            rH("hidden")
          }), [rH]),
          hH = (0, lY.useCallback)((() => {
            AQ(!1)
          }), []),
          wH = iQ && null !== TQ && SQ,
          dH = (0, lY.useCallback)((() => {
            WQ(null)
          }), []),
          [gH, zH] = (0, lY.useState)(null);
        (0, vY.e)("WorldCodeAiSelection", (YY => {
          EY && (zH(YY), uQ(!0), DQ(!1))
        }));
        const iH = (0, lY.useCallback)((() => {
          zH(null)
        }), []);
        (0, vY.e)("chat", (YY => {
          let {
            content: QY
          } = YY;
          if (!MY && null === XQ.current) return;
          const bY = Array.isArray(QY) ? QY : [QY],
            lY = bY.some((YY => {
              var QY;
              return (null === YY || void 0 === YY || null === (QY = YY.style) || void 0 === QY ? void 0 : QY.color) === hY.C.redUiText
            })),
            HY = bY.map((YY => {
              var QY;
              const bY = null !== (QY = null === YY || void 0 === YY ? void 0 : YY.str) && void 0 !== QY ? QY : YY;
              return "string" === typeof bY ? bY : ""
            })).join("");
          lY && /world code|error/i.test(HY) && (EQ((YY => [...YY, HY].slice(-10))), NQ((YY => YY + 1)), (0, Bl.c)(HY))
        })), (0, lY.useEffect)((() => {
          if (!EY || !MY || !gl) return;
          let YY = !1;
          return (async (QY, bY) => {
            const lY = await (null === (QY = il.current) || void 0 === QY ? void 0 : QY.tryRestoreHandle());
            !YY && lY && (Dl(!0), null === (bY = il.current) || void 0 === bY || bY.startWhenReady())
          })(), () => {
            YY = !0
          }
        }), [EY, MY, gl]), (0, lY.useEffect)((() => {
          var YY;
          EY || (null === (YY = il.current) || void 0 === YY || YY.stopContinuousSync(), tl(!1), Vb.current && (Vb.current = !1, BY.gameBridge.send("sendChatMessage", {
            vB: "//export",
            channelName: null
          })))
        }), [EY, tl]);
        const uH = (0, lY.useCallback)((async () => {
            if (gl && il.current) try {
              if (!await il.current.linkFolder()) return;
              Dl(!0), await il.current.startWhenReady()
            } catch (YY) {
              console.error("[WorldCodeDirectorySync] Link failed", YY), Wl({
                message: HH("codeEditor:directorySyncError"),
                type: "warning"
              })
            }
          }), [gl, HH]),
          OH = (0, lY.useCallback)((async () => {
            il.current && await il.current.unlinkFolder()
          }), []),
          WH = (0, lY.useCallback)((() => {
            gl ? Fl ? OH() : uH() : gY.NotificationProvider.showAlertPopup({
              title: "codeEditor:directorySyncUnsupported",
              subtitle: "codeEditor:directorySyncUnsupportedBody",
              confirmText: "general:ok",
              middleScreenPopupContainerClassName: sY.c
            })
          }), [gl, Fl, uH, OH]),
          tH = {
            chat: GQ && rQ,
            worldView: "hidden" !== PH,
            docs: oQ,
            ai: wH
          },
          EH = Db(hQ.filter((YY => tH[YY]))),
          UH = YY => EH.includes(YY),
          NH = UH("worldView") && !(MY && iY.b && null !== (0, yl.C)(gQ)),
          IH = YY => tH[YY] && !UH(YY),
          sH = (YY, QY) => () => {
            IH(YY) ? nQ(YY) : QY()
          },
          nH = AH && IH("docs") ? "docs" : LH && IH("ai") && "ai";
        (0, lY.useEffect)((() => {
          nH && nQ(nH)
        }), [nH]);
        const MH = (0, uY.jsx)(bl, {
            shown: PH,
            inView: NH,
            setShown: rH,
            canInsertCode: !!JQ && !sb,
            unlock: MY && iY.b ? fl : Cl
          }),
          aH = (0, uY.jsx)(lY.Suspense, {
            fallback: (0, uY.jsx)("div", {
              className: "DocsPanel",
              children: (0, uY.jsx)(eY.d, {})
            }),
            children: (0, uY.jsx)(Ll, {
              popOutDocs: QH,
              hideDocs: bH,
              tutorialEnabled: !!JQ
            })
          }),
          XH = wH && (0, uY.jsx)(lY.Suspense, {
            fallback: (0, uY.jsx)("div", {
              className: "CodeEditorPanelLoading",
              children: (0, uY.jsx)(eY.d, {})
            }),
            children: (0, uY.jsx)(ml, {
              target: TQ,
              chatKey: `${Kb.gameNameWithVariation}/${Kb.lobbyName}/aiHelper`,
              historyKey: `${Kb.gameNameWithVariation}/${Kb.lobbyName}/${TQ.key}`,
              schematicId: db,
              files: TQ.codeBlock ? CH : mb,
              activePath: TQ.codeBlock ? ql.b : Eb,
              canEdit: !!JQ && (TQ.codeBlock ? !!RY.current : !sb),
              isLoaded: null !== Ab,
              errors: tQ,
              errorCount: UQ,
              applyFiles: TQ.codeBlock ? ZH : pH,
              submit: FH,
              testRun: xH,
              close: KH,
              goToLine: TQ.codeBlock ? oH : BH,
              openWorldCode: TQ.codeBlock ? DH : void 0,
              readWorldCode: TQ.codeBlock ? fH : void 0,
              viewChunk: Pl,
              viewGameState: rl,
              openTarget: JQ ? GH : void 0,
              draft: OQ,
              onDraftUsed: dH,
              selection: gH,
              onSelectionUsed: iH
            }, TQ.key)
          }),
          TH = MY && "hidden" !== PH,
          RH = {
            CodeEditorLight: pQ,
            WorldShown: NH,
            WorldTouchControl: "touchControls" === dQ,
            ButtonsWrapUpright: iY.b
          },
          SH = (0, uY.jsxs)(uY.Fragment, {
            children: [(0, uY.jsx)(rb.g, {
              tooltipInner: HH(kQ ? "codeEditor:exportTooltip" : "codeEditor:exportOwnerOnly"),
              delayShow: kQ ? void 0 : 0,
              hideTooltip: "exportButton" === Yb,
              children: (0, uY.jsx)(jb.k, {
                tutorial: "welcome",
                step: "exportButton",
                text: HH("codeEditor:tutorialExport"),
                enabled: !!JQ,
                children: (0, uY.jsx)(FY.n, {
                  className: "CodeEditorButton",
                  disabled: !kQ,
                  onClick: () => {
                    Sl()
                  },
                  padDestructive: !0,
                  children: HH("codeEditor:exportWorld")
                })
              })
            }), kQ && Date.now() < Date.UTC(2027, 0, 1) && (0, uY.jsx)(ib, {
              onExport: Sl
            }), (0, uY.jsx)(Hl, {
              rZ: PH,
              setWorld: rH,
              toggleWorld: jH,
              aiShown: wH,
              closeAi: KH
            })]
          }),
          JH = JQ && (0, uY.jsx)(rb.g, {
            tooltipInner: HH("codeEditor:helpTooltip"),
            hideTooltip: "helpButton" === Yb,
            children: (0, uY.jsx)(jb.k, {
              tutorial: "welcome",
              step: "helpButton",
              text: HH("codeEditor:tutorialHelpButton"),
              placement: "bottom",
              children: (0, uY.jsx)(FY.e, {
                className: "CodeEditorHelpButton",
                ariaLabel: HH("codeEditor:helpTooltip"),
                onClick: () => {
                  (0, cb.h)("helpButton"), gY.NotificationProvider.showCustomPopup({
                    body: YY => (0, uY.jsx)(hb, {
                      close: YY
                    }),
                    unlockPointerKey: "codeEditorTutorials",
                    middleScreenPopupContainerClassName: sY.c
                  })
                },
                children: (0, uY.jsx)("div", {
                  className: "CodeEditorHelpButtonInner",
                  children: (0, uY.jsx)(wY.e, {
                    name: "circle-question"
                  })
                })
              })
            })
          }),
          kH = (0, uY.jsxs)(uY.Fragment, {
            children: [(0, uY.jsx)(jb.c, {
              tutorial: "welcome",
              step: "codeBlockIntro",
              text: HH("codeEditor:tutorialCodeBlockIntro"),
              enabled: !!JQ && !MY
            }), (0, uY.jsx)(jb.c, {
              tutorial: "welcome",
              step: "worldCodeIntro",
              text: (0, uY.jsxs)(uY.Fragment, {
                children: [(0, uY.jsx)("p", {
                  children: HH("codeEditor:tutorialWorldCodeWelcome")
                }), (0, uY.jsxs)("ul", {
                  className: "TutorialStepList",
                  children: [(0, uY.jsx)("li", {
                    children: HH("codeEditor:tutorialWorldCodeUseSetUp")
                  }), (0, uY.jsx)("li", {
                    children: HH("codeEditor:tutorialWorldCodeUseReact")
                  }), (0, uY.jsx)("li", {
                    children: HH("codeEditor:tutorialWorldCodeUseRun")
                  })]
                })]
              }),
              enabled: !!JQ && MY
            }), (0, uY.jsx)(OY, {
              peers: null !== (QY = null === Ab || void 0 === Ab ? void 0 : Ab.peers) && void 0 !== QY ? QY : []
            }), (0, uY.jsxs)("div", {
              className: GY()("CodeEditorMainArea", {
                WorldCovers: NH && "expanded" === PH,
                WorldCoversWhenNarrow: NH && "shown" === PH
              }),
              children: [(0, uY.jsxs)(Gb, {
                panels: {
                  chat: tH.chat && {
                    content: (0, uY.jsx)(Ub, {
                      inputRef: LQ
                    }),
                    close: hH
                  },
                  worldView: tH.worldView && {
                    content: MH,
                    close: cH
                  },
                  docs: tH.docs && {
                    content: aH,
                    close: AH ? void 0 : bH
                  },
                  ai: tH.ai && {
                    content: XH,
                    close: LH ? void 0 : KH
                  }
                },
                worldExpanded: "expanded" === PH,
                children: [MY && (0, uY.jsx)(nY, {
                  schematics: ub.assets,
                  onManageSchematic: YY => {
                    JQ && gY.NotificationProvider.showCustomPopup({
                      body: QY => (0, uY.jsx)(FQ, {
                        initialPath: YY,
                        onChanged: tb,
                        onClose: QY
                      }),
                      unlockPointerKey: "worldCodeSchematics",
                      middleScreenPopupContainerClassName: sY.c
                    })
                  },
                  files: mb,
                  activePath: Eb,
                  canEdit: !!JQ,
                  directoryLinked: Fl,
                  pluginNames: null !== yH && void 0 !== yH ? yH : wl,
                  activePluginName: sb,
                  activePluginFile: Mb,
                  onSelect: sl,
                  onSelectPlugin: nl,
                  onToggleDirectorySync: WH,
                  onCreate: YY => {
                    ll.current = YY, BY.gameBridge.send("sendCodeCollab", {
                      Vv: PY.b.CreateFile,
                      yv: (0, PY.t)({
                        kind: "lobby",
                        path: Rb.current
                      }),
                      Jv: YY
                    })
                  },
                  onRename: (YY, QY) => {
                    Rb.current === YY && (ol.current = {
                      fromPath: YY,
                      toPath: QY
                    }, Ib(QY)), BY.gameBridge.send("sendCodeCollab", {
                      Vv: PY.b.RenameFile,
                      yv: (0, PY.t)({
                        kind: "lobby",
                        path: Rb.current
                      }),
                      Jv: YY,
                      kv: QY
                    })
                  },
                  onRenameFolder: (YY, QY) => {
                    const [bY] = (0, rY.m)([Rb.current], YY, QY);
                    bY && (ol.current = {
                      fromPath: bY[0],
                      toPath: bY[1]
                    }, Ib(bY[1])), BY.gameBridge.send("sendCodeCollab", {
                      Vv: PY.b.RenameFolder,
                      yv: (0, PY.t)({
                        kind: "lobby",
                        path: Rb.current
                      }),
                      Jv: YY,
                      kv: QY
                    })
                  },
                  onDelete: Il
                }), (0, uY.jsx)(lY.Suspense, {
                  fallback: (0, uY.jsx)("div", {
                    className: "CodeEditorContent",
                    children: (0, uY.jsx)(eY.d, {})
                  }),
                  children: (0, uY.jsx)(Al, {
                    isLobbyCode: MY,
                    code: Ab ? Ab.doc : aY.current,
                    files: MY ? mb : void 0,
                    activePath: MY ? Eb : void 0,
                    pluginName: sb,
                    pluginFile: Mb,
                    pluginSource: sb && Mb ? null === (bY = tY.i[sb]) || void 0 === bY ? void 0 : bY.files[Mb] : void 0,
                    onChange: YH,
                    canEditCode: JQ,
                    setTemporaryMessage: Wl,
                    onEscape: xl,
                    showTooltips: vQ,
                    lightMode: pQ,
                    collabState: Ab,
                    setActiveDocReplacer: VH,
                    showAiHints: SQ && fQ,
                    canAiChangeCode: !!JQ && (MY || !!RY.current),
                    onRemoteDocChange: YY => {
                      var QY;
                      (aY.current = YY, MY) ? (wb((QY => ({
                        ...QY,
                        [Rb.current]: YY
                      }))), null === (QY = il.current) || void 0 === QY || QY.onDocTextChanged(Rb.current, YY)) : aQ(YY)
                    }
                  })
                })]
              }), (0, uY.jsx)("div", {
                className: GY()("CodeEditorMessage", {
                  CodeEditorMessageHidden: !HQ.message,
                  CodeEditorMessageSuccess: "success" === HQ.type
                }),
                children: HQ.message && (0, uY.jsx)(fY.c, {
                  level: 2,
                  className: "CodeEditorMessageText",
                  children: HQ.message
                })
              })]
            }), !MY && JQ && RY.current && (0, uY.jsx)(KQ, {
              length: MQ.length
            }), MY && JQ && !sb && (0, uY.jsx)(KQ, {
              length: null !== (DY = null === (zY = mb[Eb]) || void 0 === zY ? void 0 : zY.length) && void 0 !== DY ? DY : 0,
              worldCodeOtherFilesLength: (0, rY.n)(mb, Eb)
            }), (null === Jb || void 0 === Jb ? void 0 : Jb.fallback) && (0, uY.jsx)(eQ, {
              fallback: Jb.fallback,
              onGoToLine: BH
            }), (0, uY.jsxs)("div", {
              className: "CodeEditorButtons",
              "data-pad-hint-bar-avoid": !0,
              children: [(0, uY.jsx)(rb.g, {
                tooltipInner: HH(pQ ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                placement: "top",
                children: (0, uY.jsx)(FY.e, {
                  className: "CodeEditorButton CodeEditorThemeButton",
                  ariaLabel: HH(pQ ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                  onClick: () => {
                    ZQ(!pQ)
                  },
                  children: (0, uY.jsx)(wY.e, {
                    name: pQ ? "moon" : "sun-bright"
                  })
                })
              }), (0, uY.jsx)(rb.g, {
                tooltipInner: HH(TH ? "codeEditorWorld:submitCodeTooltip" : "codeEditor:submitCodeTooltip"),
                placement: "top",
                children: (0, uY.jsx)(FY.n, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    Rl(TH), TH && nQ("worldView")
                  },
                  padDefaultFocus: !0,
                  children: HH("codeEditor:submitCode")
                })
              }), (0, uY.jsx)(rb.g, {
                tooltipInner: UH("docs") ? HH("codeEditor:hideDocsTooltip") : HH("codeEditor:showDocsTooltip"),
                placement: "top",
                hideTooltip: "docsButton" === lb || "hideDocsButton" === lb,
                children: (0, uY.jsx)(jb.k, {
                  tutorial: bb,
                  step: oQ ? "hideDocsButton" : "docsButton",
                  text: HH(oQ ? "codeEditor:tutorialHideDocs" : "codeEditor:tutorialDocs"),
                  enabled: !!JQ,
                  placement: "top",
                  waitForClick: !0,
                  onPrevious: oQ && "welcome" === bb ? bH : void 0,
                  children: (0, uY.jsx)(FY.G, {
                    className: "CodeEditorButton",
                    onClick: sH("docs", (() => {
                      (0, cb.h)(oQ ? "hideDocsButton" : "docsButton"), DQ(!oQ), uQ(!1)
                    })),
                    children: UH("docs") ? HH("codeEditor:hideDocs") : HH("codeEditor:showDocs")
                  })
                })
              }), SQ && (0, uY.jsx)(jb.k, {
                tutorial: vb,
                step: iQ ? "hideAiHelperButton" : "aiHelperButton",
                text: HH(iQ ? "codeEditorAiTutorial:hideAiHelperButton" : "welcome" === vb ? "codeEditorAiTutorial:welcomeAiHelperButton" : "codeEditorAiTutorial:aiHelperButton"),
                enabled: !!JQ,
                placement: "top",
                waitForClick: !0,
                onPrevious: iQ && "welcome" === vb ? lH : void 0,
                children: (0, uY.jsx)(qH, {
                  className: "CodeEditorButton",
                  onClick: sH("ai", (() => {
                    (0, cb.h)(iQ ? "hideAiHelperButton" : "aiHelperButton"), uQ(!iQ), DQ(!1)
                  })),
                  children: iQ && !IH("ai") ? "Hide AI Helper" : vH ? "Fix error with AI" : "AI Helper"
                })
              }), rQ && (0, uY.jsx)(rb.g, {
                tooltipInner: UH("chat") ? HH("codeEditorChat:hideChatTooltip") : HH("codeEditorChat:showChatTooltip"),
                placement: "top",
                children: (0, uY.jsx)(FY.G, {
                  className: "CodeEditorButton",
                  onClick: sH("chat", (() => {
                    PQ.current = !GQ, AQ(!GQ)
                  })),
                  children: UH("chat") ? HH("codeEditorChat:hideChat") : HH("codeEditorChat:showChat")
                })
              }), (0, uY.jsx)(rb.g, {
                tooltipInner: HH(NH ? "codeEditorWorld:hideWorldTooltip" : "codeEditorWorld:showWorldTooltip"),
                placement: "top",
                children: (0, uY.jsx)(FY.G, {
                  className: "CodeEditorButton CodeEditorWorldButton",
                  onClick: sH("worldView", jH),
                  children: HH(NH ? "codeEditorWorld:hideWorld" : "codeEditorWorld:showWorld")
                })
              }), (0, uY.jsx)(rb.g, {
                tooltipInner: HH("codeEditor:formatCodeTooltip"),
                placement: "top",
                children: (0, uY.jsx)(FY.e, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    HY.n.Rp("FormatCode")
                  },
                  children: HH("codeEditor:formatCode")
                })
              }), (0, uY.jsx)(rb.g, {
                tooltipInner: HH("codeEditor:copyCodeTooltip"),
                placement: "top",
                children: (0, uY.jsx)(FY.e, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    navigator.clipboard.writeText(aY.current).then((() => {
                      Wl({
                        message: "Successfully copied code to clipboard",
                        type: "success"
                      })
                    })).catch((() => {
                      Wl({
                        message: "Failed to copy code to clipboard",
                        type: "warning"
                      })
                    }))
                  },
                  children: HH("codeEditor:copyCode")
                })
              }), (0, uY.jsx)(rb.g, {
                tooltipInner: HH(vQ ? "codeEditor:hideTooltipsTooltip" : "codeEditor:showTooltipsTooltip"),
                placement: "top",
                children: (0, uY.jsx)(FY.e, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    BQ(!vQ)
                  },
                  children: HH(vQ ? "codeEditor:hideTooltips" : "codeEditor:showTooltips")
                })
              }), !MY && (0, uY.jsx)(rb.g, {
                tooltipInner: HH("codeEditor:worldCodeTooltip"),
                placement: "top",
                hideTooltip: "worldCodeButton" === Yb,
                children: (0, uY.jsx)(jb.k, {
                  tutorial: "welcome",
                  step: "worldCodeButton",
                  text: HH("codeEditor:tutorialWorldCodeButton"),
                  enabled: !!JQ,
                  placement: "top",
                  waitForClick: !0,
                  children: (0, uY.jsx)(FY.G, {
                    className: "CodeEditorButton",
                    onClick: () => {
                      "worldCodeButton" === Yb && ((0, cb.h)("worldCodeButton"), Bb.current = !0), iY.b || Xl(), HY.n.Rp("EditLobbyCode", {
                        pos: XY
                      })
                    },
                    children: HH("codeEditor:worldCode")
                  })
                })
              }), (eb || kb || SQ) && (0, uY.jsx)(rb.g, {
                tooltipInner: HH("codeEditor:moreOptionsTooltip"),
                placement: "top",
                children: (0, uY.jsx)(FY.e, {
                  className: "CodeEditorButton CodeEditorMoreButton",
                  onClick: () => {
                    ob(!0)
                  },
                  children: (0, uY.jsx)(wY.e, {
                    name: "ellipsis"
                  })
                })
              })]
            }), Cb && (0, uY.jsx)(dY.d, {
              middleScreenPopupContainerClassName: "CodeEditorMoreOptionsPopup",
              close: () => {
                ob(!1)
              },
              body: (0, uY.jsx)(Pb, {
                engine: kb,
                onSetEngine: kl,
                aiHints: SQ ? {
                  shown: fQ,
                  setShown: CQ
                } : null,
                variation: eb ? {
                  name: pb,
                  setName: Zb,
                  reload: Jl
                } : null
              })
            })]
          });
        return MY && iY.b ? EY && (0, uY.jsxs)(pl.b, {
          className: GY()("CodeEditorBg", RH),
          bleed: !0,
          "data-taps-while-playing": "",
          children: [(0, uY.jsx)(Zl.i, {
            children: (0, uY.jsxs)("div", {
              className: "CodeEditorBarControls",
              children: [SH, JH]
            })
          }), kH]
        }) : (0, uY.jsxs)(CY.c, {
          className: GY()("CodeEditorBg", RH),
          close: Xl,
          escDoesExit: !1,
          show: EY,
          togglePointerLock: !1,
          tapsWhilePlaying: !0,
          globallyUniqueKey: MY ? "LobbyCodeEditor" : "CodeBlockEditor",
          children: [(0, uY.jsx)("div", {
            className: "CodeEditorTitle",
            children: MY ? "World Code" : "Code Block"
          }), (0, uY.jsxs)("div", {
            className: "CodeEditorTopBar",
            children: [(0, uY.jsx)("div", {
              className: "CodeEditorTopLeft",
              children: SH
            }), (0, uY.jsxs)("div", {
              className: "CodeEditorTopRight",
              children: [JH, (0, uY.jsx)(rb.g, {
                tooltipInner: HH("codeEditor:closeTooltip"),
                children: (0, uY.jsx)("div", {
                  className: "CodeEditorCloseButtonClickZone",
                  onClick: () => {
                    Xl()
                  },
                  children: (0, uY.jsx)(FY.j, {
                    className: "CodeEditorCloseButton"
                  })
                })
              })]
            })]
          }), kH]
        })
      }))
  },
  41949: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => ZY,
      d: () => pY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(1900),
      BY = bY(1418);
    const VY = 200,
      yY = 160;

    function pY() {
      return window.matchMedia("(max-width: 900px)").matches
    }

    function ZY(YY) {
      let {
        side: QY,
        defaultSize: bY,
        covers: HY,
        onClose: pY,
        className: ZY,
        children: fY
      } = YY;
      const CY = (0, lY.useRef)(null),
        [oY, FY] = (0, lY.useState)(null),
        [xY, KY] = (0, lY.useState)(bY);
      xY !== bY && (KY(bY), FY(null));
      const eY = (0, lY.useRef)(null),
        DY = "top" === QY || "bottom" === QY,
        GY = YY => DY ? YY.clientY : YY.clientX,
        AY = () => {
          eY.current = null
        };
      return (0, BY.jsxs)("div", {
        ref: CY,
        className: vY()("ResizableSidePanel", QY && `ResizableSidePanel-${QY}`, ZY, {
          Covers: "always" === HY,
          CoversWhenNarrow: "narrow" === HY,
          Dragged: null !== oY
        }),
        style: {
          [DY ? "height" : "width"]: null !== oY && void 0 !== oY ? oY : bY
        },
        children: [fY, QY && (0, BY.jsx)("div", {
          className: "ResizableSidePanelHandle",
          role: "separator",
          "aria-orientation": DY ? "horizontal" : "vertical",
          onPointerDown: YY => {
            if (0 !== YY.button) return;
            YY.preventDefault();
            const QY = CY.current,
              bY = Array.from(QY.parentElement.children).reduce(((YY, bY) => {
                const lY = getComputedStyle(bY);
                if (bY === QY || "0" === lY.flexGrow) return YY;
                const HY = DY ? lY.minHeight : lY.minWidth,
                  vY = parseFloat(HY);
                "auto" === HY || HY.endsWith("px") || console.warn(`ResizableSidePanel: a neighbour's minimum ${HY} isn't a length, so it may be squeezed`);
                const qY = Math.max(yY, vY || 0);
                return YY + Math.max(0, (YY => DY ? YY.clientHeight : YY.clientWidth)(bY) - qY)
              }), 0),
              lY = DY ? QY.offsetHeight : QY.offsetWidth,
              HY = Math.min(VY, lY),
              vY = Math.max(HY, lY + bY);
            eY.current = {
              start: GY(YY),
              startSize: lY,
              minSize: HY,
              maxSize: vY
            }, YY.currentTarget.setPointerCapture(YY.pointerId)
          },
          onPointerMove: YY => {
            const bY = eY.current;
            if (!bY) return;
            const lY = "right" === QY || "bottom" === QY ? bY.start - GY(YY) : GY(YY) - bY.start;
            FY(Math.min(bY.maxSize, Math.max(bY.minSize, bY.startSize + lY)))
          },
          onPointerUp: AY,
          onPointerCancel: AY,
          onLostPointerCapture: AY
        }), pY && (0, BY.jsx)(qY.j, {
          className: "ResizableSidePanelClose",
          onClick: pY
        })]
      })
    }
  },
  41917: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => VY,
      e: () => BY,
      g: () => qY
    });
    var lY = bY(41923),
      HY = bY(41926),
      vY = bY(1418);
    const qY = new lY.e("aiHelperMistralSafetyCheck"),
      BY = new HY.d((() => {
        qY.set(!0)
      }), {
        title: "aiHelperSafetyCheck:title",
        confirmText: "aiHelperSafetyCheck:turnOn",
        notice: async () => {
          const {
            WorldCodeAiMistralNotice: YY
          } = await bY.e(166).then((() => bY(9350)));
          return (0, vY.jsx)(YY, {})
        },
        optOut: {
          cancelText: "aiHelperSafetyCheck:noThanks",
          decline: () => {
            qY.set(!1)
          }
        }
      });
    async function VY() {
      return null !== await qY.refresh() ? qY.get() : null === qY.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await BY.ask(), qY.get())
    }
  },
  41926: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY
    });
    var lY = bY(41890);
    class HY {
      constructor(YY, QY) {
        this.accept = YY, this.popup = QY, this.isAsking = !1, this.closePopup = null
      }
      async ask() {
        if (this.isAsking) return !1;
        this.isAsking = !0;
        try {
          var YY, QY;
          const [{
            NotificationProvider: vY
          }, qY] = await Promise.all([Promise.resolve().then((() => bY(1776))), this.popup.notice()]), BY = vY.showPromptPopup({
            title: this.popup.title,
            subtitle: qY,
            confirmText: this.popup.confirmText,
            cancelText: null !== (YY = null === (QY = this.popup.optOut) || void 0 === QY ? void 0 : QY.cancelText) && void 0 !== YY ? YY : "general:cancel",
            neutral: void 0 !== this.popup.optOut,
            disablePressBackgroundToClose: void 0 !== this.popup.optOut,
            middleScreenPopupContainerClassName: lY.c
          });
          this.closePopup = BY.tearDownNotification;
          const VY = await BY.getResult();
          if (!0 === VY) this.accept();
          else if (!1 === VY) {
            var HY;
            null === (HY = this.popup.optOut) || void 0 === HY || HY.decline()
          }
          return !0 === VY
        } finally {
          this.isAsking = !1, this.closePopup = null
        }
      }
      close() {
        return !!this.closePopup && (this.closePopup(), !0)
      }
    }
  },
  41968: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => HY,
      e: () => lY
    });
    const lY = {
      key: "worldCode",
      label: "World Code",
      codeBlock: !1
    };

    function HY(YY, QY, bY) {
      return {
        key: YY,
        label: `Code block at ${QY.join(", ")}`,
        codeBlock: !0,
        pos: QY,
        canChangePos: bY
      }
    }
  },
  41966: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => lY,
      c: () => vY,
      d: () => qY,
      h: () => HY
    });
    const lY = "code block",
      HY = "World Code/";

    function vY(YY) {
      return YY.trim().toLowerCase().startsWith(HY.toLowerCase())
    }

    function qY(YY) {
      return YY.trim().slice(HY.length).replace(/^\.?\//, "")
    }
  },
  41923: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => VY,
      h: () => pY
    });
    var lY = bY(64),
      HY = bY(18),
      vY = bY(29);
    let qY = null;
    async function BY() {
      var YY, QY;
      return qY ??= Promise.resolve().then((() => bY(1447))).then((YY => YY.userContextManager)), null !== (YY = null === (QY = (await qY).peekCurrentUserContextOwner()) || void 0 === QY ? void 0 : QY.whamm) && void 0 !== YY ? YY : null
    }
    class VY {
      constructor(YY) {
        this.storageKey = YY, this.player = null, this.accountChanges = 0, this.unsaved = new Map, this.listeners = new Set, this.listening = !1, this.subscribe = YY => (this.listen(), this.listeners.add(YY), () => {
          this.listeners.delete(YY)
        })
      }
      get() {
        var YY, QY;
        return null === this.player ? null : null !== (YY = null !== (QY = this.unsaved.get(this.player)) && void 0 !== QY ? QY : this.readAnswers()[this.player]) && void 0 !== YY ? YY : null
      }
      getPlayer() {
        return this.player
      }
      async refresh() {
        this.listen();
        const YY = this.accountChanges,
          QY = await BY().catch((YY => (console.error(`AI Helper: couldn't look up the player for ${this.storageKey}`, YY), null)));
        return null !== QY && QY !== this.player && YY === this.accountChanges && (this.player = QY, this.notify()), this.get()
      }
      set(YY) {
        null !== this.player ? (vY.k.setItem(this.storageKey, {
          ...this.readAnswers(),
          [this.player]: YY
        }) ? this.unsaved.delete(this.player) : this.unsaved.set(this.player, YY), this.notify()) : console.warn(`AI Helper: ${this.storageKey} answered before the player was known`)
      }
      readAnswers() {
        const YY = vY.k.getItem(this.storageKey);
        return null !== YY && "object" === typeof YY ? YY : {}
      }
      listen() {
        this.listening || (this.listening = !0, window.addEventListener("storage", (() => {
          this.notify()
        })), HY.n.subscribe("userContextUpdated", (() => {
          this.accountChanges++, null !== this.player && (this.player = null, this.notify()), this.refresh()
        })))
      }
      notify() {
        for (const YY of this.listeners) YY()
      }
    }

    function yY(YY) {
      return {
        answer: YY.get(),
        hasPlayer: null !== YY.getPlayer()
      }
    }

    function pY(YY) {
      const [QY, bY] = (0, lY.useState)((() => yY(YY)));
      return (0, lY.useEffect)((() => {
        const QY = YY.subscribe((() => {
          bY(yY(YY))
        }));
        return YY.refresh(), QY
      }), [YY]), QY
    }
  },
  41933: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => qY,
      g: () => yY,
      k: () => pY,
      m: () => VY,
      o: () => ZY
    });
    var lY = bY(64),
      HY = bY(29),
      vY = bY(105);
    class qY {
      constructor(YY, QY, bY) {
        let lY = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this.storageKey = YY, this.defaultValue = QY, this.parse = bY, this.canChange = lY, this.value = null, this.listeners = new Set, this.get = () => {
          if (!this.canChange) return this.defaultValue;
          var YY;
          null === this.value && (this.value = null !== (YY = this.parse(HY.k.getItem(this.storageKey))) && void 0 !== YY ? YY : this.defaultValue);
          return this.value
        }, this.set = YY => {
          this.value = YY, HY.k.setItem(this.storageKey, YY);
          for (const QY of this.listeners) QY(YY)
        }
      }
      subscribe(YY) {
        return this.listeners.add(YY), () => {
          this.listeners.delete(YY)
        }
      }
    }

    function BY(YY) {
      return "boolean" === typeof YY ? YY : null
    }
    const VY = new qY("codeEditorLightMode", !1, BY),
      yY = new qY("codeEditorAiHints", !0, BY),
      pY = new qY("codeEditorAiKeySafetyCheck", !0, BY, vY.featureFlags.isOwnTopLevelSite);

    function ZY(YY) {
      const [QY, bY] = (0, lY.useState)(YY.get);
      return (0, lY.useEffect)((() => {
        const QY = YY.subscribe(bY);
        return bY(YY.get()), QY
      }), [YY]), [QY, YY.set]
    }
  },
  41890: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => lY
    });
    const lY = "CodeEditorPopup"
  },
  41940: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => yY,
      d: () => VY
    });
    var lY = bY(1776),
      HY = bY(41917),
      vY = bY(41933),
      qY = bY(41890);

    function BY(YY, QY, bY) {
      YY ? bY(!0) : lY.NotificationProvider.showPromptPopup({
        title: QY,
        confirmText: "general:yes",
        destructive: !0,
        cancelText: "general:no",
        middleScreenPopupContainerClassName: qY.c
      }).getResult().then((YY => {
        !0 === YY && bY(!1)
      }))
    }

    function VY(YY) {
      BY(YY, "aiHelperSafetyCheck:offWarning", (YY => {
        HY.g.set(YY)
      }))
    }

    function yY(YY) {
      BY(YY, "codeEditorAiKeySafetyCheck:offWarning", vY.k.set)
    }
  },
  41912: (YY, QY, bY) => {
    bY.d(QY, {
      A: () => hY,
      C: () => jY,
      F: () => fY,
      I: () => zY,
      K: () => PY,
      N: () => rY,
      O: () => gY,
      c: () => oY,
      f: () => VY,
      g: () => FY,
      j: () => cY,
      n: () => BY,
      r: () => pY,
      t: () => CY,
      v: () => xY,
      x: () => GY
    });
    var lY = bY(4151),
      HY = bY(41907);
    const vY = "bloxd-world-code-directory-sync",
      qY = "handles",
      BY = "[INVALID SCHEMATIC PLACEHOLDER]";

    function VY(YY, QY) {
      return `${YY}::${QY}`
    }
    const yY = new Set(["node_modules", ".git"]);

    function pY() {
      return "undefined" !== typeof window && "function" === typeof window.showDirectoryPicker
    }

    function ZY() {
      return new Promise(((YY, QY) => {
        const bY = indexedDB.open(vY, 1);
        bY.onupgradeneeded = () => {
          const YY = bY.result;
          YY.objectStoreNames.contains(qY) || YY.createObjectStore(qY)
        }, bY.onsuccess = () => {
          YY(bY.result)
        }, bY.onerror = () => {
          var YY;
          QY(null !== (YY = bY.error) && void 0 !== YY ? YY : new Error("Failed to open directory sync IndexedDB"))
        }
      }))
    }
    async function fY(YY, QY) {
      const bY = await ZY();
      try {
        await new Promise(((lY, HY) => {
          const vY = bY.transaction(qY, "readwrite");
          vY.objectStore(qY).put(QY, YY), vY.oncomplete = () => {
            lY()
          }, vY.onerror = () => {
            var YY;
            HY(null !== (YY = vY.error) && void 0 !== YY ? YY : new Error("Failed to store directory handle"))
          }
        }))
      } finally {
        bY.close()
      }
    }
    async function CY(YY) {
      const QY = await ZY();
      try {
        return await new Promise(((bY, lY) => {
          const HY = QY.transaction(qY, "readonly").objectStore(qY).get(YY);
          HY.onsuccess = () => {
            var YY;
            bY(null !== (YY = HY.result) && void 0 !== YY ? YY : null)
          }, HY.onerror = () => {
            var YY;
            lY(null !== (YY = HY.error) && void 0 !== YY ? YY : new Error("Failed to load directory handle"))
          }
        }))
      } finally {
        QY.close()
      }
    }
    async function oY(YY) {
      const QY = await ZY();
      try {
        await new Promise(((bY, lY) => {
          const HY = QY.transaction(qY, "readwrite");
          HY.objectStore(qY).delete(YY), HY.oncomplete = () => {
            bY()
          }, HY.onerror = () => {
            var YY;
            lY(null !== (YY = HY.error) && void 0 !== YY ? YY : new Error("Failed to clear directory handle"))
          }
        }))
      } finally {
        QY.close()
      }
    }
    async function FY(YY) {
      const QY = {
        mode: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "readwrite"
      };
      return "granted" === await YY.queryPermission(QY) || "granted" === await YY.requestPermission(QY)
    }
    async function xY(YY) {
      if (!pY()) return null;
      try {
        const QY = await window.showDirectoryPicker({
          mode: "readwrite"
        });
        return await fY(YY, QY), QY
      } catch (QY) {
        if (function(YY) {
            return YY instanceof DOMException && "AbortError" === YY.name
          }(QY)) return null;
        throw QY
      }
    }

    function KY(YY) {
      return YY.startsWith(".") || yY.has(YY)
    }

    function eY(YY) {
      if (!YY) return !0;
      const QY = YY.split("/");
      for (const bY of QY)
        if ("" === bY || "." === bY || ".." === bY) return !1;
      return !0
    }
    async function DY(YY, QY, bY) {
      for await (const [vY, qY] of YY.entries()) {
        if ("directory" === qY.kind) {
          if (KY(vY)) continue;
          const YY = QY ? `${QY}/${vY}` : vY;
          if (!eY(YY)) continue;
          await DY(qY, YY, bY);
          continue
        }
        const YY = QY ? `${QY}/${vY}` : vY;
        if (!(0, lY.o)(YY) && !(0, HY.c)(YY)) continue;
        const BY = await qY.getFile();
        bY[YY] = (0, HY.c)(YY) ? await wY(BY) : await BY.text()
      }
    }
    async function GY(YY) {
      const QY = {};
      return await DY(YY, "", QY), QY
    }

    function AY(YY) {
      return !(!YY || YY !== YY.trim() || YY.startsWith("/") || YY.includes("\\") || YY.includes("\0")) && eY(YY)
    }
    async function LY(YY, QY, bY) {
      const lY = QY.split("/"),
        HY = lY[lY.length - 1];
      let vY = YY;
      for (let qY = 0; qY < lY.length - 1; qY++) vY = await vY.getDirectoryHandle(lY[qY], {
        create: bY
      });
      return {
        dir: vY,
        fileName: HY
      }
    }
    async function mY(YY, QY, bY) {
      if (!AY(QY)) throw new Error(`Refusing to write unsafe path: ${QY}`);
      const {
        dir: lY,
        fileName: HY
      } = await LY(YY, QY, !0), vY = await lY.getFileHandle(HY, {
        create: !0
      }), qY = await vY.createWritable();
      await qY.write(bY), await qY.close()
    }
    async function PY(YY, QY, bY) {
      const lY = await async function(YY, QY) {
        if (!AY(QY)) return null;
        try {
          const {
            dir: bY,
            fileName: lY
          } = await LY(YY, QY, !1), HY = await bY.getFileHandle(lY), vY = await HY.getFile();
          return await vY.text()
        } catch (bY) {
          if (bY instanceof DOMException && ("NotFoundError" === bY.name || "NotAllowedError" === bY.name)) return null;
          throw bY
        }
      }(YY, QY);
      lY !== bY && await mY(YY, QY, bY)
    }
    async function rY(YY, QY, bY) {
      if (!(0, lY.o)(QY) && !(0, HY.c)(QY)) throw new Error(`Refusing to write non-allowlisted path: ${QY}`);
      if ((0, HY.c)(QY)) {
        if (await dY(YY, QY) === BY) throw new Error(`Move the binary schematic ${QY} outside the linked folder before syncing its placeholder`)
      }
      await mY(YY, QY, bY)
    }
    async function jY(YY, QY) {
      if (!AY(QY)) throw new Error(`Refusing to remove unsafe path: ${QY}`);
      try {
        const {
          dir: bY,
          fileName: lY
        } = await LY(YY, QY, !1);
        await bY.removeEntry(lY)
      } catch (bY) {
        if (bY instanceof DOMException && ("NotFoundError" === bY.name || "NotAllowedError" === bY.name)) return;
        throw bY
      }
    }
    async function cY(YY, QY) {
      if (!AY(QY)) return null;
      try {
        const bY = QY.split("/");
        let lY = YY;
        for (const YY of bY) lY = await lY.getDirectoryHandle(YY);
        return lY
      } catch (bY) {
        if (bY instanceof DOMException && ("NotFoundError" === bY.name || "NotAllowedError" === bY.name)) return null;
        throw bY
      }
    }
    async function hY(YY, QY) {
      if ((0, lY.o)(QY) || (0, HY.c)(QY)) {
        if ((0, HY.c)(QY)) {
          if (await dY(YY, QY) === BY) throw new Error(`Refusing to remove a binary schematic: ${QY}`)
        }
        await jY(YY, QY)
      }
    }
    async function wY(YY) {
      if (YY.size > 64) return BY;
      const QY = await YY.text();
      return Array.from(QY).some((YY => {
        const QY = YY.charCodeAt(0);
        return QY < 9 || QY > 13 && QY < 32 || 65533 === QY
      })) ? BY : QY
    }
    async function dY(YY, QY) {
      try {
        const {
          dir: bY,
          fileName: lY
        } = await LY(YY, QY, !1);
        return await wY(await (await bY.getFileHandle(lY)).getFile())
      } catch (bY) {
        if (bY instanceof DOMException && "NotFoundError" === bY.name) return null;
        throw bY
      }
    }
    async function gY(YY, QY) {
      const bY = await GY(YY);
      for (const lY of Object.keys(bY)) lY in QY || (0, HY.c)(lY) || await hY(YY, lY);
      for (const [vY, qY] of Object.entries(QY))((0, lY.o)(vY) || (0, HY.c)(vY)) && await rY(YY, vY, qY)
    }

    function zY(YY, QY) {
      var bY, lY;
      let HY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const vY = null !== (bY = HY.debounceMs) && void 0 !== bY ? bY : 300,
        qY = null !== (lY = HY.pollMs) && void 0 !== lY ? lY : 1e3;
      let BY = !1,
        VY = null,
        yY = null,
        pY = null;
      const ZY = () => {
          BY || (VY && clearTimeout(VY), VY = setTimeout((() => {
            VY = null, fY()
          }), vY))
        },
        fY = async () => {
          if (!BY) try {
            if (!await FY(YY, "readwrite")) return;
            const bY = await GY(YY);
            BY || QY(bY)
          } catch (bY) {
            console.error("[WorldCodeDirectorySync] Failed to read watched directory", bY)
          }
        };
      fY();
      const CY = window.FileSystemObserver;
      if (CY) try {
        pY = new CY((() => {
          ZY()
        })), pY.observe(YY, {
          recursive: !0
        })
      } catch (oY) {
        console.warn("[WorldCodeDirectorySync] FileSystemObserver unavailable, falling back to polling", oY), pY = null
      }
      return pY || (yY = setInterval((() => {
        ZY()
      }), qY)), () => {
        BY = !0, VY && clearTimeout(VY), yY && clearInterval(yY), pY && pY.disconnect()
      }
    }
  },
  41535: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => KY
    });
    var lY = bY(1587),
      HY = bY(64),
      vY = bY(84),
      qY = bY(1517),
      BY = bY(1391),
      VY = bY.n(BY),
      yY = bY(2297),
      pY = bY(1813),
      ZY = bY(1598),
      fY = bY(1932),
      CY = bY(2193),
      oY = bY(1929),
      FY = bY(1418);
    const xY = 14;

    function KY(YY) {
      let {
        className: QY,
        triggerElementRef: bY,
        options: BY
      } = YY;
      const {
        t: KY
      } = (0, qY.B)(), [eY, DY] = (0, HY.useState)(!1), [GY, AY] = (0, HY.useState)({
        x: 0,
        y: 0
      }), LY = (0, HY.useRef)(null);
      (0, HY.useEffect)((() => {
        let YY = null;
        const QY = QY => {
            YY = {
              x: QY.clientX,
              y: QY.clientY
            }
          },
          lY = QY => {
            if (null === YY || !(0, oY.e)(YY, QY)) return;
            YY = null;
            const bY = xY * (0, yY.getRemInPx)();
            AY({
              x: Math.min(QY.clientX, window.innerWidth - bY - 5),
              y: QY.clientY
            }), DY((YY => !YY))
          },
          HY = YY => {
            var QY;
            null !== (QY = LY.current) && void 0 !== QY && QY.contains(YY.relatedTarget) || DY(!1)
          },
          vY = bY.current;
        return vY.addEventListener("pointerdown", QY), vY.addEventListener("pointerup", lY), vY.addEventListener("mouseleave", HY), () => {
          vY.removeEventListener("pointerdown", QY), vY.removeEventListener("pointerup", lY), vY.removeEventListener("mouseleave", HY)
        }
      }), [bY]), (0, HY.useEffect)((() => {
        if (eY) return (0, CY.b)("pointerdown", (YY => {
          !LY.current || LY.current.contains(YY.target) || bY.current.contains(YY.target) || DY(!1)
        }))
      }), [eY, bY]), (0, HY.useLayoutEffect)((() => {
        if (!eY || !LY.current) return;
        const YY = LY.current.getBoundingClientRect().height,
          QY = Math.max(5, window.innerHeight - YY - 5);
        GY.y > QY && AY({
          x: GY.x,
          y: QY
        })
      }), [eY, GY]), (0, ZY.s)("popup", LY, (() => {
        DY(!1)
      }), eY);
      const mY = BY.filter((YY => !1 !== YY.show));
      return eY && 0 !== mY.length ? (0, vY.createPortal)((0, FY.jsx)(lY.c, {
        level: 3,
        surface: "raised",
        ref: LY,
        className: VY()("FloatingActions", {
          [QY]: QY
        }),
        style: {
          width: `${xY}rem`,
          top: GY.y,
          left: GY.x
        },
        children: mY.map((YY => {
          let {
            icon: QY,
            text: bY,
            onPointerDown: lY,
            analyticsClick: HY
          } = YY;
          return (0, FY.jsxs)("div", {
            className: "FloatingAction",
            "data-pad-focusable": !0,
            onPointerUp: YY => {
              void 0 !== HY && (0, fY.reportAnalyticsClick)(HY), lY(YY), DY(!1), YY.stopPropagation()
            },
            children: [(0, FY.jsx)(pY.e, {
              name: QY
            }), (0, FY.jsx)("div", {
              children: KY(bY)
            })]
          }, bY)
        }))
      }), function() {
        var YY;
        return null !== (YY = document.querySelector(".WholeAppWrapperInner")) && void 0 !== YY ? YY : document.body
      }()) : null
    }
  },
  41537: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => ZY
    });
    var lY = bY(2569),
      HY = bY(4186),
      vY = bY(41540),
      qY = bY(41543);
    const BY = {
      kick: "lobbyManageEntry:kicked",
      ban: "lobbyManageEntry:banned",
      unban: "lobbyManageEntry:unbanned"
    };

    function VY(YY, QY) {
      return async () => function(YY, QY, bY) {
        return null === QY ? {
          message: {
            key: "lobbyManageEntry:noAnswer"
          },
          next: null
        } : QY.ok ? {
          message: {
            key: BY[YY.type]
          },
          next: bY
        } : {
          message: {
            fromServer: QY.message
          },
          next: null
        }
      }(YY, await (0, vY.g)(YY), QY())
    }

    function yY(YY) {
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
        run: VY({
          type: "ban",
          name: YY
        }, (() => function(YY) {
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
            run: VY({
              type: "unban",
              name: YY
            }, (() => null))
          }
        }(YY)))
      }
    }

    function pY(YY, QY) {
      if (null === YY) return [];
      const bY = [],
        lY = function(YY, QY) {
          var bY, lY;
          return null !== (bY = null !== (lY = YY.here.find((YY => YY.name === QY))) && void 0 !== lY ? lY : YY.away.find((YY => YY.name === QY))) && void 0 !== bY ? bY : null
        }(YY, QY);
      var vY, BY;
      null !== lY && void 0 !== lY && lY.can.kick && bY.push((vY = QY, BY = lY.can.ban, {
        kind: "act",
        icon: "person-falling-burst",
        text: "lobbyManageEntry:kick",
        destructive: !1,
        confirm: null,
        analyticsClick: {
          id: "lobby_manage.kick",
          value: "profile_card"
        },
        run: VY({
          type: "kick",
          name: vY
        }, (() => BY ? yY(vY) : null))
      })), null !== lY && void 0 !== lY && lY.can.ban && bY.push(yY(QY));
      const pY = null !== lY && (0, qY.l)(lY).length > 0;
      let ZY = "lobbyManageEntry:manageLobby";
      return pY && (ZY = "none" === lY.role ? "lobbyManageEntry:giveRole" : "lobbyManageEntry:changeRole"), bY.push({
        kind: "leave",
        icon: "users-gear",
        text: ZY,
        destructive: !1,
        onClick: () => {
          (0, HY.g)({
            page: "players",
            focusName: QY,
            source: pY ? "profile_card_role" : "profile_card"
          })
        }
      }), bY
    }

    function ZY(YY) {
      var QY;
      return pY(null !== (QY = lY.c.get("lobbyManage")) && void 0 !== QY ? QY : null, YY)
    }
  },
  37793: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => fY,
      e: () => oY
    });
    var lY = bY(64),
      HY = bY(1776),
      vY = bY(1517),
      qY = bY(1914),
      BY = bY(6173),
      VY = bY(7588),
      yY = bY(1587),
      pY = bY(1621),
      ZY = bY(1418);

    function fY(YY) {
      let {
        loading: QY,
        schematics: bY,
        onSchematicPicked: lY,
        selectedSchematicIdList: HY = [],
        disableAutoExport: VY
      } = YY;
      const {
        t: yY
      } = (0, vY.B)();
      return (0, ZY.jsxs)("div", {
        className: "SchematicList",
        children: [QY && (0, ZY.jsx)(qY.d, {}), !QY && 0 === bY.length && (0, ZY.jsx)("div", {
          className: "NoSchematicsText",
          children: yY("worldBuilder:noSavedSchematic")
        }), !QY && bY.map((YY => (0, ZY.jsx)(BY.f, {
          source: {
            type: "schematic",
            schematic: YY
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            lY(YY)
          },
          isSelected: HY.includes(YY.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: YY.isAutoExported && VY,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, YY.schematicId)))]
      })
    }

    function CY(YY) {
      let {
        ownedSchematics: QY,
        currentWorldSchematicId: bY,
        onClose: HY
      } = YY;
      const {
        t: qY
      } = (0, vY.B)(), [BY, CY] = (0, lY.useState)(null);
      return (0, ZY.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === BY && (0, ZY.jsxs)(ZY.Fragment, {
          children: [(0, ZY.jsx)(pY.e, {
            role: "heading",
            "aria-level": 1,
            children: qY("worldBuilder:schematicList")
          }), (0, ZY.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, ZY.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: qY("worldBuilder:clickSchematicForOptions")
            }), (0, ZY.jsx)(yY.c, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, ZY.jsx)(fY, {
                loading: !1,
                schematics: QY,
                onSchematicPicked: YY => {
                  CY(YY)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== BY && (0, ZY.jsx)(VY.j, {
          schematic: BY,
          inSourceWorld: BY.schematicId === bY,
          onSchematicUpdate: YY => {
            CY(YY)
          },
          onClose: () => {
            CY(null), HY()
          }
        })]
      })
    }

    function oY(YY) {
      let {
        ownedSchematics: QY,
        currentWorldSchematicId: bY,
        onClose: lY
      } = YY;
      HY.NotificationProvider.showCustomPopup({
        body: YY => (0, ZY.jsx)(CY, {
          ownedSchematics: QY,
          currentWorldSchematicId: bY,
          onClose: YY
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: lY,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  37987: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => PY,
      g: () => LY,
      k: () => mY,
      m: () => oY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(64),
      qY = bY(84),
      BY = bY(1794),
      VY = bY(1900),
      yY = bY(1792),
      pY = bY(1598),
      ZY = bY(1517),
      fY = bY(37989),
      CY = bY(1418);

    function oY(YY) {
      const [QY, bY] = (0, vY.useState)((() => (0, fY.o)(YY)));
      return (0, vY.useEffect)((() => (bY((0, fY.o)(YY)), (0, fY.L)((() => {
        bY((0, fY.o)(YY))
      })))), [YY]), QY
    }

    function FY(YY, QY) {
      "function" === typeof YY ? YY(QY) : YY && (YY.current = QY)
    }

    function xY(YY) {
      let {
        tutorial: QY,
        step: bY,
        enabled: lY = !0
      } = YY;
      const HY = oY(QY);
      return lY && HY === bY
    }

    function KY(YY, QY) {
      const bY = (0, fY.s)(YY),
        lY = bY.indexOf(QY);
      return !bY.slice(lY + 1).some((QY => (0, fY.y)(YY, QY)))
    }

    function eY(YY, QY, bY, lY) {
      let {
        tutorial: HY,
        step: vY,
        waitForClick: qY = !1,
        onPrevious: BY
      } = YY;
      const VY = QY && (0, fY.x)(HY, vY),
        yY = QY && !KY(HY, vY),
        ZY = qY ? lY : bY;
      let CY = null;
      VY ? CY = () => {
        null === BY || void 0 === BY || BY(), (0, fY.v)(HY, vY)
      } : yY && (CY = () => {
        (0, fY.k)(HY)
      }), (0, pY.s)("popup", null !== ZY && void 0 !== ZY ? ZY : bY, CY, QY && null !== ZY, null, VY ? void 0 : "controller:menusSkipTutorial")
    }

    function DY(YY) {
      let {
        tutorial: QY,
        step: bY,
        text: lY,
        waitForClick: HY = !1,
        onPrevious: vY
      } = YY;
      const {
        t: qY
      } = (0, ZY.B)(), BY = KY(QY, bY);
      return (0, CY.jsxs)(CY.Fragment, {
        children: [(0, CY.jsx)("div", {
          className: "TutorialStepText",
          children: lY
        }), (0, CY.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, fY.x)(QY, bY) && (0, CY.jsx)(VY.g, {
            className: "TutorialStepButton",
            onClick: () => {
              null === vY || void 0 === vY || vY(), (0, fY.v)(QY, bY)
            },
            children: qY("tutorial:back")
          }), !HY && (0, CY.jsx)(VY.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, fY.h)(bY)
            },
            padDefaultFocus: !0,
            children: qY(BY ? "tutorial:done" : "tutorial:next")
          }), !BY && (0, CY.jsx)(VY.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, fY.k)(QY)
            },
            children: qY("tutorial:skip")
          })]
        })]
      })
    }
    const GY = 6;

    function AY(YY) {
      let {
        rect: QY,
        margin: bY
      } = YY;
      const lY = Math.max(0, QY.top - bY),
        HY = QY.bottom + bY,
        vY = Math.max(0, QY.left - bY),
        qY = QY.right + bY;
      return (0, CY.jsxs)(CY.Fragment, {
        children: [(0, CY.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: lY
          }
        }), (0, CY.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: HY,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, CY.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: lY,
            left: 0,
            width: vY,
            height: HY - lY
          }
        }), (0, CY.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: lY,
            left: qY,
            right: 0,
            height: HY - lY
          }
        })]
      })
    }

    function LY(YY) {
      let {
        target: QY,
        placement: bY,
        boxRef: lY,
        className: VY,
        spotlight: pY = !0,
        spotlightMargin: ZY = GY,
        children: fY
      } = YY;
      const {
        getArrowProps: oY,
        getTooltipProps: FY,
        setTooltipRef: xY,
        setTriggerRef: KY,
        update: eY
      } = (0, BY.e)({
        placement: bY,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, ZY]
      });
      (0, vY.useLayoutEffect)((() => {
        KY(QY)
      }), [QY, KY]);
      const DY = function(YY, QY) {
        const [bY, lY] = (0, vY.useState)(null);
        return (0, vY.useEffect)((() => {
          if (!QY || !YY) return void lY(null);
          let bY = 0,
            HY = null;
          const vY = () => {
            const QY = YY.getBoundingClientRect();
            HY && QY.left === HY.left && QY.top === HY.top && QY.width === HY.width && QY.height === HY.height || (HY = QY, lY(QY)), bY = requestAnimationFrame(vY)
          };
          return vY(), () => {
            cancelAnimationFrame(bY)
          }
        }), [YY, QY]), bY
      }(QY, pY);
      (0, vY.useEffect)((() => {
        null === eY || void 0 === eY || eY()
      }), [DY, eY]), (0, vY.useEffect)((() => {
        if (pY || !QY || !eY) return;
        const YY = new ResizeObserver((() => {
          eY()
        }));
        return YY.observe(QY), QY.parentElement && YY.observe(QY.parentElement), () => {
          YY.disconnect()
        }
      }), [QY, pY, eY]), (0, vY.useEffect)((() => {
        pY && (null === QY || void 0 === QY || QY.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [QY, pY]);
      const LY = (0, vY.useCallback)((YY => {
        xY(YY), lY && (lY.current = YY)
      }), [xY, lY]);
      return (0, qY.createPortal)((0, CY.jsxs)(CY.Fragment, {
        children: [DY && (0, CY.jsx)(AY, {
          rect: DY,
          margin: ZY
        }), (0, CY.jsxs)("div", {
          ref: LY,
          ...FY({
            className: HY()("tooltip-container SmallTextLight TutorialStep", VY)
          }),
          children: [fY, (0, CY.jsx)("div", {
            ...oY({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, yY.j)())
    }
    const mY = (0, vY.forwardRef)((function(YY, QY) {
      let {
        placement: bY = "right",
        children: lY,
        ...HY
      } = YY;
      const qY = xY(HY),
        BY = (0, vY.useRef)(null),
        VY = (0, vY.useRef)(null);
      eY(HY, qY, BY, VY);
      const [yY, pY] = (0, vY.useState)(null), ZY = lY.ref, fY = (0, vY.useCallback)((YY => {
        VY.current = YY, pY(YY), FY(QY, YY), FY(ZY, YY)
      }), [QY, ZY]);
      return (0, CY.jsxs)(CY.Fragment, {
        children: [(0, vY.cloneElement)(lY, {
          ref: fY
        }), qY && (0, CY.jsx)(LY, {
          target: yY,
          placement: bY,
          boxRef: BY,
          children: (0, CY.jsx)(DY, {
            ...HY
          })
        })]
      })
    }));

    function PY(YY) {
      const QY = xY(YY),
        bY = (0, vY.useRef)(null);
      return eY(YY, QY, bY, null), QY ? (0, qY.createPortal)((0, CY.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, CY.jsx)("div", {
          ref: bY,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, CY.jsx)(DY, {
            ...YY
          })
        })
      }), (0, yY.j)()) : null
    }
  },
  41963: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => vY
    });
    var lY = bY(16),
      HY = bY(1760);

    function vY() {
      const {
        clientEscMenuOptions: YY
      } = (0, lY.o)(["clientEscMenuOptions"]);
      return (0, HY.x)() && YY.showChat
    }
  },
  37989: (YY, QY, bY) => {
    bY.d(QY, {
      C: () => OY,
      F: () => WY,
      H: () => iY,
      L: () => tY,
      e: () => VY,
      h: () => hY,
      j: () => BY,
      k: () => zY,
      o: () => jY,
      s: () => LY,
      v: () => gY,
      x: () => dY,
      y: () => rY,
      z: () => uY
    });
    var lY = bY(29);
    const HY = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      vY = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      qY = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      BY = vY.filter((YY => "docsButton" !== YY)),
      VY = qY.filter((YY => "aiHelperButton" !== YY)),
      yY = "codeEditorTutorials",
      pY = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      ZY = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let fY = null,
      CY = null;
    const oY = new Set,
      FY = new Set;
    let xY = null;
    const KY = new Set,
      eY = new Set;

    function DY() {
      eY.forEach((YY => {
        YY()
      }))
    }

    function GY() {
      if (!fY) {
        const YY = lY.k.getItem(yY);
        fY = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof YY && null !== YY ? YY : {}
        }
      }
      return fY
    }

    function AY(YY) {
      const QY = GY();
      QY[YY] || (fY = {
        ...QY,
        [YY]: !0
      }, lY.k.setItem(yY, fY))
    }

    function LY(YY) {
      return "docsOverview" === YY ? vY : "aiHelperOverview" === YY ? qY : CY ? HY[CY] : []
    }

    function mY(YY) {
      return ("worldCodeButton" !== YY || !GY().worldCodeIntroShown) && !KY.has(YY)
    }

    function PY(YY) {
      var QY;
      return (null === (QY = xY) || void 0 === QY ? void 0 : QY.name) === YY ? xY.stepsDone : oY
    }

    function rY(YY, QY) {
      if (! function(YY) {
          return xY ? xY.name === YY : "welcome" === YY
        }(YY) || !mY(QY) || PY(YY).has(QY)) return !1;
      if (xY) return !0;
      const bY = pY[QY];
      return bY ? !GY()[bY] || FY.has(QY) : !GY()[ZY[YY]]
    }

    function jY(YY) {
      var QY;
      return null !== (QY = LY(YY).find((QY => rY(YY, QY)))) && void 0 !== QY ? QY : null
    }

    function cY(YY) {
      var QY;
      AY(ZY[YY]), (null === (QY = xY) || void 0 === QY ? void 0 : QY.name) === YY && (xY = null)
    }

    function hY(YY) {
      const QY = (xY ? [xY.name] : ["welcome", "docsOverview"]).find((QY => jY(QY) === YY));
      if (!QY) return;
      PY(QY).add(YY);
      const bY = pY[YY];
      bY && (AY(bY), xY || FY.add(YY)), null === jY(QY) && cY(QY), DY()
    }

    function wY(YY, QY) {
      const bY = LY(YY),
        lY = PY(YY);
      for (let HY = bY.indexOf(QY) - 1; HY >= 0; HY--)
        if (lY.has(bY[HY]) && mY(bY[HY])) return bY[HY];
      return null
    }

    function dY(YY, QY) {
      return null !== wY(YY, QY)
    }

    function gY(YY, QY) {
      const bY = wY(YY, QY);
      bY && (PY(YY).delete(bY), DY())
    }

    function zY(YY) {
      cY(YY), "welcome" === YY && LY("welcome").forEach((YY => {
        const QY = pY[YY];
        QY && AY(QY)
      })), DY()
    }

    function iY(YY) {
      xY = {
        name: YY,
        stepsDone: new Set
      }, DY()
    }

    function uY() {
      (xY || 0 !== oY.size || 0 !== FY.size) && (xY = null, oY.clear(), FY.clear(), DY())
    }

    function OY(YY, QY) {
      const bY = QY ? YY : CY === YY ? null : CY;
      bY !== CY && (CY = bY, DY())
    }

    function WY(YY, QY) {
      KY.has(YY) === QY && (QY ? KY.delete(YY) : KY.add(YY), DY())
    }

    function tY(YY) {
      return eY.add(YY), () => {
        eY.delete(YY)
      }
    }
  },
  40946: (YY, QY, bY) => {
    bY.d(QY, {
      D: () => KY,
      E: () => eY,
      H: () => AY,
      b: () => HY,
      c: () => oY,
      e: () => qY,
      f: () => FY,
      j: () => GY,
      n: () => fY,
      p: () => LY,
      q: () => vY,
      u: () => pY,
      w: () => ZY,
      z: () => DY
    });
    var lY = bY(2494);
    const HY = [{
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

    function vY(YY) {
      return (0, lY.o)(YY.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function qY(YY, QY) {
      const {
        numLines: bY,
        charsPerLine: lY
      } = HY[QY];
      return mY(YY, bY, lY, !1)
    }
    const BY = 7 / 8,
      VY = .25,
      yY = 8;

    function pY(YY, QY) {
      return {
        width: Math.min(YY, yY) - 2 * VY,
        height: Math.min(QY, yY) - 2 * VY
      }
    }

    function ZY(YY, QY, bY) {
      const lY = pY(YY, QY),
        {
          numLines: vY,
          charsPerLine: qY
        } = HY[bY];
      return {
        numLines: Math.max(1, Math.floor(vY / BY * lY.height)),
        charsPerLine: Math.max(1, Math.floor(qY * lY.width))
      }
    }

    function fY(YY, QY, bY, lY) {
      const {
        numLines: HY,
        charsPerLine: vY
      } = ZY(bY, lY, QY);
      return mY(YY, HY, vY, !1)
    }
    const CY = Math.max(...HY.map(((YY, QY) => {
        const {
          numLines: bY,
          charsPerLine: lY
        } = ZY(yY, yY, QY);
        return bY * (3 * lY + 1)
      }))),
      oY = (Math.max(17e3, CY + 1e3), 32e3);

    function FY(YY) {
      return YY.slice(0, oY)
    }
    const xY = 512e3,
      KY = 64,
      eY = xY;

    function DY(YY) {
      const QY = Math.max(0, eY - YY);
      return Math.min(xY, QY)
    }

    function GY(YY, QY) {
      return YY.slice(0, DY(QY))
    }
    const AY = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      NV: {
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

    function LY(YY, QY) {
      const {
        numLines: bY,
        charsPerLine: lY
      } = AY[QY];
      return mY(YY, bY, lY, !1)
    }

    function mY(YY, QY, bY, lY, HY) {
      (HY || lY) && (YY = YY.slice(0, null !== HY && void 0 !== HY ? HY : QY * bY));
      const vY = YY.split("\n");
      if (vY.length > QY && vY.splice(QY, vY.length - QY), !lY)
        for (let qY = 0; qY < vY.length; qY++) {
          const YY = vY[qY];
          YY.length > bY && (vY[qY] = YY.substring(0, bY), vY.length < QY && vY.splice(qY + 1, 0, YY.substring(bY)))
        }
      return vY.join("\n")
    }
  },
  41957: (YY, QY, bY) => {
    function lY(YY, QY) {
      return null === YY || null === QY ? YY === QY : YY[0] === QY[0] && YY[1] === QY[1] && YY[2] === QY[2]
    }

    function HY(YY) {
      return [YY[0] + .5, YY[1] + .5, YY[2] + .5]
    }
    bY.d(QY, {
      c: () => HY,
      f: () => lY
    })
  },
  41884: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => VY,
      i: () => BY
    });
    const lY = {
        files: {
          "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
          "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
        },
        dependencies: [],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  debugLog: () => debugLog\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:debugLog.ts\nfunction debugLog(message) {\n  console.log(`[debug] ${message}`);\n}\n\n// world-code-plugin:index.ts\nonPlayerJoin = (player) => {\n  api.log(`Player ${player} joined - Love from Debug Plugin!`);\n};\n',
        types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
      },
      HY = {
        files: {
          "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\n\nexport type DialogueOpts = {\n\t/** Shown above the line, such as a name. */\n\tspeakerName?: string | CustomTextStyling\n\t/** A preset such as "regular" or "gruff", or every synth parameter. Omit for a silent line. */\n\tvoice?: SpeechVoice\n\t/** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n\tdurationMs?: number\n}\n\nconst hideTimeouts: Record<PlayerId, TimeoutId> = {}\n\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item\'s icon inline\n * @param opts - The speaker\'s name, the voice that reads it out, and how long it stays up\n */\nexport function sayDialogue(playerId: PlayerId, text: DialogueText, opts: DialogueOpts = {}) {\n\tif (hideTimeouts[playerId] !== undefined) {\n\t\tclearTimeout(hideTimeouts[playerId])\n\t\t// Cleared first, so a line said again replays rather than matching the value already set\n\t\tapi.setClientOption(playerId, "dialogue", null)\n\t}\n\tapi.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice })\n\thideTimeouts[playerId] = setTimeout(\n\t\t() => {\n\t\t\tclearDialogue(playerId)\n\t\t},\n\t\topts.durationMs ?? DEFAULT_DURATION_MS,\n\t\tplayerId,\n\t)\n}\n\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\nexport function clearDialogue(playerId: PlayerId) {\n\tif (hideTimeouts[playerId] === undefined) {\n\t\treturn\n\t}\n\tclearTimeout(hideTimeouts[playerId])\n\tdelete hideTimeouts[playerId]\n\tapi.setClientOption(playerId, "dialogue", null)\n}\n\nonPlayerLeave = (playerId: PlayerId) => {\n\tdelete hideTimeouts[playerId]\n}\n'
        },
        dependencies: ["helpers"],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  clearDialogue: () => clearDialogue,\n  sayDialogue: () => sayDialogue\n});\nmodule.exports = __toCommonJS(index_exports);\nvar import_helpers = require("@plugins/helpers");\nvar DEFAULT_DURATION_MS = 6e3;\nvar hideTimeouts = {};\nfunction sayDialogue(playerId, text, opts = {}) {\n  if (hideTimeouts[playerId] !== void 0) {\n    (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n    api.setClientOption(playerId, "dialogue", null);\n  }\n  api.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice });\n  hideTimeouts[playerId] = (0, import_helpers.setTimeout)(\n    () => {\n      clearDialogue(playerId);\n    },\n    opts.durationMs ?? DEFAULT_DURATION_MS,\n    playerId\n  );\n}\nfunction clearDialogue(playerId) {\n  if (hideTimeouts[playerId] === void 0) {\n    return;\n  }\n  (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n  delete hideTimeouts[playerId];\n  api.setClientOption(playerId, "dialogue", null);\n}\nonPlayerLeave = (playerId) => {\n  delete hideTimeouts[playerId];\n};\n',
        types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every synth parameter. Omit for a silent line. */\n    voice?: SpeechVoice;\n    /** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n    durationMs?: number;\n};\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item's icon inline\n * @param opts - The speaker's name, the voice that reads it out, and how long it stays up\n */\ndeclare function sayDialogue(playerId: PlayerId, text: DialogueText, opts?: DialogueOpts): void;\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\ndeclare function clearDialogue(playerId: PlayerId): void;\n\nexport { clearDialogue, sayDialogue };\nexport type { DialogueOpts };\n"
      },
      vY = {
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
      qY = {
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
      BY = {
        debug: {
          name: "debug",
          specifier: "@plugins/debug",
          sourceVfsPath: "/node_modules/@plugins/debug/index.ts",
          typesVfsPath: "/node_modules/@plugins/debug/index.d.ts",
          files: lY.files,
          dependencies: lY.dependencies,
          bundledSource: lY.bundledSource,
          types: lY.types
        },
        dialogue: {
          name: "dialogue",
          specifier: "@plugins/dialogue",
          sourceVfsPath: "/node_modules/@plugins/dialogue/index.ts",
          typesVfsPath: "/node_modules/@plugins/dialogue/index.d.ts",
          files: HY.files,
          dependencies: HY.dependencies,
          bundledSource: HY.bundledSource,
          types: HY.types
        },
        helpers: {
          name: "helpers",
          specifier: "@plugins/helpers",
          sourceVfsPath: "/node_modules/@plugins/helpers/index.ts",
          typesVfsPath: "/node_modules/@plugins/helpers/index.d.ts",
          files: vY.files,
          dependencies: vY.dependencies,
          bundledSource: vY.bundledSource,
          types: vY.types
        },
        sessionBasedGame: {
          name: "sessionBasedGame",
          specifier: "@plugins/sessionBasedGame",
          sourceVfsPath: "/node_modules/@plugins/sessionBasedGame/index.ts",
          typesVfsPath: "/node_modules/@plugins/sessionBasedGame/index.d.ts",
          files: qY.files,
          dependencies: qY.dependencies,
          bundledSource: qY.bundledSource,
          types: qY.types
        }
      };

    function VY(YY) {
      const QY = [],
        bY = new Set,
        lY = YY => {
          if (bY.has(YY)) return;
          const HY = BY[YY];
          if (HY) {
            bY.add(YY);
            for (const YY of HY.dependencies) lY(YY);
            QY.push(YY)
          }
        };
      for (const HY of YY) lY(HY);
      return QY
    }
  },
  41899: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => VY,
      e: () => BY,
      f: () => qY,
      j: () => vY,
      m: () => yY,
      n: () => pY,
      p: () => oY,
      q: () => CY,
      t: () => fY
    });
    var lY = bY(769);
    const HY = ["quickjs", "ses"];

    function vY(YY) {
      return HY.includes(YY)
    }

    function qY(YY) {
      return YY === lY.i || YY === lY.j
    }

    function BY(YY, QY) {
      return YY === lY.i && QY === lY.j || YY === lY.j && QY === lY.i
    }

    function VY(YY) {
      const QY = lY.j in YY,
        bY = lY.i in YY;
      return QY && bY ? null : QY ? lY.j : bY ? lY.i : null
    }

    function yY(YY, QY, bY) {
      const lY = `${QY}/`;
      return YY.filter((YY => YY.startsWith(lY))).map((YY => [YY, `${bY}/${YY.slice(lY.length)}`]))
    }

    function pY(YY, QY) {
      let bY = 0;
      for (const [lY, HY] of Object.entries(YY)) lY !== QY && (bY += HY.length);
      return bY
    }
    const ZY = "@plugins/";

    function fY(YY) {
      return `${ZY}${YY}`
    }

    function CY(YY, QY) {
      return `/node_modules/@plugins/${YY}/${QY}`
    }

    function oY(YY) {
      if (!YY.startsWith(ZY)) return null;
      const QY = YY.slice(ZY.length);
      return function(YY) {
        return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(YY)
      }(QY) ? QY : null
    }
  },
  41907: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BY,
      e: () => HY,
      f: () => qY,
      i: () => VY,
      j: () => vY
    });
    var lY = bY(4151);
    const HY = 5,
      vY = "[SCHEMATIC]",
      qY = 1024e4;

    function BY(YY) {
      return YY.endsWith(".bloxdschem") && (0, lY.o)(YY.slice(0, -11) + ".ts") && YY.length <= 64
    }

    function VY(YY) {
      return Object.fromEntries(Object.keys(YY).map((YY => [YY, vY])))
    }
  },
  41552: () => {}
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);