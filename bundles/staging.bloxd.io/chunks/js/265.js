export const id = 265;
export const ids = [265];
export const modules = {
  42053: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Kk
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(5561),
      Tk = jk(29),
      ck = jk(3149),
      yk = jk(5387),
      Uk = jk(2656),
      Ak = jk(21),
      Ck = jk(2571),
      Ek = jk(42060),
      Gk = jk(4076),
      Lk = jk(5505),
      Dk = jk(4959),
      bk = jk(4949),
      Bk = jk(4942),
      Ik = jk(6613),
      dk = jk(42064),
      lk = jk(3125),
      Sk = jk(2663),
      qk = (jk(42083), jk(1413));

    function nk(kk) {
      for (let jk = kk.length - 1; jk >= 0; jk--) {
        const rk = "string" === typeof(Rk = kk[jk]) ? Rk : "str" in Rk && "string" === typeof Rk.str ? Rk.str : "";
        if ("" !== rk.trim()) return rk
      }
      var Rk;
      return ""
    }

    function Kk(kk) {
      let {
        messages: Rk,
        reportedPlayers: jk
      } = kk;
      return (0, qk.jsx)(qk.Fragment, {
        children: Rk.map((kk => (0, qk.jsx)(ak, {
          message: kk,
          reportedPlayers: jk
        }, kk.clientChatMsgId)))
      })
    }
    const ak = (0, rk.memo)((function(kk) {
      var Rk;
      let {
        message: jk,
        reportedPlayers: Yk
      } = kk;
      const Kk = (0, rk.useRef)(null),
        [ak] = (0, rk.useState)(lk.j),
        {
          author: pk
        } = jk,
        zk = null === pk || void 0 === pk ? void 0 : pk.id,
        Fk = null !== (Rk = null === pk || void 0 === pk ? void 0 : pk.name) && void 0 !== Rk ? Rk : void 0,
        Hk = (0, Uk.b)(Fk),
        Zk = null !== pk && void 0 !== pk && pk.profileEffect ? Gk.g[pk.profileEffect] : void 0,
        tk = null !== pk && !pk.local,
        {
          worldCodeLineId: Xk
        } = jk,
        xk = (0, Sk.h)("hiddenPlayerNames", (kk => (0, Lk.l)(tk, Fk, kk))),
        Jk = null === jk.serverChatMsgId || null === pk ? null : {
          text: nk(jk.content),
          hiddenFromReplay: jk.hiddenFromReplay,
          serverChatMsgId: jk.serverChatMsgId,
          authorId: pk.id
        },
        Nk = (0, yk.g)(tk && null !== Fk && void 0 !== Fk ? Fk : null),
        vk = (0, Bk.i)(Kk);
      (0, rk.useEffect)((() => () => {
        Bk.d.closeIfOwner(Kk)
      }), []);
      const fk = null !== pk && null !== Xk,
        ik = [];
      tk && null !== Jk && !Yk.includes(zk) && ik.push({
        icon: "flag",
        text: fk ? "general:reportPlayer" : "general:report",
        onClick: () => {
          Tk.l.EA("OpenReportMenu", {
            playerEId: zk,
            playerName: Fk,
            TT: Jk,
            serverChatMsgId: Jk.serverChatMsgId
          })
        }
      }), null !== Xk && ik.push({
        icon: "flag",
        text: fk ? "general:reportGameMessage" : "general:report",
        onClick: () => {
          Tk.l.EA("OpenReportMenu", {
            playerEId: null,
            playerName: void 0,
            TT: {
              text: (0, wk.d)(jk.content),
              hiddenFromReplay: jk.hiddenFromReplay
            },
            serverChatMsgId: Xk
          })
        }
      });
      const Vk = tk && void 0 !== Fk ? (0, Ik.e)(Nk, Fk, Jk) : [];
      return (0, qk.jsxs)("div", {
        ref: Kk,
        className: Qk()("MessageWrapper", {
          ChatMsgSelectWrapper: zk,
          Still: ak
        }),
        "data-replay-hidden": jk.hiddenFromReplay ? "" : void 0,
        onContextMenu: xk ? kk => {
          (0, Dk.h)(Kk, kk, {
            ...(0, Lk.j)(zk, Fk),
            showLocation: !1,
            status: null,
            extraActions: ik,
            moderationActions: (0, dk.c)(Fk),
            friendRequestSource: "chat"
          }, Ak.c.get("isTouchScreen"))
        } : void 0,
        onPointerDown: xk ? kk => {
          (0, bk.b)(kk, (() => (0, Lk.j)(zk, Fk).playerSocialPreview))
        } : void 0,
        children: [Zk && (0, qk.jsx)(Zk, {
          className: "ChatMessageBackground",
          simple: !0
        }), (tk || null !== Xk) && !vk && (0, qk.jsx)(Ek.b, {
          className: "ChatFloatingActions",
          triggerElementRef: Kk,
          options: [...ik.map((kk => {
            let {
              icon: Rk,
              text: jk,
              onClick: rk
            } = kk;
            return {
              icon: Rk,
              text: jk,
              onPointerDown: rk
            }
          })), ...Vk, {
            icon: "user-plus",
            text: "socialBar:sendFriendRequest",
            onPointerDown: kk => {
              (0, ck.l)(Fk, "chat")
            },
            analyticsClick: {
              id: "social.add_friend",
              value: "chat"
            },
            show: xk && "blocked" !== Nk
          }]
        }), (0, qk.jsx)(Ck.e, {
          text: jk.content,
          friendBadgeFor: Hk ? Fk : void 0
        }, jk.clientChatMsgId)]
      }, jk.clientChatMsgId)
    }))
  },
  42377: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      CodeEditor: () => TY
    });
    var rk = jk(76),
      Yk = jk(29),
      Qk = jk(1963),
      wk = jk(460),
      Tk = jk(2604),
      ck = jk(42379),
      yk = jk(42407),
      Uk = jk(2663),
      Ak = jk(3454),
      Ck = jk(1463),
      Ek = jk(1606),
      Gk = jk(6988),
      Lk = jk(4311),
      Dk = jk(1970),
      bk = jk(117),
      Bk = jk(2584),
      Ik = jk(1982),
      dk = jk(1383),
      lk = jk.n(dk),
      Sk = jk(1528),
      qk = jk(446),
      nk = jk(791),
      Kk = jk(4309),
      ak = jk(42429),
      pk = jk(782),
      zk = jk(41517),
      Fk = jk(472),
      Hk = jk(1867),
      Zk = jk(1833),
      tk = jk(1828),
      Xk = jk(4260),
      xk = jk(1413);

    function Jk(kk) {
      let {
        peers: Rk
      } = kk;
      const [jk, Yk] = (0, rk.useState)(null), Qk = (0, Uk.i)("players"), wk = (0, rk.useRef)(Rk);
      Rk.length > 0 && (wk.current = Rk);
      const Tk = wk.current;
      return 0 === Tk.length ? null : (0, xk.jsx)("div", {
        className: "CodeEditorPresence",
        children: Tk.map((kk => {
          var Rk, rk;
          const wk = null !== (Rk = null === (rk = Qk.byId[kk.playerId]) || void 0 === rk ? void 0 : rk.cosmetics) && void 0 !== Rk ? Rk : {};
          return (0, xk.jsxs)("div", {
            className: lk()("PresenceIcon", {
              Viewer: !kk.isEditor
            }),
            style: {
              backgroundColor: kk.colour
            },
            onMouseEnter: () => {
              Yk(kk.playerId)
            },
            onMouseLeave: () => {
              Yk(null)
            },
            children: [(0, xk.jsx)(Xk.d, {
              cosmetics: wk
            }), jk === kk.playerId && (0, xk.jsx)("div", {
              className: "PresenceTooltip",
              style: {
                backgroundColor: kk.colour
              },
              children: kk.playerName
            })]
          }, kk.playerId)
        }))
      })
    }
    var Nk = jk(1158),
      vk = jk(42416),
      fk = jk(42060),
      ik = jk(42432);

    function Vk(kk) {
      const Rk = kk.split("/"),
        jk = [];
      for (let rk = 1; rk < Rk.length; rk++) jk.push(Rk.slice(0, rk).join("/"));
      return jk
    }

    function sk(kk) {
      return kk.slice(kk.lastIndexOf("/") + 1)
    }
    var uk = jk(42423);
    const Pk = (0, rk.memo)((function(kk) {
      var Rk;
      let {
        files: jk,
        activePath: Yk,
        canEdit: Qk,
        directoryLinked: wk,
        pluginNames: Tk,
        activePluginName: ck,
        activePluginFile: yk,
        onSelect: Uk,
        onSelectPlugin: Ak,
        onCreate: Ck,
        onRename: Ek,
        onRenameFolder: Gk,
        onDelete: Lk,
        onToggleDirectorySync: bk,
        schematics: Bk,
        onManageSchematic: Ik
      } = kk;
      const {
        t: dk
      } = (0, Sk.D)(), lk = null !== (Rk = (0, ak.e)(jk)) && void 0 !== Rk ? Rk : nk.g, qk = Object.keys(jk), [pk, Fk] = (0, rk.useState)((() => new Set)), Zk = function(kk, Rk, jk) {
        const rk = {
          folders: new Map,
          files: []
        };
        for (const wk of kk) {
          if (wk === Rk) continue;
          let kk = rk;
          for (const Rk of Vk(wk)) {
            let jk = kk.folders.get(Rk);
            jk || (jk = {
              folders: new Map,
              files: []
            }, kk.folders.set(Rk, jk)), kk = jk
          }
          kk.files.push(wk)
        }
        const Yk = [];
        kk.includes(Rk) && Yk.push({
          kind: "file",
          path: Rk,
          name: sk(Rk),
          depth: 0
        });
        const Qk = (kk, Rk) => {
          const rk = [...kk.folders.entries()].sort(((kk, Rk) => {
            let [jk] = kk, [rk] = Rk;
            return jk.localeCompare(rk)
          }));
          for (const [wk, Tk] of rk) {
            const kk = jk.has(wk);
            Yk.push({
              kind: "folder",
              path: wk,
              name: sk(wk),
              depth: Rk,
              collapsed: kk
            }), kk || Qk(Tk, Rk + 1)
          }
          kk.files.sort(((kk, Rk) => kk.localeCompare(Rk)));
          for (const jk of kk.files) Yk.push({
            kind: "file",
            path: jk,
            name: sk(jk),
            depth: Rk
          })
        };
        return Qk(rk, 0), Yk
      }(qk, lk, pk);
      (0, rk.useEffect)((() => {
        Fk((kk => {
          const Rk = new Set(kk);
          let jk = !1;
          for (const rk of Vk(Yk)) jk = Rk.delete(rk) || jk;
          return jk ? Rk : kk
        }))
      }), [Yk]);
      const Xk = qk.length >= zk.I,
        Jk = (kk, Rk) => {
          if (kk.length > Kk.t) return `Path must be at most ${Kk.t} characters`;
          if (!(0, Kk.s)(kk)) return "Use a relative .js, .ts, or .d.ts path, e.g. lib/util.js";
          if ("index.d.ts" === kk) return "index.d.ts cannot be the world-code entry";
          const rk = !!Rk && (0, ak.g)(Rk, kk);
          if (Rk && (0, ak.i)(Rk) && !rk) return `Cannot rename ${Rk} (only swapping ${nk.g} and ${nk.k} is allowed)`;
          if (kk in jk) return "A file with that path already exists";
          if ((0, ak.i)(kk) && !rk) {
            if ((kk === nk.g ? nk.k : nk.g) in jk) return `World code cannot have both ${nk.g} and ${nk.k}`
          }
          return null
        },
        Nk = kk => {
          tk.NotificationProvider.showInputPopup({
            title: "codeEditor:newFile",
            subtitle: "codeEditor:newFilePathHint",
            placeholderText: "lib/util.js",
            initialValue: void 0 === kk ? void 0 : `${kk}/`,
            submitText: "general:create",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${uk.e}`,
            validate: kk => Jk(kk)
          }).getResult().then((kk => {
            "notificationTornDown" !== kk && null !== kk && "submit" === kk.type && Ck(kk.value)
          }))
        },
        fk = kk => {
          tk.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFile",
            subtitle: "codeEditor:newFilePathHint",
            initialValue: kk,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${uk.e}`,
            validate: Rk => Rk === kk ? "That is already the file's path" : Jk(Rk, kk)
          }).getResult().then((Rk => {
            "notificationTornDown" !== Rk && null !== Rk && "submit" === Rk.type && Ek(kk, Rk.value)
          }))
        },
        Pk = kk => {
          const Rk = kk => kk.replace(/\/+$/, "");
          tk.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFolder",
            subtitle: "codeEditor:renameFolderHint",
            initialValue: kk,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${uk.e}`,
            validate: jk => {
              const rk = Rk(jk);
              if (rk === kk) return "That is already the folder's path";
              for (const [Rk, Yk] of(0, ak.n)(qk, kk, rk)) {
                const kk = Jk(Yk, Rk);
                if (null !== kk) return kk
              }
              return null
            }
          }).getResult().then((jk => {
            "notificationTornDown" !== jk && null !== jk && "submit" === jk.type && Gk(kk, Rk(jk.value))
          }))
        },
        mk = kk => {
          tk.NotificationProvider.showPromptPopup({
            title: "codeEditor:deleteFile",
            subtitle: "codeEditor:deleteFileConfirm",
            textOpts: {
              subtitle: {
                path: kk
              }
            },
            confirmText: "general:delete",
            tone: "destructive",
            cancelText: "general:cancel",
            middleScreenPopupContainerClassName: uk.e
          }).getResult().then((Rk => {
            !0 === Rk && Lk(kk)
          }))
        };
      return (0, xk.jsxs)("div", {
        className: "CodeEditorFileTree",
        children: [(0, xk.jsxs)("div", {
          className: "FileTreeHeader",
          children: [(0, xk.jsx)("span", {
            children: "Files"
          }), Qk && !Xk && (0, xk.jsx)(Dk.q, {
            className: "FileTreeHeaderButton",
            onClick: () => {
              Nk()
            },
            children: (0, xk.jsx)(Hk.e, {
              name: "plus"
            })
          })]
        }), (0, xk.jsxs)("div", {
          className: "FileTreeList",
          children: [Zk.map((kk => {
            const Rk = kk.path;
            if ("folder" === kk.kind) return (0, xk.jsx)(gk, {
              path: Rk,
              name: kk.name,
              depth: kk.depth,
              collapsed: kk.collapsed,
              onToggle: () => {
                var kk;
                kk = Rk, Fk((Rk => {
                  const jk = new Set(Rk);
                  return jk.delete(kk) || jk.add(kk), jk
                }))
              },
              canCreate: Qk && !Xk,
              canRename: Qk,
              onCreate: Nk,
              onRename: Pk
            }, `folder:${Rk}`);
            const rk = (0, ak.i)(Rk),
              wk = nk.g in jk && nk.k in jk,
              Tk = !rk || wk,
              yk = null === ck && Rk === Yk;
            return (0, xk.jsx)(Wk, {
              path: Rk,
              label: kk.name,
              depth: kk.depth,
              isActive: yk,
              canRename: Qk,
              onSelect: Uk,
              onRename: fk,
              onDelete: mk,
              canDelete: Tk && Qk
            }, Rk)
          })), (0, xk.jsxs)("div", {
            className: "FileTreeHeader Secondary",
            children: [(0, xk.jsxs)("span", {
              children: ["Schematics (", Object.keys(Bk).length, "/", ik.e, ")"]
            }), Qk && (0, xk.jsx)(Dk.q, {
              className: "FileTreeHeaderButton",
              disabled: Object.keys(Bk).length >= ik.e,
              onClick: () => {
                Ik("")
              },
              children: (0, xk.jsx)(Hk.e, {
                name: "plus"
              })
            })]
          }), Object.keys(Bk).sort().map((kk => (0, xk.jsx)(Wk, {
            path: kk,
            isActive: !1,
            canRename: !1,
            canDelete: !1,
            onSelect: Ik
          }, kk))), Tk.length > 0 && (0, xk.jsxs)(xk.Fragment, {
            children: [(0, xk.jsx)("div", {
              className: "FileTreeHeader Secondary",
              children: (0, xk.jsx)("span", {
                children: "Plugins"
              })
            }), Tk.map((kk => {
              var Rk;
              const jk = vk.h[kk],
                rk = Object.keys(null !== (Rk = null === jk || void 0 === jk ? void 0 : jk.files) && void 0 !== Rk ? Rk : {
                  "index.ts": ""
                }).sort(((kk, Rk) => "index.ts" === kk ? -1 : "index.ts" === Rk ? 1 : kk.localeCompare(Rk)));
              return (0, xk.jsxs)("div", {
                children: [(0, xk.jsx)("div", {
                  className: "FileTreePluginName",
                  children: (0, ak.B)(kk)
                }), rk.map((Rk => (0, xk.jsx)(Wk, {
                  path: Rk,
                  nested: !0,
                  isActive: ck === kk && yk === Rk,
                  canRename: !1,
                  onSelect: () => {
                    Ak(kk, Rk)
                  },
                  canDelete: !1
                }, Rk)))]
              }, kk)
            }))]
          })]
        }), (0, xk.jsx)("div", {
          className: "FileTreeFooter",
          children: (0, xk.jsx)(Dk.d, {
            className: "FileTreeFooterButton",
            onClick: bk,
            children: dk(wk ? "codeEditor:directorySyncUnlink" : "codeEditor:directorySyncLink")
          })
        })]
      })
    }));

    function mk(kk) {
      return kk > 0 ? {
        className: "Indented",
        style: {
          "--tree-depth": kk
        }
      } : {
        className: void 0,
        style: void 0
      }
    }

    function hk(kk) {
      let {
        depth: Rk
      } = kk;
      return (0, xk.jsx)(xk.Fragment, {
        children: Array.from({
          length: Rk
        }, ((kk, Rk) => (0, xk.jsx)("span", {
          className: "FileTreeIndentGuide",
          style: {
            "--guide-level": Rk
          }
        }, Rk)))
      })
    }

    function gk(kk) {
      let {
        path: Rk,
        name: jk,
        depth: rk,
        collapsed: Yk,
        onToggle: Qk,
        canCreate: wk,
        canRename: Tk,
        onCreate: ck,
        onRename: yk
      } = kk;
      const Uk = [];
      wk && Uk.push({
        icon: "plus",
        text: "codeEditor:newFile",
        onPointerDown: () => {
          ck(Rk)
        }
      }), Tk && Uk.push({
        icon: "pen",
        text: "codeEditor:renameFolder",
        onPointerDown: () => {
          yk(Rk)
        }
      });
      const Ak = mk(rk);
      return (0, xk.jsxs)("div", {
        className: lk()("FileTreeItem FileTreeFolder", Ak.className),
        style: Ak.style,
        children: [(0, xk.jsx)(hk, {
          depth: rk
        }), (0, xk.jsxs)("button", {
          type: "button",
          className: "FileTreeItemName",
          "aria-expanded": !Yk,
          onClick: Qk,
          children: [(0, xk.jsx)(Hk.e, {
            className: "FileTreeFolderCaret",
            name: Yk ? "caret-right" : "caret-down"
          }), (0, xk.jsx)(Hk.e, {
            className: "FileTreeFolderIcon",
            name: Yk ? "folder" : "folder-open"
          }), jk]
        }), (0, xk.jsx)(ek, {
          path: Rk,
          actions: Uk
        })]
      })
    }

    function ek(kk) {
      let {
        path: Rk,
        actions: jk
      } = kk;
      const Yk = (0, rk.useRef)(null);
      return 0 === jk.length ? null : (0, xk.jsxs)("div", {
        ref: Yk,
        className: "FileTreeItemActions",
        children: [(0, xk.jsx)("button", {
          type: "button",
          className: "FileTreeActionMenuButton",
          "aria-label": `Actions for ${Rk}`,
          children: (0, xk.jsx)(Hk.e, {
            name: "ellipsis"
          })
        }), (0, xk.jsx)(fk.b, {
          triggerElementRef: Yk,
          options: jk
        })]
      })
    }

    function Wk(kk) {
      let {
        path: Rk,
        label: jk = Rk,
        depth: rk = 0,
        isActive: Yk,
        canRename: Qk,
        onSelect: wk,
        onRename: Tk,
        onDelete: ck,
        canDelete: yk,
        nested: Uk
      } = kk;
      const Ak = [];
      Qk && Tk && Ak.push({
        icon: "pen",
        text: "codeEditor:rename",
        onPointerDown: () => {
          Tk(Rk)
        }
      }), yk && ck && Ak.push({
        icon: "xmark",
        text: "general:delete",
        onPointerDown: () => {
          ck(Rk)
        }
      });
      const Ck = mk(rk);
      return (0, xk.jsxs)("div", {
        className: lk()("FileTreeItem", Ck.className, {
          Active: Yk,
          Nested: Uk
        }),
        style: Ck.style,
        children: [(0, xk.jsx)(hk, {
          depth: rk
        }), (0, xk.jsx)("button", {
          type: "button",
          className: "FileTreeItemName",
          title: jk === Rk ? void 0 : Rk,
          onClick: () => {
            wk(Rk)
          },
          children: jk
        }), (0, xk.jsx)(ek, {
          path: Rk,
          actions: Ak
        })]
      })
    }
    async function Ok(kk) {
      const Rk = (0, ak.e)(kk);
      if (!Rk || "" === kk[Rk].trim()) return [];
      const {
        collectImportedWorldCodePluginNames: rk
      } = await Promise.all([jk.e(373), jk.e(374)]).then((() => jk(55685)));
      return (0, vk.d)(rk(kk))
    }
    var Mk = jk(42438),
      kR = jk(776),
      RR = jk(1642);

    function jR(kk, Rk) {
      const jk = Object.keys(kk),
        rk = Object.keys(Rk);
      if (jk.length !== rk.length) return !1;
      for (const Yk of jk)
        if (!(Yk in Rk) || kk[Yk] !== Rk[Yk]) return !1;
      return !0
    }

    function rR(kk, Rk) {
      const jk = [],
        rk = [],
        Yk = [];
      for (const Qk of Object.keys(Rk)) Qk in kk ? kk[Qk] !== Rk[Qk] && Yk.push(Qk) : jk.push(Qk);
      for (const Qk of Object.keys(kk)) Qk in Rk || rk.push(Qk);
      return jk.sort(), rk.sort(), Yk.sort(), {
        creates: jk,
        deletes: rk,
        updates: Yk
      }
    }

    function YR(kk, Rk) {
      var jk;
      const rk = {
          ...kk
        },
        Yk = (0, ak.e)(Rk),
        Qk = (0, ak.e)(rk);
      if (nk.g in rk && nk.k in rk) {
        const kk = null !== Yk && void 0 !== Yk ? Yk : nk.k,
          jk = kk === nk.g ? nk.k : nk.g;
        var wk;
        if (!(kk in rk)) rk[kk] = null !== (wk = Rk[kk]) && void 0 !== wk ? wk : "";
        return delete rk[jk], rk
      }
      var Tk;
      return Yk && !(Yk in rk) ? (Qk || (rk[Yk] = null !== (Tk = Rk[Yk]) && void 0 !== Tk ? Tk : ""), rk) : (Qk || Yk || (rk[nk.g] = null !== (jk = rk[nk.g]) && void 0 !== jk ? jk : "", delete rk[nk.k]), rk)
    }

    function QR(kk, Rk) {
      const jk = (0, ak.e)(Rk),
        rk = nk.g in Rk && nk.k in Rk;
      return kk.filter((kk => !(0, ak.i)(kk) || (!!rk || jk !== kk)))
    }
    async function wR(kk, Rk, rk) {
      const Yk = kk.getLobbyFiles(),
        Qk = (0, zk.p)(rk, (0, ak.r)(Yk, Rk)),
        wk = await kk.ensureJoined(Rk),
        ck = (0, Kk.u)(wk.docKey);
      if (wk.doc === Qk) return;
      for (let jk = 0; jk < 100; jk++) {
        const jk = kk.getCollabSnapshot();
        if (jk && (0, Kk.u)(jk.docKey) === ck && kk.getActivePath() === Rk) {
          if (kk.replaceActiveDoc(ck, Qk)) return;
          await (0, kR.F)(40)
        } else await (0, kR.F)(40)
      }
      const {
        ChangeSet: yk
      } = await jk.e(370).then((() => jk(55297))), Uk = kk.getCollabSnapshot(), Ek = Uk && (0, Kk.u)(Uk.docKey) === ck ? Uk : wk;
      await async function(kk, Rk, jk, rk) {
        const Yk = kk.of({
            from: 0,
            to: jk.length,
            insert: rk
          }, jk.length),
          Qk = JSON.stringify([{
            clientID: Rk.clientID,
            changes: Yk.toJSON()
          }]),
          wk = (0, Kk.u)(Rk.docKey);
        Qk.length <= Kk.i ? Tk.gameBridge.send("sendCodeCollab", {
          HY: Kk.e.Push,
          ZY: wk,
          oY: Rk.version,
          xY: Qk
        }) : await (0, Ck.postJsonWithMetricsCookiesAndJsonResponse)(`${Rk.httpConfig.gsUrl}/code/collab-push`, Ak.i["collab-push"].toBuffer({
          gameNameWithVariation: Rk.httpConfig.gameNameWithVariation,
          lobbyName: Rk.httpConfig.lobbyName,
          docKey: wk,
          version: Rk.version,
          updates: Qk
        }), {
          retries: 0
        })
      }(yk, Ek, Ek.doc, Qk)
    }
    class TR {
      constructor(kk) {
        this.handle = null, this.lastSynced = {}, this.lastLobbySeen = null, this.pendingDocText = new Map, this.flushingDocText = !1, this.recheckingDisk = !1, this.stopWatch = null, this.lobbyPollTimer = null, this.running = !1, this.applying = !1, this.reconcileSettled = !1, this.reconcileInFlight = !1, this.linked = !1, this.scaffoldedPluginNamesKey = null, this.scaffoldingLocalTypes = Promise.resolve(), this.bridge = void 0, this.bridge = kk
      }
      async writeLobbyFiles(kk) {
        const Rk = {
            ...this.bridge.getLobbyFiles()
          },
          jk = {
            ...Rk
          };
        for (const {
            path: Qk,
            text: wk
          }
          of kk) jk[Qk] = wk;
        if (!kk.every((kk => {
            let {
              path: Rk,
              text: rk
            } = kk;
            return (0, zk.p)(rk, (0, ak.r)(jk, Rk)) === rk
          }))) return !1;
        const rk = [];
        try {
          for (const {
              path: Rk,
              text: jk
            }
            of kk) rk.push(Rk), Rk in this.bridge.getLobbyFiles() || (this.bridge.createFile(Rk, {
            focus: !1
          }), await this.bridge.waitForLobbyPath(Rk, !0)), await wR(this.bridge, Rk, jk)
        } catch (Yk) {
          for (const kk of rk) kk in Rk ? await wR(this.bridge, kk, Rk[kk]).catch((Rk => {
            console.error("World Code AI: couldn't put back", kk, Rk)
          })) : this.bridge.deleteFile(kk);
          throw Yk
        }
        return !0
      }
      isLinked() {
        return this.linked
      }
      async linkFolder() {
        if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), !1;
        const kk = await (0, Mk.t)(this.bridge.getStorageKey());
        return !!kk && (this.handle = kk, this.linked = !0, this.reconcileSettled = !1, await this.scaffoldLocalTypes(kk), !0)
      }
      async unlinkFolder() {
        const kk = this.bridge.getStorageKey();
        this.pendingDocText.clear(), this.stopContinuousSync(), this.handle = null, this.linked = !1, this.reconcileSettled = !1, this.lastSynced = {}, this.lastLobbySeen = null, this.scaffoldedPluginNamesKey = null, await (0, Mk.e)(kk), this.bridge.onUnlinked()
      }
      async tryRestoreHandle() {
        const kk = this.bridge.getStorageKey(),
          Rk = await (0, Mk.r)(kk);
        return !!Rk && (!!await (0, Mk.j)(Rk, "readwrite") && (this.handle = Rk, this.linked = !0, await (0, Mk.E)(kk, Rk), await this.scaffoldLocalTypes(Rk), !0))
      }
      scaffoldLocalTypes(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bridge.getLobbyFiles();
        return this.scaffoldingLocalTypes = this.scaffoldingLocalTypes.then((async () => {
          try {
            const rk = (await Ok(Rk)).map((kk => vk.h[kk])),
              Yk = rk.map((kk => {
                var Rk;
                return `${kk.name}:${Object.keys(null!==(Rk=null===kk||void 0===kk?void 0:kk.files)&&void 0!==Rk?Rk:{}).sort().join(",")}`
              })).join("\0");
            if (this.scaffoldedPluginNamesKey === Yk) return;
            const {
              ensureLocalBloxdTypes: Qk
            } = await Promise.all([jk.e(123), jk.e(371), jk.e(378)]).then((() => jk(55694)));
            await Qk(kk, rk), this.scaffoldedPluginNamesKey = Yk
          } catch (rk) {
            console.error("[WorldCodeDirectorySync] Failed to scaffold local @bloxd types", rk)
          }
        })), this.scaffoldingLocalTypes
      }
      async startWhenReady() {
        this.linked && this.handle && !this.running && !this.reconcileInFlight && this.bridge.getCollabSnapshot() && (this.reconcileSettled ? this.beginWatch() : await this.runInitialReconcileAndSync())
      }
      stopContinuousSync() {
        this.flushDocTextToDisk(), this.running = !1, this.stopWatch && (this.stopWatch(), this.stopWatch = null), this.lobbyPollTimer && (clearInterval(this.lobbyPollTimer), this.lobbyPollTimer = null)
      }
      async onLobbyFilesChanged(kk) {
        this.handle && await this.scaffoldLocalTypes(this.handle, kk), this.running && this.handle && !this.applying && await this.applyRemoteTreeToDisk(kk)
      }
      async onDocTextChanged(kk, Rk) {
        if (!this.handle) return;
        const jk = [this.scaffoldLocalTypes(this.handle, {
          ...this.bridge.getLobbyFiles(),
          [kk]: Rk
        })];
        this.running && (this.pendingDocText.set(kk, Rk), jk.push(this.flushDocTextToDisk())), await Promise.all(jk)
      }
      async flushDocTextToDisk() {
        if (this.flushingDocText || this.applying || !this.handle || 0 === this.pendingDocText.size) return;
        const kk = this.handle;
        this.flushingDocText = !0, this.applying = !0;
        try {
          for (; this.pendingDocText.size > 0;) {
            const Rk = [...this.pendingDocText];
            this.pendingDocText.clear();
            for (const [jk, rk] of Rk) this.lastSynced[jk] !== rk && (await (0, Mk.Q)(kk, jk, rk), this.lastSynced = {
              ...this.lastSynced,
              [jk]: rk
            })
          }
        } catch (Rk) {
          console.error("[WorldCodeDirectorySync] Failed to write remote doc to disk", Rk), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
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
            await this.onDiskFilesChanged(await (0, Mk.v)(this.handle))
          } catch (kk) {
            console.error("[WorldCodeDirectorySync] Failed to re-check disk after sync", kk)
          } finally {
            this.recheckingDisk = !1
          }
        }
      }
      async runInitialReconcileAndSync() {
        if (this.handle && !this.reconcileInFlight) {
          this.reconcileInFlight = !0;
          try {
            if (!await (0, Mk.j)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
            await this.bridge.pullLobbyFiles();
            const Rk = this.bridge.getLobbyFiles(),
              jk = await (0, Mk.v)(this.handle);
            for (const kk of Object.keys(Rk).filter(ik.c)) {
              if (jk[kk] === Mk.p) return void this.bridge.setMessage(`Move ${kk} outside the linked folder before syncing its placeholder.`, "warning");
              jk[kk] = ik.l
            }
            if (jR(jk, Rk)) {
              for (const kk of Object.keys(Rk).filter(ik.c)) await (0, Mk.Q)(this.handle, kk, ik.l);
              return this.lastSynced = {
                ...jk
              }, void this.beginWatch()
            }
            const rk = await this.promptReconcile(function(kk) {
              return null !== (0, ak.e)(kk)
            }(jk));
            if ("unlink" === rk) return void await this.unlinkFolder();
            if ("dismissed" === rk) return void(this.reconcileSettled = !0);
            this.applying = !0;
            try {
              if ("local" === rk) {
                if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), void(this.reconcileSettled = !0);
                await this.applyLocalTreeToLobby(jk);
                for (const kk of Object.keys(Rk).filter(ik.c)) await (0, Mk.Q)(this.handle, kk, ik.l);
                this.lastSynced = {
                  ...await (0, Mk.v)(this.handle)
                }
              } else await (0, Mk.S)(this.handle, Rk), this.lastSynced = {
                ...Rk
              }
            } catch (kk) {
              return console.error("[WorldCodeDirectorySync] Reconcile failed", kk), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning"), void(this.reconcileSettled = !0)
            } finally {
              this.applying = !1, this.settleAfterApplying()
            }
            this.beginWatch()
          } finally {
            this.reconcileInFlight = !1
          }
        }
      }
      async promptReconcile(kk) {
        return await new Promise((Rk => {
          const jk = [{
              choice: "local",
              Button: Dk.d,
              labelKey: "directorySyncUseLocal",
              descriptionKey: "directorySyncUseLocalDescription"
            }, {
              choice: "live",
              Button: Dk.d,
              labelKey: "directorySyncUseLive",
              descriptionKey: "directorySyncUseLiveDescription"
            }, {
              choice: "unlink",
              Button: Dk.d,
              labelKey: "directorySyncUseUnlink",
              descriptionKey: "directorySyncUseUnlinkDescription"
            }],
            rk = (0, xk.jsxs)("div", {
              className: "CodeEditorDirectorySyncPrompt",
              children: [(0, xk.jsx)(RR.c, {
                children: this.bridge.t("codeEditor:directorySyncDifferTitle")
              }), (0, xk.jsx)("div", {
                className: "CodeEditorDirectorySyncPromptBody",
                children: kk ? this.bridge.t("codeEditor:directorySyncDifferBody") : this.bridge.t("codeEditor:directorySyncLocalInvalidEntry")
              }), (0, xk.jsx)("div", {
                className: "CodeEditorDirectorySyncOptions",
                children: jk.filter((Rk => "local" !== Rk.choice || kk)).map((kk => {
                  let {
                    choice: jk,
                    Button: rk,
                    labelKey: Qk,
                    descriptionKey: wk
                  } = kk;
                  return (0, xk.jsxs)("div", {
                    className: "CodeEditorDirectorySyncOption",
                    children: [(0, xk.jsx)(rk, {
                      className: "CodeEditorButton",
                      onClick: () => {
                        (kk => {
                          Yk.tearDownNotification(), Rk(kk)
                        })(jk)
                      },
                      children: this.bridge.t(`codeEditor:${Qk}`)
                    }), (0, xk.jsx)("div", {
                      className: "CodeEditorDirectorySyncOptionDescription",
                      children: this.bridge.t(`codeEditor:${wk}`)
                    })]
                  }, jk)
                }))
              })]
            }),
            Yk = tk.NotificationProvider.showCustomPopup({
              body: rk,
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "worldCodeDirectorySync",
              middleScreenPopupContainerClassName: uk.e
            });
          Yk.getResult().then((kk => {
            "notificationTornDown" === kk && Rk("dismissed")
          }))
        }))
      }
      beginWatch() {
        this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, Mk.I)(this.handle, (kk => {
          this.onDiskFilesChanged(kk)
        })), this.lobbyPollTimer = setInterval((() => {
          this.pollRemoteLobbyFiles()
        }), 2e3))
      }
      async pollRemoteLobbyFiles() {
        if (this.running && !this.applying) try {
          await this.bridge.pullLobbyFiles()
        } catch (kk) {
          console.error("[WorldCodeDirectorySync] Lobby poll failed", kk)
        }
      }
      async onDiskFilesChanged(kk) {
        if (!this.running || !this.handle || this.applying) return;
        if (!this.bridge.canEditCode()) return;
        const Rk = this.bridge.getLobbyFiles();
        let jk = YR(kk, this.lastSynced);
        for (const Qk in Rk)
          if ((0, ik.c)(Qk) && jk[Qk] === Mk.p) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
        const rk = Object.keys(jk).filter((kk => (0, ik.c)(kk) && !(kk in Rk)));
        rk.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
        for (const Qk of Object.keys(Rk).filter(ik.c))(Qk in jk || rk.length > 0 || !(Qk in this.lastSynced)) && (jk[Qk] = ik.l);
        if (!jR(jk, kk)) {
          this.applying = !0;
          try {
            await this.persistEntryRepair(kk, jk), jk = YR(await (0, Mk.v)(this.handle), this.lastSynced)
          } finally {
            this.applying = !1
          }
        }
        if (!jR(jk, this.lastSynced)) {
          this.applying = !0;
          try {
            const kk = rR(this.lastSynced, jk);
            if (await this.pushDiskDeltaToLobby(jk, Rk), null !== this.lastLobbySeen)
              for (const jk of [...kk.creates, ...kk.updates, ...kk.deletes])(0, ik.c)(jk) || (jk in Rk ? this.lastLobbySeen[jk] = Rk[jk] : delete this.lastLobbySeen[jk]);
            this.lastSynced = {
              ...jk
            }
          } catch (Yk) {
            console.error("[WorldCodeDirectorySync] Disk\u2192lobby sync failed", Yk), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async persistEntryRepair(kk, Rk) {
        if (this.handle) {
          for (const jk of Object.keys(kk)) jk in Rk || await (0, Mk.y)(this.handle, jk);
          for (const [jk, rk] of Object.entries(Rk)) kk[jk] !== rk && await (0, Mk.Q)(this.handle, jk, rk)
        }
      }
      async applyRemoteTreeToDisk(kk) {
        if (!this.handle) return;
        const Rk = this.lastLobbySeen;
        if (null === Rk) return void(this.lastLobbySeen = {
          ...kk
        });
        const jk = Object.keys(kk).filter((jk => Rk[jk] !== kk[jk])),
          rk = Object.keys(Rk).filter((Rk => !(Rk in kk)));
        if (0 !== jk.length || 0 !== rk.length) {
          this.applying = !0;
          try {
            for (const Rk of [...rk, ...jk]) try {
              if (Rk in kk) await (0, Mk.Q)(this.handle, Rk, kk[Rk]), this.lastSynced = {
                ...this.lastSynced,
                [Rk]: kk[Rk]
              }, this.lastLobbySeen = {
                ...this.lastLobbySeen,
                [Rk]: kk[Rk]
              };
              else {
                await (0, Mk.y)(this.handle, Rk);
                const kk = {
                  ...this.lastSynced
                };
                delete kk[Rk], this.lastSynced = kk;
                const jk = {
                  ...this.lastLobbySeen
                };
                delete jk[Rk], this.lastLobbySeen = jk
              }
            } catch (Yk) {
              console.error("[WorldCodeDirectorySync] Lobby\u2192disk sync failed", Yk), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
            }
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async renameLobbyEntryIfSwitched(kk, Rk) {
        const jk = function(kk, Rk) {
          const jk = (0, ak.e)(kk),
            rk = (0, ak.e)(Rk);
          return jk && rk && jk !== rk ? {
            from: jk,
            to: rk
          } : null
        }(kk, Rk);
        return !!jk && (this.bridge.renameFile(jk.from, jk.to), await this.bridge.waitForLobbyPath(jk.to, !0), !0)
      }
      async applyLocalTreeToLobby(kk) {
        var Rk;
        const jk = this.bridge.getActivePath();
        await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), kk);
        const rk = this.bridge.getLobbyFiles(),
          Yk = rR(rk, kk),
          Qk = QR(Yk.deletes, rk);
        for (const yk of Yk.creates)(0, ik.c)(yk) || (this.bridge.createFile(yk, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(yk, !0));
        for (const yk of Qk)(0, ik.c)(yk) || (this.bridge.deleteFile(yk), await this.bridge.waitForLobbyPath(yk, !1));
        if (!(0, ak.e)(this.bridge.getLobbyFiles()) && !(0, ak.e)(kk)) {
          if (this.bridge.createFile(nk.g, {
              focus: !1
            }), await this.bridge.waitForLobbyPath(nk.g, !0), !this.handle) return;
          await (0, Mk.Q)(this.handle, nk.g, ""), kk = {
            ...kk,
            [nk.g]: ""
          }
        }
        const wk = this.bridge.getLobbyFiles();
        for (const yk of Object.keys(kk))(0, ik.c)(yk) || wk[yk] !== kk[yk] && await wR(this.bridge, yk, kk[yk]);
        const Tk = this.bridge.getLobbyFiles(),
          ck = jk in Tk ? jk : null !== (Rk = (0, ak.e)(Tk)) && void 0 !== Rk ? Rk : nk.g;
        await this.bridge.ensureJoined(ck)
      }
      async pushDiskDeltaToLobby(kk, Rk) {
        const jk = this.bridge.getActivePath(),
          rk = await this.renameLobbyEntryIfSwitched(Rk, kk) ? this.bridge.getLobbyFiles() : Rk,
          Yk = rR(this.lastSynced, kk),
          Qk = QR(Yk.deletes, rk).filter((kk => kk in rk));
        for (const wk of Yk.creates)(0, ik.c)(wk) || (wk in this.bridge.getLobbyFiles() || (this.bridge.createFile(wk, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(wk, !0)), await wR(this.bridge, wk, kk[wk]));
        for (const wk of Qk)(0, ik.c)(wk) ? await this.bridge.deleteSchematic(wk) : (this.bridge.deleteFile(wk), await this.bridge.waitForLobbyPath(wk, !1));
        for (const wk of Yk.updates)(0, ik.c)(wk) || await wR(this.bridge, wk, kk[wk]);
        jk in this.bridge.getLobbyFiles() && this.bridge.getActivePath() !== jk && await this.bridge.ensureJoined(jk)
      }
    }
    var cR = jk(1543);

    function yR() {
      const {
        websocketUrl: kk,
        gameNameWithVariation: Rk,
        lobbyName: jk
      } = Tk.gameBridge.latest("connectedGame");
      return {
        gsUrl: cR.clientSideServerUrls.getHttpUrlFromWebSocketUrl(kk),
        gameNameWithVariation: Rk,
        lobbyName: jk
      }
    }
    async function UR(kk) {
      const {
        gsUrl: Rk,
        gameNameWithVariation: jk,
        lobbyName: rk
      } = yR();
      return await (0, Ck.postBinaryWithMetricsCookiesAndCustomResponse)(`${Rk}/code/schematics`, Ak.Pc.schematics.toBuffer({
        gameNameWithVariation: jk,
        lobbyName: rk,
        request: JSON.stringify(kk)
      }), {
        retries: 0
      }, Ck.HttpPayloadType.json)
    }
    var AR = jk(761),
      CR = jk(2307),
      ER = jk(38551);

    function GR(kk) {
      let {
        path: Rk,
        revision: jk
      } = kk;
      const [Yk, Qk] = (0, rk.useState)(""), [wk, Tk] = (0, rk.useState)(!1), [ck, yk] = (0, rk.useState)(0);
      return (0, rk.useEffect)((() => {
        let kk = !1;
        return Qk(""), Tk(!1), UR({
          action: "preview",
          path: Rk
        }).then((Rk => {
          kk || Qk(`data:image/webp;base64,${Rk.previewBase64}`)
        })).catch((Rk => {
          console.error("Could not load schematic preview", Rk), kk || Tk(!0)
        })), () => {
          kk = !0
        }
      }), [Rk, jk, ck]), (0, xk.jsxs)("div", {
        className: "SchematicPreview",
        children: [Yk && (0, xk.jsx)("img", {
          src: Yk,
          alt: `Preview of ${Rk}`
        }), !Yk && !wk && (0, xk.jsx)(Ik.c, {
          loaderType: "Secondary"
        }), wk && (0, xk.jsxs)(xk.Fragment, {
          children: [(0, xk.jsx)("div", {
            className: "SmallTextLight",
            role: "status",
            children: "Preview unavailable."
          }), (0, xk.jsx)(Dk.d, {
            onClick: () => {
              yk(ck + 1)
            },
            children: "Retry preview"
          })]
        })]
      })
    }
    var LR = jk(6111);

    function DR(kk) {
      var Rk;
      let {
        initialPath: jk,
        onChanged: Yk,
        onClose: Qk
      } = kk;
      const wk = "" === jk,
        [Tk, ck] = (0, rk.useState)(null),
        [yk, Uk] = (0, rk.useState)(jk),
        [Ak, Ek] = (0, rk.useState)(!1),
        [Gk, Lk] = (0, rk.useState)(!1),
        [bk, Bk] = (0, rk.useState)(null),
        [Ik, dk] = (0, rk.useState)(!1),
        [lk, Sk] = (0, rk.useState)(""),
        qk = (0, rk.useRef)(null),
        nk = (0, rk.useRef)(!1),
        Kk = (0, rk.useRef)(!0);
      (0, rk.useEffect)((() => (Kk.current = !0, UR({
        action: "state"
      }).then((kk => {
        Kk.current && ck(kk)
      })).catch((kk => {
        console.error("Could not load schematic assets", kk), Kk.current && Sk("Could not load schematics. Reopen this panel to retry.")
      })), () => {
        Kk.current = !1
      })), []);
      const ak = null === Tk || void 0 === Tk ? void 0 : Tk.assets[jk],
        pk = Object.keys(null !== (Rk = null === Tk || void 0 === Tk ? void 0 : Tk.assets) && void 0 !== Rk ? Rk : {}).length,
        zk = yk.trim(),
        Fk = zk ? (0, ik.c)(zk) ? null !== Tk && void 0 !== Tk && Tk.assets[zk] && (wk || zk !== jk) ? "A schematic already uses that path." : "" : "Use a relative path ending in .bloxdschem." : "",
        Hk = !!zk && !Fk && (wk ? pk < ik.e : zk !== jk),
        Zk = Ik || !Tk;
      async function tk(kk) {
        if (!nk.current && Kk.current) {
          nk.current = !0, dk(!0), Sk("");
          try {
            const Rk = await UR({
              ...kk,
              expectedRevision: Tk.revision
            });
            Yk(Rk), Kk.current && Qk()
          } catch (jk) {
            var Rk;
            if (console.error("Schematic asset operation failed", jk), Kk.current) Sk(jk instanceof AR.d ? null !== (Rk = jk.errorMessageForUser) && void 0 !== Rk ? Rk : jk.message : String(jk));
            try {
              const kk = await UR({
                action: "state"
              });
              Yk(kk), Kk.current && ck(kk)
            } catch (rk) {
              console.error("Could not refresh schematic assets", rk)
            }
          } finally {
            nk.current = !1, Kk.current && dk(!1)
          }
        }
      }
      return (0, xk.jsxs)("div", {
        className: "WorldCodeSchematicPanel InputGenericPopup PromptGenericPopup FileTreePathPopup",
        children: [(0, xk.jsx)(RR.c, {
          children: wk ? "New schematic" : Ak ? "Rename schematic" : "Schematic"
        }), lk && (0, xk.jsx)("div", {
          className: "InputGenericPopupError SmallTextLight",
          role: "alert",
          children: lk
        }), !Tk && !lk && (0, xk.jsx)("div", {
          className: "SmallTextLight",
          children: "Loading schematic\u2026"
        }), (0, xk.jsxs)("fieldset", {
          disabled: Zk,
          children: [wk || Ak ? (0, xk.jsxs)("label", {
            className: "SchematicField",
            children: [(0, xk.jsx)("span", {
              className: "SmallTextBold",
              children: "Project path"
            }), (0, xk.jsx)("div", {
              className: "InputGenericPopupInputRow",
              children: (0, xk.jsx)(CR.d, {
                className: "InputGenericPopupInput",
                defaultValue: jk,
                placeholderText: "maps/arena.bloxdschem",
                maxLength: 64,
                onValueChange: Uk
              }, Ak ? "rename" : "create")
            })]
          }) : (0, xk.jsx)("div", {
            className: "SchematicPath SmallTextBold",
            children: jk
          }), (wk || Ak) && Fk && (0, xk.jsx)("div", {
            className: "InputGenericPopupError SmallTextLight",
            role: "alert",
            children: Fk
          }), wk ? (0, xk.jsxs)(xk.Fragment, {
            children: [pk >= ik.e && (0, xk.jsxs)("div", {
              className: "SmallTextLight",
              children: ["Delete a schematic before adding another (", ik.e, " maximum)."]
            }), Gk ? (0, xk.jsxs)(xk.Fragment, {
              children: [(0, xk.jsx)("div", {
                className: "SmallTextBold",
                children: "Choose from profile"
              }), (0, xk.jsx)("div", {
                className: "SchematicProfilePicker",
                "aria-disabled": Zk || !Hk,
                children: (0, xk.jsx)(ER.d, {
                  loading: null === bk,
                  schematics: null !== bk && void 0 !== bk ? bk : [],
                  disableAutoExport: !0,
                  onSchematicPicked: kk => {
                    !Zk && Hk && tk({
                      action: "profile",
                      path: zk,
                      schematicId: kk.schematicId
                    })
                  }
                })
              }), (0, xk.jsx)("div", {
                className: "InputGenericPopupButtons",
                children: (0, xk.jsx)(Dk.d, {
                  className: "InputGenericPopupButton",
                  disabled: Zk,
                  onClick: () => {
                    Lk(!1)
                  },
                  children: "Back"
                })
              })]
            }) : (0, xk.jsxs)("div", {
              className: "InputGenericPopupButtons",
              children: [(0, xk.jsx)(Dk.d, {
                className: "InputGenericPopupButton",
                disabled: Zk || !Hk,
                onClick: () => {
                  (0, LR.e)(qk.current)
                },
                children: "Upload Schematic"
              }), (0, xk.jsx)(Dk.d, {
                className: "InputGenericPopupButton",
                disabled: Zk || !Hk,
                onClick: () => {
                  !async function() {
                    if (Lk(!0), Sk(""), !bk) try {
                      const kk = await (0, Ck.postJsonWithMetricsCookiesAndJsonResponse)(`${cR.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
                        retries: 0,
                        minTimeout: 3e3
                      });
                      Kk.current && Bk(kk)
                    } catch (kk) {
                      console.error("Could not load profile schematics", kk), Kk.current && (Lk(!1), Sk("Could not load your schematics. Try again."))
                    }
                  }()
                },
                children: "Choose from profile"
              })]
            }), (0, xk.jsx)("input", {
              ref: qk,
              type: "file",
              accept: ".bloxdschem",
              hidden: !0,
              onChange: kk => {
                var Rk;
                const jk = null === (Rk = kk.target.files) || void 0 === Rk ? void 0 : Rk[0];
                if (kk.target.value = "", !jk) return;
                if (jk.size > ik.h) return void Sk("The schematic file is too large.");
                const rk = zk;
                dk(!0);
                const Yk = new FileReader;
                Yk.onload = () => {
                  tk({
                    action: "upload",
                    path: rk,
                    base64: String(Yk.result).split(",")[1]
                  })
                }, Yk.onerror = () => {
                  console.error("Could not read schematic file", Yk.error), Kk.current && (dk(!1), Sk("Could not read the selected file."))
                }, Yk.readAsDataURL(jk)
              }
            })]
          }) : ak ? (0, xk.jsxs)(xk.Fragment, {
            children: [!Ak && (0, xk.jsx)(GR, {
              path: jk,
              revision: Tk.revision
            }), !Ak && (0, xk.jsxs)("p", {
              className: "SchematicDetails SmallTextLight",
              children: [Math.ceil(ak.byteSize / 1024), " KB \xb7 ", ak.dimensions.join(" \xd7 "), " blocks"]
            }), (0, xk.jsx)("div", {
              className: "InputGenericPopupButtons",
              children: Ak ? (0, xk.jsxs)(xk.Fragment, {
                children: [(0, xk.jsx)(Dk.d, {
                  className: "InputGenericPopupButton",
                  disabled: Zk || !Hk,
                  onClick: () => {
                    tk({
                      action: "rename",
                      path: jk,
                      newPath: zk
                    })
                  },
                  children: "Rename"
                }), (0, xk.jsx)(Dk.d, {
                  className: "InputGenericPopupButton",
                  disabled: Zk,
                  onClick: () => {
                    Ek(!1), Uk(jk)
                  },
                  children: "Cancel"
                })]
              }) : (0, xk.jsxs)(xk.Fragment, {
                children: [(0, xk.jsx)(Dk.d, {
                  className: "InputGenericPopupButton",
                  disabled: Zk,
                  onClick: () => {
                    Ek(!0)
                  },
                  children: "Rename"
                }), (0, xk.jsx)(Dk.T, {
                  className: "InputGenericPopupButton",
                  disabled: Zk,
                  onClick: () => {
                    tk({
                      action: "remove",
                      path: jk
                    })
                  },
                  children: "Delete"
                })]
              })
            })]
          }) : Tk && (0, xk.jsx)("div", {
            className: "SmallTextLight",
            children: "This schematic is no longer in the project."
          })]
        })]
      })
    }

    function bR(kk) {
      if ("string" !== typeof kk) return null;
      try {
        const Rk = JSON.parse(kk);
        return (0, ak.k)(null === Rk || void 0 === Rk ? void 0 : Rk.worldCodeEngine) && "boolean" === typeof Rk.engineLocked && function(kk) {
          if (null === kk) return !0;
          const Rk = null === kk || void 0 === kk ? void 0 : kk.location;
          return "string" === typeof(null === kk || void 0 === kk ? void 0 : kk.reason) && (null === Rk || "string" === typeof(null === Rk || void 0 === Rk ? void 0 : Rk.path) && Number.isInteger(Rk.line))
        }(Rk.fallback) ? Rk : (console.error("[CodeCollab] Malformed engine settings", kk), null)
      } catch (Rk) {
        return console.error("[CodeCollab] Failed to parse engine settings", Rk), null
      }
    }

    function BR(kk) {
      let {
        length: Rk,
        worldCodeOtherFilesLength: jk
      } = kk;
      const {
        t: rk,
        selectedLanguage: Yk
      } = (0, Sk.D)(), Qk = void 0 !== jk, wk = Qk ? (ck = jk, (Tk = Rk) >= (0, zk.G)(ck) ? "full" : Tk + ck >= 48e4 ? "counter" : "none") : function(kk) {
        return kk >= zk.f ? "full" : kk >= 3e4 ? "counter" : "none"
      }(Rk);
      var Tk, ck;
      const yk = "full" === wk ? Qk ? "codeEditor:worldCodeFull" : "codeEditor:codeBlockFull" : "codeEditor:codeBlockLength",
        Uk = (0, Sk.n)(Yk.code, yk),
        Ak = (Qk ? zk.J : zk.f).toLocaleString(Uk),
        Ck = Qk ? Rk + jk : Rk;
      return (0, xk.jsxs)(xk.Fragment, {
        children: ["counter" === wk && (0, xk.jsx)("div", {
          className: "CodeEditorLengthNotice CodeEditorLengthCounter",
          children: rk(yk, {
            length: Ck.toLocaleString(Uk),
            max: Ak
          })
        }), (0, xk.jsx)("div", {
          className: "full" === wk ? "CodeEditorLengthNotice" : void 0,
          role: "status",
          children: "full" === wk && rk(yk, {
            max: Ak
          })
        })]
      })
    }

    function IR(kk) {
      let {
        fallback: Rk,
        onGoToLine: jk
      } = kk;
      const {
        t: rk
      } = (0, Sk.D)(), {
        location: Yk
      } = Rk;
      return (0, xk.jsxs)("div", {
        className: "CodeEditorEngineNotice",
        children: [rk("codeEditorEngine:notice", {
          reason: Rk.reason
        }), Yk && (0, xk.jsxs)(xk.Fragment, {
          children: [" ", (0, xk.jsx)("button", {
            type: "button",
            className: "CodeEditorEngineNoticeLink",
            onClick: () => {
              jk(Yk.path, Yk.line)
            },
            children: rk("codeEditorEngine:goToLine", {
              line: String(Yk.line)
            })
          })]
        })]
      })
    }
    var dR = jk(42387),
      lR = jk(7953),
      SR = jk(42446),
      qR = jk(6816),
      nR = jk(42454),
      KR = jk(42463),
      aR = jk(42470),
      pR = jk(42473),
      zR = jk(94),
      FR = jk(1178),
      HR = jk(42481);
    const ZR = ["chat", "console", "worldView", "docs", "ai"],
      oR = {
        chat: "codeEditorChat:title",
        console: "codeEditorConsole:title",
        worldView: "codeEditorWorld:title",
        docs: "general:docs",
        ai: "codeEditorWorld:aiPane"
      },
      tR = {
        chat: "comment-dots",
        console: "terminal",
        worldView: "globe",
        docs: "file-lines",
        ai: "sparkle"
      },
      XR = ["left", "right", "top", "bottom"];

    function xR(kk) {
      return {
        ids: [kk],
        active: kk
      }
    }
    const JR = {
      left: [xR("chat")],
      right: [xR("worldView"), xR("docs"), xR("ai")],
      top: [],
      bottom: [xR("console")]
    };

    function NR(kk) {
      return "left" === kk || "right" === kk
    }

    function vR(kk, Rk) {
      return XR.find((jk => kk[jk].some((kk => kk.ids.includes(Rk)))))
    }

    function fR(kk, Rk) {
      return kk[vR(kk, Rk)].find((kk => kk.ids.includes(Rk)))
    }

    function iR(kk, Rk) {
      return Object.fromEntries(XR.map((jk => [jk, kk[jk].map(Rk).filter((kk => kk.ids.length > 0))])))
    }

    function VR(kk, Rk) {
      const jk = kk.ids.indexOf(Rk);
      if (-1 === jk) return kk;
      const rk = kk.ids.filter((kk => kk !== Rk));
      return {
        ids: rk,
        active: kk.active === Rk ? rk[Math.min(jk, rk.length - 1)] : kk.active
      }
    }

    function sR(kk, Rk, jk) {
      if ("join" in jk) return jk.join === Rk ? kk : iR(kk, (kk => {
        const rk = VR(kk, Rk);
        return rk.ids.includes(jk.join) ? {
          ids: [...rk.ids, Rk],
          active: Rk
        } : rk
      }));
      const rk = iR(kk, (kk => VR(kk, Rk)));
      return rk[jk.dock].push(xR(Rk)), rk
    }

    function uR(kk, Rk) {
      return fR(kk, Rk).active === Rk ? kk : iR(kk, (kk => kk.ids.includes(Rk) ? {
        ...kk,
        active: Rk
      } : kk))
    }

    function PR(kk, Rk) {
      return iR(kk, (kk => {
        const jk = kk.ids.filter((kk => Rk.includes(kk)));
        return {
          ids: jk,
          active: jk.includes(kk.active) ? kk.active : jk[0]
        }
      }))
    }

    function mR(kk, Rk) {
      return XR.every((jk => kk[jk].length === Rk[jk].length && kk[jk].every(((kk, rk) => {
        const Yk = Rk[jk][rk];
        return kk.active === Yk.active && kk.ids.length === Yk.ids.length && kk.ids.every(((kk, Rk) => Yk.ids[Rk] === kk))
      }))))
    }
    const hR = new aR.b("codeEditorPanelDocks", JR, (function(kk) {
      if ("object" !== typeof kk || null === kk) return null;
      const Rk = new Set,
        jk = Object.fromEntries(XR.map((jk => {
          const rk = kk[jk],
            Yk = (Array.isArray(rk) ? rk : []).flatMap((kk => {
              if ("object" !== typeof kk || null === kk) return [];
              const {
                ids: jk,
                active: rk
              } = kk, Yk = (Array.isArray(jk) ? jk : []).filter((kk => !(!ZR.includes(kk) || Rk.has(kk)) && (Rk.add(kk), !0)));
              return 0 === Yk.length ? [] : [{
                ids: Yk,
                active: Yk.includes(rk) ? rk : Yk[0]
              }]
            }));
          return [jk, Yk]
        })));
      for (const rk of ZR) Rk.has(rk) || jk[vR(JR, rk)].push(xR(rk));
      return jk
    }));

    function gR(kk) {
      hR.set(uR(hR.get(), kk))
    }

    function eR(kk) {
      let {
        ids: Rk,
        front: jk,
        closers: rk,
        activate: Yk,
        onPress: Qk,
        consumeClick: wk
      } = kk;
      const {
        t: Tk
      } = (0, Sk.D)();
      return (0, xk.jsx)("div", {
        className: "PanelTabStrip",
        role: "tablist",
        "data-pad-tabs": "2",
        children: Rk.map((kk => {
          const Rk = Tk(oR[kk]),
            ck = rk[kk],
            yk = "worldView" === kk && kk !== jk;
          return (0, xk.jsxs)("div", {
            className: lk()("PanelTab", {
              Front: kk === jk,
              Closable: !!ck,
              Paused: yk
            }),
            children: [(0, xk.jsxs)("button", {
              type: "button",
              className: "PanelTabButton",
              role: "tab",
              "aria-selected": kk === jk,
              "data-pad-tab": !0,
              "data-pad-selected": kk === jk ? "true" : "false",
              "data-pad-key": `panelTab-${kk}`,
              onPointerDown: Qk && (Rk => {
                Qk(kk, Rk)
              }),
              onClick: () => {
                wk() || Yk(kk)
              },
              children: [Qk && (0, xk.jsx)(Hk.e, {
                name: "grip-dots-vertical",
                className: "PanelTabGrip"
              }), (0, xk.jsx)(Hk.e, {
                name: yk ? "pause" : tR[kk]
              }), (0, xk.jsx)("span", {
                className: "PanelTabTitle",
                children: yk ? Tk("codeEditorPanels:worldPaused") : Rk
              })]
            }), ck && (0, xk.jsx)("button", {
              type: "button",
              className: "PanelTabClose",
              "aria-label": Tk("codeEditorPanels:closeTab", {
                panel: Rk
              }),
              onClick: ck,
              children: (0, xk.jsx)(Hk.e, {
                name: "xmark"
              })
            })]
          }, kk)
        }))
      })
    }
    const WR = [
        ["worldView", "max(18rem, 40%)"],
        ["docs", "40%"],
        ["ai", "max(18rem, 36%)"],
        ["console", "max(18rem, 28%)"],
        ["chat", "max(16rem, 24%)"]
      ],
      OR = ["ai", "docs"];

    function MR(kk) {
      return kk.includes("console") ? "max(10rem, 45%)" : kk.some((kk => OR.includes(kk))) ? "max(18rem, 38%)" : "max(12rem, 30%)"
    }

    function kj(kk) {
      let {
        id: Rk,
        host: jk,
        front: Yk
      } = kk;
      const Qk = (0, rk.useRef)(null);
      return (0, rk.useLayoutEffect)((() => {
        const kk = Qk.current;
        return kk.appendChild(jk), () => {
          kk.removeChild(jk)
        }
      }), [jk]), (0, xk.jsx)("div", {
        ref: Qk,
        className: lk()("CodeEditorPanelSlot", {
          Behind: !Yk
        }),
        "data-panel-id": Rk
      })
    }

    function Rj(kk) {
      let {
        dock: Rk,
        groups: jk,
        groupKey: rk,
        size: Yk,
        hostFor: Qk,
        closers: wk,
        worldExpanded: Tk,
        movable: ck,
        onPress: yk,
        consumeClick: Uk,
        activate: Ak,
        hint: Ck
      } = kk;
      const Gk = NR(Rk),
        Lk = jk.some((kk => "worldView" === kk.active)),
        Dk = Lk && Tk,
        bk = kk => jk.some((Rk => Rk.ids.includes(kk)));
      return (0, xk.jsx)(HR.e, {
        side: Rk,
        defaultSize: Yk,
        covers: Dk ? "always" : bk("worldView") || bk("ai") ? "narrow" : void 0,
        className: lk()({
          HoldsWorld: bk("worldView")
        }),
        children: (0, xk.jsx)("div", {
          className: lk()("CodeEditorDock", Gk ? "Vertical" : "Horizontal", {
            WorldInFront: Lk,
            WorldExpanded: Dk,
            Movable: ck
          }),
          "data-dock": Rk,
          children: jk.map(((kk, Rk) => {
            const Yk = Rk === jk.length - 1,
              Tk = kk.active,
              Lk = kk.ids.length > 1,
              Dk = "worldView" === Tk && !Lk && Gk ? void 0 : 100 / jk.length + "%";
            return (0, xk.jsx)(HR.e, {
              side: Yk ? void 0 : Gk ? "top" : "left",
              defaultSize: Yk ? void 0 : Dk,
              onClose: Lk ? void 0 : wk[Tk],
              className: lk()("CodeEditorDockedPanel", {
                DockedWorld: "worldView" === Tk,
                Tabbed: Lk
              }),
              children: (0, xk.jsxs)("div", {
                className: "CodeEditorPanelGroup",
                "data-group-front": Tk,
                children: [Lk && (0, xk.jsx)(eR, {
                  ids: kk.ids,
                  front: Tk,
                  closers: wk,
                  activate: Ak,
                  onPress: ck ? yk : void 0,
                  consumeClick: Uk
                }), (0, xk.jsx)("div", {
                  className: "CodeEditorPanelGroupBody",
                  "data-pad-tab-panel": !0,
                  children: kk.ids.map((kk => (0, xk.jsx)(kj, {
                    id: kk,
                    host: Qk(kk),
                    front: kk === Tk
                  }, kk)))
                }), (null === Ck || void 0 === Ck ? void 0 : Ck.front) === Tk && (0, xk.jsx)(Ek.b, {
                  level: 2,
                  className: "CodeEditorPanelGroupHint",
                  children: Ck.content
                })]
              })
            }, rk(kk))
          }))
        })
      })
    }
    const jj = 40,
      rj = {
        left: [-1, 0],
        right: [1, 0],
        top: [0, -1],
        bottom: [0, 1]
      };

    function Yj(kk) {
      return [kk.left + kk.width / 2, kk.top + kk.height / 2]
    }

    function Qj(kk) {
      const [Rk, jk] = Yj(kk);
      return {
        left: Rk - 70,
        top: jk - 70,
        width: 140,
        height: 140
      }
    }

    function wj(kk, Rk) {
      const {
        left: jk,
        top: rk,
        width: Yk,
        height: Qk
      } = kk;
      return Rk ? {
        left: jk,
        top: rk + Qk / 2,
        width: Yk,
        height: Qk / 2
      } : {
        left: jk + Yk / 2,
        top: rk,
        width: Yk / 2,
        height: Qk
      }
    }

    function Tj(kk, Rk) {
      let {
        main: jk,
        centre: rk
      } = Rk;
      if (NR(kk)) {
        const Rk = .3 * rk.width;
        return {
          left: "left" === kk ? rk.left : rk.left + rk.width - Rk,
          top: jk.top,
          width: Rk,
          height: jk.height
        }
      }
      const Yk = .3 * rk.height;
      return {
        left: rk.left,
        top: "top" === kk ? rk.top : rk.top + rk.height - Yk,
        width: rk.width,
        height: Yk
      }
    }

    function cj(kk, Rk, jk, rk) {
      return NR(kk) ? jk.codeWidth + rk - Rk.width < 280 : jk.code.height + rk - Rk.height < 160
    }

    function yj(kk, Rk, jk) {
      const [rk, Yk] = Yj(Rk), Qk = kk.filter((kk => "worldView" !== kk));
      let wk = null,
        Tk = 1 / 0;
      for (const ck of Qk.length > 0 ? Qk : kk) {
        const kk = jk.groups[ck];
        if (kk) {
          const [Rk, jk] = Yj(kk), Qk = Math.hypot(Rk - rk, jk - Yk);
          Qk < Tk && (wk = ck, Tk = Qk)
        }
      }
      return wk
    }

    function Uj(kk, Rk, jk, rk) {
      const Yk = PR(kk, Rk),
        Qk = XR.flatMap((kk => Yk[kk].filter((kk => !kk.ids.includes(jk))).map((kk => kk.active)))),
        wk = kk => Yk[kk].filter((kk => kk.ids.some((kk => kk !== jk)))).length + 1,
        Tk = vR(kk, jk),
        ck = 1 === Yk[Tk].length && 1 === Yk[Tk][0].ids.length && !!rk.docks[Tk],
        yk = kk => ck && NR(kk) === NR(Tk) ? NR(kk) ? rk.docks[Tk].width : rk.docks[Tk].height : 0,
        Uk = Yk[Tk].some((kk => 1 === kk.ids.length && kk.ids[0] === jk)),
        Ak = kk => {
          const Rk = rk.docks[kk];
          if (!Rk || kk === Tk && Uk) return !1;
          const Qk = ((kk, Rk) => {
            const Qk = Yk[kk].findIndex((kk => kk.ids.includes("worldView"))),
              wk = Yk[kk][Qk],
              Tk = null === wk || void 0 === wk ? void 0 : wk.ids.filter((kk => kk !== jk));
            return NR(kk) && "worldView" !== jk && "worldView" === (null === Tk || void 0 === Tk ? void 0 : Tk.join()) ? 1 === wk.ids.length && Qk < Yk[kk].length - 1 ? rk.groups.worldView.height : Math.min(9 * Rk.width / 16, Rk.height / 2) : 0
          })(kk, Rk);
          return ((NR(kk) ? Rk.height : Rk.width) - Qk) / (wk(kk) - (Qk > 0 ? 1 : 0)) < 160
        },
        Ck = [],
        Ek = (Qk, wk) => {
          var Tk;
          wk ? Ck.push({
            ...Qk,
            place: {
              join: wk
            },
            preview: rk.groups[wk],
            keepsCodeRoom: !0
          }) : (Tk = Qk.place, mR(PR(sR(kk, jk, Tk), Rk), Yk) || Ck.push({
            ...Qk,
            keepsCodeRoom: !1
          }))
        },
        [Gk, Lk] = Yj(rk.main),
        [Dk, bk] = Yj(rk.code),
        Bk = {
          left: [rk.main.left + 10 + 20, Lk],
          right: [rk.main.left + rk.main.width - 10 - 20, Lk],
          top: [Gk, rk.main.top + 10 + 20],
          bottom: [Gk, rk.main.top + rk.main.height - 10 - 20]
        };
      for (const Ik of XR) {
        const kk = {
            dock: Ik
          },
          Rk = rk.docks[Ik],
          jk = wk(Ik) > 1 && Rk ? wj(Rk, NR(Ik)) : Tj(Ik, rk),
          Tk = (0 === Yk[Ik].length ? cj(Ik, jk, rk, yk(Ik)) : Ak(Ik)) ? yj(Qk, jk, rk) : null,
          [ck, Uk] = rj[Ik];
        Ek({
          key: `edge-${Ik}`,
          kind: "edge",
          arrow: Ik,
          x: Bk[Ik][0],
          y: Bk[Ik][1],
          place: kk,
          preview: jk
        }, Tk), Ek({
          key: `compass-${Ik}`,
          kind: "compass",
          arrow: Ik,
          x: Dk + 44 * ck,
          y: bk + 44 * Uk,
          place: kk,
          preview: jk
        }, Tk)
      }
      for (const Ik of Qk) {
        const kk = rk.groups[Ik];
        if (kk) {
          const [Rk, jk] = Yj(kk);
          Ck.push({
            key: `tab-${Ik}`,
            kind: "tab",
            arrow: null,
            x: Rk,
            y: jk,
            place: {
              join: Ik
            },
            preview: kk,
            keepsCodeRoom: !1
          })
        }
      }
      return Ck
    }

    function Aj(kk, Rk, jk) {
      var rk, Yk;
      return null !== (rk = null !== (Yk = kk.find((kk => Math.abs(Rk - kk.x) <= 20 && Math.abs(jk - kk.y) <= 20))) && void 0 !== Yk ? Yk : kk.find((kk => "tab" === kk.kind && (kk => {
        let {
          left: rk,
          top: Yk,
          width: Qk,
          height: wk
        } = kk;
        return Rk >= rk && Rk <= rk + Qk && jk >= Yk && jk <= Yk + wk
      })(kk.preview)))) && void 0 !== rk ? rk : null
    }
    const Cj = {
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

    function Ej(kk) {
      let {
        drag: Rk
      } = kk;
      const {
        t: jk
      } = (0, Sk.D)(), {
        main: rk,
        guides: Yk,
        target: Qk
      } = Rk, wk = kk => ({
        left: kk.left - rk.left,
        top: kk.top - rk.top,
        width: kk.width,
        height: kk.height
      }), Tk = Yk.some((kk => "compass" === kk.kind)), ck = Rk.x - rk.left > rk.width - 200;
      return (0, xk.jsxs)("div", {
        className: "PanelDockGuides",
        children: [Qk && (0, xk.jsx)("div", {
          className: "PanelDockPreview",
          style: wk(Qk.preview)
        }), Tk && (0, xk.jsx)(Ek.b, {
          level: 2,
          className: "PanelDockCompassPlate",
          style: wk(Qj(Rk.code))
        }), Yk.map((kk => {
          const Rk = kk.arrow && Cj[kk.arrow];
          return (0, xk.jsxs)("div", {
            className: lk()("PanelDockGuide", `PanelDockGuide-${kk.kind}`, {
              Targeted: kk === Qk
            }),
            style: wk({
              left: kk.x - 20,
              top: kk.y - 20,
              width: jj,
              height: jj
            }),
            children: [Rk && (0, xk.jsx)(Hk.e, {
              name: Rk.name,
              flip: Rk.flip
            }), !Rk && (0, xk.jsx)(Hk.e, {
              name: "layer-group"
            })]
          }, kk.key)
        })), (0, xk.jsxs)(Ek.b, {
          level: 2,
          className: lk()("PanelDockDragLabel", {
            Left: ck
          }),
          style: {
            left: Rk.x - rk.left,
            top: Rk.y - rk.top
          },
          children: [jk(oR[Rk.id]), Qk && "join" in Qk.place && (0, xk.jsx)("div", {
            className: "PanelDockDragNote",
            children: jk(Qk.keepsCodeRoom ? "codeEditorPanels:joinsForCode" : "codeEditorPanels:joins", {
              group: jk(oR[Qk.place.join])
            })
          })]
        })]
      })
    }
    var Gj = jk(62),
      Lj = jk(2194),
      Dj = jk(2375);

    function bj(kk, Rk) {
      (0, rk.useEffect)((() => {
        if (!kk) return;
        const jk = kk => {
          if ("Escape" === kk.key) {
            if (!(0, Lj.A)(Rk)) return;
            kk.stopPropagation(), kk.preventDefault(), Rk()
          } else jk = kk.code, Object.entries(Bk.x).some((kk => {
            let [Rk, rk] = kk;
            const Yk = Gj.f[Rk];
            return Yk.includes("ui") && !Yk.includes("core") && rk.includes(jk)
          })) && !(0, Dj.isTextEntry)(kk.target) && kk.preventDefault();
          var jk
        };
        window.addEventListener("keydown", jk, !0);
        const rk = (0, Lj.s)(Rk);
        return () => {
          window.removeEventListener("keydown", jk, !0), rk()
        }
      }), [kk, Rk])
    }

    function Bj(kk) {
      const {
        left: Rk,
        top: jk,
        width: rk,
        height: Yk
      } = kk.getBoundingClientRect();
      return {
        left: Rk,
        top: jk,
        width: rk,
        height: Yk
      }
    }

    function Ij(kk) {
      var Rk, jk;
      const rk = Bj(kk.querySelector(".CodeEditorCentreRow")),
        Yk = {
          main: Bj(kk),
          centre: Bj(kk.querySelector(".CodeEditorCentre")),
          code: rk,
          codeWidth: rk.width - (null !== (Rk = null === (jk = kk.querySelector(".CodeEditorCentreRow > .CodeEditorFileTree")) || void 0 === jk ? void 0 : jk.getBoundingClientRect().width) && void 0 !== Rk ? Rk : 0),
          docks: {},
          groups: {}
        };
      for (const Qk of kk.querySelectorAll("[data-dock]")) Yk.docks[Qk.dataset.dock] = Bj(Qk);
      for (const Qk of kk.querySelectorAll("[data-group-front]")) Yk.groups[Qk.dataset.groupFront] = Bj(Qk);
      return Yk
    }

    function dj(kk, Rk, jk) {
      const [Yk, Qk] = (0, rk.useState)(null), wk = (0, rk.useRef)({
        layout: kk,
        shown: Rk,
        onDrop: jk
      });
      wk.current = {
        layout: kk,
        shown: Rk,
        onDrop: jk
      };
      const Tk = (0, rk.useRef)(null),
        ck = (0, rk.useRef)(!1);
      bj(null !== Yk, (0, rk.useCallback)((() => {
        var kk;
        null === (kk = Tk.current) || void 0 === kk || kk.call(Tk)
      }), []));
      const yk = (0, rk.useCallback)(((kk, Rk) => {
        if (0 !== Rk.button || Tk.current) return;
        Rk.preventDefault();
        const jk = Rk.currentTarget,
          rk = jk.closest(".CodeEditorMainArea"),
          {
            pointerId: Yk,
            clientX: yk,
            clientY: Uk
          } = Rk;
        let Ak = null;
        ck.current = !1;
        const Ck = Rk => {
            if (Rk.pointerId === Yk) {
              if (!Ak) {
                if (Math.hypot(Rk.clientX - yk, Rk.clientY - Uk) < 6) return;
                const {
                  layout: jk,
                  shown: Yk
                } = wk.current, Qk = Ij(rk);
                Ak = {
                  id: kk,
                  x: 0,
                  y: 0,
                  main: Qk.main,
                  code: Qk.code,
                  guides: Uj(jk, Yk, kk, Qk),
                  target: null
                }, ck.current = !0
              }
              Rk.preventDefault(), Ak = {
                ...Ak,
                x: Rk.clientX,
                y: Rk.clientY,
                target: Aj(Ak.guides, Rk.clientX, Rk.clientY)
              }, Qk(Ak)
            }
          },
          Ek = Rk => {
            if (Rk.pointerId !== Yk) return;
            const jk = Ak && Aj(Ak.guides, Rk.clientX, Rk.clientY);
            Dk(), Lk(), jk && wk.current.onDrop(kk, jk.place, jk.keepsCodeRoom)
          },
          Gk = kk => {
            kk.pointerId === Yk && bk()
          },
          Lk = () => {
            setTimeout((() => {
              ck.current = !1
            }))
          },
          Dk = () => {
            Tk.current = null, window.removeEventListener("pointermove", Ck), window.removeEventListener("pointerup", Ek), window.removeEventListener("lostpointercapture", Gk), jk.isConnected && jk.hasPointerCapture(Yk) && jk.releasePointerCapture(Yk), Qk(null)
          },
          bk = () => {
            Dk(), ck.current && window.addEventListener("pointerup", Lk, {
              once: !0
            })
          };
        Tk.current = bk, jk.setPointerCapture(Yk), window.addEventListener("pointermove", Ck), window.addEventListener("pointerup", Ek), window.addEventListener("lostpointercapture", Gk)
      }), []);
      return {
        drag: Yk,
        press: yk,
        consumeClick: (0, rk.useCallback)((() => ck.current), [])
      }
    }

    function lj() {
      const kk = (0, FR.o)(HR.i),
        [Rk, jk] = (0, aR.y)(hR),
        rk = kk ? JR : Rk,
        Yk = mR(rk, JR) ? null : () => {
          jk(JR)
        };
      return {
        narrow: kk,
        layout: rk,
        setLayout: jk,
        reset: Yk
      }
    }

    function Sj(kk) {
      const {
        layout: Rk
      } = lj();
      return function(kk, Rk) {
        const jk = PR(kk, Rk);
        return XR.flatMap((kk => jk[kk].map((kk => kk.active))))
      }(Rk, kk)
    }

    function qj(kk) {
      let {
        panels: Rk,
        worldExpanded: jk,
        children: Yk
      } = kk;
      const {
        t: Qk
      } = (0, Sk.D)(), {
        narrow: wk,
        layout: Tk,
        setLayout: ck
      } = lj(), yk = !wk && !jk, Uk = ZR.filter((kk => !1 !== Rk[kk])), Ak = kk => Rk[kk], [Ck] = (0, rk.useState)((() => new Map)), Ek = (0, rk.useRef)(Tk), Gk = (0, rk.useRef)(null);
      mR(Ek.current, Tk) || (Gk.current ??= function(kk) {
        const Rk = [],
          jk = document.activeElement;
        let rk = null;
        for (const Yk of kk) {
          for (const kk of Yk.querySelectorAll("*")) 0 === kk.scrollTop && 0 === kk.scrollLeft || Rk.push([kk, kk.scrollTop, kk.scrollLeft]);
          jk instanceof HTMLElement && Yk.contains(jk) && (rk = () => jk)
        }
        return () => {
          var kk, jk;
          for (const [rk, Yk, Qk] of Rk) rk.scrollTop = Yk, rk.scrollLeft = Qk;
          null === (kk = rk) || void 0 === kk || null === (jk = kk()) || void 0 === jk || jk.focus({
            preventScroll: !0
          })
        }
      }(Ck.values())), (0, rk.useLayoutEffect)((() => {
        var kk;
        Ek.current = Tk, null === (kk = Gk.current) || void 0 === kk || kk.call(Gk), Gk.current = null
      }), [Tk]);
      const [Lk, Dk] = (0, rk.useState)(null);
      (0, rk.useEffect)((() => {
        if (!Lk) return;
        const kk = setTimeout((() => {
          Dk(null)
        }), 5e3);
        return () => {
          clearTimeout(kk)
        }
      }), [Lk]);
      const bk = (0, rk.useCallback)(((kk, Rk) => {
          Dk({
            front: kk,
            content: Qk("codeEditorPanels:joinedForCode", {
              panel: Qk(oR[kk]),
              group: Qk(oR[Rk])
            })
          })
        }), [Qk]),
        Bk = (0, rk.useCallback)(((kk, Rk, jk) => {
          ck(sR(hR.get(), kk, Rk)), jk && "join" in Rk && bk(kk, Rk.join)
        }), [ck, bk]),
        {
          drag: Ik,
          press: dk,
          consumeClick: qk
        } = dj(Tk, Uk, Bk),
        nk = (0, rk.useRef)(null);
      nk.current = (kk, Rk) => {
        const jk = Rk.target;
        yk && jk.closest("[data-panel-drag]") && !jk.closest("button, a, input, textarea, select, label, [role='button'], [data-pad-focusable]") && dk(kk, Rk)
      };
      const Kk = kk => {
          let Rk = Ck.get(kk);
          return Rk || (Rk = document.createElement("div"), Rk.className = "CodeEditorPanelHost", Rk.addEventListener("pointerdown", (Rk => {
            nk.current(kk, Rk)
          })), Ck.set(kk, Rk)), Rk
        },
        ak = (kk, Rk) => {
          const jk = function(kk, Rk, jk, rk) {
            const Yk = vR(kk, jk),
              Qk = PR(kk, Rk)[Yk],
              wk = rk.groups[jk];
            if (!Qk.some((kk => 1 === kk.ids.length && kk.ids[0] === jk)) || !wk) return null;
            const Tk = NR(Yk);
            return (Qk.length > 1 ? (Tk ? wk.height : wk.width) < 160 : Tk ? rk.codeWidth < 280 : rk.code.height < 160) ? yj(Object.keys(rk.groups).filter((kk => kk !== jk)), wk, rk) : null
          }(Rk, Uk, kk, Ij(Kk(kk).closest(".CodeEditorMainArea")));
          return jk ? (bk(kk, jk), sR(Rk, kk, {
            join: jk
          })) : Rk
        },
        pk = (0, rk.useRef)(null),
        zk = Uk.join();
      (0, rk.useLayoutEffect)((() => {
        const kk = pk.current;
        pk.current = Uk;
        const Rk = Uk.filter((Rk => kk && !kk.includes(Rk)));
        if (wk || 0 === Rk.length) return;
        const jk = hR.get(),
          rk = Rk.reduce(uR, jk),
          Yk = 1 === Rk.length ? ak(Rk[0], rk) : rk;
        mR(Yk, jk) || ck(Yk)
      }), [zk, wk]);
      const Fk = Object.fromEntries(Uk.map((kk => [kk, Ak(kk).close]))),
        Hk = PR(Tk, Uk),
        Zk = kk => fR(Tk, kk.ids[0]).ids[0],
        tk = function(kk) {
          const Rk = Rk => kk[Rk].flatMap((kk => kk.ids)),
            jk = kk => {
              const jk = Rk(kk);
              return jk.length > 0 ? WR.find((kk => {
                let [Rk] = kk;
                return jk.includes(Rk)
              }))[1] : "0px"
            },
            rk = Rk("left").some((kk => "chat" !== kk));
          return {
            left: jk("left"),
            right: rk ? `min(${jk("right")}, calc(70% - ${jk("left")}))` : jk("right"),
            top: MR(Rk("top")),
            bottom: MR(Rk("bottom"))
          }
        }(Hk),
        Xk = kk => Hk[kk].length > 0 && (0, xk.jsx)(Rj, {
          dock: kk,
          groups: Hk[kk],
          groupKey: Zk,
          size: tk[kk],
          hostFor: Kk,
          closers: Fk,
          worldExpanded: jk,
          movable: yk,
          onPress: dk,
          consumeClick: qk,
          activate: gR,
          hint: Lk
        });
      return (0, xk.jsxs)(xk.Fragment, {
        children: [Xk("left"), (0, xk.jsxs)("div", {
          className: lk()("CodeEditorCentre", {
            HoldsWorld: [...Hk.top, ...Hk.bottom].some((kk => kk.ids.includes("worldView")))
          }),
          children: [Xk("top"), (0, xk.jsx)("div", {
            className: "CodeEditorCentreRow",
            children: Yk
          }), Xk("bottom")]
        }), Xk("right"), Ik && (0, xk.jsx)(Ej, {
          drag: Ik
        }), Uk.map((kk => (0, zR.createPortal)(Ak(kk).content, Kk(kk), kk)))]
      })
    }

    function nj(kk) {
      let {
        label: Rk,
        hint: jk
      } = kk;
      return (0, xk.jsxs)("span", {
        className: "CodeEditorOptionText",
        children: [(0, xk.jsx)("span", {
          children: Rk
        }), (0, xk.jsx)("span", {
          className: "CodeEditorOptionHint",
          children: jk
        })]
      })
    }

    function Kj(kk) {
      let {
        label: Rk,
        hint: jk,
        checked: rk,
        onChange: Yk
      } = kk;
      return (0, xk.jsxs)("label", {
        className: "CodeEditorMoreOptionsRow CodeEditorOptionSwitch",
        children: [(0, xk.jsx)(nj, {
          label: Rk,
          hint: jk
        }), (0, xk.jsx)(qR.c, {
          checked: rk,
          onChange: kk => {
            Yk(kk.target.checked)
          }
        })]
      })
    }

    function aj(kk) {
      let {
        setting: Rk,
        label: jk,
        hint: rk
      } = kk;
      const [Yk, Qk] = (0, aR.y)(Rk);
      return (0, xk.jsx)(Kj, {
        label: jk,
        hint: rk,
        checked: Yk,
        onChange: Qk
      })
    }

    function pj() {
      const {
        t: kk
      } = (0, Sk.D)(), Rk = (0, SR.d)(), jk = (0, SR.g)();
      return Rk ? (0, xk.jsx)(xk.Fragment, {
        children: ["logs", "errors"].map((rk => {
          var Yk;
          const Qk = dR.o[rk],
            wk = Rk.state.rules.find((kk => kk.key === Qk));
          return wk ? (0, xk.jsx)(Kj, {
            label: kk("logs" === rk ? "codeEditorConsole:logsInChat" : "codeEditorConsole:errorsInChat"),
            hint: kk("codeEditorConsole:inChatHint"),
            checked: null !== (Yk = jk.get(Qk)) && void 0 !== Yk ? Yk : !0 === wk.value,
            onChange: kk => {
              jk.hold(Qk, kk, Rk.send({
                type: "setRule",
                key: Qk,
                value: kk
              }, `rule:${Qk}`))
            }
          }, Qk) : null
        }))
      }) : null
    }

    function zj() {
      const {
        t: kk
      } = (0, Sk.D)(), {
        reset: Rk
      } = lj();
      return Rk ? (0, xk.jsxs)("div", {
        className: "CodeEditorMoreOptionsRow",
        children: [(0, xk.jsx)(nj, {
          label: kk("codeEditorPanels:panelLayout"),
          hint: kk("codeEditorPanels:panelLayoutHint")
        }), (0, xk.jsx)(Dk.e, {
          className: "CodeEditorButton",
          onClick: Rk,
          children: kk("codeEditorPanels:resetLayout")
        })]
      }) : null
    }

    function Fj(kk) {
      let {
        engine: Rk,
        onSetEngine: jk,
        aiHints: rk,
        isWorldCode: Yk,
        variation: Qk
      } = kk;
      const {
        t: wk
      } = (0, Sk.D)(), [Tk] = (0, aR.y)(aR.i), {
        answer: ck,
        hasPlayer: yk
      } = (0, KR.f)(nR.h);
      return (0, xk.jsxs)("div", {
        className: "CodeEditorMoreOptions",
        children: [(0, xk.jsx)(RR.c, {
          children: wk("codeEditor:moreOptions")
        }), Rk && (0, xk.jsx)(Kj, {
          label: wk("codeEditorEngine:toggle"),
          hint: wk("codeEditorEngine:toggleHint"),
          checked: "ses" === Rk,
          onChange: kk => {
            jk(kk ? "ses" : "quickjs")
          }
        }), rk && (0, xk.jsx)(Kj, {
          label: wk("codeEditorAiHints:toggle"),
          hint: wk("codeEditorAiHints:toggleHint"),
          checked: rk.shown,
          onChange: rk.setShown
        }), rk && yk && (0, xk.jsx)(Kj, {
          label: wk("aiHelperSafetyCheck:toggle"),
          hint: wk("aiHelperSafetyCheck:toggleHint"),
          checked: !0 === ck,
          onChange: pR.g
        }), rk && aR.i.canChange && (0, xk.jsx)(Kj, {
          label: wk("codeEditorAiKeySafetyCheck:toggle"),
          hint: wk("codeEditorAiKeySafetyCheck:toggleHint"),
          checked: Tk,
          onChange: pR.d
        }), (0, xk.jsx)(aj, {
          setting: aR.k,
          label: wk("codeEditorConsole:errorNotes"),
          hint: wk("codeEditorConsole:errorNotesHint")
        }), (0, xk.jsx)(aj, {
          setting: aR.s,
          label: wk("codeEditorConsole:logNotes"),
          hint: wk("codeEditorConsole:logNotesHint")
        }), Yk && (0, xk.jsx)(aj, {
          setting: aR.w,
          label: wk("codeEditorWhatRan:toggle"),
          hint: wk("codeEditorWhatRan:toggleHint")
        }), (0, xk.jsx)(pj, {}), (0, xk.jsx)(zj, {}), Qk && (0, xk.jsxs)("div", {
          className: "CodeEditorMoreOptionsRow",
          children: [(0, xk.jsx)(lR.h, {
            label: "codeEditor:variationLabel",
            children: (0, xk.jsx)(CR.d, {
              className: "CodeEditorVariationInput",
              maxLength: 32,
              defaultValue: Qk.name,
              onValueChange: Qk.setName,
              onEnter: Qk.reload
            })
          }), (0, xk.jsx)(Dk.F, {
            className: "CodeEditorButton",
            onClick: Qk.reload,
            children: wk("codeEditor:reloadAsVariation")
          })]
        })]
      })
    }
    var Hj = jk(1842),
      Zj = jk(38855),
      oj = jk(38860);

    function tj(kk) {
      let {
        close: Rk
      } = kk;
      const {
        t: jk
      } = (0, Sk.D)(), rk = [{
        name: jk("codeEditor:welcomeTutorial"),
        tutorial: "welcome"
      }, {
        name: jk("codeEditor:docsOverviewTutorial"),
        tutorial: "docsOverview"
      }, {
        name: jk("codeEditorAiTutorial:tutorialName"),
        tutorial: "aiHelperOverview"
      }];
      return (0, xk.jsxs)("div", {
        className: "PromptGenericPopup CodeEditorTutorialsPopup",
        children: [(0, xk.jsx)(RR.c, {
          children: jk("codeEditor:tutorialsTitle")
        }), (0, xk.jsx)("div", {
          className: "CodeEditorTutorialsList",
          children: rk.map((kk => (0, xk.jsx)(Dk.d, {
            className: "CodeEditorTutorialsListButton",
            onClick: () => {
              Rk(), (0, oj.L)(kk.tutorial)
            },
            children: kk.name
          }, kk.tutorial)))
        })]
      })
    }
    var Xj = jk(39);

    function xj() {
      const {
        t: kk
      } = (0, Sk.D)();
      return (0, xk.jsxs)("div", {
        className: "WinterGameJamDescription",
        children: [(0, xk.jsx)("p", {
          children: kk("winterGameJam:enter")
        }), (0, xk.jsx)("p", {
          children: kk("winterGameJam:prize")
        })]
      })
    }
    const Jj = "winterGameJamPopupShown",
      Nj = ["welcome", "docsOverview", "aiHelperOverview"];

    function vj(kk) {
      let {
        onExport: Rk
      } = kk;
      const {
        t: jk
      } = (0, Sk.D)(), Yk = (0, rk.useRef)(null), Qk = (0, rk.useRef)(Rk);
      Qk.current = Rk;
      const wk = () => {
        Xj.k.setItem(Jj, !0), Yk.current = function(kk) {
          let {
            onPublish: Rk
          } = kk;
          return tk.NotificationProvider.showCustomPopup({
            body: kk => (0, xk.jsx)(Zk.k, {
              className: "WinterGameJamPopup",
              title: "winterGameJam:title",
              subtitle: (0, xk.jsx)(xj, {}),
              confirm: {
                text: "winterGameJam:publish",
                onClick: () => {
                  kk(), Rk()
                }
              }
            }),
            unlockPointerKey: "winterGameJam",
            middleScreenPopupContainerClassName: uk.e
          })
        }({
          onPublish: () => {
            Qk.current("Holiday")
          }
        })
      };
      return (0, rk.useEffect)((() => {
        const kk = () => {
          !0 === Xj.k.getItem(Jj) || Nj.some((kk => null !== (0, oj.m)(kk))) || tk.NotificationProvider.hasPopup() || wk()
        };
        let Rk = setTimeout(kk, 0);
        const jk = () => {
            clearTimeout(Rk), Rk = setTimeout(kk, 0)
          },
          rk = (0, oj.M)(jk),
          Qk = tk.NotificationProvider.subscribePopupChanges(jk);
        return () => {
          var kk;
          clearTimeout(Rk), rk(), Qk(), null === (kk = Yk.current) || void 0 === kk || kk.tearDownNotification()
        }
      }), []), (0, xk.jsxs)(Dk.d, {
        className: "CodeEditorButton WinterGameJamButton",
        ariaLabel: jk("winterGameJam:button"),
        onClick: wk,
        children: [(0, xk.jsx)(Hk.e, {
          name: "snowflake"
        }), (0, xk.jsx)("span", {
          className: "WinterGameJamButtonLabel",
          children: jk("winterGameJam:button")
        })]
      })
    }
    var fj = jk(796),
      ij = jk(2571),
      Vj = jk(42053),
      sj = jk(5554);
    const uj = (0, rk.forwardRef)((function(kk, Rk) {
      let {
        value: jk,
        onChange: rk,
        onSubmit: Yk,
        placeholder: Qk,
        maxLength: wk,
        rows: Tk = 2,
        allowNewLines: ck = !1,
        onKeyDown: yk,
        before: Uk
      } = kk;
      const {
        t: Ak
      } = (0, Sk.D)(), Ck = "" !== jk.trim(), Ek = () => {
        Ck && Yk()
      };
      return (0, xk.jsxs)("div", {
        className: "PanelPromptInputRow",
        children: [Uk, (0, xk.jsx)("textarea", {
          ref: Rk,
          className: "PanelPromptInput",
          value: jk,
          maxLength: wk,
          rows: Tk,
          placeholder: Qk,
          spellCheck: !1,
          autoComplete: "off",
          onChange: kk => {
            rk(ck ? kk.target.value : kk.target.value.replace(/\r?\n/g, " "))
          },
          onKeyDown: kk => {
            kk.nativeEvent.isComposing || 229 === kk.nativeEvent.keyCode ? kk.stopPropagation() : "Escape" !== kk.key && (kk.stopPropagation(), null === yk || void 0 === yk || yk(kk), kk.defaultPrevented || "Enter" !== kk.key || ck && kk.shiftKey || (kk.preventDefault(), Ek()))
          }
        }), (0, xk.jsx)(Dk.d, {
          className: "PanelPromptSend",
          disabled: !Ck,
          onClick: Ek,
          ariaLabel: Ak("codeEditorPanels:send"),
          children: (0, xk.jsx)(Hk.e, {
            name: "arrow-up"
          })
        })]
      })
    }));

    function Pj(kk) {
      let {
        inputRef: Rk
      } = kk;
      const {
        t: jk
      } = (0, Sk.D)(), {
        messages: Yk,
        reportedPlayers: Qk,
        channel: wk
      } = (0, sj.n)(), [Tk, ck] = (0, rk.useState)(""), yk = (0, rk.useRef)({
        stepsBack: 0,
        text: ""
      });
      return (0, xk.jsxs)("div", {
        className: "CodeEditorChatPanel",
        "data-replay-redact": !0,
        children: [(0, xk.jsx)("div", {
          className: "CodeEditorChatHeader",
          "data-panel-drag": !0,
          children: (0, xk.jsx)("span", {
            className: "CodeEditorChatTitle",
            children: jk("codeEditorChat:title")
          })
        }), 0 === Yk.length ? (0, xk.jsx)("div", {
          className: "CodeEditorChatEmpty",
          children: jk("codeEditorChat:empty")
        }) : (0, xk.jsx)("div", {
          className: "ChatMessages CodeEditorChatMessages",
          children: (0, xk.jsx)(Vj.d, {
            messages: Yk,
            reportedPlayers: Qk
          })
        }), (0, xk.jsx)(uj, {
          ref: Rk,
          value: Tk,
          onChange: ck,
          onSubmit: () => {
            (0, sj.k)(Tk), ck(""), yk.current = {
              stepsBack: 0,
              text: ""
            }
          },
          maxLength: Fk.ed,
          rows: 1,
          placeholder: wk ? jk("touchOnly" === (0, fj.b)() ? "codeEditorChat:channelPlaceholderTouch" : "codeEditorChat:channelPlaceholder", {
            channel: wk.channelName
          }) : jk("codeEditorChat:placeholder"),
          before: wk && (0, xk.jsx)("button", {
            type: "button",
            className: "CodeEditorChatChannel",
            style: {
              backgroundColor: wk.elementBgColor
            },
            onClick: () => {
              sj.e.selectNextChannel(), Rk.current.focus()
            },
            children: (0, xk.jsx)(ij.e, {
              text: wk.elementContent
            })
          }),
          onKeyDown: kk => {
            const Rk = Tk === yk.current.text;
            if ("ArrowUp" !== kk.key && "ArrowDown" !== kk.key || !Rk && "" !== Tk) "Tab" === kk.key && !kk.shiftKey && wk && (kk.preventDefault(), sj.e.selectNextChannel());
            else {
              kk.preventDefault();
              const jk = Rk ? yk.current.stepsBack : 0;
              yk.current = (0, sj.i)(jk + ("ArrowUp" === kk.key ? 1 : -1)), ck(yk.current.text)
            }
          }
        })]
      })
    }
    var mj = jk(21),
      hj = jk(2575),
      gj = jk(1663);
    class ej {
      constructor(kk, Rk, jk) {
        this.measure = kk, this.apply = Rk, this.now = jk, this.last = null, this.resizedAt = -1 / 0, this.resizing = !1, this.stretchedAt = null
      }
      get rect() {
        var kk, Rk;
        return null !== (kk = null === (Rk = this.last) || void 0 === Rk ? void 0 : Rk.rect) && void 0 !== kk ? kk : null
      }
      sync() {
        const kk = function(kk) {
          const Rk = Math.round(kk.left),
            jk = Math.round(kk.top);
          return {
            left: Rk,
            top: jk,
            width: Math.round(kk.right) - Rk,
            height: Math.round(kk.bottom) - jk
          }
        }(this.measure());
        if (kk.width <= 0 || kk.height <= 0) return;
        const Rk = this.now(),
          jk = this.last;
        let rk = {
          width: kk.width,
          height: kk.height
        };
        null === jk || kk.width === jk.rect.width && kk.height === jk.rect.height || (this.resizing = Rk - this.resizedAt < 100, this.resizedAt = Rk);
        const Yk = null !== jk && this.resizing && Rk - this.resizedAt < 100 && (kk.width !== jk.bufferSize.width || kk.height !== jk.bufferSize.height);
        Yk && (this.stretchedAt ??= Rk), Yk && Rk - this.stretchedAt < 250 ? rk = jk.bufferSize : this.stretchedAt = null;
        const Qk = {
          rect: kk,
          bufferSize: rk
        };
        var wk, Tk;
        null !== jk && (Tk = Qk, (wk = jk).rect.left === Tk.rect.left && wk.rect.top === Tk.rect.top && wk.rect.width === Tk.rect.width && wk.rect.height === Tk.rect.height && wk.bufferSize.width === Tk.bufferSize.width && wk.bufferSize.height === Tk.bufferSize.height) || (this.last = Qk, this.apply(Qk))
      }
      stop() {
        null !== this.last && (this.last = null, this.apply(null))
      }
    }

    function Wj(kk) {
      const {
        style: Rk
      } = document.documentElement;
      for (const [jk, rk] of [
          ["--worldViewLeft", null === kk || void 0 === kk ? void 0 : kk.left],
          ["--worldViewTop", null === kk || void 0 === kk ? void 0 : kk.top],
          ["--worldViewWidth", null === kk || void 0 === kk ? void 0 : kk.width],
          ["--worldViewHeight", null === kk || void 0 === kk ? void 0 : kk.height]
        ]) void 0 === rk ? Rk.removeProperty(jk) : Rk.setProperty(jk, `${rk}px`)
    }
    var Oj = jk(1650);

    function Mj(kk) {
      return (0, Oj.s)().some((Rk => Rk !== kk))
    }

    function kr(kk, Rk) {
      return kk.map((kk => Rk ? String(kk) : kk.toFixed(1))).join(", ")
    }

    function Rr(kk) {
      let {
        freeCamera: Rk,
        picking: jk,
        hovered: Yk
      } = kk;
      const {
        t: Qk
      } = (0, Sk.D)(), wk = (0, rk.useRef)(null), ck = (0, rk.useRef)(null);
      return (0, rk.useEffect)((() => {
        const kk = (kk, Rk) => {
            kk.textContent !== Rk && (kk.textContent = Rk)
          },
          jk = () => {
            const jk = Rk ? Tk.gameBridge.lookup("freeCameraPos", null) : null;
            kk(wk.current, kr(null !== jk && void 0 !== jk ? jk : Tk.gameBridge.lookup("localPos", null), !1));
            const rk = Tk.gameBridge.lookup("targetedBlockPos", null);
            kk(ck.current, rk ? kr(rk, !0) : "-")
          };
        return jk(), (0, gj.fb)(jk)
      }), [Rk]), (0, xk.jsxs)("div", {
        className: "WorldPanelCoordinates",
        children: [(0, xk.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: Qk(Rk ? "codeEditorWorld:camera" : "codeEditorWorld:position")
        }), (0, xk.jsx)("span", {
          ref: wk
        }), (0, xk.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: Qk("codeEditorWorld:lookingAt")
        }), (0, xk.jsx)("span", {
          ref: ck,
          hidden: jk
        }), jk && (0, xk.jsxs)(xk.Fragment, {
          children: [(0, xk.jsx)("span", {
            children: Yk ? kr(Yk.pos, !0) : "-"
          }), Yk && (0, xk.jsx)("span", {
            className: "WorldPanelCoordsName",
            children: Yk.name
          })]
        })]
      })
    }
    var jr = jk(42490),
      rr = jk(1992);

    function Yr(kk) {
      const Rk = kk.currentTarget.getBoundingClientRect();
      return {
        x: (kk.clientX - Rk.left) / Rk.width,
        y: (kk.clientY - Rk.top) / Rk.height
      }
    }

    function Qr(kk) {
      const [Rk, jk] = (0, rk.useState)(!1), [Yk, Qk] = (0, rk.useState)(null), wk = (0, rk.useRef)(null);
      (0, rk.useEffect)((() => {
        if (!Rk) return;
        let kk = null,
          jk = null,
          rk = 1 / 0;
        const Yk = (0, gj.$)((Rk => {
          rk += Rk;
          const Yk = wk.current;
          if (Yk === jk && rk < 100) return;
          jk = Yk, rk = 0;
          const ck = Yk && Tk.gameBridge.lookup("blockAtViewPoint", Yk);
          var yk, Uk;
          (yk = ck) === (Uk = kk) || null !== yk && null !== Uk && yk.name === Uk.name && (0, jr.h)(yk.pos, Uk.pos) && (0, jr.h)(yk.normal, Uk.normal) || (kk = ck, Qk(ck), Tk.gameBridge.send("setBlockHighlight", ck))
        }));
        return () => {
          Yk(), null !== kk && Tk.gameBridge.send("setBlockHighlight", null), Qk(null)
        }
      }), [Rk]);
      const ck = (0, rk.useCallback)((() => {
        jk(!1)
      }), []);
      bj(Rk, ck);
      const yk = rk => {
          if (!Rk) return;
          const Yk = Tk.gameBridge.lookup("blockAtViewPoint", Yr(rk));
          null !== Yk && (jk(!1), kk(Yk.pos))
        },
        Uk = Rk ? (0, rr.h)(yk, "pointerup") : null,
        Ak = {
          onPointerDown: kk => {
            null === Uk || void 0 === Uk || Uk.onPointerDown(kk)
          },
          onPointerMove: kk => {
            wk.current = Yr(kk)
          },
          onPointerLeave: () => {
            wk.current = null
          },
          onPointerUp: null === Uk || void 0 === Uk ? void 0 : Uk.onPointerUp,
          onClick: kk => {
            "pointerType" in kk.nativeEvent && "touch" === kk.nativeEvent.pointerType || yk(kk)
          }
        };
      return {
        picking: Rk,
        setPicking: jk,
        hovered: Yk,
        slotHandlers: Ak
      }
    }

    function wr(kk) {
      Tk.gameBridge.send("setFreeCameraMovesFly", kk)
    }

    function Tr(kk) {
      let {
        shown: Rk,
        inView: jk,
        setShown: wk,
        canInsertCode: Tk,
        unlock: ck
      } = kk;
      const {
        t: yk
      } = (0, Sk.D)(), {
        isTouchScreen: Ak
      } = (0, mj.p)(["isTouchScreen"]), Ck = (0, rk.useRef)(null), Ek = (0, rk.useCallback)((() => {
        var kk;
        null === (kk = Ck.current.closest(".CodeEditorBg").querySelector(".cm-content")) || void 0 === kk || kk.focus()
      }), []), {
        control: Gk,
        take: bk,
        release: Bk,
        blocked: Ik
      } = function(kk, Rk) {
        const [jk, Yk] = (0, rk.useState)("none"), wk = (0, rk.useRef)("none"), [Tk, ck] = (0, rk.useState)(!1), yk = kk => {
          wk.current = kk, Yk(kk)
        }, Uk = (0, rk.useCallback)((() => {
          const jk = wk.current;
          "none" !== jk && (yk("none"), (0, Oj.w)(Rk.request), "mouse" === jk && kk())
        }), [kk, Rk]), Ak = (0, rk.useCallback)((kk => {
          Mj(Rk.request) ? ck(!0) : (yk("mouse" === kk && "touchOnly" !== (0, fj.b)() ? "mouse" : "touch"), (0, Oj.t)(Rk.request))
        }), [Rk]);
        return (0, Qk.e)("pointerLockUpdate", (kk => {
          kk && "touch" === wk.current && "touchOnly" !== (0, fj.b)() ? yk("mouse") : kk || "mouse" !== wk.current || Uk()
        })), (0, rk.useEffect)((() => {
          if (!Tk) return;
          const kk = () => {
            Mj(Rk.request) || ck(!1)
          };
          return kk(), (0, Oj.l)(kk)
        }), [Tk, Rk]), bj("none" !== jk, Uk), (0, rk.useEffect)((() => {
          if ("none" === jk) return;
          const kk = kk => {
            (0, Dj.isTextEntry)(kk.target) && Uk()
          };
          return document.addEventListener("focusin", kk), () => {
            document.removeEventListener("focusin", kk)
          }
        }), [jk, Uk]), (0, rk.useEffect)((() => (document.addEventListener("pointerlockerror", Uk), () => {
          document.removeEventListener("pointerlockerror", Uk)
        })), [Uk]), (0, rk.useEffect)((() => () => {
          "none" !== wk.current && Rk.wanted() && (0, Oj.w)(Rk.request)
        }), [Rk]), {
          control: jk,
          take: Ak,
          release: Uk,
          blocked: Tk
        }
      }(Ek, ck), dk = (0, FR.o)(HR.i);
      (0, rk.useEffect)((() => {
        "touch" !== Gk || "shown" !== Rk || dk ? "none" === Gk && "expanded" === Rk && wk("shown") : wk("expanded")
      }), [Gk, dk]),
      function(kk, Rk, jk) {
        const Yk = (0, rk.useRef)(Rk);
        Yk.current = Rk;
        const Qk = (0, rk.useRef)(null);
        (0, rk.useLayoutEffect)((() => {
          if (!jk) return;
          const Rk = new ej((() => kk.current.getBoundingClientRect()), (kk => {
            var Rk;
            "none" !== Yk.current && Wj(null !== (Rk = null === kk || void 0 === kk ? void 0 : kk.rect) && void 0 !== Rk ? Rk : null), (0, gj.jb)().setGameView(kk)
          }), (() => performance.now()));
          Qk.current = Rk, Rk.sync();
          const rk = (0, gj.X)((() => {
            Rk.sync()
          }));
          return () => {
            rk(), mj.c.set({
              worldPanelHud: null
            }), Rk.stop(), Qk.current = null
          }
        }), [kk, jk]), (0, rk.useLayoutEffect)((() => {
          const kk = Qk.current;
          kk && (kk.sync(), Wj("none" === Rk ? null : kk.rect), mj.c.set({
            worldPanelHud: Rk
          }))
        }), [Rk, jk])
      }(Ck, "touch" === Gk ? "touchControls" : "none", jk), (0, rk.useEffect)((() => {
        jk || Bk()
      }), [jk, Bk]);
      const {
        picking: qk,
        setPicking: nk,
        hovered: Kk,
        slotHandlers: {
          onPointerDown: ak,
          ...pk
        }
      } = Qr((kk => {
        Yk.l.EA("CodeEditorInsertText", {
          text: `[${kk.join(", ")}]`,
          focus: !Ak
        }), (0, HR.i)() && wk("hidden")
      })), zk = function() {
        const {
          allowed: kk,
          movesFly: Rk
        } = (0, Uk.i)("freeCamera"), jk = (0, rk.useRef)(Rk), Yk = (0, rk.useRef)(Rk);
        return Yk.current !== Rk && (Yk.current = Rk, jk.current = Rk), (0, rk.useEffect)((() => () => {
          jk.current && wr(!1)
        }), []), {
          allowed: kk,
          on: Rk,
          toggle: () => {
            jk.current = !Rk, wr(!Rk)
          }
        }
      }(), Fk = (0, Lk.i)("hideCoordinates"), Zk = (0, Uk.i)("localPlayerAlive"), tk = !Zk || Ik;
      (0, rk.useEffect)((() => {
        Zk || Bk()
      }), [Zk, Bk]), (0, rk.useEffect)((() => {
        !tk && Tk && jk || nk(!1)
      }), [tk, Tk, jk, nk]);
      const Xk = zk.on ? Dk.j : Dk.d,
        Jk = qk ? Dk.j : Dk.d;
      return (0, xk.jsxs)("div", {
        className: "WorldPanel",
        children: [(0, xk.jsxs)("div", {
          className: "WorldPanelHeader",
          "data-panel-drag": !0,
          children: [(0, xk.jsx)("span", {
            className: "WorldPanelTitle",
            children: yk("codeEditorWorld:title")
          }), "touch" === Gk && !dk && (0, xk.jsx)(Dk.d, {
            className: "WorldPanelButton",
            onClick: Bk,
            children: yk("codeEditorWorld:backToCode")
          }), !tk && zk.allowed && !Ak && (0, xk.jsx)(Hj.c, {
            tooltipInner: yk("codeEditorWorld:freeCameraTooltip"),
            hoverOnly: !0,
            children: (0, xk.jsx)(Xk, {
              className: "WorldPanelButton",
              ariaPressed: zk.on,
              ariaLabel: yk("codeEditorWorld:freeCamera"),
              onClick: zk.toggle,
              children: (0, xk.jsx)(Hk.e, {
                name: "video"
              })
            })
          }), !tk && Tk && (0, xk.jsx)(Hj.c, {
            tooltipInner: yk("codeEditorWorld:pickTooltip"),
            hoverOnly: !0,
            children: (0, xk.jsxs)(Jk, {
              className: "WorldPanelButton",
              ariaPressed: qk,
              onClick: () => {
                Bk(), nk(!qk)
              },
              children: [(0, xk.jsx)(Hk.e, {
                name: "crosshairs"
              }), yk("codeEditorWorld:pick")]
            })
          })]
        }), !Fk && (0, xk.jsx)(Rr, {
          freeCamera: zk.on,
          picking: qk,
          hovered: Kk
        }), (0, xk.jsxs)("div", {
          ref: Ck,
          className: lk()("WorldPanelSlot", {
            TouchControl: "touch" === Gk,
            Picking: qk
          }),
          onPointerDown: kk => {
            0 !== kk.button || tk || qk || bk(kk.pointerType), ak(kk)
          },
          ...pk,
          children: [!tk && !qk && (0, xk.jsx)("div", {
            className: "WorldPanelCrosshair",
            children: "+"
          }), !tk && "touch" !== Gk && (0, xk.jsxs)("div", {
            className: "WorldPanelHint",
            children: [qk && yk(Ak ? "codeEditorWorld:tapToPick" : "codeEditorWorld:clickToPick"), !qk && "none" === Gk && !zk.on && yk(Ak ? "codeEditorWorld:tapToPlay" : "codeEditorWorld:clickToPlay"), !qk && "none" === Gk && zk.on && yk("codeEditorWorld:clickToFly"), "mouse" === Gk && (0, xk.jsxs)(xk.Fragment, {
              children: [(0, xk.jsx)(hj.e, {
                noaAction: "OpenLobbyLeaderboard"
              }), yk("codeEditorWorld:backToCode")]
            })]
          }), tk && (0, xk.jsxs)("div", {
            className: "WorldPanelWaiting",
            children: [(0, xk.jsx)("span", {
              children: yk(Zk ? "codeEditorWorld:gameWaiting" : "codeEditorWorld:died")
            }), (0, xk.jsx)(Dk.d, {
              onClick: Lj.k,
              children: yk("codeEditorWorld:toGame")
            })]
          })]
        })]
      })
    }
    var cr = jk(5055),
      yr = jk(4844),
      Ur = jk(42494),
      Ar = jk(42499);

    function Cr(kk) {
      return "notStarted" === kk.verdict || "failed" === kk.verdict || "notRun" === kk.verdict
    }

    function Er(kk, Rk) {
      return "pending" === Rk.verdict ? kk("codeEditorConsole:blockRunPending", {
        n: Rk.id
      }) : "failed" === Rk.verdict ? kk("codeEditorConsole:blockRunFailed", {
        n: Rk.id
      }) : "notRun" === Rk.verdict ? void 0 === Rk.reason ? kk("codeEditorConsole:blockRunNotRun", {
        n: Rk.id
      }) : kk("codeEditorConsole:blockRunNotRunBecause", {
        n: Rk.id,
        reason: Rk.reason
      }) : kk("codeEditorConsole:blockRunRan", {
        n: Rk.id
      })
    }

    function Gr(kk, Rk) {
      return "pending" === Rk.verdict ? kk("codeEditorConsole:runPending", {
        n: Rk.id
      }) : Cr(Rk) ? kk("failed" === Rk.verdict ? "codeEditorConsole:runFailed" : "codeEditorConsole:runNotStarted", {
        n: Rk.id
      }) : "unchanged" === Rk.verdict ? kk("codeEditorConsole:runUnchanged", {
        n: Rk.id
      }) : Rk.callbacks.length > 0 ? kk("codeEditorConsole:runRunning", {
        n: Rk.id,
        callbacks: Rk.callbacks.join(", ")
      }) : kk("codeEditorConsole:runRunningNoCallbacks", {
        n: Rk.id
      })
    }
    const Lr = (0, rk.memo)((function(kk) {
      let {
        entry: Rk,
        goToLine: jk
      } = kk;
      const {
        t: Yk
      } = (0, Sk.D)(), [Qk, wk] = (0, rk.useState)(!1), Tk = (0, dR.m)(Rk.kind), {
        location: ck
      } = Rk;
      return (0, xk.jsxs)("div", {
        className: lk()("ConsoleRow", {
          ConsoleRowError: Tk,
          ConsoleRowNotice: "notice" === Rk.kind,
          ConsoleRowResult: "result" === Rk.kind
        }),
        children: [(0, xk.jsxs)("div", {
          className: "ConsoleRowMain",
          children: [void 0 !== Rk.callback && (0, xk.jsx)("span", {
            className: "ConsoleRowCallback",
            children: Rk.callback
          }), (0, xk.jsx)("span", {
            className: "ConsoleRowText",
            children: Tk ? (0, Ur.c)(Rk.text, void 0, void 0 === Rk.callback).text : Rk.text
          }), Rk.count > 1 && (0, xk.jsxs)("span", {
            className: "ConsoleRowCount",
            "aria-label": Yk("codeEditorConsole:repeats", {
              count: Rk.count
            }),
            children: ["\xd7", Rk.count]
          }), ck && (0, xk.jsx)("button", {
            type: "button",
            className: "ConsoleRowLine",
            "aria-label": Rk.codeBlock ? Yk("codeEditorConsole:goToBlockLine", {
              line: ck.line
            }) : Yk("codeEditorConsole:goToLine", {
              path: ck.path,
              line: ck.line
            }),
            onClick: () => {
              jk(ck)
            },
            children: Rk.codeBlock ? Yk("codeEditorConsole:blockLine", {
              line: ck.line
            }) : `${ck.path}:${ck.line}`
          }), Tk && (0, xk.jsx)("button", {
            type: "button",
            className: "ConsoleRowDetails",
            "aria-expanded": Qk,
            onClick: () => {
              wk(!Qk)
            },
            children: Yk(Qk ? "codeEditorConsole:hideDetails" : "codeEditorConsole:showDetails")
          })]
        }), Qk && (0, xk.jsx)("pre", {
          className: "ConsoleRowRaw",
          children: Rk.text
        })]
      })
    }));

    function Dr(kk) {
      var Rk;
      let {
        state: jk,
        filter: Yk,
        codeBlock: Qk,
        goToLine: wk
      } = kk;
      const {
        t: Tk
      } = (0, Sk.D)(), ck = (0, rk.useRef)(null), yk = (0, rk.useRef)(!0), Uk = (0, rk.useRef)(0);
      (0, rk.useLayoutEffect)((() => {
        const kk = ck.current;
        yk.current && (kk.scrollTop = kk.scrollHeight)
      }), [jk.entries, jk.runs, Yk]), (0, rk.useEffect)((() => {
        const kk = ck.current,
          Rk = new ResizeObserver((() => {
            yk.current && (kk.scrollTop = kk.scrollHeight)
          }));
        return Rk.observe(kk), () => {
          Rk.disconnect()
        }
      }), []);
      const Ak = new Map;
      for (const rk of jk.entries) {
        if (!(0, Ar.e)(rk, Yk)) continue;
        const kk = Ak.get(rk.runId);
        kk ? kk.push(rk) : Ak.set(rk.runId, [rk])
      }
      const Ck = kk => (0, xk.jsx)(Lr, {
        entry: kk,
        goToLine: wk
      }, kk.id);
      return (0, xk.jsx)("div", {
        className: "ConsoleListView",
        children: (0, xk.jsxs)("div", {
          ref: ck,
          className: "ConsoleList",
          onScroll: kk => {
            const Rk = kk.currentTarget,
              jk = Rk.scrollTop < Uk.current;
            Uk.current = Rk.scrollTop, yk.current = Rk.scrollHeight - Rk.scrollTop - Rk.clientHeight < 8 || yk.current && !jk
          },
          children: [(null !== (Rk = Ak.get(0)) && void 0 !== Rk ? Rk : []).map(Ck), jk.runs.map((kk => {
            var Rk;
            return (0, xk.jsxs)(rk.Fragment, {
              children: [(0, xk.jsx)("div", {
                className: lk()("ConsoleRunDivider", {
                  ConsoleRunFailed: Cr(kk)
                }),
                children: Qk ? Er(Tk, kk) : Gr(Tk, kk)
              }), (null !== (Rk = Ak.get(kk.id)) && void 0 !== Rk ? Rk : []).map(Ck)]
            }, kk.id)
          }))]
        })
      })
    }

    function br(kk) {
      let {
        store: Rk,
        codeBlock: jk,
        run: Yk,
        goToLine: Qk
      } = kk;
      const {
        t: wk
      } = (0, Sk.D)(), Tk = (0, yr.b)(Rk), [ck, yk] = (0, rk.useState)("all"), Uk = 0 === Tk.entries.length && 0 === Tk.runs.length;
      return (0, xk.jsxs)("div", {
        className: "CodeEditorConsolePanel",
        "data-replay-redact": !0,
        children: [(0, xk.jsxs)("div", {
          className: "CodeEditorConsoleHeader",
          "data-panel-drag": !0,
          children: [(0, xk.jsx)("span", {
            className: "CodeEditorConsoleTitle",
            children: wk("codeEditorConsole:title")
          }), Yk && (0, xk.jsx)(Hj.c, {
            tooltipInner: wk(jk ? "codeEditorConsole:blockRunTooltip" : "codeEditorConsole:runTooltip"),
            hoverOnly: !0,
            children: (0, xk.jsxs)(Dk.j, {
              className: "CodeEditorConsoleButton",
              onClick: Yk,
              children: [(0, xk.jsx)(Hk.e, {
                name: "play"
              }), wk("codeEditorConsole:run")]
            })
          }), (0, xk.jsx)(Hj.c, {
            tooltipInner: wk("codeEditorConsole:clearTooltip"),
            hoverOnly: !0,
            children: (0, xk.jsx)(Dk.d, {
              className: "CodeEditorConsoleButton",
              ariaLabel: wk("codeEditorConsole:clear"),
              onClick: () => {
                Rk.clear()
              },
              children: (0, xk.jsx)(Hk.e, {
                name: "trash-can"
              })
            })
          })]
        }), (0, xk.jsx)("div", {
          className: "CodeEditorConsoleFilters",
          children: (0, xk.jsx)(cr.c, {
            options: [{
              value: "all",
              label: wk("codeEditorConsole:filterAll")
            }, {
              value: "errors",
              label: wk("codeEditorConsole:filterErrors")
            }, {
              value: "logs",
              label: wk("codeEditorConsole:filterLogs")
            }],
            value: ck,
            onChange: yk,
            ariaLabel: wk("codeEditorConsole:filterLabel"),
            keepsFocus: !0
          })
        }), Uk && (0, xk.jsx)("div", {
          className: "CodeEditorConsoleEmpty",
          children: wk(Yk ? jk ? "codeEditorConsole:blockEmpty" : "codeEditorConsole:empty" : "codeEditorConsole:emptyViewOnly")
        }), !Uk && (0, xk.jsx)(Dr, {
          state: Tk,
          filter: ck,
          codeBlock: jk,
          goToLine: Qk
        })]
      })
    }
    var Br = jk(42504);

    function Ir(kk) {
      let {
        store: Rk,
        codeBlock: jk,
        run: Yk,
        goToLine: Qk
      } = kk;
      const [wk, Tk] = (0, aR.y)(aR.j), ck = null !== Rk && wk, yk = (0, rk.useCallback)((() => {
        Tk(!0), gR("console")
      }), [Tk]), Uk = (0, rk.useCallback)((() => {
        Tk(!1)
      }), [Tk]), Ak = (0, rk.useCallback)((() => {
        wk ? Uk() : yk()
      }), [wk, Uk, yk]);
      (0, rk.useEffect)((() => {
        if (null !== Rk) return function(kk, Rk, jk) {
          var rk, Yk;
          if (!Rk) {
            let kk = 0;
            return Br.f.subscribeErrors((Rk => {
              let {
                mine: rk,
                runId: Yk
              } = Rk;
              rk && Yk !== kk && !(0, HR.i)() && (kk = Yk, jk())
            }))
          }
          let Qk = null !== (rk = null === (Yk = kk.getState().runs.at(-1)) || void 0 === Yk ? void 0 : Yk.id) && void 0 !== rk ? rk : 0;
          return kk.subscribe((() => {
            const Rk = kk.getState().runs.at(-1);
            "failed" !== (null === Rk || void 0 === Rk ? void 0 : Rk.verdict) || Rk.id === Qk || (0, HR.i)() || (Qk = Rk.id, jk())
          }))
        }(Rk, jk, yk)
      }), [Rk, jk, yk]);
      const Ck = (0, rk.useCallback)((kk => {
        let {
          path: Rk,
          line: jk,
          column: rk
        } = kk;
        Qk(Rk, jk, void 0 === rk ? void 0 : rk - 1)
      }), [Qk]);
      return {
        shown: ck,
        toggle: Ak,
        close: Uk,
        render: () => Rk && (0, xk.jsx)(br, {
          store: Rk,
          codeBlock: jk,
          run: Yk,
          goToLine: Ck
        })
      }
    }
    var dr = jk(5561),
      lr = jk(3414),
      Sr = jk(42520),
      qr = jk(42513),
      nr = jk(42516);

    function Kr(kk) {
      return kk.join(",")
    }
    const ar = {
      entries: [],
      runs: [],
      activity: null
    };
    class pr {
      constructor() {
        this.state = ar, this.nextRunId = 1, this.merger = new qr.b, this.listeners = new Set, this.getState = () => this.state, this.subscribe = kk => (this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }), this.clear = () => {
          this.merger.forgetRepeats();
          const kk = this.state.runs.at(-1);
          this.setState({
            ...this.state,
            entries: [],
            runs: this.state.runs.filter((Rk => Rk === kk || (0, Ar.f)(Rk)))
          })
        }
      }
      startRun(kk) {
        this.merger.forgetRepeats();
        const Rk = {
            id: this.nextRunId++,
            startedAt: kk,
            verdict: "pending",
            callbacks: [],
            mine: !0
          },
          jk = [...this.state.runs, Rk],
          rk = jk.length > 50 ? jk[0].id : null;
        return this.setState({
          ...this.state,
          runs: null === rk ? jk : jk.slice(1),
          entries: null === rk ? this.state.entries : this.state.entries.filter((kk => kk.runId > rk))
        }), Rk
      }
      settle(kk, Rk) {
        const jk = this.state.runs.find((Rk => {
          let {
            id: jk
          } = Rk;
          return jk === kk
        }));
        jk && (0, Ar.f)(jk) && this.setState({
          ...this.state,
          runs: this.state.runs.map((kk => kk === jk ? {
            ...kk,
            ...Rk
          } : kk))
        })
      }
      addLine(kk, Rk, jk) {
        var rk, Yk, Qk;
        const wk = null === (rk = Rk.codeBlock) || void 0 === rk ? void 0 : rk.line,
          Tk = void 0 === wk ? Rk : {
            ...Rk,
            location: {
              path: Sr.c,
              line: wk
            }
          },
          ck = null !== (Yk = null === (Qk = this.state.runs.at(-1)) || void 0 === Qk ? void 0 : Qk.id) && void 0 !== Yk ? Yk : 0,
          {
            entries: yk,
            runs: Uk
          } = this.merger.add(this.state.entries, this.state.runs, Tk, kk, ck, jk);
        this.setState({
          ...this.state,
          entries: yk,
          runs: Uk
        })
      }
      setState(kk) {
        this.state = kk;
        for (const Rk of this.listeners) Rk()
      }
    }
    const zr = new class {
      constructor(kk) {
        this.deps = kk, this.blocks = new Map, this.leaveArmed = !1, kk.source.subscribeChat((kk => {
          this.addLine(kk)
        })), kk.source.subscribeRuns((kk => {
          this.settleRun(kk)
        }))
      }
      forBlock(kk) {
        return this.blockAt(kk)
      }
      startRun(kk) {
        const Rk = this.blockAt(kk),
          jk = Rk.startRun(this.deps.now());
        return this.deps.setTimeout((() => {
          Rk.settle(jk.id, {
            verdict: "notRun"
          })
        }), Br.c), jk.id
      }
      blockAt(kk) {
        this.armLeave();
        const Rk = Kr(kk);
        let jk = this.blocks.get(Rk);
        return jk || (jk = new pr, this.blocks.set(Rk, jk)), jk
      }
      armLeave() {
        this.leaveArmed || (this.leaveArmed = !0, this.deps.onNextLeave((() => {
          this.leaveArmed = !1, this.blocks.clear()
        })))
      }
      settleRun(kk) {
        var Rk;
        null === (Rk = this.blocks.get(Kr(kk.pos))) || void 0 === Rk || Rk.settle(kk.runId, {
          verdict: kk.verdict,
          ..."notRun" === kk.verdict && null !== kk.reason ? {
            reason: kk.reason
          } : {}
        })
      }
      addLine(kk) {
        let {
          content: Rk,
          worldCodeOutput: jk
        } = kk;
        var rk;
        null !== jk && void 0 !== jk && jk.codeBlock && (null === (rk = this.blocks.get(Kr(jk.codeBlock.pos))) || void 0 === rk || rk.addLine((0, dr.d)(Rk), jk, this.deps.now()))
      }
    }({
      source: new nr.b,
      onNextLeave: lr.b,
      now: Date.now,
      setTimeout: (kk, Rk) => {
        window.setTimeout(kk, Rk)
      }
    });

    function Fr(kk) {
      let {
        uA: Rk,
        setWorld: jk,
        toggleWorld: rk,
        aiShown: Yk,
        closeAi: Qk
      } = kk;
      const {
        t: wk
      } = (0, Sk.D)(), Tk = Yk ? "ai" : "hidden" !== Rk ? "world" : "code", ck = [{
        value: "code",
        label: wk("codeEditorWorld:codePane")
      }, {
        value: "world",
        label: wk("codeEditorWorld:title")
      }];
      Yk && ck.push({
        value: "ai",
        label: wk("codeEditorWorld:aiPane")
      });
      return (0, xk.jsx)("div", {
        className: "CodeEditorPaneSwitch",
        children: (0, xk.jsx)(cr.c, {
          options: ck,
          value: Tk,
          onChange: kk => {
            "world" !== kk ? (Yk && Qk(), jk("hidden")) : "hidden" === Rk ? rk() : Qk()
          },
          ariaLabel: wk("codeEditorWorld:panes"),
          keepsFocus: !0
        })
      })
    }
    var Hr = jk(1618),
      Zr = jk(2901);

    function or(kk) {
      let {
        forceOpen: Rk,
        children: jk
      } = kk;
      const {
        t: Yk
      } = (0, Sk.D)(), [Qk, wk] = (0, rk.useState)(!1), Tk = Qk || Rk, ck = (0, rk.useRef)(null), yk = (0, rk.useRef)(null), Uk = (0, rk.useCallback)((() => {
        wk(!1)
      }), []);
      return (0, Zr.e)(ck, Uk), bj(Qk, Uk), (0, Hr.y)("popup", yk, Uk, Tk), (0, xk.jsxs)("div", {
        ref: ck,
        className: "CodeEditorWindowsMenu",
        children: [(0, xk.jsx)(Hj.c, {
          tooltipInner: Yk("codeEditorPanels:windowsTooltip"),
          placement: "top",
          hideTooltip: Tk,
          children: (0, xk.jsxs)(Dk.F, {
            className: "CodeEditorButton",
            ariaExpanded: Tk,
            onClick: () => {
              wk(!Qk)
            },
            children: [Yk("codeEditorPanels:windows"), (0, xk.jsx)(Hk.e, {
              name: "caret-up",
              className: "CodeEditorWindowsCaret"
            })]
          })
        }), Tk && (0, xk.jsx)(Ek.b, {
          level: 3,
          surface: "raised",
          ref: yk,
          className: "CodeEditorWindowsList",
          children: jk
        })]
      })
    }
    const tr = (0, rk.forwardRef)((function(kk, Rk) {
      let {
        id: jk,
        shown: rk,
        toggle: Yk,
        className: Qk
      } = kk;
      const {
        t: wk
      } = (0, Sk.D)();
      return (0, xk.jsxs)("label", {
        ref: Rk,
        className: lk()("CodeEditorWindowEntry", Qk),
        "data-pad-focusable": !0,
        children: [(0, xk.jsx)(Hk.e, {
          name: tR[jk]
        }), (0, xk.jsx)("span", {
          className: "CodeEditorWindowName",
          children: wk(oR[jk])
        }), (0, xk.jsx)(qR.c, {
          checked: rk,
          onChange: Yk
        })]
      })
    }));
    var Xr = jk(38991),
      xr = jk(6530),
      Jr = jk(1386),
      Nr = jk(1397),
      vr = jk(38891),
      fr = jk(38885);
    const ir = {
        request: Oj.c,
        wanted: () => (0, Nr.g)(Jr.g.stack())
      },
      Vr = {
        request: Oj.f,
        wanted: () => null !== Jr.g.topDialog()
      };
    var sr = jk(1949),
      ur = jk(2378);

    function Pr() {
      return (0, sr.q)({
        byPlayer: !0
      }), !0
    }

    function mr(kk, Rk) {
      const jk = (0, rk.useRef)(Rk);
      jk.current = Rk, (0, rk.useEffect)((() => {
        if (!kk) return;
        const Rk = kk => {
          (0, Dj.isTextEntry)(kk.target) && !(0, ur.b)(kk) && (0, Bk.u)(kk.code) && (kk.stopPropagation(), kk.preventDefault(), function(kk) {
            const Rk = jk => {
              jk.code === kk && ("keyup" === jk.type ? (window.removeEventListener("keydown", Rk, !0), window.removeEventListener("keyup", Rk, !0)) : jk.repeat && jk.stopPropagation())
            };
            window.addEventListener("keydown", Rk, !0), window.addEventListener("keyup", Rk, !0)
          }(kk.code), jk.current())
        };
        window.addEventListener("keydown", Rk, !0);
        const rk = (0, Lj.e)(Pr);
        return () => {
          window.removeEventListener("keydown", Rk, !0), rk()
        }
      }), [kk])
    }
    var hr = jk(42527),
      gr = jk(1995),
      er = jk(4302);
    const Wr = (0, rk.lazy)((() => Promise.all([jk.e(373), jk.e(370), jk.e(372), jk.e(369), jk.e(123), jk.e(371), jk.e(140), jk.e(167), jk.e(368)]).then((() => jk(55285))))),
      Or = (0, rk.lazy)((() => Promise.all([jk.e(118), jk.e(120), jk.e(121), jk.e(119), jk.e(375)]).then((() => jk(55466))))),
      Mr = (0, rk.lazy)((() => Promise.all([jk.e(373), jk.e(372), jk.e(123), jk.e(120), jk.e(121), jk.e(119), jk.e(371), jk.e(140), jk.e(131)]).then((() => jk(55468)))));

    function kY(kk) {
      return Tk.gameBridge.query("worldCodeAiChunk", kk)
    }

    function RY() {
      return Tk.gameBridge.query("worldCodeAiGameState", null)
    }

    function jY(kk) {
      const {
        gsUrl: Rk,
        gameNameWithVariation: jk,
        lobbyName: rk
      } = yR();
      return (0, Ck.postJsonWithMetricsCookiesAndJsonResponse)(`${Rk}/code/get-lobby-code`, Ak.Pc["get-lobby-code"].toBuffer({
        gameNameWithVariation: jk,
        lobbyName: rk,
        path: kk
      }), {
        retries: 1
      })
    }

    function rY(kk) {
      void 0 !== kk && (0, gr.reportAnalyticsClick)({
        id: "code_editor.open",
        value: kk
      })
    }
    let YY = !1;
    const QY = [],
      wY = {
        message: "You do not have permission to view the code.",
        type: "warning"
      },
      TY = (0, rk.memo)((function(kk) {
        var Rk, jk, dk, Xk;
        let {
          show: fk,
          onOpen: Vk,
          onClose: sk,
          isLobbyCode: mk
        } = kk;
        const hk = (0, rk.useRef)(""),
          [gk, ek] = (0, rk.useState)(null),
          Wk = (0, rk.useRef)(mk),
          [RR, jR] = (0, rk.useState)({
            message: null,
            type: null
          }),
          [rR, YR] = (0, rk.useState)(""),
          QR = RR.message ? RR : {
            message: rR,
            type: "warning"
          },
          [wR, cR] = (0, rk.useState)(!0),
          [AR, CR] = (0, aR.y)(aR.o),
          [ER, GR] = (0, aR.y)(aR.e),
          [LR, dR] = (0, rk.useState)(!1),
          [lR, SR] = (0, rk.useState)(!1),
          qR = (0, rk.useRef)(null),
          nR = (0, rk.useRef)(!1);
        (0, rk.useEffect)((() => {
          var kk;
          lR && nR.current && (nR.current = !1, null === (kk = qR.current) || void 0 === kk || kk.focus())
        }), [lR]);
        const KR = (0, Xr.d)(),
          pR = (0, rk.useRef)(null),
          zR = (0, rk.useRef)(null);
        (0, rk.useEffect)((() => {
          fk && (pR.current = null)
        }), [fk]);
        const {
          worldPanelHud: FR
        } = (0, mj.p)(["worldPanelHud"]), oR = (0, Jr.l)(), tR = kk => {
          !fk || "lA" === kk && mk || (pR.current = kk, yj.current = !0)
        };
        (0, Qk.e)("OpenReportMenu", (() => {
          tR("lA")
        })), (0, Qk.e)("OpenStoreFromCodeEditor", (() => {
          tR("store")
        })), (0, rk.useEffect)((() => {
          const kk = pR.current,
            Rk = (0, Nr.o)(oR);
          null === kk || "lA" === kk && ("makeReport" === Rk || "makeDiscordReport" === Rk) || "store" === kk && oR.some((kk => "page" === kk.kind)) || (pR.current = null, oR.every((kk => "pause" === kk.kind)) ? mk ? (zR.current = Oj.current, Yk.l.EA("EditLobbyCode", {
            pos: gk
          })) : Yk.l.EA("EditCodeBlock", {
            pos: gk,
            canChangePos: Wk.current
          }) : (0, oj.B)())
        }), [oR, mk, gk]), (0, rk.useEffect)((() => {
          if (fk) return () => {
            zR.current = null
          }
        }), [fk]);
        const [XR, xR] = function() {
          const [kk, Rk] = (0, rk.useState)(YY);
          return (0, Qk.e)("CodeEditorAiHelperShown", (kk => {
            Rk(kk)
          })), [kk, (0, rk.useCallback)((kk => {
            YY = kk, Yk.l.EA("CodeEditorAiHelperShown", kk)
          }), [])]
        }(), [JR, NR] = (0, rk.useState)(null), [vR, fR] = (0, rk.useState)([]), [iR, VR] = (0, rk.useState)(0), [sR, uR] = (0, rk.useState)(0), [PR, mR] = (0, rk.useState)(""), hR = (0, rk.useRef)(null), [eR, WR] = (0, rk.useState)(mk ? hr.d : null), OR = mk || null !== gk, MR = (0, Lk.i)("canEditCode"), kj = (0, Lk.i)("canUseDevCreativeItems"), Rj = (0, Zj.j)("welcome"), jj = (0, Zj.j)("docsOverview"), rj = jj ? "docsOverview" : "welcome", Yj = null !== jj && void 0 !== jj ? jj : Rj, Qj = !!MR && ("docsButton" === Yj || "hideDocsButton" === Yj), wj = (0, Zj.j)("aiHelperOverview"), Tj = wj ? "aiHelperOverview" : "welcome", cj = null !== wj && void 0 !== wj ? wj : Rj, yj = (0, rk.useRef)(!1), Uj = (0, rk.useRef)(!1), Aj = (0, rk.useRef)(null), [Cj, Ej] = (0, rk.useState)(""), [Gj, Dj] = (0, rk.useState)(!1), [bj, Bj] = (0, rk.useState)(null), Ij = (0, Uk.i)("connectedGame"), dj = mk && MR && "classic" === Ij.gameNameWithVariation && !(0, qk.F)(Ij.lobbyName), [lj, nj] = (0, rk.useState)(null), [Kj, aj] = (0, rk.useState)({
          [nk.g]: ""
        }), [pj, zj] = (0, rk.useState)(void 0), Xj = `${Ij.gameNameWithVariation}/${Ij.lobbyName}`;
        (0, rk.useEffect)((() => {
          zj(void 0)
        }), [Xj]);
        const [xj, Jj] = (0, rk.useState)({
          assets: {},
          revision: 0
        }), Nj = (0, rk.useRef)(xj), fj = (0, rk.useCallback)((kk => {
          var Rk;
          kk.revision < Nj.current.revision || (Nj.current = kk, Jj(kk), YR(kk.startupError ? `Schematics could not load: ${kk.startupError}` : ""), null === (Rk = Ar.current) || void 0 === Rk || Rk.onLobbyFilesChanged({
            ...rr.current,
            ...(0, ik.j)(kk.assets)
          }))
        }), []), [ij, Vj] = (0, rk.useState)(nk.g), [sj, uj] = (0, rk.useState)(null), [hj, gj] = (0, rk.useState)(null), ej = (0, rk.useRef)(!1), Wj = (0, rk.useRef)(null), Oj = (0, rk.useRef)(ij);
        Oj.current = ij;
        const Mj = (0, rk.useRef)(sj);
        Mj.current = sj;
        const kr = sj ? null : bj,
          Rr = kr && !kr.engineLocked ? kr.worldCodeEngine : null,
          jr = (0, rk.useRef)(hj);
        jr.current = hj;
        const rr = (0, rk.useRef)(Kj);
        rr.current = Kj;
        const Yr = (0, rk.useRef)(null),
          Qr = (0, rk.useRef)(null),
          [wr, cr] = (0, rk.useState)(!1),
          yr = (0, Mk.q)(),
          Ur = (0, rk.useRef)([]),
          Ar = (0, rk.useRef)(null),
          Cr = (0, rk.useRef)(null),
          Er = (0, rk.useRef)(null);

        function Gr(kk) {
          jR(kk), clearTimeout(Aj.current), Aj.current = setTimeout((() => {
            jR({
              message: null,
              type: null
            })
          }), 3e3)
        }
        const Lr = (0, rk.useCallback)((function() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            ej.current && Wj.current && (Tk.gameBridge.send("sendCodeCollab", {
              HY: Kk.e.Leave,
              ZY: (0, Kk.u)(Wj.current),
              dT: !!kk || null
            }), ej.current = !1, Wj.current = null), nj(null)
          }), []),
          Dr = (0, rk.useCallback)((kk => {
            const Rk = {
              kind: "lobby",
              path: kk
            };
            Wj.current = Rk, Vj(kk), hk.current = "", Tk.gameBridge.send("sendCodeCollab", {
              HY: Kk.e.Join,
              ZY: (0, Kk.u)(Rk)
            }), ej.current = !0
          }), []),
          br = (0, rk.useCallback)((kk => {
            var Rk;
            const jk = null === (Rk = Cr.current) || void 0 === Rk ? void 0 : Rk.collabState;
            return jk && "lobby" === jk.docKey.kind && jk.docKey.path === kk && Oj.current === kk ? Promise.resolve({
              doc: jk.doc,
              version: jk.version,
              clientID: jk.clientID,
              docKey: jk.docKey,
              httpConfig: jk.httpConfig
            }) : new Promise(((Rk, jk) => {
              const rk = setTimeout((() => {
                  Ur.current = Ur.current.filter((kk => kk !== Yk)), jk(new Error(`Timed out joining ${kk}`))
                }), 15e3),
                Yk = jk => {
                  "lobby" === jk.docKey.kind && jk.docKey.path === kk && (clearTimeout(rk), Ur.current = Ur.current.filter((kk => kk !== Yk)), Rk(jk))
                };
              Ur.current.push(Yk), Oj.current !== kk ? (Lr(!0), Dr(kk)) : ej.current || Dr(kk)
            }))
          }), [Dr, Lr]),
          dr = (0, rk.useCallback)((async function(kk, Rk) {
            let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1e4;
            const rk = Date.now();
            let Yk = kk in rr.current;
            for (; Yk !== Rk;) {
              if (Date.now() - rk > jk) throw new Error(`Timed out waiting for lobby path ${kk} present=${Rk}`);
              await (0, kR.F)(50), Yk = kk in rr.current
            }
          }), []),
          lr = (0, rk.useCallback)((kk => {
            const Rk = rr.current,
              jk = nk.g in Rk && nk.k in Rk;
            if (!(0, ak.i)(kk) || jk) {
              if (Oj.current === kk) {
                var rk;
                const Yk = jk && (0, ak.i)(kk) ? kk === nk.g ? nk.k : nk.g : null !== (rk = (0, ak.e)(Rk)) && void 0 !== rk ? rk : nk.g;
                Qr.current = {
                  fromPath: kk,
                  toPath: Yk
                }, Vj(Yk)
              }
              Tk.gameBridge.send("sendCodeCollab", {
                HY: Kk.e.DeleteFile,
                ZY: (0, Kk.u)({
                  kind: "lobby",
                  path: Oj.current
                }),
                lT: kk
              })
            }
          }), []),
          qr = (0, rk.useCallback)((kk => {
            zR.current = null, uj(null), gj(null), !mk || kk === Oj.current && ej.current || (Lr(!0), Dr(kk))
          }), [mk, Lr, Dr]),
          nr = (0, rk.useCallback)(((kk, Rk) => {
            const jk = vk.h[kk],
              rk = jk && Rk in jk.files ? Rk : "index.ts";
            if (kk !== Mj.current || rk !== jr.current) {
              var Yk;
              if (kk !== Mj.current) null === (Yk = Ar.current) || void 0 === Yk || Yk.stopContinuousSync(), Lr(!0);
              uj(kk), gj(rk)
            }
          }), [Lr]),
          Kr = (0, rk.useCallback)((kk => {
            var Rk;
            const jk = Oj.current,
              rk = rr.current[jk],
              Yk = ej.current && !Mj.current && jk in kk && void 0 !== rk ? {
                ...kk,
                [jk]: rk
              } : kk;
            aj(Yk);
            const Qk = Yr.current;
            if (Qk && Qk in kk) Yr.current = null, Qk !== Oj.current && qr(Qk);
            else if (!(Oj.current in kk) && ej.current && !Mj.current) {
              var wk;
              qr(null !== (wk = (0, ak.e)(kk)) && void 0 !== wk ? wk : nk.g)
            }
            null === (Rk = Ar.current) || void 0 === Rk || Rk.onLobbyFilesChanged({
              ...Yk,
              ...(0, ik.j)(Nj.current.assets)
            })
          }), [qr]),
          ar = (0, rk.useCallback)((() => jY(Oj.current).then((async kk => {
            if (!ej.current || !kk.files) return null;
            Kr(kk.files);
            const Rk = await UR({
              action: "state"
            });
            return fj(Rk), {
              ...kk.files,
              ...(0, ik.j)(Rk.assets)
            }
          })).catch((kk => (console.error("[CodeCollab] Failed to fetch lobby files via HTTP", kk), Gr({
            message: "Could not refresh the file list",
            type: "warning"
          }), null)))), [Kr, fj]),
          pr = () => {
            sk()
          },
          Hr = fk && (0, er.k)(oR);
        mr(Hr, pr), (0, rk.useEffect)((() => {
          if (YR(""), !fk || !mk) return;
          let kk = !1;
          return Nj.current = {
            assets: {},
            revision: 0
          }, Jj(Nj.current), UR({
            action: "state"
          }).then((Rk => {
            kk || fj(Rk)
          })).catch((Rk => {
            console.error("Could not load project schematics", Rk), kk || YR("Could not load schematics. Reopen the Code Editor to retry.")
          })), () => {
            kk = !0
          }
        }), [fk, mk, fj]);
        const Zr = (0, rk.useCallback)((function() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            Wj.current && ("lobby" === Wj.current.kind && Br.f.startRun(), Tk.gameBridge.send("sendCodeCollab", {
              HY: Kk.e.Submit,
              ZY: (0, Kk.u)(Wj.current),
              ...kk ? {
                xY: "keepOpen"
              } : {}
            }))
          }), []),
          sr = function() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
            "exportButton" === Rj && ((0, oj.f)("exportButton"), yj.current = !0), (0, ck.i)(kk), Uj.current = !0, pr()
          },
          ur = (0, rk.useCallback)((() => {
            if (!Wj.current || "lobby" !== Wj.current.kind) return;
            const kk = Cj.trim();
            (0, pk.x)(kk) ? (Tk.gameBridge.send("sendCodeCollab", {
              HY: Kk.e.ReloadAsVariation,
              ZY: (0, Kk.u)(Wj.current),
              xY: kk
            }), Dj(!1)) : Gr({
              message: "Variation must be 1-32 characters: A-Z, a-z, 0-9, _, -",
              type: "warning"
            })
          }), [Cj]),
          gr = (0, rk.useCallback)((kk => {
            Tk.gameBridge.send("sendCodeCollab", {
              HY: Kk.e.SetEngine,
              ZY: (0, Kk.u)({
                kind: "lobby",
                path: Oj.current
              }),
              xY: kk
            })
          }), []),
          TY = (0, rk.useCallback)((kk => {
            if (!Mj.current && MR && (Wk.current || mk)) {
              if (mk) {
                var Rk;
                const jk = (0, ak.r)(rr.current, Oj.current),
                  rk = (0, zk.p)(kk, jk);
                return hk.current = rk, aj((kk => ({
                  ...kk,
                  [Oj.current]: rk
                }))), void(null === (Rk = Ar.current) || void 0 === Rk || Rk.onDocTextChanged(Oj.current, rk))
              }
              hk.current = kk, mR(kk)
            }
          }), [MR, mk]);
        (0, Qk.e)("EditLobbyCode", (kk => {
          var Rk;
          let {
            pos: jk,
            source: rk
          } = kk;
          bk.featureFlags.canSeePlayerWrittenText && mk && (Lr(), ek(jk), hk.current = "", aj({
            [nk.g]: ""
          }), Bj(null), Vj(nk.g), uj(null), gj(null), Yr.current = null, Qr.current = null, null === (Rk = Ar.current) || void 0 === Rk || Rk.stopContinuousSync(), (0, Nr.h)(Jr.g.stack(), wk.r.WORLD_CODE) || Vk(), rY(rk), Dr(nk.g))
        })), (0, Qk.e)("EditCodeBlock", (kk => {
          let {
            pos: Rk,
            canChangePos: jk,
            source: rk
          } = kk;
          if (bk.featureFlags.canSeePlayerWrittenText && !mk)
            if (Lr(), null !== Rk && (Rk = [...Rk]), ek(Rk), Wk.current = jk, null !== Rk) {
              var Yk;
              hk.current = "", mR(""), Vk(), "codeEditor" === (null === (Yk = Jr.g.topDialog()) || void 0 === Yk ? void 0 : Yk.menu) && rY(rk);
              const kk = {
                  kind: "codeBlock",
                  pos: Rk
                },
                Qk = (0, Kk.u)(kk);
              hR.current !== Qk && (hR.current = Qk, fR([]), uR(iR)), WR((0, hr.b)(Qk, [Rk[0], Rk[1], Rk[2]], !!jk)), Wj.current = kk, Tk.gameBridge.send("sendCodeCollab", {
                HY: Kk.e.Join,
                ZY: (0, Kk.u)(kk)
              }), ej.current = !0
            } else fk && sk()
        })), (0, Qk.e)("codeCollabRejoin", (kk => {
          const Rk = Wj.current ? (0, Kk.u)(Wj.current) : null;
          Rk && kk.docKey === Rk && (hk.current = kk.doc, mk || mR(kk.doc), nj((Rk => Rk ? {
            ...Rk,
            doc: kk.doc,
            version: kk.version,
            clientID: (0, Nk.f)()
          } : Rk)))
        })), (0, Qk.e)("codeCollab", (kk => {
          var Rk;
          const jk = Wj.current ? (0, Kk.u)(Wj.current) : null;
          if (kk.type === Kk.g.LobbyFilesChanged && mk) {
            if ("string" !== typeof kk.files) return void ar();
            try {
              Kr(JSON.parse(kk.files))
            } catch (ck) {
              console.error("[CodeCollab] Failed to parse lobby files", ck), ar()
            }
            return
          }
          if (kk.type === Kk.g.EngineSettings && mk) return void Bj(bR(kk.engineSettings));
          const rk = kk.type === Kk.g.Joined ? (0, Kk.j)(kk.docKey) : null,
            Qk = mk && "lobby" === (null === (Rk = Wj.current) || void 0 === Rk ? void 0 : Rk.kind) && (0, ak.i)(Wj.current.path) && "lobby" === (null === rk || void 0 === rk ? void 0 : rk.kind) && (0, ak.i)(rk.path);
          if (!jk || kk.docKey === jk || Qk)
            if (kk.type !== Kk.g.ForceClose) {
              if (fk)
                if (kk.type === Kk.g.Joined) {
                  var wk;
                  const yk = JSON.parse(kk.peers),
                    Uk = kk.existingCursors ? JSON.parse(kk.existingCursors) : [],
                    Ek = (0, Nk.f)(),
                    Gk = yR(),
                    {
                      gsUrl: Lk,
                      gameNameWithVariation: Dk,
                      lobbyName: bk
                    } = Gk,
                    Bk = null !== (wk = (0, Kk.j)(kk.docKey)) && void 0 !== wk ? wk : Wj.current;
                  Bk && (Wj.current = Bk, "lobby" === Bk.kind && (Vj(Bk.path), Oj.current = Bk.path));
                  const Ik = Bk || (mk ? {
                    kind: "lobby",
                    path: Oj.current
                  } : {
                    kind: "codeBlock",
                    pos: gk
                  });

                  function dk(Rk) {
                    var jk, rk;
                    if (Rk.schematicId && zj(Rk.schematicId), !ej.current) return;
                    const Yk = null !== (jk = Rk.code) && void 0 !== jk ? jk : "",
                      Qk = null !== (rk = Rk.collabVersion) && void 0 !== rk ? rk : 0;
                    hk.current = Yk, mk || mR(Yk), mk && Rk.files ? aj(Rk.files) : mk && aj((kk => ({
                      ...kk,
                      [Oj.current]: Yk
                    })));
                    const wk = {
                      doc: Yk,
                      version: Qk,
                      clientID: Ek,
                      docKey: Ik,
                      peers: yk,
                      editorCount: kk.editorCount,
                      existingCursors: Uk,
                      httpConfig: Gk
                    };
                    if (nj(wk), "lobby" === Ik.kind) {
                      var Tk;
                      const kk = {
                        doc: Yk,
                        version: Qk,
                        clientID: Ek,
                        docKey: Ik,
                        httpConfig: Gk
                      };
                      for (const Rk of [...Ur.current]) Rk(kk);
                      null === (Tk = Ar.current) || void 0 === Tk || Tk.startWhenReady()
                    }
                    Rk.canSeeCode ? (clearTimeout(Aj.current), jR({
                      message: null,
                      type: null
                    })) : function(kk) {
                      clearTimeout(Aj.current), jR(kk)
                    }(wY);
                    const ck = zR.current;
                    zR.current = null, mk && ck && Rk.files && ck in Rk.files && ck !== Oj.current && qr(ck)
                  }
                  mk ? jY(Oj.current).then(dk).catch((kk => {
                    console.error("[CodeCollab] Failed to fetch lobby code via HTTP", kk), Lr()
                  })) : (0, Ck.postJsonWithMetricsCookiesAndJsonResponse)(`${Lk}/code/get-code-block`, Ak.Pc["get-code-block"].toBuffer({
                    gameNameWithVariation: Dk,
                    lobbyName: bk,
                    pos: gk
                  }), {
                    retries: 1
                  }).then(dk).catch((kk => {
                    console.error("[CodeCollab] Failed to fetch code block via HTTP", kk), Lr()
                  }))
                } else if (kk.type === Kk.g.Presence) {
                if (!jk) return;
                const lk = JSON.parse(kk.peers);
                nj((Rk => Rk ? {
                  ...Rk,
                  peers: lk,
                  editorCount: kk.editorCount
                } : Rk))
              }
            } else {
              var Tk;
              if (!jk) return;
              fk && mk && "keptOpen" === kk.updates && Yk.l.EA("CodeEditorKeepEdits");
              const Sk = Wj.current;
              ej.current = !1, Wj.current = null, nj(null);
              if (!mk || "close" === kk.updates) return (0, xr.l)(), void(fk && sk());
              if (!fk) return;
              const qk = rr.current,
                pk = Qr.current;
              Qr.current = null;
              const zk = "lobby" === (null === Sk || void 0 === Sk ? void 0 : Sk.kind) && Sk.path === (null === pk || void 0 === pk ? void 0 : pk.fromPath),
                Fk = pk && (zk || pk.toPath in qk || (0, ak.i)(pk.toPath)) ? pk.toPath : Oj.current in qk ? Oj.current : null !== (Tk = (0, ak.e)(qk)) && void 0 !== Tk ? Tk : nk.g;
              Dr(Fk)
            }
        })), (0, Qk.e)("WorldLinkedSchematic", (kk => {
          zj(kk)
        })), (0, Qk.e)("refetchCode", (() => {
          bk.featureFlags.canSeePlayerWrittenText && fk && ej.current && (MR || (Lr(), mk ? Yk.l.EA("EditLobbyCode", {
            pos: gk
          }) : Yk.l.EA("EditCodeBlock", {
            pos: gk,
            canChangePos: Wk.current
          })))
        }));
        const cY = (0, rk.useCallback)((() => {
            fk && (dR(!1), window.open("/docs", "_blank", "popup=yes,width=1200,height=800"))
          }), [fk]),
          yY = (0, rk.useCallback)((() => {
            dR(!1)
          }), []);
        (0, rk.useEffect)((() => {
          fk && MR && ("docsButton" === Yj && LR ? (0, oj.f)("docsButton") : Yj && oj.i.includes(Yj) && !LR && (dR(!0), xR(!1)))
        }), [fk, MR, Yj, LR, xR]);
        const UY = (0, rk.useCallback)((() => {
          xR(!1)
        }), [xR]);
        (0, rk.useEffect)((() => {
          fk && MR && OR && ("aiHelperButton" === cj && XR ? (0, oj.f)("aiHelperButton") : cj && oj.b.includes(cj) && !XR && (xR(!0), dR(!1)))
        }), [fk, MR, OR, cj, XR, xR]), (0, rk.useEffect)((() => {
          if (!Hr || !MR) return;
          const kk = mk ? "worldCode" : "codeBlock";
          return (0, oj.F)(kk, !0), () => {
            (0, oj.F)(kk, !1)
          }
        }), [Hr, MR, mk]), (0, rk.useEffect)((() => {
          if (fk) return () => {
            yj.current ? yj.current = !1 : (0, oj.B)()
          }
        }), [fk]), (0, rk.useEffect)((() => {
          (0, oj.H)("exportButton", !!kj)
        }), [kj]);
        const {
          t: AY
        } = (0, Sk.D)(), CY = !XR && iR > sR, EY = CY ? Dk.T : Dk.F, GY = (0, rk.useCallback)(((kk, Rk, jk) => {
          Yk.l.EA("CodeEditorGoToLine", {
            path: kk,
            line: Rk,
            column: jk
          }), mk && qr(kk)
        }), [mk, qr]), LY = (0, rk.useMemo)((() => mk ? Br.f : gk && zr.forBlock(gk)), [mk, gk]), DY = (0, rk.useCallback)((() => {
          const kk = Wj.current;
          "codeBlock" === (null === kk || void 0 === kk ? void 0 : kk.kind) ? Yk.l.EA("codeCollabRun", {
            docKey: (0, Kk.u)(kk),
            runId: zr.startRun(kk.pos)
          }): Zr(!0)
        }), [Zr]), bY = !!MR && (mk || !!Wk.current), BY = Ir({
          store: LY,
          codeBlock: !mk,
          run: bY ? DY : null,
          goToLine: GY
        }), IY = (0, rk.useCallback)((kk => {
          Er.current = kk
        }), []), dY = function(kk, Rk) {
          const [jk, Yk] = (0, rk.useState)(null);
          return (0, rk.useEffect)((() => {
            if (!Rk) return void Yk(null);
            let jk = !1;
            return Ok(kk).then((kk => {
              jk || Yk(kk)
            }), (kk => {
              console.error("[CodeEditor] could not collect the imported plugins", kk), jk || Yk(null)
            })), () => {
              jk = !0
            }
          }), [kk, Rk]), jk
        }(Kj, fk);
        (0, rk.useEffect)((() => {
          dY && sj && !dY.includes(sj) && (uj(null), gj(null), mk && !ej.current && Dr(Oj.current))
        }), [sj, dY, mk, Dr]), Cr.current = {
          collabState: lj,
          ensureJoinedPath: br,
          waitForLobbyPath: dr,
          pullLobbyFiles: ar,
          t: AY,
          canEditCode: !!MR
        }, Ar.current || (Ar.current = new TR({
          getLobbyFiles: () => ({
            ...rr.current,
            ...(0, ik.j)(Nj.current.assets)
          }),
          deleteSchematic: async kk => {
            const Rk = await UR({
              action: "remove",
              path: kk,
              expectedRevision: Nj.current.revision
            });
            fj(Rk)
          },
          getActivePath: () => Oj.current,
          getCollabSnapshot: () => {
            var kk;
            if (Mj.current) return null;
            const Rk = null === (kk = Cr.current) || void 0 === kk ? void 0 : kk.collabState;
            return Rk ? {
              doc: Rk.doc,
              version: Rk.version,
              clientID: Rk.clientID,
              docKey: Rk.docKey,
              httpConfig: Rk.httpConfig
            } : null
          },
          replaceActiveDoc: (kk, Rk) => {
            var jk, rk;
            return null !== (jk = null === (rk = Er.current) || void 0 === rk ? void 0 : rk.call(Er, kk, Rk)) && void 0 !== jk && jk
          },
          ensureJoined: kk => Cr.current.ensureJoinedPath(kk),
          createFile: (kk, Rk) => {
            !1 !== (null === Rk || void 0 === Rk ? void 0 : Rk.focus) && (Yr.current = kk), Tk.gameBridge.send("sendCodeCollab", {
              HY: Kk.e.CreateFile,
              ZY: (0, Kk.u)({
                kind: "lobby",
                path: Oj.current
              }),
              lT: kk
            })
          },
          renameFile: (kk, Rk) => {
            const jk = (0, Kk.u)({
              kind: "lobby",
              path: Oj.current
            });
            Oj.current === kk && (Qr.current = {
              fromPath: kk,
              toPath: Rk
            }, Vj(Rk)), Tk.gameBridge.send("sendCodeCollab", {
              HY: Kk.e.RenameFile,
              ZY: jk,
              lT: kk,
              ST: Rk
            })
          },
          deleteFile: kk => {
            lr(kk)
          },
          waitForLobbyPath: (kk, Rk, jk) => Cr.current.waitForLobbyPath(kk, Rk, jk),
          pullLobbyFiles: () => Cr.current.pullLobbyFiles(),
          setMessage: (kk, Rk) => {
            Gr({
              message: kk,
              type: Rk
            })
          },
          onUnlinked: () => {
            cr(!1)
          },
          t: kk => Cr.current.t(kk),
          canEditCode: () => Cr.current.canEditCode,
          getStorageKey: () => {
            const {
              gameNameWithVariation: kk,
              lobbyName: Rk
            } = Tk.gameBridge.latest("connectedGame");
            return (0, Mk.g)(kk, Rk)
          }
        }));
        const lY = (0, rk.useCallback)((async kk => {
            const Rk = Ar.current;
            if (!Rk) return !1;
            try {
              return await Rk.writeLobbyFiles(kk)
            } catch (jk) {
              return console.error("World Code AI: couldn't write the change", jk), !1
            }
          }), []),
          SY = (0, rk.useCallback)((async kk => {
            var Rk, jk;
            const rk = null === (Rk = kk.find((kk => kk.path === Sr.c))) || void 0 === Rk ? void 0 : Rk.text,
              Yk = Wj.current;
            return void 0 !== rk && "codeBlock" === (null === Yk || void 0 === Yk ? void 0 : Yk.kind) && (!(null === (jk = Er.current) || void 0 === jk || !jk.call(Er, (0, Kk.u)(Yk), rk)) && (hk.current = rk, mR(rk), !0))
          }), []),
          qY = (0, rk.useCallback)((async () => {
            try {
              var kk, Rk;
              const jk = await jY(nk.g);
              return !1 === jk.canSeeCode ? null : null !== (kk = jk.files) && void 0 !== kk ? kk : {
                [nk.g]: null !== (Rk = jk.code) && void 0 !== Rk ? Rk : ""
              }
            } catch (jk) {
              return console.error("World Code AI: couldn't read World Code for a code block", jk), null
            }
          }), []),
          nY = (0, rk.useMemo)((() => ({
            [Sr.c]: PR
          })), [PR]),
          KY = (0, rk.useCallback)(((kk, Rk) => {
            Yk.l.EA("CodeEditorGoToLine", {
              path: Sr.c,
              line: Rk
            })
          }), []);
        (0, rk.useEffect)((() => {
          XR && fk && uR(iR)
        }), [XR, fk, iR]);
        const aY = (0, rk.useCallback)((() => {
            var kk, Rk;
            Zr();
            const jk = (0, bk.isTouchscreen)() ? "open World Code again" : `press ${null!==(kk=null===(Rk=Bk.x.OpenCodeEditor)||void 0===Rk?void 0:Rk[0])&&void 0!==kk?kk:"F8"}`,
              rk = mk ? `\ud83e\udd16 Try out your change, then ${jk} to tell the AI Helper how it went.` : "\ud83e\udd16 Click the code block to try your change, then open it again to tell the AI Helper how it went.";
            Yk.l.EA("chat", {
              content: [{
                str: rk,
                style: {
                  color: Fk.B.cyanUiText
                }
              }]
            })
          }), [Zr, mk]),
          pY = (0, rk.useCallback)((kk => {
            const Rk = gk,
              jk = Wk.current;
            mk || !Rk || Tk.gameBridge.lookup("codeBlockClickable", Rk) ? (0, xr.n)(kk, {
              submit: () => {
                Zr(), Yk.l.EA("chat", {
                  content: [{
                    str: "\ud83e\udd16 Testing your change. The AI Helper comes back in a moment.",
                    style: {
                      color: Fk.B.cyanUiText
                    }
                  }]
                }), !mk && Rk && setTimeout((() => {
                  Tk.gameBridge.send("clickCodeBlock", Rk)
                }), 1e3)
              },
              reopen: () => {
                (0, Lj.w)() || (mk ? Yk.l.EA("EditLobbyCode", {
                  pos: Rk
                }) : Yk.l.EA("EditCodeBlock", {
                  pos: Rk,
                  canChangePos: jk
                }))
              }
            }) : aY()
          }), [Zr, mk, gk, aY]),
          zY = (0, rk.useCallback)((() => {
            xR(!1)
          }), [xR]),
          FY = (0, rk.useRef)(pr);
        FY.current = pr;
        const HY = (0, rk.useCallback)((function(kk) {
            let Rk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            Yk.l.EA("WorldCodeAiDraft", {
              text: kk,
              send: Rk
            }), Yk.l.EA("EditLobbyCode", {
              pos: gk
            })
          }), [gk]),
          ZY = (0, rk.useCallback)((kk => {
            kk.codeBlock && !mk && FY.current(), kk.codeBlock ? Yk.l.EA("EditCodeBlock", {
              pos: [...kk.pos],
              canChangePos: kk.canChangePos
            }) : Yk.l.EA("EditLobbyCode", {
              pos: gk
            })
          }), [gk, mk]);
        (0, Qk.e)("WorldCodeAiDraft", (kk => {
          mk && (NR(kk), xR(!0))
        }));
        const oY = !!MR && !!Yj && oj.i.includes(Yj),
          tY = !!MR && !!cj && oj.b.includes(cj);
        (0, rk.useEffect)((() => {
          fk && XR && OR && !oY && dR(!1)
        }), [fk, XR, OR, oY]);
        const XY = (0, rk.useCallback)((() => {
            xR(!1), dR(!1)
          }), [xR]),
          {
            uA: xY,
            setWorld: JY,
            toggleWorld: NY
          } = function(kk) {
            let {
              showAi: Rk,
              showDocs: jk,
              showChat: Yk,
              showConsole: Qk,
              hideOtherRightPanels: wk
            } = kk;
            const [Tk, ck] = (0, rk.useState)("hidden"), yk = (0, rk.useRef)(null), Uk = (0, rk.useCallback)((() => {
              yk.current = null, ck((kk => "hidden" === kk ? kk : (0, HR.i)() ? "hidden" : "shown"))
            }), []);
            (0, rk.useEffect)((() => {
              (Rk || jk) && Uk()
            }), [Rk, jk, Uk]), (0, rk.useEffect)((() => {
              Yk && Uk()
            }), [Yk, Uk]), (0, rk.useEffect)((() => {
              Qk && Uk()
            }), [Qk, Uk]);
            const Ak = "hidden" !== Tk && (0, HR.i)();
            (0, rk.useLayoutEffect)((() => {
              if (Ak) {
                const kk = document.activeElement;
                kk instanceof HTMLElement && kk.closest(".cm-content") && (yk.current = kk, kk.blur())
              } else {
                var kk;
                null === (kk = yk.current) || void 0 === kk || kk.focus(), yk.current = null
              }
            }), [Ak]);
            const Ck = (0, rk.useCallback)((() => {
              "hidden" === Tk ? (ck("shown"), (0, HR.i)() && wk()) : ck("hidden")
            }), [Tk, wk]);
            return {
              uA: Tk,
              setWorld: ck,
              toggleWorld: Ck
            }
          }({
            showAi: XR,
            showDocs: LR,
            showChat: lR,
            showConsole: BY.shown,
            hideOtherRightPanels: XY
          }),
          vY = (0, rk.useCallback)((() => {
            JY("hidden")
          }), [JY]),
          fY = (0, rk.useCallback)((() => {
            SR(!1)
          }), []),
          iY = XR && null !== eR && OR,
          VY = (0, rk.useCallback)((() => {
            NR(null)
          }), []),
          [sY, uY] = (0, rk.useState)(null);
        (0, Qk.e)("WorldCodeAiSelection", (kk => {
          fk && (uY(kk), xR(!0), dR(!1))
        }));
        const PY = (0, rk.useCallback)((() => {
          uY(null)
        }), []);
        (0, rk.useEffect)((() => Br.f.subscribeErrors((kk => {
          let {
            text: Rk
          } = kk;
          (mk || null !== hR.current) && (fR((kk => [...kk, Rk].slice(-10))), VR((kk => kk + 1)), (0, xr.h)(Rk))
        }))), [mk]), (0, rk.useEffect)((() => {
          if (!fk || !mk || !yr) return;
          let kk = !1;
          return (async (Rk, jk) => {
            const rk = await (null === (Rk = Ar.current) || void 0 === Rk ? void 0 : Rk.tryRestoreHandle());
            !kk && rk && (cr(!0), null === (jk = Ar.current) || void 0 === jk || jk.startWhenReady())
          })(), () => {
            kk = !0
          }
        }), [fk, mk, yr]), (0, rk.useEffect)((() => {
          var kk;
          fk || (null === (kk = Ar.current) || void 0 === kk || kk.stopContinuousSync(), Lr(!1), Uj.current && (Uj.current = !1, (0, yk.d)()))
        }), [fk, Lr]);
        const mY = (0, rk.useCallback)((async () => {
            if (yr && Ar.current) try {
              if (!await Ar.current.linkFolder()) return;
              cr(!0), await Ar.current.startWhenReady()
            } catch (kk) {
              console.error("[WorldCodeDirectorySync] Link failed", kk), Gr({
                message: AY("codeEditor:directorySyncError"),
                type: "warning"
              })
            }
          }), [yr, AY]),
          hY = (0, rk.useCallback)((async () => {
            Ar.current && await Ar.current.unlinkFolder()
          }), []),
          gY = (0, rk.useCallback)((() => {
            yr ? wr ? hY() : mY() : tk.NotificationProvider.showAlertPopup({
              title: "codeEditor:directorySyncUnsupported",
              subtitle: "codeEditor:directorySyncUnsupportedBody",
              confirmText: "general:ok",
              middleScreenPopupContainerClassName: uk.e
            })
          }), [yr, wr, mY, hY]),
          eY = {
            chat: lR && KR,
            console: BY.shown,
            worldView: "hidden" !== xY,
            docs: LR,
            ai: iY
          },
          WY = Sj(ZR.filter((kk => eY[kk]))),
          OY = kk => WY.includes(kk),
          MY = OY("worldView") && !(mk && null !== (0, Nr.x)(oR)),
          kQ = kk => eY[kk] && !OY(kk),
          RQ = (kk, Rk) => () => {
            kQ(kk) ? gR(kk) : Rk()
          },
          jQ = oY && kQ("docs") ? "docs" : tY && kQ("ai") && "ai";
        (0, rk.useEffect)((() => {
          jQ && gR(jQ)
        }), [jQ]);
        const rQ = (0, xk.jsx)(Tr, {
            shown: xY,
            inView: MY,
            setShown: JY,
            canInsertCode: !!MR && !sj,
            unlock: mk ? ir : Vr
          }),
          YQ = (0, xk.jsx)(rk.Suspense, {
            fallback: (0, xk.jsx)("div", {
              className: "DocsPanel",
              children: (0, xk.jsx)(Ik.c, {})
            }),
            children: (0, xk.jsx)(Or, {
              popOutDocs: cY,
              hideDocs: yY,
              tutorialEnabled: !!MR
            })
          }),
          QQ = iY && (0, xk.jsx)(rk.Suspense, {
            fallback: (0, xk.jsx)("div", {
              className: "CodeEditorPanelLoading",
              children: (0, xk.jsx)(Ik.c, {})
            }),
            children: (0, xk.jsx)(Mr, {
              target: eR,
              chatKey: `${Ij.gameNameWithVariation}/${Ij.lobbyName}/aiHelper`,
              historyKey: `${Ij.gameNameWithVariation}/${Ij.lobbyName}/${eR.key}`,
              schematicId: pj,
              files: eR.codeBlock ? nY : Kj,
              activePath: eR.codeBlock ? Sr.c : ij,
              canEdit: !!MR && (eR.codeBlock ? !!Wk.current : !sj),
              isLoaded: null !== lj,
              errors: vR,
              errorCount: iR,
              applyFiles: eR.codeBlock ? SY : lY,
              submit: aY,
              testRun: pY,
              close: zY,
              goToLine: eR.codeBlock ? KY : GY,
              openWorldCode: eR.codeBlock ? HY : void 0,
              readWorldCode: eR.codeBlock ? qY : void 0,
              viewChunk: kY,
              viewGameState: RY,
              openTarget: MR ? ZY : void 0,
              draft: JR,
              onDraftUsed: VY,
              selection: sY,
              onSelectionUsed: PY
            }, eR.key)
          }),
          wQ = mk && "hidden" !== xY,
          TQ = {
            CodeEditorLight: AR,
            WorldShown: MY,
            WorldTouchControl: "touchControls" === FR
          },
          cQ = (0, xk.jsxs)(xk.Fragment, {
            children: [(0, xk.jsx)(Hj.c, {
              tooltipInner: AY(kj ? "codeEditor:exportTooltip" : "codeEditor:exportOwnerOnly"),
              delayShow: kj ? void 0 : 0,
              hideTooltip: "exportButton" === Rj,
              children: (0, xk.jsx)(Zj.f, {
                tutorial: "welcome",
                step: "exportButton",
                text: AY("codeEditor:tutorialExport"),
                enabled: !!MR,
                children: (0, xk.jsx)(Dk.j, {
                  className: "CodeEditorButton",
                  disabled: !kj,
                  onClick: () => {
                    sr()
                  },
                  padDestructive: !0,
                  children: AY("codeEditor:exportWorld")
                })
              })
            }), kj && Date.now() < Date.UTC(2027, 0, 1) && (0, xk.jsx)(vj, {
              onExport: sr
            }), (0, xk.jsx)(Fr, {
              uA: xY,
              setWorld: JY,
              toggleWorld: NY,
              aiShown: iY,
              closeAi: zY
            })]
          }),
          yQ = MR && (0, xk.jsx)(Hj.c, {
            tooltipInner: AY("codeEditor:helpTooltip"),
            hideTooltip: "helpButton" === Rj,
            children: (0, xk.jsx)(Zj.f, {
              tutorial: "welcome",
              step: "helpButton",
              text: AY("codeEditor:tutorialHelpButton"),
              placement: "bottom",
              children: (0, xk.jsx)(Dk.d, {
                className: "CodeEditorHelpButton",
                ariaLabel: AY("codeEditor:helpTooltip"),
                onClick: () => {
                  (0, oj.f)("helpButton"), tk.NotificationProvider.showCustomPopup({
                    body: kk => (0, xk.jsx)(tj, {
                      close: kk
                    }),
                    unlockPointerKey: "codeEditorTutorials",
                    middleScreenPopupContainerClassName: uk.e
                  })
                },
                children: (0, xk.jsx)("div", {
                  className: "CodeEditorHelpButtonInner",
                  children: (0, xk.jsx)(Hk.e, {
                    name: "circle-question"
                  })
                })
              })
            })
          }),
          UQ = (0, xk.jsxs)(xk.Fragment, {
            children: [(0, xk.jsx)(Zj.b, {
              tutorial: "welcome",
              step: "codeBlockIntro",
              text: AY("codeEditor:tutorialCodeBlockIntro"),
              enabled: !!MR && !mk
            }), (0, xk.jsx)(Zj.b, {
              tutorial: "welcome",
              step: "worldCodeIntro",
              text: (0, xk.jsxs)(xk.Fragment, {
                children: [(0, xk.jsx)("p", {
                  children: AY("codeEditor:tutorialWorldCodeWelcome")
                }), (0, xk.jsxs)("ul", {
                  className: "TutorialStepList",
                  children: [(0, xk.jsx)("li", {
                    children: AY("codeEditor:tutorialWorldCodeUseSetUp")
                  }), (0, xk.jsx)("li", {
                    children: AY("codeEditor:tutorialWorldCodeUseReact")
                  }), (0, xk.jsx)("li", {
                    children: AY("codeEditor:tutorialWorldCodeUseRun")
                  })]
                })]
              }),
              enabled: !!MR && mk
            }), (0, xk.jsx)(Jk, {
              peers: null !== (Rk = null === lj || void 0 === lj ? void 0 : lj.peers) && void 0 !== Rk ? Rk : []
            }), (0, xk.jsxs)("div", {
              className: lk()("CodeEditorMainArea", {
                WorldCovers: MY && "expanded" === xY,
                WorldCoversWhenNarrow: MY && "shown" === xY
              }),
              children: [(0, xk.jsxs)(qj, {
                panels: {
                  chat: eY.chat && {
                    content: (0, xk.jsx)(Pj, {
                      inputRef: qR
                    }),
                    close: fY
                  },
                  console: eY.console && {
                    content: BY.render(),
                    close: BY.close
                  },
                  worldView: eY.worldView && {
                    content: rQ,
                    close: vY
                  },
                  docs: eY.docs && {
                    content: YQ,
                    close: oY ? void 0 : yY
                  },
                  ai: eY.ai && {
                    content: QQ,
                    close: tY ? void 0 : zY
                  }
                },
                worldExpanded: "expanded" === xY,
                children: [mk && (0, xk.jsx)(Pk, {
                  schematics: xj.assets,
                  onManageSchematic: kk => {
                    MR && tk.NotificationProvider.showCustomPopup({
                      body: Rk => (0, xk.jsx)(DR, {
                        initialPath: kk,
                        onChanged: fj,
                        onClose: Rk
                      }),
                      unlockPointerKey: "worldCodeSchematics",
                      middleScreenPopupContainerClassName: uk.e
                    })
                  },
                  files: Kj,
                  activePath: ij,
                  canEdit: !!MR,
                  directoryLinked: wr,
                  pluginNames: null !== dY && void 0 !== dY ? dY : QY,
                  activePluginName: sj,
                  activePluginFile: hj,
                  onSelect: qr,
                  onSelectPlugin: nr,
                  onToggleDirectorySync: gY,
                  onCreate: kk => {
                    Yr.current = kk, Tk.gameBridge.send("sendCodeCollab", {
                      HY: Kk.e.CreateFile,
                      ZY: (0, Kk.u)({
                        kind: "lobby",
                        path: Oj.current
                      }),
                      lT: kk
                    })
                  },
                  onRename: (kk, Rk) => {
                    Oj.current === kk && (Qr.current = {
                      fromPath: kk,
                      toPath: Rk
                    }, Vj(Rk)), Tk.gameBridge.send("sendCodeCollab", {
                      HY: Kk.e.RenameFile,
                      ZY: (0, Kk.u)({
                        kind: "lobby",
                        path: Oj.current
                      }),
                      lT: kk,
                      ST: Rk
                    })
                  },
                  onRenameFolder: (kk, Rk) => {
                    const [jk] = (0, ak.n)([Oj.current], kk, Rk);
                    jk && (Qr.current = {
                      fromPath: jk[0],
                      toPath: jk[1]
                    }, Vj(jk[1])), Tk.gameBridge.send("sendCodeCollab", {
                      HY: Kk.e.RenameFolder,
                      ZY: (0, Kk.u)({
                        kind: "lobby",
                        path: Oj.current
                      }),
                      lT: kk,
                      ST: Rk
                    })
                  },
                  onDelete: lr
                }), (0, xk.jsx)(rk.Suspense, {
                  fallback: (0, xk.jsx)("div", {
                    className: "CodeEditorContent",
                    children: (0, xk.jsx)(Ik.c, {})
                  }),
                  children: (0, xk.jsx)(Wr, {
                    isLobbyCode: mk,
                    code: lj ? lj.doc : hk.current,
                    files: mk ? Kj : void 0,
                    activePath: mk ? ij : void 0,
                    pluginName: sj,
                    pluginFile: hj,
                    pluginSource: sj && hj ? null === (jk = vk.h[sj]) || void 0 === jk ? void 0 : jk.files[hj] : void 0,
                    onChange: TY,
                    canEditCode: MR,
                    setTemporaryMessage: Gr,
                    onEscape: Pr,
                    showTooltips: wR,
                    lightMode: AR,
                    collabState: lj,
                    setActiveDocReplacer: IY,
                    showAiHints: OR && ER,
                    canAiChangeCode: bY,
                    consoleStore: LY,
                    onRemoteDocChange: kk => {
                      var Rk;
                      (hk.current = kk, mk) ? (aj((Rk => ({
                        ...Rk,
                        [Oj.current]: kk
                      }))), null === (Rk = Ar.current) || void 0 === Rk || Rk.onDocTextChanged(Oj.current, kk)) : mR(kk)
                    }
                  })
                })]
              }), (0, xk.jsx)("div", {
                className: lk()("CodeEditorMessage", {
                  CodeEditorMessageHidden: !QR.message,
                  CodeEditorMessageSuccess: "success" === QR.type
                }),
                children: QR.message && (0, xk.jsx)(Ek.b, {
                  level: 2,
                  className: "CodeEditorMessageText",
                  children: QR.message
                })
              })]
            }), !mk && MR && Wk.current && (0, xk.jsx)(BR, {
              length: PR.length
            }), mk && MR && !sj && (0, xk.jsx)(BR, {
              length: null !== (dk = null === (Xk = Kj[ij]) || void 0 === Xk ? void 0 : Xk.length) && void 0 !== dk ? dk : 0,
              worldCodeOtherFilesLength: (0, ak.r)(Kj, ij)
            }), (null === kr || void 0 === kr ? void 0 : kr.fallback) && (0, xk.jsx)(IR, {
              fallback: kr.fallback,
              onGoToLine: GY
            }), (0, xk.jsxs)("div", {
              className: "CodeEditorButtons",
              "data-pad-hint-bar-avoid": !0,
              children: [(0, xk.jsx)(Hj.c, {
                tooltipInner: AY(AR ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                placement: "top",
                children: (0, xk.jsx)(Dk.d, {
                  className: "CodeEditorButton CodeEditorThemeButton",
                  ariaLabel: AY(AR ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                  onClick: () => {
                    CR(!AR)
                  },
                  children: (0, xk.jsx)(Hk.e, {
                    name: AR ? "moon" : "sun-bright"
                  })
                })
              }), (0, xk.jsx)(Hj.c, {
                tooltipInner: AY(wQ ? "codeEditorWorld:submitCodeTooltip" : "codeEditor:submitCodeTooltip"),
                placement: "top",
                children: (0, xk.jsx)(Dk.j, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    Zr(wQ), wQ && gR("worldView")
                  },
                  padDefaultFocus: !0,
                  children: AY("codeEditor:submitCode")
                })
              }), (0, xk.jsxs)(or, {
                forceOpen: Qj,
                children: [(0, xk.jsx)(Zj.f, {
                  tutorial: rj,
                  step: LR ? "hideDocsButton" : "docsButton",
                  text: AY(LR ? "codeEditor:tutorialHideDocs" : "codeEditor:tutorialDocs"),
                  enabled: !!MR,
                  placement: "top",
                  waitForClick: !0,
                  onPrevious: LR && "welcome" === rj ? yY : void 0,
                  children: (0, xk.jsx)(tr, {
                    id: "docs",
                    shown: OY("docs"),
                    toggle: RQ("docs", (() => {
                      (0, oj.f)(LR ? "hideDocsButton" : "docsButton"), dR(!LR), xR(!1)
                    }))
                  })
                }), KR && (0, xk.jsx)(tr, {
                  id: "chat",
                  shown: OY("chat"),
                  toggle: RQ("chat", (() => {
                    nR.current = !lR, SR(!lR)
                  }))
                }), LY && (0, xk.jsx)(tr, {
                  id: "console",
                  shown: OY("console"),
                  toggle: RQ("console", BY.toggle)
                }), (0, xk.jsx)(tr, {
                  id: "worldView",
                  className: "CodeEditorWorldEntry",
                  shown: MY,
                  toggle: RQ("worldView", NY)
                })]
              }), OR && (0, xk.jsx)(Zj.f, {
                tutorial: Tj,
                step: XR ? "hideAiHelperButton" : "aiHelperButton",
                text: AY(XR ? "codeEditorAiTutorial:hideAiHelperButton" : "welcome" === Tj ? "codeEditorAiTutorial:welcomeAiHelperButton" : "codeEditorAiTutorial:aiHelperButton"),
                enabled: !!MR,
                placement: "top",
                waitForClick: !0,
                onPrevious: XR && "welcome" === Tj ? UY : void 0,
                children: (0, xk.jsx)(EY, {
                  className: "CodeEditorButton",
                  onClick: RQ("ai", (() => {
                    (0, oj.f)(XR ? "hideAiHelperButton" : "aiHelperButton"), xR(!XR), dR(!1)
                  })),
                  children: XR && !kQ("ai") ? "Hide AI Helper" : CY ? "Fix error with AI" : "AI Helper"
                })
              }), (0, xk.jsx)(Hj.c, {
                tooltipInner: AY("codeEditor:formatCodeTooltip"),
                placement: "top",
                children: (0, xk.jsx)(Dk.d, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    Yk.l.EA("FormatCode")
                  },
                  children: AY("codeEditor:formatCode")
                })
              }), (0, xk.jsx)(Hj.c, {
                tooltipInner: AY("codeEditor:copyCodeTooltip"),
                placement: "top",
                children: (0, xk.jsx)(Dk.d, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    navigator.clipboard.writeText(hk.current).then((() => {
                      Gr({
                        message: "Successfully copied code to clipboard",
                        type: "success"
                      })
                    })).catch((() => {
                      Gr({
                        message: "Failed to copy code to clipboard",
                        type: "warning"
                      })
                    }))
                  },
                  children: AY("codeEditor:copyCode")
                })
              }), (0, xk.jsx)(Hj.c, {
                tooltipInner: AY(wR ? "codeEditor:hideTooltipsTooltip" : "codeEditor:showTooltipsTooltip"),
                placement: "top",
                children: (0, xk.jsx)(Dk.d, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    cR(!wR)
                  },
                  children: AY(wR ? "codeEditor:hideTooltips" : "codeEditor:showTooltips")
                })
              }), !mk && (0, xk.jsx)(Hj.c, {
                tooltipInner: AY("codeEditor:worldCodeTooltip"),
                placement: "top",
                hideTooltip: "worldCodeButton" === Rj,
                children: (0, xk.jsx)(Zj.f, {
                  tutorial: "welcome",
                  step: "worldCodeButton",
                  text: AY("codeEditor:tutorialWorldCodeButton"),
                  enabled: !!MR,
                  placement: "top",
                  waitForClick: !0,
                  children: (0, xk.jsx)(Dk.F, {
                    className: "CodeEditorButton",
                    onClick: () => {
                      "worldCodeButton" === Rj && ((0, oj.f)("worldCodeButton"), yj.current = !0), Yk.l.EA("EditLobbyCode", {
                        pos: gk
                      })
                    },
                    children: AY("codeEditor:worldCode")
                  })
                })
              }), (mk || Rr || OR) && (0, xk.jsx)(Hj.c, {
                tooltipInner: AY("codeEditor:moreOptionsTooltip"),
                placement: "top",
                children: (0, xk.jsx)(Dk.d, {
                  className: "CodeEditorButton CodeEditorMoreButton",
                  onClick: () => {
                    Dj(!0)
                  },
                  children: (0, xk.jsx)(Hk.e, {
                    name: "ellipsis"
                  })
                })
              })]
            }), Gj && (0, xk.jsx)(Zk.d, {
              middleScreenPopupContainerClassName: "CodeEditorMoreOptionsPopup",
              close: () => {
                Dj(!1)
              },
              body: (0, xk.jsx)(Fj, {
                engine: Rr,
                onSetEngine: gr,
                aiHints: OR ? {
                  shown: ER,
                  setShown: GR
                } : null,
                isWorldCode: mk,
                variation: dj ? {
                  name: Cj,
                  setName: Ej,
                  reload: ur
                } : null
              })
            })]
          });
        return mk ? fk && (0, xk.jsxs)(vr.b, {
          className: lk()("CodeEditorBg", TQ),
          bleed: !0,
          "data-taps-while-playing": "",
          children: [(0, xk.jsx)(fr.g, {
            children: (0, xk.jsxs)("div", {
              className: "CodeEditorBarControls",
              children: [cQ, yQ]
            })
          }), UQ]
        }) : (0, xk.jsxs)(Gk.e, {
          className: lk()("CodeEditorBg", TQ),
          close: pr,
          escDoesExit: !1,
          show: fk,
          togglePointerLock: !1,
          tapsWhilePlaying: !0,
          globallyUniqueKey: "CodeBlockEditor",
          children: [(0, xk.jsx)("div", {
            className: "CodeEditorTitle",
            children: "Code Block"
          }), (0, xk.jsxs)("div", {
            className: "CodeEditorTopBar",
            children: [(0, xk.jsx)("div", {
              className: "CodeEditorTopLeft",
              children: cQ
            }), (0, xk.jsxs)("div", {
              className: "CodeEditorTopRight",
              children: [yQ, (0, xk.jsx)(Hj.c, {
                tooltipInner: AY("codeEditor:closeTooltip"),
                children: (0, xk.jsx)("div", {
                  className: "CodeEditorCloseButtonClickZone",
                  onClick: () => {
                    pr()
                  },
                  children: (0, xk.jsx)(Dk.f, {
                    className: "CodeEditorCloseButton"
                  })
                })
              })]
            })]
          }), UQ]
        })
      }))
  },
  42481: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Ak,
      i: () => Uk
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(1970),
      Tk = jk(1413);
    const ck = 200,
      yk = 160;

    function Uk() {
      return window.matchMedia("(max-width: 900px)").matches
    }

    function Ak(kk) {
      let {
        side: Rk,
        defaultSize: jk,
        covers: Yk,
        onClose: Uk,
        className: Ak,
        children: Ck
      } = kk;
      const Ek = (0, rk.useRef)(null),
        [Gk, Lk] = (0, rk.useState)(null),
        [Dk, bk] = (0, rk.useState)(jk);
      Dk !== jk && (bk(jk), Lk(null));
      const Bk = (0, rk.useRef)(null),
        Ik = "top" === Rk || "bottom" === Rk,
        dk = kk => Ik ? kk.clientY : kk.clientX,
        lk = () => {
          Bk.current = null
        };
      return (0, Tk.jsxs)("div", {
        ref: Ek,
        className: Qk()("ResizableSidePanel", Rk && `ResizableSidePanel-${Rk}`, Ak, {
          Covers: "always" === Yk,
          CoversWhenNarrow: "narrow" === Yk,
          Dragged: null !== Gk
        }),
        style: {
          [Ik ? "height" : "width"]: null !== Gk && void 0 !== Gk ? Gk : jk
        },
        children: [Ck, Rk && (0, Tk.jsx)("div", {
          className: "ResizableSidePanelHandle",
          role: "separator",
          "aria-orientation": Ik ? "horizontal" : "vertical",
          onPointerDown: kk => {
            if (0 !== kk.button) return;
            kk.preventDefault();
            const Rk = Ek.current,
              jk = Array.from(Rk.parentElement.children).reduce(((kk, jk) => {
                const rk = getComputedStyle(jk);
                if (jk === Rk || "0" === rk.flexGrow) return kk;
                const Yk = Ik ? rk.minHeight : rk.minWidth,
                  Qk = parseFloat(Yk);
                "auto" === Yk || Yk.endsWith("px") || console.warn(`ResizableSidePanel: a neighbour's minimum ${Yk} isn't a length, so it may be squeezed`);
                const wk = Math.max(yk, Qk || 0);
                return kk + Math.max(0, (kk => Ik ? kk.clientHeight : kk.clientWidth)(jk) - wk)
              }), 0),
              rk = Ik ? Rk.offsetHeight : Rk.offsetWidth,
              Yk = Math.min(ck, rk),
              Qk = Math.max(Yk, rk + jk);
            Bk.current = {
              start: dk(kk),
              startSize: rk,
              minSize: Yk,
              maxSize: Qk
            }, kk.currentTarget.setPointerCapture(kk.pointerId)
          },
          onPointerMove: kk => {
            const jk = Bk.current;
            if (!jk) return;
            const rk = "right" === Rk || "bottom" === Rk ? jk.start - dk(kk) : dk(kk) - jk.start;
            Lk(Math.min(jk.maxSize, Math.max(jk.minSize, jk.startSize + rk)))
          },
          onPointerUp: lk,
          onPointerCancel: lk,
          onLostPointerCapture: lk
        }), Uk && (0, Tk.jsx)(wk.f, {
          className: "ResizableSidePanelClose",
          onClick: Uk
        })]
      })
    }
  },
  42494: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Yk
    });
    var rk = jk(42387);

    function Yk(kk, Rk) {
      var jk;
      const rk = Qk(kk, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]),
        Yk = null === (jk = /^([\w$.]+) (?:needs|couldn't|didn't|isn't a function)/.exec(rk)) || void 0 === jk ? void 0 : jk[1],
        wk = Yk && void 0 !== Rk ? function(kk, Rk) {
          const jk = Rk.replace(/[$.]/g, "\\$&"),
            rk = new RegExp(`(^|[^\\w$.])${jk}\\s*\\(`),
            Yk = kk.split("\n").flatMap(((kk, Rk) => rk.test(kk) ? [Rk + 1] : []));
          return 1 === Yk.length ? Yk[0] : void 0
        }(Rk, Yk) : void 0;
      return wk ? {
        text: Qk(kk, !1),
        line: wk
      } : {
        text: rk
      }
    }

    function Qk(kk, Rk) {
      const jk = kk.replace(rk.l, ""),
        [Yk, ...Qk] = jk.split("\n"),
        {
          when: wk,
          rest: Tk
        } = function(kk) {
          const Rk = /^Error in world code init:\s*/.exec(kk);
          if (Rk) return {
            when: "when your world started",
            rest: kk.slice(Rk[0].length)
          };
          const jk = /^World code (?:error|could not start):\s*/.exec(kk);
          if (jk) return {
            when: "",
            rest: kk.slice(jk[0].length)
          };
          const rk = /^World code (\w+):\s*/.exec(kk);
          return rk ? {
            when: `in ${rk[1]}`,
            rest: kk.slice(rk[0].length)
          } : {
            when: "",
            rest: kk
          }
        }(Yk.trim()),
        ck = wk && Rk ? ` ${wk}` : "",
        yk = /(?:ApiError:\s*)?(\w+) didn't work/.exec(Tk);
      if (yk) {
        var Uk, Ak, Ck, Ek, Gk;
        const kk = /^Invalid argument #(\d+)(?:\s*\(([^)]*)\))?:?\s*(.*)$/.exec(null !== (Uk = null === (Ak = Qk[0]) || void 0 === Ak ? void 0 : Ak.trim()) && void 0 !== Uk ? Uk : ""),
          Rk = null === (Ck = /^Expected(?: type)?:?\s*(.*)$/.exec(null !== (Ek = null === (Gk = Qk[1]) || void 0 === Gk ? void 0 : Gk.trim()) && void 0 !== Ek ? Ek : "")) || void 0 === Ck ? void 0 : Ck[1],
          jk = Rk ? function(kk) {
            const Rk = kk.split(/\s+or\s+/)[0].trim();
            return /^(a|an|the)\s/i.test(Rk) || !/^[a-z]/i.test(Rk) ? Rk : `${/^[aeiou]/i.test(Rk)?"an":"a"} ${Rk}`
          }(Rk) : void 0;
        return jk && null !== kk && void 0 !== kk && kk[3] ? `api.${yk[1]} needs ${jk}, but it got ${kk[3]}${ck}.` : kk ? `api.${yk[1]} couldn't use its ${Lk=Number(kk[1]),1===Lk?"first":2===Lk?"second":3===Lk?"third":4===Lk?"fourth":`#${Lk}`} argument${ck}.${jk?` It needs ${jk}.`:""}` : `api.${yk[1]} didn't work${ck}.`
      }
      var Lk;
      const Dk = /TypeError:\s*(?:(.+?) is )?not a function/.exec(Tk);
      if (Dk) return Dk[1] ? `${Dk[1]} isn't a function${ck}. Check its name is spelt exactly right.` : `Your code called something that isn't a function${ck}. Check each name it calls is spelt exactly right.`;
      const bk = /ReferenceError:\s*'?([^'\s]+)'? is not defined/.exec(Tk);
      if (bk) return `${bk[1]} isn't defined${ck}. Check the spelling, or create it before using it.`;
      const Bk = /TypeError:\s*[Cc]annot read propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(reading '([^']+)'\))?/.exec(Tk);
      if (Bk) {
        var Ik;
        const kk = null !== (Ik = Bk[1]) && void 0 !== Ik ? Ik : Bk[3];
        return `Your code tried to read${kk?` .${kk}`:" something"} from ${Bk[2]}${ck}: a value it expected wasn't there.`
      }
      const dk = /TypeError:\s*[Cc]annot set propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(setting '([^']+)'\))?/.exec(Tk);
      if (dk) {
        var lk;
        const kk = null !== (lk = dk[1]) && void 0 !== lk ? lk : dk[3];
        return `Your code tried to set ${kk?`.${kk}`:"something"} on ${dk[2]}${ck}: a value it expected wasn't there.`
      }
      const Sk = /TypeError:\s*[Cc]annot create property '([^']+)' on (number|string|boolean|bigint) '(.*)'/.exec(Tk);
      if (Sk) {
        const [, kk, Rk, jk] = Sk, {
          thing: rk,
          kind: Yk
        } = function(kk, Rk) {
          return "string" === kk ? {
            thing: `the text "${Rk}"`,
            kind: "text"
          } : "boolean" === kk ? {
            thing: `the value ${Rk}`,
            kind: "true or false"
          } : {
            thing: `the number ${Rk}`,
            kind: "a number"
          }
        }(Rk, jk);
        return `Your code tried to give ${rk} a .${kk}${ck}, but ${Yk} can't hold anything.`
      }
      return /RangeError:\s*Maximum call stack size exceeded|InternalError:\s*stack overflow/.test(Tk) ? `A function kept calling itself and never stopped${ck}.` : `Your code hit an error${ck}: ${Tk.replace(/^\w*Error:\s*/,"")}`
    }
  },
  42454: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => ck,
      e: () => Tk,
      h: () => wk
    });
    var rk = jk(42463),
      Yk = jk(42466),
      Qk = jk(1413);
    const wk = new rk.e("aiHelperMistralSafetyCheck"),
      Tk = new Yk.c((() => {
        wk.set(!0)
      }), {
        title: "aiHelperSafetyCheck:title",
        confirmText: "aiHelperSafetyCheck:turnOn",
        notice: async () => {
          const {
            WorldCodeAiMistralNotice: kk
          } = await jk.e(191).then((() => jk(10037)));
          return (0, Qk.jsx)(kk, {})
        },
        optOut: {
          cancelText: "aiHelperSafetyCheck:noThanks",
          decline: () => {
            wk.set(!1)
          }
        }
      });
    async function ck() {
      return null !== await wk.refresh() ? wk.get() : null === wk.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await Tk.ask(), wk.get())
    }
  },
  42466: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Yk
    });
    var rk = jk(42423);
    class Yk {
      constructor(kk, Rk) {
        this.accept = kk, this.popup = Rk, this.isAsking = !1, this.closePopup = null
      }
      async ask() {
        if (this.isAsking) return !1;
        this.isAsking = !0;
        try {
          var kk, Rk;
          const [{
            NotificationProvider: Qk
          }, wk] = await Promise.all([Promise.resolve().then((() => jk(1828))), this.popup.notice()]), Tk = Qk.showPromptPopup({
            title: this.popup.title,
            subtitle: wk,
            confirmText: this.popup.confirmText,
            cancelText: null !== (kk = null === (Rk = this.popup.optOut) || void 0 === Rk ? void 0 : Rk.cancelText) && void 0 !== kk ? kk : "general:cancel",
            tone: void 0 === this.popup.optOut ? "default" : "neutral",
            disablePressBackgroundToClose: void 0 !== this.popup.optOut,
            middleScreenPopupContainerClassName: rk.e
          });
          this.closePopup = Tk.tearDownNotification;
          const ck = await Tk.getResult();
          if (!0 === ck) this.accept();
          else if (!1 === ck) {
            var Yk;
            null === (Yk = this.popup.optOut) || void 0 === Yk || Yk.decline()
          }
          return !0 === ck
        } finally {
          this.isAsking = !1, this.closePopup = null
        }
      }
      close() {
        return !!this.closePopup && (this.closePopup(), !0)
      }
    }
  },
  42527: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Yk,
      d: () => rk
    });
    const rk = {
      key: "worldCode",
      label: "World Code",
      codeBlock: !1
    };

    function Yk(kk, Rk, jk) {
      return {
        key: kk,
        label: `Code block at ${Rk.join(", ")}`,
        codeBlock: !0,
        pos: Rk,
        canChangePos: jk
      }
    }
  },
  42520: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => rk,
      g: () => Qk,
      h: () => wk,
      k: () => Yk
    });
    const rk = "code block",
      Yk = "World Code/";

    function Qk(kk) {
      return kk.trim().toLowerCase().startsWith(Yk.toLowerCase())
    }

    function wk(kk) {
      return kk.trim().slice(Yk.length).replace(/^\.?\//, "")
    }
  },
  42463: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => ck,
      f: () => Uk
    });
    var rk = jk(76),
      Yk = jk(29),
      Qk = jk(39);
    let wk = null;
    async function Tk() {
      var kk, Rk;
      return wk ??= Promise.resolve().then((() => jk(1463))).then((kk => kk.userContextManager)), null !== (kk = null === (Rk = (await wk).peekCurrentUserContextOwner()) || void 0 === Rk ? void 0 : Rk.whamm) && void 0 !== kk ? kk : null
    }
    class ck {
      constructor(kk) {
        this.storageKey = kk, this.player = null, this.accountChanges = 0, this.unsaved = new Map, this.listeners = new Set, this.listening = !1, this.subscribe = kk => (this.listen(), this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        })
      }
      get() {
        var kk, Rk;
        return null === this.player ? null : null !== (kk = null !== (Rk = this.unsaved.get(this.player)) && void 0 !== Rk ? Rk : this.readAnswers()[this.player]) && void 0 !== kk ? kk : null
      }
      getPlayer() {
        return this.player
      }
      async refresh() {
        this.listen();
        const kk = this.accountChanges,
          Rk = await Tk().catch((kk => (console.error(`AI Helper: couldn't look up the player for ${this.storageKey}`, kk), null)));
        return null !== Rk && Rk !== this.player && kk === this.accountChanges && (this.player = Rk, this.notify()), this.get()
      }
      set(kk) {
        null !== this.player ? (Qk.k.setItem(this.storageKey, {
          ...this.readAnswers(),
          [this.player]: kk
        }) ? this.unsaved.delete(this.player) : this.unsaved.set(this.player, kk), this.notify()) : console.warn(`AI Helper: ${this.storageKey} answered before the player was known`)
      }
      readAnswers() {
        const kk = Qk.k.getItem(this.storageKey);
        return null !== kk && "object" === typeof kk ? kk : {}
      }
      listen() {
        this.listening || (this.listening = !0, window.addEventListener("storage", (() => {
          this.notify()
        })), Yk.l.subscribe("userContextUpdated", (() => {
          this.accountChanges++, null !== this.player && (this.player = null, this.notify()), this.refresh()
        })))
      }
      notify() {
        for (const kk of this.listeners) kk()
      }
    }

    function yk(kk) {
      return {
        answer: kk.get(),
        hasPlayer: null !== kk.getPlayer()
      }
    }

    function Uk(kk) {
      const [Rk, jk] = (0, rk.useState)((() => yk(kk)));
      return (0, rk.useEffect)((() => {
        const Rk = kk.subscribe((() => {
          jk(yk(kk))
        }));
        return kk.refresh(), Rk
      }), [kk]), Rk
    }
  },
  42470: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk,
      e: () => yk,
      i: () => Uk,
      j: () => Gk,
      k: () => Ak,
      o: () => ck,
      s: () => Ck,
      w: () => Ek,
      y: () => Lk
    });
    var rk = jk(76),
      Yk = jk(39),
      Qk = jk(117);
    class wk {
      constructor(kk, Rk, jk) {
        let rk = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this.storageKey = kk, this.defaultValue = Rk, this.parse = jk, this.canChange = rk, this.value = null, this.listeners = new Set, this.get = () => {
          if (!this.canChange) return this.defaultValue;
          var kk;
          null === this.value && (this.value = null !== (kk = this.parse(Yk.k.getItem(this.storageKey))) && void 0 !== kk ? kk : this.defaultValue);
          return this.value
        }, this.set = kk => {
          this.value = kk, Yk.k.setItem(this.storageKey, kk);
          for (const Rk of this.listeners) Rk(kk)
        }
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
    }

    function Tk(kk) {
      return "boolean" === typeof kk ? kk : null
    }
    const ck = new wk("codeEditorLightMode", !1, Tk),
      yk = new wk("codeEditorAiHints", !0, Tk),
      Uk = new wk("codeEditorAiKeySafetyCheck", !0, Tk, Qk.featureFlags.isOwnTopLevelSite),
      Ak = new wk("codeEditorErrorNotes", !0, Tk),
      Ck = new wk("codeEditorLogNotes", !1, Tk),
      Ek = new wk("codeEditorWhatRan", !1, Tk),
      Gk = new wk("codeEditorConsoleShown", !0, Tk);

    function Lk(kk) {
      const [Rk, jk] = (0, rk.useState)(kk.get);
      return (0, rk.useEffect)((() => {
        const Rk = kk.subscribe(jk);
        return jk(kk.get()), Rk
      }), [kk]), [Rk, kk.set]
    }
  },
  42423: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => rk
    });
    const rk = "CodeEditorPopup"
  },
  42473: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => yk,
      g: () => ck
    });
    var rk = jk(1828),
      Yk = jk(42454),
      Qk = jk(42470),
      wk = jk(42423);

    function Tk(kk, Rk, jk) {
      kk ? jk(!0) : rk.NotificationProvider.showPromptPopup({
        title: Rk,
        confirmText: "general:yes",
        tone: "destructive",
        cancelText: "general:no",
        middleScreenPopupContainerClassName: wk.e
      }).getResult().then((kk => {
        !0 === kk && jk(!1)
      }))
    }

    function ck(kk) {
      Tk(kk, "aiHelperSafetyCheck:offWarning", (kk => {
        Yk.h.set(kk)
      }))
    }

    function yk(kk) {
      Tk(kk, "codeEditorAiKeySafetyCheck:offWarning", Qk.i.set)
    }
  },
  42499: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Yk,
      f: () => Qk,
      h: () => wk
    });
    var rk = jk(42387);

    function Yk(kk, Rk) {
      return "errors" === Rk ? (0, rk.m)(kk.kind) : "logs" !== Rk || ("log" === kk.kind || "result" === kk.kind)
    }

    function Qk(kk) {
      return "pending" === kk.verdict
    }

    function wk(kk) {
      return kk.findLast((kk => !Qk(kk)))
    }
  },
  42513: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Qk
    });
    var rk = jk(42387);

    function Yk(kk) {
      var Rk;
      let {
        kind: jk,
        text: rk,
        callback: Yk,
        codeBlock: Qk,
        location: wk
      } = kk;
      return JSON.stringify([jk, null !== Yk && void 0 !== Yk ? Yk : null, null !== Qk && void 0 !== Qk ? Qk : null, wk ? [wk.path, wk.line, null !== (Rk = wk.column) && void 0 !== Rk ? Rk : null] : null, rk])
    }
    class Qk {
      constructor() {
        this.nextEntryId = 1, this.outputRunEntryIds = new Map
      }
      forgetRepeats() {
        this.outputRunEntryIds.clear()
      }
      add(kk, Rk, jk, Qk, wk, Tk) {
        var ck, yk;
        const Uk = function(kk, Rk) {
            return "log" === kk ? Rk.replace(/^Log: /, "") : "error" === kk ? Rk.replace(rk.l, "") : Rk
          }(jk.kind, Qk),
          Ak = null !== (ck = jk.repeats) && void 0 !== ck ? ck : 1,
          Ck = null === (yk = jk.codeBlock) || void 0 === yk ? void 0 : yk.pos,
          Ek = Yk({
            kind: jk.kind,
            text: Uk,
            callback: jk.callback,
            codeBlock: Ck,
            location: jk.location
          }),
          Gk = this.outputRunEntryIds.get(Ek),
          Lk = void 0 === Gk ? -1 : kk.findIndex((kk => kk.id === Gk));
        if (-1 !== Lk) {
          const jk = {
            ...kk[Lk],
            count: kk[Lk].count + Ak,
            lastAt: Tk
          };
          return {
            entries: [...kk.slice(0, Lk), jk, ...kk.slice(Lk + 1)],
            runs: Rk
          }
        }
        const Dk = {
          id: this.nextEntryId++,
          kind: jk.kind,
          text: Uk,
          ...void 0 !== jk.callback ? {
            callback: jk.callback
          } : {},
          ...Ck ? {
            codeBlock: Ck
          } : {},
          ...jk.location ? {
            location: jk.location
          } : {},
          count: Ak,
          lastAt: Tk,
          runId: wk
        };
        if (this.outputRunEntryIds.set(Ek, Dk.id), kk.length < 500) return {
          entries: [...kk, Dk],
          runs: Rk
        };
        const bk = [...kk, Dk],
          Bk = bk.findIndex((kk => {
            let {
              kind: Rk
            } = kk;
            return !(0, rk.m)(Rk)
          })),
          Ik = -1 === Bk ? 0 : Bk,
          dk = bk[Ik],
          lk = [...bk.slice(0, Ik), ...bk.slice(Ik + 1)],
          Sk = Yk(dk);
        return this.outputRunEntryIds.get(Sk) === dk.id && this.outputRunEntryIds.delete(Sk), {
          entries: lk,
          runs: Rk.filter((kk => kk.id >= lk[0].runId))
        }
      }
    }
  },
  42504: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => yk,
      f: () => Uk
    });
    var rk = jk(42387),
      Yk = jk(5561),
      Qk = jk(3414),
      wk = jk(42513),
      Tk = jk(42499),
      ck = jk(42516);
    const yk = 2e4;
    const Uk = new class {
      constructor(kk) {
        this.deps = kk, this.state = {
          entries: [],
          runs: [],
          activity: null
        }, this.listeners = new Set, this.errorListeners = new Set, this.stopListening = [], this.nextRunId = 1, this.entryMerger = new wk.b, this.outputLoad = null, this.lateRunId = null, this.leaveArmed = !1, this.getState = () => this.state, this.subscribe = kk => (this.listeners.add(kk), this.listen(), () => {
          this.listeners.delete(kk), this.stopIfUnheard()
        }), this.subscribeErrors = kk => (this.errorListeners.add(kk), this.listen(), () => {
          this.errorListeners.delete(kk), this.stopIfUnheard()
        })
      }
      startRun() {
        this.addRun("pending", !0), this.deps.setTimeout((() => {
          this.settleUnansweredRuns()
        }), yk)
      }
      clear() {
        var kk, Rk;
        this.entryMerger.forgetRepeats();
        const jk = null !== (kk = null === (Rk = (0, Tk.h)(this.state.runs)) || void 0 === Rk ? void 0 : Rk.id) && void 0 !== kk ? kk : 0,
          rk = this.state.runs.filter((kk => kk.id >= jk));
        this.setState({
          ...this.state,
          entries: [],
          runs: rk
        })
      }
      listen() {
        this.stopListening.length > 0 || (this.stopListening = [this.deps.source.subscribeChat((kk => {
          this.addLine(kk)
        })), this.deps.source.subscribeActivity((kk => {
          this.addActivity(kk)
        }))])
      }
      stopIfUnheard() {
        if (!(this.listeners.size > 0 || this.errorListeners.size > 0)) {
          for (const kk of this.stopListening) kk();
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
      withoutEmptyRuns(kk) {
        const Rk = (0, Tk.h)(this.state.runs),
          jk = new Set(this.state.entries.map((kk => kk.runId)));
        return kk.filter((kk => (0, Tk.f)(kk) || kk === Rk || jk.has(kk.id)))
      }
      addRun(kk, Rk) {
        this.armLeave();
        const jk = "pending" === kk,
          rk = this.withoutEmptyRuns(this.state.runs),
          Yk = rk.findIndex(Tk.f),
          Qk = jk || -1 === Yk ? rk.length : Yk,
          wk = Qk === rk.length ? this.nextRunId : rk[Qk].id;
        this.nextRunId++;
        const ck = {
            id: wk,
            startedAt: this.deps.now(),
            verdict: kk,
            callbacks: [],
            mine: Rk
          },
          yk = rk.slice(Qk).map((kk => ({
            ...kk,
            id: kk.id + 1
          }))),
          Uk = [...rk.slice(0, Qk), ck, ...yk];
        return jk ? this.setState({
          ...this.state,
          runs: Uk
        }) : this.beginOutputRun(Uk, kk), wk
      }
      beginOutputRun(kk, Rk) {
        this.entryMerger.forgetRepeats(), this.setState({
          ...this.state,
          runs: kk,
          activity: "notStarted" === Rk ? this.state.activity : null
        })
      }
      updateRun(kk, Rk) {
        const jk = this.state.runs.map((jk => jk.id === kk ? {
          ...jk,
          ...Rk
        } : jk));
        this.setState({
          ...this.state,
          runs: jk
        })
      }
      answerRun(kk) {
        var Rk, jk, rk;
        const Yk = this.state.runs.at(-1),
          Qk = (null === Yk || void 0 === Yk ? void 0 : Yk.id) === this.lateRunId && "unchanged" === Yk.verdict && this.deps.now() - Yk.startedAt < 6e4,
          wk = null !== (Rk = this.state.runs.findLast(Tk.f)) && void 0 !== Rk ? Rk : Qk ? Yk : void 0;
        if (!wk) return null;
        this.lateRunId = null;
        const ck = null !== (jk = null === (rk = (0, Tk.h)(this.state.runs)) || void 0 === rk ? void 0 : rk.callbacks) && void 0 !== jk ? jk : [];
        return this.beginOutputRun(this.state.runs.map((Rk => Rk === wk ? {
          ...Rk,
          verdict: kk,
          callbacks: []
        } : (0, Tk.f)(Rk) ? {
          ...Rk,
          verdict: "unchanged",
          callbacks: ck
        } : Rk)), kk), wk.id
      }
      settleUnansweredRuns() {
        var kk, Rk;
        const jk = this.deps.now(),
          rk = this.state.runs.filter((kk => (0, Tk.f)(kk) && jk - kk.startedAt >= yk));
        if (0 === rk.length) {
          const kk = this.state.runs.find(Tk.f);
          return void(kk && this.deps.setTimeout((() => {
            this.settleUnansweredRuns()
          }), kk.startedAt + yk - jk))
        }
        const Yk = null !== (kk = null === (Rk = (0, Tk.h)(this.state.runs)) || void 0 === Rk ? void 0 : Rk.callbacks) && void 0 !== kk ? kk : [];
        this.entryMerger.forgetRepeats(), this.lateRunId = rk[rk.length - 1].id;
        const Qk = this.state.runs.map((kk => rk.includes(kk) ? {
          ...kk,
          verdict: "unchanged",
          callbacks: Yk
        } : kk));
        this.setState({
          ...this.state,
          runs: Qk
        })
      }
      followLoad(kk, Rk) {
        var jk;
        const rk = this.outputLoad;
        if (null !== rk && kk <= rk.load && (null !== rk.runId || !Rk)) return this.outputLoad = {
          ...rk,
          started: rk.started || Rk
        }, this.outputLoad;
        const Yk = null === rk && !Rk && !this.state.runs.some(Tk.f) ? null : null !== (jk = this.answerRun("running")) && void 0 !== jk ? jk : this.addRun("running", !1);
        return this.outputLoad = {
          load: kk,
          runId: Yk,
          started: Rk
        }, this.outputLoad
      }
      addLine(kk) {
        var Rk;
        let {
          content: jk,
          worldCodeOutput: Qk
        } = kk;
        if (!Qk) return;
        this.armLeave();
        const wk = void 0 === Qk.load ? null : this.followLoad(Qk.load, "started" === Qk.kind);
        if ("started" === Qk.kind) {
          var ck;
          if (wk && null !== wk.runId) this.updateRun(wk.runId, {
            verdict: "running",
            callbacks: null !== (ck = Qk.callbacks) && void 0 !== ck ? ck : [],
            mine: !0 === Qk.submittedByYou
          });
          return
        }
        const yk = "notStarted" === Qk.kind || "error" === Qk.kind && Qk.callback === rk.i;
        wk && null !== wk.runId && yk && !wk.started ? this.updateRun(wk.runId, {
          verdict: "failed",
          callbacks: []
        }) : "notStarted" !== Qk.kind || null !== (null === wk || void 0 === wk ? void 0 : wk.runId) && (wk || null !== this.answerRun("notStarted")) || this.addRun("notStarted", !1);
        const Uk = (0, Yk.d)(jk),
          Ak = (0, Tk.h)(this.state.runs),
          Ck = null !== (Rk = null === Ak || void 0 === Ak ? void 0 : Ak.id) && void 0 !== Rk ? Rk : 0,
          Ek = (0, rk.m)(Qk.kind),
          {
            entries: Gk,
            runs: Lk
          } = this.entryMerger.add(this.state.entries, this.state.runs, Qk, Uk, Ck, this.deps.now());
        if (this.setState({
            ...this.state,
            entries: Gk,
            runs: Lk
          }), Ek) {
          var Dk;
          const kk = {
            text: Uk,
            runId: Ck,
            mine: null !== (Dk = null === Ak || void 0 === Ak ? void 0 : Ak.mine) && void 0 !== Dk && Dk
          };
          for (const Rk of this.errorListeners) Rk(kk)
        }
      }
      addActivity(kk) {
        let {
          load: Rk,
          windowMs: jk,
          callbacks: rk
        } = kk;
        if (this.armLeave(), this.followLoad(Rk, !1).load !== Rk) return;
        const Yk = this.deps.now(),
          Qk = {
            windowMs: jk,
            callbacks: rk.map((kk => {
              let {
                callback: Rk,
                runs: jk,
                recentRuns: rk,
                errors: Qk,
                ms: wk,
                lastRanMsAgo: Tk
              } = kk;
              return {
                callback: Rk,
                runs: jk,
                recentRuns: rk,
                errors: Qk,
                ms: wk,
                lastRanAt: null === Tk ? null : Yk - Tk
              }
            })).sort(((kk, Rk) => kk.callback.localeCompare(Rk.callback)))
          };
        this.setState({
          ...this.state,
          activity: Qk
        })
      }
      setState(kk) {
        this.state = kk;
        for (const Rk of this.listeners) Rk()
      }
    }({
      source: new ck.b,
      onNextLeave: Qk.b,
      now: Date.now,
      setTimeout: (kk, Rk) => {
        window.setTimeout(kk, Rk)
      }
    })
  },
  42516: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Yk
    });
    var rk = jk(29);
    class Yk {
      subscribeChat(kk) {
        return (0, rk.p)("chat", kk)
      }
      subscribeActivity(kk) {
        return (0, rk.p)("worldCodeCallbackActivity", kk)
      }
      subscribeRuns(kk) {
        return (0, rk.p)("codeBlockRun", kk)
      }
    }
  },
  42438: (kk, Rk, jk) => {
    jk.d(Rk, {
      B: () => ak,
      E: () => Ck,
      I: () => tk,
      M: () => nk,
      Q: () => Kk,
      S: () => Zk,
      e: () => Gk,
      g: () => ck,
      j: () => Lk,
      n: () => pk,
      p: () => Tk,
      q: () => Uk,
      r: () => Ek,
      t: () => Dk,
      v: () => dk,
      y: () => zk
    });
    var rk = jk(4309),
      Yk = jk(42432);
    const Qk = "bloxd-world-code-directory-sync",
      wk = "handles",
      Tk = "[INVALID SCHEMATIC PLACEHOLDER]";

    function ck(kk, Rk) {
      return `${kk}::${Rk}`
    }
    const yk = new Set(["node_modules", ".git"]);

    function Uk() {
      return "undefined" !== typeof window && "function" === typeof window.showDirectoryPicker
    }

    function Ak() {
      return new Promise(((kk, Rk) => {
        const jk = indexedDB.open(Qk, 1);
        jk.onupgradeneeded = () => {
          const kk = jk.result;
          kk.objectStoreNames.contains(wk) || kk.createObjectStore(wk)
        }, jk.onsuccess = () => {
          kk(jk.result)
        }, jk.onerror = () => {
          var kk;
          Rk(null !== (kk = jk.error) && void 0 !== kk ? kk : new Error("Failed to open directory sync IndexedDB"))
        }
      }))
    }
    async function Ck(kk, Rk) {
      const jk = await Ak();
      try {
        await new Promise(((rk, Yk) => {
          const Qk = jk.transaction(wk, "readwrite");
          Qk.objectStore(wk).put(Rk, kk), Qk.oncomplete = () => {
            rk()
          }, Qk.onerror = () => {
            var kk;
            Yk(null !== (kk = Qk.error) && void 0 !== kk ? kk : new Error("Failed to store directory handle"))
          }
        }))
      } finally {
        jk.close()
      }
    }
    async function Ek(kk) {
      const Rk = await Ak();
      try {
        return await new Promise(((jk, rk) => {
          const Yk = Rk.transaction(wk, "readonly").objectStore(wk).get(kk);
          Yk.onsuccess = () => {
            var kk;
            jk(null !== (kk = Yk.result) && void 0 !== kk ? kk : null)
          }, Yk.onerror = () => {
            var kk;
            rk(null !== (kk = Yk.error) && void 0 !== kk ? kk : new Error("Failed to load directory handle"))
          }
        }))
      } finally {
        Rk.close()
      }
    }
    async function Gk(kk) {
      const Rk = await Ak();
      try {
        await new Promise(((jk, rk) => {
          const Yk = Rk.transaction(wk, "readwrite");
          Yk.objectStore(wk).delete(kk), Yk.oncomplete = () => {
            jk()
          }, Yk.onerror = () => {
            var kk;
            rk(null !== (kk = Yk.error) && void 0 !== kk ? kk : new Error("Failed to clear directory handle"))
          }
        }))
      } finally {
        Rk.close()
      }
    }
    async function Lk(kk) {
      const Rk = {
        mode: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "readwrite"
      };
      return "granted" === await kk.queryPermission(Rk) || "granted" === await kk.requestPermission(Rk)
    }
    async function Dk(kk) {
      if (!Uk()) return null;
      try {
        const Rk = await window.showDirectoryPicker({
          mode: "readwrite"
        });
        return await Ck(kk, Rk), Rk
      } catch (Rk) {
        if (function(kk) {
            return kk instanceof DOMException && "AbortError" === kk.name
          }(Rk)) return null;
        throw Rk
      }
    }

    function bk(kk) {
      return kk.startsWith(".") || yk.has(kk)
    }

    function Bk(kk) {
      if (!kk) return !0;
      const Rk = kk.split("/");
      for (const jk of Rk)
        if ("" === jk || "." === jk || ".." === jk) return !1;
      return !0
    }
    async function Ik(kk, Rk, jk) {
      for await (const [Qk, wk] of kk.entries()) {
        if ("directory" === wk.kind) {
          if (bk(Qk)) continue;
          const kk = Rk ? `${Rk}/${Qk}` : Qk;
          if (!Bk(kk)) continue;
          await Ik(wk, kk, jk);
          continue
        }
        const kk = Rk ? `${Rk}/${Qk}` : Qk;
        if (!(0, rk.s)(kk) && !(0, Yk.c)(kk)) continue;
        const Tk = await wk.getFile();
        jk[kk] = (0, Yk.c)(kk) ? await Fk(Tk) : await Tk.text()
      }
    }
    async function dk(kk) {
      const Rk = {};
      return await Ik(kk, "", Rk), Rk
    }

    function lk(kk) {
      return !(!kk || kk !== kk.trim() || kk.startsWith("/") || kk.includes("\\") || kk.includes("\0")) && Bk(kk)
    }
    async function Sk(kk, Rk, jk) {
      const rk = Rk.split("/"),
        Yk = rk[rk.length - 1];
      let Qk = kk;
      for (let wk = 0; wk < rk.length - 1; wk++) Qk = await Qk.getDirectoryHandle(rk[wk], {
        create: jk
      });
      return {
        dir: Qk,
        fileName: Yk
      }
    }
    async function qk(kk, Rk, jk) {
      if (!lk(Rk)) throw new Error(`Refusing to write unsafe path: ${Rk}`);
      const {
        dir: rk,
        fileName: Yk
      } = await Sk(kk, Rk, !0), Qk = await rk.getFileHandle(Yk, {
        create: !0
      }), wk = await Qk.createWritable();
      await wk.write(jk), await wk.close()
    }
    async function nk(kk, Rk, jk) {
      const rk = await async function(kk, Rk) {
        if (!lk(Rk)) return null;
        try {
          const {
            dir: jk,
            fileName: rk
          } = await Sk(kk, Rk, !1), Yk = await jk.getFileHandle(rk), Qk = await Yk.getFile();
          return await Qk.text()
        } catch (jk) {
          if (jk instanceof DOMException && ("NotFoundError" === jk.name || "NotAllowedError" === jk.name)) return null;
          throw jk
        }
      }(kk, Rk);
      rk !== jk && await qk(kk, Rk, jk)
    }
    async function Kk(kk, Rk, jk) {
      if (!(0, rk.s)(Rk) && !(0, Yk.c)(Rk)) throw new Error(`Refusing to write non-allowlisted path: ${Rk}`);
      if ((0, Yk.c)(Rk)) {
        if (await Hk(kk, Rk) === Tk) throw new Error(`Move the binary schematic ${Rk} outside the linked folder before syncing its placeholder`)
      }
      await qk(kk, Rk, jk)
    }
    async function ak(kk, Rk) {
      if (!lk(Rk)) throw new Error(`Refusing to remove unsafe path: ${Rk}`);
      try {
        const {
          dir: jk,
          fileName: rk
        } = await Sk(kk, Rk, !1);
        await jk.removeEntry(rk)
      } catch (jk) {
        if (jk instanceof DOMException && ("NotFoundError" === jk.name || "NotAllowedError" === jk.name)) return;
        throw jk
      }
    }
    async function pk(kk, Rk) {
      if (!lk(Rk)) return null;
      try {
        const jk = Rk.split("/");
        let rk = kk;
        for (const kk of jk) rk = await rk.getDirectoryHandle(kk);
        return rk
      } catch (jk) {
        if (jk instanceof DOMException && ("NotFoundError" === jk.name || "NotAllowedError" === jk.name)) return null;
        throw jk
      }
    }
    async function zk(kk, Rk) {
      if ((0, rk.s)(Rk) || (0, Yk.c)(Rk)) {
        if ((0, Yk.c)(Rk)) {
          if (await Hk(kk, Rk) === Tk) throw new Error(`Refusing to remove a binary schematic: ${Rk}`)
        }
        await ak(kk, Rk)
      }
    }
    async function Fk(kk) {
      if (kk.size > 64) return Tk;
      const Rk = await kk.text();
      return Array.from(Rk).some((kk => {
        const Rk = kk.charCodeAt(0);
        return Rk < 9 || Rk > 13 && Rk < 32 || 65533 === Rk
      })) ? Tk : Rk
    }
    async function Hk(kk, Rk) {
      try {
        const {
          dir: jk,
          fileName: rk
        } = await Sk(kk, Rk, !1);
        return await Fk(await (await jk.getFileHandle(rk)).getFile())
      } catch (jk) {
        if (jk instanceof DOMException && "NotFoundError" === jk.name) return null;
        throw jk
      }
    }
    async function Zk(kk, Rk) {
      const jk = await dk(kk);
      for (const rk of Object.keys(jk)) rk in Rk || (0, Yk.c)(rk) || await zk(kk, rk);
      for (const [Qk, wk] of Object.entries(Rk))((0, rk.s)(Qk) || (0, Yk.c)(Qk)) && await Kk(kk, Qk, wk)
    }

    function tk(kk, Rk) {
      var jk, rk;
      let Yk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Qk = null !== (jk = Yk.debounceMs) && void 0 !== jk ? jk : 300,
        wk = null !== (rk = Yk.pollMs) && void 0 !== rk ? rk : 1e3;
      let Tk = !1,
        ck = null,
        yk = null,
        Uk = null;
      const Ak = () => {
          Tk || (ck && clearTimeout(ck), ck = setTimeout((() => {
            ck = null, Ck()
          }), Qk))
        },
        Ck = async () => {
          if (!Tk) try {
            if (!await Lk(kk, "readwrite")) return;
            const jk = await dk(kk);
            Tk || Rk(jk)
          } catch (jk) {
            console.error("[WorldCodeDirectorySync] Failed to read watched directory", jk)
          }
        };
      Ck();
      const Ek = window.FileSystemObserver;
      if (Ek) try {
        Uk = new Ek((() => {
          Ak()
        })), Uk.observe(kk, {
          recursive: !0
        })
      } catch (Gk) {
        console.warn("[WorldCodeDirectorySync] FileSystemObserver unavailable, falling back to polling", Gk), Uk = null
      }
      return Uk || (yk = setInterval((() => {
        Ak()
      }), wk)), () => {
        Tk = !0, ck && clearTimeout(ck), yk && clearInterval(yk), Uk && Uk.disconnect()
      }
    }
  },
  42060: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Bk
    });
    var rk = jk(1606),
      Yk = jk(76),
      Qk = jk(94),
      wk = jk(1528),
      Tk = jk(1383),
      ck = jk.n(Tk),
      yk = jk(2375),
      Uk = jk(1867),
      Ak = jk(1618),
      Ck = jk(1995),
      Ek = jk(2293),
      Gk = jk(1992),
      Lk = jk(1967),
      Dk = jk(1413);
    const bk = 14;

    function Bk(kk) {
      let {
        className: Rk,
        triggerElementRef: jk,
        options: Tk
      } = kk;
      const {
        t: Bk
      } = (0, wk.D)(), [Ik, dk] = (0, Yk.useState)(!1), [lk, Sk] = (0, Yk.useState)({
        x: 0,
        y: 0
      }), qk = (0, Yk.useRef)(null);
      (0, Yk.useEffect)((() => {
        let kk = null;
        const Rk = Rk => {
            kk = {
              x: Rk.clientX,
              y: Rk.clientY
            }
          },
          rk = Rk => {
            if (null === kk || !(0, Gk.d)(kk, Rk)) return;
            kk = null;
            const jk = bk * (0, yk.getRemInPx)();
            Sk({
              x: Math.min(Rk.clientX, window.innerWidth - jk - 5),
              y: Rk.clientY
            }), dk((kk => !kk))
          },
          Yk = kk => {
            var Rk;
            null !== (Rk = qk.current) && void 0 !== Rk && Rk.contains(kk.relatedTarget) || dk(!1)
          },
          Qk = jk.current;
        return Qk.addEventListener("pointerdown", Rk), Qk.addEventListener("pointerup", rk), Qk.addEventListener("mouseleave", Yk), () => {
          Qk.removeEventListener("pointerdown", Rk), Qk.removeEventListener("pointerup", rk), Qk.removeEventListener("mouseleave", Yk)
        }
      }), [jk]), (0, Yk.useEffect)((() => {
        if (Ik) return (0, Ek.c)("pointerdown", (kk => {
          !qk.current || qk.current.contains(kk.target) || jk.current.contains(kk.target) || dk(!1)
        }))
      }), [Ik, jk]), (0, Yk.useLayoutEffect)((() => {
        if (!Ik || !qk.current) return;
        const kk = qk.current.getBoundingClientRect().height,
          Rk = Math.max(5, window.innerHeight - kk - 5);
        lk.y > Rk && Sk({
          x: lk.x,
          y: Rk
        })
      }), [Ik, lk]), (0, Ak.y)("popup", qk, (() => {
        dk(!1)
      }), Ik);
      const nk = Tk.filter((kk => !1 !== kk.show));
      return Ik && 0 !== nk.length ? (0, Qk.createPortal)((0, Dk.jsx)(rk.b, {
        level: 3,
        surface: "raised",
        ref: qk,
        className: ck()("FloatingActions", {
          [Rk]: Rk
        }),
        style: {
          width: `${bk}rem`,
          top: lk.y,
          left: lk.x
        },
        children: nk.map((kk => {
          let {
            icon: Rk,
            text: jk,
            onPointerDown: rk,
            analyticsClick: Yk
          } = kk;
          return (0, Dk.jsxs)("div", {
            className: "FloatingAction",
            "data-pad-focusable": !0,
            onPointerUp: kk => {
              void 0 !== Yk && (0, Ck.reportAnalyticsClick)(Yk), rk(kk), dk(!1), kk.stopPropagation()
            },
            children: [(0, Dk.jsx)(Uk.e, {
              name: Rk
            }), (0, Dk.jsx)("div", {
              children: Bk(jk)
            })]
          }, jk)
        }))
      }), (0, Lk.d)()) : null
    }
  },
  42064: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Ak
    });
    var rk = jk(2633),
      Yk = jk(4334),
      Qk = jk(42072),
      wk = jk(42081);
    const Tk = {
      kick: "lobbyManageEntry:kicked",
      ban: "lobbyManageEntry:banned",
      unban: "lobbyManageEntry:unbanned"
    };

    function ck(kk, Rk) {
      return async () => function(kk, Rk, jk) {
        return null === Rk ? {
          message: {
            key: "lobbyManageEntry:noAnswer"
          },
          next: null
        } : Rk.ok ? {
          message: {
            key: Tk[kk.type]
          },
          next: jk
        } : {
          message: {
            fromServer: Rk.message
          },
          next: null
        }
      }(kk, await (0, Qk.f)(kk), Rk())
    }

    function yk(kk) {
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
        run: ck({
          type: "ban",
          name: kk
        }, (() => function(kk) {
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
            run: ck({
              type: "unban",
              name: kk
            }, (() => null))
          }
        }(kk)))
      }
    }

    function Uk(kk, Rk) {
      if (null === kk) return [];
      const jk = [],
        rk = function(kk, Rk) {
          var jk, rk;
          return null !== (jk = null !== (rk = kk.here.find((kk => kk.name === Rk))) && void 0 !== rk ? rk : kk.away.find((kk => kk.name === Rk))) && void 0 !== jk ? jk : null
        }(kk, Rk);
      var Qk, Tk;
      null !== rk && void 0 !== rk && rk.can.kick && jk.push((Qk = Rk, Tk = rk.can.ban, {
        kind: "act",
        icon: "person-falling-burst",
        text: "lobbyManageEntry:kick",
        destructive: !1,
        confirm: null,
        analyticsClick: {
          id: "lobby_manage.kick",
          value: "profile_card"
        },
        run: ck({
          type: "kick",
          name: Qk
        }, (() => Tk ? yk(Qk) : null))
      })), null !== rk && void 0 !== rk && rk.can.ban && jk.push(yk(Rk));
      const Uk = null !== rk && (0, wk.l)(rk).length > 0;
      let Ak = "lobbyManageEntry:manageLobby";
      return Uk && (Ak = "none" === rk.role ? "lobbyManageEntry:giveRole" : "lobbyManageEntry:changeRole"), jk.push({
        kind: "leave",
        icon: "users-gear",
        text: Ak,
        destructive: !1,
        onClick: () => {
          (0, Yk.g)({
            page: "players",
            focusName: Rk,
            source: Uk ? "profile_card_role" : "profile_card"
          })
        }
      }), jk
    }

    function Ak(kk) {
      var Rk;
      return Uk(null !== (Rk = rk.c.get("lobbyManage")) && void 0 !== Rk ? Rk : null, kk)
    }
  },
  42072: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Uk,
      f: () => ck
    });
    var rk = jk(1995),
      Yk = jk(2633),
      Qk = jk(2604);
    const wk = 1e4;
    let Tk = 0;

    function ck(kk) {
      const Rk = ++Tk;
      return new Promise((jk => {
        const Tk = Rk => {
            ck(), clearTimeout(yk), !1 === (null === Rk || void 0 === Rk ? void 0 : Rk.ok) && (0, rk.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: kk.type
            }), jk(Rk)
          },
          ck = Yk.c.subscribe("lobbyManage", (kk => {
            const jk = function(kk, Rk) {
              var jk;
              return null !== (jk = null === kk || void 0 === kk ? void 0 : kk.results.find((kk => kk.requestId === Rk))) && void 0 !== jk ? jk : null
            }(kk, Rk);
            null !== jk && Tk(jk)
          })),
          yk = setTimeout((() => {
            Tk(null)
          }), wk);
        Qk.gameBridge.send("lobbyManage", {
          ...kk,
          requestId: Rk
        })
      }))
    }
    const yk = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class Uk {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ck;
        this.onChange = kk, this.sendAction = Rk, this.pending = new Map, this.statuses = new Map
      }
      send(kk, Rk, jk) {
        var rk;
        return this.statuses.delete(Rk), this.pending.set(Rk, (null !== (rk = this.pending.get(Rk)) && void 0 !== rk ? rk : 0) + 1), this.sendAction(kk).then((kk => {
          var rk;
          const Yk = null !== kk && void 0 !== kk ? kk : {
              requestId: -1,
              ok: !1,
              message: yk
            },
            Qk = (null !== (rk = this.pending.get(Rk)) && void 0 !== rk ? rk : 1) - 1;
          Qk > 0 ? this.pending.set(Rk, Qk) : this.pending.delete(Rk);
          const wk = !Yk.ok || Yk.message.length > 0 ? Yk.message : null === jk ? null : [jk];
          return null !== wk && this.statuses.set(Rk, {
            ok: Yk.ok,
            text: wk,
            until: Date.now() + 4e3
          }), this.onChange(), Yk
        }))
      }
      show(kk, Rk) {
        this.statuses.set(kk, {
          ...Rk,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(kk) {
        for (const [Rk, jk] of this.statuses) jk.until <= kk && this.statuses.delete(Rk)
      }
      nextDeadline() {
        let kk = null;
        for (const jk of this.statuses.values()) {
          var Rk;
          kk = Math.min(null !== (Rk = kk) && void 0 !== Rk ? Rk : 1 / 0, jk.until)
        }
        return kk
      }
      statusOf(kk, Rk) {
        const jk = this.statuses.get(kk);
        return !jk || jk.until <= Rk ? null : {
          ok: jk.ok,
          text: jk.text
        }
      }
      isPending(kk) {
        return this.pending.has(kk)
      }
    }
  },
  42081: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Tk,
      e: () => Ak,
      i: () => Uk,
      l: () => yk,
      p: () => wk,
      t: () => rk,
      w: () => Qk
    });
    const rk = 2;

    function Yk(kk, Rk, jk) {
      const rk = kk.filter((kk => kk.name !== Rk)),
        Yk = rk.filter((kk => "none" === kk.role)).sort(((kk, Rk) => Rk.at - kk.at)),
        Qk = rk.filter((kk => "none" !== kk.role)).sort(((kk, Rk) => jk.indexOf(kk.role) - jk.indexOf(Rk.role) || Rk.at - kk.at));
      return [...kk.some((kk => kk.name === Rk)) && null !== Rk ? [Rk] : [], ...[...Yk, ...Qk].map((kk => kk.name))]
    }

    function Qk(kk, Rk) {
      const jk = kk.banned.map((kk => kk.name)),
        rk = new Set(jk);
      return {
        here: Yk(kk.here, Rk, kk.roles.map((kk => kk.role))),
        away: kk.away.filter((kk => !rk.has(kk.name))).map((kk => kk.name)),
        banned: jk
      }
    }

    function wk(kk, Rk, jk) {
      const rk = new Set([...kk.here, ...kk.away, ...kk.banned]),
        Yk = Qk(Rk, jk),
        wk = Rk => {
          const jk = Yk[Rk].filter((kk => !rk.has(kk)));
          for (const kk of jk) rk.add(kk);
          return [...kk[Rk], ...jk]
        };
      return {
        here: wk("here"),
        away: wk("away"),
        banned: wk("banned")
      }
    }

    function Tk(kk, Rk) {
      const jk = kk.here.find((kk => kk.name === Rk));
      if (jk) return {
        section: "here",
        player: jk
      };
      const rk = kk.banned.find((kk => kk.name === Rk));
      if (rk) return {
        section: "banned",
        bannedAt: rk.at
      };
      const Yk = kk.away.find((kk => kk.name === Rk));
      return Yk ? {
        section: "away",
        player: Yk
      } : {
        section: "gone"
      }
    }
    const ck = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function yk(kk) {
      const Rk = kk.can.roles.filter((Rk => "none" !== Rk || "none" !== kk.role));
      return Rk.some((Rk => Rk !== kk.role)) ? Rk : []
    }

    function Uk(kk, Rk) {
      if ("banned" === kk.section) return {
        ...ck,
        unban: !0
      };
      if ("gone" === kk.section) return ck;
      const {
        player: jk
      } = kk, rk = "here" === kk.section, Yk = yk(jk), Qk = rk && Rk && null !== jk.gamemode && jk.can.gamemode;
      return {
        gamemode: Qk,
        roles: Yk,
        fixedRole: 0 !== Yk.length || "none" === jk.role && !Qk ? null : jk.role,
        kick: rk && jk.can.kick,
        ban: jk.can.ban,
        unban: !1
      }
    }

    function Ak(kk, Rk) {
      return kk.here.filter((kk => kk.name !== Rk && "none" === kk.role && kk.can.kick)).length
    }
  },
  42446: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk,
      g: () => Tk
    });
    var rk = jk(76),
      Yk = jk(4311),
      Qk = jk(42072);

    function wk() {
      const kk = (0, Yk.i)("lobbyManage"),
        [Rk, jk] = (0, rk.useReducer)((kk => kk + 1), 0),
        [wk] = (0, rk.useState)((() => new Qk.e(jk)));
      return (0, rk.useEffect)((() => {
        const kk = wk.nextDeadline();
        if (null === kk) return;
        const Rk = setTimeout((() => {
          wk.expire(Date.now()), jk()
        }), Math.max(0, kk - Date.now()));
        return () => {
          clearTimeout(Rk)
        }
      })), (0, rk.useMemo)((() => null === kk ? null : {
        state: kk,
        send: (kk, Rk, rk) => {
          const Yk = wk.send(kk, Rk, null !== rk && void 0 !== rk ? rk : null);
          return jk(), Yk
        },
        statusOf: kk => wk.statusOf(kk, Date.now()),
        showStatus: (kk, Rk) => {
          wk.show(kk, Rk)
        },
        isPending: kk => wk.isPending(kk)
      }), [kk, Rk, wk])
    }

    function Tk() {
      const [kk, Rk] = (0, rk.useState)(new Map);
      return {
        get: Rk => kk.get(Rk),
        hold: (0, rk.useCallback)(((kk, jk, rk) => {
          Rk((Rk => new Map(Rk).set(kk, jk))), rk.then((() => {
            Rk((Rk => {
              const jk = new Map(Rk);
              return jk.delete(kk), jk
            }))
          }))
        }), [])
      }
    }
  },
  38551: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Ck,
      e: () => Gk
    });
    var rk = jk(76),
      Yk = jk(1828),
      Qk = jk(1528),
      wk = jk(1982),
      Tk = jk(6534),
      ck = jk(7947),
      yk = jk(1606),
      Uk = jk(1642),
      Ak = jk(1413);

    function Ck(kk) {
      let {
        loading: Rk,
        schematics: jk,
        onSchematicPicked: rk,
        selectedSchematicIdList: Yk = [],
        disableAutoExport: ck
      } = kk;
      const {
        t: yk
      } = (0, Qk.D)();
      return (0, Ak.jsxs)("div", {
        className: "SchematicList",
        children: [Rk && (0, Ak.jsx)(wk.c, {}), !Rk && 0 === jk.length && (0, Ak.jsx)("div", {
          className: "NoSchematicsText",
          children: yk("worldBuilder:noSavedSchematic")
        }), !Rk && jk.map((kk => (0, Ak.jsx)(Tk.e, {
          source: {
            type: "schematic",
            schematic: kk
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            rk(kk)
          },
          isSelected: Yk.includes(kk.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: kk.isAutoExported && ck,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, kk.schematicId)))]
      })
    }

    function Ek(kk) {
      let {
        ownedSchematics: Rk,
        currentWorldSchematicId: jk,
        onClose: Yk
      } = kk;
      const {
        t: wk
      } = (0, Qk.D)(), [Tk, Ek] = (0, rk.useState)(null);
      return (0, Ak.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === Tk && (0, Ak.jsxs)(Ak.Fragment, {
          children: [(0, Ak.jsx)(Uk.c, {
            role: "heading",
            "aria-level": 1,
            children: wk("worldBuilder:schematicList")
          }), (0, Ak.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, Ak.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: wk("worldBuilder:clickSchematicForOptions")
            }), (0, Ak.jsx)(yk.b, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, Ak.jsx)(Ck, {
                loading: !1,
                schematics: Rk,
                onSchematicPicked: kk => {
                  Ek(kk)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== Tk && (0, Ak.jsx)(ck.i, {
          schematic: Tk,
          inSourceWorld: Tk.schematicId === jk,
          onSchematicUpdate: kk => {
            Ek(kk)
          },
          onClose: () => {
            Ek(null), Yk()
          }
        })]
      })
    }

    function Gk(kk) {
      let {
        ownedSchematics: Rk,
        currentWorldSchematicId: jk,
        onClose: rk
      } = kk;
      Yk.NotificationProvider.showCustomPopup({
        body: kk => (0, Ak.jsx)(Ek, {
          ownedSchematics: Rk,
          currentWorldSchematicId: jk,
          onClose: kk
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: rk,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  38855: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => nk,
      e: () => Sk,
      f: () => qk,
      j: () => Gk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(76),
      wk = jk(94),
      Tk = jk(1847),
      ck = jk(1970),
      yk = jk(1842),
      Uk = jk(1618),
      Ak = jk(1528),
      Ck = jk(38860),
      Ek = jk(1413);

    function Gk(kk) {
      const [Rk, jk] = (0, Qk.useState)((() => (0, Ck.m)(kk)));
      return (0, Qk.useEffect)((() => (jk((0, Ck.m)(kk)), (0, Ck.M)((() => {
        jk((0, Ck.m)(kk))
      })))), [kk]), Rk
    }

    function Lk(kk, Rk) {
      "function" === typeof kk ? kk(Rk) : kk && (kk.current = Rk)
    }

    function Dk(kk) {
      let {
        tutorial: Rk,
        step: jk,
        enabled: rk = !0
      } = kk;
      const Yk = Gk(Rk);
      return rk && Yk === jk
    }

    function bk(kk, Rk) {
      const jk = (0, Ck.n)(kk),
        rk = jk.indexOf(Rk);
      return !jk.slice(rk + 1).some((Rk => (0, Ck.y)(kk, Rk)))
    }

    function Bk(kk, Rk, jk, rk) {
      let {
        tutorial: Yk,
        step: Qk,
        waitForClick: wk = !1,
        onPrevious: Tk
      } = kk;
      const ck = Rk && (0, Ck.v)(Yk, Qk),
        yk = Rk && !bk(Yk, Qk),
        Ak = wk ? rk : jk;
      let Ek = null;
      ck ? Ek = () => {
        null === Tk || void 0 === Tk || Tk(), (0, Ck.r)(Yk, Qk)
      } : yk && (Ek = () => {
        (0, Ck.l)(Yk)
      }), (0, Uk.y)("popup", null !== Ak && void 0 !== Ak ? Ak : jk, Ek, Rk && null !== Ak, null, ck ? void 0 : "controller:menusSkipTutorial")
    }

    function Ik(kk) {
      let {
        tutorial: Rk,
        step: jk,
        text: rk,
        waitForClick: Yk = !1,
        onPrevious: Qk
      } = kk;
      const {
        t: wk
      } = (0, Ak.D)(), Tk = bk(Rk, jk);
      return (0, Ek.jsxs)(Ek.Fragment, {
        children: [(0, Ek.jsx)("div", {
          className: "TutorialStepText",
          children: rk
        }), (0, Ek.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, Ck.v)(Rk, jk) && (0, Ek.jsx)(ck.e, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Qk || void 0 === Qk || Qk(), (0, Ck.r)(Rk, jk)
            },
            children: wk("tutorial:back")
          }), !Yk && (0, Ek.jsx)(ck.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Ck.f)(jk)
            },
            padDefaultFocus: !0,
            children: wk(Tk ? "tutorial:done" : "tutorial:next")
          }), !Tk && (0, Ek.jsx)(ck.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Ck.l)(Rk)
            },
            children: wk("tutorial:skip")
          })]
        })]
      })
    }
    const dk = 6;

    function lk(kk) {
      let {
        rect: Rk,
        margin: jk
      } = kk;
      const rk = Math.max(0, Rk.top - jk),
        Yk = Rk.bottom + jk,
        Qk = Math.max(0, Rk.left - jk),
        wk = Rk.right + jk;
      return (0, Ek.jsxs)(Ek.Fragment, {
        children: [(0, Ek.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: rk
          }
        }), (0, Ek.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Yk,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Ek.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: rk,
            left: 0,
            width: Qk,
            height: Yk - rk
          }
        }), (0, Ek.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: rk,
            left: wk,
            right: 0,
            height: Yk - rk
          }
        })]
      })
    }

    function Sk(kk) {
      let {
        target: Rk,
        placement: jk,
        boxRef: rk,
        className: ck,
        spotlight: Uk = !0,
        spotlightMargin: Ak = dk,
        children: Ck
      } = kk;
      const {
        getArrowProps: Gk,
        getTooltipProps: Lk,
        setTooltipRef: Dk,
        setTriggerRef: bk,
        update: Bk
      } = (0, Tk.d)({
        placement: jk,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, Ak]
      });
      (0, Qk.useLayoutEffect)((() => {
        bk(Rk)
      }), [Rk, bk]);
      const Ik = function(kk, Rk) {
        const [jk, rk] = (0, Qk.useState)(null);
        return (0, Qk.useEffect)((() => {
          if (!Rk || !kk) return void rk(null);
          let jk = 0,
            Yk = null;
          const Qk = () => {
            const Rk = kk.getBoundingClientRect();
            Yk && Rk.left === Yk.left && Rk.top === Yk.top && Rk.width === Yk.width && Rk.height === Yk.height || (Yk = Rk, rk(Rk)), jk = requestAnimationFrame(Qk)
          };
          return Qk(), () => {
            cancelAnimationFrame(jk)
          }
        }), [kk, Rk]), jk
      }(Rk, Uk);
      (0, Qk.useEffect)((() => {
        null === Bk || void 0 === Bk || Bk()
      }), [Ik, Bk]), (0, Qk.useEffect)((() => {
        if (Uk || !Rk || !Bk) return;
        const kk = new ResizeObserver((() => {
          Bk()
        }));
        return kk.observe(Rk), Rk.parentElement && kk.observe(Rk.parentElement), () => {
          kk.disconnect()
        }
      }), [Rk, Uk, Bk]), (0, Qk.useEffect)((() => {
        Uk && (null === Rk || void 0 === Rk || Rk.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [Rk, Uk]);
      const Sk = (0, Qk.useCallback)((kk => {
        Dk(kk), rk && (rk.current = kk)
      }), [Dk, rk]);
      return (0, wk.createPortal)((0, Ek.jsxs)(Ek.Fragment, {
        children: [Ik && (0, Ek.jsx)(lk, {
          rect: Ik,
          margin: Ak
        }), (0, Ek.jsxs)("div", {
          ref: Sk,
          ...Lk({
            className: Yk()("tooltip-container SmallTextLight TutorialStep", ck)
          }),
          children: [Ck, (0, Ek.jsx)("div", {
            ...Gk({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, yk.i)())
    }
    const qk = (0, Qk.forwardRef)((function(kk, Rk) {
      let {
        placement: jk = "right",
        children: rk,
        ...Yk
      } = kk;
      const wk = Dk(Yk),
        Tk = (0, Qk.useRef)(null),
        ck = (0, Qk.useRef)(null);
      Bk(Yk, wk, Tk, ck);
      const [yk, Uk] = (0, Qk.useState)(null), Ak = rk.ref, Ck = (0, Qk.useCallback)((kk => {
        ck.current = kk, Uk(kk), Lk(Rk, kk), Lk(Ak, kk)
      }), [Rk, Ak]);
      return (0, Ek.jsxs)(Ek.Fragment, {
        children: [(0, Qk.cloneElement)(rk, {
          ref: Ck
        }), wk && (0, Ek.jsx)(Sk, {
          target: yk,
          placement: jk,
          boxRef: Tk,
          children: (0, Ek.jsx)(Ik, {
            ...Yk
          })
        })]
      })
    }));

    function nk(kk) {
      const Rk = Dk(kk),
        jk = (0, Qk.useRef)(null);
      return Bk(kk, Rk, jk, null), Rk ? (0, wk.createPortal)((0, Ek.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Ek.jsx)("div", {
          ref: jk,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Ek.jsx)(Ik, {
            ...kk
          })
        })
      }), (0, yk.i)()) : null
    }
  },
  42407: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk
    });
    var rk = jk(2640),
      Yk = jk(2633),
      Qk = jk(2604);

    function wk() {
      var kk, Rk;
      const jk = null === (kk = Yk.c.get("shopInfo")) || void 0 === kk || null === (Rk = kk[rk.m]) || void 0 === Rk ? void 0 : Rk.items[rk.q];
      !jk || jk.hidden ? Qk.gameBridge.send("sendChatMessage", {
        TT: "//export",
        channelName: null
      }) : Qk.gameBridge.send("buyShopItem", {
        categoryKey: rk.m,
        itemKey: rk.q,
        userInput: ""
      })
    }
  },
  38860: (kk, Rk, jk) => {
    jk.d(Rk, {
      B: () => xk,
      F: () => Jk,
      H: () => Nk,
      L: () => Xk,
      M: () => vk,
      b: () => ck,
      f: () => zk,
      i: () => Tk,
      l: () => tk,
      m: () => ak,
      n: () => Sk,
      r: () => Zk,
      v: () => Hk,
      y: () => Kk
    });
    var rk = jk(39);
    const Yk = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Qk = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      wk = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Tk = Qk.filter((kk => "docsButton" !== kk)),
      ck = wk.filter((kk => "aiHelperButton" !== kk)),
      yk = "codeEditorTutorials",
      Uk = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      Ak = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let Ck = null,
      Ek = null;
    const Gk = new Set,
      Lk = new Set;
    let Dk = null;
    const bk = new Set,
      Bk = new Set;

    function Ik() {
      Bk.forEach((kk => {
        kk()
      }))
    }

    function dk() {
      if (!Ck) {
        const kk = rk.k.getItem(yk);
        Ck = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof kk && null !== kk ? kk : {}
        }
      }
      return Ck
    }

    function lk(kk) {
      const Rk = dk();
      Rk[kk] || (Ck = {
        ...Rk,
        [kk]: !0
      }, rk.k.setItem(yk, Ck))
    }

    function Sk(kk) {
      return "docsOverview" === kk ? Qk : "aiHelperOverview" === kk ? wk : Ek ? Yk[Ek] : []
    }

    function qk(kk) {
      return ("worldCodeButton" !== kk || !dk().worldCodeIntroShown) && !bk.has(kk)
    }

    function nk(kk) {
      var Rk;
      return (null === (Rk = Dk) || void 0 === Rk ? void 0 : Rk.name) === kk ? Dk.stepsDone : Gk
    }

    function Kk(kk, Rk) {
      if (! function(kk) {
          return Dk ? Dk.name === kk : "welcome" === kk
        }(kk) || !qk(Rk) || nk(kk).has(Rk)) return !1;
      if (Dk) return !0;
      const jk = Uk[Rk];
      return jk ? !dk()[jk] || Lk.has(Rk) : !dk()[Ak[kk]]
    }

    function ak(kk) {
      var Rk;
      return null !== (Rk = Sk(kk).find((Rk => Kk(kk, Rk)))) && void 0 !== Rk ? Rk : null
    }

    function pk(kk) {
      var Rk;
      lk(Ak[kk]), (null === (Rk = Dk) || void 0 === Rk ? void 0 : Rk.name) === kk && (Dk = null)
    }

    function zk(kk) {
      const Rk = (Dk ? [Dk.name] : ["welcome", "docsOverview"]).find((Rk => ak(Rk) === kk));
      if (!Rk) return;
      nk(Rk).add(kk);
      const jk = Uk[kk];
      jk && (lk(jk), Dk || Lk.add(kk)), null === ak(Rk) && pk(Rk), Ik()
    }

    function Fk(kk, Rk) {
      const jk = Sk(kk),
        rk = nk(kk);
      for (let Yk = jk.indexOf(Rk) - 1; Yk >= 0; Yk--)
        if (rk.has(jk[Yk]) && qk(jk[Yk])) return jk[Yk];
      return null
    }

    function Hk(kk, Rk) {
      return null !== Fk(kk, Rk)
    }

    function Zk(kk, Rk) {
      const jk = Fk(kk, Rk);
      jk && (nk(kk).delete(jk), Ik())
    }

    function tk(kk) {
      pk(kk), "welcome" === kk && Sk("welcome").forEach((kk => {
        const Rk = Uk[kk];
        Rk && lk(Rk)
      })), Ik()
    }

    function Xk(kk) {
      Dk = {
        name: kk,
        stepsDone: new Set
      }, Ik()
    }

    function xk() {
      (Dk || 0 !== Gk.size || 0 !== Lk.size) && (Dk = null, Gk.clear(), Lk.clear(), Ik())
    }

    function Jk(kk, Rk) {
      const jk = Rk ? kk : Ek === kk ? null : Ek;
      jk !== Ek && (Ek = jk, Ik())
    }

    function Nk(kk, Rk) {
      bk.has(kk) === Rk && (Rk ? bk.delete(kk) : bk.add(kk), Ik())
    }

    function vk(kk) {
      return Bk.add(kk), () => {
        Bk.delete(kk)
      }
    }
  },
  41517: (kk, Rk, jk) => {
    jk.d(Rk, {
      B: () => Uk,
      D: () => Ak,
      G: () => Ik,
      I: () => bk,
      J: () => Bk,
      K: () => lk,
      c: () => Yk,
      f: () => Gk,
      j: () => wk,
      m: () => Lk,
      p: () => dk,
      s: () => Ck,
      w: () => Sk,
      z: () => Qk
    });
    var rk = jk(2567);
    const Yk = [{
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

    function Qk(kk) {
      return (0, rk.m)(kk.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function wk(kk, Rk) {
      const {
        numLines: jk,
        charsPerLine: rk
      } = Yk[Rk];
      return qk(kk, jk, rk, !1)
    }
    const Tk = 7 / 8,
      ck = .25,
      yk = 8;

    function Uk(kk, Rk) {
      return {
        width: Math.min(kk, yk) - 2 * ck,
        height: Math.min(Rk, yk) - 2 * ck
      }
    }

    function Ak(kk, Rk, jk) {
      const rk = Uk(kk, Rk),
        {
          numLines: Qk,
          charsPerLine: wk
        } = Yk[jk];
      return {
        numLines: Math.max(1, Math.floor(Qk / Tk * rk.height)),
        charsPerLine: Math.max(1, Math.floor(wk * rk.width))
      }
    }

    function Ck(kk, Rk, jk, rk) {
      const {
        numLines: Yk,
        charsPerLine: Qk
      } = Ak(jk, rk, Rk);
      return qk(kk, Yk, Qk, !1)
    }
    const Ek = Math.max(...Yk.map(((kk, Rk) => {
        const {
          numLines: jk,
          charsPerLine: rk
        } = Ak(yk, yk, Rk);
        return jk * (3 * rk + 1)
      }))),
      Gk = (Math.max(17e3, Ek + 1e3), 32e3);

    function Lk(kk) {
      return kk.slice(0, Gk)
    }
    const Dk = 512e3,
      bk = 64,
      Bk = Dk;

    function Ik(kk) {
      const Rk = Math.max(0, Bk - kk);
      return Math.min(Dk, Rk)
    }

    function dk(kk, Rk) {
      return kk.slice(0, Ik(Rk))
    }
    const lk = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      YA: {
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

    function Sk(kk, Rk) {
      const {
        numLines: jk,
        charsPerLine: rk
      } = lk[Rk];
      return qk(kk, jk, rk, !1)
    }

    function qk(kk, Rk, jk, rk, Yk) {
      (Yk || rk) && (kk = kk.slice(0, null !== Yk && void 0 !== Yk ? Yk : Rk * jk));
      const Qk = kk.split("\n");
      if (Qk.length > Rk && Qk.splice(Rk, Qk.length - Rk), !rk)
        for (let wk = 0; wk < Qk.length; wk++) {
          const kk = Qk[wk];
          kk.length > jk && (Qk[wk] = kk.substring(0, jk), Qk.length < Rk && Qk.splice(wk + 1, 0, kk.substring(jk)))
        }
      return Qk.join("\n")
    }
  },
  42490: (kk, Rk, jk) => {
    function rk(kk, Rk) {
      return null === kk || null === Rk ? kk === Rk : kk[0] === Rk[0] && kk[1] === Rk[1] && kk[2] === Rk[2]
    }

    function Yk(kk) {
      return [kk[0] + .5, kk[1] + .5, kk[2] + .5]
    }
    jk.d(Rk, {
      e: () => Yk,
      h: () => rk
    })
  },
  42416: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => ck,
      h: () => Tk
    });
    const rk = {
        files: {
          "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
          "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
        },
        dependencies: [],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  debugLog: () => debugLog\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:debugLog.ts\nfunction debugLog(message) {\n  console.log(`[debug] ${message}`);\n}\n\n// world-code-plugin:index.ts\nonPlayerJoin = (player) => {\n  api.log(`Player ${player} joined - Love from Debug Plugin!`);\n};\n',
        types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
      },
      Yk = {
        files: {
          "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\n\nexport type DialogueOpts = {\n\t/** Shown above the line, such as a name. */\n\tspeakerName?: string | CustomTextStyling\n\t/** A preset such as "regular" or "gruff", or every synth parameter. Omit for a silent line. */\n\tvoice?: SpeechVoice\n\t/** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n\tdurationMs?: number\n}\n\nconst hideTimeouts: Record<PlayerId, TimeoutId> = {}\n\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item\'s icon inline\n * @param opts - The speaker\'s name, the voice that reads it out, and how long it stays up\n */\nexport function sayDialogue(playerId: PlayerId, text: DialogueText, opts: DialogueOpts = {}) {\n\tif (hideTimeouts[playerId] !== undefined) {\n\t\tclearTimeout(hideTimeouts[playerId])\n\t\t// Cleared first, so a line said again replays rather than matching the value already set\n\t\tapi.setClientOption(playerId, "dialogue", null)\n\t}\n\tapi.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice })\n\thideTimeouts[playerId] = setTimeout(\n\t\t() => {\n\t\t\tclearDialogue(playerId)\n\t\t},\n\t\topts.durationMs ?? DEFAULT_DURATION_MS,\n\t\tplayerId,\n\t)\n}\n\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\nexport function clearDialogue(playerId: PlayerId) {\n\tif (hideTimeouts[playerId] === undefined) {\n\t\treturn\n\t}\n\tclearTimeout(hideTimeouts[playerId])\n\tdelete hideTimeouts[playerId]\n\tapi.setClientOption(playerId, "dialogue", null)\n}\n\nonPlayerLeave = (playerId: PlayerId) => {\n\tdelete hideTimeouts[playerId]\n}\n'
        },
        dependencies: ["helpers"],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  clearDialogue: () => clearDialogue,\n  sayDialogue: () => sayDialogue\n});\nmodule.exports = __toCommonJS(index_exports);\nvar import_helpers = require("@plugins/helpers");\nvar DEFAULT_DURATION_MS = 6e3;\nvar hideTimeouts = {};\nfunction sayDialogue(playerId, text, opts = {}) {\n  if (hideTimeouts[playerId] !== void 0) {\n    (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n    api.setClientOption(playerId, "dialogue", null);\n  }\n  api.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice });\n  hideTimeouts[playerId] = (0, import_helpers.setTimeout)(\n    () => {\n      clearDialogue(playerId);\n    },\n    opts.durationMs ?? DEFAULT_DURATION_MS,\n    playerId\n  );\n}\nfunction clearDialogue(playerId) {\n  if (hideTimeouts[playerId] === void 0) {\n    return;\n  }\n  (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n  delete hideTimeouts[playerId];\n  api.setClientOption(playerId, "dialogue", null);\n}\nonPlayerLeave = (playerId) => {\n  delete hideTimeouts[playerId];\n};\n',
        types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every synth parameter. Omit for a silent line. */\n    voice?: SpeechVoice;\n    /** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n    durationMs?: number;\n};\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item's icon inline\n * @param opts - The speaker's name, the voice that reads it out, and how long it stays up\n */\ndeclare function sayDialogue(playerId: PlayerId, text: DialogueText, opts?: DialogueOpts): void;\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\ndeclare function clearDialogue(playerId: PlayerId): void;\n\nexport { clearDialogue, sayDialogue };\nexport type { DialogueOpts };\n"
      },
      Qk = {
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
      wk = {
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
      Tk = {
        debug: {
          name: "debug",
          specifier: "@plugins/debug",
          sourceVfsPath: "/node_modules/@plugins/debug/index.ts",
          typesVfsPath: "/node_modules/@plugins/debug/index.d.ts",
          files: rk.files,
          dependencies: rk.dependencies,
          bundledSource: rk.bundledSource,
          types: rk.types
        },
        dialogue: {
          name: "dialogue",
          specifier: "@plugins/dialogue",
          sourceVfsPath: "/node_modules/@plugins/dialogue/index.ts",
          typesVfsPath: "/node_modules/@plugins/dialogue/index.d.ts",
          files: Yk.files,
          dependencies: Yk.dependencies,
          bundledSource: Yk.bundledSource,
          types: Yk.types
        },
        helpers: {
          name: "helpers",
          specifier: "@plugins/helpers",
          sourceVfsPath: "/node_modules/@plugins/helpers/index.ts",
          typesVfsPath: "/node_modules/@plugins/helpers/index.d.ts",
          files: Qk.files,
          dependencies: Qk.dependencies,
          bundledSource: Qk.bundledSource,
          types: Qk.types
        },
        sessionBasedGame: {
          name: "sessionBasedGame",
          specifier: "@plugins/sessionBasedGame",
          sourceVfsPath: "/node_modules/@plugins/sessionBasedGame/index.ts",
          typesVfsPath: "/node_modules/@plugins/sessionBasedGame/index.d.ts",
          files: wk.files,
          dependencies: wk.dependencies,
          bundledSource: wk.bundledSource,
          types: wk.types
        }
      };

    function ck(kk) {
      const Rk = [],
        jk = new Set,
        rk = kk => {
          if (jk.has(kk)) return;
          const Yk = Tk[kk];
          if (Yk) {
            jk.add(kk);
            for (const kk of Yk.dependencies) rk(kk);
            Rk.push(kk)
          }
        };
      for (const Yk of kk) rk(Yk);
      return Rk
    }
  },
  42429: (kk, Rk, jk) => {
    jk.d(Rk, {
      B: () => Ck,
      e: () => ck,
      g: () => Tk,
      i: () => wk,
      k: () => Qk,
      n: () => yk,
      r: () => Uk,
      u: () => Gk,
      y: () => Ek
    });
    var rk = jk(791);
    const Yk = ["quickjs", "ses"];

    function Qk(kk) {
      return Yk.includes(kk)
    }

    function wk(kk) {
      return kk === rk.g || kk === rk.k
    }

    function Tk(kk, Rk) {
      return kk === rk.g && Rk === rk.k || kk === rk.k && Rk === rk.g
    }

    function ck(kk) {
      const Rk = rk.k in kk,
        jk = rk.g in kk;
      return Rk && jk ? null : Rk ? rk.k : jk ? rk.g : null
    }

    function yk(kk, Rk, jk) {
      const rk = `${Rk}/`;
      return kk.filter((kk => kk.startsWith(rk))).map((kk => [kk, `${jk}/${kk.slice(rk.length)}`]))
    }

    function Uk(kk, Rk) {
      let jk = 0;
      for (const [rk, Yk] of Object.entries(kk)) rk !== Rk && (jk += Yk.length);
      return jk
    }
    const Ak = "@plugins/";

    function Ck(kk) {
      return `${Ak}${kk}`
    }

    function Ek(kk, Rk) {
      return `/node_modules/@plugins/${kk}/${Rk}`
    }

    function Gk(kk) {
      if (!kk.startsWith(Ak)) return null;
      const Rk = kk.slice(Ak.length);
      return function(kk) {
        return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(kk)
      }(Rk) ? Rk : null
    }
  },
  42432: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Tk,
      e: () => Yk,
      h: () => wk,
      j: () => ck,
      l: () => Qk
    });
    var rk = jk(4309);
    const Yk = 5,
      Qk = "[SCHEMATIC]",
      wk = 1024e4;

    function Tk(kk) {
      return kk.endsWith(".bloxdschem") && (0, rk.s)(kk.slice(0, -11) + ".ts") && kk.length <= 64
    }

    function ck(kk) {
      return Object.fromEntries(Object.keys(kk).map((kk => [kk, Qk])))
    }
  },
  42083: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);