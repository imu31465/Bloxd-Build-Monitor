export const id = 251;
export const ids = [251];
export const modules = {
  41300: (pp, op, gp) => {
    gp.d(op, {
      d: () => Ap
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(5456),
      Dp = gp(20),
      ap = gp(3103),
      Bp = gp(5230),
      Ip = gp(2662),
      lp = gp(18),
      bp = gp(2552),
      jp = gp(41309),
      qp = gp(4036),
      Cp = gp(5373),
      ip = gp(4805),
      Up = gp(4794),
      rp = gp(4786),
      dp = gp(6346),
      Vp = gp(41314),
      vp = gp(3075),
      Sp = gp(2670),
      Rp = (gp(41335), gp(1620));

    function Fp(pp) {
      for (let gp = pp.length - 1; gp >= 0; gp--) {
        const Zp = "string" === typeof(op = pp[gp]) ? op : "str" in op && "string" === typeof op.str ? op.str : "";
        if ("" !== Zp.trim()) return Zp
      }
      var op;
      return ""
    }

    function Ap(pp) {
      let {
        messages: op,
        reportedPlayers: gp
      } = pp;
      return (0, Rp.jsx)(Rp.Fragment, {
        children: op.map((pp => (0, Rp.jsx)(yp, {
          message: pp,
          reportedPlayers: gp
        }, pp.clientChatMsgId)))
      })
    }
    const yp = (0, Zp.memo)((function(pp) {
      var op;
      let {
        message: gp,
        reportedPlayers: Tp
      } = pp;
      const Ap = (0, Zp.useRef)(null),
        [yp] = (0, Zp.useState)(vp.j),
        {
          author: sp
        } = gp,
        Jp = null === sp || void 0 === sp ? void 0 : sp.id,
        Lp = null !== (op = null === sp || void 0 === sp ? void 0 : sp.name) && void 0 !== op ? op : void 0,
        kp = (0, Ip.c)(Lp),
        Mp = null !== sp && void 0 !== sp && sp.profileEffect ? qp.d[sp.profileEffect] : void 0,
        np = null !== sp && !sp.local,
        {
          worldCodeLineId: Xp
        } = gp,
        mp = (0, Sp.h)("hiddenPlayerNames", (pp => (0, Cp.h)(np, Lp, pp))),
        Wp = null === gp.serverChatMsgId || null === sp ? null : {
          text: Fp(gp.content),
          hiddenFromReplay: gp.hiddenFromReplay,
          serverChatMsgId: gp.serverChatMsgId,
          authorId: sp.id
        },
        cp = (0, Bp.j)(np && null !== Lp && void 0 !== Lp ? Lp : null),
        Gp = (0, rp.l)(Ap);
      (0, Zp.useEffect)((() => () => {
        rp.e.closeIfOwner(Ap)
      }), []);
      const wp = null !== sp && null !== Xp,
        Pp = [];
      np && null !== Wp && !Tp.includes(Jp) && Pp.push({
        icon: "flag",
        text: wp ? "general:reportPlayer" : "general:report",
        onClick: () => {
          Dp.e.Zl("OpenReportMenu", {
            playerEId: Jp,
            playerName: Lp,
            dD: Wp,
            serverChatMsgId: Wp.serverChatMsgId
          })
        }
      }), null !== Xp && Pp.push({
        icon: "flag",
        text: wp ? "general:reportGameMessage" : "general:report",
        onClick: () => {
          Dp.e.Zl("OpenReportMenu", {
            playerEId: null,
            playerName: void 0,
            dD: {
              text: (0, Op.e)(gp.content),
              hiddenFromReplay: gp.hiddenFromReplay
            },
            serverChatMsgId: Xp
          })
        }
      });
      const Hp = np && void 0 !== Lp ? (0, dp.e)(cp, Lp, Wp) : [];
      return (0, Rp.jsxs)("div", {
        ref: Ap,
        className: zp()("MessageWrapper", {
          ChatMsgSelectWrapper: Jp,
          Still: yp
        }),
        "data-replay-hidden": gp.hiddenFromReplay ? "" : void 0,
        onContextMenu: mp ? pp => {
          (0, ip.e)(Ap, pp, {
            ...(0, Cp.f)(Jp, Lp),
            showLocation: !1,
            status: null,
            extraActions: Pp,
            moderationActions: (0, Vp.c)(Lp),
            friendRequestSource: "chat"
          }, lp.b.get("isTouchScreen"))
        } : void 0,
        onPointerDown: mp ? pp => {
          (0, Up.c)(pp, (() => (0, Cp.f)(Jp, Lp).playerSocialPreview))
        } : void 0,
        children: [Mp && (0, Rp.jsx)(Mp, {
          className: "ChatMessageBackground",
          simple: !0
        }), (np || null !== Xp) && !Gp && (0, Rp.jsx)(jp.b, {
          className: "ChatFloatingActions",
          triggerElementRef: Ap,
          options: [...Pp.map((pp => {
            let {
              icon: op,
              text: gp,
              onClick: Zp
            } = pp;
            return {
              icon: op,
              text: gp,
              onPointerDown: Zp
            }
          })), ...Hp, {
            icon: "user-plus",
            text: "socialBar:sendFriendRequest",
            onPointerDown: pp => {
              (0, ap.l)(Lp, "chat")
            },
            analyticsClick: {
              id: "social.add_friend",
              value: "chat"
            },
            show: mp && "blocked" !== cp
          }]
        }), (0, Rp.jsx)(bp.d, {
          text: gp.content,
          friendBadgeFor: kp ? Lp : void 0
        }, gp.clientChatMsgId)]
      }, gp.clientChatMsgId)
    }))
  },
  41643: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      CodeEditor: () => mZ
    });
    var Zp = gp(64),
      Tp = gp(20),
      zp = gp(1946),
      Op = gp(432),
      Dp = gp(2611),
      ap = gp(41652),
      Bp = gp(2670),
      Ip = gp(3415),
      lp = gp(1446),
      bp = gp(1607),
      jp = gp(6654),
      qp = gp(4239),
      Cp = gp(1954),
      ip = gp(106),
      Up = gp(2573),
      rp = gp(1962),
      dp = gp(1396),
      Vp = gp.n(dp),
      vp = gp(1521),
      Sp = gp(421),
      Rp = gp(812),
      Fp = gp(4234),
      Ap = gp(41674),
      yp = gp(792),
      sp = gp(40725),
      Jp = gp(441),
      Lp = gp(1875),
      kp = gp(1844),
      Mp = gp(1840),
      np = gp(4191),
      Xp = gp(1407),
      mp = gp(1620);

    function Wp(pp) {
      let {
        peers: op
      } = pp;
      const [gp, Tp] = (0, Zp.useState)(null), zp = (0, Bp.i)("players"), Op = (0, Zp.useRef)(op);
      (op.length > 0 || !Xp.c) && (Op.current = op);
      const Dp = Op.current;
      return 0 === Dp.length && Xp.c ? null : (0, mp.jsx)("div", {
        className: "CodeEditorPresence",
        children: Dp.map((pp => {
          var op, Zp;
          const Op = null !== (op = null === (Zp = zp.byId[pp.playerId]) || void 0 === Zp ? void 0 : Zp.cosmetics) && void 0 !== op ? op : {};
          return (0, mp.jsxs)("div", {
            className: Vp()("PresenceIcon", {
              Viewer: !pp.isEditor
            }),
            style: {
              backgroundColor: pp.colour
            },
            onMouseEnter: () => {
              Tp(pp.playerId)
            },
            onMouseLeave: () => {
              Tp(null)
            },
            children: [(0, mp.jsx)(np.d, {
              cosmetics: Op
            }), gp === pp.playerId && (0, mp.jsx)("div", {
              className: "PresenceTooltip",
              style: {
                backgroundColor: pp.colour
              },
              children: pp.playerName
            })]
          }, pp.playerId)
        }))
      })
    }
    var cp = gp(1184),
      Gp = gp(41666),
      wp = gp(41309),
      Pp = gp(41678);

    function Hp(pp) {
      const op = pp.split("/"),
        gp = [];
      for (let Zp = 1; Zp < op.length; Zp++) gp.push(op.slice(0, Zp).join("/"));
      return gp
    }

    function Yp(pp) {
      return pp.slice(pp.lastIndexOf("/") + 1)
    }
    var xp = gp(41672);
    const Qp = (0, Zp.memo)((function(pp) {
      var op;
      let {
        files: gp,
        activePath: Tp,
        canEdit: zp,
        directoryLinked: Op,
        pluginNames: Dp,
        activePluginName: ap,
        activePluginFile: Bp,
        onSelect: Ip,
        onSelectPlugin: lp,
        onCreate: bp,
        onRename: jp,
        onRenameFolder: qp,
        onDelete: ip,
        onToggleDirectorySync: Up,
        schematics: rp,
        onManageSchematic: dp
      } = pp;
      const {
        t: Vp
      } = (0, vp.D)(), Sp = null !== (op = (0, Ap.b)(gp)) && void 0 !== op ? op : Rp.f, yp = Object.keys(gp), [Jp, kp] = (0, Zp.useState)((() => new Set)), np = function(pp, op, gp) {
        const Zp = {
          folders: new Map,
          files: []
        };
        for (const Op of pp) {
          if (Op === op) continue;
          let pp = Zp;
          for (const op of Hp(Op)) {
            let gp = pp.folders.get(op);
            gp || (gp = {
              folders: new Map,
              files: []
            }, pp.folders.set(op, gp)), pp = gp
          }
          pp.files.push(Op)
        }
        const Tp = [];
        pp.includes(op) && Tp.push({
          kind: "file",
          path: op,
          name: Yp(op),
          depth: 0
        });
        const zp = (pp, op) => {
          const Zp = [...pp.folders.entries()].sort(((pp, op) => {
            let [gp] = pp, [Zp] = op;
            return gp.localeCompare(Zp)
          }));
          for (const [Op, Dp] of Zp) {
            const pp = gp.has(Op);
            Tp.push({
              kind: "folder",
              path: Op,
              name: Yp(Op),
              depth: op,
              collapsed: pp
            }), pp || zp(Dp, op + 1)
          }
          pp.files.sort(((pp, op) => pp.localeCompare(op)));
          for (const gp of pp.files) Tp.push({
            kind: "file",
            path: gp,
            name: Yp(gp),
            depth: op
          })
        };
        return zp(Zp, 0), Tp
      }(yp, Sp, Jp);
      (0, Zp.useEffect)((() => {
        kp((pp => {
          const op = new Set(pp);
          let gp = !1;
          for (const Zp of Hp(Tp)) gp = op.delete(Zp) || gp;
          return gp ? op : pp
        }))
      }), [Tp]);
      const Xp = yp.length >= sp.w,
        Wp = (pp, op) => {
          if (pp.length > Fp.v) return `Path must be at most ${Fp.v} characters`;
          if (!(0, Fp.r)(pp)) return "Use a relative .js, .ts, or .d.ts path, e.g. lib/util.js";
          if ("index.d.ts" === pp) return "index.d.ts cannot be the world-code entry";
          const Zp = !!op && (0, Ap.c)(op, pp);
          if (op && (0, Ap.e)(op) && !Zp) return `Cannot rename ${op} (only swapping ${Rp.f} and ${Rp.h} is allowed)`;
          if (pp in gp) return "A file with that path already exists";
          if ((0, Ap.e)(pp) && !Zp) {
            if ((pp === Rp.f ? Rp.h : Rp.f) in gp) return `World code cannot have both ${Rp.f} and ${Rp.h}`
          }
          return null
        },
        cp = pp => {
          Mp.NotificationProvider.showInputPopup({
            title: "codeEditor:newFile",
            subtitle: "codeEditor:newFilePathHint",
            placeholderText: "lib/util.js",
            initialValue: void 0 === pp ? void 0 : `${pp}/`,
            submitText: "general:create",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${xp.d}`,
            validate: pp => Wp(pp)
          }).getResult().then((pp => {
            "notificationTornDown" !== pp && null !== pp && "submit" === pp.type && bp(pp.value)
          }))
        },
        wp = pp => {
          Mp.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFile",
            subtitle: "codeEditor:newFilePathHint",
            initialValue: pp,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${xp.d}`,
            validate: op => op === pp ? "That is already the file's path" : Wp(op, pp)
          }).getResult().then((op => {
            "notificationTornDown" !== op && null !== op && "submit" === op.type && jp(pp, op.value)
          }))
        },
        Qp = pp => {
          const op = pp => pp.replace(/\/+$/, "");
          Mp.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFolder",
            subtitle: "codeEditor:renameFolderHint",
            initialValue: pp,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${xp.d}`,
            validate: gp => {
              const Zp = op(gp);
              if (Zp === pp) return "That is already the folder's path";
              for (const [op, Tp] of(0, Ap.j)(yp, pp, Zp)) {
                const pp = Wp(Tp, op);
                if (null !== pp) return pp
              }
              return null
            }
          }).getResult().then((gp => {
            "notificationTornDown" !== gp && null !== gp && "submit" === gp.type && qp(pp, op(gp.value))
          }))
        },
        Ep = pp => {
          Mp.NotificationProvider.showPromptPopup({
            title: "codeEditor:deleteFile",
            subtitle: "codeEditor:deleteFileConfirm",
            textOpts: {
              subtitle: {
                path: pp
              }
            },
            confirmText: "general:delete",
            destructive: !0,
            cancelText: "general:cancel",
            middleScreenPopupContainerClassName: xp.d
          }).getResult().then((op => {
            !0 === op && ip(pp)
          }))
        };
      return (0, mp.jsxs)("div", {
        className: "CodeEditorFileTree",
        children: [(0, mp.jsxs)("div", {
          className: "FileTreeHeader",
          children: [(0, mp.jsx)("span", {
            children: "Files"
          }), zp && !Xp && (0, mp.jsx)(Cp.s, {
            className: "FileTreeHeaderButton",
            onClick: () => {
              cp()
            },
            children: (0, mp.jsx)(Lp.e, {
              name: "plus"
            })
          })]
        }), (0, mp.jsxs)("div", {
          className: "FileTreeList",
          children: [np.map((pp => {
            const op = pp.path;
            if ("folder" === pp.kind) return (0, mp.jsx)(tp, {
              path: op,
              name: pp.name,
              depth: pp.depth,
              collapsed: pp.collapsed,
              onToggle: () => {
                var pp;
                pp = op, kp((op => {
                  const gp = new Set(op);
                  return gp.delete(pp) || gp.add(pp), gp
                }))
              },
              canCreate: zp && !Xp,
              canRename: zp,
              onCreate: cp,
              onRename: Qp
            }, `folder:${op}`);
            const Zp = (0, Ap.e)(op),
              Op = Rp.f in gp && Rp.h in gp,
              Dp = !Zp || Op,
              Bp = null === ap && op === Tp;
            return (0, mp.jsx)(fp, {
              path: op,
              label: pp.name,
              depth: pp.depth,
              isActive: Bp,
              canRename: zp,
              onSelect: Ip,
              onRename: wp,
              onDelete: Ep,
              canDelete: Dp && zp
            }, op)
          })), (0, mp.jsxs)("div", {
            className: "FileTreeHeader Secondary",
            children: [(0, mp.jsxs)("span", {
              children: ["Schematics (", Object.keys(rp).length, "/", Pp.d, ")"]
            }), zp && (0, mp.jsx)(Cp.s, {
              className: "FileTreeHeaderButton",
              disabled: Object.keys(rp).length >= Pp.d,
              onClick: () => {
                dp("")
              },
              children: (0, mp.jsx)(Lp.e, {
                name: "plus"
              })
            })]
          }), Object.keys(rp).sort().map((pp => (0, mp.jsx)(fp, {
            path: pp,
            isActive: !1,
            canRename: !1,
            canDelete: !1,
            onSelect: dp
          }, pp))), Dp.length > 0 && (0, mp.jsxs)(mp.Fragment, {
            children: [(0, mp.jsx)("div", {
              className: "FileTreeHeader Secondary",
              children: (0, mp.jsx)("span", {
                children: "Plugins"
              })
            }), Dp.map((pp => {
              var op;
              const gp = Gp.c[pp],
                Zp = Object.keys(null !== (op = null === gp || void 0 === gp ? void 0 : gp.files) && void 0 !== op ? op : {
                  "index.ts": ""
                }).sort(((pp, op) => "index.ts" === pp ? -1 : "index.ts" === op ? 1 : pp.localeCompare(op)));
              return (0, mp.jsxs)("div", {
                children: [(0, mp.jsx)("div", {
                  className: "FileTreePluginName",
                  children: (0, Ap.v)(pp)
                }), Zp.map((op => (0, mp.jsx)(fp, {
                  path: op,
                  nested: !0,
                  isActive: ap === pp && Bp === op,
                  canRename: !1,
                  onSelect: () => {
                    lp(pp, op)
                  },
                  canDelete: !1
                }, op)))]
              }, pp)
            }))]
          })]
        }), (0, mp.jsx)("div", {
          className: "FileTreeFooter",
          children: (0, mp.jsx)(Cp.d, {
            className: "FileTreeFooterButton",
            onClick: Up,
            children: Vp(Op ? "codeEditor:directorySyncUnlink" : "codeEditor:directorySyncLink")
          })
        })]
      })
    }));

    function Ep(pp) {
      return pp > 0 ? {
        className: "Indented",
        style: {
          "--tree-depth": pp
        }
      } : {
        className: void 0,
        style: void 0
      }
    }

    function hp(pp) {
      let {
        depth: op
      } = pp;
      return (0, mp.jsx)(mp.Fragment, {
        children: Array.from({
          length: op
        }, ((pp, op) => (0, mp.jsx)("span", {
          className: "FileTreeIndentGuide",
          style: {
            "--guide-level": op
          }
        }, op)))
      })
    }

    function tp(pp) {
      let {
        path: op,
        name: gp,
        depth: Zp,
        collapsed: Tp,
        onToggle: zp,
        canCreate: Op,
        canRename: Dp,
        onCreate: ap,
        onRename: Bp
      } = pp;
      const Ip = [];
      Op && Ip.push({
        icon: "plus",
        text: "codeEditor:newFile",
        onPointerDown: () => {
          ap(op)
        }
      }), Dp && Ip.push({
        icon: "pen",
        text: "codeEditor:renameFolder",
        onPointerDown: () => {
          Bp(op)
        }
      });
      const lp = Ep(Zp);
      return (0, mp.jsxs)("div", {
        className: Vp()("FileTreeItem FileTreeFolder", lp.className),
        style: lp.style,
        children: [(0, mp.jsx)(hp, {
          depth: Zp
        }), (0, mp.jsxs)("button", {
          type: "button",
          className: "FileTreeItemName",
          "aria-expanded": !Tp,
          onClick: zp,
          children: [(0, mp.jsx)(Lp.e, {
            className: "FileTreeFolderCaret",
            name: Tp ? "caret-right" : "caret-down"
          }), (0, mp.jsx)(Lp.e, {
            className: "FileTreeFolderIcon",
            name: Tp ? "folder" : "folder-open"
          }), gp]
        }), (0, mp.jsx)(ep, {
          path: op,
          actions: Ip
        })]
      })
    }

    function ep(pp) {
      let {
        path: op,
        actions: gp
      } = pp;
      const Tp = (0, Zp.useRef)(null);
      return 0 === gp.length ? null : (0, mp.jsxs)("div", {
        ref: Tp,
        className: "FileTreeItemActions",
        children: [(0, mp.jsx)("button", {
          type: "button",
          className: "FileTreeActionMenuButton",
          "aria-label": `Actions for ${op}`,
          children: (0, mp.jsx)(Lp.e, {
            name: "ellipsis"
          })
        }), (0, mp.jsx)(wp.b, {
          triggerElementRef: Tp,
          options: gp
        })]
      })
    }

    function fp(pp) {
      let {
        path: op,
        label: gp = op,
        depth: Zp = 0,
        isActive: Tp,
        canRename: zp,
        onSelect: Op,
        onRename: Dp,
        onDelete: ap,
        canDelete: Bp,
        nested: Ip
      } = pp;
      const lp = [];
      zp && Dp && lp.push({
        icon: "pen",
        text: "codeEditor:rename",
        onPointerDown: () => {
          Dp(op)
        }
      }), Bp && ap && lp.push({
        icon: "xmark",
        text: "general:delete",
        onPointerDown: () => {
          ap(op)
        }
      });
      const bp = Ep(Zp);
      return (0, mp.jsxs)("div", {
        className: Vp()("FileTreeItem", bp.className, {
          Active: Tp,
          Nested: Ip
        }),
        style: bp.style,
        children: [(0, mp.jsx)(hp, {
          depth: Zp
        }), (0, mp.jsx)("button", {
          type: "button",
          className: "FileTreeItemName",
          title: gp === op ? void 0 : op,
          onClick: () => {
            Op(op)
          },
          children: gp
        }), (0, mp.jsx)(ep, {
          path: op,
          actions: lp
        })]
      })
    }
    async function Kp(pp) {
      const op = (0, Ap.b)(pp);
      if (!op || "" === pp[op].trim()) return [];
      const {
        collectImportedWorldCodePluginNames: Zp
      } = await Promise.all([gp.e(355), gp.e(356)]).then((() => gp(54972)));
      return (0, Gp.b)(Zp(pp))
    }
    var Np = gp(41682),
      po = gp(776),
      oo = gp(1655);

    function go(pp, op) {
      const gp = Object.keys(pp),
        Zp = Object.keys(op);
      if (gp.length !== Zp.length) return !1;
      for (const Tp of gp)
        if (!(Tp in op) || pp[Tp] !== op[Tp]) return !1;
      return !0
    }

    function Zo(pp, op) {
      const gp = [],
        Zp = [],
        Tp = [];
      for (const zp of Object.keys(op)) zp in pp ? pp[zp] !== op[zp] && Tp.push(zp) : gp.push(zp);
      for (const zp of Object.keys(pp)) zp in op || Zp.push(zp);
      return gp.sort(), Zp.sort(), Tp.sort(), {
        creates: gp,
        deletes: Zp,
        updates: Tp
      }
    }

    function To(pp, op) {
      var gp;
      const Zp = {
          ...pp
        },
        Tp = (0, Ap.b)(op),
        zp = (0, Ap.b)(Zp);
      if (Rp.f in Zp && Rp.h in Zp) {
        const pp = null !== Tp && void 0 !== Tp ? Tp : Rp.h,
          gp = pp === Rp.f ? Rp.h : Rp.f;
        var Op;
        if (!(pp in Zp)) Zp[pp] = null !== (Op = op[pp]) && void 0 !== Op ? Op : "";
        return delete Zp[gp], Zp
      }
      var Dp;
      return Tp && !(Tp in Zp) ? (zp || (Zp[Tp] = null !== (Dp = op[Tp]) && void 0 !== Dp ? Dp : ""), Zp) : (zp || Tp || (Zp[Rp.f] = null !== (gp = Zp[Rp.f]) && void 0 !== gp ? gp : "", delete Zp[Rp.h]), Zp)
    }

    function zo(pp, op) {
      const gp = (0, Ap.b)(op),
        Zp = Rp.f in op && Rp.h in op;
      return pp.filter((pp => !(0, Ap.e)(pp) || (!!Zp || gp !== pp)))
    }
    async function Oo(pp, op, Zp) {
      const Tp = pp.getLobbyFiles(),
        zp = (0, sp.h)(Zp, (0, Ap.l)(Tp, op)),
        Op = await pp.ensureJoined(op),
        ap = (0, Fp.y)(Op.docKey);
      if (Op.doc === zp) return;
      for (let gp = 0; gp < 100; gp++) {
        const gp = pp.getCollabSnapshot();
        if (gp && (0, Fp.y)(gp.docKey) === ap && pp.getActivePath() === op) {
          if (pp.replaceActiveDoc(ap, zp)) return;
          await (0, po.J)(40)
        } else await (0, po.J)(40)
      }
      const {
        ChangeSet: Bp
      } = await gp.e(351).then((() => gp(54601))), bp = pp.getCollabSnapshot(), jp = bp && (0, Fp.y)(bp.docKey) === ap ? bp : Op;
      await async function(pp, op, gp, Zp) {
        const Tp = pp.of({
            from: 0,
            to: gp.length,
            insert: Zp
          }, gp.length),
          zp = JSON.stringify([{
            clientID: op.clientID,
            changes: Tp.toJSON()
          }]),
          Op = (0, Fp.y)(op.docKey);
        zp.length <= Fp.g ? Dp.gameBridge.send("sendCodeCollab", {
          dz: Fp.c.Push,
          Vz: Op,
          vz: op.version,
          Fz: zp
        }) : await (0, lp.postJsonWithMetricsCookiesAndJsonResponse)(`${op.httpConfig.gsUrl}/code/collab-push`, Ip.j["collab-push"].toBuffer({
          gameNameWithVariation: op.httpConfig.gameNameWithVariation,
          lobbyName: op.httpConfig.lobbyName,
          docKey: Op,
          version: op.version,
          updates: zp
        }), {
          retries: 0
        })
      }(Bp, jp, jp.doc, zp)
    }
    class Do {
      constructor(pp) {
        this.handle = null, this.lastSynced = {}, this.lastLobbySeen = null, this.pendingDocText = new Map, this.flushingDocText = !1, this.recheckingDisk = !1, this.stopWatch = null, this.lobbyPollTimer = null, this.running = !1, this.applying = !1, this.reconcileSettled = !1, this.reconcileInFlight = !1, this.linked = !1, this.scaffoldedPluginNamesKey = null, this.scaffoldingLocalTypes = Promise.resolve(), this.bridge = void 0, this.bridge = pp
      }
      async writeLobbyFiles(pp) {
        const op = {
            ...this.bridge.getLobbyFiles()
          },
          gp = {
            ...op
          };
        for (const {
            path: zp,
            text: Op
          }
          of pp) gp[zp] = Op;
        if (!pp.every((pp => {
            let {
              path: op,
              text: Zp
            } = pp;
            return (0, sp.h)(Zp, (0, Ap.l)(gp, op)) === Zp
          }))) return !1;
        const Zp = [];
        try {
          for (const {
              path: op,
              text: gp
            }
            of pp) Zp.push(op), op in this.bridge.getLobbyFiles() || (this.bridge.createFile(op, {
            focus: !1
          }), await this.bridge.waitForLobbyPath(op, !0)), await Oo(this.bridge, op, gp)
        } catch (Tp) {
          for (const pp of Zp) pp in op ? await Oo(this.bridge, pp, op[pp]).catch((op => {
            console.error("World Code AI: couldn't put back", pp, op)
          })) : this.bridge.deleteFile(pp);
          throw Tp
        }
        return !0
      }
      isLinked() {
        return this.linked
      }
      async linkFolder() {
        if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), !1;
        const pp = await (0, Np.q)(this.bridge.getStorageKey());
        return !!pp && (this.handle = pp, this.linked = !0, this.reconcileSettled = !1, await this.scaffoldLocalTypes(pp), !0)
      }
      async unlinkFolder() {
        const pp = this.bridge.getStorageKey();
        this.pendingDocText.clear(), this.stopContinuousSync(), this.handle = null, this.linked = !1, this.reconcileSettled = !1, this.lastSynced = {}, this.lastLobbySeen = null, this.scaffoldedPluginNamesKey = null, await (0, Np.b)(pp), this.bridge.onUnlinked()
      }
      async tryRestoreHandle() {
        const pp = this.bridge.getStorageKey(),
          op = await (0, Np.o)(pp);
        return !!op && (!!await (0, Np.f)(op, "readwrite") && (this.handle = op, this.linked = !0, await (0, Np.x)(pp, op), await this.scaffoldLocalTypes(op), !0))
      }
      scaffoldLocalTypes(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bridge.getLobbyFiles();
        return this.scaffoldingLocalTypes = this.scaffoldingLocalTypes.then((async () => {
          try {
            const Zp = (await Kp(op)).map((pp => Gp.c[pp])),
              Tp = Zp.map((pp => {
                var op;
                return `${pp.name}:${Object.keys(null!==(op=null===pp||void 0===pp?void 0:pp.files)&&void 0!==op?op:{}).sort().join(",")}`
              })).join("\0");
            if (this.scaffoldedPluginNamesKey === Tp) return;
            const {
              ensureLocalBloxdTypes: zp
            } = await Promise.all([gp.e(116), gp.e(353), gp.e(359)]).then((() => gp(54976)));
            await zp(pp, Zp), this.scaffoldedPluginNamesKey = Tp
          } catch (Zp) {
            console.error("[WorldCodeDirectorySync] Failed to scaffold local @bloxd types", Zp)
          }
        })), this.scaffoldingLocalTypes
      }
      async startWhenReady() {
        this.linked && this.handle && !this.running && !this.reconcileInFlight && this.bridge.getCollabSnapshot() && (this.reconcileSettled ? this.beginWatch() : await this.runInitialReconcileAndSync())
      }
      stopContinuousSync() {
        this.flushDocTextToDisk(), this.running = !1, this.stopWatch && (this.stopWatch(), this.stopWatch = null), this.lobbyPollTimer && (clearInterval(this.lobbyPollTimer), this.lobbyPollTimer = null)
      }
      async onLobbyFilesChanged(pp) {
        this.handle && await this.scaffoldLocalTypes(this.handle, pp), this.running && this.handle && !this.applying && await this.applyRemoteTreeToDisk(pp)
      }
      async onDocTextChanged(pp, op) {
        if (!this.handle) return;
        const gp = [this.scaffoldLocalTypes(this.handle, {
          ...this.bridge.getLobbyFiles(),
          [pp]: op
        })];
        this.running && (this.pendingDocText.set(pp, op), gp.push(this.flushDocTextToDisk())), await Promise.all(gp)
      }
      async flushDocTextToDisk() {
        if (this.flushingDocText || this.applying || !this.handle || 0 === this.pendingDocText.size) return;
        const pp = this.handle;
        this.flushingDocText = !0, this.applying = !0;
        try {
          for (; this.pendingDocText.size > 0;) {
            const op = [...this.pendingDocText];
            this.pendingDocText.clear();
            for (const [gp, Zp] of op) this.lastSynced[gp] !== Zp && (await (0, Np.F)(pp, gp, Zp), this.lastSynced = {
              ...this.lastSynced,
              [gp]: Zp
            })
          }
        } catch (op) {
          console.error("[WorldCodeDirectorySync] Failed to write remote doc to disk", op), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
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
            await this.onDiskFilesChanged(await (0, Np.r)(this.handle))
          } catch (pp) {
            console.error("[WorldCodeDirectorySync] Failed to re-check disk after sync", pp)
          } finally {
            this.recheckingDisk = !1
          }
        }
      }
      async runInitialReconcileAndSync() {
        if (this.handle && !this.reconcileInFlight) {
          this.reconcileInFlight = !0;
          try {
            if (!await (0, Np.f)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
            await this.bridge.pullLobbyFiles();
            const op = this.bridge.getLobbyFiles(),
              gp = await (0, Np.r)(this.handle);
            for (const pp of Object.keys(op).filter(Pp.c)) {
              if (gp[pp] === Np.j) return void this.bridge.setMessage(`Move ${pp} outside the linked folder before syncing its placeholder.`, "warning");
              gp[pp] = Pp.j
            }
            if (go(gp, op)) {
              for (const pp of Object.keys(op).filter(Pp.c)) await (0, Np.F)(this.handle, pp, Pp.j);
              return this.lastSynced = {
                ...gp
              }, void this.beginWatch()
            }
            const Zp = await this.promptReconcile(function(pp) {
              return null !== (0, Ap.b)(pp)
            }(gp));
            if ("unlink" === Zp) return void await this.unlinkFolder();
            if ("dismissed" === Zp) return void(this.reconcileSettled = !0);
            this.applying = !0;
            try {
              if ("local" === Zp) {
                if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), void(this.reconcileSettled = !0);
                await this.applyLocalTreeToLobby(gp);
                for (const pp of Object.keys(op).filter(Pp.c)) await (0, Np.F)(this.handle, pp, Pp.j);
                this.lastSynced = {
                  ...await (0, Np.r)(this.handle)
                }
              } else await (0, Np.I)(this.handle, op), this.lastSynced = {
                ...op
              }
            } catch (pp) {
              return console.error("[WorldCodeDirectorySync] Reconcile failed", pp), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning"), void(this.reconcileSettled = !0)
            } finally {
              this.applying = !1, this.settleAfterApplying()
            }
            this.beginWatch()
          } finally {
            this.reconcileInFlight = !1
          }
        }
      }
      async promptReconcile(pp) {
        return await new Promise((op => {
          const gp = [{
              choice: "local",
              Button: Cp.d,
              labelKey: "directorySyncUseLocal",
              descriptionKey: "directorySyncUseLocalDescription"
            }, {
              choice: "live",
              Button: Cp.d,
              labelKey: "directorySyncUseLive",
              descriptionKey: "directorySyncUseLiveDescription"
            }, {
              choice: "unlink",
              Button: Cp.d,
              labelKey: "directorySyncUseUnlink",
              descriptionKey: "directorySyncUseUnlinkDescription"
            }],
            Zp = (0, mp.jsxs)("div", {
              className: "CodeEditorDirectorySyncPrompt",
              children: [(0, mp.jsx)(oo.b, {
                children: this.bridge.t("codeEditor:directorySyncDifferTitle")
              }), (0, mp.jsx)("div", {
                className: "CodeEditorDirectorySyncPromptBody",
                children: pp ? this.bridge.t("codeEditor:directorySyncDifferBody") : this.bridge.t("codeEditor:directorySyncLocalInvalidEntry")
              }), (0, mp.jsx)("div", {
                className: "CodeEditorDirectorySyncOptions",
                children: gp.filter((op => "local" !== op.choice || pp)).map((pp => {
                  let {
                    choice: gp,
                    Button: Zp,
                    labelKey: zp,
                    descriptionKey: Op
                  } = pp;
                  return (0, mp.jsxs)("div", {
                    className: "CodeEditorDirectorySyncOption",
                    children: [(0, mp.jsx)(Zp, {
                      className: "CodeEditorButton",
                      onClick: () => {
                        (pp => {
                          Tp.tearDownNotification(), op(pp)
                        })(gp)
                      },
                      children: this.bridge.t(`codeEditor:${zp}`)
                    }), (0, mp.jsx)("div", {
                      className: "CodeEditorDirectorySyncOptionDescription",
                      children: this.bridge.t(`codeEditor:${Op}`)
                    })]
                  }, gp)
                }))
              })]
            }),
            Tp = Mp.NotificationProvider.showCustomPopup({
              body: Zp,
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "worldCodeDirectorySync",
              middleScreenPopupContainerClassName: xp.d
            });
          Tp.getResult().then((pp => {
            "notificationTornDown" === pp && op("dismissed")
          }))
        }))
      }
      beginWatch() {
        this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, Np.A)(this.handle, (pp => {
          this.onDiskFilesChanged(pp)
        })), this.lobbyPollTimer = setInterval((() => {
          this.pollRemoteLobbyFiles()
        }), 2e3))
      }
      async pollRemoteLobbyFiles() {
        if (this.running && !this.applying) try {
          await this.bridge.pullLobbyFiles()
        } catch (pp) {
          console.error("[WorldCodeDirectorySync] Lobby poll failed", pp)
        }
      }
      async onDiskFilesChanged(pp) {
        if (!this.running || !this.handle || this.applying) return;
        if (!this.bridge.canEditCode()) return;
        const op = this.bridge.getLobbyFiles();
        let gp = To(pp, this.lastSynced);
        for (const zp in op)
          if ((0, Pp.c)(zp) && gp[zp] === Np.j) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
        const Zp = Object.keys(gp).filter((pp => (0, Pp.c)(pp) && !(pp in op)));
        Zp.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
        for (const zp of Object.keys(op).filter(Pp.c))(zp in gp || Zp.length > 0 || !(zp in this.lastSynced)) && (gp[zp] = Pp.j);
        if (!go(gp, pp)) {
          this.applying = !0;
          try {
            await this.persistEntryRepair(pp, gp), gp = To(await (0, Np.r)(this.handle), this.lastSynced)
          } finally {
            this.applying = !1
          }
        }
        if (!go(gp, this.lastSynced)) {
          this.applying = !0;
          try {
            const pp = Zo(this.lastSynced, gp);
            if (await this.pushDiskDeltaToLobby(gp, op), null !== this.lastLobbySeen)
              for (const gp of [...pp.creates, ...pp.updates, ...pp.deletes])(0, Pp.c)(gp) || (gp in op ? this.lastLobbySeen[gp] = op[gp] : delete this.lastLobbySeen[gp]);
            this.lastSynced = {
              ...gp
            }
          } catch (Tp) {
            console.error("[WorldCodeDirectorySync] Disk\u2192lobby sync failed", Tp), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async persistEntryRepair(pp, op) {
        if (this.handle) {
          for (const gp of Object.keys(pp)) gp in op || await (0, Np.t)(this.handle, gp);
          for (const [gp, Zp] of Object.entries(op)) pp[gp] !== Zp && await (0, Np.F)(this.handle, gp, Zp)
        }
      }
      async applyRemoteTreeToDisk(pp) {
        if (!this.handle) return;
        const op = this.lastLobbySeen;
        if (null === op) return void(this.lastLobbySeen = {
          ...pp
        });
        const gp = Object.keys(pp).filter((gp => op[gp] !== pp[gp])),
          Zp = Object.keys(op).filter((op => !(op in pp)));
        if (0 !== gp.length || 0 !== Zp.length) {
          this.applying = !0;
          try {
            for (const op of [...Zp, ...gp]) try {
              if (op in pp) await (0, Np.F)(this.handle, op, pp[op]), this.lastSynced = {
                ...this.lastSynced,
                [op]: pp[op]
              }, this.lastLobbySeen = {
                ...this.lastLobbySeen,
                [op]: pp[op]
              };
              else {
                await (0, Np.t)(this.handle, op);
                const pp = {
                  ...this.lastSynced
                };
                delete pp[op], this.lastSynced = pp;
                const gp = {
                  ...this.lastLobbySeen
                };
                delete gp[op], this.lastLobbySeen = gp
              }
            } catch (Tp) {
              console.error("[WorldCodeDirectorySync] Lobby\u2192disk sync failed", Tp), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
            }
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async renameLobbyEntryIfSwitched(pp, op) {
        const gp = function(pp, op) {
          const gp = (0, Ap.b)(pp),
            Zp = (0, Ap.b)(op);
          return gp && Zp && gp !== Zp ? {
            from: gp,
            to: Zp
          } : null
        }(pp, op);
        return !!gp && (this.bridge.renameFile(gp.from, gp.to), await this.bridge.waitForLobbyPath(gp.to, !0), !0)
      }
      async applyLocalTreeToLobby(pp) {
        var op;
        const gp = this.bridge.getActivePath();
        await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), pp);
        const Zp = this.bridge.getLobbyFiles(),
          Tp = Zo(Zp, pp),
          zp = zo(Tp.deletes, Zp);
        for (const Bp of Tp.creates)(0, Pp.c)(Bp) || (this.bridge.createFile(Bp, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(Bp, !0));
        for (const Bp of zp)(0, Pp.c)(Bp) || (this.bridge.deleteFile(Bp), await this.bridge.waitForLobbyPath(Bp, !1));
        if (!(0, Ap.b)(this.bridge.getLobbyFiles()) && !(0, Ap.b)(pp)) {
          if (this.bridge.createFile(Rp.f, {
              focus: !1
            }), await this.bridge.waitForLobbyPath(Rp.f, !0), !this.handle) return;
          await (0, Np.F)(this.handle, Rp.f, ""), pp = {
            ...pp,
            [Rp.f]: ""
          }
        }
        const Op = this.bridge.getLobbyFiles();
        for (const Bp of Object.keys(pp))(0, Pp.c)(Bp) || Op[Bp] !== pp[Bp] && await Oo(this.bridge, Bp, pp[Bp]);
        const Dp = this.bridge.getLobbyFiles(),
          ap = gp in Dp ? gp : null !== (op = (0, Ap.b)(Dp)) && void 0 !== op ? op : Rp.f;
        await this.bridge.ensureJoined(ap)
      }
      async pushDiskDeltaToLobby(pp, op) {
        const gp = this.bridge.getActivePath(),
          Zp = await this.renameLobbyEntryIfSwitched(op, pp) ? this.bridge.getLobbyFiles() : op,
          Tp = Zo(this.lastSynced, pp),
          zp = zo(Tp.deletes, Zp).filter((pp => pp in Zp));
        for (const Op of Tp.creates)(0, Pp.c)(Op) || (Op in this.bridge.getLobbyFiles() || (this.bridge.createFile(Op, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(Op, !0)), await Oo(this.bridge, Op, pp[Op]));
        for (const Op of zp)(0, Pp.c)(Op) ? await this.bridge.deleteSchematic(Op) : (this.bridge.deleteFile(Op), await this.bridge.waitForLobbyPath(Op, !1));
        for (const Op of Tp.updates)(0, Pp.c)(Op) || await Oo(this.bridge, Op, pp[Op]);
        gp in this.bridge.getLobbyFiles() && this.bridge.getActivePath() !== gp && await this.bridge.ensureJoined(gp)
      }
    }
    var ao = gp(1531);

    function Bo() {
      const {
        websocketUrl: pp,
        gameNameWithVariation: op,
        lobbyName: gp
      } = Dp.gameBridge.latest("connectedGame");
      return {
        gsUrl: ao.clientSideServerUrls.getHttpUrlFromWebSocketUrl(pp),
        gameNameWithVariation: op,
        lobbyName: gp
      }
    }
    async function Io(pp) {
      const {
        gsUrl: op,
        gameNameWithVariation: gp,
        lobbyName: Zp
      } = Bo();
      return await (0, lp.postBinaryWithMetricsCookiesAndCustomResponse)(`${op}/code/schematics`, Ip._c.schematics.toBuffer({
        gameNameWithVariation: gp,
        lobbyName: Zp,
        request: JSON.stringify(pp)
      }), {
        retries: 0
      }, lp.HttpPayloadType.json)
    }
    var bo = gp(762),
      jo = gp(2279),
      qo = gp(37602);

    function Co(pp) {
      let {
        path: op,
        revision: gp
      } = pp;
      const [Tp, zp] = (0, Zp.useState)(""), [Op, Dp] = (0, Zp.useState)(!1), [ap, Bp] = (0, Zp.useState)(0);
      return (0, Zp.useEffect)((() => {
        let pp = !1;
        return zp(""), Dp(!1), Io({
          action: "preview",
          path: op
        }).then((op => {
          pp || zp(`data:image/webp;base64,${op.previewBase64}`)
        })).catch((op => {
          console.error("Could not load schematic preview", op), pp || Dp(!0)
        })), () => {
          pp = !0
        }
      }), [op, gp, ap]), (0, mp.jsxs)("div", {
        className: "SchematicPreview",
        children: [Tp && (0, mp.jsx)("img", {
          src: Tp,
          alt: `Preview of ${op}`
        }), !Tp && !Op && (0, mp.jsx)(rp.d, {
          loaderType: "Secondary"
        }), Op && (0, mp.jsxs)(mp.Fragment, {
          children: [(0, mp.jsx)("div", {
            className: "SmallTextLight",
            role: "status",
            children: "Preview unavailable."
          }), (0, mp.jsx)(Cp.d, {
            onClick: () => {
              Bp(ap + 1)
            },
            children: "Retry preview"
          })]
        })]
      })
    }
    var io = gp(5889);

    function Uo(pp) {
      var op;
      let {
        initialPath: gp,
        onChanged: Tp,
        onClose: zp
      } = pp;
      const Op = "" === gp,
        [Dp, ap] = (0, Zp.useState)(null),
        [Bp, Ip] = (0, Zp.useState)(gp),
        [bp, jp] = (0, Zp.useState)(!1),
        [qp, ip] = (0, Zp.useState)(!1),
        [Up, rp] = (0, Zp.useState)(null),
        [dp, Vp] = (0, Zp.useState)(!1),
        [vp, Sp] = (0, Zp.useState)(""),
        Rp = (0, Zp.useRef)(null),
        Fp = (0, Zp.useRef)(!1),
        Ap = (0, Zp.useRef)(!0);
      (0, Zp.useEffect)((() => (Ap.current = !0, Io({
        action: "state"
      }).then((pp => {
        Ap.current && ap(pp)
      })).catch((pp => {
        console.error("Could not load schematic assets", pp), Ap.current && Sp("Could not load schematics. Reopen this panel to retry.")
      })), () => {
        Ap.current = !1
      })), []);
      const yp = null === Dp || void 0 === Dp ? void 0 : Dp.assets[gp],
        sp = Object.keys(null !== (op = null === Dp || void 0 === Dp ? void 0 : Dp.assets) && void 0 !== op ? op : {}).length,
        Jp = Bp.trim(),
        Lp = Jp ? (0, Pp.c)(Jp) ? null !== Dp && void 0 !== Dp && Dp.assets[Jp] && (Op || Jp !== gp) ? "A schematic already uses that path." : "" : "Use a relative path ending in .bloxdschem." : "",
        kp = !!Jp && !Lp && (Op ? sp < Pp.d : Jp !== gp),
        Mp = dp || !Dp;
      async function np(pp) {
        if (!Fp.current && Ap.current) {
          Fp.current = !0, Vp(!0), Sp("");
          try {
            const op = await Io({
              ...pp,
              expectedRevision: Dp.revision
            });
            Tp(op), Ap.current && zp()
          } catch (gp) {
            var op;
            if (console.error("Schematic asset operation failed", gp), Ap.current) Sp(gp instanceof bo.b ? null !== (op = gp.errorMessageForUser) && void 0 !== op ? op : gp.message : String(gp));
            try {
              const pp = await Io({
                action: "state"
              });
              Tp(pp), Ap.current && ap(pp)
            } catch (Zp) {
              console.error("Could not refresh schematic assets", Zp)
            }
          } finally {
            Fp.current = !1, Ap.current && Vp(!1)
          }
        }
      }
      return (0, mp.jsxs)("div", {
        className: "WorldCodeSchematicPanel InputGenericPopup PromptGenericPopup FileTreePathPopup",
        children: [(0, mp.jsx)(oo.b, {
          children: Op ? "New schematic" : bp ? "Rename schematic" : "Schematic"
        }), vp && (0, mp.jsx)("div", {
          className: "InputGenericPopupError SmallTextLight",
          role: "alert",
          children: vp
        }), !Dp && !vp && (0, mp.jsx)("div", {
          className: "SmallTextLight",
          children: "Loading schematic\u2026"
        }), (0, mp.jsxs)("fieldset", {
          disabled: Mp,
          children: [Op || bp ? (0, mp.jsxs)("label", {
            className: "SchematicField",
            children: [(0, mp.jsx)("span", {
              className: "SmallTextBold",
              children: "Project path"
            }), (0, mp.jsx)("div", {
              className: "InputGenericPopupInputRow",
              children: (0, mp.jsx)(jo.b, {
                className: "InputGenericPopupInput",
                defaultValue: gp,
                placeholderText: "maps/arena.bloxdschem",
                maxLength: 64,
                onValueChange: Ip
              }, bp ? "rename" : "create")
            })]
          }) : (0, mp.jsx)("div", {
            className: "SchematicPath SmallTextBold",
            children: gp
          }), (Op || bp) && Lp && (0, mp.jsx)("div", {
            className: "InputGenericPopupError SmallTextLight",
            role: "alert",
            children: Lp
          }), Op ? (0, mp.jsxs)(mp.Fragment, {
            children: [sp >= Pp.d && (0, mp.jsxs)("div", {
              className: "SmallTextLight",
              children: ["Delete a schematic before adding another (", Pp.d, " maximum)."]
            }), qp ? (0, mp.jsxs)(mp.Fragment, {
              children: [(0, mp.jsx)("div", {
                className: "SmallTextBold",
                children: "Choose from profile"
              }), (0, mp.jsx)("div", {
                className: "SchematicProfilePicker",
                "aria-disabled": Mp || !kp,
                children: (0, mp.jsx)(qo.b, {
                  loading: null === Up,
                  schematics: null !== Up && void 0 !== Up ? Up : [],
                  disableAutoExport: !0,
                  onSchematicPicked: pp => {
                    !Mp && kp && np({
                      action: "profile",
                      path: Jp,
                      schematicId: pp.schematicId
                    })
                  }
                })
              }), (0, mp.jsx)("div", {
                className: "InputGenericPopupButtons",
                children: (0, mp.jsx)(Cp.d, {
                  className: "InputGenericPopupButton",
                  disabled: Mp,
                  onClick: () => {
                    ip(!1)
                  },
                  children: "Back"
                })
              })]
            }) : (0, mp.jsxs)("div", {
              className: "InputGenericPopupButtons",
              children: [(0, mp.jsx)(Cp.d, {
                className: "InputGenericPopupButton",
                disabled: Mp || !kp,
                onClick: () => {
                  (0, io.f)(Rp.current)
                },
                children: "Upload Schematic"
              }), (0, mp.jsx)(Cp.d, {
                className: "InputGenericPopupButton",
                disabled: Mp || !kp,
                onClick: () => {
                  !async function() {
                    if (ip(!0), Sp(""), !Up) try {
                      const pp = await (0, lp.postJsonWithMetricsCookiesAndJsonResponse)(`${ao.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
                        retries: 0,
                        minTimeout: 3e3
                      });
                      Ap.current && rp(pp)
                    } catch (pp) {
                      console.error("Could not load profile schematics", pp), Ap.current && (ip(!1), Sp("Could not load your schematics. Try again."))
                    }
                  }()
                },
                children: "Choose from profile"
              })]
            }), (0, mp.jsx)("input", {
              ref: Rp,
              type: "file",
              accept: ".bloxdschem",
              hidden: !0,
              onChange: pp => {
                var op;
                const gp = null === (op = pp.target.files) || void 0 === op ? void 0 : op[0];
                if (pp.target.value = "", !gp) return;
                if (gp.size > Pp.f) return void Sp("The schematic file is too large.");
                const Zp = Jp;
                Vp(!0);
                const Tp = new FileReader;
                Tp.onload = () => {
                  np({
                    action: "upload",
                    path: Zp,
                    base64: String(Tp.result).split(",")[1]
                  })
                }, Tp.onerror = () => {
                  console.error("Could not read schematic file", Tp.error), Ap.current && (Vp(!1), Sp("Could not read the selected file."))
                }, Tp.readAsDataURL(gp)
              }
            })]
          }) : yp ? (0, mp.jsxs)(mp.Fragment, {
            children: [!bp && (0, mp.jsx)(Co, {
              path: gp,
              revision: Dp.revision
            }), !bp && (0, mp.jsxs)("p", {
              className: "SchematicDetails SmallTextLight",
              children: [Math.ceil(yp.byteSize / 1024), " KB \xb7 ", yp.dimensions.join(" \xd7 "), " blocks"]
            }), (0, mp.jsx)("div", {
              className: "InputGenericPopupButtons",
              children: bp ? (0, mp.jsxs)(mp.Fragment, {
                children: [(0, mp.jsx)(Cp.d, {
                  className: "InputGenericPopupButton",
                  disabled: Mp || !kp,
                  onClick: () => {
                    np({
                      action: "rename",
                      path: gp,
                      newPath: Jp
                    })
                  },
                  children: "Rename"
                }), (0, mp.jsx)(Cp.d, {
                  className: "InputGenericPopupButton",
                  disabled: Mp,
                  onClick: () => {
                    jp(!1), Ip(gp)
                  },
                  children: "Cancel"
                })]
              }) : (0, mp.jsxs)(mp.Fragment, {
                children: [(0, mp.jsx)(Cp.d, {
                  className: "InputGenericPopupButton",
                  disabled: Mp,
                  onClick: () => {
                    jp(!0)
                  },
                  children: "Rename"
                }), (0, mp.jsx)(Cp.T, {
                  className: "InputGenericPopupButton",
                  disabled: Mp,
                  onClick: () => {
                    np({
                      action: "remove",
                      path: gp
                    })
                  },
                  children: "Delete"
                })]
              })
            })]
          }) : Dp && (0, mp.jsx)("div", {
            className: "SmallTextLight",
            children: "This schematic is no longer in the project."
          })]
        })]
      })
    }

    function ro(pp) {
      if ("string" !== typeof pp) return null;
      try {
        const op = JSON.parse(pp);
        return (0, Ap.h)(null === op || void 0 === op ? void 0 : op.worldCodeEngine) && "boolean" === typeof op.engineLocked && function(pp) {
          if (null === pp) return !0;
          const op = null === pp || void 0 === pp ? void 0 : pp.location;
          return "string" === typeof(null === pp || void 0 === pp ? void 0 : pp.reason) && (null === op || "string" === typeof(null === op || void 0 === op ? void 0 : op.path) && Number.isInteger(op.line))
        }(op.fallback) ? op : (console.error("[CodeCollab] Malformed engine settings", pp), null)
      } catch (op) {
        return console.error("[CodeCollab] Failed to parse engine settings", op), null
      }
    }

    function Vo(pp) {
      let {
        length: op,
        worldCodeOtherFilesLength: gp
      } = pp;
      const {
        t: Zp,
        selectedLanguage: Tp
      } = (0, vp.D)(), zp = void 0 !== gp, Op = zp ? (ap = gp, (Dp = op) >= (0, sp.t)(ap) ? "full" : Dp + ap >= 48e4 ? "counter" : "none") : function(pp) {
        return pp >= sp.d ? "full" : pp >= 3e4 ? "counter" : "none"
      }(op);
      var Dp, ap;
      const Bp = "full" === Op ? zp ? "codeEditor:worldCodeFull" : "codeEditor:codeBlockFull" : "codeEditor:codeBlockLength",
        Ip = (0, vp.o)(Tp.code, Bp),
        lp = (zp ? sp.z : sp.d).toLocaleString(Ip),
        bp = zp ? op + gp : op;
      return (0, mp.jsxs)(mp.Fragment, {
        children: ["counter" === Op && (0, mp.jsx)("div", {
          className: "CodeEditorLengthNotice CodeEditorLengthCounter",
          children: Zp(Bp, {
            length: bp.toLocaleString(Ip),
            max: lp
          })
        }), (0, mp.jsx)("div", {
          className: "full" === Op ? "CodeEditorLengthNotice" : void 0,
          role: "status",
          children: "full" === Op && Zp(Bp, {
            max: lp
          })
        })]
      })
    }

    function vo(pp) {
      let {
        fallback: op,
        onGoToLine: gp
      } = pp;
      const {
        t: Zp
      } = (0, vp.D)(), {
        location: Tp
      } = op;
      return (0, mp.jsxs)("div", {
        className: "CodeEditorEngineNotice",
        children: [Zp("codeEditorEngine:notice", {
          reason: op.reason
        }), Tp && (0, mp.jsxs)(mp.Fragment, {
          children: [" ", (0, mp.jsx)("button", {
            type: "button",
            className: "CodeEditorEngineNoticeLink",
            onClick: () => {
              gp(Tp.path, Tp.line)
            },
            children: Zp("codeEditorEngine:goToLine", {
              line: String(Tp.line)
            })
          })]
        })]
      })
    }
    var So = gp(7561),
      Ro = gp(6499),
      Fo = gp(41685),
      Ao = gp(41694),
      yo = gp(41702),
      so = gp(41707),
      Jo = gp(79),
      Lo = gp(1205),
      ko = gp(41709);
    const Mo = ["chat", "worldView", "docs", "ai"],
      no = {
        chat: "codeEditorChat:title",
        worldView: "codeEditorWorld:title",
        docs: "general:docs",
        ai: "codeEditorWorld:aiPane"
      },
      Xo = ["left", "right", "top", "bottom"];

    function mo(pp) {
      return {
        ids: [pp],
        active: pp
      }
    }
    const Wo = {
      left: [mo("chat")],
      right: [mo("worldView"), mo("docs"), mo("ai")],
      top: [],
      bottom: []
    };

    function co(pp) {
      return "left" === pp || "right" === pp
    }

    function Go(pp, op) {
      return Xo.find((gp => pp[gp].some((pp => pp.ids.includes(op)))))
    }

    function wo(pp, op) {
      return pp[Go(pp, op)].find((pp => pp.ids.includes(op)))
    }

    function Po(pp, op) {
      return Object.fromEntries(Xo.map((gp => [gp, pp[gp].map(op).filter((pp => pp.ids.length > 0))])))
    }

    function Ho(pp, op) {
      const gp = pp.ids.indexOf(op);
      if (-1 === gp) return pp;
      const Zp = pp.ids.filter((pp => pp !== op));
      return {
        ids: Zp,
        active: pp.active === op ? Zp[Math.min(gp, Zp.length - 1)] : pp.active
      }
    }

    function uo(pp, op, gp) {
      if ("join" in gp) return gp.join === op ? pp : Po(pp, (pp => {
        const Zp = Ho(pp, op);
        return Zp.ids.includes(gp.join) ? {
          ids: [...Zp.ids, op],
          active: op
        } : Zp
      }));
      const Zp = Po(pp, (pp => Ho(pp, op)));
      return Zp[gp.dock].push(mo(op)), Zp
    }

    function Yo(pp, op) {
      return wo(pp, op).active === op ? pp : Po(pp, (pp => pp.ids.includes(op) ? {
        ...pp,
        active: op
      } : pp))
    }

    function xo(pp, op) {
      return Po(pp, (pp => {
        const gp = pp.ids.filter((pp => op.includes(pp)));
        return {
          ids: gp,
          active: gp.includes(pp.active) ? pp.active : gp[0]
        }
      }))
    }

    function Qo(pp, op) {
      return Xo.every((gp => pp[gp].length === op[gp].length && pp[gp].every(((pp, Zp) => {
        const Tp = op[gp][Zp];
        return pp.active === Tp.active && pp.ids.length === Tp.ids.length && pp.ids.every(((pp, op) => Tp.ids[op] === pp))
      }))))
    }
    const Eo = new yo.e("codeEditorPanelDocks", Wo, (function(pp) {
      if ("object" !== typeof pp || null === pp) return null;
      const op = new Set,
        gp = Object.fromEntries(Xo.map((gp => {
          const Zp = pp[gp],
            Tp = (Array.isArray(Zp) ? Zp : []).flatMap((pp => {
              if ("object" !== typeof pp || null === pp) return [];
              const {
                ids: gp,
                active: Zp
              } = pp, Tp = (Array.isArray(gp) ? gp : []).filter((pp => !(!Mo.includes(pp) || op.has(pp)) && (op.add(pp), !0)));
              return 0 === Tp.length ? [] : [{
                ids: Tp,
                active: Tp.includes(Zp) ? Zp : Tp[0]
              }]
            }));
          return [gp, Tp]
        })));
      for (const Zp of Mo) op.has(Zp) || gp[Go(Wo, Zp)].push(mo(Zp));
      return gp
    }));

    function ho(pp) {
      Eo.set(Yo(Eo.get(), pp))
    }
    const to = {
      chat: "comment-dots",
      worldView: "globe",
      docs: "file-lines",
      ai: "sparkle"
    };

    function eo(pp) {
      let {
        ids: op,
        front: gp,
        closers: Zp,
        activate: Tp,
        onPress: zp,
        consumeClick: Op
      } = pp;
      const {
        t: Dp
      } = (0, vp.D)();
      return (0, mp.jsx)("div", {
        className: "PanelTabStrip",
        role: "tablist",
        "data-pad-tabs": "2",
        children: op.map((pp => {
          const op = Dp(no[pp]),
            ap = Zp[pp],
            Bp = "worldView" === pp && pp !== gp;
          return (0, mp.jsxs)("div", {
            className: Vp()("PanelTab", {
              Front: pp === gp,
              Closable: !!ap,
              Paused: Bp
            }),
            children: [(0, mp.jsxs)("button", {
              type: "button",
              className: "PanelTabButton",
              role: "tab",
              "aria-selected": pp === gp,
              "data-pad-tab": !0,
              "data-pad-selected": pp === gp ? "true" : "false",
              "data-pad-key": `panelTab-${pp}`,
              onPointerDown: zp && (op => {
                zp(pp, op)
              }),
              onClick: () => {
                Op() || Tp(pp)
              },
              children: [zp && (0, mp.jsx)(Lp.e, {
                name: "grip-dots-vertical",
                className: "PanelTabGrip"
              }), (0, mp.jsx)(Lp.e, {
                name: Bp ? "pause" : to[pp]
              }), (0, mp.jsx)("span", {
                className: "PanelTabTitle",
                children: Bp ? Dp("codeEditorPanels:worldPaused") : op
              })]
            }), ap && (0, mp.jsx)("button", {
              type: "button",
              className: "PanelTabClose",
              "aria-label": Dp("codeEditorPanels:closeTab", {
                panel: op
              }),
              onClick: ap,
              children: (0, mp.jsx)(Lp.e, {
                name: "xmark"
              })
            })]
          }, pp)
        }))
      })
    }
    const fo = [
        ["worldView", "max(18rem, 40%)"],
        ["docs", "40%"],
        ["ai", "max(18rem, 36%)"],
        ["chat", "max(16rem, 24%)"]
      ],
      Ko = ["ai", "docs"];

    function No(pp) {
      return pp.some((pp => Ko.includes(pp))) ? "max(18rem, 38%)" : "max(12rem, 30%)"
    }

    function pg(pp) {
      let {
        id: op,
        host: gp,
        front: Tp
      } = pp;
      const zp = (0, Zp.useRef)(null);
      return (0, Zp.useLayoutEffect)((() => {
        const pp = zp.current;
        return pp.appendChild(gp), () => {
          pp.removeChild(gp)
        }
      }), [gp]), (0, mp.jsx)("div", {
        ref: zp,
        className: Vp()("CodeEditorPanelSlot", {
          Behind: !Tp
        }),
        "data-panel-id": op
      })
    }

    function og(pp) {
      let {
        dock: op,
        groups: gp,
        groupKey: Zp,
        size: Tp,
        hostFor: zp,
        closers: Op,
        worldExpanded: Dp,
        movable: ap,
        onPress: Bp,
        consumeClick: Ip,
        activate: lp,
        hint: jp
      } = pp;
      const qp = co(op),
        Cp = gp.some((pp => "worldView" === pp.active)),
        ip = Cp && Dp,
        Up = pp => gp.some((op => op.ids.includes(pp)));
      return (0, mp.jsx)(ko.b, {
        side: op,
        defaultSize: Tp,
        covers: ip ? "always" : Up("worldView") || Up("ai") ? "narrow" : void 0,
        className: Vp()({
          HoldsWorld: Up("worldView")
        }),
        children: (0, mp.jsx)("div", {
          className: Vp()("CodeEditorDock", qp ? "Vertical" : "Horizontal", {
            WorldInFront: Cp,
            WorldExpanded: ip,
            Movable: ap
          }),
          "data-dock": op,
          children: gp.map(((pp, op) => {
            const Tp = op === gp.length - 1,
              Dp = pp.active,
              Cp = pp.ids.length > 1,
              ip = "worldView" === Dp && !Cp && qp ? void 0 : 100 / gp.length + "%";
            return (0, mp.jsx)(ko.b, {
              side: Tp ? void 0 : qp ? "top" : "left",
              defaultSize: Tp ? void 0 : ip,
              onClose: Cp ? void 0 : Op[Dp],
              className: Vp()("CodeEditorDockedPanel", {
                DockedWorld: "worldView" === Dp,
                Tabbed: Cp
              }),
              children: (0, mp.jsxs)("div", {
                className: "CodeEditorPanelGroup",
                "data-group-front": Dp,
                children: [Cp && (0, mp.jsx)(eo, {
                  ids: pp.ids,
                  front: Dp,
                  closers: Op,
                  activate: lp,
                  onPress: ap ? Bp : void 0,
                  consumeClick: Ip
                }), (0, mp.jsx)("div", {
                  className: "CodeEditorPanelGroupBody",
                  children: pp.ids.map((pp => (0, mp.jsx)(pg, {
                    id: pp,
                    host: zp(pp),
                    front: pp === Dp
                  }, pp)))
                }), (null === jp || void 0 === jp ? void 0 : jp.front) === Dp && (0, mp.jsx)(bp.b, {
                  level: 2,
                  className: "CodeEditorPanelGroupHint",
                  children: jp.content
                })]
              })
            }, Zp(pp))
          }))
        })
      })
    }
    const gg = 40,
      Zg = {
        left: [-1, 0],
        right: [1, 0],
        top: [0, -1],
        bottom: [0, 1]
      };

    function Tg(pp) {
      return [pp.left + pp.width / 2, pp.top + pp.height / 2]
    }

    function zg(pp) {
      const [op, gp] = Tg(pp);
      return {
        left: op - 70,
        top: gp - 70,
        width: 140,
        height: 140
      }
    }

    function Og(pp, op) {
      const {
        left: gp,
        top: Zp,
        width: Tp,
        height: zp
      } = pp;
      return op ? {
        left: gp,
        top: Zp + zp / 2,
        width: Tp,
        height: zp / 2
      } : {
        left: gp + Tp / 2,
        top: Zp,
        width: Tp / 2,
        height: zp
      }
    }

    function Dg(pp, op) {
      let {
        main: gp,
        centre: Zp
      } = op;
      if (co(pp)) {
        const op = .3 * Zp.width;
        return {
          left: "left" === pp ? Zp.left : Zp.left + Zp.width - op,
          top: gp.top,
          width: op,
          height: gp.height
        }
      }
      const Tp = .3 * Zp.height;
      return {
        left: Zp.left,
        top: "top" === pp ? Zp.top : Zp.top + Zp.height - Tp,
        width: Zp.width,
        height: Tp
      }
    }

    function ag(pp, op, gp, Zp) {
      return co(pp) ? gp.codeWidth + Zp - op.width < 280 : gp.code.height + Zp - op.height < 160
    }

    function Bg(pp, op, gp) {
      const [Zp, Tp] = Tg(op), zp = pp.filter((pp => "worldView" !== pp));
      let Op = null,
        Dp = 1 / 0;
      for (const ap of zp.length > 0 ? zp : pp) {
        const pp = gp.groups[ap];
        if (pp) {
          const [op, gp] = Tg(pp), zp = Math.hypot(op - Zp, gp - Tp);
          zp < Dp && (Op = ap, Dp = zp)
        }
      }
      return Op
    }

    function Ig(pp, op, gp, Zp) {
      const Tp = xo(pp, op),
        zp = Xo.flatMap((pp => Tp[pp].filter((pp => !pp.ids.includes(gp))).map((pp => pp.active)))),
        Op = pp => Tp[pp].filter((pp => pp.ids.some((pp => pp !== gp)))).length + 1,
        Dp = Go(pp, gp),
        ap = 1 === Tp[Dp].length && 1 === Tp[Dp][0].ids.length && !!Zp.docks[Dp],
        Bp = pp => ap && co(pp) === co(Dp) ? co(pp) ? Zp.docks[Dp].width : Zp.docks[Dp].height : 0,
        Ip = Tp[Dp].some((pp => 1 === pp.ids.length && pp.ids[0] === gp)),
        lp = pp => {
          const op = Zp.docks[pp];
          if (!op || pp === Dp && Ip) return !1;
          const zp = ((pp, op) => {
            const zp = Tp[pp].findIndex((pp => pp.ids.includes("worldView"))),
              Op = Tp[pp][zp],
              Dp = null === Op || void 0 === Op ? void 0 : Op.ids.filter((pp => pp !== gp));
            return co(pp) && "worldView" !== gp && "worldView" === (null === Dp || void 0 === Dp ? void 0 : Dp.join()) ? 1 === Op.ids.length && zp < Tp[pp].length - 1 ? Zp.groups.worldView.height : Math.min(9 * op.width / 16, op.height / 2) : 0
          })(pp, op);
          return ((co(pp) ? op.height : op.width) - zp) / (Op(pp) - (zp > 0 ? 1 : 0)) < 160
        },
        bp = [],
        jp = (zp, Op) => {
          var Dp;
          Op ? bp.push({
            ...zp,
            place: {
              join: Op
            },
            preview: Zp.groups[Op],
            keepsCodeRoom: !0
          }) : (Dp = zp.place, Qo(xo(uo(pp, gp, Dp), op), Tp) || bp.push({
            ...zp,
            keepsCodeRoom: !1
          }))
        },
        [qp, Cp] = Tg(Zp.main),
        [ip, Up] = Tg(Zp.code),
        rp = {
          left: [Zp.main.left + 10 + 20, Cp],
          right: [Zp.main.left + Zp.main.width - 10 - 20, Cp],
          top: [qp, Zp.main.top + 10 + 20],
          bottom: [qp, Zp.main.top + Zp.main.height - 10 - 20]
        };
      for (const dp of Xo) {
        const pp = {
            dock: dp
          },
          op = Zp.docks[dp],
          gp = Op(dp) > 1 && op ? Og(op, co(dp)) : Dg(dp, Zp),
          Dp = (0 === Tp[dp].length ? ag(dp, gp, Zp, Bp(dp)) : lp(dp)) ? Bg(zp, gp, Zp) : null,
          [ap, Ip] = Zg[dp];
        jp({
          key: `edge-${dp}`,
          kind: "edge",
          arrow: dp,
          x: rp[dp][0],
          y: rp[dp][1],
          place: pp,
          preview: gp
        }, Dp), jp({
          key: `compass-${dp}`,
          kind: "compass",
          arrow: dp,
          x: ip + 44 * ap,
          y: Up + 44 * Ip,
          place: pp,
          preview: gp
        }, Dp)
      }
      for (const dp of zp) {
        const pp = Zp.groups[dp];
        if (pp) {
          const [op, gp] = Tg(pp);
          bp.push({
            key: `tab-${dp}`,
            kind: "tab",
            arrow: null,
            x: op,
            y: gp,
            place: {
              join: dp
            },
            preview: pp,
            keepsCodeRoom: !1
          })
        }
      }
      return bp
    }

    function lg(pp, op, gp) {
      var Zp, Tp;
      return null !== (Zp = null !== (Tp = pp.find((pp => Math.abs(op - pp.x) <= 20 && Math.abs(gp - pp.y) <= 20))) && void 0 !== Tp ? Tp : pp.find((pp => "tab" === pp.kind && (pp => {
        let {
          left: Zp,
          top: Tp,
          width: zp,
          height: Op
        } = pp;
        return op >= Zp && op <= Zp + zp && gp >= Tp && gp <= Tp + Op
      })(pp.preview)))) && void 0 !== Zp ? Zp : null
    }
    const bg = {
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

    function jg(pp) {
      let {
        drag: op
      } = pp;
      const {
        t: gp
      } = (0, vp.D)(), {
        main: Zp,
        guides: Tp,
        target: zp
      } = op, Op = pp => ({
        left: pp.left - Zp.left,
        top: pp.top - Zp.top,
        width: pp.width,
        height: pp.height
      }), Dp = Tp.some((pp => "compass" === pp.kind)), ap = op.x - Zp.left > Zp.width - 200;
      return (0, mp.jsxs)("div", {
        className: "PanelDockGuides",
        children: [zp && (0, mp.jsx)("div", {
          className: "PanelDockPreview",
          style: Op(zp.preview)
        }), Dp && (0, mp.jsx)(bp.b, {
          level: 2,
          className: "PanelDockCompassPlate",
          style: Op(zg(op.code))
        }), Tp.map((pp => {
          const op = pp.arrow && bg[pp.arrow];
          return (0, mp.jsxs)("div", {
            className: Vp()("PanelDockGuide", `PanelDockGuide-${pp.kind}`, {
              Targeted: pp === zp
            }),
            style: Op({
              left: pp.x - 20,
              top: pp.y - 20,
              width: gg,
              height: gg
            }),
            children: [op && (0, mp.jsx)(Lp.e, {
              name: op.name,
              flip: op.flip
            }), !op && (0, mp.jsx)(Lp.e, {
              name: "layer-group"
            })]
          }, pp.key)
        })), (0, mp.jsxs)(bp.b, {
          level: 2,
          className: Vp()("PanelDockDragLabel", {
            Left: ap
          }),
          style: {
            left: op.x - Zp.left,
            top: op.y - Zp.top
          },
          children: [gp(no[op.id]), zp && "join" in zp.place && (0, mp.jsx)("div", {
            className: "PanelDockDragNote",
            children: gp(zp.keepsCodeRoom ? "codeEditorPanels:joinsForCode" : "codeEditorPanels:joins", {
              group: gp(no[zp.place.join])
            })
          })]
        })]
      })
    }
    var qg = gp(55),
      Cg = gp(2147),
      ig = gp(2348);

    function Ug(pp, op) {
      (0, Zp.useEffect)((() => {
        if (!pp) return;
        const gp = pp => {
          if ("Escape" === pp.key) {
            if (!(0, Cg.w)(op)) return;
            pp.stopPropagation(), pp.preventDefault(), op()
          } else gp = pp.code, Object.entries(Up.x).some((pp => {
            let [op, Zp] = pp;
            const Tp = qg.d[op];
            return Tp.includes("ui") && !Tp.includes("core") && Zp.includes(gp)
          })) && !(0, ig.isTextEntry)(pp.target) && pp.preventDefault();
          var gp
        };
        window.addEventListener("keydown", gp, !0);
        const Zp = (0, Cg.p)(op);
        return () => {
          window.removeEventListener("keydown", gp, !0), Zp()
        }
      }), [pp, op])
    }

    function rg(pp) {
      const {
        left: op,
        top: gp,
        width: Zp,
        height: Tp
      } = pp.getBoundingClientRect();
      return {
        left: op,
        top: gp,
        width: Zp,
        height: Tp
      }
    }

    function dg(pp) {
      var op, gp;
      const Zp = rg(pp.querySelector(".CodeEditorCentreRow")),
        Tp = {
          main: rg(pp),
          centre: rg(pp.querySelector(".CodeEditorCentre")),
          code: Zp,
          codeWidth: Zp.width - (null !== (op = null === (gp = pp.querySelector(".CodeEditorCentreRow > .CodeEditorFileTree")) || void 0 === gp ? void 0 : gp.getBoundingClientRect().width) && void 0 !== op ? op : 0),
          docks: {},
          groups: {}
        };
      for (const zp of pp.querySelectorAll("[data-dock]")) Tp.docks[zp.dataset.dock] = rg(zp);
      for (const zp of pp.querySelectorAll("[data-group-front]")) Tp.groups[zp.dataset.groupFront] = rg(zp);
      return Tp
    }

    function Vg(pp, op, gp) {
      const [Tp, zp] = (0, Zp.useState)(null), Op = (0, Zp.useRef)({
        layout: pp,
        shown: op,
        onDrop: gp
      });
      Op.current = {
        layout: pp,
        shown: op,
        onDrop: gp
      };
      const Dp = (0, Zp.useRef)(null),
        ap = (0, Zp.useRef)(!1);
      Ug(null !== Tp, (0, Zp.useCallback)((() => {
        var pp;
        null === (pp = Dp.current) || void 0 === pp || pp.call(Dp)
      }), []));
      const Bp = (0, Zp.useCallback)(((pp, op) => {
        if (0 !== op.button || Dp.current) return;
        op.preventDefault();
        const gp = op.currentTarget,
          Zp = gp.closest(".CodeEditorMainArea"),
          {
            pointerId: Tp,
            clientX: Bp,
            clientY: Ip
          } = op;
        let lp = null;
        ap.current = !1;
        const bp = op => {
            if (op.pointerId === Tp) {
              if (!lp) {
                if (Math.hypot(op.clientX - Bp, op.clientY - Ip) < 6) return;
                const {
                  layout: gp,
                  shown: Tp
                } = Op.current, zp = dg(Zp);
                lp = {
                  id: pp,
                  x: 0,
                  y: 0,
                  main: zp.main,
                  code: zp.code,
                  guides: Ig(gp, Tp, pp, zp),
                  target: null
                }, ap.current = !0
              }
              op.preventDefault(), lp = {
                ...lp,
                x: op.clientX,
                y: op.clientY,
                target: lg(lp.guides, op.clientX, op.clientY)
              }, zp(lp)
            }
          },
          jp = op => {
            if (op.pointerId !== Tp) return;
            const gp = lp && lg(lp.guides, op.clientX, op.clientY);
            ip(), Cp(), gp && Op.current.onDrop(pp, gp.place, gp.keepsCodeRoom)
          },
          qp = pp => {
            pp.pointerId === Tp && Up()
          },
          Cp = () => {
            setTimeout((() => {
              ap.current = !1
            }))
          },
          ip = () => {
            Dp.current = null, window.removeEventListener("pointermove", bp), window.removeEventListener("pointerup", jp), window.removeEventListener("lostpointercapture", qp), gp.isConnected && gp.hasPointerCapture(Tp) && gp.releasePointerCapture(Tp), zp(null)
          },
          Up = () => {
            ip(), ap.current && window.addEventListener("pointerup", Cp, {
              once: !0
            })
          };
        Dp.current = Up, gp.setPointerCapture(Tp), window.addEventListener("pointermove", bp), window.addEventListener("pointerup", jp), window.addEventListener("lostpointercapture", qp)
      }), []);
      return {
        drag: Tp,
        press: Bp,
        consumeClick: (0, Zp.useCallback)((() => ap.current), [])
      }
    }

    function vg() {
      const pp = (0, Lo.p)(ko.e),
        [op, gp] = (0, yo.m)(Eo),
        Zp = pp ? Wo : op,
        Tp = Qo(Zp, Wo) ? null : () => {
          gp(Wo)
        };
      return {
        narrow: pp,
        layout: Zp,
        setLayout: gp,
        reset: Tp
      }
    }

    function Sg(pp) {
      const {
        layout: op
      } = vg();
      return function(pp, op) {
        const gp = xo(pp, op);
        return Xo.flatMap((pp => gp[pp].map((pp => pp.active))))
      }(op, pp)
    }

    function Rg(pp) {
      let {
        panels: op,
        worldExpanded: gp,
        children: Tp
      } = pp;
      const {
        t: zp
      } = (0, vp.D)(), {
        narrow: Op,
        layout: Dp,
        setLayout: ap
      } = vg(), Bp = !Op && !gp, Ip = Mo.filter((pp => !1 !== op[pp])), lp = pp => op[pp], [bp] = (0, Zp.useState)((() => new Map)), jp = (0, Zp.useRef)(Dp), qp = (0, Zp.useRef)(null);
      Qo(jp.current, Dp) || (qp.current ??= function(pp) {
        const op = [],
          gp = document.activeElement;
        let Zp = null;
        for (const Tp of pp) {
          for (const pp of Tp.querySelectorAll("*")) 0 === pp.scrollTop && 0 === pp.scrollLeft || op.push([pp, pp.scrollTop, pp.scrollLeft]);
          gp instanceof HTMLElement && Tp.contains(gp) && (Zp = () => gp)
        }
        return () => {
          var pp, gp;
          for (const [Zp, Tp, zp] of op) Zp.scrollTop = Tp, Zp.scrollLeft = zp;
          null === (pp = Zp) || void 0 === pp || null === (gp = pp()) || void 0 === gp || gp.focus({
            preventScroll: !0
          })
        }
      }(bp.values())), (0, Zp.useLayoutEffect)((() => {
        var pp;
        jp.current = Dp, null === (pp = qp.current) || void 0 === pp || pp.call(qp), qp.current = null
      }), [Dp]);
      const [Cp, ip] = (0, Zp.useState)(null);
      (0, Zp.useEffect)((() => {
        if (!Cp) return;
        const pp = setTimeout((() => {
          ip(null)
        }), 5e3);
        return () => {
          clearTimeout(pp)
        }
      }), [Cp]);
      const Up = (0, Zp.useCallback)(((pp, op) => {
          ip({
            front: pp,
            content: zp("codeEditorPanels:joinedForCode", {
              panel: zp(no[pp]),
              group: zp(no[op])
            })
          })
        }), [zp]),
        rp = (0, Zp.useCallback)(((pp, op, gp) => {
          ap(uo(Eo.get(), pp, op)), gp && "join" in op && Up(pp, op.join)
        }), [ap, Up]),
        {
          drag: dp,
          press: Sp,
          consumeClick: Rp
        } = Vg(Dp, Ip, rp),
        Fp = (0, Zp.useRef)(null);
      Fp.current = (pp, op) => {
        const gp = op.target;
        Bp && gp.closest("[data-panel-drag]") && !gp.closest("button, a, input, textarea, select, label, [role='button'], [data-pad-focusable]") && Sp(pp, op)
      };
      const Ap = pp => {
          let op = bp.get(pp);
          return op || (op = document.createElement("div"), op.className = "CodeEditorPanelHost", op.addEventListener("pointerdown", (op => {
            Fp.current(pp, op)
          })), bp.set(pp, op)), op
        },
        yp = (pp, op) => {
          const gp = function(pp, op, gp, Zp) {
            const Tp = Go(pp, gp),
              zp = xo(pp, op)[Tp],
              Op = Zp.groups[gp];
            if (!zp.some((pp => 1 === pp.ids.length && pp.ids[0] === gp)) || !Op) return null;
            const Dp = co(Tp);
            return (zp.length > 1 ? (Dp ? Op.height : Op.width) < 160 : Dp ? Zp.codeWidth < 280 : Zp.code.height < 160) ? Bg(Object.keys(Zp.groups).filter((pp => pp !== gp)), Op, Zp) : null
          }(op, Ip, pp, dg(Ap(pp).closest(".CodeEditorMainArea")));
          return gp ? (Up(pp, gp), uo(op, pp, {
            join: gp
          })) : op
        },
        sp = (0, Zp.useRef)(null),
        Jp = Ip.join();
      (0, Zp.useLayoutEffect)((() => {
        const pp = sp.current;
        sp.current = Ip;
        const op = Ip.filter((op => pp && !pp.includes(op)));
        if (Op || 0 === op.length) return;
        const gp = Eo.get(),
          Zp = op.reduce(Yo, gp),
          Tp = 1 === op.length ? yp(op[0], Zp) : Zp;
        Qo(Tp, gp) || ap(Tp)
      }), [Jp, Op]);
      const Lp = Object.fromEntries(Ip.map((pp => [pp, lp(pp).close]))),
        kp = xo(Dp, Ip),
        Mp = pp => wo(Dp, pp.ids[0]).ids[0],
        np = function(pp) {
          const op = op => pp[op].flatMap((pp => pp.ids)),
            gp = pp => {
              const gp = op(pp);
              return gp.length > 0 ? fo.find((pp => {
                let [op] = pp;
                return gp.includes(op)
              }))[1] : "0px"
            },
            Zp = op("left").some((pp => "chat" !== pp));
          return {
            left: gp("left"),
            right: Zp ? `min(${gp("right")}, calc(70% - ${gp("left")}))` : gp("right"),
            top: No(op("top")),
            bottom: No(op("bottom"))
          }
        }(kp),
        Xp = pp => kp[pp].length > 0 && (0, mp.jsx)(og, {
          dock: pp,
          groups: kp[pp],
          groupKey: Mp,
          size: np[pp],
          hostFor: Ap,
          closers: Lp,
          worldExpanded: gp,
          movable: Bp,
          onPress: Sp,
          consumeClick: Rp,
          activate: ho,
          hint: Cp
        });
      return (0, mp.jsxs)(mp.Fragment, {
        children: [Xp("left"), (0, mp.jsxs)("div", {
          className: Vp()("CodeEditorCentre", {
            HoldsWorld: [...kp.top, ...kp.bottom].some((pp => pp.ids.includes("worldView")))
          }),
          children: [Xp("top"), (0, mp.jsx)("div", {
            className: "CodeEditorCentreRow",
            children: Tp
          }), Xp("bottom")]
        }), Xp("right"), dp && (0, mp.jsx)(jg, {
          drag: dp
        }), Ip.map((pp => (0, Jo.createPortal)(lp(pp).content, Ap(pp), pp)))]
      })
    }

    function Fg(pp) {
      let {
        label: op,
        hint: gp
      } = pp;
      return (0, mp.jsxs)("span", {
        className: "CodeEditorOptionText",
        children: [(0, mp.jsx)("span", {
          children: op
        }), (0, mp.jsx)("span", {
          className: "CodeEditorOptionHint",
          children: gp
        })]
      })
    }

    function Ag(pp) {
      let {
        label: op,
        hint: gp,
        checked: Zp,
        onChange: Tp
      } = pp;
      return (0, mp.jsxs)("label", {
        className: "CodeEditorMoreOptionsRow CodeEditorOptionSwitch",
        children: [(0, mp.jsx)(Fg, {
          label: op,
          hint: gp
        }), (0, mp.jsx)(Ro.d, {
          checked: Zp,
          onChange: pp => {
            Tp(pp.target.checked)
          }
        })]
      })
    }

    function yg() {
      const {
        t: pp
      } = (0, vp.D)(), {
        reset: op
      } = vg();
      return op ? (0, mp.jsxs)("div", {
        className: "CodeEditorMoreOptionsRow",
        children: [(0, mp.jsx)(Fg, {
          label: pp("codeEditorPanels:panelLayout"),
          hint: pp("codeEditorPanels:panelLayoutHint")
        }), (0, mp.jsx)(Cp.f, {
          className: "CodeEditorButton",
          onClick: op,
          children: pp("codeEditorPanels:resetLayout")
        })]
      }) : null
    }

    function sg(pp) {
      let {
        engine: op,
        onSetEngine: gp,
        aiHints: Zp,
        variation: Tp
      } = pp;
      const {
        t: zp
      } = (0, vp.D)(), [Op] = (0, yo.m)(yo.i), {
        answer: Dp,
        hasPlayer: ap
      } = (0, Ao.h)(Fo.g);
      return (0, mp.jsxs)("div", {
        className: "CodeEditorMoreOptions",
        children: [(0, mp.jsx)(oo.b, {
          children: zp("codeEditor:moreOptions")
        }), op && (0, mp.jsx)(Ag, {
          label: zp("codeEditorEngine:toggle"),
          hint: zp("codeEditorEngine:toggleHint"),
          checked: "ses" === op,
          onChange: pp => {
            gp(pp ? "ses" : "quickjs")
          }
        }), Zp && (0, mp.jsx)(Ag, {
          label: zp("codeEditorAiHints:toggle"),
          hint: zp("codeEditorAiHints:toggleHint"),
          checked: Zp.shown,
          onChange: Zp.setShown
        }), Zp && ap && (0, mp.jsx)(Ag, {
          label: zp("aiHelperSafetyCheck:toggle"),
          hint: zp("aiHelperSafetyCheck:toggleHint"),
          checked: !0 === Dp,
          onChange: so.g
        }), Zp && yo.i.canChange && (0, mp.jsx)(Ag, {
          label: zp("codeEditorAiKeySafetyCheck:toggle"),
          hint: zp("codeEditorAiKeySafetyCheck:toggleHint"),
          checked: Op,
          onChange: so.d
        }), (0, mp.jsx)(yg, {}), Tp && (0, mp.jsxs)("div", {
          className: "CodeEditorMoreOptionsRow",
          children: [(0, mp.jsx)(So.i, {
            label: "codeEditor:variationLabel",
            children: (0, mp.jsx)(jo.b, {
              className: "CodeEditorVariationInput",
              maxLength: 32,
              defaultValue: Tp.name,
              onValueChange: Tp.setName,
              onEnter: Tp.reload
            })
          }), (0, mp.jsx)(Cp.H, {
            className: "CodeEditorButton",
            onClick: Tp.reload,
            children: zp("codeEditor:reloadAsVariation")
          })]
        })]
      })
    }
    var Jg = gp(1847),
      Lg = gp(37784),
      kg = gp(37793);

    function Mg(pp) {
      let {
        close: op
      } = pp;
      const {
        t: gp
      } = (0, vp.D)(), Zp = [{
        name: gp("codeEditor:welcomeTutorial"),
        tutorial: "welcome"
      }, {
        name: gp("codeEditor:docsOverviewTutorial"),
        tutorial: "docsOverview"
      }, {
        name: gp("codeEditorAiTutorial:tutorialName"),
        tutorial: "aiHelperOverview"
      }];
      return (0, mp.jsxs)("div", {
        className: "PromptGenericPopup CodeEditorTutorialsPopup",
        children: [(0, mp.jsx)(oo.b, {
          children: gp("codeEditor:tutorialsTitle")
        }), (0, mp.jsx)("div", {
          className: "CodeEditorTutorialsList",
          children: Zp.map((pp => (0, mp.jsx)(Cp.d, {
            className: "CodeEditorTutorialsListButton",
            onClick: () => {
              op(), (0, kg.F)(pp.tutorial)
            },
            children: pp.name
          }, pp.tutorial)))
        })]
      })
    }
    var ng = gp(33);

    function Xg() {
      const {
        t: pp
      } = (0, vp.D)();
      return (0, mp.jsxs)("div", {
        className: "WinterGameJamDescription",
        children: [(0, mp.jsx)("p", {
          children: pp("winterGameJam:enter")
        }), (0, mp.jsx)("p", {
          children: pp("winterGameJam:prize")
        })]
      })
    }
    const mg = "winterGameJamPopupShown",
      Wg = ["welcome", "docsOverview", "aiHelperOverview"];

    function cg(pp) {
      let {
        onExport: op
      } = pp;
      const {
        t: gp
      } = (0, vp.D)(), Tp = (0, Zp.useRef)(null), zp = (0, Zp.useRef)(op);
      zp.current = op;
      const Op = () => {
        ng.j.setItem(mg, !0), Tp.current = function(pp) {
          let {
            onPublish: op
          } = pp;
          return Mp.NotificationProvider.showCustomPopup({
            body: pp => (0, mp.jsx)(kp.i, {
              className: "WinterGameJamPopup",
              title: "winterGameJam:title",
              subtitle: (0, mp.jsx)(Xg, {}),
              confirm: {
                text: "winterGameJam:publish",
                onClick: () => {
                  pp(), op()
                }
              }
            }),
            unlockPointerKey: "winterGameJam",
            middleScreenPopupContainerClassName: xp.d
          })
        }({
          onPublish: () => {
            zp.current("Holiday")
          }
        })
      };
      return (0, Zp.useEffect)((() => {
        const pp = () => {
          !0 === ng.j.getItem(mg) || Wg.some((pp => null !== (0, kg.p)(pp))) || Mp.NotificationProvider.hasPopup() || Op()
        };
        let op = setTimeout(pp, 0);
        const gp = () => {
            clearTimeout(op), op = setTimeout(pp, 0)
          },
          Zp = (0, kg.G)(gp),
          zp = Mp.NotificationProvider.subscribePopupChanges(gp);
        return () => {
          var pp;
          clearTimeout(op), Zp(), zp(), null === (pp = Tp.current) || void 0 === pp || pp.tearDownNotification()
        }
      }), []), (0, mp.jsxs)(Cp.d, {
        className: "CodeEditorButton WinterGameJamButton",
        ariaLabel: gp("winterGameJam:button"),
        onClick: Op,
        children: [(0, mp.jsx)(Lp.e, {
          name: "snowflake"
        }), (0, mp.jsx)("span", {
          className: "WinterGameJamButtonLabel",
          children: gp("winterGameJam:button")
        })]
      })
    }
    var Gg = gp(828),
      wg = gp(2552),
      Pg = gp(41300),
      Hg = gp(5451);
    const ug = (0, Zp.forwardRef)((function(pp, op) {
      let {
        value: gp,
        onChange: Zp,
        onSubmit: Tp,
        placeholder: zp,
        maxLength: Op,
        rows: Dp = 2,
        allowNewLines: ap = !1,
        onKeyDown: Bp,
        before: Ip
      } = pp;
      const {
        t: lp
      } = (0, vp.D)(), bp = "" !== gp.trim(), jp = () => {
        bp && Tp()
      };
      return (0, mp.jsxs)("div", {
        className: "PanelPromptInputRow",
        children: [Ip, (0, mp.jsx)("textarea", {
          ref: op,
          className: "PanelPromptInput",
          value: gp,
          maxLength: Op,
          rows: Dp,
          placeholder: zp,
          spellCheck: !1,
          autoComplete: "off",
          onChange: pp => {
            Zp(ap ? pp.target.value : pp.target.value.replace(/\r?\n/g, " "))
          },
          onKeyDown: pp => {
            pp.nativeEvent.isComposing || 229 === pp.nativeEvent.keyCode ? pp.stopPropagation() : "Escape" !== pp.key && (pp.stopPropagation(), null === Bp || void 0 === Bp || Bp(pp), pp.defaultPrevented || "Enter" !== pp.key || ap && pp.shiftKey || (pp.preventDefault(), jp()))
          }
        }), (0, mp.jsx)(Cp.d, {
          className: "PanelPromptSend",
          disabled: !bp,
          onClick: jp,
          ariaLabel: lp("codeEditorPanels:send"),
          children: (0, mp.jsx)(Lp.e, {
            name: "arrow-up"
          })
        })]
      })
    }));

    function Yg(pp) {
      let {
        inputRef: op
      } = pp;
      const {
        t: gp
      } = (0, vp.D)(), {
        messages: Tp,
        reportedPlayers: zp,
        channel: Op
      } = (0, Hg.k)(), [Dp, ap] = (0, Zp.useState)(""), Bp = (0, Zp.useRef)({
        stepsBack: 0,
        text: ""
      });
      return (0, mp.jsxs)("div", {
        className: "CodeEditorChatPanel",
        "data-replay-redact": !0,
        children: [(0, mp.jsx)("div", {
          className: "CodeEditorChatHeader",
          "data-panel-drag": !0,
          children: (0, mp.jsx)("span", {
            className: "CodeEditorChatTitle",
            children: gp("codeEditorChat:title")
          })
        }), 0 === Tp.length ? (0, mp.jsx)("div", {
          className: "CodeEditorChatEmpty",
          children: gp("codeEditorChat:empty")
        }) : (0, mp.jsx)("div", {
          className: "ChatMessages CodeEditorChatMessages",
          children: (0, mp.jsx)(Pg.d, {
            messages: Tp,
            reportedPlayers: zp
          })
        }), (0, mp.jsx)(ug, {
          ref: op,
          value: Dp,
          onChange: ap,
          onSubmit: () => {
            (0, Hg.i)(Dp), ap(""), Bp.current = {
              stepsBack: 0,
              text: ""
            }
          },
          maxLength: Jp.Tc,
          rows: 1,
          placeholder: Op ? gp("touchOnly" === (0, Gg.e)() ? "codeEditorChat:channelPlaceholderTouch" : "codeEditorChat:channelPlaceholder", {
            channel: Op.channelName
          }) : gp("codeEditorChat:placeholder"),
          before: Op && (0, mp.jsx)("button", {
            type: "button",
            className: "CodeEditorChatChannel",
            style: {
              backgroundColor: Op.elementBgColor
            },
            onClick: () => {
              Hg.c.selectNextChannel(), op.current.focus()
            },
            children: (0, mp.jsx)(wg.d, {
              text: Op.elementContent
            })
          }),
          onKeyDown: pp => {
            const op = Dp === Bp.current.text;
            if ("ArrowUp" !== pp.key && "ArrowDown" !== pp.key || !op && "" !== Dp) "Tab" === pp.key && !pp.shiftKey && Op && (pp.preventDefault(), Hg.c.selectNextChannel());
            else {
              pp.preventDefault();
              const gp = op ? Bp.current.stepsBack : 0;
              Bp.current = (0, Hg.h)(gp + ("ArrowUp" === pp.key ? 1 : -1)), ap(Bp.current.text)
            }
          }
        })]
      })
    }
    var xg = gp(18),
      Qg = gp(2561),
      Eg = gp(1678);
    class hg {
      constructor(pp, op, gp) {
        this.measure = pp, this.apply = op, this.now = gp, this.last = null, this.resizedAt = -1 / 0, this.resizing = !1, this.stretchedAt = null
      }
      get rect() {
        var pp, op;
        return null !== (pp = null === (op = this.last) || void 0 === op ? void 0 : op.rect) && void 0 !== pp ? pp : null
      }
      sync() {
        const pp = function(pp) {
          const op = Math.round(pp.left),
            gp = Math.round(pp.top);
          return {
            left: op,
            top: gp,
            width: Math.round(pp.right) - op,
            height: Math.round(pp.bottom) - gp
          }
        }(this.measure());
        if (pp.width <= 0 || pp.height <= 0) return;
        const op = this.now(),
          gp = this.last;
        let Zp = {
          width: pp.width,
          height: pp.height
        };
        null === gp || pp.width === gp.rect.width && pp.height === gp.rect.height || (this.resizing = op - this.resizedAt < 100, this.resizedAt = op);
        const Tp = null !== gp && this.resizing && op - this.resizedAt < 100 && (pp.width !== gp.bufferSize.width || pp.height !== gp.bufferSize.height);
        Tp && (this.stretchedAt ??= op), Tp && op - this.stretchedAt < 250 ? Zp = gp.bufferSize : this.stretchedAt = null;
        const zp = {
          rect: pp,
          bufferSize: Zp
        };
        var Op, Dp;
        null !== gp && (Dp = zp, (Op = gp).rect.left === Dp.rect.left && Op.rect.top === Dp.rect.top && Op.rect.width === Dp.rect.width && Op.rect.height === Dp.rect.height && Op.bufferSize.width === Dp.bufferSize.width && Op.bufferSize.height === Dp.bufferSize.height) || (this.last = zp, this.apply(zp))
      }
      stop() {
        null !== this.last && (this.last = null, this.apply(null))
      }
    }

    function tg(pp) {
      const {
        style: op
      } = document.documentElement;
      for (const [gp, Zp] of [
          ["--worldViewLeft", null === pp || void 0 === pp ? void 0 : pp.left],
          ["--worldViewTop", null === pp || void 0 === pp ? void 0 : pp.top],
          ["--worldViewWidth", null === pp || void 0 === pp ? void 0 : pp.width],
          ["--worldViewHeight", null === pp || void 0 === pp ? void 0 : pp.height]
        ]) void 0 === Zp ? op.removeProperty(gp) : op.setProperty(gp, `${Zp}px`)
    }
    var eg = gp(1662);

    function fg(pp) {
      return (0, eg.w)().some((op => op !== pp))
    }

    function Kg(pp, op) {
      return pp.map((pp => op ? String(pp) : pp.toFixed(1))).join(", ")
    }

    function Ng(pp) {
      let {
        freeCamera: op,
        picking: gp,
        hovered: Tp
      } = pp;
      const {
        t: zp
      } = (0, vp.D)(), Op = (0, Zp.useRef)(null), ap = (0, Zp.useRef)(null);
      return (0, Zp.useEffect)((() => {
        const pp = (pp, op) => {
            pp.textContent !== op && (pp.textContent = op)
          },
          gp = () => {
            const gp = op ? Dp.gameBridge.lookup("freeCameraPos", null) : null;
            pp(Op.current, Kg(null !== gp && void 0 !== gp ? gp : Dp.gameBridge.lookup("localPos", null), !1));
            const Zp = Dp.gameBridge.lookup("targetedBlockPos", null);
            pp(ap.current, Zp ? Kg(Zp, !0) : "-")
          };
        return gp(), (0, Eg.I)(gp)
      }), [op]), (0, mp.jsxs)("div", {
        className: "WorldPanelCoordinates",
        children: [(0, mp.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: zp(op ? "codeEditorWorld:camera" : "codeEditorWorld:position")
        }), (0, mp.jsx)("span", {
          ref: Op
        }), (0, mp.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: zp("codeEditorWorld:lookingAt")
        }), (0, mp.jsx)("span", {
          ref: ap,
          hidden: gp
        }), gp && (0, mp.jsxs)(mp.Fragment, {
          children: [(0, mp.jsx)("span", {
            children: Tp ? Kg(Tp.pos, !0) : "-"
          }), Tp && (0, mp.jsx)("span", {
            className: "WorldPanelCoordsName",
            children: Tp.name
          })]
        })]
      })
    }
    var pZ = gp(41712),
      oZ = gp(1977);

    function gZ(pp) {
      const op = pp.currentTarget.getBoundingClientRect();
      return {
        x: (pp.clientX - op.left) / op.width,
        y: (pp.clientY - op.top) / op.height
      }
    }

    function ZZ(pp) {
      const [op, gp] = (0, Zp.useState)(!1), [Tp, zp] = (0, Zp.useState)(null), Op = (0, Zp.useRef)(null);
      (0, Zp.useEffect)((() => {
        if (!op) return;
        let pp = null,
          gp = null,
          Zp = 1 / 0;
        const Tp = (0, Eg.E)((op => {
          Zp += op;
          const Tp = Op.current;
          if (Tp === gp && Zp < 100) return;
          gp = Tp, Zp = 0;
          const ap = Tp && Dp.gameBridge.lookup("blockAtViewPoint", Tp);
          var Bp, Ip;
          (Bp = ap) === (Ip = pp) || null !== Bp && null !== Ip && Bp.name === Ip.name && (0, pZ.g)(Bp.pos, Ip.pos) && (0, pZ.g)(Bp.normal, Ip.normal) || (pp = ap, zp(ap), Dp.gameBridge.send("setBlockHighlight", ap))
        }));
        return () => {
          Tp(), null !== pp && Dp.gameBridge.send("setBlockHighlight", null), zp(null)
        }
      }), [op]);
      const ap = (0, Zp.useCallback)((() => {
        gp(!1)
      }), []);
      Ug(op, ap);
      const Bp = Zp => {
          if (!op) return;
          const Tp = Dp.gameBridge.lookup("blockAtViewPoint", gZ(Zp));
          null !== Tp && (gp(!1), pp(Tp.pos))
        },
        Ip = op ? (0, oZ.h)(Bp, "pointerup") : null,
        lp = {
          onPointerDown: pp => {
            null === Ip || void 0 === Ip || Ip.onPointerDown(pp)
          },
          onPointerMove: pp => {
            Op.current = gZ(pp)
          },
          onPointerLeave: () => {
            Op.current = null
          },
          onPointerUp: null === Ip || void 0 === Ip ? void 0 : Ip.onPointerUp,
          onClick: pp => {
            "pointerType" in pp.nativeEvent && "touch" === pp.nativeEvent.pointerType || Bp(pp)
          }
        };
      return {
        picking: op,
        setPicking: gp,
        hovered: Tp,
        slotHandlers: lp
      }
    }

    function TZ(pp) {
      Dp.gameBridge.send("setFreeCameraMovesFly", pp)
    }

    function zZ(pp) {
      let {
        shown: op,
        inView: gp,
        setShown: Op,
        canInsertCode: Dp,
        unlock: ap
      } = pp;
      const {
        t: Ip
      } = (0, vp.D)(), {
        isTouchScreen: lp
      } = (0, xg.m)(["isTouchScreen"]), bp = (0, Zp.useRef)(null), jp = (0, Zp.useCallback)((() => {
        var pp;
        null === (pp = bp.current.closest(".CodeEditorBg").querySelector(".cm-content")) || void 0 === pp || pp.focus()
      }), []), {
        control: ip,
        take: Up,
        release: rp,
        blocked: dp
      } = function(pp, op) {
        const [gp, Tp] = (0, Zp.useState)("none"), Op = (0, Zp.useRef)("none"), [Dp, ap] = (0, Zp.useState)(!1), Bp = pp => {
          Op.current = pp, Tp(pp)
        }, Ip = (0, Zp.useCallback)((() => {
          const gp = Op.current;
          "none" !== gp && (Bp("none"), (0, eg.A)(op.request), "mouse" === gp && pp())
        }), [pp, op]), lp = (0, Zp.useCallback)((pp => {
          fg(op.request) ? ap(!0) : (Bp("mouse" === pp && "touchOnly" !== (0, Gg.e)() ? "mouse" : "touch"), (0, eg.x)(op.request))
        }), [op]);
        return (0, zp.f)("pointerLockUpdate", (pp => {
          pp && "touch" === Op.current && "touchOnly" !== (0, Gg.e)() ? Bp("mouse") : pp || "mouse" !== Op.current || Ip()
        })), (0, Zp.useEffect)((() => {
          if (!Dp) return;
          const pp = () => {
            fg(op.request) || ap(!1)
          };
          return pp(), (0, eg.r)(pp)
        }), [Dp, op]), Ug("none" !== gp, Ip), (0, Zp.useEffect)((() => {
          if ("none" === gp) return;
          const pp = pp => {
            (0, ig.isTextEntry)(pp.target) && Ip()
          };
          return document.addEventListener("focusin", pp), () => {
            document.removeEventListener("focusin", pp)
          }
        }), [gp, Ip]), (0, Zp.useEffect)((() => (document.addEventListener("pointerlockerror", Ip), () => {
          document.removeEventListener("pointerlockerror", Ip)
        })), [Ip]), (0, Zp.useEffect)((() => () => {
          "none" !== Op.current && op.wanted() && (0, eg.A)(op.request)
        }), [op]), {
          control: gp,
          take: lp,
          release: Ip,
          blocked: Dp
        }
      }(jp, ap), Sp = (0, Lo.p)(ko.e);
      (0, Zp.useEffect)((() => {
        "touch" !== ip || "shown" !== op || Sp ? "none" === ip && "expanded" === op && Op("shown") : Op("expanded")
      }), [ip, Sp]),
      function(pp, op, gp) {
        const Tp = (0, Zp.useRef)(op);
        Tp.current = op;
        const zp = (0, Zp.useRef)(null);
        (0, Zp.useLayoutEffect)((() => {
          if (!gp) return;
          const op = new hg((() => pp.current.getBoundingClientRect()), (pp => {
            var op;
            "none" !== Tp.current && tg(null !== (op = null === pp || void 0 === pp ? void 0 : pp.rect) && void 0 !== op ? op : null), (0, Eg.N)().setGameView(pp)
          }), (() => performance.now()));
          zp.current = op, op.sync();
          const Zp = (0, Eg.D)((() => {
            op.sync()
          }));
          return () => {
            Zp(), xg.b.set({
              worldPanelHud: null
            }), op.stop(), zp.current = null
          }
        }), [pp, gp]), (0, Zp.useLayoutEffect)((() => {
          const pp = zp.current;
          pp && (pp.sync(), tg("none" === op ? null : pp.rect), xg.b.set({
            worldPanelHud: op
          }))
        }), [op, gp])
      }(bp, "touch" === ip ? "touchControls" : "none", gp), (0, Zp.useEffect)((() => {
        gp || rp()
      }), [gp, rp]);
      const {
        picking: Rp,
        setPicking: Fp,
        hovered: Ap,
        slotHandlers: {
          onPointerDown: yp,
          ...sp
        }
      } = ZZ((pp => {
        Tp.e.Zl("CodeEditorInsertText", {
          text: `[${pp.join(", ")}]`,
          focus: !lp
        }), (0, ko.e)() && Op("hidden")
      })), Jp = function() {
        const {
          allowed: pp,
          movesFly: op
        } = (0, Bp.i)("freeCamera"), gp = (0, Zp.useRef)(op), Tp = (0, Zp.useRef)(op);
        return Tp.current !== op && (Tp.current = op, gp.current = op), (0, Zp.useEffect)((() => () => {
          gp.current && TZ(!1)
        }), []), {
          allowed: pp,
          on: op,
          toggle: () => {
            gp.current = !op, TZ(!op)
          }
        }
      }(), kp = (0, qp.h)("hideCoordinates"), Mp = (0, Bp.i)("localPlayerAlive"), np = !Mp || dp;
      (0, Zp.useEffect)((() => {
        Mp || rp()
      }), [Mp, rp]), (0, Zp.useEffect)((() => {
        !np && Dp && gp || Fp(!1)
      }), [np, Dp, gp, Fp]);
      const Xp = Jp.on ? Cp.m : Cp.d,
        Wp = Rp ? Cp.m : Cp.d;
      return (0, mp.jsxs)("div", {
        className: "WorldPanel",
        children: [(0, mp.jsxs)("div", {
          className: "WorldPanelHeader",
          "data-panel-drag": !0,
          children: [(0, mp.jsx)("span", {
            className: "WorldPanelTitle",
            children: Ip("codeEditorWorld:title")
          }), "touch" === ip && !Sp && (0, mp.jsx)(Cp.d, {
            className: "WorldPanelButton",
            onClick: rp,
            children: Ip("codeEditorWorld:backToCode")
          }), !np && Jp.allowed && !lp && (0, mp.jsx)(Jg.d, {
            tooltipInner: Ip("codeEditorWorld:freeCameraTooltip"),
            hoverOnly: !0,
            children: (0, mp.jsx)(Xp, {
              className: "WorldPanelButton",
              ariaPressed: Jp.on,
              ariaLabel: Ip("codeEditorWorld:freeCamera"),
              onClick: Jp.toggle,
              children: (0, mp.jsx)(Lp.e, {
                name: "video"
              })
            })
          }), !np && Dp && (0, mp.jsx)(Jg.d, {
            tooltipInner: Ip("codeEditorWorld:pickTooltip"),
            hoverOnly: !0,
            children: (0, mp.jsxs)(Wp, {
              className: "WorldPanelButton",
              ariaPressed: Rp,
              onClick: () => {
                rp(), Fp(!Rp)
              },
              children: [(0, mp.jsx)(Lp.e, {
                name: "crosshairs"
              }), Ip("codeEditorWorld:pick")]
            })
          })]
        }), !kp && (0, mp.jsx)(Ng, {
          freeCamera: Jp.on,
          picking: Rp,
          hovered: Ap
        }), (0, mp.jsxs)("div", {
          ref: bp,
          className: Vp()("WorldPanelSlot", {
            TouchControl: "touch" === ip,
            Picking: Rp
          }),
          onPointerDown: pp => {
            0 !== pp.button || np || Rp || Up(pp.pointerType), yp(pp)
          },
          ...sp,
          children: [!np && !Rp && (0, mp.jsx)("div", {
            className: "WorldPanelCrosshair",
            children: "+"
          }), !np && "touch" !== ip && (0, mp.jsxs)("div", {
            className: "WorldPanelHint",
            children: [Rp && Ip(lp ? "codeEditorWorld:tapToPick" : "codeEditorWorld:clickToPick"), !Rp && "none" === ip && !Jp.on && Ip(lp ? "codeEditorWorld:tapToPlay" : "codeEditorWorld:clickToPlay"), !Rp && "none" === ip && Jp.on && Ip("codeEditorWorld:clickToFly"), "mouse" === ip && (0, mp.jsxs)(mp.Fragment, {
              children: [(0, mp.jsx)(Qg.c, {
                noaAction: "OpenLobbyLeaderboard"
              }), Ip("codeEditorWorld:backToCode")]
            })]
          }), np && (0, mp.jsxs)("div", {
            className: "WorldPanelWaiting",
            children: [(0, mp.jsx)("span", {
              children: Ip(Mp ? "codeEditorWorld:gameWaiting" : "codeEditorWorld:died")
            }), (0, mp.jsx)(Cp.d, {
              onClick: Cg.j,
              children: Ip("codeEditorWorld:toGame")
            })]
          })]
        })]
      })
    }
    var OZ = gp(4904);

    function DZ(pp) {
      let {
        Xl: op,
        setWorld: gp,
        toggleWorld: Zp,
        aiShown: Tp,
        closeAi: zp
      } = pp;
      const {
        t: Op
      } = (0, vp.D)(), Dp = Tp ? "ai" : "hidden" !== op ? "world" : "code", ap = [{
        value: "code",
        label: Op("codeEditorWorld:codePane")
      }, {
        value: "world",
        label: Op("codeEditorWorld:title")
      }];
      Tp && ap.push({
        value: "ai",
        label: Op("codeEditorWorld:aiPane")
      });
      return (0, mp.jsx)("div", {
        className: "CodeEditorPaneSwitch",
        children: (0, mp.jsx)(OZ.d, {
          options: ap,
          value: Dp,
          onChange: pp => {
            "world" !== pp ? (Tp && zp(), gp("hidden")) : "hidden" === op ? Zp() : zp()
          },
          ariaLabel: Op("codeEditorWorld:panes"),
          keepsFocus: !0
        })
      })
    }
    var aZ = gp(41719),
      BZ = gp(41724),
      IZ = gp(6258),
      lZ = gp(1401),
      bZ = gp(1415),
      jZ = gp(37850),
      qZ = gp(37845);
    const CZ = {
        request: eg.c,
        wanted: () => (0, bZ.j)(lZ.b.stack())
      },
      iZ = {
        request: eg.f,
        wanted: () => null !== lZ.b.topDialog()
      };
    var UZ = gp(1941),
      rZ = gp(2353);

    function dZ() {
      return (0, UZ.k)(), !0
    }

    function VZ(pp, op) {
      const gp = (0, Zp.useRef)(op);
      gp.current = op, (0, Zp.useEffect)((() => {
        if (!pp) return;
        const op = pp => {
          (0, ig.isTextEntry)(pp.target) && !(0, rZ.b)(pp) && (0, Up.t)(pp.code) && (pp.stopPropagation(), pp.preventDefault(), function(pp) {
            const op = gp => {
              gp.code === pp && ("keyup" === gp.type ? (window.removeEventListener("keydown", op, !0), window.removeEventListener("keyup", op, !0)) : gp.repeat && gp.stopPropagation())
            };
            window.addEventListener("keydown", op, !0), window.addEventListener("keyup", op, !0)
          }(pp.code), gp.current())
        };
        window.addEventListener("keydown", op, !0);
        const Zp = (0, Cg.c)(dZ);
        return () => {
          window.removeEventListener("keydown", op, !0), Zp()
        }
      }), [pp])
    }
    var vZ = gp(41727),
      SZ = gp(1981),
      RZ = gp(4232);
    const FZ = (0, Zp.lazy)((() => Promise.all([gp.e(355), gp.e(351), gp.e(354), gp.e(350), gp.e(116), gp.e(353), gp.e(352), gp.e(349)]).then((() => gp(54597))))),
      AZ = (0, Zp.lazy)((() => Promise.all([gp.e(110), gp.e(112), gp.e(113), gp.e(111), gp.e(357)]).then((() => gp(54764))))),
      yZ = (0, Zp.lazy)((() => Promise.all([gp.e(355), gp.e(354), gp.e(116), gp.e(112), gp.e(113), gp.e(111), gp.e(353), gp.e(352), gp.e(114)]).then((() => gp(54768)))));

    function sZ(pp) {
      return Dp.gameBridge.query("worldCodeAiChunk", pp)
    }

    function JZ() {
      return Dp.gameBridge.query("worldCodeAiGameState", null)
    }

    function LZ(pp) {
      const {
        gsUrl: op,
        gameNameWithVariation: gp,
        lobbyName: Zp
      } = Bo();
      return (0, lp.postJsonWithMetricsCookiesAndJsonResponse)(`${op}/code/get-lobby-code`, Ip._c["get-lobby-code"].toBuffer({
        gameNameWithVariation: gp,
        lobbyName: Zp,
        path: pp
      }), {
        retries: 1
      })
    }

    function kZ(pp, op) {
      void 0 !== pp && op && (0, SZ.reportAnalyticsClick)({
        id: "code_editor.open",
        value: pp
      })
    }
    let MZ = !1;
    const nZ = [],
      XZ = {
        message: "You do not have permission to view the code.",
        type: "warning"
      },
      mZ = (0, Zp.memo)((function(pp) {
        var op, gp, dp, np;
        let {
          show: wp,
          onOpen: Hp,
          onClose: Yp,
          isLobbyCode: Ep
        } = pp;
        const hp = (0, Zp.useRef)(""),
          [tp, ep] = (0, Zp.useState)(null),
          fp = (0, Zp.useRef)(Ep),
          [oo, go] = (0, Zp.useState)({
            message: null,
            type: null
          }),
          [Zo, To] = (0, Zp.useState)(""),
          zo = oo.message ? oo : {
            message: Zo,
            type: "warning"
          },
          [Oo, ao] = (0, Zp.useState)(!0),
          [bo, jo] = (0, yo.m)(yo.l),
          [qo, Co] = (0, yo.m)(yo.g),
          [io, So] = (0, Zp.useState)(!1),
          [Ro, Fo] = (0, Zp.useState)(!1),
          Ao = (0, Zp.useRef)(null),
          so = (0, Zp.useRef)(!1);
        (0, Zp.useEffect)((() => {
          var pp;
          Ro && so.current && (so.current = !1, null === (pp = Ao.current) || void 0 === pp || pp.focus())
        }), [Ro]);
        const Jo = (0, aZ.d)(),
          Lo = (0, Zp.useRef)(null),
          no = (0, Zp.useRef)(null);
        (0, Zp.useEffect)((() => {
          wp && Xp.c && (Lo.current = null)
        }), [wp]);
        const {
          worldPanelHud: Xo
        } = (0, xg.m)(["worldPanelHud"]), mo = (0, lZ.h)(), Wo = pp => {
          !wp || "bl" === pp && Ep && Xp.c || (Lo.current = pp, Ig.current = !0)
        };
        (0, zp.f)("OpenReportMenu", (() => {
          Wo("bl")
        })), (0, zp.f)("OpenStoreFromCodeEditor", (() => {
          Wo("store")
        })), (0, Zp.useEffect)((() => {
          const pp = Lo.current,
            op = (0, bZ.r)(mo);
          null === pp || "bl" === pp && ("makeReport" === op || "makeDiscordReport" === op) || "store" === pp && (Xp.c ? mo.some((pp => "page" === pp.kind)) : null !== (0, bZ.t)(mo)) || (Lo.current = null, mo.every((pp => "pause" === pp.kind)) ? Ep ? (no.current = Ng.current, Tp.e.Zl("EditLobbyCode", {
            pos: tp
          })) : Tp.e.Zl("EditCodeBlock", {
            pos: tp,
            canChangePos: fp.current
          }) : (0, kg.x)())
        }), [mo, Ep, tp]), (0, Zp.useEffect)((() => {
          if (wp) return () => {
            no.current = null
          }
        }), [wp]);
        const [co, Go] = function() {
          const [pp, op] = (0, Zp.useState)(MZ);
          return (0, zp.f)("CodeEditorAiHelperShown", (pp => {
            op(pp)
          })), [pp, (0, Zp.useCallback)((pp => {
            MZ = pp, Tp.e.Zl("CodeEditorAiHelperShown", pp)
          }), [])]
        }(), [wo, Po] = (0, Zp.useState)(null), [Ho, uo] = (0, Zp.useState)([]), [Yo, xo] = (0, Zp.useState)(0), [Qo, Eo] = (0, Zp.useState)(0), [to, eo] = (0, Zp.useState)(""), fo = (0, Zp.useRef)(null), [Ko, No] = (0, Zp.useState)(Ep ? vZ.i : null), pg = Ep || null !== tp, og = (0, qp.h)("canEditCode"), gg = (0, qp.h)("canUseDevCreativeItems"), Zg = (0, Lg.i)("welcome"), Tg = (0, Lg.i)("docsOverview"), zg = Tg ? "docsOverview" : "welcome", Og = null !== Tg && void 0 !== Tg ? Tg : Zg, Dg = (0, Lg.i)("aiHelperOverview"), ag = Dg ? "aiHelperOverview" : "welcome", Bg = null !== Dg && void 0 !== Dg ? Dg : Zg, Ig = (0, Zp.useRef)(!1), lg = (0, Zp.useRef)(!1), bg = (0, Zp.useRef)(null), [jg, qg] = (0, Zp.useState)(""), [ig, Ug] = (0, Zp.useState)(!1), [rg, dg] = (0, Zp.useState)(null), Vg = (0, Bp.i)("connectedGame"), vg = Ep && og && "classic" === Vg.gameNameWithVariation && !(0, Sp.y)(Vg.lobbyName), [Fg, Ag] = (0, Zp.useState)(null), [yg, ng] = (0, Zp.useState)({
          [Rp.f]: ""
        }), [Xg, mg] = (0, Zp.useState)(void 0), Wg = `${Vg.gameNameWithVariation}/${Vg.lobbyName}`;
        (0, Zp.useEffect)((() => {
          mg(void 0)
        }), [Wg]);
        const [Gg, wg] = (0, Zp.useState)({
          assets: {},
          revision: 0
        }), Pg = (0, Zp.useRef)(Gg), Hg = (0, Zp.useCallback)((pp => {
          var op;
          pp.revision < Pg.current.revision || (Pg.current = pp, wg(pp), To(pp.startupError ? `Schematics could not load: ${pp.startupError}` : ""), null === (op = cZ.current) || void 0 === op || op.onLobbyFilesChanged({
            ...TZ.current,
            ...(0, Pp.g)(pp.assets)
          }))
        }), []), [ug, Qg] = (0, Zp.useState)(Rp.f), [Eg, hg] = (0, Zp.useState)(null), [tg, eg] = (0, Zp.useState)(null), fg = (0, Zp.useRef)(!1), Kg = (0, Zp.useRef)(null), Ng = (0, Zp.useRef)(ug);
        Ng.current = ug;
        const pZ = (0, Zp.useRef)(Eg);
        pZ.current = Eg;
        const oZ = Eg ? null : rg,
          gZ = oZ && !oZ.engineLocked ? oZ.worldCodeEngine : null,
          ZZ = (0, Zp.useRef)(tg);
        ZZ.current = tg;
        const TZ = (0, Zp.useRef)(yg);
        TZ.current = yg;
        const OZ = (0, Zp.useRef)(null),
          UZ = (0, Zp.useRef)(null),
          [rZ, SZ] = (0, Zp.useState)(!1),
          mZ = (0, Np.n)(),
          WZ = (0, Zp.useRef)([]),
          cZ = (0, Zp.useRef)(null),
          GZ = (0, Zp.useRef)(null),
          wZ = (0, Zp.useRef)(null);

        function PZ(pp) {
          go(pp), clearTimeout(bg.current), bg.current = setTimeout((() => {
            go({
              message: null,
              type: null
            })
          }), 3e3)
        }
        const HZ = (0, Zp.useCallback)((function() {
            let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            fg.current && Kg.current && (Dp.gameBridge.send("sendCodeCollab", {
              dz: Fp.c.Leave,
              Vz: (0, Fp.y)(Kg.current),
              IO: !!pp || null
            }), fg.current = !1, Kg.current = null), Ag(null)
          }), []),
          uZ = (0, Zp.useCallback)((pp => {
            const op = {
              kind: "lobby",
              path: pp
            };
            Kg.current = op, Qg(pp), hp.current = "", Dp.gameBridge.send("sendCodeCollab", {
              dz: Fp.c.Join,
              Vz: (0, Fp.y)(op)
            }), fg.current = !0
          }), []),
          YZ = (0, Zp.useCallback)((pp => {
            var op;
            const gp = null === (op = GZ.current) || void 0 === op ? void 0 : op.collabState;
            return gp && "lobby" === gp.docKey.kind && gp.docKey.path === pp && Ng.current === pp ? Promise.resolve({
              doc: gp.doc,
              version: gp.version,
              clientID: gp.clientID,
              docKey: gp.docKey,
              httpConfig: gp.httpConfig
            }) : new Promise(((op, gp) => {
              const Zp = setTimeout((() => {
                  WZ.current = WZ.current.filter((pp => pp !== Tp)), gp(new Error(`Timed out joining ${pp}`))
                }), 15e3),
                Tp = gp => {
                  "lobby" === gp.docKey.kind && gp.docKey.path === pp && (clearTimeout(Zp), WZ.current = WZ.current.filter((pp => pp !== Tp)), op(gp))
                };
              WZ.current.push(Tp), Ng.current !== pp ? (HZ(!0), uZ(pp)) : fg.current || uZ(pp)
            }))
          }), [uZ, HZ]),
          xZ = (0, Zp.useCallback)((async function(pp, op) {
            let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1e4;
            const Zp = Date.now();
            let Tp = pp in TZ.current;
            for (; Tp !== op;) {
              if (Date.now() - Zp > gp) throw new Error(`Timed out waiting for lobby path ${pp} present=${op}`);
              await (0, po.J)(50), Tp = pp in TZ.current
            }
          }), []),
          QZ = (0, Zp.useCallback)((pp => {
            const op = TZ.current,
              gp = Rp.f in op && Rp.h in op;
            if (!(0, Ap.e)(pp) || gp) {
              if (Ng.current === pp) {
                var Zp;
                const Tp = gp && (0, Ap.e)(pp) ? pp === Rp.f ? Rp.h : Rp.f : null !== (Zp = (0, Ap.b)(op)) && void 0 !== Zp ? Zp : Rp.f;
                UZ.current = {
                  fromPath: pp,
                  toPath: Tp
                }, Qg(Tp)
              }
              Dp.gameBridge.send("sendCodeCollab", {
                dz: Fp.c.DeleteFile,
                Vz: (0, Fp.y)({
                  kind: "lobby",
                  path: Ng.current
                }),
                lO: pp
              })
            }
          }), []),
          EZ = (0, Zp.useCallback)((pp => {
            no.current = null, hg(null), eg(null), !Ep || pp === Ng.current && fg.current || (HZ(!0), uZ(pp))
          }), [Ep, HZ, uZ]),
          hZ = (0, Zp.useCallback)(((pp, op) => {
            const gp = Gp.c[pp],
              Zp = gp && op in gp.files ? op : "index.ts";
            if (pp !== pZ.current || Zp !== ZZ.current) {
              var Tp;
              if (pp !== pZ.current) null === (Tp = cZ.current) || void 0 === Tp || Tp.stopContinuousSync(), HZ(!0);
              hg(pp), eg(Zp)
            }
          }), [HZ]),
          tZ = (0, Zp.useCallback)((pp => {
            var op;
            const gp = Ng.current,
              Zp = TZ.current[gp],
              Tp = fg.current && !pZ.current && gp in pp && void 0 !== Zp ? {
                ...pp,
                [gp]: Zp
              } : pp;
            ng(Tp);
            const zp = OZ.current;
            if (zp && zp in pp) OZ.current = null, zp !== Ng.current && EZ(zp);
            else if (!(Ng.current in pp) && fg.current && !pZ.current) {
              var Op;
              EZ(null !== (Op = (0, Ap.b)(pp)) && void 0 !== Op ? Op : Rp.f)
            }
            null === (op = cZ.current) || void 0 === op || op.onLobbyFilesChanged({
              ...Tp,
              ...(0, Pp.g)(Pg.current.assets)
            })
          }), [EZ]),
          eZ = (0, Zp.useCallback)((() => LZ(Ng.current).then((async pp => {
            if (!fg.current || !pp.files) return null;
            tZ(pp.files);
            const op = await Io({
              action: "state"
            });
            return Hg(op), {
              ...pp.files,
              ...(0, Pp.g)(op.assets)
            }
          })).catch((pp => (console.error("[CodeCollab] Failed to fetch lobby files via HTTP", pp), PZ({
            message: "Could not refresh the file list",
            type: "warning"
          }), null)))), [tZ, Hg]),
          fZ = () => {
            Yp()
          },
          KZ = wp && (0, RZ.j)(mo);
        VZ(KZ, fZ), (0, Zp.useEffect)((() => {
          if (To(""), !wp || !Ep) return;
          let pp = !1;
          return Pg.current = {
            assets: {},
            revision: 0
          }, wg(Pg.current), Io({
            action: "state"
          }).then((op => {
            pp || Hg(op)
          })).catch((op => {
            console.error("Could not load project schematics", op), pp || To("Could not load schematics. Reopen the Code Editor to retry.")
          })), () => {
            pp = !0
          }
        }), [wp, Ep, Hg]);
        const NZ = (0, Zp.useCallback)((function() {
            let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            Kg.current && Dp.gameBridge.send("sendCodeCollab", {
              dz: Fp.c.Submit,
              Vz: (0, Fp.y)(Kg.current),
              ...pp ? {
                Fz: "keepOpen"
              } : {}
            })
          }), []),
          pT = function() {
            let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
            "exportButton" === Zg && ((0, kg.e)("exportButton"), Ig.current = !0), (0, ap.j)(pp), lg.current = !0, fZ()
          },
          oT = (0, Zp.useCallback)((() => {
            if (!Kg.current || "lobby" !== Kg.current.kind) return;
            const pp = jg.trim();
            (0, yp.x)(pp) ? (Dp.gameBridge.send("sendCodeCollab", {
              dz: Fp.c.ReloadAsVariation,
              Vz: (0, Fp.y)(Kg.current),
              Fz: pp
            }), Ug(!1)) : PZ({
              message: "Variation must be 1-32 characters: A-Z, a-z, 0-9, _, -",
              type: "warning"
            })
          }), [jg]),
          gT = (0, Zp.useCallback)((pp => {
            Dp.gameBridge.send("sendCodeCollab", {
              dz: Fp.c.SetEngine,
              Vz: (0, Fp.y)({
                kind: "lobby",
                path: Ng.current
              }),
              Fz: pp
            })
          }), []),
          ZT = (0, Zp.useCallback)((pp => {
            if (!pZ.current && og && (fp.current || Ep)) {
              if (Ep) {
                var op;
                const gp = (0, Ap.l)(TZ.current, Ng.current),
                  Zp = (0, sp.h)(pp, gp);
                return hp.current = Zp, ng((pp => ({
                  ...pp,
                  [Ng.current]: Zp
                }))), void(null === (op = cZ.current) || void 0 === op || op.onDocTextChanged(Ng.current, Zp))
              }
              hp.current = pp, eo(pp)
            }
          }), [og, Ep]);
        (0, zp.f)("EditLobbyCode", (pp => {
          var op;
          let {
            pos: gp,
            source: Zp
          } = pp;
          ip.featureFlags.canSeePlayerWrittenText && Ep && (HZ(), ep(gp), hp.current = "", ng({
            [Rp.f]: ""
          }), dg(null), Qg(Rp.f), hg(null), eg(null), OZ.current = null, UZ.current = null, null === (op = cZ.current) || void 0 === op || op.stopContinuousSync(), Xp.c && (0, bZ.m)(lZ.b.stack(), Op.t.WORLD_CODE) || Hp(), kZ(Zp, Xp.c || "lobbyCodeEditor" === (0, bZ.r)(lZ.b.stack())), uZ(Rp.f))
        })), (0, zp.f)("EditCodeBlock", (pp => {
          let {
            pos: op,
            canChangePos: gp,
            source: Zp
          } = pp;
          if (ip.featureFlags.canSeePlayerWrittenText && !Ep)
            if (HZ(), null !== op && (op = [...op]), ep(op), fp.current = gp, null !== op) {
              var Tp;
              hp.current = "", eo(""), Hp(), kZ(Zp, "codeEditor" === (null === (Tp = lZ.b.topDialog()) || void 0 === Tp ? void 0 : Tp.menu));
              const pp = {
                  kind: "codeBlock",
                  pos: op
                },
                zp = (0, Fp.y)(pp);
              fo.current !== zp && (fo.current = zp, uo([]), Eo(Yo)), No((0, vZ.e)(zp, [op[0], op[1], op[2]], !!gp)), Kg.current = pp, Dp.gameBridge.send("sendCodeCollab", {
                dz: Fp.c.Join,
                Vz: (0, Fp.y)(pp)
              }), fg.current = !0
            } else wp && Yp()
        })), (0, zp.f)("codeCollabRejoin", (pp => {
          const op = Kg.current ? (0, Fp.y)(Kg.current) : null;
          op && pp.docKey === op && (hp.current = pp.doc, Ep || eo(pp.doc), Ag((op => op ? {
            ...op,
            doc: pp.doc,
            version: pp.version,
            clientID: (0, cp.g)()
          } : op)))
        })), (0, zp.f)("codeCollab", (pp => {
          var op;
          const gp = Kg.current ? (0, Fp.y)(Kg.current) : null;
          if (pp.type === Fp.f.LobbyFilesChanged && Ep) {
            if ("string" !== typeof pp.files) return void eZ();
            try {
              tZ(JSON.parse(pp.files))
            } catch (ap) {
              console.error("[CodeCollab] Failed to parse lobby files", ap), eZ()
            }
            return
          }
          if (pp.type === Fp.f.EngineSettings && Ep) return void dg(ro(pp.engineSettings));
          const Zp = pp.type === Fp.f.Joined ? (0, Fp.i)(pp.docKey) : null,
            zp = Ep && "lobby" === (null === (op = Kg.current) || void 0 === op ? void 0 : op.kind) && (0, Ap.e)(Kg.current.path) && "lobby" === (null === Zp || void 0 === Zp ? void 0 : Zp.kind) && (0, Ap.e)(Zp.path);
          if (!gp || pp.docKey === gp || zp)
            if (pp.type !== Fp.f.ForceClose) {
              if (wp)
                if (pp.type === Fp.f.Joined) {
                  var Op;
                  const Bp = JSON.parse(pp.peers),
                    bp = pp.existingCursors ? JSON.parse(pp.existingCursors) : [],
                    jp = (0, cp.g)(),
                    qp = Bo(),
                    {
                      gsUrl: Cp,
                      gameNameWithVariation: ip,
                      lobbyName: Up
                    } = qp,
                    rp = null !== (Op = (0, Fp.i)(pp.docKey)) && void 0 !== Op ? Op : Kg.current;
                  rp && (Kg.current = rp, "lobby" === rp.kind && (Qg(rp.path), Ng.current = rp.path));
                  const dp = rp || (Ep ? {
                    kind: "lobby",
                    path: Ng.current
                  } : {
                    kind: "codeBlock",
                    pos: tp
                  });

                  function Vp(op) {
                    var gp, Zp;
                    if (op.schematicId && mg(op.schematicId), !fg.current) return;
                    const Tp = null !== (gp = op.code) && void 0 !== gp ? gp : "",
                      zp = null !== (Zp = op.collabVersion) && void 0 !== Zp ? Zp : 0;
                    hp.current = Tp, Ep || eo(Tp), Ep && op.files ? ng(op.files) : Ep && ng((pp => ({
                      ...pp,
                      [Ng.current]: Tp
                    })));
                    const Op = {
                      doc: Tp,
                      version: zp,
                      clientID: jp,
                      docKey: dp,
                      peers: Bp,
                      editorCount: pp.editorCount,
                      existingCursors: bp,
                      httpConfig: qp
                    };
                    if (Ag(Op), "lobby" === dp.kind) {
                      var Dp;
                      const pp = {
                        doc: Tp,
                        version: zp,
                        clientID: jp,
                        docKey: dp,
                        httpConfig: qp
                      };
                      for (const op of [...WZ.current]) op(pp);
                      null === (Dp = cZ.current) || void 0 === Dp || Dp.startWhenReady()
                    }
                    op.canSeeCode ? (clearTimeout(bg.current), go({
                      message: null,
                      type: null
                    })) : function(pp) {
                      clearTimeout(bg.current), go(pp)
                    }(XZ);
                    const ap = no.current;
                    no.current = null, Ep && ap && op.files && ap in op.files && ap !== Ng.current && EZ(ap)
                  }
                  Ep ? LZ(Ng.current).then(Vp).catch((pp => {
                    console.error("[CodeCollab] Failed to fetch lobby code via HTTP", pp), HZ()
                  })) : (0, lp.postJsonWithMetricsCookiesAndJsonResponse)(`${Cp}/code/get-code-block`, Ip._c["get-code-block"].toBuffer({
                    gameNameWithVariation: ip,
                    lobbyName: Up,
                    pos: tp
                  }), {
                    retries: 1
                  }).then(Vp).catch((pp => {
                    console.error("[CodeCollab] Failed to fetch code block via HTTP", pp), HZ()
                  }))
                } else if (pp.type === Fp.f.Presence) {
                if (!gp) return;
                const vp = JSON.parse(pp.peers);
                Ag((op => op ? {
                  ...op,
                  peers: vp,
                  editorCount: pp.editorCount
                } : op))
              }
            } else {
              var Dp;
              if (!gp) return;
              wp && Ep && "keptOpen" === pp.updates && Tp.e.Zl("CodeEditorKeepEdits");
              const Sp = Kg.current;
              fg.current = !1, Kg.current = null, Ag(null);
              if (!Ep || "close" === pp.updates) return (0, IZ.g)(), void(wp && Yp());
              if (!wp) return;
              const yp = TZ.current,
                sp = UZ.current;
              UZ.current = null;
              const Jp = "lobby" === (null === Sp || void 0 === Sp ? void 0 : Sp.kind) && Sp.path === (null === sp || void 0 === sp ? void 0 : sp.fromPath),
                Lp = sp && (Jp || sp.toPath in yp || (0, Ap.e)(sp.toPath)) ? sp.toPath : Ng.current in yp ? Ng.current : null !== (Dp = (0, Ap.b)(yp)) && void 0 !== Dp ? Dp : Rp.f;
              uZ(Lp)
            }
        })), (0, zp.f)("WorldLinkedSchematic", (pp => {
          mg(pp)
        })), (0, zp.f)("refetchCode", (() => {
          ip.featureFlags.canSeePlayerWrittenText && wp && fg.current && (og || (HZ(), Ep ? Tp.e.Zl("EditLobbyCode", {
            pos: tp
          }) : Tp.e.Zl("EditCodeBlock", {
            pos: tp,
            canChangePos: fp.current
          })))
        }));
        const TT = (0, Zp.useCallback)((() => {
            wp && (So(!1), window.open("/docs", "_blank", "popup=yes,width=1200,height=800"))
          }), [wp]),
          zT = (0, Zp.useCallback)((() => {
            So(!1)
          }), []);
        (0, Zp.useEffect)((() => {
          wp && og && ("docsButton" === Og && io ? (0, kg.e)("docsButton") : Og && kg.i.includes(Og) && !io && (So(!0), Go(!1)))
        }), [wp, og, Og, io, Go]);
        const OT = (0, Zp.useCallback)((() => {
          Go(!1)
        }), [Go]);
        (0, Zp.useEffect)((() => {
          wp && og && pg && ("aiHelperButton" === Bg && co ? (0, kg.e)("aiHelperButton") : Bg && kg.c.includes(Bg) && !co && (Go(!0), So(!1)))
        }), [wp, og, pg, Bg, co, Go]), (0, Zp.useEffect)((() => {
          if (!KZ || !og) return;
          const pp = Ep ? "worldCode" : "codeBlock";
          return (0, kg.z)(pp, !0), () => {
            (0, kg.z)(pp, !1)
          }
        }), [KZ, og, Ep]), (0, Zp.useEffect)((() => {
          if (wp) return () => {
            Ig.current ? Ig.current = !1 : (0, kg.x)()
          }
        }), [wp]), (0, Zp.useEffect)((() => {
          (0, kg.C)("exportButton", !!gg)
        }), [gg]);
        const {
          t: DT
        } = (0, vp.D)(), aT = !co && Yo > Qo, BT = aT ? Cp.T : Cp.H, IT = (0, Zp.useCallback)(((pp, op) => {
          Tp.e.Zl("CodeEditorGoToLine", {
            path: pp,
            line: op
          }), EZ(pp)
        }), [EZ]), lT = (0, Zp.useCallback)((pp => {
          wZ.current = pp
        }), []), bT = function(pp, op) {
          const [gp, Tp] = (0, Zp.useState)(null);
          return (0, Zp.useEffect)((() => {
            if (!op) return void Tp(null);
            let gp = !1;
            return Kp(pp).then((pp => {
              gp || Tp(pp)
            }), (pp => {
              console.error("[CodeEditor] could not collect the imported plugins", pp), gp || Tp(null)
            })), () => {
              gp = !0
            }
          }), [pp, op]), gp
        }(yg, wp);
        (0, Zp.useEffect)((() => {
          bT && Eg && !bT.includes(Eg) && (hg(null), eg(null), Ep && !fg.current && uZ(Ng.current))
        }), [Eg, bT, Ep, uZ]), GZ.current = {
          collabState: Fg,
          ensureJoinedPath: YZ,
          waitForLobbyPath: xZ,
          pullLobbyFiles: eZ,
          t: DT,
          canEditCode: !!og
        }, cZ.current || (cZ.current = new Do({
          getLobbyFiles: () => ({
            ...TZ.current,
            ...(0, Pp.g)(Pg.current.assets)
          }),
          deleteSchematic: async pp => {
            const op = await Io({
              action: "remove",
              path: pp,
              expectedRevision: Pg.current.revision
            });
            Hg(op)
          },
          getActivePath: () => Ng.current,
          getCollabSnapshot: () => {
            var pp;
            if (pZ.current) return null;
            const op = null === (pp = GZ.current) || void 0 === pp ? void 0 : pp.collabState;
            return op ? {
              doc: op.doc,
              version: op.version,
              clientID: op.clientID,
              docKey: op.docKey,
              httpConfig: op.httpConfig
            } : null
          },
          replaceActiveDoc: (pp, op) => {
            var gp, Zp;
            return null !== (gp = null === (Zp = wZ.current) || void 0 === Zp ? void 0 : Zp.call(wZ, pp, op)) && void 0 !== gp && gp
          },
          ensureJoined: pp => GZ.current.ensureJoinedPath(pp),
          createFile: (pp, op) => {
            !1 !== (null === op || void 0 === op ? void 0 : op.focus) && (OZ.current = pp), Dp.gameBridge.send("sendCodeCollab", {
              dz: Fp.c.CreateFile,
              Vz: (0, Fp.y)({
                kind: "lobby",
                path: Ng.current
              }),
              lO: pp
            })
          },
          renameFile: (pp, op) => {
            const gp = (0, Fp.y)({
              kind: "lobby",
              path: Ng.current
            });
            Ng.current === pp && (UZ.current = {
              fromPath: pp,
              toPath: op
            }, Qg(op)), Dp.gameBridge.send("sendCodeCollab", {
              dz: Fp.c.RenameFile,
              Vz: gp,
              lO: pp,
              bO: op
            })
          },
          deleteFile: pp => {
            QZ(pp)
          },
          waitForLobbyPath: (pp, op, gp) => GZ.current.waitForLobbyPath(pp, op, gp),
          pullLobbyFiles: () => GZ.current.pullLobbyFiles(),
          setMessage: (pp, op) => {
            PZ({
              message: pp,
              type: op
            })
          },
          onUnlinked: () => {
            SZ(!1)
          },
          t: pp => GZ.current.t(pp),
          canEditCode: () => GZ.current.canEditCode,
          getStorageKey: () => {
            const {
              gameNameWithVariation: pp,
              lobbyName: op
            } = Dp.gameBridge.latest("connectedGame");
            return (0, Np.e)(pp, op)
          }
        }));
        const jT = (0, Zp.useCallback)((async pp => {
            const op = cZ.current;
            if (!op) return !1;
            try {
              return await op.writeLobbyFiles(pp)
            } catch (gp) {
              return console.error("World Code AI: couldn't write the change", gp), !1
            }
          }), []),
          qT = (0, Zp.useCallback)((async pp => {
            var op, gp;
            const Zp = null === (op = pp.find((pp => pp.path === BZ.d))) || void 0 === op ? void 0 : op.text,
              Tp = Kg.current;
            return void 0 !== Zp && "codeBlock" === (null === Tp || void 0 === Tp ? void 0 : Tp.kind) && (!(null === (gp = wZ.current) || void 0 === gp || !gp.call(wZ, (0, Fp.y)(Tp), Zp)) && (hp.current = Zp, eo(Zp), !0))
          }), []),
          CT = (0, Zp.useCallback)((async () => {
            try {
              var pp, op;
              const gp = await LZ(Rp.f);
              return !1 === gp.canSeeCode ? null : null !== (pp = gp.files) && void 0 !== pp ? pp : {
                [Rp.f]: null !== (op = gp.code) && void 0 !== op ? op : ""
              }
            } catch (gp) {
              return console.error("World Code AI: couldn't read World Code for a code block", gp), null
            }
          }), []),
          iT = (0, Zp.useMemo)((() => ({
            [BZ.d]: to
          })), [to]),
          UT = (0, Zp.useCallback)(((pp, op) => {
            Tp.e.Zl("CodeEditorGoToLine", {
              path: BZ.d,
              line: op
            })
          }), []);
        (0, Zp.useEffect)((() => {
          co && wp && Eo(Yo)
        }), [co, wp, Yo]);
        const rT = (0, Zp.useCallback)((() => {
            var pp, op;
            NZ();
            const gp = (0, ip.isTouchscreen)() ? "open World Code again" : `press ${null!==(pp=null===(op=Up.x.OpenCodeEditor)||void 0===op?void 0:op[0])&&void 0!==pp?pp:"F8"}`,
              Zp = Ep ? `\ud83e\udd16 Try out your change, then ${gp} to tell the AI Helper how it went.` : "\ud83e\udd16 Click the code block to try your change, then open it again to tell the AI Helper how it went.";
            Tp.e.Zl("chat", {
              content: [{
                str: Zp,
                style: {
                  color: Jp.E.cyanUiText
                }
              }]
            })
          }), [NZ, Ep]),
          dT = (0, Zp.useCallback)((pp => {
            const op = tp,
              gp = fp.current;
            Ep || !op || Dp.gameBridge.lookup("codeBlockClickable", op) ? (0, IZ.j)(pp, {
              submit: () => {
                NZ(), Tp.e.Zl("chat", {
                  content: [{
                    str: "\ud83e\udd16 Testing your change. The AI Helper comes back in a moment.",
                    style: {
                      color: Jp.E.cyanUiText
                    }
                  }]
                }), !Ep && op && setTimeout((() => {
                  Dp.gameBridge.send("clickCodeBlock", op)
                }), 1e3)
              },
              reopen: () => {
                (0, Cg.r)() || (Ep ? Tp.e.Zl("EditLobbyCode", {
                  pos: op
                }) : Tp.e.Zl("EditCodeBlock", {
                  pos: op,
                  canChangePos: gp
                }))
              }
            }) : rT()
          }), [NZ, Ep, tp, rT]),
          VT = (0, Zp.useCallback)((() => {
            Go(!1)
          }), [Go]),
          vT = (0, Zp.useRef)(fZ);
        vT.current = fZ;
        const ST = (0, Zp.useCallback)((function(pp) {
            let op = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            Tp.e.Zl("WorldCodeAiDraft", {
              text: pp,
              send: op
            }), Xp.c || vT.current(), Tp.e.Zl("EditLobbyCode", {
              pos: tp
            })
          }), [tp]),
          RT = (0, Zp.useCallback)((pp => {
            (!Xp.c || pp.codeBlock && !Ep) && vT.current(), pp.codeBlock ? Tp.e.Zl("EditCodeBlock", {
              pos: [...pp.pos],
              canChangePos: pp.canChangePos
            }) : Tp.e.Zl("EditLobbyCode", {
              pos: tp
            })
          }), [tp, Ep]);
        (0, zp.f)("WorldCodeAiDraft", (pp => {
          Ep && (Po(pp), Go(!0))
        }));
        const FT = !!og && !!Og && kg.i.includes(Og),
          AT = !!og && !!Bg && kg.c.includes(Bg);
        (0, Zp.useEffect)((() => {
          wp && co && pg && !FT && So(!1)
        }), [wp, co, pg, FT]);
        const yT = (0, Zp.useCallback)((() => {
            Go(!1), So(!1)
          }), [Go]),
          {
            Xl: sT,
            setWorld: JT,
            toggleWorld: LT
          } = function(pp) {
            let {
              showAi: op,
              showDocs: gp,
              showChat: Tp,
              hideOtherRightPanels: zp
            } = pp;
            const [Op, Dp] = (0, Zp.useState)("hidden"), ap = (0, Zp.useRef)(null), Bp = (0, Zp.useCallback)((() => {
              ap.current = null, Dp((pp => "hidden" === pp ? pp : (0, ko.e)() ? "hidden" : "shown"))
            }), []);
            (0, Zp.useEffect)((() => {
              (op || gp) && Bp()
            }), [op, gp, Bp]), (0, Zp.useEffect)((() => {
              Tp && Bp()
            }), [Tp, Bp]);
            const Ip = "hidden" !== Op && (0, ko.e)();
            (0, Zp.useLayoutEffect)((() => {
              if (Ip) {
                const pp = document.activeElement;
                pp instanceof HTMLElement && pp.closest(".cm-content") && (ap.current = pp, pp.blur())
              } else {
                var pp;
                null === (pp = ap.current) || void 0 === pp || pp.focus(), ap.current = null
              }
            }), [Ip]);
            const lp = (0, Zp.useCallback)((() => {
              "hidden" === Op ? (Dp("shown"), (0, ko.e)() && zp()) : Dp("hidden")
            }), [Op, zp]);
            return {
              Xl: Op,
              setWorld: Dp,
              toggleWorld: lp
            }
          }({
            showAi: co,
            showDocs: io,
            showChat: Ro,
            hideOtherRightPanels: yT
          }),
          kT = (0, Zp.useCallback)((() => {
            JT("hidden")
          }), [JT]),
          MT = (0, Zp.useCallback)((() => {
            Fo(!1)
          }), []),
          nT = co && null !== Ko && pg,
          XT = (0, Zp.useCallback)((() => {
            Po(null)
          }), []),
          [mT, WT] = (0, Zp.useState)(null);
        (0, zp.f)("WorldCodeAiSelection", (pp => {
          wp && (WT(pp), Go(!0), So(!1))
        }));
        const cT = (0, Zp.useCallback)((() => {
          WT(null)
        }), []);
        (0, zp.f)("chat", (pp => {
          let {
            content: op
          } = pp;
          if (!Ep && null === fo.current) return;
          const gp = Array.isArray(op) ? op : [op],
            Zp = gp.some((pp => {
              var op;
              return (null === pp || void 0 === pp || null === (op = pp.style) || void 0 === op ? void 0 : op.color) === Jp.E.redUiText
            })),
            Tp = gp.map((pp => {
              var op;
              const gp = null !== (op = null === pp || void 0 === pp ? void 0 : pp.str) && void 0 !== op ? op : pp;
              return "string" === typeof gp ? gp : ""
            })).join("");
          Zp && /world code|error/i.test(Tp) && (uo((pp => [...pp, Tp].slice(-10))), xo((pp => pp + 1)), (0, IZ.e)(Tp))
        })), (0, Zp.useEffect)((() => {
          if (!wp || !Ep || !mZ) return;
          let pp = !1;
          return (async (op, gp) => {
            const Zp = await (null === (op = cZ.current) || void 0 === op ? void 0 : op.tryRestoreHandle());
            !pp && Zp && (SZ(!0), null === (gp = cZ.current) || void 0 === gp || gp.startWhenReady())
          })(), () => {
            pp = !0
          }
        }), [wp, Ep, mZ]), (0, Zp.useEffect)((() => {
          var pp;
          wp || (null === (pp = cZ.current) || void 0 === pp || pp.stopContinuousSync(), HZ(!1), lg.current && (lg.current = !1, Dp.gameBridge.send("sendChatMessage", {
            dD: "//export",
            channelName: null
          })))
        }), [wp, HZ]);
        const GT = (0, Zp.useCallback)((async () => {
            if (mZ && cZ.current) try {
              if (!await cZ.current.linkFolder()) return;
              SZ(!0), await cZ.current.startWhenReady()
            } catch (pp) {
              console.error("[WorldCodeDirectorySync] Link failed", pp), PZ({
                message: DT("codeEditor:directorySyncError"),
                type: "warning"
              })
            }
          }), [mZ, DT]),
          wT = (0, Zp.useCallback)((async () => {
            cZ.current && await cZ.current.unlinkFolder()
          }), []),
          PT = (0, Zp.useCallback)((() => {
            mZ ? rZ ? wT() : GT() : Mp.NotificationProvider.showAlertPopup({
              title: "codeEditor:directorySyncUnsupported",
              subtitle: "codeEditor:directorySyncUnsupportedBody",
              confirmText: "general:ok",
              middleScreenPopupContainerClassName: xp.d
            })
          }), [mZ, rZ, GT, wT]),
          HT = {
            chat: Ro && Jo,
            worldView: "hidden" !== sT,
            docs: io,
            ai: nT
          },
          uT = Sg(Mo.filter((pp => HT[pp]))),
          YT = pp => uT.includes(pp),
          xT = YT("worldView") && !(Ep && Xp.c && null !== (0, bZ.z)(mo)),
          QT = pp => HT[pp] && !YT(pp),
          ET = (pp, op) => () => {
            QT(pp) ? ho(pp) : op()
          },
          hT = FT && QT("docs") ? "docs" : AT && QT("ai") && "ai";
        (0, Zp.useEffect)((() => {
          hT && ho(hT)
        }), [hT]);
        const tT = (0, mp.jsx)(zZ, {
            shown: sT,
            inView: xT,
            setShown: JT,
            canInsertCode: !!og && !Eg,
            unlock: Ep && Xp.c ? CZ : iZ
          }),
          eT = (0, mp.jsx)(Zp.Suspense, {
            fallback: (0, mp.jsx)("div", {
              className: "DocsPanel",
              children: (0, mp.jsx)(rp.d, {})
            }),
            children: (0, mp.jsx)(AZ, {
              popOutDocs: TT,
              hideDocs: zT,
              tutorialEnabled: !!og
            })
          }),
          fT = nT && (0, mp.jsx)(Zp.Suspense, {
            fallback: (0, mp.jsx)("div", {
              className: "CodeEditorPanelLoading",
              children: (0, mp.jsx)(rp.d, {})
            }),
            children: (0, mp.jsx)(yZ, {
              target: Ko,
              chatKey: `${Vg.gameNameWithVariation}/${Vg.lobbyName}/aiHelper`,
              historyKey: `${Vg.gameNameWithVariation}/${Vg.lobbyName}/${Ko.key}`,
              schematicId: Xg,
              files: Ko.codeBlock ? iT : yg,
              activePath: Ko.codeBlock ? BZ.d : ug,
              canEdit: !!og && (Ko.codeBlock ? !!fp.current : !Eg),
              isLoaded: null !== Fg,
              errors: Ho,
              errorCount: Yo,
              applyFiles: Ko.codeBlock ? qT : jT,
              submit: rT,
              testRun: dT,
              close: VT,
              goToLine: Ko.codeBlock ? UT : IT,
              openWorldCode: Ko.codeBlock ? ST : void 0,
              readWorldCode: Ko.codeBlock ? CT : void 0,
              viewChunk: sZ,
              viewGameState: JZ,
              openTarget: og ? RT : void 0,
              draft: wo,
              onDraftUsed: XT,
              selection: mT,
              onSelectionUsed: cT
            }, Ko.key)
          }),
          KT = Ep && "hidden" !== sT,
          NT = {
            CodeEditorLight: bo,
            WorldShown: xT,
            WorldTouchControl: "touchControls" === Xo,
            ButtonsWrapUpright: Xp.c
          },
          pz = (0, mp.jsxs)(mp.Fragment, {
            children: [(0, mp.jsx)(Jg.d, {
              tooltipInner: DT(gg ? "codeEditor:exportTooltip" : "codeEditor:exportOwnerOnly"),
              delayShow: gg ? void 0 : 0,
              hideTooltip: "exportButton" === Zg,
              children: (0, mp.jsx)(Lg.h, {
                tutorial: "welcome",
                step: "exportButton",
                text: DT("codeEditor:tutorialExport"),
                enabled: !!og,
                children: (0, mp.jsx)(Cp.m, {
                  className: "CodeEditorButton",
                  disabled: !gg,
                  onClick: () => {
                    pT()
                  },
                  padDestructive: !0,
                  children: DT("codeEditor:exportWorld")
                })
              })
            }), gg && Date.now() < Date.UTC(2027, 0, 1) && (0, mp.jsx)(cg, {
              onExport: pT
            }), (0, mp.jsx)(DZ, {
              Xl: sT,
              setWorld: JT,
              toggleWorld: LT,
              aiShown: nT,
              closeAi: VT
            })]
          }),
          oz = og && (0, mp.jsx)(Jg.d, {
            tooltipInner: DT("codeEditor:helpTooltip"),
            hideTooltip: "helpButton" === Zg,
            children: (0, mp.jsx)(Lg.h, {
              tutorial: "welcome",
              step: "helpButton",
              text: DT("codeEditor:tutorialHelpButton"),
              placement: "bottom",
              children: (0, mp.jsx)(Cp.d, {
                className: "CodeEditorHelpButton",
                ariaLabel: DT("codeEditor:helpTooltip"),
                onClick: () => {
                  (0, kg.e)("helpButton"), Mp.NotificationProvider.showCustomPopup({
                    body: pp => (0, mp.jsx)(Mg, {
                      close: pp
                    }),
                    unlockPointerKey: "codeEditorTutorials",
                    middleScreenPopupContainerClassName: xp.d
                  })
                },
                children: (0, mp.jsx)("div", {
                  className: "CodeEditorHelpButtonInner",
                  children: (0, mp.jsx)(Lp.e, {
                    name: "circle-question"
                  })
                })
              })
            })
          }),
          gz = (0, mp.jsxs)(mp.Fragment, {
            children: [(0, mp.jsx)(Lg.c, {
              tutorial: "welcome",
              step: "codeBlockIntro",
              text: DT("codeEditor:tutorialCodeBlockIntro"),
              enabled: !!og && !Ep
            }), (0, mp.jsx)(Lg.c, {
              tutorial: "welcome",
              step: "worldCodeIntro",
              text: (0, mp.jsxs)(mp.Fragment, {
                children: [(0, mp.jsx)("p", {
                  children: DT("codeEditor:tutorialWorldCodeWelcome")
                }), (0, mp.jsxs)("ul", {
                  className: "TutorialStepList",
                  children: [(0, mp.jsx)("li", {
                    children: DT("codeEditor:tutorialWorldCodeUseSetUp")
                  }), (0, mp.jsx)("li", {
                    children: DT("codeEditor:tutorialWorldCodeUseReact")
                  }), (0, mp.jsx)("li", {
                    children: DT("codeEditor:tutorialWorldCodeUseRun")
                  })]
                })]
              }),
              enabled: !!og && Ep
            }), (0, mp.jsx)(Wp, {
              peers: null !== (op = null === Fg || void 0 === Fg ? void 0 : Fg.peers) && void 0 !== op ? op : []
            }), (0, mp.jsxs)("div", {
              className: Vp()("CodeEditorMainArea", {
                WorldCovers: xT && "expanded" === sT,
                WorldCoversWhenNarrow: xT && "shown" === sT
              }),
              children: [(0, mp.jsxs)(Rg, {
                panels: {
                  chat: HT.chat && {
                    content: (0, mp.jsx)(Yg, {
                      inputRef: Ao
                    }),
                    close: MT
                  },
                  worldView: HT.worldView && {
                    content: tT,
                    close: kT
                  },
                  docs: HT.docs && {
                    content: eT,
                    close: FT ? void 0 : zT
                  },
                  ai: HT.ai && {
                    content: fT,
                    close: AT ? void 0 : VT
                  }
                },
                worldExpanded: "expanded" === sT,
                children: [Ep && (0, mp.jsx)(Qp, {
                  schematics: Gg.assets,
                  onManageSchematic: pp => {
                    og && Mp.NotificationProvider.showCustomPopup({
                      body: op => (0, mp.jsx)(Uo, {
                        initialPath: pp,
                        onChanged: Hg,
                        onClose: op
                      }),
                      unlockPointerKey: "worldCodeSchematics",
                      middleScreenPopupContainerClassName: xp.d
                    })
                  },
                  files: yg,
                  activePath: ug,
                  canEdit: !!og,
                  directoryLinked: rZ,
                  pluginNames: null !== bT && void 0 !== bT ? bT : nZ,
                  activePluginName: Eg,
                  activePluginFile: tg,
                  onSelect: EZ,
                  onSelectPlugin: hZ,
                  onToggleDirectorySync: PT,
                  onCreate: pp => {
                    OZ.current = pp, Dp.gameBridge.send("sendCodeCollab", {
                      dz: Fp.c.CreateFile,
                      Vz: (0, Fp.y)({
                        kind: "lobby",
                        path: Ng.current
                      }),
                      lO: pp
                    })
                  },
                  onRename: (pp, op) => {
                    Ng.current === pp && (UZ.current = {
                      fromPath: pp,
                      toPath: op
                    }, Qg(op)), Dp.gameBridge.send("sendCodeCollab", {
                      dz: Fp.c.RenameFile,
                      Vz: (0, Fp.y)({
                        kind: "lobby",
                        path: Ng.current
                      }),
                      lO: pp,
                      bO: op
                    })
                  },
                  onRenameFolder: (pp, op) => {
                    const [gp] = (0, Ap.j)([Ng.current], pp, op);
                    gp && (UZ.current = {
                      fromPath: gp[0],
                      toPath: gp[1]
                    }, Qg(gp[1])), Dp.gameBridge.send("sendCodeCollab", {
                      dz: Fp.c.RenameFolder,
                      Vz: (0, Fp.y)({
                        kind: "lobby",
                        path: Ng.current
                      }),
                      lO: pp,
                      bO: op
                    })
                  },
                  onDelete: QZ
                }), (0, mp.jsx)(Zp.Suspense, {
                  fallback: (0, mp.jsx)("div", {
                    className: "CodeEditorContent",
                    children: (0, mp.jsx)(rp.d, {})
                  }),
                  children: (0, mp.jsx)(FZ, {
                    isLobbyCode: Ep,
                    code: Fg ? Fg.doc : hp.current,
                    files: Ep ? yg : void 0,
                    activePath: Ep ? ug : void 0,
                    pluginName: Eg,
                    pluginFile: tg,
                    pluginSource: Eg && tg ? null === (gp = Gp.c[Eg]) || void 0 === gp ? void 0 : gp.files[tg] : void 0,
                    onChange: ZT,
                    canEditCode: og,
                    setTemporaryMessage: PZ,
                    onEscape: dZ,
                    showTooltips: Oo,
                    lightMode: bo,
                    collabState: Fg,
                    setActiveDocReplacer: lT,
                    showAiHints: pg && qo,
                    canAiChangeCode: !!og && (Ep || !!fp.current),
                    onRemoteDocChange: pp => {
                      var op;
                      (hp.current = pp, Ep) ? (ng((op => ({
                        ...op,
                        [Ng.current]: pp
                      }))), null === (op = cZ.current) || void 0 === op || op.onDocTextChanged(Ng.current, pp)) : eo(pp)
                    }
                  })
                })]
              }), (0, mp.jsx)("div", {
                className: Vp()("CodeEditorMessage", {
                  CodeEditorMessageHidden: !zo.message,
                  CodeEditorMessageSuccess: "success" === zo.type
                }),
                children: zo.message && (0, mp.jsx)(bp.b, {
                  level: 2,
                  className: "CodeEditorMessageText",
                  children: zo.message
                })
              })]
            }), !Ep && og && fp.current && (0, mp.jsx)(Vo, {
              length: to.length
            }), Ep && og && !Eg && (0, mp.jsx)(Vo, {
              length: null !== (dp = null === (np = yg[ug]) || void 0 === np ? void 0 : np.length) && void 0 !== dp ? dp : 0,
              worldCodeOtherFilesLength: (0, Ap.l)(yg, ug)
            }), (null === oZ || void 0 === oZ ? void 0 : oZ.fallback) && (0, mp.jsx)(vo, {
              fallback: oZ.fallback,
              onGoToLine: IT
            }), (0, mp.jsxs)("div", {
              className: "CodeEditorButtons",
              "data-pad-hint-bar-avoid": !0,
              children: [(0, mp.jsx)(Jg.d, {
                tooltipInner: DT(bo ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                placement: "top",
                children: (0, mp.jsx)(Cp.d, {
                  className: "CodeEditorButton CodeEditorThemeButton",
                  ariaLabel: DT(bo ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                  onClick: () => {
                    jo(!bo)
                  },
                  children: (0, mp.jsx)(Lp.e, {
                    name: bo ? "moon" : "sun-bright"
                  })
                })
              }), (0, mp.jsx)(Jg.d, {
                tooltipInner: DT(KT ? "codeEditorWorld:submitCodeTooltip" : "codeEditor:submitCodeTooltip"),
                placement: "top",
                children: (0, mp.jsx)(Cp.m, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    NZ(KT), KT && ho("worldView")
                  },
                  padDefaultFocus: !0,
                  children: DT("codeEditor:submitCode")
                })
              }), (0, mp.jsx)(Jg.d, {
                tooltipInner: YT("docs") ? DT("codeEditor:hideDocsTooltip") : DT("codeEditor:showDocsTooltip"),
                placement: "top",
                hideTooltip: "docsButton" === Og || "hideDocsButton" === Og,
                children: (0, mp.jsx)(Lg.h, {
                  tutorial: zg,
                  step: io ? "hideDocsButton" : "docsButton",
                  text: DT(io ? "codeEditor:tutorialHideDocs" : "codeEditor:tutorialDocs"),
                  enabled: !!og,
                  placement: "top",
                  waitForClick: !0,
                  onPrevious: io && "welcome" === zg ? zT : void 0,
                  children: (0, mp.jsx)(Cp.H, {
                    className: "CodeEditorButton",
                    onClick: ET("docs", (() => {
                      (0, kg.e)(io ? "hideDocsButton" : "docsButton"), So(!io), Go(!1)
                    })),
                    children: YT("docs") ? DT("codeEditor:hideDocs") : DT("codeEditor:showDocs")
                  })
                })
              }), pg && (0, mp.jsx)(Lg.h, {
                tutorial: ag,
                step: co ? "hideAiHelperButton" : "aiHelperButton",
                text: DT(co ? "codeEditorAiTutorial:hideAiHelperButton" : "welcome" === ag ? "codeEditorAiTutorial:welcomeAiHelperButton" : "codeEditorAiTutorial:aiHelperButton"),
                enabled: !!og,
                placement: "top",
                waitForClick: !0,
                onPrevious: co && "welcome" === ag ? OT : void 0,
                children: (0, mp.jsx)(BT, {
                  className: "CodeEditorButton",
                  onClick: ET("ai", (() => {
                    (0, kg.e)(co ? "hideAiHelperButton" : "aiHelperButton"), Go(!co), So(!1)
                  })),
                  children: co && !QT("ai") ? "Hide AI Helper" : aT ? "Fix error with AI" : "AI Helper"
                })
              }), Jo && (0, mp.jsx)(Jg.d, {
                tooltipInner: YT("chat") ? DT("codeEditorChat:hideChatTooltip") : DT("codeEditorChat:showChatTooltip"),
                placement: "top",
                children: (0, mp.jsx)(Cp.H, {
                  className: "CodeEditorButton",
                  onClick: ET("chat", (() => {
                    so.current = !Ro, Fo(!Ro)
                  })),
                  children: YT("chat") ? DT("codeEditorChat:hideChat") : DT("codeEditorChat:showChat")
                })
              }), (0, mp.jsx)(Jg.d, {
                tooltipInner: DT(xT ? "codeEditorWorld:hideWorldTooltip" : "codeEditorWorld:showWorldTooltip"),
                placement: "top",
                children: (0, mp.jsx)(Cp.H, {
                  className: "CodeEditorButton CodeEditorWorldButton",
                  onClick: ET("worldView", LT),
                  children: DT(xT ? "codeEditorWorld:hideWorld" : "codeEditorWorld:showWorld")
                })
              }), (0, mp.jsx)(Jg.d, {
                tooltipInner: DT("codeEditor:formatCodeTooltip"),
                placement: "top",
                children: (0, mp.jsx)(Cp.d, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    Tp.e.Zl("FormatCode")
                  },
                  children: DT("codeEditor:formatCode")
                })
              }), (0, mp.jsx)(Jg.d, {
                tooltipInner: DT("codeEditor:copyCodeTooltip"),
                placement: "top",
                children: (0, mp.jsx)(Cp.d, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    navigator.clipboard.writeText(hp.current).then((() => {
                      PZ({
                        message: "Successfully copied code to clipboard",
                        type: "success"
                      })
                    })).catch((() => {
                      PZ({
                        message: "Failed to copy code to clipboard",
                        type: "warning"
                      })
                    }))
                  },
                  children: DT("codeEditor:copyCode")
                })
              }), (0, mp.jsx)(Jg.d, {
                tooltipInner: DT(Oo ? "codeEditor:hideTooltipsTooltip" : "codeEditor:showTooltipsTooltip"),
                placement: "top",
                children: (0, mp.jsx)(Cp.d, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    ao(!Oo)
                  },
                  children: DT(Oo ? "codeEditor:hideTooltips" : "codeEditor:showTooltips")
                })
              }), !Ep && (0, mp.jsx)(Jg.d, {
                tooltipInner: DT("codeEditor:worldCodeTooltip"),
                placement: "top",
                hideTooltip: "worldCodeButton" === Zg,
                children: (0, mp.jsx)(Lg.h, {
                  tutorial: "welcome",
                  step: "worldCodeButton",
                  text: DT("codeEditor:tutorialWorldCodeButton"),
                  enabled: !!og,
                  placement: "top",
                  waitForClick: !0,
                  children: (0, mp.jsx)(Cp.H, {
                    className: "CodeEditorButton",
                    onClick: () => {
                      "worldCodeButton" === Zg && ((0, kg.e)("worldCodeButton"), Ig.current = !0), Xp.c || fZ(), Tp.e.Zl("EditLobbyCode", {
                        pos: tp
                      })
                    },
                    children: DT("codeEditor:worldCode")
                  })
                })
              }), (vg || gZ || pg) && (0, mp.jsx)(Jg.d, {
                tooltipInner: DT("codeEditor:moreOptionsTooltip"),
                placement: "top",
                children: (0, mp.jsx)(Cp.d, {
                  className: "CodeEditorButton CodeEditorMoreButton",
                  onClick: () => {
                    Ug(!0)
                  },
                  children: (0, mp.jsx)(Lp.e, {
                    name: "ellipsis"
                  })
                })
              })]
            }), ig && (0, mp.jsx)(kp.c, {
              middleScreenPopupContainerClassName: "CodeEditorMoreOptionsPopup",
              close: () => {
                Ug(!1)
              },
              body: (0, mp.jsx)(sg, {
                engine: gZ,
                onSetEngine: gT,
                aiHints: pg ? {
                  shown: qo,
                  setShown: Co
                } : null,
                variation: vg ? {
                  name: jg,
                  setName: qg,
                  reload: oT
                } : null
              })
            })]
          });
        return Ep && Xp.c ? wp && (0, mp.jsxs)(jZ.d, {
          className: Vp()("CodeEditorBg", NT),
          bleed: !0,
          "data-taps-while-playing": "",
          children: [(0, mp.jsx)(qZ.j, {
            children: (0, mp.jsxs)("div", {
              className: "CodeEditorBarControls",
              children: [pz, oz]
            })
          }), gz]
        }) : (0, mp.jsxs)(jp.c, {
          className: Vp()("CodeEditorBg", NT),
          close: fZ,
          escDoesExit: !1,
          show: wp,
          togglePointerLock: !1,
          tapsWhilePlaying: !0,
          globallyUniqueKey: Ep ? "LobbyCodeEditor" : "CodeBlockEditor",
          children: [(0, mp.jsx)("div", {
            className: "CodeEditorTitle",
            children: Ep ? "World Code" : "Code Block"
          }), (0, mp.jsxs)("div", {
            className: "CodeEditorTopBar",
            children: [(0, mp.jsx)("div", {
              className: "CodeEditorTopLeft",
              children: pz
            }), (0, mp.jsxs)("div", {
              className: "CodeEditorTopRight",
              children: [oz, (0, mp.jsx)(Jg.d, {
                tooltipInner: DT("codeEditor:closeTooltip"),
                children: (0, mp.jsx)("div", {
                  className: "CodeEditorCloseButtonClickZone",
                  onClick: () => {
                    fZ()
                  },
                  children: (0, mp.jsx)(Cp.i, {
                    className: "CodeEditorCloseButton"
                  })
                })
              })]
            })]
          }), gz]
        })
      }))
  },
  41709: (pp, op, gp) => {
    gp.d(op, {
      b: () => lp,
      e: () => Ip
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(1954),
      Dp = gp(1620);
    const ap = 200,
      Bp = 160;

    function Ip() {
      return window.matchMedia("(max-width: 900px)").matches
    }

    function lp(pp) {
      let {
        side: op,
        defaultSize: gp,
        covers: Tp,
        onClose: Ip,
        className: lp,
        children: bp
      } = pp;
      const jp = (0, Zp.useRef)(null),
        [qp, Cp] = (0, Zp.useState)(null),
        [ip, Up] = (0, Zp.useState)(gp);
      ip !== gp && (Up(gp), Cp(null));
      const rp = (0, Zp.useRef)(null),
        dp = "top" === op || "bottom" === op,
        Vp = pp => dp ? pp.clientY : pp.clientX,
        vp = () => {
          rp.current = null
        };
      return (0, Dp.jsxs)("div", {
        ref: jp,
        className: zp()("ResizableSidePanel", op && `ResizableSidePanel-${op}`, lp, {
          Covers: "always" === Tp,
          CoversWhenNarrow: "narrow" === Tp,
          Dragged: null !== qp
        }),
        style: {
          [dp ? "height" : "width"]: null !== qp && void 0 !== qp ? qp : gp
        },
        children: [bp, op && (0, Dp.jsx)("div", {
          className: "ResizableSidePanelHandle",
          role: "separator",
          "aria-orientation": dp ? "horizontal" : "vertical",
          onPointerDown: pp => {
            if (0 !== pp.button) return;
            pp.preventDefault();
            const op = jp.current,
              gp = Array.from(op.parentElement.children).reduce(((pp, gp) => {
                const Zp = getComputedStyle(gp);
                if (gp === op || "0" === Zp.flexGrow) return pp;
                const Tp = dp ? Zp.minHeight : Zp.minWidth,
                  zp = parseFloat(Tp);
                "auto" === Tp || Tp.endsWith("px") || console.warn(`ResizableSidePanel: a neighbour's minimum ${Tp} isn't a length, so it may be squeezed`);
                const Op = Math.max(Bp, zp || 0);
                return pp + Math.max(0, (pp => dp ? pp.clientHeight : pp.clientWidth)(gp) - Op)
              }), 0),
              Zp = dp ? op.offsetHeight : op.offsetWidth,
              Tp = Math.min(ap, Zp),
              zp = Math.max(Tp, Zp + gp);
            rp.current = {
              start: Vp(pp),
              startSize: Zp,
              minSize: Tp,
              maxSize: zp
            }, pp.currentTarget.setPointerCapture(pp.pointerId)
          },
          onPointerMove: pp => {
            const gp = rp.current;
            if (!gp) return;
            const Zp = "right" === op || "bottom" === op ? gp.start - Vp(pp) : Vp(pp) - gp.start;
            Cp(Math.min(gp.maxSize, Math.max(gp.minSize, gp.startSize + Zp)))
          },
          onPointerUp: vp,
          onPointerCancel: vp,
          onLostPointerCapture: vp
        }), Ip && (0, Dp.jsx)(Op.i, {
          className: "ResizableSidePanelClose",
          onClick: Ip
        })]
      })
    }
  },
  41685: (pp, op, gp) => {
    gp.d(op, {
      c: () => ap,
      d: () => Dp,
      g: () => Op
    });
    var Zp = gp(41694),
      Tp = gp(41697),
      zp = gp(1620);
    const Op = new Zp.d("aiHelperMistralSafetyCheck"),
      Dp = new Tp.d((() => {
        Op.set(!0)
      }), {
        title: "aiHelperSafetyCheck:title",
        confirmText: "aiHelperSafetyCheck:turnOn",
        notice: async () => {
          const {
            WorldCodeAiMistralNotice: pp
          } = await gp.e(166).then((() => gp(9197)));
          return (0, zp.jsx)(pp, {})
        },
        optOut: {
          cancelText: "aiHelperSafetyCheck:noThanks",
          decline: () => {
            Op.set(!1)
          }
        }
      });
    async function ap() {
      return null !== await Op.refresh() ? Op.get() : null === Op.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await Dp.ask(), Op.get())
    }
  },
  41697: (pp, op, gp) => {
    gp.d(op, {
      d: () => Tp
    });
    var Zp = gp(41672);
    class Tp {
      constructor(pp, op) {
        this.accept = pp, this.popup = op, this.isAsking = !1, this.closePopup = null
      }
      async ask() {
        if (this.isAsking) return !1;
        this.isAsking = !0;
        try {
          var pp, op;
          const [{
            NotificationProvider: zp
          }, Op] = await Promise.all([Promise.resolve().then((() => gp(1840))), this.popup.notice()]), Dp = zp.showPromptPopup({
            title: this.popup.title,
            subtitle: Op,
            confirmText: this.popup.confirmText,
            cancelText: null !== (pp = null === (op = this.popup.optOut) || void 0 === op ? void 0 : op.cancelText) && void 0 !== pp ? pp : "general:cancel",
            neutral: void 0 !== this.popup.optOut,
            disablePressBackgroundToClose: void 0 !== this.popup.optOut,
            middleScreenPopupContainerClassName: Zp.d
          });
          this.closePopup = Dp.tearDownNotification;
          const ap = await Dp.getResult();
          if (!0 === ap) this.accept();
          else if (!1 === ap) {
            var Tp;
            null === (Tp = this.popup.optOut) || void 0 === Tp || Tp.decline()
          }
          return !0 === ap
        } finally {
          this.isAsking = !1, this.closePopup = null
        }
      }
      close() {
        return !!this.closePopup && (this.closePopup(), !0)
      }
    }
  },
  41727: (pp, op, gp) => {
    gp.d(op, {
      e: () => Tp,
      i: () => Zp
    });
    const Zp = {
      key: "worldCode",
      label: "World Code",
      codeBlock: !1
    };

    function Tp(pp, op, gp) {
      return {
        key: pp,
        label: `Code block at ${op.join(", ")}`,
        codeBlock: !0,
        pos: op,
        canChangePos: gp
      }
    }
  },
  41724: (pp, op, gp) => {
    gp.d(op, {
      d: () => Zp,
      g: () => zp,
      i: () => Op,
      j: () => Tp
    });
    const Zp = "code block",
      Tp = "World Code/";

    function zp(pp) {
      return pp.trim().toLowerCase().startsWith(Tp.toLowerCase())
    }

    function Op(pp) {
      return pp.trim().slice(Tp.length).replace(/^\.?\//, "")
    }
  },
  41694: (pp, op, gp) => {
    gp.d(op, {
      d: () => ap,
      h: () => Ip
    });
    var Zp = gp(64),
      Tp = gp(20),
      zp = gp(33);
    let Op = null;
    async function Dp() {
      var pp, op;
      return Op ??= Promise.resolve().then((() => gp(1446))).then((pp => pp.userContextManager)), null !== (pp = null === (op = (await Op).peekCurrentUserContextOwner()) || void 0 === op ? void 0 : op.whamm) && void 0 !== pp ? pp : null
    }
    class ap {
      constructor(pp) {
        this.storageKey = pp, this.player = null, this.accountChanges = 0, this.unsaved = new Map, this.listeners = new Set, this.listening = !1, this.subscribe = pp => (this.listen(), this.listeners.add(pp), () => {
          this.listeners.delete(pp)
        })
      }
      get() {
        var pp, op;
        return null === this.player ? null : null !== (pp = null !== (op = this.unsaved.get(this.player)) && void 0 !== op ? op : this.readAnswers()[this.player]) && void 0 !== pp ? pp : null
      }
      getPlayer() {
        return this.player
      }
      async refresh() {
        this.listen();
        const pp = this.accountChanges,
          op = await Dp().catch((pp => (console.error(`AI Helper: couldn't look up the player for ${this.storageKey}`, pp), null)));
        return null !== op && op !== this.player && pp === this.accountChanges && (this.player = op, this.notify()), this.get()
      }
      set(pp) {
        null !== this.player ? (zp.j.setItem(this.storageKey, {
          ...this.readAnswers(),
          [this.player]: pp
        }) ? this.unsaved.delete(this.player) : this.unsaved.set(this.player, pp), this.notify()) : console.warn(`AI Helper: ${this.storageKey} answered before the player was known`)
      }
      readAnswers() {
        const pp = zp.j.getItem(this.storageKey);
        return null !== pp && "object" === typeof pp ? pp : {}
      }
      listen() {
        this.listening || (this.listening = !0, window.addEventListener("storage", (() => {
          this.notify()
        })), Tp.e.subscribe("userContextUpdated", (() => {
          this.accountChanges++, null !== this.player && (this.player = null, this.notify()), this.refresh()
        })))
      }
      notify() {
        for (const pp of this.listeners) pp()
      }
    }

    function Bp(pp) {
      return {
        answer: pp.get(),
        hasPlayer: null !== pp.getPlayer()
      }
    }

    function Ip(pp) {
      const [op, gp] = (0, Zp.useState)((() => Bp(pp)));
      return (0, Zp.useEffect)((() => {
        const op = pp.subscribe((() => {
          gp(Bp(pp))
        }));
        return pp.refresh(), op
      }), [pp]), op
    }
  },
  41702: (pp, op, gp) => {
    gp.d(op, {
      e: () => Op,
      g: () => Bp,
      i: () => Ip,
      l: () => ap,
      m: () => lp
    });
    var Zp = gp(64),
      Tp = gp(33),
      zp = gp(106);
    class Op {
      constructor(pp, op, gp) {
        let Zp = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this.storageKey = pp, this.defaultValue = op, this.parse = gp, this.canChange = Zp, this.value = null, this.listeners = new Set, this.get = () => {
          if (!this.canChange) return this.defaultValue;
          var pp;
          null === this.value && (this.value = null !== (pp = this.parse(Tp.j.getItem(this.storageKey))) && void 0 !== pp ? pp : this.defaultValue);
          return this.value
        }, this.set = pp => {
          this.value = pp, Tp.j.setItem(this.storageKey, pp);
          for (const op of this.listeners) op(pp)
        }
      }
      subscribe(pp) {
        return this.listeners.add(pp), () => {
          this.listeners.delete(pp)
        }
      }
    }

    function Dp(pp) {
      return "boolean" === typeof pp ? pp : null
    }
    const ap = new Op("codeEditorLightMode", !1, Dp),
      Bp = new Op("codeEditorAiHints", !0, Dp),
      Ip = new Op("codeEditorAiKeySafetyCheck", !0, Dp, zp.featureFlags.isOwnTopLevelSite);

    function lp(pp) {
      const [op, gp] = (0, Zp.useState)(pp.get);
      return (0, Zp.useEffect)((() => {
        const op = pp.subscribe(gp);
        return gp(pp.get()), op
      }), [pp]), [op, pp.set]
    }
  },
  41672: (pp, op, gp) => {
    gp.d(op, {
      d: () => Zp
    });
    const Zp = "CodeEditorPopup"
  },
  41707: (pp, op, gp) => {
    gp.d(op, {
      d: () => Bp,
      g: () => ap
    });
    var Zp = gp(1840),
      Tp = gp(41685),
      zp = gp(41702),
      Op = gp(41672);

    function Dp(pp, op, gp) {
      pp ? gp(!0) : Zp.NotificationProvider.showPromptPopup({
        title: op,
        confirmText: "general:yes",
        destructive: !0,
        cancelText: "general:no",
        middleScreenPopupContainerClassName: Op.d
      }).getResult().then((pp => {
        !0 === pp && gp(!1)
      }))
    }

    function ap(pp) {
      Dp(pp, "aiHelperSafetyCheck:offWarning", (pp => {
        Tp.g.set(pp)
      }))
    }

    function Bp(pp) {
      Dp(pp, "codeEditorAiKeySafetyCheck:offWarning", zp.i.set)
    }
  },
  41682: (pp, op, gp) => {
    gp.d(op, {
      A: () => np,
      E: () => Fp,
      F: () => Ap,
      I: () => Mp,
      b: () => qp,
      e: () => ap,
      f: () => Cp,
      g: () => sp,
      j: () => Dp,
      n: () => Ip,
      o: () => jp,
      q: () => ip,
      r: () => Vp,
      t: () => Jp,
      w: () => yp,
      x: () => bp
    });
    var Zp = gp(4234),
      Tp = gp(41678);
    const zp = "bloxd-world-code-directory-sync",
      Op = "handles",
      Dp = "[INVALID SCHEMATIC PLACEHOLDER]";

    function ap(pp, op) {
      return `${pp}::${op}`
    }
    const Bp = new Set(["node_modules", ".git"]);

    function Ip() {
      return "undefined" !== typeof window && "function" === typeof window.showDirectoryPicker
    }

    function lp() {
      return new Promise(((pp, op) => {
        const gp = indexedDB.open(zp, 1);
        gp.onupgradeneeded = () => {
          const pp = gp.result;
          pp.objectStoreNames.contains(Op) || pp.createObjectStore(Op)
        }, gp.onsuccess = () => {
          pp(gp.result)
        }, gp.onerror = () => {
          var pp;
          op(null !== (pp = gp.error) && void 0 !== pp ? pp : new Error("Failed to open directory sync IndexedDB"))
        }
      }))
    }
    async function bp(pp, op) {
      const gp = await lp();
      try {
        await new Promise(((Zp, Tp) => {
          const zp = gp.transaction(Op, "readwrite");
          zp.objectStore(Op).put(op, pp), zp.oncomplete = () => {
            Zp()
          }, zp.onerror = () => {
            var pp;
            Tp(null !== (pp = zp.error) && void 0 !== pp ? pp : new Error("Failed to store directory handle"))
          }
        }))
      } finally {
        gp.close()
      }
    }
    async function jp(pp) {
      const op = await lp();
      try {
        return await new Promise(((gp, Zp) => {
          const Tp = op.transaction(Op, "readonly").objectStore(Op).get(pp);
          Tp.onsuccess = () => {
            var pp;
            gp(null !== (pp = Tp.result) && void 0 !== pp ? pp : null)
          }, Tp.onerror = () => {
            var pp;
            Zp(null !== (pp = Tp.error) && void 0 !== pp ? pp : new Error("Failed to load directory handle"))
          }
        }))
      } finally {
        op.close()
      }
    }
    async function qp(pp) {
      const op = await lp();
      try {
        await new Promise(((gp, Zp) => {
          const Tp = op.transaction(Op, "readwrite");
          Tp.objectStore(Op).delete(pp), Tp.oncomplete = () => {
            gp()
          }, Tp.onerror = () => {
            var pp;
            Zp(null !== (pp = Tp.error) && void 0 !== pp ? pp : new Error("Failed to clear directory handle"))
          }
        }))
      } finally {
        op.close()
      }
    }
    async function Cp(pp) {
      const op = {
        mode: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "readwrite"
      };
      return "granted" === await pp.queryPermission(op) || "granted" === await pp.requestPermission(op)
    }
    async function ip(pp) {
      if (!Ip()) return null;
      try {
        const op = await window.showDirectoryPicker({
          mode: "readwrite"
        });
        return await bp(pp, op), op
      } catch (op) {
        if (function(pp) {
            return pp instanceof DOMException && "AbortError" === pp.name
          }(op)) return null;
        throw op
      }
    }

    function Up(pp) {
      return pp.startsWith(".") || Bp.has(pp)
    }

    function rp(pp) {
      if (!pp) return !0;
      const op = pp.split("/");
      for (const gp of op)
        if ("" === gp || "." === gp || ".." === gp) return !1;
      return !0
    }
    async function dp(pp, op, gp) {
      for await (const [zp, Op] of pp.entries()) {
        if ("directory" === Op.kind) {
          if (Up(zp)) continue;
          const pp = op ? `${op}/${zp}` : zp;
          if (!rp(pp)) continue;
          await dp(Op, pp, gp);
          continue
        }
        const pp = op ? `${op}/${zp}` : zp;
        if (!(0, Zp.r)(pp) && !(0, Tp.c)(pp)) continue;
        const Dp = await Op.getFile();
        gp[pp] = (0, Tp.c)(pp) ? await Lp(Dp) : await Dp.text()
      }
    }
    async function Vp(pp) {
      const op = {};
      return await dp(pp, "", op), op
    }

    function vp(pp) {
      return !(!pp || pp !== pp.trim() || pp.startsWith("/") || pp.includes("\\") || pp.includes("\0")) && rp(pp)
    }
    async function Sp(pp, op, gp) {
      const Zp = op.split("/"),
        Tp = Zp[Zp.length - 1];
      let zp = pp;
      for (let Op = 0; Op < Zp.length - 1; Op++) zp = await zp.getDirectoryHandle(Zp[Op], {
        create: gp
      });
      return {
        dir: zp,
        fileName: Tp
      }
    }
    async function Rp(pp, op, gp) {
      if (!vp(op)) throw new Error(`Refusing to write unsafe path: ${op}`);
      const {
        dir: Zp,
        fileName: Tp
      } = await Sp(pp, op, !0), zp = await Zp.getFileHandle(Tp, {
        create: !0
      }), Op = await zp.createWritable();
      await Op.write(gp), await Op.close()
    }
    async function Fp(pp, op, gp) {
      const Zp = await async function(pp, op) {
        if (!vp(op)) return null;
        try {
          const {
            dir: gp,
            fileName: Zp
          } = await Sp(pp, op, !1), Tp = await gp.getFileHandle(Zp), zp = await Tp.getFile();
          return await zp.text()
        } catch (gp) {
          if (gp instanceof DOMException && ("NotFoundError" === gp.name || "NotAllowedError" === gp.name)) return null;
          throw gp
        }
      }(pp, op);
      Zp !== gp && await Rp(pp, op, gp)
    }
    async function Ap(pp, op, gp) {
      if (!(0, Zp.r)(op) && !(0, Tp.c)(op)) throw new Error(`Refusing to write non-allowlisted path: ${op}`);
      if ((0, Tp.c)(op)) {
        if (await kp(pp, op) === Dp) throw new Error(`Move the binary schematic ${op} outside the linked folder before syncing its placeholder`)
      }
      await Rp(pp, op, gp)
    }
    async function yp(pp, op) {
      if (!vp(op)) throw new Error(`Refusing to remove unsafe path: ${op}`);
      try {
        const {
          dir: gp,
          fileName: Zp
        } = await Sp(pp, op, !1);
        await gp.removeEntry(Zp)
      } catch (gp) {
        if (gp instanceof DOMException && ("NotFoundError" === gp.name || "NotAllowedError" === gp.name)) return;
        throw gp
      }
    }
    async function sp(pp, op) {
      if (!vp(op)) return null;
      try {
        const gp = op.split("/");
        let Zp = pp;
        for (const pp of gp) Zp = await Zp.getDirectoryHandle(pp);
        return Zp
      } catch (gp) {
        if (gp instanceof DOMException && ("NotFoundError" === gp.name || "NotAllowedError" === gp.name)) return null;
        throw gp
      }
    }
    async function Jp(pp, op) {
      if ((0, Zp.r)(op) || (0, Tp.c)(op)) {
        if ((0, Tp.c)(op)) {
          if (await kp(pp, op) === Dp) throw new Error(`Refusing to remove a binary schematic: ${op}`)
        }
        await yp(pp, op)
      }
    }
    async function Lp(pp) {
      if (pp.size > 64) return Dp;
      const op = await pp.text();
      return Array.from(op).some((pp => {
        const op = pp.charCodeAt(0);
        return op < 9 || op > 13 && op < 32 || 65533 === op
      })) ? Dp : op
    }
    async function kp(pp, op) {
      try {
        const {
          dir: gp,
          fileName: Zp
        } = await Sp(pp, op, !1);
        return await Lp(await (await gp.getFileHandle(Zp)).getFile())
      } catch (gp) {
        if (gp instanceof DOMException && "NotFoundError" === gp.name) return null;
        throw gp
      }
    }
    async function Mp(pp, op) {
      const gp = await Vp(pp);
      for (const Zp of Object.keys(gp)) Zp in op || (0, Tp.c)(Zp) || await Jp(pp, Zp);
      for (const [zp, Op] of Object.entries(op))((0, Zp.r)(zp) || (0, Tp.c)(zp)) && await Ap(pp, zp, Op)
    }

    function np(pp, op) {
      var gp, Zp;
      let Tp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const zp = null !== (gp = Tp.debounceMs) && void 0 !== gp ? gp : 300,
        Op = null !== (Zp = Tp.pollMs) && void 0 !== Zp ? Zp : 1e3;
      let Dp = !1,
        ap = null,
        Bp = null,
        Ip = null;
      const lp = () => {
          Dp || (ap && clearTimeout(ap), ap = setTimeout((() => {
            ap = null, bp()
          }), zp))
        },
        bp = async () => {
          if (!Dp) try {
            if (!await Cp(pp, "readwrite")) return;
            const gp = await Vp(pp);
            Dp || op(gp)
          } catch (gp) {
            console.error("[WorldCodeDirectorySync] Failed to read watched directory", gp)
          }
        };
      bp();
      const jp = window.FileSystemObserver;
      if (jp) try {
        Ip = new jp((() => {
          lp()
        })), Ip.observe(pp, {
          recursive: !0
        })
      } catch (qp) {
        console.warn("[WorldCodeDirectorySync] FileSystemObserver unavailable, falling back to polling", qp), Ip = null
      }
      return Ip || (Bp = setInterval((() => {
        lp()
      }), Op)), () => {
        Dp = !0, ap && clearTimeout(ap), Bp && clearInterval(Bp), Ip && Ip.disconnect()
      }
    }
  },
  41309: (pp, op, gp) => {
    gp.d(op, {
      b: () => Up
    });
    var Zp = gp(1607),
      Tp = gp(64),
      zp = gp(79),
      Op = gp(1521),
      Dp = gp(1396),
      ap = gp.n(Dp),
      Bp = gp(2348),
      Ip = gp(1875),
      lp = gp(1631),
      bp = gp(1981),
      jp = gp(2255),
      qp = gp(1977),
      Cp = gp(1620);
    const ip = 14;

    function Up(pp) {
      let {
        className: op,
        triggerElementRef: gp,
        options: Dp
      } = pp;
      const {
        t: Up
      } = (0, Op.D)(), [rp, dp] = (0, Tp.useState)(!1), [Vp, vp] = (0, Tp.useState)({
        x: 0,
        y: 0
      }), Sp = (0, Tp.useRef)(null);
      (0, Tp.useEffect)((() => {
        let pp = null;
        const op = op => {
            pp = {
              x: op.clientX,
              y: op.clientY
            }
          },
          Zp = op => {
            if (null === pp || !(0, qp.d)(pp, op)) return;
            pp = null;
            const gp = ip * (0, Bp.getRemInPx)();
            vp({
              x: Math.min(op.clientX, window.innerWidth - gp - 5),
              y: op.clientY
            }), dp((pp => !pp))
          },
          Tp = pp => {
            var op;
            null !== (op = Sp.current) && void 0 !== op && op.contains(pp.relatedTarget) || dp(!1)
          },
          zp = gp.current;
        return zp.addEventListener("pointerdown", op), zp.addEventListener("pointerup", Zp), zp.addEventListener("mouseleave", Tp), () => {
          zp.removeEventListener("pointerdown", op), zp.removeEventListener("pointerup", Zp), zp.removeEventListener("mouseleave", Tp)
        }
      }), [gp]), (0, Tp.useEffect)((() => {
        if (rp) return (0, jp.d)("pointerdown", (pp => {
          !Sp.current || Sp.current.contains(pp.target) || gp.current.contains(pp.target) || dp(!1)
        }))
      }), [rp, gp]), (0, Tp.useLayoutEffect)((() => {
        if (!rp || !Sp.current) return;
        const pp = Sp.current.getBoundingClientRect().height,
          op = Math.max(5, window.innerHeight - pp - 5);
        Vp.y > op && vp({
          x: Vp.x,
          y: op
        })
      }), [rp, Vp]), (0, lp.p)("popup", Sp, (() => {
        dp(!1)
      }), rp);
      const Rp = Dp.filter((pp => !1 !== pp.show));
      return rp && 0 !== Rp.length ? (0, zp.createPortal)((0, Cp.jsx)(Zp.b, {
        level: 3,
        surface: "raised",
        ref: Sp,
        className: ap()("FloatingActions", {
          [op]: op
        }),
        style: {
          width: `${ip}rem`,
          top: Vp.y,
          left: Vp.x
        },
        children: Rp.map((pp => {
          let {
            icon: op,
            text: gp,
            onPointerDown: Zp,
            analyticsClick: Tp
          } = pp;
          return (0, Cp.jsxs)("div", {
            className: "FloatingAction",
            "data-pad-focusable": !0,
            onPointerUp: pp => {
              void 0 !== Tp && (0, bp.reportAnalyticsClick)(Tp), Zp(pp), dp(!1), pp.stopPropagation()
            },
            children: [(0, Cp.jsx)(Ip.e, {
              name: op
            }), (0, Cp.jsx)("div", {
              children: Up(gp)
            })]
          }, gp)
        }))
      }), function() {
        var pp;
        return null !== (pp = document.querySelector(".WholeAppWrapperInner")) && void 0 !== pp ? pp : document.body
      }()) : null
    }
  },
  41314: (pp, op, gp) => {
    gp.d(op, {
      c: () => lp
    });
    var Zp = gp(2637),
      Tp = gp(4260),
      zp = gp(41323),
      Op = gp(41327);
    const Dp = {
      kick: "lobbyManageEntry:kicked",
      ban: "lobbyManageEntry:banned",
      unban: "lobbyManageEntry:unbanned"
    };

    function ap(pp, op) {
      return async () => function(pp, op, gp) {
        return null === op ? {
          message: {
            key: "lobbyManageEntry:noAnswer"
          },
          next: null
        } : op.ok ? {
          message: {
            key: Dp[pp.type]
          },
          next: gp
        } : {
          message: {
            fromServer: op.message
          },
          next: null
        }
      }(pp, await (0, zp.g)(pp), op())
    }

    function Bp(pp) {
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
        run: ap({
          type: "ban",
          name: pp
        }, (() => function(pp) {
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
            run: ap({
              type: "unban",
              name: pp
            }, (() => null))
          }
        }(pp)))
      }
    }

    function Ip(pp, op) {
      if (null === pp) return [];
      const gp = [],
        Zp = function(pp, op) {
          var gp, Zp;
          return null !== (gp = null !== (Zp = pp.here.find((pp => pp.name === op))) && void 0 !== Zp ? Zp : pp.away.find((pp => pp.name === op))) && void 0 !== gp ? gp : null
        }(pp, op);
      var zp, Dp;
      null !== Zp && void 0 !== Zp && Zp.can.kick && gp.push((zp = op, Dp = Zp.can.ban, {
        kind: "act",
        icon: "person-falling-burst",
        text: "lobbyManageEntry:kick",
        destructive: !1,
        confirm: null,
        analyticsClick: {
          id: "lobby_manage.kick",
          value: "profile_card"
        },
        run: ap({
          type: "kick",
          name: zp
        }, (() => Dp ? Bp(zp) : null))
      })), null !== Zp && void 0 !== Zp && Zp.can.ban && gp.push(Bp(op));
      const Ip = null !== Zp && (0, Op.k)(Zp).length > 0;
      let lp = "lobbyManageEntry:manageLobby";
      return Ip && (lp = "none" === Zp.role ? "lobbyManageEntry:giveRole" : "lobbyManageEntry:changeRole"), gp.push({
        kind: "leave",
        icon: "users-gear",
        text: lp,
        destructive: !1,
        onClick: () => {
          (0, Tp.i)({
            page: "players",
            focusName: op,
            source: Ip ? "profile_card_role" : "profile_card"
          })
        }
      }), gp
    }

    function lp(pp) {
      var op;
      return Ip(null !== (op = Zp.d.get("lobbyManage")) && void 0 !== op ? op : null, pp)
    }
  },
  37602: (pp, op, gp) => {
    gp.d(op, {
      b: () => bp,
      d: () => qp
    });
    var Zp = gp(64),
      Tp = gp(1840),
      zp = gp(1521),
      Op = gp(1962),
      Dp = gp(6261),
      ap = gp(7556),
      Bp = gp(1607),
      Ip = gp(1655),
      lp = gp(1620);

    function bp(pp) {
      let {
        loading: op,
        schematics: gp,
        onSchematicPicked: Zp,
        selectedSchematicIdList: Tp = [],
        disableAutoExport: ap
      } = pp;
      const {
        t: Bp
      } = (0, zp.D)();
      return (0, lp.jsxs)("div", {
        className: "SchematicList",
        children: [op && (0, lp.jsx)(Op.d, {}), !op && 0 === gp.length && (0, lp.jsx)("div", {
          className: "NoSchematicsText",
          children: Bp("worldBuilder:noSavedSchematic")
        }), !op && gp.map((pp => (0, lp.jsx)(Dp.e, {
          source: {
            type: "schematic",
            schematic: pp
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            Zp(pp)
          },
          isSelected: Tp.includes(pp.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: pp.isAutoExported && ap,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, pp.schematicId)))]
      })
    }

    function jp(pp) {
      let {
        ownedSchematics: op,
        currentWorldSchematicId: gp,
        onClose: Tp
      } = pp;
      const {
        t: Op
      } = (0, zp.D)(), [Dp, jp] = (0, Zp.useState)(null);
      return (0, lp.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === Dp && (0, lp.jsxs)(lp.Fragment, {
          children: [(0, lp.jsx)(Ip.b, {
            role: "heading",
            "aria-level": 1,
            children: Op("worldBuilder:schematicList")
          }), (0, lp.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, lp.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: Op("worldBuilder:clickSchematicForOptions")
            }), (0, lp.jsx)(Bp.b, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, lp.jsx)(bp, {
                loading: !1,
                schematics: op,
                onSchematicPicked: pp => {
                  jp(pp)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== Dp && (0, lp.jsx)(ap.l, {
          schematic: Dp,
          inSourceWorld: Dp.schematicId === gp,
          onSchematicUpdate: pp => {
            jp(pp)
          },
          onClose: () => {
            jp(null), Tp()
          }
        })]
      })
    }

    function qp(pp) {
      let {
        ownedSchematics: op,
        currentWorldSchematicId: gp,
        onClose: Zp
      } = pp;
      Tp.NotificationProvider.showCustomPopup({
        body: pp => (0, lp.jsx)(jp, {
          ownedSchematics: op,
          currentWorldSchematicId: gp,
          onClose: pp
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Zp,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  37784: (pp, op, gp) => {
    gp.d(op, {
      c: () => Fp,
      e: () => Sp,
      h: () => Rp,
      i: () => qp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(64),
      Op = gp(79),
      Dp = gp(1854),
      ap = gp(1954),
      Bp = gp(1847),
      Ip = gp(1631),
      lp = gp(1521),
      bp = gp(37793),
      jp = gp(1620);

    function qp(pp) {
      const [op, gp] = (0, zp.useState)((() => (0, bp.p)(pp)));
      return (0, zp.useEffect)((() => (gp((0, bp.p)(pp)), (0, bp.G)((() => {
        gp((0, bp.p)(pp))
      })))), [pp]), op
    }

    function Cp(pp, op) {
      "function" === typeof pp ? pp(op) : pp && (pp.current = op)
    }

    function ip(pp) {
      let {
        tutorial: op,
        step: gp,
        enabled: Zp = !0
      } = pp;
      const Tp = qp(op);
      return Zp && Tp === gp
    }

    function Up(pp, op) {
      const gp = (0, bp.q)(pp),
        Zp = gp.indexOf(op);
      return !gp.slice(Zp + 1).some((op => (0, bp.u)(pp, op)))
    }

    function rp(pp, op, gp, Zp) {
      let {
        tutorial: Tp,
        step: zp,
        waitForClick: Op = !1,
        onPrevious: Dp
      } = pp;
      const ap = op && (0, bp.t)(Tp, zp),
        Bp = op && !Up(Tp, zp),
        lp = Op ? Zp : gp;
      let jp = null;
      ap ? jp = () => {
        null === Dp || void 0 === Dp || Dp(), (0, bp.s)(Tp, zp)
      } : Bp && (jp = () => {
        (0, bp.l)(Tp)
      }), (0, Ip.p)("popup", null !== lp && void 0 !== lp ? lp : gp, jp, op && null !== lp, null, ap ? void 0 : "controller:menusSkipTutorial")
    }

    function dp(pp) {
      let {
        tutorial: op,
        step: gp,
        text: Zp,
        waitForClick: Tp = !1,
        onPrevious: zp
      } = pp;
      const {
        t: Op
      } = (0, lp.D)(), Dp = Up(op, gp);
      return (0, jp.jsxs)(jp.Fragment, {
        children: [(0, jp.jsx)("div", {
          className: "TutorialStepText",
          children: Zp
        }), (0, jp.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, bp.t)(op, gp) && (0, jp.jsx)(ap.f, {
            className: "TutorialStepButton",
            onClick: () => {
              null === zp || void 0 === zp || zp(), (0, bp.s)(op, gp)
            },
            children: Op("tutorial:back")
          }), !Tp && (0, jp.jsx)(ap.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, bp.e)(gp)
            },
            padDefaultFocus: !0,
            children: Op(Dp ? "tutorial:done" : "tutorial:next")
          }), !Dp && (0, jp.jsx)(ap.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, bp.l)(op)
            },
            children: Op("tutorial:skip")
          })]
        })]
      })
    }
    const Vp = 6;

    function vp(pp) {
      let {
        rect: op,
        margin: gp
      } = pp;
      const Zp = Math.max(0, op.top - gp),
        Tp = op.bottom + gp,
        zp = Math.max(0, op.left - gp),
        Op = op.right + gp;
      return (0, jp.jsxs)(jp.Fragment, {
        children: [(0, jp.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: Zp
          }
        }), (0, jp.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Tp,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, jp.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Zp,
            left: 0,
            width: zp,
            height: Tp - Zp
          }
        }), (0, jp.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Zp,
            left: Op,
            right: 0,
            height: Tp - Zp
          }
        })]
      })
    }

    function Sp(pp) {
      let {
        target: op,
        placement: gp,
        boxRef: Zp,
        className: ap,
        spotlight: Ip = !0,
        spotlightMargin: lp = Vp,
        children: bp
      } = pp;
      const {
        getArrowProps: qp,
        getTooltipProps: Cp,
        setTooltipRef: ip,
        setTriggerRef: Up,
        update: rp
      } = (0, Dp.d)({
        placement: gp,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, lp]
      });
      (0, zp.useLayoutEffect)((() => {
        Up(op)
      }), [op, Up]);
      const dp = function(pp, op) {
        const [gp, Zp] = (0, zp.useState)(null);
        return (0, zp.useEffect)((() => {
          if (!op || !pp) return void Zp(null);
          let gp = 0,
            Tp = null;
          const zp = () => {
            const op = pp.getBoundingClientRect();
            Tp && op.left === Tp.left && op.top === Tp.top && op.width === Tp.width && op.height === Tp.height || (Tp = op, Zp(op)), gp = requestAnimationFrame(zp)
          };
          return zp(), () => {
            cancelAnimationFrame(gp)
          }
        }), [pp, op]), gp
      }(op, Ip);
      (0, zp.useEffect)((() => {
        null === rp || void 0 === rp || rp()
      }), [dp, rp]), (0, zp.useEffect)((() => {
        if (Ip || !op || !rp) return;
        const pp = new ResizeObserver((() => {
          rp()
        }));
        return pp.observe(op), op.parentElement && pp.observe(op.parentElement), () => {
          pp.disconnect()
        }
      }), [op, Ip, rp]), (0, zp.useEffect)((() => {
        Ip && (null === op || void 0 === op || op.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [op, Ip]);
      const Sp = (0, zp.useCallback)((pp => {
        ip(pp), Zp && (Zp.current = pp)
      }), [ip, Zp]);
      return (0, Op.createPortal)((0, jp.jsxs)(jp.Fragment, {
        children: [dp && (0, jp.jsx)(vp, {
          rect: dp,
          margin: lp
        }), (0, jp.jsxs)("div", {
          ref: Sp,
          ...Cp({
            className: Tp()("tooltip-container SmallTextLight TutorialStep", ap)
          }),
          children: [bp, (0, jp.jsx)("div", {
            ...qp({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Bp.i)())
    }
    const Rp = (0, zp.forwardRef)((function(pp, op) {
      let {
        placement: gp = "right",
        children: Zp,
        ...Tp
      } = pp;
      const Op = ip(Tp),
        Dp = (0, zp.useRef)(null),
        ap = (0, zp.useRef)(null);
      rp(Tp, Op, Dp, ap);
      const [Bp, Ip] = (0, zp.useState)(null), lp = Zp.ref, bp = (0, zp.useCallback)((pp => {
        ap.current = pp, Ip(pp), Cp(op, pp), Cp(lp, pp)
      }), [op, lp]);
      return (0, jp.jsxs)(jp.Fragment, {
        children: [(0, zp.cloneElement)(Zp, {
          ref: bp
        }), Op && (0, jp.jsx)(Sp, {
          target: Bp,
          placement: gp,
          boxRef: Dp,
          children: (0, jp.jsx)(dp, {
            ...Tp
          })
        })]
      })
    }));

    function Fp(pp) {
      const op = ip(pp),
        gp = (0, zp.useRef)(null);
      return rp(pp, op, gp, null), op ? (0, Op.createPortal)((0, jp.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, jp.jsx)("div", {
          ref: gp,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, jp.jsx)(dp, {
            ...pp
          })
        })
      }), (0, Bp.i)()) : null
    }
  },
  41719: (pp, op, gp) => {
    gp.d(op, {
      d: () => zp
    });
    var Zp = gp(18),
      Tp = gp(1803);

    function zp() {
      const {
        clientEscMenuOptions: pp
      } = (0, Zp.m)(["clientEscMenuOptions"]);
      return (0, Tp.y)() && pp.showChat
    }
  },
  37793: (pp, op, gp) => {
    gp.d(op, {
      C: () => cp,
      F: () => Xp,
      G: () => Gp,
      c: () => ap,
      e: () => Jp,
      i: () => Dp,
      l: () => np,
      p: () => yp,
      q: () => Sp,
      s: () => Mp,
      t: () => kp,
      u: () => Ap,
      x: () => mp,
      z: () => Wp
    });
    var Zp = gp(33);
    const Tp = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      zp = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      Op = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Dp = zp.filter((pp => "docsButton" !== pp)),
      ap = Op.filter((pp => "aiHelperButton" !== pp)),
      Bp = "codeEditorTutorials",
      Ip = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      lp = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let bp = null,
      jp = null;
    const qp = new Set,
      Cp = new Set;
    let ip = null;
    const Up = new Set,
      rp = new Set;

    function dp() {
      rp.forEach((pp => {
        pp()
      }))
    }

    function Vp() {
      if (!bp) {
        const pp = Zp.j.getItem(Bp);
        bp = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof pp && null !== pp ? pp : {}
        }
      }
      return bp
    }

    function vp(pp) {
      const op = Vp();
      op[pp] || (bp = {
        ...op,
        [pp]: !0
      }, Zp.j.setItem(Bp, bp))
    }

    function Sp(pp) {
      return "docsOverview" === pp ? zp : "aiHelperOverview" === pp ? Op : jp ? Tp[jp] : []
    }

    function Rp(pp) {
      return ("worldCodeButton" !== pp || !Vp().worldCodeIntroShown) && !Up.has(pp)
    }

    function Fp(pp) {
      var op;
      return (null === (op = ip) || void 0 === op ? void 0 : op.name) === pp ? ip.stepsDone : qp
    }

    function Ap(pp, op) {
      if (! function(pp) {
          return ip ? ip.name === pp : "welcome" === pp
        }(pp) || !Rp(op) || Fp(pp).has(op)) return !1;
      if (ip) return !0;
      const gp = Ip[op];
      return gp ? !Vp()[gp] || Cp.has(op) : !Vp()[lp[pp]]
    }

    function yp(pp) {
      var op;
      return null !== (op = Sp(pp).find((op => Ap(pp, op)))) && void 0 !== op ? op : null
    }

    function sp(pp) {
      var op;
      vp(lp[pp]), (null === (op = ip) || void 0 === op ? void 0 : op.name) === pp && (ip = null)
    }

    function Jp(pp) {
      const op = (ip ? [ip.name] : ["welcome", "docsOverview"]).find((op => yp(op) === pp));
      if (!op) return;
      Fp(op).add(pp);
      const gp = Ip[pp];
      gp && (vp(gp), ip || Cp.add(pp)), null === yp(op) && sp(op), dp()
    }

    function Lp(pp, op) {
      const gp = Sp(pp),
        Zp = Fp(pp);
      for (let Tp = gp.indexOf(op) - 1; Tp >= 0; Tp--)
        if (Zp.has(gp[Tp]) && Rp(gp[Tp])) return gp[Tp];
      return null
    }

    function kp(pp, op) {
      return null !== Lp(pp, op)
    }

    function Mp(pp, op) {
      const gp = Lp(pp, op);
      gp && (Fp(pp).delete(gp), dp())
    }

    function np(pp) {
      sp(pp), "welcome" === pp && Sp("welcome").forEach((pp => {
        const op = Ip[pp];
        op && vp(op)
      })), dp()
    }

    function Xp(pp) {
      ip = {
        name: pp,
        stepsDone: new Set
      }, dp()
    }

    function mp() {
      (ip || 0 !== qp.size || 0 !== Cp.size) && (ip = null, qp.clear(), Cp.clear(), dp())
    }

    function Wp(pp, op) {
      const gp = op ? pp : jp === pp ? null : jp;
      gp !== jp && (jp = gp, dp())
    }

    function cp(pp, op) {
      Up.has(pp) === op && (op ? Up.delete(pp) : Up.add(pp), dp())
    }

    function Gp(pp) {
      return rp.add(pp), () => {
        rp.delete(pp)
      }
    }
  },
  40725: (pp, op, gp) => {
    gp.d(op, {
      B: () => vp,
      c: () => Tp,
      d: () => qp,
      e: () => Op,
      f: () => Cp,
      h: () => Vp,
      i: () => bp,
      k: () => Sp,
      l: () => zp,
      o: () => Ip,
      s: () => lp,
      t: () => dp,
      w: () => Up,
      z: () => rp
    });
    var Zp = gp(2550);
    const Tp = [{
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

    function zp(pp) {
      return (0, Zp.j)(pp.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function Op(pp, op) {
      const {
        numLines: gp,
        charsPerLine: Zp
      } = Tp[op];
      return Rp(pp, gp, Zp, !1)
    }
    const Dp = 7 / 8,
      ap = .25,
      Bp = 8;

    function Ip(pp, op) {
      return {
        width: Math.min(pp, Bp) - 2 * ap,
        height: Math.min(op, Bp) - 2 * ap
      }
    }

    function lp(pp, op, gp) {
      const Zp = Ip(pp, op),
        {
          numLines: zp,
          charsPerLine: Op
        } = Tp[gp];
      return {
        numLines: Math.max(1, Math.floor(zp / Dp * Zp.height)),
        charsPerLine: Math.max(1, Math.floor(Op * Zp.width))
      }
    }

    function bp(pp, op, gp, Zp) {
      const {
        numLines: Tp,
        charsPerLine: zp
      } = lp(gp, Zp, op);
      return Rp(pp, Tp, zp, !1)
    }
    const jp = Math.max(...Tp.map(((pp, op) => {
        const {
          numLines: gp,
          charsPerLine: Zp
        } = lp(Bp, Bp, op);
        return gp * (3 * Zp + 1)
      }))),
      qp = (Math.max(17e3, jp + 1e3), 32e3);

    function Cp(pp) {
      return pp.slice(0, qp)
    }
    const ip = 512e3,
      Up = 64,
      rp = ip;

    function dp(pp) {
      const op = Math.max(0, rp - pp);
      return Math.min(ip, op)
    }

    function Vp(pp, op) {
      return pp.slice(0, dp(op))
    }
    const vp = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      gB: {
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

    function Sp(pp, op) {
      const {
        numLines: gp,
        charsPerLine: Zp
      } = vp[op];
      return Rp(pp, gp, Zp, !1)
    }

    function Rp(pp, op, gp, Zp, Tp) {
      (Tp || Zp) && (pp = pp.slice(0, null !== Tp && void 0 !== Tp ? Tp : op * gp));
      const zp = pp.split("\n");
      if (zp.length > op && zp.splice(op, zp.length - op), !Zp)
        for (let Op = 0; Op < zp.length; Op++) {
          const pp = zp[Op];
          pp.length > gp && (zp[Op] = pp.substring(0, gp), zp.length < op && zp.splice(Op + 1, 0, pp.substring(gp)))
        }
      return zp.join("\n")
    }
  },
  41712: (pp, op, gp) => {
    function Zp(pp, op) {
      return null === pp || null === op ? pp === op : pp[0] === op[0] && pp[1] === op[1] && pp[2] === op[2]
    }

    function Tp(pp) {
      return [pp[0] + .5, pp[1] + .5, pp[2] + .5]
    }
    gp.d(op, {
      e: () => Tp,
      g: () => Zp
    })
  },
  41666: (pp, op, gp) => {
    gp.d(op, {
      b: () => ap,
      c: () => Dp
    });
    const Zp = {
        files: {
          "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
          "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
        },
        dependencies: [],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  debugLog: () => debugLog\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:debugLog.ts\nfunction debugLog(message) {\n  console.log(`[debug] ${message}`);\n}\n\n// world-code-plugin:index.ts\nonPlayerJoin = (player) => {\n  api.log(`Player ${player} joined - Love from Debug Plugin!`);\n};\n',
        types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
      },
      Tp = {
        files: {
          "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\n\nexport type DialogueOpts = {\n\t/** Shown above the line, such as a name. */\n\tspeakerName?: string | CustomTextStyling\n\t/** A preset such as "regular" or "gruff", or every synth parameter. Omit for a silent line. */\n\tvoice?: SpeechVoice\n\t/** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n\tdurationMs?: number\n}\n\nconst hideTimeouts: Record<PlayerId, TimeoutId> = {}\n\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item\'s icon inline\n * @param opts - The speaker\'s name, the voice that reads it out, and how long it stays up\n */\nexport function sayDialogue(playerId: PlayerId, text: DialogueText, opts: DialogueOpts = {}) {\n\tif (hideTimeouts[playerId] !== undefined) {\n\t\tclearTimeout(hideTimeouts[playerId])\n\t\t// Cleared first, so a line said again replays rather than matching the value already set\n\t\tapi.setClientOption(playerId, "dialogue", null)\n\t}\n\tapi.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice })\n\thideTimeouts[playerId] = setTimeout(\n\t\t() => {\n\t\t\tclearDialogue(playerId)\n\t\t},\n\t\topts.durationMs ?? DEFAULT_DURATION_MS,\n\t\tplayerId,\n\t)\n}\n\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\nexport function clearDialogue(playerId: PlayerId) {\n\tif (hideTimeouts[playerId] === undefined) {\n\t\treturn\n\t}\n\tclearTimeout(hideTimeouts[playerId])\n\tdelete hideTimeouts[playerId]\n\tapi.setClientOption(playerId, "dialogue", null)\n}\n\nonPlayerLeave = (playerId: PlayerId) => {\n\tdelete hideTimeouts[playerId]\n}\n'
        },
        dependencies: ["helpers"],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  clearDialogue: () => clearDialogue,\n  sayDialogue: () => sayDialogue\n});\nmodule.exports = __toCommonJS(index_exports);\nvar import_helpers = require("@plugins/helpers");\nvar DEFAULT_DURATION_MS = 6e3;\nvar hideTimeouts = {};\nfunction sayDialogue(playerId, text, opts = {}) {\n  if (hideTimeouts[playerId] !== void 0) {\n    (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n    api.setClientOption(playerId, "dialogue", null);\n  }\n  api.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice });\n  hideTimeouts[playerId] = (0, import_helpers.setTimeout)(\n    () => {\n      clearDialogue(playerId);\n    },\n    opts.durationMs ?? DEFAULT_DURATION_MS,\n    playerId\n  );\n}\nfunction clearDialogue(playerId) {\n  if (hideTimeouts[playerId] === void 0) {\n    return;\n  }\n  (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n  delete hideTimeouts[playerId];\n  api.setClientOption(playerId, "dialogue", null);\n}\nonPlayerLeave = (playerId) => {\n  delete hideTimeouts[playerId];\n};\n',
        types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every synth parameter. Omit for a silent line. */\n    voice?: SpeechVoice;\n    /** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n    durationMs?: number;\n};\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item's icon inline\n * @param opts - The speaker's name, the voice that reads it out, and how long it stays up\n */\ndeclare function sayDialogue(playerId: PlayerId, text: DialogueText, opts?: DialogueOpts): void;\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\ndeclare function clearDialogue(playerId: PlayerId): void;\n\nexport { clearDialogue, sayDialogue };\nexport type { DialogueOpts };\n"
      },
      zp = {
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
      Op = {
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
      Dp = {
        debug: {
          name: "debug",
          specifier: "@plugins/debug",
          sourceVfsPath: "/node_modules/@plugins/debug/index.ts",
          typesVfsPath: "/node_modules/@plugins/debug/index.d.ts",
          files: Zp.files,
          dependencies: Zp.dependencies,
          bundledSource: Zp.bundledSource,
          types: Zp.types
        },
        dialogue: {
          name: "dialogue",
          specifier: "@plugins/dialogue",
          sourceVfsPath: "/node_modules/@plugins/dialogue/index.ts",
          typesVfsPath: "/node_modules/@plugins/dialogue/index.d.ts",
          files: Tp.files,
          dependencies: Tp.dependencies,
          bundledSource: Tp.bundledSource,
          types: Tp.types
        },
        helpers: {
          name: "helpers",
          specifier: "@plugins/helpers",
          sourceVfsPath: "/node_modules/@plugins/helpers/index.ts",
          typesVfsPath: "/node_modules/@plugins/helpers/index.d.ts",
          files: zp.files,
          dependencies: zp.dependencies,
          bundledSource: zp.bundledSource,
          types: zp.types
        },
        sessionBasedGame: {
          name: "sessionBasedGame",
          specifier: "@plugins/sessionBasedGame",
          sourceVfsPath: "/node_modules/@plugins/sessionBasedGame/index.ts",
          typesVfsPath: "/node_modules/@plugins/sessionBasedGame/index.d.ts",
          files: Op.files,
          dependencies: Op.dependencies,
          bundledSource: Op.bundledSource,
          types: Op.types
        }
      };

    function ap(pp) {
      const op = [],
        gp = new Set,
        Zp = pp => {
          if (gp.has(pp)) return;
          const Tp = Dp[pp];
          if (Tp) {
            gp.add(pp);
            for (const pp of Tp.dependencies) Zp(pp);
            op.push(pp)
          }
        };
      for (const Tp of pp) Zp(Tp);
      return op
    }
  },
  41674: (pp, op, gp) => {
    gp.d(op, {
      b: () => ap,
      c: () => Dp,
      e: () => Op,
      h: () => zp,
      j: () => Bp,
      l: () => Ip,
      p: () => qp,
      s: () => jp,
      v: () => bp
    });
    var Zp = gp(812);
    const Tp = ["quickjs", "ses"];

    function zp(pp) {
      return Tp.includes(pp)
    }

    function Op(pp) {
      return pp === Zp.f || pp === Zp.h
    }

    function Dp(pp, op) {
      return pp === Zp.f && op === Zp.h || pp === Zp.h && op === Zp.f
    }

    function ap(pp) {
      const op = Zp.h in pp,
        gp = Zp.f in pp;
      return op && gp ? null : op ? Zp.h : gp ? Zp.f : null
    }

    function Bp(pp, op, gp) {
      const Zp = `${op}/`;
      return pp.filter((pp => pp.startsWith(Zp))).map((pp => [pp, `${gp}/${pp.slice(Zp.length)}`]))
    }

    function Ip(pp, op) {
      let gp = 0;
      for (const [Zp, Tp] of Object.entries(pp)) Zp !== op && (gp += Tp.length);
      return gp
    }
    const lp = "@plugins/";

    function bp(pp) {
      return `${lp}${pp}`
    }

    function jp(pp, op) {
      return `/node_modules/@plugins/${pp}/${op}`
    }

    function qp(pp) {
      if (!pp.startsWith(lp)) return null;
      const op = pp.slice(lp.length);
      return function(pp) {
        return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(pp)
      }(op) ? op : null
    }
  },
  41678: (pp, op, gp) => {
    gp.d(op, {
      c: () => Dp,
      d: () => Tp,
      f: () => Op,
      g: () => ap,
      j: () => zp
    });
    var Zp = gp(4234);
    const Tp = 5,
      zp = "[SCHEMATIC]",
      Op = 1024e4;

    function Dp(pp) {
      return pp.endsWith(".bloxdschem") && (0, Zp.r)(pp.slice(0, -11) + ".ts") && pp.length <= 64
    }

    function ap(pp) {
      return Object.fromEntries(Object.keys(pp).map((pp => [pp, zp])))
    }
  },
  41335: () => {}
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);