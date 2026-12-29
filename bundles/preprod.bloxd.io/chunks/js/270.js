export const id = 270;
export const ids = [270];
export const modules = {
  43008: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => ak
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(6262),
      ik = Ck(26),
      Gk = Ck(3323),
      Vk = Ck(6043),
      Yk = Ck(2808),
      dk = Ck(21),
      uk = Ck(2721),
      Kk = Ck(43012),
      Qk = Ck(4277),
      Jk = Ck(6188),
      Pk = Ck(5561),
      xk = Ck(5548),
      ck = Ck(5539),
      Ak = Ck(7217),
      yk = Ck(43014),
      Uk = Ck(3288),
      Rk = Ck(2816),
      lk = Ck(43027);
    const pk = 15e3,
      nk = 6e4;
    Ck(43031);
    var fk = Ck(1402);

    function Zk(kk) {
      for (let Ck = kk.length - 1; Ck >= 0; Ck--) {
        const Xk = "string" === typeof(ek = kk[Ck]) ? ek : "str" in ek && "string" === typeof ek.str ? ek.str : "";
        if ("" !== Xk.trim()) return Xk
      }
      var ek;
      return ""
    }

    function ak(kk) {
      let {
        messages: ek,
        reportedPlayers: Ck,
        linesLimited: Sk = !1
      } = kk;
      const Tk = function(kk, ek) {
        const [Ck, Sk] = (0, Xk.useState)(null), [Tk, wk] = (0, Xk.useState)(0);
        (0, Xk.useEffect)((() => {
          if (ek) return (0, lk.m)((() => {
            Sk(performance.now())
          }))
        }), [ek]);
        const ik = performance.now(),
          Gk = null !== Ck && ik - Ck < nk,
          Vk = Math.min(Gk ? 6 : 3, kk.length);
        let Yk = 0;
        for (; Yk < Vk && ik - kk[Yk].receivedAt < pk;) Yk++;
        const dk = Yk > 0 ? kk[Yk - 1].receivedAt + pk : 1 / 0,
          uk = Math.min(dk, Gk ? Ck + nk : 1 / 0);
        return (0, Xk.useEffect)((() => {
          if (!ek || uk === 1 / 0) return;
          const kk = setTimeout((() => {
            wk((kk => kk + 1))
          }), Math.max(0, Math.ceil(uk - performance.now())));
          return () => {
            clearTimeout(kk)
          }
        }), [ek, uk, Tk]), ek ? Yk : void 0
      }(ek, Sk);
      return (0, fk.jsx)(fk.Fragment, {
        children: ek.map(((kk, ek) => (0, fk.jsx)(qk, {
          message: kk,
          reportedPlayers: Ck,
          hidden: void 0 !== Tk && ek >= Tk
        }, kk.clientChatMsgId)))
      })
    }
    const qk = (0, Xk.memo)((function(kk) {
      var ek;
      let {
        message: Ck,
        reportedPlayers: Sk,
        hidden: lk
      } = kk;
      const pk = (0, Xk.useRef)(null),
        [nk] = (0, Xk.useState)(Uk.k),
        ak = (0, Xk.useRef)(!1);
      ak.current ||= lk;
      const {
        author: qk
      } = Ck, bk = null === qk || void 0 === qk ? void 0 : qk.id, rk = null !== (ek = null === qk || void 0 === qk ? void 0 : qk.name) && void 0 !== ek ? ek : void 0, Mk = (0, Yk.c)(rk), jk = null !== qk && void 0 !== qk && qk.profileEffect ? Qk.g[qk.profileEffect] : void 0, Lk = null !== qk && !qk.local, {
        worldCodeLineId: zk
      } = Ck, hk = (0, Rk.h)("hiddenPlayerNames", (kk => (0, Jk.m)(Lk, rk, kk))), Dk = null === Ck.serverChatMsgId || null === qk ? null : {
        text: Zk(Ck.content),
        hiddenFromReplay: Ck.hiddenFromReplay,
        serverChatMsgId: Ck.serverChatMsgId,
        authorId: qk.id
      }, Ek = (0, Vk.g)(Lk && null !== rk && void 0 !== rk ? rk : null), sk = (0, ck.j)(pk);
      (0, Xk.useEffect)((() => () => {
        ck.e.closeIfOwner(pk)
      }), []);
      const Ik = null !== qk && null !== zk,
        tk = [];
      Lk && null !== Dk && !Sk.includes(bk) && tk.push({
        icon: "flag",
        text: Ik ? "general:reportPlayer" : "general:report",
        onClick: () => {
          ik.k.Xd("OpenReportMenu", {
            playerEId: bk,
            playerName: rk,
            Qw: Dk,
            serverChatMsgId: Dk.serverChatMsgId
          })
        }
      }), null !== zk && tk.push({
        icon: "flag",
        text: Ik ? "general:reportGameMessage" : "general:report",
        onClick: () => {
          ik.k.Xd("OpenReportMenu", {
            playerEId: null,
            playerName: void 0,
            Qw: {
              text: (0, wk.g)(Ck.content),
              hiddenFromReplay: Ck.hiddenFromReplay
            },
            serverChatMsgId: zk
          })
        }
      });
      const Wk = Lk && void 0 !== rk ? (0, Ak.b)(Ek, rk, Dk) : [];
      return (0, fk.jsxs)("div", {
        ref: pk,
        className: Tk()("MessageWrapper", {
          ChatMsgSelectWrapper: bk,
          Still: nk || ak.current,
          HiddenLine: lk
        }),
        "data-replay-hidden": Ck.hiddenFromReplay ? "" : void 0,
        onContextMenu: hk ? kk => {
          (0, Pk.f)(pk, kk, {
            ...(0, Jk.i)(bk, rk),
            showLocation: !1,
            status: null,
            extraActions: tk,
            moderationActions: (0, yk.e)(rk),
            friendRequestSource: "chat"
          }, dk.b.get("isTouchScreen"))
        } : void 0,
        onPointerDown: hk ? kk => {
          (0, xk.d)(kk, (() => (0, Jk.i)(bk, rk).playerSocialPreview))
        } : void 0,
        children: [jk && (0, fk.jsx)(jk, {
          className: "ChatMessageBackground",
          simple: !0
        }), (Lk || null !== zk) && !sk && (0, fk.jsx)(Kk.d, {
          className: "ChatFloatingActions",
          triggerElementRef: pk,
          options: [...tk.map((kk => {
            let {
              icon: ek,
              text: Ck,
              onClick: Xk
            } = kk;
            return {
              icon: ek,
              text: Ck,
              onPointerDown: Xk
            }
          })), ...Wk, {
            icon: "user-plus",
            text: "socialBar:sendFriendRequest",
            onPointerDown: kk => {
              (0, Gk.m)(rk, "chat")
            },
            analyticsClick: {
              id: "social.add_friend",
              value: "chat"
            },
            show: hk && "blocked" !== Ek
          }]
        }), (0, fk.jsx)(uk.c, {
          text: Ck.content,
          friendBadgeFor: Mk ? rk : void 0
        }, Ck.clientChatMsgId)]
      }, Ck.clientChatMsgId)
    }))
  },
  43186: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      CodeEditor: () => wS
    });
    var Xk = Ck(62),
      Sk = Ck(6025),
      Tk = Ck(26),
      wk = Ck(1994),
      ik = Ck(2756),
      Gk = Ck(43188),
      Vk = Ck(43208),
      Yk = Ck(2816),
      dk = Ck(3644),
      uk = Ck(1420),
      Kk = Ck(1579),
      Qk = Ck(7714),
      Jk = Ck(4762),
      Pk = Ck(2007),
      xk = Ck(116),
      ck = Ck(2728),
      Ak = Ck(2019),
      yk = Ck(1363),
      Uk = Ck.n(yk),
      Rk = Ck(1510),
      lk = Ck(745),
      pk = Ck(758),
      nk = Ck(4758),
      fk = Ck(43222),
      Zk = Ck(149),
      ak = Ck(42396),
      qk = Ck(156),
      bk = Ck(1917),
      rk = Ck(1876),
      Mk = Ck(1874),
      jk = Ck(4689),
      Lk = Ck(1402);

    function zk(kk) {
      let {
        peers: ek
      } = kk;
      const [Ck, Sk] = (0, Xk.useState)(null), Tk = (0, Yk.i)("players"), wk = (0, Xk.useRef)(ek);
      ek.length > 0 && (wk.current = ek);
      const ik = wk.current;
      return 0 === ik.length ? null : (0, Lk.jsx)("div", {
        className: "CodeEditorPresence",
        children: ik.map((kk => {
          var ek, Xk;
          const wk = null !== (ek = null === (Xk = Tk.byId[kk.playerId]) || void 0 === Xk ? void 0 : Xk.cosmetics) && void 0 !== ek ? ek : {};
          return (0, Lk.jsxs)("div", {
            className: Uk()("PresenceIcon", {
              Viewer: !kk.isEditor
            }),
            style: {
              backgroundColor: kk.colour
            },
            onMouseEnter: () => {
              Sk(kk.playerId)
            },
            onMouseLeave: () => {
              Sk(null)
            },
            children: [(0, Lk.jsx)(jk.e, {
              cosmetics: wk
            }), Ck === kk.playerId && (0, Lk.jsx)("div", {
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
    var hk = Ck(1148),
      Dk = Ck(43216),
      Ek = Ck(43012),
      sk = Ck(43229);

    function Ik(kk) {
      const ek = kk.split("/"),
        Ck = [];
      for (let Xk = 1; Xk < ek.length; Xk++) Ck.push(ek.slice(0, Xk).join("/"));
      return Ck
    }

    function tk(kk) {
      return kk.slice(kk.lastIndexOf("/") + 1)
    }
    var Wk = Ck(43219);
    const Hk = (0, Xk.memo)((function(kk) {
      var ek;
      let {
        files: Ck,
        activePath: Sk,
        canEdit: Tk,
        directoryLinked: wk,
        pluginNames: ik,
        activePluginName: Gk,
        activePluginFile: Vk,
        onSelect: Yk,
        onSelectPlugin: dk,
        onCreate: uk,
        onRename: Kk,
        onRenameFolder: Qk,
        onDelete: Jk,
        onToggleDirectorySync: xk,
        schematics: ck,
        onManageSchematic: Ak
      } = kk;
      const {
        t: yk
      } = (0, Rk.D)(), Uk = null !== (ek = (0, fk.d)(Ck)) && void 0 !== ek ? ek : pk.e, lk = Object.keys(Ck), [Zk, qk] = (0, Xk.useState)((() => new Set)), rk = function(kk, ek, Ck) {
        const Xk = {
          folders: new Map,
          files: []
        };
        for (const wk of kk) {
          if (wk === ek) continue;
          let kk = Xk;
          for (const ek of Ik(wk)) {
            let Ck = kk.folders.get(ek);
            Ck || (Ck = {
              folders: new Map,
              files: []
            }, kk.folders.set(ek, Ck)), kk = Ck
          }
          kk.files.push(wk)
        }
        const Sk = [];
        kk.includes(ek) && Sk.push({
          kind: "file",
          path: ek,
          name: tk(ek),
          depth: 0
        });
        const Tk = (kk, ek) => {
          const Xk = [...kk.folders.entries()].sort(((kk, ek) => {
            let [Ck] = kk, [Xk] = ek;
            return Ck.localeCompare(Xk)
          }));
          for (const [wk, ik] of Xk) {
            const kk = Ck.has(wk);
            Sk.push({
              kind: "folder",
              path: wk,
              name: tk(wk),
              depth: ek,
              collapsed: kk
            }), kk || Tk(ik, ek + 1)
          }
          kk.files.sort(((kk, ek) => kk.localeCompare(ek)));
          for (const Ck of kk.files) Sk.push({
            kind: "file",
            path: Ck,
            name: tk(Ck),
            depth: ek
          })
        };
        return Tk(Xk, 0), Sk
      }(lk, Uk, Zk);
      (0, Xk.useEffect)((() => {
        qk((kk => {
          const ek = new Set(kk);
          let Ck = !1;
          for (const Xk of Ik(Sk)) Ck = ek.delete(Xk) || Ck;
          return Ck ? ek : kk
        }))
      }), [Sk]);
      const jk = lk.length >= ak.C,
        zk = (kk, ek) => {
          if (kk.length > nk.r) return `Path must be at most ${nk.r} characters`;
          if (!(0, nk.q)(kk)) return "Use a relative .js, .ts, or .d.ts path, e.g. lib/util.js";
          if ("index.d.ts" === kk) return "index.d.ts cannot be the world-code entry";
          const Xk = !!ek && (0, fk.e)(ek, kk);
          if (ek && (0, fk.i)(ek) && !Xk) return `Cannot rename ${ek} (only swapping ${pk.e} and ${pk.h} is allowed)`;
          if (kk in Ck) return "A file with that path already exists";
          if ((0, fk.i)(kk) && !Xk) {
            if ((kk === pk.e ? pk.h : pk.e) in Ck) return `World code cannot have both ${pk.e} and ${pk.h}`
          }
          return null
        },
        hk = kk => {
          Mk.NotificationProvider.showInputPopup({
            title: "codeEditor:newFile",
            subtitle: "codeEditor:newFilePathHint",
            placeholderText: "lib/util.js",
            initialValue: void 0 === kk ? void 0 : `${kk}/`,
            submitText: "general:create",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${Wk.b}`,
            validate: kk => zk(kk)
          }).getResult().then((kk => {
            "notificationTornDown" !== kk && null !== kk && "submit" === kk.type && uk(kk.value)
          }))
        },
        Ek = kk => {
          Mk.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFile",
            subtitle: "codeEditor:newFilePathHint",
            initialValue: kk,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${Wk.b}`,
            validate: ek => ek === kk ? "That is already the file's path" : zk(ek, kk)
          }).getResult().then((ek => {
            "notificationTornDown" !== ek && null !== ek && "submit" === ek.type && Kk(kk, ek.value)
          }))
        },
        Hk = kk => {
          const ek = kk => kk.replace(/\/+$/, "");
          Mk.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFolder",
            subtitle: "codeEditor:renameFolderHint",
            initialValue: kk,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${Wk.b}`,
            validate: Ck => {
              const Xk = ek(Ck);
              if (Xk === kk) return "That is already the folder's path";
              for (const [ek, Sk] of(0, fk.k)(lk, kk, Xk)) {
                const kk = zk(Sk, ek);
                if (null !== kk) return kk
              }
              return null
            }
          }).getResult().then((Ck => {
            "notificationTornDown" !== Ck && null !== Ck && "submit" === Ck.type && Qk(kk, ek(Ck.value))
          }))
        },
        vk = kk => {
          Mk.NotificationProvider.showPromptPopup({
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
            middleScreenPopupContainerClassName: Wk.b
          }).getResult().then((ek => {
            !0 === ek && Jk(kk)
          }))
        };
      return (0, Lk.jsxs)("div", {
        className: "CodeEditorFileTree",
        children: [(0, Lk.jsxs)("div", {
          className: "FileTreeHeader",
          children: [(0, Lk.jsx)("span", {
            children: "Files"
          }), Tk && !jk && (0, Lk.jsx)(Pk.n, {
            className: "FileTreeHeaderButton",
            onClick: () => {
              hk()
            },
            children: (0, Lk.jsx)(bk.c, {
              name: "plus"
            })
          })]
        }), (0, Lk.jsxs)("div", {
          className: "FileTreeList",
          children: [rk.map((kk => {
            const ek = kk.path;
            if ("folder" === kk.kind) return (0, Lk.jsx)(Ok, {
              path: ek,
              name: kk.name,
              depth: kk.depth,
              collapsed: kk.collapsed,
              onToggle: () => {
                var kk;
                kk = ek, qk((ek => {
                  const Ck = new Set(ek);
                  return Ck.delete(kk) || Ck.add(kk), Ck
                }))
              },
              canCreate: Tk && !jk,
              canRename: Tk,
              onCreate: hk,
              onRename: Hk
            }, `folder:${ek}`);
            const Xk = (0, fk.i)(ek),
              wk = pk.e in Ck && pk.h in Ck,
              ik = !Xk || wk,
              Vk = null === Gk && ek === Sk;
            return (0, Lk.jsx)(Nk, {
              path: ek,
              label: kk.name,
              depth: kk.depth,
              isActive: Vk,
              canRename: Tk,
              onSelect: Yk,
              onRename: Ek,
              onDelete: vk,
              canDelete: ik && Tk
            }, ek)
          })), (0, Lk.jsxs)("div", {
            className: "FileTreeHeader Secondary",
            children: [(0, Lk.jsxs)("span", {
              children: ["Schematics (", Object.keys(ck).length, "/", sk.h, ")"]
            }), Tk && (0, Lk.jsx)(Pk.n, {
              className: "FileTreeHeaderButton",
              disabled: Object.keys(ck).length >= sk.h,
              onClick: () => {
                Ak("")
              },
              children: (0, Lk.jsx)(bk.c, {
                name: "plus"
              })
            })]
          }), Object.keys(ck).sort().map((kk => (0, Lk.jsx)(Nk, {
            path: kk,
            isActive: !1,
            canRename: !1,
            canDelete: !1,
            onSelect: Ak
          }, kk))), ik.length > 0 && (0, Lk.jsxs)(Lk.Fragment, {
            children: [(0, Lk.jsx)("div", {
              className: "FileTreeHeader Secondary",
              children: (0, Lk.jsx)("span", {
                children: "Plugins"
              })
            }), ik.map((kk => {
              var ek;
              const Ck = Dk.f[kk],
                Xk = Object.keys(null !== (ek = null === Ck || void 0 === Ck ? void 0 : Ck.files) && void 0 !== ek ? ek : {
                  "index.ts": ""
                }).sort(((kk, ek) => "index.ts" === kk ? -1 : "index.ts" === ek ? 1 : kk.localeCompare(ek)));
              return (0, Lk.jsxs)("div", {
                children: [(0, Lk.jsx)("div", {
                  className: "FileTreePluginName",
                  children: (0, fk.u)(kk)
                }), Xk.map((ek => (0, Lk.jsx)(Nk, {
                  path: ek,
                  nested: !0,
                  isActive: Gk === kk && Vk === ek,
                  canRename: !1,
                  onSelect: () => {
                    dk(kk, ek)
                  },
                  canDelete: !1
                }, ek)))]
              }, kk)
            }))]
          })]
        }), (0, Lk.jsx)("div", {
          className: "FileTreeFooter",
          children: (0, Lk.jsx)(Pk.d, {
            className: "FileTreeFooterButton",
            onClick: xk,
            children: yk(wk ? "codeEditor:directorySyncUnlink" : "codeEditor:directorySyncLink")
          })
        })]
      })
    }));

    function vk(kk) {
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

    function mk(kk) {
      let {
        depth: ek
      } = kk;
      return (0, Lk.jsx)(Lk.Fragment, {
        children: Array.from({
          length: ek
        }, ((kk, ek) => (0, Lk.jsx)("span", {
          className: "FileTreeIndentGuide",
          style: {
            "--guide-level": ek
          }
        }, ek)))
      })
    }

    function Ok(kk) {
      let {
        path: ek,
        name: Ck,
        depth: Xk,
        collapsed: Sk,
        onToggle: Tk,
        canCreate: wk,
        canRename: ik,
        onCreate: Gk,
        onRename: Vk
      } = kk;
      const Yk = [];
      wk && Yk.push({
        icon: "plus",
        text: "codeEditor:newFile",
        onPointerDown: () => {
          Gk(ek)
        }
      }), ik && Yk.push({
        icon: "pen",
        text: "codeEditor:renameFolder",
        onPointerDown: () => {
          Vk(ek)
        }
      });
      const dk = vk(Xk);
      return (0, Lk.jsxs)("div", {
        className: Uk()("FileTreeItem FileTreeFolder", dk.className),
        style: dk.style,
        children: [(0, Lk.jsx)(mk, {
          depth: Xk
        }), (0, Lk.jsxs)("button", {
          type: "button",
          className: "FileTreeItemName",
          "aria-expanded": !Sk,
          onClick: Tk,
          children: [(0, Lk.jsx)(bk.c, {
            className: "FileTreeFolderCaret",
            name: Sk ? "caret-right" : "caret-down"
          }), (0, Lk.jsx)(bk.c, {
            className: "FileTreeFolderIcon",
            name: Sk ? "folder" : "folder-open"
          }), Ck]
        }), (0, Lk.jsx)(gk, {
          path: ek,
          actions: Yk
        })]
      })
    }

    function gk(kk) {
      let {
        path: ek,
        actions: Ck
      } = kk;
      const Sk = (0, Xk.useRef)(null);
      return 0 === Ck.length ? null : (0, Lk.jsxs)("div", {
        ref: Sk,
        className: "FileTreeItemActions",
        children: [(0, Lk.jsx)("button", {
          type: "button",
          className: "FileTreeActionMenuButton",
          "aria-label": `Actions for ${ek}`,
          children: (0, Lk.jsx)(bk.c, {
            name: "ellipsis"
          })
        }), (0, Lk.jsx)(Ek.d, {
          triggerElementRef: Sk,
          options: Ck
        })]
      })
    }

    function Nk(kk) {
      let {
        path: ek,
        label: Ck = ek,
        depth: Xk = 0,
        isActive: Sk,
        canRename: Tk,
        onSelect: wk,
        onRename: ik,
        onDelete: Gk,
        canDelete: Vk,
        nested: Yk
      } = kk;
      const dk = [];
      Tk && ik && dk.push({
        icon: "pen",
        text: "codeEditor:rename",
        onPointerDown: () => {
          ik(ek)
        }
      }), Vk && Gk && dk.push({
        icon: "xmark",
        text: "general:delete",
        onPointerDown: () => {
          Gk(ek)
        }
      });
      const uk = vk(Xk);
      return (0, Lk.jsxs)("div", {
        className: Uk()("FileTreeItem", uk.className, {
          Active: Sk,
          Nested: Yk
        }),
        style: uk.style,
        children: [(0, Lk.jsx)(mk, {
          depth: Xk
        }), (0, Lk.jsx)("button", {
          type: "button",
          className: "FileTreeItemName",
          title: Ck === ek ? void 0 : ek,
          onClick: () => {
            wk(ek)
          },
          children: Ck
        }), (0, Lk.jsx)(gk, {
          path: ek,
          actions: dk
        })]
      })
    }
    async function Bk(kk) {
      const ek = (0, fk.d)(kk);
      if (!ek || "" === kk[ek].trim()) return [];
      const {
        collectImportedWorldCodePluginNames: Xk
      } = await Promise.all([Ck.e(367), Ck.e(368)]).then((() => Ck(55759)));
      return (0, Dk.b)(Xk(kk))
    }
    var Fk = Ck(43233),
      ke = Ck(435),
      ee = Ck(1618);

    function Ce(kk, ek) {
      const Ck = Object.keys(kk),
        Xk = Object.keys(ek);
      if (Ck.length !== Xk.length) return !1;
      for (const Sk of Ck)
        if (!(Sk in ek) || kk[Sk] !== ek[Sk]) return !1;
      return !0
    }

    function Xe(kk, ek) {
      const Ck = [],
        Xk = [],
        Sk = [];
      for (const Tk of Object.keys(ek)) Tk in kk ? kk[Tk] !== ek[Tk] && Sk.push(Tk) : Ck.push(Tk);
      for (const Tk of Object.keys(kk)) Tk in ek || Xk.push(Tk);
      return Ck.sort(), Xk.sort(), Sk.sort(), {
        creates: Ck,
        deletes: Xk,
        updates: Sk
      }
    }

    function Se(kk, ek) {
      var Ck;
      const Xk = {
          ...kk
        },
        Sk = (0, fk.d)(ek),
        Tk = (0, fk.d)(Xk);
      if (pk.e in Xk && pk.h in Xk) {
        const kk = null !== Sk && void 0 !== Sk ? Sk : pk.h,
          Ck = kk === pk.e ? pk.h : pk.e;
        var wk;
        if (!(kk in Xk)) Xk[kk] = null !== (wk = ek[kk]) && void 0 !== wk ? wk : "";
        return delete Xk[Ck], Xk
      }
      var ik;
      return Sk && !(Sk in Xk) ? (Tk || (Xk[Sk] = null !== (ik = ek[Sk]) && void 0 !== ik ? ik : ""), Xk) : (Tk || Sk || (Xk[pk.e] = null !== (Ck = Xk[pk.e]) && void 0 !== Ck ? Ck : "", delete Xk[pk.h]), Xk)
    }

    function oe(kk, ek) {
      const Ck = (0, fk.d)(ek),
        Xk = pk.e in ek && pk.h in ek;
      return kk.filter((kk => !(0, fk.i)(kk) || (!!Xk || Ck !== kk)))
    }
    async function Te(kk, ek, Xk) {
      const Sk = kk.getLobbyFiles(),
        Tk = (0, ak.n)(Xk, (0, fk.m)(Sk, ek)),
        wk = await kk.ensureJoined(ek),
        Gk = (0, nk.t)(wk.docKey);
      if (wk.doc === Tk) return;
      for (let Ck = 0; Ck < 100; Ck++) {
        const Ck = kk.getCollabSnapshot();
        if (Ck && (0, nk.t)(Ck.docKey) === Gk && kk.getActivePath() === ek) {
          if (kk.replaceActiveDoc(Gk, Tk)) return;
          await (0, ke.P)(40)
        } else await (0, ke.P)(40)
      }
      const {
        ChangeSet: Vk
      } = await Ck.e(364).then((() => Ck(55367))), Yk = kk.getCollabSnapshot(), Kk = Yk && (0, nk.t)(Yk.docKey) === Gk ? Yk : wk;
      await async function(kk, ek, Ck, Xk) {
        const Sk = kk.of({
            from: 0,
            to: Ck.length,
            insert: Xk
          }, Ck.length),
          Tk = JSON.stringify([{
            clientID: ek.clientID,
            changes: Sk.toJSON()
          }]),
          wk = (0, nk.t)(ek.docKey);
        Tk.length <= nk.i ? ik.gameBridge.send("sendCodeCollab", {
          VX: nk.b.Push,
          YX: wk,
          dX: ek.version,
          QX: Tk
        }) : await (0, uk.postJsonWithMetricsCookiesAndJsonResponse)(`${ek.httpConfig.gsUrl}/code/collab-push`, dk.k["collab-push"].toBuffer({
          gameNameWithVariation: ek.httpConfig.gameNameWithVariation,
          lobbyName: ek.httpConfig.lobbyName,
          docKey: wk,
          version: ek.version,
          updates: Tk
        }), {
          retries: 0
        })
      }(Vk, Kk, Kk.doc, Tk)
    }
    class we {
      constructor(kk) {
        this.handle = null, this.lastSynced = {}, this.lastLobbySeen = null, this.pendingDocText = new Map, this.flushingDocText = !1, this.recheckingDisk = !1, this.stopWatch = null, this.lobbyPollTimer = null, this.running = !1, this.applying = !1, this.reconcileSettled = !1, this.reconcileInFlight = !1, this.linked = !1, this.scaffoldedPluginNamesKey = null, this.scaffoldingLocalTypes = Promise.resolve(), this.bridge = void 0, this.bridge = kk
      }
      async writeLobbyFiles(kk) {
        const ek = {
            ...this.bridge.getLobbyFiles()
          },
          Ck = {
            ...ek
          };
        for (const {
            path: Tk,
            text: wk
          }
          of kk) Ck[Tk] = wk;
        if (!kk.every((kk => {
            let {
              path: ek,
              text: Xk
            } = kk;
            return (0, ak.n)(Xk, (0, fk.m)(Ck, ek)) === Xk
          }))) return !1;
        const Xk = [];
        try {
          for (const {
              path: ek,
              text: Ck
            }
            of kk) Xk.push(ek), ek in this.bridge.getLobbyFiles() || (this.bridge.createFile(ek, {
            focus: !1
          }), await this.bridge.waitForLobbyPath(ek, !0)), await Te(this.bridge, ek, Ck)
        } catch (Sk) {
          for (const kk of Xk) kk in ek ? await Te(this.bridge, kk, ek[kk]).catch((ek => {
            console.error("World Code AI: couldn't put back", kk, ek)
          })) : this.bridge.deleteFile(kk);
          throw Sk
        }
        return !0
      }
      isLinked() {
        return this.linked
      }
      async linkFolder() {
        if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), !1;
        const kk = await (0, Fk.u)(this.bridge.getStorageKey());
        return !!kk && (this.handle = kk, this.linked = !0, this.reconcileSettled = !1, await this.scaffoldLocalTypes(kk), !0)
      }
      async unlinkFolder() {
        const kk = this.bridge.getStorageKey();
        this.pendingDocText.clear(), this.stopContinuousSync(), this.handle = null, this.linked = !1, this.reconcileSettled = !1, this.lastSynced = {}, this.lastLobbySeen = null, this.scaffoldedPluginNamesKey = null, await (0, Fk.c)(kk), this.bridge.onUnlinked()
      }
      async tryRestoreHandle() {
        const kk = this.bridge.getStorageKey(),
          ek = await (0, Fk.q)(kk);
        return !!ek && (!!await (0, Fk.f)(ek, "readwrite") && (this.handle = ek, this.linked = !0, await (0, Fk.D)(kk, ek), await this.scaffoldLocalTypes(ek), !0))
      }
      scaffoldLocalTypes(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bridge.getLobbyFiles();
        return this.scaffoldingLocalTypes = this.scaffoldingLocalTypes.then((async () => {
          try {
            const Xk = (await Bk(ek)).map((kk => Dk.f[kk])),
              Sk = Xk.map((kk => {
                var ek;
                return `${kk.name}:${Object.keys(null!==(ek=null===kk||void 0===kk?void 0:kk.files)&&void 0!==ek?ek:{}).sort().join(",")}`
              })).join("\0");
            if (this.scaffoldedPluginNamesKey === Sk) return;
            const {
              ensureLocalBloxdTypes: Tk
            } = await Promise.all([Ck.e(120), Ck.e(365), Ck.e(372)]).then((() => Ck(55766)));
            await Tk(kk, Xk), this.scaffoldedPluginNamesKey = Sk
          } catch (Xk) {
            console.error("[WorldCodeDirectorySync] Failed to scaffold local @bloxd types", Xk)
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
      async onDocTextChanged(kk, ek) {
        if (!this.handle) return;
        const Ck = [this.scaffoldLocalTypes(this.handle, {
          ...this.bridge.getLobbyFiles(),
          [kk]: ek
        })];
        this.running && (this.pendingDocText.set(kk, ek), Ck.push(this.flushDocTextToDisk())), await Promise.all(Ck)
      }
      async flushDocTextToDisk() {
        if (this.flushingDocText || this.applying || !this.handle || 0 === this.pendingDocText.size) return;
        const kk = this.handle;
        this.flushingDocText = !0, this.applying = !0;
        try {
          for (; this.pendingDocText.size > 0;) {
            const ek = [...this.pendingDocText];
            this.pendingDocText.clear();
            for (const [Ck, Xk] of ek) this.lastSynced[Ck] !== Xk && (await (0, Fk.L)(kk, Ck, Xk), this.lastSynced = {
              ...this.lastSynced,
              [Ck]: Xk
            })
          }
        } catch (ek) {
          console.error("[WorldCodeDirectorySync] Failed to write remote doc to disk", ek), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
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
            await this.onDiskFilesChanged(await (0, Fk.x)(this.handle))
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
            if (!await (0, Fk.f)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
            await this.bridge.pullLobbyFiles();
            const ek = this.bridge.getLobbyFiles(),
              Ck = await (0, Fk.x)(this.handle);
            for (const kk of Object.keys(ek).filter(sk.d)) {
              if (Ck[kk] === Fk.j) return void this.bridge.setMessage(`Move ${kk} outside the linked folder before syncing its placeholder.`, "warning");
              Ck[kk] = sk.n
            }
            if (Ce(Ck, ek)) {
              for (const kk of Object.keys(ek).filter(sk.d)) await (0, Fk.L)(this.handle, kk, sk.n);
              return this.lastSynced = {
                ...Ck
              }, void this.beginWatch()
            }
            const Xk = await this.promptReconcile(function(kk) {
              return null !== (0, fk.d)(kk)
            }(Ck));
            if ("unlink" === Xk) return void await this.unlinkFolder();
            if ("dismissed" === Xk) return void(this.reconcileSettled = !0);
            this.applying = !0;
            try {
              if ("local" === Xk) {
                if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), void(this.reconcileSettled = !0);
                await this.applyLocalTreeToLobby(Ck);
                for (const kk of Object.keys(ek).filter(sk.d)) await (0, Fk.L)(this.handle, kk, sk.n);
                this.lastSynced = {
                  ...await (0, Fk.x)(this.handle)
                }
              } else await (0, Fk.P)(this.handle, ek), this.lastSynced = {
                ...ek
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
        return await new Promise((ek => {
          const Ck = [{
              choice: "local",
              Button: Pk.d,
              labelKey: "directorySyncUseLocal",
              descriptionKey: "directorySyncUseLocalDescription"
            }, {
              choice: "live",
              Button: Pk.d,
              labelKey: "directorySyncUseLive",
              descriptionKey: "directorySyncUseLiveDescription"
            }, {
              choice: "unlink",
              Button: Pk.d,
              labelKey: "directorySyncUseUnlink",
              descriptionKey: "directorySyncUseUnlinkDescription"
            }],
            Xk = (0, Lk.jsxs)("div", {
              className: "CodeEditorDirectorySyncPrompt",
              children: [(0, Lk.jsx)(ee.c, {
                children: this.bridge.t("codeEditor:directorySyncDifferTitle")
              }), (0, Lk.jsx)("div", {
                className: "CodeEditorDirectorySyncPromptBody",
                children: kk ? this.bridge.t("codeEditor:directorySyncDifferBody") : this.bridge.t("codeEditor:directorySyncLocalInvalidEntry")
              }), (0, Lk.jsx)("div", {
                className: "CodeEditorDirectorySyncOptions",
                children: Ck.filter((ek => "local" !== ek.choice || kk)).map((kk => {
                  let {
                    choice: Ck,
                    Button: Xk,
                    labelKey: Tk,
                    descriptionKey: wk
                  } = kk;
                  return (0, Lk.jsxs)("div", {
                    className: "CodeEditorDirectorySyncOption",
                    children: [(0, Lk.jsx)(Xk, {
                      className: "CodeEditorButton",
                      onClick: () => {
                        (kk => {
                          Sk.tearDownNotification(), ek(kk)
                        })(Ck)
                      },
                      children: this.bridge.t(`codeEditor:${Tk}`)
                    }), (0, Lk.jsx)("div", {
                      className: "CodeEditorDirectorySyncOptionDescription",
                      children: this.bridge.t(`codeEditor:${wk}`)
                    })]
                  }, Ck)
                }))
              })]
            }),
            Sk = Mk.NotificationProvider.showCustomPopup({
              body: Xk,
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "worldCodeDirectorySync",
              middleScreenPopupContainerClassName: Wk.b
            });
          Sk.getResult().then((kk => {
            "notificationTornDown" === kk && ek("dismissed")
          }))
        }))
      }
      beginWatch() {
        this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, Fk.F)(this.handle, (kk => {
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
        const ek = this.bridge.getLobbyFiles();
        let Ck = Se(kk, this.lastSynced);
        for (const Tk in ek)
          if ((0, sk.d)(Tk) && Ck[Tk] === Fk.j) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
        const Xk = Object.keys(Ck).filter((kk => (0, sk.d)(kk) && !(kk in ek)));
        Xk.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
        for (const Tk of Object.keys(ek).filter(sk.d))(Tk in Ck || Xk.length > 0 || !(Tk in this.lastSynced)) && (Ck[Tk] = sk.n);
        if (!Ce(Ck, kk)) {
          this.applying = !0;
          try {
            await this.persistEntryRepair(kk, Ck), Ck = Se(await (0, Fk.x)(this.handle), this.lastSynced)
          } finally {
            this.applying = !1
          }
        }
        if (!Ce(Ck, this.lastSynced)) {
          this.applying = !0;
          try {
            const kk = Xe(this.lastSynced, Ck);
            if (await this.pushDiskDeltaToLobby(Ck, ek), null !== this.lastLobbySeen)
              for (const Ck of [...kk.creates, ...kk.updates, ...kk.deletes])(0, sk.d)(Ck) || (Ck in ek ? this.lastLobbySeen[Ck] = ek[Ck] : delete this.lastLobbySeen[Ck]);
            this.lastSynced = {
              ...Ck
            }
          } catch (Sk) {
            console.error("[WorldCodeDirectorySync] Disk\u2192lobby sync failed", Sk), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async persistEntryRepair(kk, ek) {
        if (this.handle) {
          for (const Ck of Object.keys(kk)) Ck in ek || await (0, Fk.y)(this.handle, Ck);
          for (const [Ck, Xk] of Object.entries(ek)) kk[Ck] !== Xk && await (0, Fk.L)(this.handle, Ck, Xk)
        }
      }
      async applyRemoteTreeToDisk(kk) {
        if (!this.handle) return;
        const ek = this.lastLobbySeen;
        if (null === ek) return void(this.lastLobbySeen = {
          ...kk
        });
        const Ck = Object.keys(kk).filter((Ck => ek[Ck] !== kk[Ck])),
          Xk = Object.keys(ek).filter((ek => !(ek in kk)));
        if (0 !== Ck.length || 0 !== Xk.length) {
          this.applying = !0;
          try {
            for (const ek of [...Xk, ...Ck]) try {
              if (ek in kk) await (0, Fk.L)(this.handle, ek, kk[ek]), this.lastSynced = {
                ...this.lastSynced,
                [ek]: kk[ek]
              }, this.lastLobbySeen = {
                ...this.lastLobbySeen,
                [ek]: kk[ek]
              };
              else {
                await (0, Fk.y)(this.handle, ek);
                const kk = {
                  ...this.lastSynced
                };
                delete kk[ek], this.lastSynced = kk;
                const Ck = {
                  ...this.lastLobbySeen
                };
                delete Ck[ek], this.lastLobbySeen = Ck
              }
            } catch (Sk) {
              console.error("[WorldCodeDirectorySync] Lobby\u2192disk sync failed", Sk), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
            }
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async renameLobbyEntryIfSwitched(kk, ek) {
        const Ck = function(kk, ek) {
          const Ck = (0, fk.d)(kk),
            Xk = (0, fk.d)(ek);
          return Ck && Xk && Ck !== Xk ? {
            from: Ck,
            to: Xk
          } : null
        }(kk, ek);
        return !!Ck && (this.bridge.renameFile(Ck.from, Ck.to), await this.bridge.waitForLobbyPath(Ck.to, !0), !0)
      }
      async applyLocalTreeToLobby(kk) {
        var ek;
        const Ck = this.bridge.getActivePath();
        await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), kk);
        const Xk = this.bridge.getLobbyFiles(),
          Sk = Xe(Xk, kk),
          Tk = oe(Sk.deletes, Xk);
        for (const Vk of Sk.creates)(0, sk.d)(Vk) || (this.bridge.createFile(Vk, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(Vk, !0));
        for (const Vk of Tk)(0, sk.d)(Vk) || (this.bridge.deleteFile(Vk), await this.bridge.waitForLobbyPath(Vk, !1));
        if (!(0, fk.d)(this.bridge.getLobbyFiles()) && !(0, fk.d)(kk)) {
          if (this.bridge.createFile(pk.e, {
              focus: !1
            }), await this.bridge.waitForLobbyPath(pk.e, !0), !this.handle) return;
          await (0, Fk.L)(this.handle, pk.e, ""), kk = {
            ...kk,
            [pk.e]: ""
          }
        }
        const wk = this.bridge.getLobbyFiles();
        for (const Vk of Object.keys(kk))(0, sk.d)(Vk) || wk[Vk] !== kk[Vk] && await Te(this.bridge, Vk, kk[Vk]);
        const ik = this.bridge.getLobbyFiles(),
          Gk = Ck in ik ? Ck : null !== (ek = (0, fk.d)(ik)) && void 0 !== ek ? ek : pk.e;
        await this.bridge.ensureJoined(Gk)
      }
      async pushDiskDeltaToLobby(kk, ek) {
        const Ck = this.bridge.getActivePath(),
          Xk = await this.renameLobbyEntryIfSwitched(ek, kk) ? this.bridge.getLobbyFiles() : ek,
          Sk = Xe(this.lastSynced, kk),
          Tk = oe(Sk.deletes, Xk).filter((kk => kk in Xk));
        for (const wk of Sk.creates)(0, sk.d)(wk) || (wk in this.bridge.getLobbyFiles() || (this.bridge.createFile(wk, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(wk, !0)), await Te(this.bridge, wk, kk[wk]));
        for (const wk of Tk)(0, sk.d)(wk) ? await this.bridge.deleteSchematic(wk) : (this.bridge.deleteFile(wk), await this.bridge.waitForLobbyPath(wk, !1));
        for (const wk of Sk.updates)(0, sk.d)(wk) || await Te(this.bridge, wk, kk[wk]);
        Ck in this.bridge.getLobbyFiles() && this.bridge.getActivePath() !== Ck && await this.bridge.ensureJoined(Ck)
      }
    }
    var ie = Ck(1522);

    function Ge() {
      const {
        websocketUrl: kk,
        gameNameWithVariation: ek,
        lobbyName: Ck
      } = ik.gameBridge.latest("connectedGame");
      return {
        gsUrl: ie.clientSideServerUrls.getHttpUrlFromWebSocketUrl(kk),
        gameNameWithVariation: ek,
        lobbyName: Ck
      }
    }
    async function Ve(kk) {
      const {
        gsUrl: ek,
        gameNameWithVariation: Ck,
        lobbyName: Xk
      } = Ge();
      return await (0, uk.postBinaryWithMetricsCookiesAndCustomResponse)(`${ek}/code/schematics`, dk.Hb.schematics.toBuffer({
        gameNameWithVariation: Ck,
        lobbyName: Xk,
        request: JSON.stringify(kk)
      }), {
        retries: 0
      }, uk.HttpPayloadType.json)
    }
    var Ye = Ck(417),
      de = Ck(2391),
      ue = Ck(39733);

    function Ke(kk) {
      let {
        path: ek,
        revision: Ck
      } = kk;
      const [Sk, Tk] = (0, Xk.useState)(""), [wk, ik] = (0, Xk.useState)(!1), [Gk, Vk] = (0, Xk.useState)(0);
      return (0, Xk.useEffect)((() => {
        let kk = !1;
        return Tk(""), ik(!1), Ve({
          action: "preview",
          path: ek
        }).then((ek => {
          kk || Tk(`data:image/webp;base64,${ek.previewBase64}`)
        })).catch((ek => {
          console.error("Could not load schematic preview", ek), kk || ik(!0)
        })), () => {
          kk = !0
        }
      }), [ek, Ck, Gk]), (0, Lk.jsxs)("div", {
        className: "SchematicPreview",
        children: [Sk && (0, Lk.jsx)("img", {
          src: Sk,
          alt: `Preview of ${ek}`
        }), !Sk && !wk && (0, Lk.jsx)(Ak.b, {
          loaderType: "Secondary"
        }), wk && (0, Lk.jsxs)(Lk.Fragment, {
          children: [(0, Lk.jsx)("div", {
            className: "SmallTextLight",
            role: "status",
            children: "Preview unavailable."
          }), (0, Lk.jsx)(Pk.d, {
            onClick: () => {
              Vk(Gk + 1)
            },
            children: "Retry preview"
          })]
        })]
      })
    }
    var Qe = Ck(6703);

    function Je(kk) {
      var ek;
      let {
        initialPath: Ck,
        onChanged: Sk,
        onClose: Tk
      } = kk;
      const wk = "" === Ck,
        [ik, Gk] = (0, Xk.useState)(null),
        [Vk, Yk] = (0, Xk.useState)(Ck),
        [dk, Kk] = (0, Xk.useState)(!1),
        [Qk, Jk] = (0, Xk.useState)(!1),
        [xk, ck] = (0, Xk.useState)(null),
        [Ak, yk] = (0, Xk.useState)(!1),
        [Uk, Rk] = (0, Xk.useState)(""),
        lk = (0, Xk.useRef)(null),
        pk = (0, Xk.useRef)(!1),
        nk = (0, Xk.useRef)(!0);
      (0, Xk.useEffect)((() => (nk.current = !0, Ve({
        action: "state"
      }).then((kk => {
        nk.current && Gk(kk)
      })).catch((kk => {
        console.error("Could not load schematic assets", kk), nk.current && Rk("Could not load schematics. Reopen this panel to retry.")
      })), () => {
        nk.current = !1
      })), []);
      const fk = null === ik || void 0 === ik ? void 0 : ik.assets[Ck],
        Zk = Object.keys(null !== (ek = null === ik || void 0 === ik ? void 0 : ik.assets) && void 0 !== ek ? ek : {}).length,
        ak = Vk.trim(),
        qk = ak ? (0, sk.d)(ak) ? null !== ik && void 0 !== ik && ik.assets[ak] && (wk || ak !== Ck) ? "A schematic already uses that path." : "" : "Use a relative path ending in .bloxdschem." : "",
        bk = !!ak && !qk && (wk ? Zk < sk.h : ak !== Ck),
        rk = Ak || !ik;
      async function Mk(kk) {
        if (!pk.current && nk.current) {
          pk.current = !0, yk(!0), Rk("");
          try {
            const ek = await Ve({
              ...kk,
              expectedRevision: ik.revision
            });
            Sk(ek), nk.current && Tk()
          } catch (Ck) {
            var ek;
            if (console.error("Schematic asset operation failed", Ck), nk.current) Rk(Ck instanceof Ye.b ? null !== (ek = Ck.errorMessageForUser) && void 0 !== ek ? ek : Ck.message : String(Ck));
            try {
              const kk = await Ve({
                action: "state"
              });
              Sk(kk), nk.current && Gk(kk)
            } catch (Xk) {
              console.error("Could not refresh schematic assets", Xk)
            }
          } finally {
            pk.current = !1, nk.current && yk(!1)
          }
        }
      }
      return (0, Lk.jsxs)("div", {
        className: "WorldCodeSchematicPanel InputGenericPopup PromptGenericPopup FileTreePathPopup",
        children: [(0, Lk.jsx)(ee.c, {
          children: wk ? "New schematic" : dk ? "Rename schematic" : "Schematic"
        }), Uk && (0, Lk.jsx)("div", {
          className: "InputGenericPopupError SmallTextLight",
          role: "alert",
          children: Uk
        }), !ik && !Uk && (0, Lk.jsx)("div", {
          className: "SmallTextLight",
          children: "Loading schematic\u2026"
        }), (0, Lk.jsxs)("fieldset", {
          disabled: rk,
          children: [wk || dk ? (0, Lk.jsxs)("label", {
            className: "SchematicField",
            children: [(0, Lk.jsx)("span", {
              className: "SmallTextBold",
              children: "Project path"
            }), (0, Lk.jsx)("div", {
              className: "InputGenericPopupInputRow",
              children: (0, Lk.jsx)(de.c, {
                className: "InputGenericPopupInput",
                defaultValue: Ck,
                placeholderText: "maps/arena.bloxdschem",
                maxLength: 64,
                onValueChange: Yk
              }, dk ? "rename" : "create")
            })]
          }) : (0, Lk.jsx)("div", {
            className: "SchematicPath SmallTextBold",
            children: Ck
          }), (wk || dk) && qk && (0, Lk.jsx)("div", {
            className: "InputGenericPopupError SmallTextLight",
            role: "alert",
            children: qk
          }), wk ? (0, Lk.jsxs)(Lk.Fragment, {
            children: [Zk >= sk.h && (0, Lk.jsxs)("div", {
              className: "SmallTextLight",
              children: ["Delete a schematic before adding another (", sk.h, " maximum)."]
            }), Qk ? (0, Lk.jsxs)(Lk.Fragment, {
              children: [(0, Lk.jsx)("div", {
                className: "SmallTextBold",
                children: "Choose from profile"
              }), (0, Lk.jsx)("div", {
                className: "SchematicProfilePicker",
                "aria-disabled": rk || !bk,
                children: (0, Lk.jsx)(ue.e, {
                  loading: null === xk,
                  schematics: null !== xk && void 0 !== xk ? xk : [],
                  disableAutoExport: !0,
                  onSchematicPicked: kk => {
                    !rk && bk && Mk({
                      action: "profile",
                      path: ak,
                      schematicId: kk.schematicId
                    })
                  }
                })
              }), (0, Lk.jsx)("div", {
                className: "InputGenericPopupButtons",
                children: (0, Lk.jsx)(Pk.d, {
                  className: "InputGenericPopupButton",
                  disabled: rk,
                  onClick: () => {
                    Jk(!1)
                  },
                  children: "Back"
                })
              })]
            }) : (0, Lk.jsxs)("div", {
              className: "InputGenericPopupButtons",
              children: [(0, Lk.jsx)(Pk.d, {
                className: "InputGenericPopupButton",
                disabled: rk || !bk,
                onClick: () => {
                  (0, Qe.g)(lk.current)
                },
                children: "Upload Schematic"
              }), (0, Lk.jsx)(Pk.d, {
                className: "InputGenericPopupButton",
                disabled: rk || !bk,
                onClick: () => {
                  !async function() {
                    if (Jk(!0), Rk(""), !xk) try {
                      const kk = await (0, uk.postJsonWithMetricsCookiesAndJsonResponse)(`${ie.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
                        retries: 0,
                        minTimeout: 3e3
                      });
                      nk.current && ck(kk)
                    } catch (kk) {
                      console.error("Could not load profile schematics", kk), nk.current && (Jk(!1), Rk("Could not load your schematics. Try again."))
                    }
                  }()
                },
                children: "Choose from profile"
              })]
            }), (0, Lk.jsx)("input", {
              ref: lk,
              type: "file",
              accept: ".bloxdschem",
              hidden: !0,
              onChange: kk => {
                var ek;
                const Ck = null === (ek = kk.target.files) || void 0 === ek ? void 0 : ek[0];
                if (kk.target.value = "", !Ck) return;
                if (Ck.size > sk.l) return void Rk("The schematic file is too large.");
                const Xk = ak;
                yk(!0);
                const Sk = new FileReader;
                Sk.onload = () => {
                  Mk({
                    action: "upload",
                    path: Xk,
                    base64: String(Sk.result).split(",")[1]
                  })
                }, Sk.onerror = () => {
                  console.error("Could not read schematic file", Sk.error), nk.current && (yk(!1), Rk("Could not read the selected file."))
                }, Sk.readAsDataURL(Ck)
              }
            })]
          }) : fk ? (0, Lk.jsxs)(Lk.Fragment, {
            children: [!dk && (0, Lk.jsx)(Ke, {
              path: Ck,
              revision: ik.revision
            }), !dk && (0, Lk.jsxs)("p", {
              className: "SchematicDetails SmallTextLight",
              children: [Math.ceil(fk.byteSize / 1024), " KB \xb7 ", fk.dimensions.join(" \xd7 "), " blocks"]
            }), (0, Lk.jsx)("div", {
              className: "InputGenericPopupButtons",
              children: dk ? (0, Lk.jsxs)(Lk.Fragment, {
                children: [(0, Lk.jsx)(Pk.d, {
                  className: "InputGenericPopupButton",
                  disabled: rk || !bk,
                  onClick: () => {
                    Mk({
                      action: "rename",
                      path: Ck,
                      newPath: ak
                    })
                  },
                  children: "Rename"
                }), (0, Lk.jsx)(Pk.d, {
                  className: "InputGenericPopupButton",
                  disabled: rk,
                  onClick: () => {
                    Kk(!1), Yk(Ck)
                  },
                  children: "Cancel"
                })]
              }) : (0, Lk.jsxs)(Lk.Fragment, {
                children: [(0, Lk.jsx)(Pk.d, {
                  className: "InputGenericPopupButton",
                  disabled: rk,
                  onClick: () => {
                    Kk(!0)
                  },
                  children: "Rename"
                }), (0, Lk.jsx)(Pk.S, {
                  className: "InputGenericPopupButton",
                  disabled: rk,
                  onClick: () => {
                    Mk({
                      action: "remove",
                      path: Ck
                    })
                  },
                  children: "Delete"
                })]
              })
            })]
          }) : ik && (0, Lk.jsx)("div", {
            className: "SmallTextLight",
            children: "This schematic is no longer in the project."
          })]
        })]
      })
    }

    function Pe(kk) {
      if ("string" !== typeof kk) return null;
      try {
        const ek = JSON.parse(kk);
        return (0, fk.j)(null === ek || void 0 === ek ? void 0 : ek.worldCodeEngine) && "boolean" === typeof ek.engineLocked && function(kk) {
          if (null === kk) return !0;
          const ek = null === kk || void 0 === kk ? void 0 : kk.location;
          return "string" === typeof(null === kk || void 0 === kk ? void 0 : kk.reason) && (null === ek || "string" === typeof(null === ek || void 0 === ek ? void 0 : ek.path) && Number.isInteger(ek.line))
        }(ek.fallback) ? ek : (console.error("[CodeCollab] Malformed engine settings", kk), null)
      } catch (ek) {
        return console.error("[CodeCollab] Failed to parse engine settings", ek), null
      }
    }

    function xe(kk) {
      let {
        length: ek,
        worldCodeOtherFilesLength: Ck
      } = kk;
      const {
        t: Xk,
        selectedLanguage: Sk
      } = (0, Rk.D)(), Tk = void 0 !== Ck, wk = Tk ? (Gk = Ck, (ik = ek) >= (0, ak.z)(Gk) ? "full" : ik + Gk >= 48e4 ? "counter" : "none") : function(kk) {
        return kk >= ak.g ? "full" : kk >= 3e4 ? "counter" : "none"
      }(ek);
      var ik, Gk;
      const Vk = "full" === wk ? Tk ? "codeEditor:worldCodeFull" : "codeEditor:codeBlockFull" : "codeEditor:codeBlockLength",
        Yk = (0, Rk.r)(Sk.code, Vk),
        dk = (Tk ? ak.F : ak.g).toLocaleString(Yk),
        uk = Tk ? ek + Ck : ek;
      return (0, Lk.jsxs)(Lk.Fragment, {
        children: ["counter" === wk && (0, Lk.jsx)("div", {
          className: "CodeEditorLengthNotice CodeEditorLengthCounter",
          children: Xk(Vk, {
            length: uk.toLocaleString(Yk),
            max: dk
          })
        }), (0, Lk.jsx)("div", {
          className: "full" === wk ? "CodeEditorLengthNotice" : void 0,
          role: "status",
          children: "full" === wk && Xk(Vk, {
            max: dk
          })
        })]
      })
    }

    function ce(kk) {
      let {
        fallback: ek,
        onGoToLine: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Rk.D)(), {
        location: Sk
      } = ek;
      return (0, Lk.jsxs)("div", {
        className: "CodeEditorEngineNotice",
        children: [Xk("codeEditorEngine:notice", {
          reason: ek.reason
        }), Sk && (0, Lk.jsxs)(Lk.Fragment, {
          children: [" ", (0, Lk.jsx)("button", {
            type: "button",
            className: "CodeEditorEngineNoticeLink",
            onClick: () => {
              Ck(Sk.path, Sk.line)
            },
            children: Xk("codeEditorEngine:goToLine", {
              line: String(Sk.line)
            })
          })]
        })]
      })
    }
    var Ae = Ck(43196),
      ye = Ck(8756),
      Ue = Ck(43242),
      Re = Ck(7495),
      le = Ck(43246),
      pe = Ck(43254),
      ne = Ck(43265),
      fe = Ck(43272),
      Ze = Ck(83),
      ae = Ck(1168),
      qe = Ck(43278);
    const be = ["chat", "console", "worldView", "docs", "ai"],
      re = {
        chat: "codeEditorChat:title",
        console: "codeEditorConsole:title",
        worldView: "codeEditorWorld:title",
        docs: "general:docs",
        ai: "codeEditorWorld:aiPane"
      },
      Me = {
        chat: "comment-dots",
        console: "terminal",
        worldView: "globe",
        docs: "file-lines",
        ai: "sparkle"
      },
      je = ["left", "right", "top", "bottom"];

    function Le(kk) {
      return {
        ids: [kk],
        active: kk
      }
    }
    const ze = {
      left: [Le("chat")],
      right: [Le("worldView"), Le("docs"), Le("ai")],
      top: [],
      bottom: [Le("console")]
    };

    function he(kk) {
      return "left" === kk || "right" === kk
    }

    function De(kk, ek) {
      return je.find((Ck => kk[Ck].some((kk => kk.ids.includes(ek)))))
    }

    function Ee(kk, ek) {
      return kk[De(kk, ek)].find((kk => kk.ids.includes(ek)))
    }

    function se(kk, ek) {
      return Object.fromEntries(je.map((Ck => [Ck, kk[Ck].map(ek).filter((kk => kk.ids.length > 0))])))
    }

    function Ie(kk, ek) {
      const Ck = kk.ids.indexOf(ek);
      if (-1 === Ck) return kk;
      const Xk = kk.ids.filter((kk => kk !== ek));
      return {
        ids: Xk,
        active: kk.active === ek ? Xk[Math.min(Ck, Xk.length - 1)] : kk.active
      }
    }

    function te(kk, ek, Ck) {
      if ("join" in Ck) return Ck.join === ek ? kk : se(kk, (kk => {
        const Xk = Ie(kk, ek);
        return Xk.ids.includes(Ck.join) ? {
          ids: [...Xk.ids, ek],
          active: ek
        } : Xk
      }));
      const Xk = se(kk, (kk => Ie(kk, ek)));
      return Xk[Ck.dock].push(Le(ek)), Xk
    }

    function We(kk, ek) {
      return Ee(kk, ek).active === ek ? kk : se(kk, (kk => kk.ids.includes(ek) ? {
        ...kk,
        active: ek
      } : kk))
    }

    function He(kk, ek) {
      return se(kk, (kk => {
        const Ck = kk.ids.filter((kk => ek.includes(kk)));
        return {
          ids: Ck,
          active: Ck.includes(kk.active) ? kk.active : Ck[0]
        }
      }))
    }

    function ve(kk, ek) {
      return je.every((Ck => kk[Ck].length === ek[Ck].length && kk[Ck].every(((kk, Xk) => {
        const Sk = ek[Ck][Xk];
        return kk.active === Sk.active && kk.ids.length === Sk.ids.length && kk.ids.every(((kk, ek) => Sk.ids[ek] === kk))
      }))))
    }
    const me = new ne.d("codeEditorPanelDocks", ze, (function(kk) {
      if ("object" !== typeof kk || null === kk) return null;
      const ek = new Set,
        Ck = Object.fromEntries(je.map((Ck => {
          const Xk = kk[Ck],
            Sk = (Array.isArray(Xk) ? Xk : []).flatMap((kk => {
              if ("object" !== typeof kk || null === kk) return [];
              const {
                ids: Ck,
                active: Xk
              } = kk, Sk = (Array.isArray(Ck) ? Ck : []).filter((kk => !(!be.includes(kk) || ek.has(kk)) && (ek.add(kk), !0)));
              return 0 === Sk.length ? [] : [{
                ids: Sk,
                active: Sk.includes(Xk) ? Xk : Sk[0]
              }]
            }));
          return [Ck, Sk]
        })));
      for (const Xk of be) ek.has(Xk) || Ck[De(ze, Xk)].push(Le(Xk));
      return Ck
    }));

    function Oe(kk) {
      me.set(We(me.get(), kk))
    }

    function ge(kk) {
      let {
        ids: ek,
        front: Ck,
        closers: Xk,
        activate: Sk,
        onPress: Tk,
        consumeClick: wk
      } = kk;
      const {
        t: ik
      } = (0, Rk.D)();
      return (0, Lk.jsx)("div", {
        className: "PanelTabStrip",
        role: "tablist",
        "data-pad-tabs": "2",
        children: ek.map((kk => {
          const ek = ik(re[kk]),
            Gk = Xk[kk],
            Vk = "worldView" === kk && kk !== Ck;
          return (0, Lk.jsxs)("div", {
            className: Uk()("PanelTab", {
              Front: kk === Ck,
              Closable: !!Gk,
              Paused: Vk
            }),
            children: [(0, Lk.jsxs)("button", {
              type: "button",
              className: "PanelTabButton",
              role: "tab",
              "aria-selected": kk === Ck,
              "data-pad-tab": !0,
              "data-pad-selected": kk === Ck ? "true" : "false",
              "data-pad-key": `panelTab-${kk}`,
              onPointerDown: Tk && (ek => {
                Tk(kk, ek)
              }),
              onClick: () => {
                wk() || Sk(kk)
              },
              children: [Tk && (0, Lk.jsx)(bk.c, {
                name: "grip-dots-vertical",
                className: "PanelTabGrip"
              }), (0, Lk.jsx)(bk.c, {
                name: Vk ? "pause" : Me[kk]
              }), (0, Lk.jsx)("span", {
                className: "PanelTabTitle",
                children: Vk ? ik("codeEditorPanels:worldPaused") : ek
              })]
            }), Gk && (0, Lk.jsx)("button", {
              type: "button",
              className: "PanelTabClose",
              "aria-label": ik("codeEditorPanels:closeTab", {
                panel: ek
              }),
              onClick: Gk,
              children: (0, Lk.jsx)(bk.c, {
                name: "xmark"
              })
            })]
          }, kk)
        }))
      })
    }
    const Ne = [
        ["worldView", "max(18rem, 40%)"],
        ["docs", "40%"],
        ["ai", "max(18rem, 36%)"],
        ["console", "max(18rem, 28%)"],
        ["chat", "max(16rem, 24%)"]
      ],
      Be = ["ai", "docs"];

    function Fe(kk) {
      return kk.includes("console") ? "max(10rem, 45%)" : kk.some((kk => Be.includes(kk))) ? "max(18rem, 38%)" : "max(12rem, 30%)"
    }

    function kC(kk) {
      let {
        id: ek,
        host: Ck,
        front: Sk
      } = kk;
      const Tk = (0, Xk.useRef)(null);
      return (0, Xk.useLayoutEffect)((() => {
        const kk = Tk.current;
        return kk.appendChild(Ck), () => {
          kk.removeChild(Ck)
        }
      }), [Ck]), (0, Lk.jsx)("div", {
        ref: Tk,
        className: Uk()("CodeEditorPanelSlot", {
          Behind: !Sk
        }),
        "data-panel-id": ek
      })
    }

    function eC(kk) {
      let {
        dock: ek,
        groups: Ck,
        groupKey: Xk,
        size: Sk,
        hostFor: Tk,
        closers: wk,
        worldExpanded: ik,
        movable: Gk,
        onPress: Vk,
        consumeClick: Yk,
        activate: dk,
        hint: uk
      } = kk;
      const Qk = he(ek),
        Jk = Ck.some((kk => "worldView" === kk.active)),
        Pk = Jk && ik,
        xk = kk => Ck.some((ek => ek.ids.includes(kk)));
      return (0, Lk.jsx)(qe.e, {
        side: ek,
        defaultSize: Sk,
        covers: Pk ? "always" : xk("worldView") || xk("ai") ? "narrow" : void 0,
        className: Uk()({
          HoldsWorld: xk("worldView")
        }),
        children: (0, Lk.jsx)("div", {
          className: Uk()("CodeEditorDock", Qk ? "Vertical" : "Horizontal", {
            WorldInFront: Jk,
            WorldExpanded: Pk,
            Movable: Gk
          }),
          "data-dock": ek,
          children: Ck.map(((kk, ek) => {
            const Sk = ek === Ck.length - 1,
              ik = kk.active,
              Jk = kk.ids.length > 1,
              Pk = "worldView" === ik && !Jk && Qk ? void 0 : 100 / Ck.length + "%";
            return (0, Lk.jsx)(qe.e, {
              side: Sk ? void 0 : Qk ? "top" : "left",
              defaultSize: Sk ? void 0 : Pk,
              onClose: Jk ? void 0 : wk[ik],
              className: Uk()("CodeEditorDockedPanel", {
                DockedWorld: "worldView" === ik,
                Tabbed: Jk
              }),
              children: (0, Lk.jsxs)("div", {
                className: "CodeEditorPanelGroup",
                "data-group-front": ik,
                children: [Jk && (0, Lk.jsx)(ge, {
                  ids: kk.ids,
                  front: ik,
                  closers: wk,
                  activate: dk,
                  onPress: Gk ? Vk : void 0,
                  consumeClick: Yk
                }), (0, Lk.jsx)("div", {
                  className: "CodeEditorPanelGroupBody",
                  "data-pad-tab-panel": !0,
                  children: kk.ids.map((kk => (0, Lk.jsx)(kC, {
                    id: kk,
                    host: Tk(kk),
                    front: kk === ik
                  }, kk)))
                }), (null === uk || void 0 === uk ? void 0 : uk.front) === ik && (0, Lk.jsx)(Kk.e, {
                  level: 2,
                  className: "CodeEditorPanelGroupHint",
                  children: uk.content
                })]
              })
            }, Xk(kk))
          }))
        })
      })
    }
    const CC = 40,
      XC = {
        left: [-1, 0],
        right: [1, 0],
        top: [0, -1],
        bottom: [0, 1]
      };

    function SC(kk) {
      return [kk.left + kk.width / 2, kk.top + kk.height / 2]
    }

    function oC(kk) {
      const [ek, Ck] = SC(kk);
      return {
        left: ek - 70,
        top: Ck - 70,
        width: 140,
        height: 140
      }
    }

    function TC(kk, ek) {
      const {
        left: Ck,
        top: Xk,
        width: Sk,
        height: Tk
      } = kk;
      return ek ? {
        left: Ck,
        top: Xk + Tk / 2,
        width: Sk,
        height: Tk / 2
      } : {
        left: Ck + Sk / 2,
        top: Xk,
        width: Sk / 2,
        height: Tk
      }
    }

    function wC(kk, ek) {
      let {
        main: Ck,
        centre: Xk
      } = ek;
      if (he(kk)) {
        const ek = .3 * Xk.width;
        return {
          left: "left" === kk ? Xk.left : Xk.left + Xk.width - ek,
          top: Ck.top,
          width: ek,
          height: Ck.height
        }
      }
      const Sk = .3 * Xk.height;
      return {
        left: Xk.left,
        top: "top" === kk ? Xk.top : Xk.top + Xk.height - Sk,
        width: Xk.width,
        height: Sk
      }
    }

    function iC(kk, ek, Ck, Xk) {
      return he(kk) ? Ck.codeWidth + Xk - ek.width < 280 : Ck.code.height + Xk - ek.height < 160
    }

    function GC(kk, ek, Ck) {
      const [Xk, Sk] = SC(ek), Tk = kk.filter((kk => "worldView" !== kk));
      let wk = null,
        ik = 1 / 0;
      for (const Gk of Tk.length > 0 ? Tk : kk) {
        const kk = Ck.groups[Gk];
        if (kk) {
          const [ek, Ck] = SC(kk), Tk = Math.hypot(ek - Xk, Ck - Sk);
          Tk < ik && (wk = Gk, ik = Tk)
        }
      }
      return wk
    }

    function VC(kk, ek, Ck, Xk) {
      const Sk = He(kk, ek),
        Tk = je.flatMap((kk => Sk[kk].filter((kk => !kk.ids.includes(Ck))).map((kk => kk.active)))),
        wk = kk => Sk[kk].filter((kk => kk.ids.some((kk => kk !== Ck)))).length + 1,
        ik = De(kk, Ck),
        Gk = 1 === Sk[ik].length && 1 === Sk[ik][0].ids.length && !!Xk.docks[ik],
        Vk = kk => Gk && he(kk) === he(ik) ? he(kk) ? Xk.docks[ik].width : Xk.docks[ik].height : 0,
        Yk = Sk[ik].some((kk => 1 === kk.ids.length && kk.ids[0] === Ck)),
        dk = kk => {
          const ek = Xk.docks[kk];
          if (!ek || kk === ik && Yk) return !1;
          const Tk = ((kk, ek) => {
            const Tk = Sk[kk].findIndex((kk => kk.ids.includes("worldView"))),
              wk = Sk[kk][Tk],
              ik = null === wk || void 0 === wk ? void 0 : wk.ids.filter((kk => kk !== Ck));
            return he(kk) && "worldView" !== Ck && "worldView" === (null === ik || void 0 === ik ? void 0 : ik.join()) ? 1 === wk.ids.length && Tk < Sk[kk].length - 1 ? Xk.groups.worldView.height : Math.min(9 * ek.width / 16, ek.height / 2) : 0
          })(kk, ek);
          return ((he(kk) ? ek.height : ek.width) - Tk) / (wk(kk) - (Tk > 0 ? 1 : 0)) < 160
        },
        uk = [],
        Kk = (Tk, wk) => {
          var ik;
          wk ? uk.push({
            ...Tk,
            place: {
              join: wk
            },
            preview: Xk.groups[wk],
            keepsCodeRoom: !0
          }) : (ik = Tk.place, ve(He(te(kk, Ck, ik), ek), Sk) || uk.push({
            ...Tk,
            keepsCodeRoom: !1
          }))
        },
        [Qk, Jk] = SC(Xk.main),
        [Pk, xk] = SC(Xk.code),
        ck = {
          left: [Xk.main.left + 10 + 20, Jk],
          right: [Xk.main.left + Xk.main.width - 10 - 20, Jk],
          top: [Qk, Xk.main.top + 10 + 20],
          bottom: [Qk, Xk.main.top + Xk.main.height - 10 - 20]
        };
      for (const Ak of je) {
        const kk = {
            dock: Ak
          },
          ek = Xk.docks[Ak],
          Ck = wk(Ak) > 1 && ek ? TC(ek, he(Ak)) : wC(Ak, Xk),
          ik = (0 === Sk[Ak].length ? iC(Ak, Ck, Xk, Vk(Ak)) : dk(Ak)) ? GC(Tk, Ck, Xk) : null,
          [Gk, Yk] = XC[Ak];
        Kk({
          key: `edge-${Ak}`,
          kind: "edge",
          arrow: Ak,
          x: ck[Ak][0],
          y: ck[Ak][1],
          place: kk,
          preview: Ck
        }, ik), Kk({
          key: `compass-${Ak}`,
          kind: "compass",
          arrow: Ak,
          x: Pk + 44 * Gk,
          y: xk + 44 * Yk,
          place: kk,
          preview: Ck
        }, ik)
      }
      for (const Ak of Tk) {
        const kk = Xk.groups[Ak];
        if (kk) {
          const [ek, Ck] = SC(kk);
          uk.push({
            key: `tab-${Ak}`,
            kind: "tab",
            arrow: null,
            x: ek,
            y: Ck,
            place: {
              join: Ak
            },
            preview: kk,
            keepsCodeRoom: !1
          })
        }
      }
      return uk
    }

    function YC(kk, ek, Ck) {
      var Xk, Sk;
      return null !== (Xk = null !== (Sk = kk.find((kk => Math.abs(ek - kk.x) <= 20 && Math.abs(Ck - kk.y) <= 20))) && void 0 !== Sk ? Sk : kk.find((kk => "tab" === kk.kind && (kk => {
        let {
          left: Xk,
          top: Sk,
          width: Tk,
          height: wk
        } = kk;
        return ek >= Xk && ek <= Xk + Tk && Ck >= Sk && Ck <= Sk + wk
      })(kk.preview)))) && void 0 !== Xk ? Xk : null
    }
    const dC = {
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

    function uC(kk) {
      let {
        drag: ek
      } = kk;
      const {
        t: Ck
      } = (0, Rk.D)(), {
        main: Xk,
        guides: Sk,
        target: Tk
      } = ek, wk = kk => ({
        left: kk.left - Xk.left,
        top: kk.top - Xk.top,
        width: kk.width,
        height: kk.height
      }), ik = Sk.some((kk => "compass" === kk.kind)), Gk = ek.x - Xk.left > Xk.width - 200;
      return (0, Lk.jsxs)("div", {
        className: "PanelDockGuides",
        children: [Tk && (0, Lk.jsx)("div", {
          className: "PanelDockPreview",
          style: wk(Tk.preview)
        }), ik && (0, Lk.jsx)(Kk.e, {
          level: 2,
          className: "PanelDockCompassPlate",
          style: wk(oC(ek.code))
        }), Sk.map((kk => {
          const ek = kk.arrow && dC[kk.arrow];
          return (0, Lk.jsxs)("div", {
            className: Uk()("PanelDockGuide", `PanelDockGuide-${kk.kind}`, {
              Targeted: kk === Tk
            }),
            style: wk({
              left: kk.x - 20,
              top: kk.y - 20,
              width: CC,
              height: CC
            }),
            children: [ek && (0, Lk.jsx)(bk.c, {
              name: ek.name,
              flip: ek.flip
            }), !ek && (0, Lk.jsx)(bk.c, {
              name: "layer-group"
            })]
          }, kk.key)
        })), (0, Lk.jsxs)(Kk.e, {
          level: 2,
          className: Uk()("PanelDockDragLabel", {
            Left: Gk
          }),
          style: {
            left: ek.x - Xk.left,
            top: ek.y - Xk.top
          },
          children: [Ck(re[ek.id]), Tk && "join" in Tk.place && (0, Lk.jsx)("div", {
            className: "PanelDockDragNote",
            children: Ck(Tk.keepsCodeRoom ? "codeEditorPanels:joinsForCode" : "codeEditorPanels:joins", {
              group: Ck(re[Tk.place.join])
            })
          })]
        })]
      })
    }
    var KC = Ck(2384),
      QC = Ck(50),
      JC = Ck(2251),
      PC = Ck(7623);

    function xC(kk, ek) {
      (0, Xk.useEffect)((() => {
        if (!kk) return;
        const Ck = kk => {
          if ("Escape" === kk.key) {
            if (!(0, JC.v)(ek)) return;
            kk.stopPropagation(), kk.preventDefault(), ek()
          } else Ck = kk.code, Object.entries(ck.t).some((kk => {
            let [ek, Xk] = kk;
            const Sk = QC.d[ek];
            return Sk.includes("ui") && !Sk.includes("core") && Xk.includes(Ck)
          })) && !(0, PC.j)(kk.target) && kk.preventDefault();
          var Ck
        };
        window.addEventListener("keydown", Ck, !0);
        const Xk = (0, JC.r)(ek);
        return () => {
          window.removeEventListener("keydown", Ck, !0), Xk()
        }
      }), [kk, ek])
    }

    function cC(kk) {
      const {
        left: ek,
        top: Ck,
        width: Xk,
        height: Sk
      } = kk.getBoundingClientRect();
      return {
        left: ek,
        top: Ck,
        width: Xk,
        height: Sk
      }
    }

    function AC(kk) {
      var ek, Ck;
      const Xk = cC(kk.querySelector(".CodeEditorCentreRow")),
        Sk = {
          main: cC(kk),
          centre: cC(kk.querySelector(".CodeEditorCentre")),
          code: Xk,
          codeWidth: Xk.width - (null !== (ek = null === (Ck = kk.querySelector(".CodeEditorCentreRow > .CodeEditorFileTree")) || void 0 === Ck ? void 0 : Ck.getBoundingClientRect().width) && void 0 !== ek ? ek : 0),
          docks: {},
          groups: {}
        };
      for (const Tk of kk.querySelectorAll("[data-dock]")) Sk.docks[Tk.dataset.dock] = cC(Tk);
      for (const Tk of kk.querySelectorAll("[data-group-front]")) Sk.groups[Tk.dataset.groupFront] = cC(Tk);
      return Sk
    }

    function yC(kk, ek, Ck) {
      const [Sk, Tk] = (0, Xk.useState)(null), wk = (0, Xk.useRef)({
        layout: kk,
        shown: ek,
        onDrop: Ck
      });
      wk.current = {
        layout: kk,
        shown: ek,
        onDrop: Ck
      };
      const ik = (0, Xk.useRef)(null),
        Gk = (0, Xk.useRef)(!1);
      xC(null !== Sk, (0, Xk.useCallback)((() => {
        var kk;
        null === (kk = ik.current) || void 0 === kk || kk.call(ik)
      }), []));
      const Vk = (0, Xk.useCallback)(((kk, ek) => {
        if (0 !== ek.button || ik.current) return;
        ek.preventDefault();
        const Ck = ek.currentTarget,
          Xk = Ck.closest(".CodeEditorMainArea"),
          {
            pointerId: Sk,
            clientX: Vk,
            clientY: Yk
          } = ek;
        let dk = null;
        Gk.current = !1;
        const uk = ek => {
            if (ek.pointerId === Sk) {
              if (!dk) {
                if (Math.hypot(ek.clientX - Vk, ek.clientY - Yk) < 6) return;
                const {
                  layout: Ck,
                  shown: Sk
                } = wk.current, Tk = AC(Xk);
                dk = {
                  id: kk,
                  x: 0,
                  y: 0,
                  main: Tk.main,
                  code: Tk.code,
                  guides: VC(Ck, Sk, kk, Tk),
                  target: null
                }, Gk.current = !0, (0, KC.s)()
              }
              ek.preventDefault(), dk = {
                ...dk,
                x: ek.clientX,
                y: ek.clientY,
                target: YC(dk.guides, ek.clientX, ek.clientY)
              }, Tk(dk)
            }
          },
          Kk = ek => {
            if (ek.pointerId !== Sk) return;
            const Ck = dk && YC(dk.guides, ek.clientX, ek.clientY);
            Pk(), Jk(), Ck && wk.current.onDrop(kk, Ck.place, Ck.keepsCodeRoom)
          },
          Qk = kk => {
            kk.pointerId === Sk && xk()
          },
          Jk = () => {
            setTimeout((() => {
              Gk.current = !1
            }))
          },
          Pk = () => {
            ik.current = null, window.removeEventListener("pointermove", uk), window.removeEventListener("pointerup", Kk), window.removeEventListener("lostpointercapture", Qk), Ck.isConnected && Ck.hasPointerCapture(Sk) && Ck.releasePointerCapture(Sk), Tk(null)
          },
          xk = () => {
            Pk(), Gk.current && window.addEventListener("pointerup", Jk, {
              once: !0
            })
          };
        ik.current = xk, Ck.setPointerCapture(Sk), window.addEventListener("pointermove", uk), window.addEventListener("pointerup", Kk), window.addEventListener("lostpointercapture", Qk)
      }), []);
      return {
        drag: Sk,
        press: Vk,
        consumeClick: (0, Xk.useCallback)((() => Gk.current), [])
      }
    }

    function UC() {
      const kk = (0, ae.m)(qe.h),
        [ek, Ck] = (0, ne.v)(me),
        Xk = kk ? ze : ek,
        Sk = ve(Xk, ze) ? null : () => {
          Ck(ze)
        };
      return {
        narrow: kk,
        layout: Xk,
        setLayout: Ck,
        reset: Sk
      }
    }

    function RC(kk) {
      const {
        layout: ek
      } = UC();
      return function(kk, ek) {
        const Ck = He(kk, ek);
        return je.flatMap((kk => Ck[kk].map((kk => kk.active))))
      }(ek, kk)
    }

    function lC(kk) {
      let {
        panels: ek,
        worldExpanded: Ck,
        children: Sk
      } = kk;
      const {
        t: Tk
      } = (0, Rk.D)(), {
        narrow: wk,
        layout: ik,
        setLayout: Gk
      } = UC(), Vk = !wk && !Ck, Yk = be.filter((kk => !1 !== ek[kk])), dk = kk => ek[kk], [uk] = (0, Xk.useState)((() => new Map)), Kk = (0, Xk.useRef)(ik), Qk = (0, Xk.useRef)(null);
      ve(Kk.current, ik) || (Qk.current ??= function(kk) {
        const ek = [],
          Ck = document.activeElement;
        let Xk = null;
        for (const Sk of kk) {
          for (const kk of Sk.querySelectorAll("*")) 0 === kk.scrollTop && 0 === kk.scrollLeft || ek.push([kk, kk.scrollTop, kk.scrollLeft]);
          Ck instanceof HTMLElement && Sk.contains(Ck) && (Xk = () => Ck)
        }
        return () => {
          var kk, Ck;
          for (const [Xk, Sk, Tk] of ek) Xk.scrollTop = Sk, Xk.scrollLeft = Tk;
          null === (kk = Xk) || void 0 === kk || null === (Ck = kk()) || void 0 === Ck || Ck.focus({
            preventScroll: !0
          })
        }
      }(uk.values())), (0, Xk.useLayoutEffect)((() => {
        var kk;
        Kk.current = ik, null === (kk = Qk.current) || void 0 === kk || kk.call(Qk), Qk.current = null
      }), [ik]);
      const [Jk, Pk] = (0, Xk.useState)(null);
      (0, Xk.useEffect)((() => {
        if (!Jk) return;
        const kk = setTimeout((() => {
          Pk(null)
        }), 5e3);
        return () => {
          clearTimeout(kk)
        }
      }), [Jk]);
      const xk = (0, Xk.useCallback)(((kk, ek) => {
          Pk({
            front: kk,
            content: Tk("codeEditorPanels:joinedForCode", {
              panel: Tk(re[kk]),
              group: Tk(re[ek])
            })
          })
        }), [Tk]),
        ck = (0, Xk.useCallback)(((kk, ek, Ck) => {
          Gk(te(me.get(), kk, ek)), Ck && "join" in ek && xk(kk, ek.join)
        }), [Gk, xk]),
        {
          drag: Ak,
          press: yk,
          consumeClick: lk
        } = yC(ik, Yk, ck),
        pk = (0, Xk.useRef)(null);
      pk.current = (kk, ek) => {
        const Ck = ek.target;
        Vk && Ck.closest("[data-panel-drag]") && !Ck.closest("button, a, input, textarea, select, label, [role='button'], [data-pad-focusable]") && yk(kk, ek)
      };
      const nk = kk => {
          let ek = uk.get(kk);
          return ek || (ek = document.createElement("div"), ek.className = "CodeEditorPanelHost", ek.addEventListener("pointerdown", (ek => {
            pk.current(kk, ek)
          })), uk.set(kk, ek)), ek
        },
        fk = (kk, ek) => {
          const Ck = function(kk, ek, Ck, Xk) {
            const Sk = De(kk, Ck),
              Tk = He(kk, ek)[Sk],
              wk = Xk.groups[Ck];
            if (!Tk.some((kk => 1 === kk.ids.length && kk.ids[0] === Ck)) || !wk) return null;
            const ik = he(Sk);
            return (Tk.length > 1 ? (ik ? wk.height : wk.width) < 160 : ik ? Xk.codeWidth < 280 : Xk.code.height < 160) ? GC(Object.keys(Xk.groups).filter((kk => kk !== Ck)), wk, Xk) : null
          }(ek, Yk, kk, AC(nk(kk).closest(".CodeEditorMainArea")));
          return Ck ? (xk(kk, Ck), te(ek, kk, {
            join: Ck
          })) : ek
        },
        Zk = (0, Xk.useRef)(null),
        ak = Yk.join();
      (0, Xk.useLayoutEffect)((() => {
        const kk = Zk.current;
        Zk.current = Yk;
        const ek = Yk.filter((ek => kk && !kk.includes(ek)));
        if (wk || 0 === ek.length) return;
        const Ck = me.get(),
          Xk = ek.reduce(We, Ck),
          Sk = 1 === ek.length ? fk(ek[0], Xk) : Xk;
        ve(Sk, Ck) || Gk(Sk)
      }), [ak, wk]);
      const qk = Object.fromEntries(Yk.map((kk => [kk, dk(kk).close]))),
        bk = He(ik, Yk),
        rk = kk => Ee(ik, kk.ids[0]).ids[0],
        Mk = function(kk) {
          const ek = ek => kk[ek].flatMap((kk => kk.ids)),
            Ck = kk => {
              const Ck = ek(kk);
              return Ck.length > 0 ? Ne.find((kk => {
                let [ek] = kk;
                return Ck.includes(ek)
              }))[1] : "0px"
            },
            Xk = ek("left").some((kk => "chat" !== kk));
          return {
            left: Ck("left"),
            right: Xk ? `min(${Ck("right")}, calc(70% - ${Ck("left")}))` : Ck("right"),
            top: Fe(ek("top")),
            bottom: Fe(ek("bottom"))
          }
        }(bk),
        jk = kk => bk[kk].length > 0 && (0, Lk.jsx)(eC, {
          dock: kk,
          groups: bk[kk],
          groupKey: rk,
          size: Mk[kk],
          hostFor: nk,
          closers: qk,
          worldExpanded: Ck,
          movable: Vk,
          onPress: yk,
          consumeClick: lk,
          activate: Oe,
          hint: Jk
        });
      return (0, Lk.jsxs)(Lk.Fragment, {
        children: [jk("left"), (0, Lk.jsxs)("div", {
          className: Uk()("CodeEditorCentre", {
            HoldsWorld: [...bk.top, ...bk.bottom].some((kk => kk.ids.includes("worldView")))
          }),
          children: [jk("top"), (0, Lk.jsx)("div", {
            className: "CodeEditorCentreRow",
            children: Sk
          }), jk("bottom")]
        }), jk("right"), Ak && (0, Lk.jsx)(uC, {
          drag: Ak
        }), Yk.map((kk => (0, Ze.createPortal)(dk(kk).content, nk(kk), kk)))]
      })
    }

    function pC(kk) {
      let {
        label: ek,
        hint: Ck
      } = kk;
      return (0, Lk.jsxs)("span", {
        className: "CodeEditorOptionText",
        children: [(0, Lk.jsx)("span", {
          children: ek
        }), (0, Lk.jsx)("span", {
          className: "CodeEditorOptionHint",
          children: Ck
        })]
      })
    }

    function nC(kk) {
      let {
        label: ek,
        hint: Ck,
        checked: Xk,
        onChange: Sk
      } = kk;
      return (0, Lk.jsxs)("label", {
        className: "CodeEditorMoreOptionsRow CodeEditorOptionSwitch",
        children: [(0, Lk.jsx)(pC, {
          label: ek,
          hint: Ck
        }), (0, Lk.jsx)(Re.b, {
          checked: Xk,
          onChange: kk => {
            Sk(kk.target.checked)
          }
        })]
      })
    }

    function fC(kk) {
      let {
        setting: ek,
        label: Ck,
        hint: Xk
      } = kk;
      const [Sk, Tk] = (0, ne.v)(ek);
      return (0, Lk.jsx)(nC, {
        label: Ck,
        hint: Xk,
        checked: Sk,
        onChange: Tk
      })
    }

    function ZC() {
      const {
        t: kk
      } = (0, Rk.D)(), ek = (0, Ue.b)(), Ck = (0, Ue.f)();
      return ek ? (0, Lk.jsx)(Lk.Fragment, {
        children: ["logs", "errors"].map((Xk => {
          var Sk;
          const Tk = Ae.o[Xk],
            wk = ek.state.rules.find((kk => kk.key === Tk));
          return wk ? (0, Lk.jsx)(nC, {
            label: kk("logs" === Xk ? "codeEditorConsole:logsInChat" : "codeEditorConsole:errorsInChat"),
            hint: kk("codeEditorConsole:inChatHint"),
            checked: null !== (Sk = Ck.get(Tk)) && void 0 !== Sk ? Sk : !0 === wk.value,
            onChange: kk => {
              Ck.hold(Tk, kk, ek.send({
                type: "setRule",
                key: Tk,
                value: kk
              }, `rule:${Tk}`))
            }
          }, Tk) : null
        }))
      }) : null
    }

    function aC() {
      const {
        t: kk
      } = (0, Rk.D)(), {
        reset: ek
      } = UC();
      return ek ? (0, Lk.jsxs)("div", {
        className: "CodeEditorMoreOptionsRow",
        children: [(0, Lk.jsx)(pC, {
          label: kk("codeEditorPanels:panelLayout"),
          hint: kk("codeEditorPanels:panelLayoutHint")
        }), (0, Lk.jsx)(Pk.g, {
          className: "CodeEditorButton",
          onClick: ek,
          children: kk("codeEditorPanels:resetLayout")
        })]
      }) : null
    }

    function qC(kk) {
      let {
        engine: ek,
        onSetEngine: Ck,
        aiHints: Xk,
        isWorldCode: Sk,
        variation: Tk
      } = kk;
      const {
        t: wk
      } = (0, Rk.D)(), [ik] = (0, ne.v)(ne.g), {
        answer: Gk,
        hasPlayer: Vk
      } = (0, pe.e)(le.j);
      return (0, Lk.jsxs)("div", {
        className: "CodeEditorMoreOptions",
        children: [(0, Lk.jsx)(ee.c, {
          children: wk("codeEditor:moreOptions")
        }), ek && (0, Lk.jsx)(nC, {
          label: wk("codeEditorEngine:toggle"),
          hint: wk("codeEditorEngine:toggleHint"),
          checked: "ses" === ek,
          onChange: kk => {
            Ck(kk ? "ses" : "quickjs")
          }
        }), Xk && (0, Lk.jsx)(nC, {
          label: wk("codeEditorAiHints:toggle"),
          hint: wk("codeEditorAiHints:toggleHint"),
          checked: Xk.shown,
          onChange: Xk.setShown
        }), Xk && Vk && (0, Lk.jsx)(nC, {
          label: wk("aiHelperSafetyCheck:toggle"),
          hint: wk("aiHelperSafetyCheck:toggleHint"),
          checked: !0 === Gk,
          onChange: fe.e
        }), Xk && ne.g.canChange && (0, Lk.jsx)(nC, {
          label: wk("codeEditorAiKeySafetyCheck:toggle"),
          hint: wk("codeEditorAiKeySafetyCheck:toggleHint"),
          checked: ik,
          onChange: fe.c
        }), (0, Lk.jsx)(fC, {
          setting: ne.n,
          label: wk("codeEditorConsole:errorNotes"),
          hint: wk("codeEditorConsole:errorNotesHint")
        }), (0, Lk.jsx)(fC, {
          setting: ne.s,
          label: wk("codeEditorConsole:logNotes"),
          hint: wk("codeEditorConsole:logNotesHint")
        }), Sk && (0, Lk.jsx)(fC, {
          setting: ne.t,
          label: wk("codeEditorWhatRan:toggle"),
          hint: wk("codeEditorWhatRan:toggleHint")
        }), (0, Lk.jsx)(ZC, {}), (0, Lk.jsx)(aC, {}), Tk && (0, Lk.jsxs)("div", {
          className: "CodeEditorMoreOptionsRow",
          children: [(0, Lk.jsx)(ye.c, {
            label: "codeEditor:variationLabel",
            children: (0, Lk.jsx)(de.c, {
              className: "CodeEditorVariationInput",
              maxLength: 32,
              defaultValue: Tk.name,
              onValueChange: Tk.setName,
              onEnter: Tk.reload
            })
          }), (0, Lk.jsx)(Pk.B, {
            className: "CodeEditorButton",
            onClick: Tk.reload,
            children: wk("codeEditor:reloadAsVariation")
          })]
        })]
      })
    }
    var bC = Ck(1884),
      rC = Ck(39864),
      MC = Ck(39870);

    function jC(kk) {
      let {
        close: ek
      } = kk;
      const {
        t: Ck
      } = (0, Rk.D)(), Xk = [{
        name: Ck("codeEditor:welcomeTutorial"),
        tutorial: "welcome"
      }, {
        name: Ck("codeEditor:docsOverviewTutorial"),
        tutorial: "docsOverview"
      }, {
        name: Ck("codeEditorAiTutorial:tutorialName"),
        tutorial: "aiHelperOverview"
      }];
      return (0, Lk.jsxs)("div", {
        className: "PromptGenericPopup CodeEditorTutorialsPopup",
        children: [(0, Lk.jsx)(ee.c, {
          children: Ck("codeEditor:tutorialsTitle")
        }), (0, Lk.jsx)("div", {
          className: "CodeEditorTutorialsList",
          children: Xk.map((kk => (0, Lk.jsx)(Pk.d, {
            className: "CodeEditorTutorialsListButton",
            onClick: () => {
              ek(), (0, MC.D)(kk.tutorial)
            },
            children: kk.name
          }, kk.tutorial)))
        })]
      })
    }
    var LC = Ck(34);

    function zC() {
      const {
        t: kk
      } = (0, Rk.D)();
      return (0, Lk.jsxs)("div", {
        className: "WinterGameJamDescription",
        children: [(0, Lk.jsx)("p", {
          children: kk("winterGameJam:enter")
        }), (0, Lk.jsx)("p", {
          children: kk("winterGameJam:prize")
        })]
      })
    }
    const hC = "winterGameJamPopupShown",
      DC = ["welcome", "docsOverview", "aiHelperOverview"];

    function EC(kk) {
      let {
        onExport: ek
      } = kk;
      const {
        t: Ck
      } = (0, Rk.D)(), Sk = (0, Xk.useRef)(null), Tk = (0, Xk.useRef)(ek);
      Tk.current = ek;
      const wk = () => {
        LC.f.setItem(hC, !0), Sk.current = function(kk) {
          let {
            onPublish: ek
          } = kk;
          return Mk.NotificationProvider.showCustomPopup({
            body: kk => (0, Lk.jsx)(rk.n, {
              className: "WinterGameJamPopup",
              title: "winterGameJam:title",
              subtitle: (0, Lk.jsx)(zC, {}),
              confirm: {
                text: "winterGameJam:publish",
                onClick: () => {
                  kk(), ek()
                }
              }
            }),
            unlockPointerKey: "winterGameJam",
            middleScreenPopupContainerClassName: Wk.b
          })
        }({
          onPublish: () => {
            Tk.current("Holiday")
          }
        })
      };
      return (0, Xk.useEffect)((() => {
        const kk = () => {
          !0 === LC.f.getItem(hC) || DC.some((kk => null !== (0, MC.k)(kk))) || Mk.NotificationProvider.hasPopup() || wk()
        };
        let ek = setTimeout(kk, 0);
        const Ck = () => {
            clearTimeout(ek), ek = setTimeout(kk, 0)
          },
          Xk = (0, MC.G)(Ck),
          Tk = Mk.NotificationProvider.subscribePopupChanges(Ck);
        return () => {
          var kk;
          clearTimeout(ek), Xk(), Tk(), null === (kk = Sk.current) || void 0 === kk || kk.tearDownNotification()
        }
      }), []), (0, Lk.jsxs)(Pk.d, {
        className: "CodeEditorButton WinterGameJamButton",
        ariaLabel: Ck("winterGameJam:button"),
        onClick: wk,
        children: [(0, Lk.jsx)(bk.c, {
          name: "snowflake"
        }), (0, Lk.jsx)("span", {
          className: "WinterGameJamButtonLabel",
          children: Ck("winterGameJam:button")
        })]
      })
    }
    var sC = Ck(769),
      IC = Ck(2721),
      tC = Ck(43008),
      WC = Ck(6254);
    const HC = (0, Xk.forwardRef)((function(kk, ek) {
      let {
        value: Ck,
        onChange: Xk,
        onSubmit: Sk,
        placeholder: Tk,
        maxLength: wk,
        rows: ik = 2,
        allowNewLines: Gk = !1,
        onKeyDown: Vk,
        before: Yk
      } = kk;
      const {
        t: dk
      } = (0, Rk.D)(), uk = "" !== Ck.trim(), Kk = () => {
        uk && Sk()
      };
      return (0, Lk.jsxs)("div", {
        className: "PanelPromptInputRow",
        children: [Yk, (0, Lk.jsx)("textarea", {
          ref: ek,
          className: "PanelPromptInput",
          value: Ck,
          maxLength: wk,
          rows: ik,
          placeholder: Tk,
          spellCheck: !1,
          autoComplete: "off",
          onChange: kk => {
            Xk(Gk ? kk.target.value : kk.target.value.replace(/\r?\n/g, " "))
          },
          onKeyDown: kk => {
            kk.nativeEvent.isComposing || 229 === kk.nativeEvent.keyCode ? kk.stopPropagation() : "Escape" !== kk.key && (kk.stopPropagation(), null === Vk || void 0 === Vk || Vk(kk), kk.defaultPrevented || "Enter" !== kk.key || Gk && kk.shiftKey || (kk.preventDefault(), Kk()))
          }
        }), (0, Lk.jsx)(Pk.d, {
          className: "PanelPromptSend",
          disabled: !uk,
          onClick: Kk,
          ariaLabel: dk("codeEditorPanels:send"),
          children: (0, Lk.jsx)(bk.c, {
            name: "arrow-up"
          })
        })]
      })
    }));

    function vC(kk) {
      let {
        inputRef: ek
      } = kk;
      const {
        t: Ck
      } = (0, Rk.D)(), {
        messages: Sk,
        reportedPlayers: Tk,
        channel: wk
      } = (0, WC.m)(), [ik, Gk] = (0, Xk.useState)(""), Vk = (0, Xk.useRef)({
        stepsBack: 0,
        text: ""
      });
      return (0, Lk.jsxs)("div", {
        className: "CodeEditorChatPanel",
        "data-replay-redact": !0,
        children: [(0, Lk.jsx)("div", {
          className: "CodeEditorChatHeader",
          "data-panel-drag": !0,
          children: (0, Lk.jsx)("span", {
            className: "CodeEditorChatTitle",
            children: Ck("codeEditorChat:title")
          })
        }), 0 === Sk.length ? (0, Lk.jsx)("div", {
          className: "CodeEditorChatEmpty",
          children: Ck("codeEditorChat:empty")
        }) : (0, Lk.jsx)("div", {
          className: "ChatMessages CodeEditorChatMessages",
          children: (0, Lk.jsx)(tC.e, {
            messages: Sk,
            reportedPlayers: Tk
          })
        }), (0, Lk.jsx)(HC, {
          ref: ek,
          value: ik,
          onChange: Gk,
          onSubmit: () => {
            (0, WC.j)(ik), Gk(""), Vk.current = {
              stepsBack: 0,
              text: ""
            }
          },
          maxLength: qk.Gc,
          rows: 1,
          placeholder: wk ? Ck("touchOnly" === (0, sC.c)() ? "codeEditorChat:channelPlaceholderTouch" : "codeEditorChat:channelPlaceholder", {
            channel: wk.channelName
          }) : Ck("codeEditorChat:placeholder"),
          before: wk && (0, Lk.jsx)("button", {
            type: "button",
            className: "CodeEditorChatChannel",
            style: {
              backgroundColor: wk.elementBgColor
            },
            onClick: () => {
              WC.c.selectNextChannel(), ek.current.focus()
            },
            children: (0, Lk.jsx)(IC.c, {
              text: wk.elementContent
            })
          }),
          onKeyDown: kk => {
            const ek = ik === Vk.current.text;
            if ("ArrowUp" !== kk.key && "ArrowDown" !== kk.key || !ek && "" !== ik) "Tab" === kk.key && !kk.shiftKey && wk && (kk.preventDefault(), WC.c.selectNextChannel());
            else {
              kk.preventDefault();
              const Ck = ek ? Vk.current.stepsBack : 0;
              Vk.current = (0, WC.h)(Ck + ("ArrowUp" === kk.key ? 1 : -1)), Gk(Vk.current.text)
            }
          }
        })]
      })
    }
    var mC = Ck(21),
      OC = Ck(2725),
      gC = Ck(1635);
    class NC {
      constructor(kk, ek, Ck) {
        this.measure = kk, this.apply = ek, this.now = Ck, this.last = null, this.resizedAt = -1 / 0, this.resizing = !1, this.stretchedAt = null
      }
      get rect() {
        var kk, ek;
        return null !== (kk = null === (ek = this.last) || void 0 === ek ? void 0 : ek.rect) && void 0 !== kk ? kk : null
      }
      sync() {
        const kk = function(kk) {
          const ek = Math.round(kk.left),
            Ck = Math.round(kk.top);
          return {
            left: ek,
            top: Ck,
            width: Math.round(kk.right) - ek,
            height: Math.round(kk.bottom) - Ck
          }
        }(this.measure());
        if (kk.width <= 0 || kk.height <= 0) return;
        const ek = this.now(),
          Ck = this.last;
        let Xk = {
          width: kk.width,
          height: kk.height
        };
        null === Ck || kk.width === Ck.rect.width && kk.height === Ck.rect.height || (this.resizing = ek - this.resizedAt < 100, this.resizedAt = ek);
        const Sk = null !== Ck && this.resizing && ek - this.resizedAt < 100 && (kk.width !== Ck.bufferSize.width || kk.height !== Ck.bufferSize.height);
        Sk && (this.stretchedAt ??= ek), Sk && ek - this.stretchedAt < 250 ? Xk = Ck.bufferSize : this.stretchedAt = null;
        const Tk = {
          rect: kk,
          bufferSize: Xk
        };
        var wk, ik;
        null !== Ck && (ik = Tk, (wk = Ck).rect.left === ik.rect.left && wk.rect.top === ik.rect.top && wk.rect.width === ik.rect.width && wk.rect.height === ik.rect.height && wk.bufferSize.width === ik.bufferSize.width && wk.bufferSize.height === ik.bufferSize.height) || (this.last = Tk, this.apply(Tk))
      }
      stop() {
        null !== this.last && (this.last = null, this.apply(null))
      }
    }

    function BC(kk) {
      const {
        style: ek
      } = document.documentElement;
      for (const [Ck, Xk] of [
          ["--worldViewLeft", null === kk || void 0 === kk ? void 0 : kk.left],
          ["--worldViewTop", null === kk || void 0 === kk ? void 0 : kk.top],
          ["--worldViewWidth", null === kk || void 0 === kk ? void 0 : kk.width],
          ["--worldViewHeight", null === kk || void 0 === kk ? void 0 : kk.height]
        ]) void 0 === Xk ? ek.removeProperty(Ck) : ek.setProperty(Ck, `${Xk}px`)
    }
    var FC = Ck(1627);

    function kX(kk) {
      return (0, FC.m)().some((ek => ek !== kk))
    }

    function eX(kk, ek) {
      return kk.map((kk => ek ? String(kk) : kk.toFixed(1))).join(", ")
    }

    function CX(kk) {
      let {
        freeCamera: ek,
        picking: Ck,
        hovered: Sk
      } = kk;
      const {
        t: Tk
      } = (0, Rk.D)(), wk = (0, Xk.useRef)(null), Gk = (0, Xk.useRef)(null);
      return (0, Xk.useEffect)((() => {
        const kk = (kk, ek) => {
            kk.textContent !== ek && (kk.textContent = ek)
          },
          Ck = () => {
            const Ck = ek ? ik.gameBridge.lookup("freeCameraPos", null) : null;
            kk(wk.current, eX(null !== Ck && void 0 !== Ck ? Ck : ik.gameBridge.lookup("localPos", null), !1));
            const Xk = ik.gameBridge.lookup("targetedBlockPos", null);
            kk(Gk.current, Xk ? eX(Xk, !0) : "-")
          };
        return Ck(), (0, gC.ob)(Ck)
      }), [ek]), (0, Lk.jsxs)("div", {
        className: "WorldPanelCoordinates",
        children: [(0, Lk.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: Tk(ek ? "codeEditorWorld:camera" : "codeEditorWorld:position")
        }), (0, Lk.jsx)("span", {
          ref: wk
        }), (0, Lk.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: Tk("codeEditorWorld:lookingAt")
        }), (0, Lk.jsx)("span", {
          ref: Gk,
          hidden: Ck
        }), Ck && (0, Lk.jsxs)(Lk.Fragment, {
          children: [(0, Lk.jsx)("span", {
            children: Sk ? eX(Sk.pos, !0) : "-"
          }), Sk && (0, Lk.jsx)("span", {
            className: "WorldPanelCoordsName",
            children: Sk.name
          })]
        })]
      })
    }
    var XX = Ck(43284),
      SX = Ck(2036);

    function oX(kk) {
      const ek = kk.currentTarget.getBoundingClientRect();
      return {
        x: (kk.clientX - ek.left) / ek.width,
        y: (kk.clientY - ek.top) / ek.height
      }
    }

    function TX(kk) {
      const [ek, Ck] = (0, Xk.useState)(!1), [Sk, Tk] = (0, Xk.useState)(null), wk = (0, Xk.useRef)(null);
      (0, Xk.useEffect)((() => {
        if (!ek) return;
        let kk = null,
          Ck = null,
          Xk = 1 / 0;
        const Sk = (0, gC.kb)((ek => {
          Xk += ek;
          const Sk = wk.current;
          if (Sk === Ck && Xk < 100) return;
          Ck = Sk, Xk = 0;
          const Gk = Sk && ik.gameBridge.lookup("blockAtViewPoint", Sk);
          var Vk, Yk;
          (Vk = Gk) === (Yk = kk) || null !== Vk && null !== Yk && Vk.name === Yk.name && (0, XX.i)(Vk.pos, Yk.pos) && (0, XX.i)(Vk.normal, Yk.normal) || (kk = Gk, Tk(Gk), ik.gameBridge.send("setBlockHighlight", Gk))
        }));
        return () => {
          Sk(), null !== kk && ik.gameBridge.send("setBlockHighlight", null), Tk(null)
        }
      }), [ek]);
      const Gk = (0, Xk.useCallback)((() => {
        Ck(!1)
      }), []);
      xC(ek, Gk);
      const Vk = Xk => {
          if (!ek) return;
          const Sk = ik.gameBridge.lookup("blockAtViewPoint", oX(Xk));
          null !== Sk && (Ck(!1), kk(Sk.pos))
        },
        Yk = ek ? (0, SX.f)(Vk, "pointerup") : null,
        dk = {
          onPointerDown: kk => {
            null === Yk || void 0 === Yk || Yk.onPointerDown(kk)
          },
          onPointerMove: kk => {
            wk.current = oX(kk)
          },
          onPointerLeave: () => {
            wk.current = null
          },
          onPointerUp: null === Yk || void 0 === Yk ? void 0 : Yk.onPointerUp,
          onClick: kk => {
            "pointerType" in kk.nativeEvent && "touch" === kk.nativeEvent.pointerType || Vk(kk)
          }
        };
      return {
        picking: ek,
        setPicking: Ck,
        hovered: Sk,
        slotHandlers: dk
      }
    }

    function wX(kk) {
      ik.gameBridge.send("setFreeCameraMovesFly", kk)
    }

    function iX(kk) {
      let {
        shown: ek,
        inView: Ck,
        setShown: Sk,
        canInsertCode: ik,
        unlock: Gk
      } = kk;
      const {
        t: Vk
      } = (0, Rk.D)(), {
        isTouchScreen: dk
      } = (0, mC.r)(["isTouchScreen"]), uk = (0, Xk.useRef)(null), Kk = (0, Xk.useCallback)((() => {
        var kk;
        null === (kk = uk.current.closest(".CodeEditorBg").querySelector(".cm-content")) || void 0 === kk || kk.focus()
      }), []), {
        control: Qk,
        take: xk,
        release: ck,
        blocked: Ak
      } = function(kk, ek) {
        const [Ck, Sk] = (0, Xk.useState)("none"), Tk = (0, Xk.useRef)("none"), [ik, Gk] = (0, Xk.useState)(!1), Vk = kk => {
          Tk.current = kk, Sk(kk)
        }, Yk = (0, Xk.useCallback)((() => {
          const Ck = Tk.current;
          "none" !== Ck && (Vk("none"), (0, FC.o)(ek.request), "mouse" === Ck && kk())
        }), [kk, ek]), dk = (0, Xk.useCallback)((kk => {
          kX(ek.request) ? Gk(!0) : (Vk("mouse" === kk && "touchOnly" !== (0, sC.c)() ? "mouse" : "touch"), (0, FC.n)(ek.request))
        }), [ek]);
        return (0, wk.h)("pointerLockUpdate", (kk => {
          kk && "touch" === Tk.current && "touchOnly" !== (0, sC.c)() ? Vk("mouse") : kk || "mouse" !== Tk.current || Yk()
        })), (0, Xk.useEffect)((() => {
          if (!ik) return;
          const kk = () => {
            kX(ek.request) || Gk(!1)
          };
          return kk(), (0, FC.j)(kk)
        }), [ik, ek]), xC("none" !== Ck, Yk), (0, Xk.useEffect)((() => {
          if ("none" === Ck) return;
          const kk = kk => {
            (0, PC.j)(kk.target) && Yk()
          };
          return document.addEventListener("focusin", kk), () => {
            document.removeEventListener("focusin", kk)
          }
        }), [Ck, Yk]), (0, Xk.useEffect)((() => (document.addEventListener("pointerlockerror", Yk), () => {
          document.removeEventListener("pointerlockerror", Yk)
        })), [Yk]), (0, Xk.useEffect)((() => () => {
          "none" !== Tk.current && ek.wanted() && (0, FC.o)(ek.request)
        }), [ek]), {
          control: Ck,
          take: dk,
          release: Yk,
          blocked: ik
        }
      }(Kk, Gk), yk = (0, ae.m)(qe.h);
      (0, Xk.useEffect)((() => {
        "touch" !== Qk || "shown" !== ek || yk ? "none" === Qk && "expanded" === ek && Sk("shown") : Sk("expanded")
      }), [Qk, yk]),
      function(kk, ek, Ck) {
        const Sk = (0, Xk.useRef)(ek);
        Sk.current = ek;
        const Tk = (0, Xk.useRef)(null);
        (0, Xk.useLayoutEffect)((() => {
          if (!Ck) return;
          const ek = new NC((() => kk.current.getBoundingClientRect()), (kk => {
            var ek;
            "none" !== Sk.current && BC(null !== (ek = null === kk || void 0 === kk ? void 0 : kk.rect) && void 0 !== ek ? ek : null), (0, gC.sb)().setGameView(kk)
          }), (() => performance.now()));
          Tk.current = ek, ek.sync();
          const Xk = (0, gC.ib)((() => {
            ek.sync()
          }));
          return () => {
            Xk(), mC.b.set({
              worldPanelHud: null
            }), ek.stop(), Tk.current = null
          }
        }), [kk, Ck]), (0, Xk.useLayoutEffect)((() => {
          const kk = Tk.current;
          kk && (kk.sync(), BC("none" === ek ? null : kk.rect), mC.b.set({
            worldPanelHud: ek
          }))
        }), [ek, Ck])
      }(uk, "touch" === Qk ? "touchControls" : "none", Ck), (0, Xk.useEffect)((() => {
        Ck || ck()
      }), [Ck, ck]);
      const {
        picking: lk,
        setPicking: pk,
        hovered: nk,
        slotHandlers: {
          onPointerDown: fk,
          ...Zk
        }
      } = TX((kk => {
        Tk.k.Xd("CodeEditorInsertText", {
          text: `[${kk.join(", ")}]`,
          focus: !dk
        }), (0, qe.h)() && Sk("hidden")
      })), ak = function() {
        const {
          allowed: kk,
          movesFly: ek
        } = (0, Yk.i)("freeCamera"), Ck = (0, Xk.useRef)(ek), Sk = (0, Xk.useRef)(ek);
        return Sk.current !== ek && (Sk.current = ek, Ck.current = ek), (0, Xk.useEffect)((() => () => {
          Ck.current && wX(!1)
        }), []), {
          allowed: kk,
          on: ek,
          toggle: () => {
            Ck.current = !ek, wX(!ek)
          }
        }
      }(), qk = (0, Jk.i)("hideCoordinates"), rk = (0, Yk.i)("localPlayerAlive"), Mk = !rk || Ak;
      (0, Xk.useEffect)((() => {
        rk || ck()
      }), [rk, ck]), (0, Xk.useEffect)((() => {
        !Mk && ik && Ck || pk(!1)
      }), [Mk, ik, Ck, pk]);
      const jk = ak.on ? Pk.i : Pk.d,
        zk = lk ? Pk.i : Pk.d;
      return (0, Lk.jsxs)("div", {
        className: "WorldPanel",
        children: [(0, Lk.jsxs)("div", {
          className: "WorldPanelHeader",
          "data-panel-drag": !0,
          children: [(0, Lk.jsx)("span", {
            className: "WorldPanelTitle",
            children: Vk("codeEditorWorld:title")
          }), "touch" === Qk && !yk && (0, Lk.jsx)(Pk.d, {
            className: "WorldPanelButton",
            onClick: ck,
            children: Vk("codeEditorWorld:backToCode")
          }), !Mk && ak.allowed && !dk && (0, Lk.jsx)(bC.g, {
            tooltipInner: Vk("codeEditorWorld:freeCameraTooltip"),
            hoverOnly: !0,
            children: (0, Lk.jsx)(jk, {
              className: "WorldPanelButton",
              ariaPressed: ak.on,
              ariaLabel: Vk("codeEditorWorld:freeCamera"),
              onClick: ak.toggle,
              children: (0, Lk.jsx)(bk.c, {
                name: "video"
              })
            })
          }), !Mk && ik && (0, Lk.jsx)(bC.g, {
            tooltipInner: Vk("codeEditorWorld:pickTooltip"),
            hoverOnly: !0,
            children: (0, Lk.jsxs)(zk, {
              className: "WorldPanelButton",
              ariaPressed: lk,
              onClick: () => {
                ck(), pk(!lk)
              },
              children: [(0, Lk.jsx)(bk.c, {
                name: "crosshairs"
              }), Vk("codeEditorWorld:pick")]
            })
          })]
        }), !qk && (0, Lk.jsx)(CX, {
          freeCamera: ak.on,
          picking: lk,
          hovered: nk
        }), (0, Lk.jsxs)("div", {
          ref: uk,
          className: Uk()("WorldPanelSlot", {
            TouchControl: "touch" === Qk,
            Picking: lk
          }),
          onPointerDown: kk => {
            0 !== kk.button || Mk || lk || xk(kk.pointerType), fk(kk)
          },
          ...Zk,
          children: [!Mk && !lk && (0, Lk.jsx)("div", {
            className: "WorldPanelCrosshair",
            children: "+"
          }), !Mk && "touch" !== Qk && (0, Lk.jsxs)("div", {
            className: "WorldPanelHint",
            children: [lk && Vk(dk ? "codeEditorWorld:tapToPick" : "codeEditorWorld:clickToPick"), !lk && "none" === Qk && !ak.on && Vk(dk ? "codeEditorWorld:tapToPlay" : "codeEditorWorld:clickToPlay"), !lk && "none" === Qk && ak.on && Vk("codeEditorWorld:clickToFly"), "mouse" === Qk && (0, Lk.jsxs)(Lk.Fragment, {
              children: [(0, Lk.jsx)(OC.c, {
                noaAction: "OpenLobbyLeaderboard"
              }), Vk("codeEditorWorld:backToCode")]
            })]
          }), Mk && (0, Lk.jsxs)("div", {
            className: "WorldPanelWaiting",
            children: [(0, Lk.jsx)("span", {
              children: Vk(rk ? "codeEditorWorld:gameWaiting" : "codeEditorWorld:died")
            }), (0, Lk.jsx)(Pk.d, {
              onClick: JC.i,
              children: Vk("codeEditorWorld:toGame")
            })]
          })]
        })]
      })
    }
    var GX = Ck(5670),
      VX = Ck(5400),
      YX = Ck(43291),
      dX = Ck(43300);

    function uX(kk) {
      return "notStarted" === kk.verdict || "failed" === kk.verdict || "notRun" === kk.verdict
    }

    function KX(kk, ek) {
      return "pending" === ek.verdict ? kk("codeEditorConsole:blockRunPending", {
        n: ek.id
      }) : "failed" === ek.verdict ? kk("codeEditorConsole:blockRunFailed", {
        n: ek.id
      }) : "notRun" === ek.verdict ? void 0 === ek.reason ? kk("codeEditorConsole:blockRunNotRun", {
        n: ek.id
      }) : kk("codeEditorConsole:blockRunNotRunBecause", {
        n: ek.id,
        reason: ek.reason
      }) : kk("codeEditorConsole:blockRunRan", {
        n: ek.id
      })
    }

    function QX(kk, ek) {
      return "pending" === ek.verdict ? kk("codeEditorConsole:runPending", {
        n: ek.id
      }) : uX(ek) ? kk("failed" === ek.verdict ? "codeEditorConsole:runFailed" : "codeEditorConsole:runNotStarted", {
        n: ek.id
      }) : "unchanged" === ek.verdict ? kk("codeEditorConsole:runUnchanged", {
        n: ek.id
      }) : ek.callbacks.length > 0 ? kk("codeEditorConsole:runRunning", {
        n: ek.id,
        callbacks: ek.callbacks.join(", ")
      }) : kk("codeEditorConsole:runRunningNoCallbacks", {
        n: ek.id
      })
    }
    const JX = (0, Xk.memo)((function(kk) {
      let {
        entry: ek,
        goToLine: Ck
      } = kk;
      const {
        t: Sk
      } = (0, Rk.D)(), [Tk, wk] = (0, Xk.useState)(!1), ik = (0, Ae.l)(ek.kind), {
        location: Gk
      } = ek;
      return (0, Lk.jsxs)("div", {
        className: Uk()("ConsoleRow", {
          ConsoleRowError: ik,
          ConsoleRowNotice: "notice" === ek.kind,
          ConsoleRowResult: "result" === ek.kind
        }),
        children: [(0, Lk.jsxs)("div", {
          className: "ConsoleRowMain",
          children: [void 0 !== ek.callback && (0, Lk.jsx)("span", {
            className: "ConsoleRowCallback",
            children: ek.callback
          }), (0, Lk.jsx)("span", {
            className: "ConsoleRowText",
            children: ik ? (0, YX.e)(ek.text, void 0, void 0 === ek.callback).text : ek.text
          }), ek.count > 1 && (0, Lk.jsxs)("span", {
            className: "ConsoleRowCount",
            "aria-label": Sk("codeEditorConsole:repeats", {
              count: ek.count
            }),
            children: ["\xd7", ek.count]
          }), Gk && (0, Lk.jsx)("button", {
            type: "button",
            className: "ConsoleRowLine",
            "aria-label": ek.codeBlock ? Sk("codeEditorConsole:goToBlockLine", {
              line: Gk.line
            }) : Sk("codeEditorConsole:goToLine", {
              path: Gk.path,
              line: Gk.line
            }),
            onClick: () => {
              Ck(Gk)
            },
            children: ek.codeBlock ? Sk("codeEditorConsole:blockLine", {
              line: Gk.line
            }) : `${Gk.path}:${Gk.line}`
          }), ik && (0, Lk.jsx)("button", {
            type: "button",
            className: "ConsoleRowDetails",
            "aria-expanded": Tk,
            onClick: () => {
              wk(!Tk)
            },
            children: Sk(Tk ? "codeEditorConsole:hideDetails" : "codeEditorConsole:showDetails")
          })]
        }), Tk && (0, Lk.jsx)("pre", {
          className: "ConsoleRowRaw",
          children: ek.text
        })]
      })
    }));

    function PX(kk) {
      var ek;
      let {
        state: Ck,
        filter: Sk,
        codeBlock: Tk,
        goToLine: wk
      } = kk;
      const {
        t: ik
      } = (0, Rk.D)(), Gk = (0, Xk.useRef)(null), Vk = (0, Xk.useRef)(!0), Yk = (0, Xk.useRef)(0);
      (0, Xk.useLayoutEffect)((() => {
        const kk = Gk.current;
        Vk.current && (kk.scrollTop = kk.scrollHeight)
      }), [Ck.entries, Ck.runs, Sk]), (0, Xk.useEffect)((() => {
        const kk = Gk.current,
          ek = new ResizeObserver((() => {
            Vk.current && (kk.scrollTop = kk.scrollHeight)
          }));
        return ek.observe(kk), () => {
          ek.disconnect()
        }
      }), []);
      const dk = new Map;
      for (const Xk of Ck.entries) {
        if (!(0, dX.e)(Xk, Sk)) continue;
        const kk = dk.get(Xk.runId);
        kk ? kk.push(Xk) : dk.set(Xk.runId, [Xk])
      }
      const uk = kk => (0, Lk.jsx)(JX, {
        entry: kk,
        goToLine: wk
      }, kk.id);
      return (0, Lk.jsx)("div", {
        className: "ConsoleListView",
        children: (0, Lk.jsxs)("div", {
          ref: Gk,
          className: "ConsoleList",
          onScroll: kk => {
            const ek = kk.currentTarget,
              Ck = ek.scrollTop < Yk.current;
            Yk.current = ek.scrollTop, Vk.current = ek.scrollHeight - ek.scrollTop - ek.clientHeight < 8 || Vk.current && !Ck
          },
          children: [(null !== (ek = dk.get(0)) && void 0 !== ek ? ek : []).map(uk), Ck.runs.map((kk => {
            var ek;
            return (0, Lk.jsxs)(Xk.Fragment, {
              children: [(0, Lk.jsx)("div", {
                className: Uk()("ConsoleRunDivider", {
                  ConsoleRunFailed: uX(kk)
                }),
                children: Tk ? KX(ik, kk) : QX(ik, kk)
              }), (null !== (ek = dk.get(kk.id)) && void 0 !== ek ? ek : []).map(uk)]
            }, kk.id)
          }))]
        })
      })
    }

    function xX(kk) {
      let {
        store: ek,
        codeBlock: Ck,
        run: Sk,
        goToLine: Tk
      } = kk;
      const {
        t: wk
      } = (0, Rk.D)(), ik = (0, VX.d)(ek), [Gk, Vk] = (0, Xk.useState)("all"), Yk = 0 === ik.entries.length && 0 === ik.runs.length;
      return (0, Lk.jsxs)("div", {
        className: "CodeEditorConsolePanel",
        "data-replay-redact": !0,
        children: [(0, Lk.jsxs)("div", {
          className: "CodeEditorConsoleHeader",
          "data-panel-drag": !0,
          children: [(0, Lk.jsx)("span", {
            className: "CodeEditorConsoleTitle",
            children: wk("codeEditorConsole:title")
          }), Sk && (0, Lk.jsx)(bC.g, {
            tooltipInner: wk(Ck ? "codeEditorConsole:blockRunTooltip" : "codeEditorConsole:runTooltip"),
            hoverOnly: !0,
            children: (0, Lk.jsxs)(Pk.i, {
              className: "CodeEditorConsoleButton",
              onClick: Sk,
              children: [(0, Lk.jsx)(bk.c, {
                name: "play"
              }), wk("codeEditorConsole:run")]
            })
          }), (0, Lk.jsx)(bC.g, {
            tooltipInner: wk("codeEditorConsole:clearTooltip"),
            hoverOnly: !0,
            children: (0, Lk.jsx)(Pk.d, {
              className: "CodeEditorConsoleButton",
              ariaLabel: wk("codeEditorConsole:clear"),
              onClick: () => {
                ek.clear()
              },
              children: (0, Lk.jsx)(bk.c, {
                name: "trash-can"
              })
            })
          })]
        }), (0, Lk.jsx)("div", {
          className: "CodeEditorConsoleFilters",
          children: (0, Lk.jsx)(GX.e, {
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
            value: Gk,
            onChange: Vk,
            ariaLabel: wk("codeEditorConsole:filterLabel"),
            keepsFocus: !0
          })
        }), Yk && (0, Lk.jsx)("div", {
          className: "CodeEditorConsoleEmpty",
          children: wk(Sk ? Ck ? "codeEditorConsole:blockEmpty" : "codeEditorConsole:empty" : "codeEditorConsole:emptyViewOnly")
        }), !Yk && (0, Lk.jsx)(PX, {
          state: ik,
          filter: Gk,
          codeBlock: Ck,
          goToLine: Tk
        })]
      })
    }
    var cX = Ck(43308);

    function AX(kk) {
      let {
        store: ek,
        codeBlock: Ck,
        run: Sk,
        goToLine: Tk
      } = kk;
      const [wk, ik] = (0, ne.v)(ne.j), Gk = null !== ek && wk, Vk = (0, Xk.useCallback)((() => {
        ik(!0), Oe("console")
      }), [ik]), Yk = (0, Xk.useCallback)((() => {
        ik(!1)
      }), [ik]), dk = (0, Xk.useCallback)((() => {
        wk ? Yk() : Vk()
      }), [wk, Yk, Vk]);
      (0, Xk.useEffect)((() => {
        if (null !== ek) return function(kk, ek, Ck) {
          var Xk, Sk;
          if (!ek) {
            let kk = 0;
            return cX.g.subscribeErrors((ek => {
              let {
                mine: Xk,
                runId: Sk
              } = ek;
              Xk && Sk !== kk && !(0, qe.h)() && (kk = Sk, Ck())
            }))
          }
          let Tk = null !== (Xk = null === (Sk = kk.getState().runs.at(-1)) || void 0 === Sk ? void 0 : Sk.id) && void 0 !== Xk ? Xk : 0;
          return kk.subscribe((() => {
            const ek = kk.getState().runs.at(-1);
            "failed" !== (null === ek || void 0 === ek ? void 0 : ek.verdict) || ek.id === Tk || (0, qe.h)() || (Tk = ek.id, Ck())
          }))
        }(ek, Ck, Vk)
      }), [ek, Ck, Vk]);
      const uk = (0, Xk.useCallback)((kk => {
        let {
          path: ek,
          line: Ck,
          column: Xk
        } = kk;
        Tk(ek, Ck, void 0 === Xk ? void 0 : Xk - 1)
      }), [Tk]);
      return {
        shown: Gk,
        toggle: dk,
        close: Yk,
        render: () => ek && (0, Lk.jsx)(xX, {
          store: ek,
          codeBlock: Ck,
          run: Sk,
          goToLine: uk
        })
      }
    }
    var yX = Ck(6262),
      UX = Ck(42969),
      RX = Ck(43330),
      lX = Ck(43316),
      pX = Ck(43321);

    function nX(kk) {
      return kk.join(",")
    }
    const fX = {
      entries: [],
      runs: [],
      activity: null
    };
    class ZX {
      constructor() {
        this.state = fX, this.nextRunId = 1, this.merger = new lX.e, this.listeners = new Set, this.getState = () => this.state, this.subscribe = kk => (this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }), this.clear = () => {
          this.merger.forgetRepeats();
          const kk = this.state.runs.at(-1);
          this.setState({
            ...this.state,
            entries: [],
            runs: this.state.runs.filter((ek => ek === kk || (0, dX.i)(ek)))
          })
        }
      }
      startRun(kk) {
        this.merger.forgetRepeats();
        const ek = {
            id: this.nextRunId++,
            startedAt: kk,
            verdict: "pending",
            callbacks: [],
            mine: !0
          },
          Ck = [...this.state.runs, ek],
          Xk = Ck.length > 50 ? Ck[0].id : null;
        return this.setState({
          ...this.state,
          runs: null === Xk ? Ck : Ck.slice(1),
          entries: null === Xk ? this.state.entries : this.state.entries.filter((kk => kk.runId > Xk))
        }), ek
      }
      settle(kk, ek) {
        const Ck = this.state.runs.find((ek => {
          let {
            id: Ck
          } = ek;
          return Ck === kk
        }));
        Ck && (0, dX.i)(Ck) && this.setState({
          ...this.state,
          runs: this.state.runs.map((kk => kk === Ck ? {
            ...kk,
            ...ek
          } : kk))
        })
      }
      addLine(kk, ek, Ck) {
        var Xk, Sk, Tk;
        const wk = null === (Xk = ek.codeBlock) || void 0 === Xk ? void 0 : Xk.line,
          ik = void 0 === wk ? ek : {
            ...ek,
            location: {
              path: RX.d,
              line: wk
            }
          },
          Gk = null !== (Sk = null === (Tk = this.state.runs.at(-1)) || void 0 === Tk ? void 0 : Tk.id) && void 0 !== Sk ? Sk : 0,
          {
            entries: Vk,
            runs: Yk
          } = this.merger.add(this.state.entries, this.state.runs, ik, kk, Gk, Ck);
        this.setState({
          ...this.state,
          entries: Vk,
          runs: Yk
        })
      }
      setState(kk) {
        this.state = kk;
        for (const ek of this.listeners) ek()
      }
    }
    const aX = new class {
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
        const ek = this.blockAt(kk),
          Ck = ek.startRun(this.deps.now());
        return this.deps.setTimeout((() => {
          ek.settle(Ck.id, {
            verdict: "notRun"
          })
        }), cX.d), Ck.id
      }
      blockAt(kk) {
        this.armLeave();
        const ek = nX(kk);
        let Ck = this.blocks.get(ek);
        return Ck || (Ck = new ZX, this.blocks.set(ek, Ck)), Ck
      }
      armLeave() {
        this.leaveArmed || (this.leaveArmed = !0, this.deps.onNextLeave((() => {
          this.leaveArmed = !1, this.blocks.clear()
        })))
      }
      settleRun(kk) {
        var ek;
        null === (ek = this.blocks.get(nX(kk.pos))) || void 0 === ek || ek.settle(kk.runId, {
          verdict: kk.verdict,
          ..."notRun" === kk.verdict && null !== kk.reason ? {
            reason: kk.reason
          } : {}
        })
      }
      addLine(kk) {
        let {
          content: ek,
          worldCodeOutput: Ck
        } = kk;
        var Xk;
        null !== Ck && void 0 !== Ck && Ck.codeBlock && (null === (Xk = this.blocks.get(nX(Ck.codeBlock.pos))) || void 0 === Xk || Xk.addLine((0, yX.g)(ek), Ck, this.deps.now()))
      }
    }({
      source: new pX.d,
      onNextLeave: UX.b,
      now: Date.now,
      setTimeout: (kk, ek) => {
        window.setTimeout(kk, ek)
      }
    });

    function qX(kk) {
      let {
        fd: ek,
        setWorld: Ck,
        toggleWorld: Xk,
        aiShown: Sk,
        closeAi: Tk
      } = kk;
      const {
        t: wk
      } = (0, Rk.D)(), ik = Sk ? "ai" : "hidden" !== ek ? "world" : "code", Gk = [{
        value: "code",
        label: wk("codeEditorWorld:codePane")
      }, {
        value: "world",
        label: wk("codeEditorWorld:title")
      }];
      Sk && Gk.push({
        value: "ai",
        label: wk("codeEditorWorld:aiPane")
      });
      return (0, Lk.jsx)("div", {
        className: "CodeEditorPaneSwitch",
        children: (0, Lk.jsx)(GX.e, {
          options: Gk,
          value: ik,
          onChange: kk => {
            "world" !== kk ? (Sk && Tk(), Ck("hidden")) : "hidden" === ek ? Xk() : Tk()
          },
          ariaLabel: wk("codeEditorWorld:panes"),
          keepsFocus: !0
        })
      })
    }
    var bX = Ck(1596),
      rX = Ck(3075);

    function MX(kk) {
      let {
        forceOpen: ek,
        children: Ck
      } = kk;
      const {
        t: Sk
      } = (0, Rk.D)(), [Tk, wk] = (0, Xk.useState)(!1), ik = Tk || ek, Gk = (0, Xk.useRef)(null), Vk = (0, Xk.useRef)(null), Yk = (0, Xk.useCallback)((() => {
        wk(!1)
      }), []);
      return (0, rX.e)(Gk, Yk), xC(Tk, Yk), (0, bX.n)("popup", Vk, Yk, ik), (0, Lk.jsxs)("div", {
        ref: Gk,
        className: "CodeEditorWindowsMenu",
        children: [(0, Lk.jsx)(bC.g, {
          tooltipInner: Sk("codeEditorPanels:windowsTooltip"),
          placement: "top",
          hideTooltip: ik,
          children: (0, Lk.jsxs)(Pk.B, {
            className: "CodeEditorButton",
            ariaExpanded: ik,
            onClick: () => {
              wk(!Tk)
            },
            children: [Sk("codeEditorPanels:windows"), (0, Lk.jsx)(bk.c, {
              name: "caret-up",
              className: "CodeEditorWindowsCaret"
            })]
          })
        }), ik && (0, Lk.jsx)(Kk.e, {
          level: 3,
          surface: "raised",
          ref: Vk,
          className: "CodeEditorWindowsList",
          children: Ck
        })]
      })
    }
    const jX = (0, Xk.forwardRef)((function(kk, ek) {
      let {
        id: Ck,
        shown: Xk,
        toggle: Sk,
        className: Tk
      } = kk;
      const {
        t: wk
      } = (0, Rk.D)();
      return (0, Lk.jsxs)("label", {
        ref: ek,
        className: Uk()("CodeEditorWindowEntry", Tk),
        "data-pad-focusable": !0,
        children: [(0, Lk.jsx)(bk.c, {
          name: Me[Ck]
        }), (0, Lk.jsx)("span", {
          className: "CodeEditorWindowName",
          children: wk(re[Ck])
        }), (0, Lk.jsx)(Re.b, {
          checked: Xk,
          onChange: Sk
        })]
      })
    }));
    var LX = Ck(39980),
      zX = Ck(7139),
      hX = Ck(1369),
      DX = Ck(1386),
      EX = Ck(39883),
      sX = Ck(39881);
    const IX = {
        request: FC.b,
        wanted: () => (0, DX.e)(hX.g.stack())
      },
      tX = {
        request: FC.c,
        wanted: () => null !== hX.g.topDialog()
      };
    var WX = Ck(1988);

    function HX() {
      return (0, WX.n)({
        byPlayer: !0
      }), !0
    }

    function vX(kk, ek) {
      const Ck = (0, Xk.useRef)(ek);
      Ck.current = ek, (0, Xk.useEffect)((() => {
        if (!kk) return;
        const ek = kk => {
          (0, PC.j)(kk.target) && !(0, PC.c)(kk) && (0, ck.r)(kk.code) && (kk.stopPropagation(), kk.preventDefault(), function(kk) {
            const ek = Ck => {
              Ck.code === kk && ("keyup" === Ck.type ? (window.removeEventListener("keydown", ek, !0), window.removeEventListener("keyup", ek, !0)) : Ck.repeat && Ck.stopPropagation())
            };
            window.addEventListener("keydown", ek, !0), window.addEventListener("keyup", ek, !0)
          }(kk.code), Ck.current())
        };
        window.addEventListener("keydown", ek, !0);
        const Xk = (0, JC.d)(HX);
        return () => {
          window.removeEventListener("keydown", ek, !0), Xk()
        }
      }), [kk])
    }
    var mX = Ck(43337),
      OX = Ck(2043),
      gX = Ck(4752);
    const NX = (0, Xk.lazy)((() => Promise.all([Ck.e(367), Ck.e(364), Ck.e(366), Ck.e(363), Ck.e(120), Ck.e(365), Ck.e(141), Ck.e(169), Ck.e(362)]).then((() => Ck(55351))))),
      BX = (0, Xk.lazy)((() => Promise.all([Ck.e(115), Ck.e(117), Ck.e(118), Ck.e(116), Ck.e(369)]).then((() => Ck(55528))))),
      FX = (0, Xk.lazy)((() => Promise.all([Ck.e(367), Ck.e(366), Ck.e(120), Ck.e(117), Ck.e(118), Ck.e(116), Ck.e(365), Ck.e(141), Ck.e(129)]).then((() => Ck(55533)))));

    function kS(kk) {
      return ik.gameBridge.query("worldCodeAiChunk", kk)
    }

    function eS() {
      return ik.gameBridge.query("worldCodeAiGameState", null)
    }

    function CS(kk) {
      const {
        gsUrl: ek,
        gameNameWithVariation: Ck,
        lobbyName: Xk
      } = Ge();
      return (0, uk.postJsonWithMetricsCookiesAndJsonResponse)(`${ek}/code/get-lobby-code`, dk.Hb["get-lobby-code"].toBuffer({
        gameNameWithVariation: Ck,
        lobbyName: Xk,
        path: kk
      }), {
        retries: 1
      })
    }

    function XS(kk) {
      void 0 !== kk && (0, OX.reportAnalyticsClick)({
        id: "code_editor.open",
        value: kk
      })
    }
    let SS = !1;
    const oS = [],
      TS = {
        message: "You do not have permission to view the code.",
        type: "warning"
      },
      wS = (0, Xk.memo)((function(kk) {
        var ek, Ck, yk, jk;
        let {
          show: Ek,
          onOpen: Ik,
          onClose: tk,
          isLobbyCode: vk
        } = kk;
        const mk = (0, Xk.useRef)(""),
          [Ok, gk] = (0, Xk.useState)(null),
          Nk = (0, Xk.useRef)(vk),
          [ee, Ce] = (0, Xk.useState)({
            message: null,
            type: null
          }),
          [Xe, Se] = (0, Xk.useState)(""),
          oe = ee.message ? ee : {
            message: Xe,
            type: "warning"
          },
          [Te, ie] = (0, Xk.useState)(!0),
          [Ye, de] = (0, ne.v)(ne.q),
          [ue, Ke] = (0, ne.v)(ne.e),
          [Qe, Ae] = (0, Xk.useState)(!1),
          [ye, Ue] = (0, Xk.useState)(!1),
          Re = (0, Xk.useRef)(null),
          le = (0, Xk.useRef)(!1);
        (0, Xk.useEffect)((() => {
          var kk;
          ye && le.current && (le.current = !1, null === (kk = Re.current) || void 0 === kk || kk.focus())
        }), [ye]);
        const pe = (0, LX.h)(),
          fe = (0, Xk.useRef)(null),
          Ze = (0, Xk.useRef)(null);
        (0, Xk.useEffect)((() => {
          Ek && (fe.current = null)
        }), [Ek]);
        const {
          worldPanelHud: ae
        } = (0, mC.r)(["worldPanelHud"]), re = (0, hX.j)(DX.x), Me = (0, hX.j)(DX.d), je = (0, hX.j)(DX.h), Le = (0, hX.j)(gX.q), ze = (0, hX.j)(gX.n), he = kk => {
          !Ek || "report" === kk && vk || (vk || (fe.current = kk), KC.current = !0)
        };
        (0, wk.h)("OpenReportMenu", (() => {
          he("report")
        })), (0, wk.h)("OpenStoreFromCodeEditor", (() => {
          he("store")
        })), (0, Xk.useEffect)((() => {
          const kk = fe.current;
          null === kk || "report" === kk && ("makeReport" === re || "makeDiscordReport" === re) || "store" === kk && Me || (fe.current = null, je ? Tk.k.Xd("EditCodeBlock", {
            pos: Ok,
            canChangePos: Nk.current
          }) : (0, MC.u)())
        }), [re, Me, je, Ok]);
        const De = (0, Xk.useRef)(!1);
        (0, Xk.useEffect)((() => {
          vk && (Le ? Ek ? De.current && (De.current = !1, Ze.current = XX.current, Tk.k.Xd("EditLobbyCode", {
            pos: Ok
          })) : De.current = !0 : De.current && (De.current = !1, (0, MC.u)()))
        }), [Le, Ek, vk, Ok]), (0, Xk.useEffect)((() => {
          if (Ek) return () => {
            Ze.current = null
          }
        }), [Ek]);
        const [Ee, se] = function() {
          const [kk, ek] = (0, Xk.useState)(SS);
          return (0, wk.h)("CodeEditorAiHelperShown", (kk => {
            ek(kk)
          })), [kk, (0, Xk.useCallback)((kk => {
            SS = kk, Tk.k.Xd("CodeEditorAiHelperShown", kk)
          }), [])]
        }(), [Ie, te] = (0, Xk.useState)(null), [We, He] = (0, Xk.useState)([]), [ve, me] = (0, Xk.useState)(0), [ge, Ne] = (0, Xk.useState)(0), [Be, Fe] = (0, Xk.useState)(""), kC = (0, Xk.useRef)(null), [eC, CC] = (0, Xk.useState)(vk ? mX.c : null), XC = vk || null !== Ok, SC = (0, Jk.i)("canEditCode"), oC = (0, Jk.i)("canUseDevCreativeItems"), TC = (0, rC.j)("welcome"), wC = (0, rC.j)("docsOverview"), iC = wC ? "docsOverview" : "welcome", GC = null !== wC && void 0 !== wC ? wC : TC, VC = !!SC && ("docsButton" === GC || "hideDocsButton" === GC), YC = (0, rC.j)("aiHelperOverview"), dC = YC ? "aiHelperOverview" : "welcome", uC = null !== YC && void 0 !== YC ? YC : TC, KC = (0, Xk.useRef)(!1), QC = (0, Xk.useRef)(!1), PC = (0, Xk.useRef)(null), [xC, cC] = (0, Xk.useState)(""), [AC, yC] = (0, Xk.useState)(!1), [UC, pC] = (0, Xk.useState)(null), nC = (0, Yk.i)("connectedGame"), fC = vk && SC && "classic" === nC.gameNameWithVariation && !(0, lk.B)(nC.lobbyName), [ZC, aC] = (0, Xk.useState)(null), [LC, zC] = (0, Xk.useState)({
          [pk.e]: ""
        }), [hC, DC] = (0, Xk.useState)(void 0), sC = `${nC.gameNameWithVariation}/${nC.lobbyName}`;
        (0, Xk.useEffect)((() => {
          DC(void 0)
        }), [sC]);
        const [IC, tC] = (0, Xk.useState)({
          assets: {},
          revision: 0
        }), WC = (0, Xk.useRef)(IC), HC = (0, Xk.useCallback)((kk => {
          var ek;
          kk.revision < WC.current.revision || (WC.current = kk, tC(kk), Se(kk.startupError ? `Schematics could not load: ${kk.startupError}` : ""), null === (ek = JX.current) || void 0 === ek || ek.onLobbyFilesChanged({
            ...GX.current,
            ...(0, sk.m)(kk.assets)
          }))
        }), []), [OC, gC] = (0, Xk.useState)(pk.e), [NC, BC] = (0, Xk.useState)(null), [FC, kX] = (0, Xk.useState)(null), eX = (0, Xk.useRef)(!1), CX = (0, Xk.useRef)(null), XX = (0, Xk.useRef)(OC);
        XX.current = OC;
        const SX = (0, Xk.useRef)(NC);
        SX.current = NC;
        const oX = NC ? null : UC,
          TX = oX && !oX.engineLocked ? oX.worldCodeEngine : null,
          wX = (0, Xk.useRef)(FC);
        wX.current = FC;
        const GX = (0, Xk.useRef)(LC);
        GX.current = LC;
        const VX = (0, Xk.useRef)(null),
          YX = (0, Xk.useRef)(null),
          [dX, uX] = (0, Xk.useState)(!1),
          KX = (0, Fk.n)(),
          QX = (0, Xk.useRef)([]),
          JX = (0, Xk.useRef)(null),
          PX = (0, Xk.useRef)(null),
          xX = (0, Xk.useRef)(null);

        function yX(kk) {
          Ce(kk), clearTimeout(PC.current), PC.current = setTimeout((() => {
            Ce({
              message: null,
              type: null
            })
          }), 3e3)
        }
        const UX = (0, Xk.useCallback)((function() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            eX.current && CX.current && (ik.gameBridge.send("sendCodeCollab", {
              VX: nk.b.Leave,
              YX: (0, nk.t)(CX.current),
              sG: !!kk || null
            }), eX.current = !1, CX.current = null), aC(null)
          }), []),
          lX = (0, Xk.useCallback)((kk => {
            const ek = {
              kind: "lobby",
              path: kk
            };
            CX.current = ek, gC(kk), mk.current = "", ik.gameBridge.send("sendCodeCollab", {
              VX: nk.b.Join,
              YX: (0, nk.t)(ek)
            }), eX.current = !0
          }), []),
          pX = (0, Xk.useCallback)((kk => {
            var ek;
            const Ck = null === (ek = PX.current) || void 0 === ek ? void 0 : ek.collabState;
            return Ck && "lobby" === Ck.docKey.kind && Ck.docKey.path === kk && XX.current === kk ? Promise.resolve({
              doc: Ck.doc,
              version: Ck.version,
              clientID: Ck.clientID,
              docKey: Ck.docKey,
              httpConfig: Ck.httpConfig
            }) : new Promise(((ek, Ck) => {
              const Xk = setTimeout((() => {
                  QX.current = QX.current.filter((kk => kk !== Sk)), Ck(new Error(`Timed out joining ${kk}`))
                }), 15e3),
                Sk = Ck => {
                  "lobby" === Ck.docKey.kind && Ck.docKey.path === kk && (clearTimeout(Xk), QX.current = QX.current.filter((kk => kk !== Sk)), ek(Ck))
                };
              QX.current.push(Sk), XX.current !== kk ? (UX(!0), lX(kk)) : eX.current || lX(kk)
            }))
          }), [lX, UX]),
          nX = (0, Xk.useCallback)((async function(kk, ek) {
            let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1e4;
            const Xk = Date.now();
            let Sk = kk in GX.current;
            for (; Sk !== ek;) {
              if (Date.now() - Xk > Ck) throw new Error(`Timed out waiting for lobby path ${kk} present=${ek}`);
              await (0, ke.P)(50), Sk = kk in GX.current
            }
          }), []),
          fX = (0, Xk.useCallback)((kk => {
            const ek = GX.current,
              Ck = pk.e in ek && pk.h in ek;
            if (!(0, fk.i)(kk) || Ck) {
              if (XX.current === kk) {
                var Xk;
                const Sk = Ck && (0, fk.i)(kk) ? kk === pk.e ? pk.h : pk.e : null !== (Xk = (0, fk.d)(ek)) && void 0 !== Xk ? Xk : pk.e;
                YX.current = {
                  fromPath: kk,
                  toPath: Sk
                }, gC(Sk)
              }
              ik.gameBridge.send("sendCodeCollab", {
                VX: nk.b.DeleteFile,
                YX: (0, nk.t)({
                  kind: "lobby",
                  path: XX.current
                }),
                IG: kk
              })
            }
          }), []),
          ZX = (0, Xk.useCallback)((kk => {
            Ze.current = null, BC(null), kX(null), !vk || kk === XX.current && eX.current || (UX(!0), lX(kk))
          }), [vk, UX, lX]),
          bX = (0, Xk.useCallback)(((kk, ek) => {
            const Ck = Dk.f[kk],
              Xk = Ck && ek in Ck.files ? ek : "index.ts";
            if (kk !== SX.current || Xk !== wX.current) {
              var Sk;
              if (kk !== SX.current) null === (Sk = JX.current) || void 0 === Sk || Sk.stopContinuousSync(), UX(!0);
              BC(kk), kX(Xk)
            }
          }), [UX]),
          rX = (0, Xk.useCallback)((kk => {
            var ek;
            const Ck = XX.current,
              Xk = GX.current[Ck],
              Sk = eX.current && !SX.current && Ck in kk && void 0 !== Xk ? {
                ...kk,
                [Ck]: Xk
              } : kk;
            zC(Sk);
            const Tk = VX.current;
            if (Tk && Tk in kk) VX.current = null, Tk !== XX.current && ZX(Tk);
            else if (!(XX.current in kk) && eX.current && !SX.current) {
              var wk;
              ZX(null !== (wk = (0, fk.d)(kk)) && void 0 !== wk ? wk : pk.e)
            }
            null === (ek = JX.current) || void 0 === ek || ek.onLobbyFilesChanged({
              ...Sk,
              ...(0, sk.m)(WC.current.assets)
            })
          }), [ZX]),
          WX = (0, Xk.useCallback)((() => CS(XX.current).then((async kk => {
            if (!eX.current || !kk.files) return null;
            rX(kk.files);
            const ek = await Ve({
              action: "state"
            });
            return HC(ek), {
              ...kk.files,
              ...(0, sk.m)(ek.assets)
            }
          })).catch((kk => (console.error("[CodeCollab] Failed to fetch lobby files via HTTP", kk), yX({
            message: "Could not refresh the file list",
            type: "warning"
          }), null)))), [rX, HC]),
          OX = () => {
            tk()
          },
          wS = Ek && ze;
        vX(wS, OX), (0, Xk.useEffect)((() => {
          if (Se(""), !Ek || !vk) return;
          let kk = !1;
          return WC.current = {
            assets: {},
            revision: 0
          }, tC(WC.current), Ve({
            action: "state"
          }).then((ek => {
            kk || HC(ek)
          })).catch((ek => {
            console.error("Could not load project schematics", ek), kk || Se("Could not load schematics. Reopen the Code Editor to retry.")
          })), () => {
            kk = !0
          }
        }), [Ek, vk, HC]);
        const iS = (0, Xk.useCallback)((function() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            CX.current && ("lobby" === CX.current.kind && cX.g.startRun(), ik.gameBridge.send("sendCodeCollab", {
              VX: nk.b.Submit,
              YX: (0, nk.t)(CX.current),
              ...kk ? {
                QX: "keepOpen"
              } : {}
            }))
          }), []),
          GS = function() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
            "exportButton" === TC && ((0, MC.f)("exportButton"), KC.current = !0), (0, Gk.j)(kk), QC.current = !0, OX()
          },
          VS = (0, Xk.useCallback)((() => {
            if (!CX.current || "lobby" !== CX.current.kind) return;
            const kk = xC.trim();
            (0, Zk.x)(kk) ? (ik.gameBridge.send("sendCodeCollab", {
              VX: nk.b.ReloadAsVariation,
              YX: (0, nk.t)(CX.current),
              QX: kk
            }), yC(!1)) : yX({
              message: "Variation must be 1-32 characters: A-Z, a-z, 0-9, _, -",
              type: "warning"
            })
          }), [xC]),
          YS = (0, Xk.useCallback)((kk => {
            ik.gameBridge.send("sendCodeCollab", {
              VX: nk.b.SetEngine,
              YX: (0, nk.t)({
                kind: "lobby",
                path: XX.current
              }),
              QX: kk
            })
          }), []),
          dS = (0, Xk.useCallback)((kk => {
            if (!SX.current && SC && (Nk.current || vk)) {
              if (vk) {
                var ek;
                const Ck = (0, fk.m)(GX.current, XX.current),
                  Xk = (0, ak.n)(kk, Ck);
                return mk.current = Xk, zC((kk => ({
                  ...kk,
                  [XX.current]: Xk
                }))), void(null === (ek = JX.current) || void 0 === ek || ek.onDocTextChanged(XX.current, Xk))
              }
              mk.current = kk, Fe(kk)
            }
          }), [SC, vk]);
        (0, wk.h)("EditLobbyCode", (kk => {
          var ek;
          let {
            pos: Ck,
            source: Xk
          } = kk;
          xk.featureFlags.canSeePlayerWrittenText && vk && (UX(), gk(Ck), mk.current = "", zC({
            [pk.e]: ""
          }), pC(null), gC(pk.e), BC(null), kX(null), VX.current = null, YX.current = null, null === (ek = JX.current) || void 0 === ek || ek.stopContinuousSync(), (0, gX.q)(hX.g.stack()) || Ik(), XS(Xk), lX(pk.e))
        })), (0, wk.h)("EditCodeBlock", (kk => {
          let {
            pos: ek,
            canChangePos: Ck,
            source: Xk
          } = kk;
          if (xk.featureFlags.canSeePlayerWrittenText && !vk)
            if (UX(), null !== ek && (ek = [...ek]), gk(ek), Nk.current = Ck, null !== ek) {
              var Sk;
              mk.current = "", Fe(""), Ik(), "codeEditor" === (null === (Sk = hX.g.topDialog()) || void 0 === Sk ? void 0 : Sk.menu) && XS(Xk);
              const kk = {
                  kind: "codeBlock",
                  pos: ek
                },
                Tk = (0, nk.t)(kk);
              kC.current !== Tk && (kC.current = Tk, He([]), Ne(ve)), CC((0, mX.b)(Tk, [ek[0], ek[1], ek[2]], !!Ck)), CX.current = kk, ik.gameBridge.send("sendCodeCollab", {
                VX: nk.b.Join,
                YX: (0, nk.t)(kk)
              }), eX.current = !0
            } else Ek && tk()
        })), (0, wk.h)("codeCollabRejoin", (kk => {
          const ek = CX.current ? (0, nk.t)(CX.current) : null;
          ek && kk.docKey === ek && (mk.current = kk.doc, vk || Fe(kk.doc), aC((ek => ek ? {
            ...ek,
            doc: kk.doc,
            version: kk.version,
            clientID: (0, hk.c)()
          } : ek)))
        })), (0, wk.h)("codeCollab", (kk => {
          var ek;
          const Ck = CX.current ? (0, nk.t)(CX.current) : null;
          if (kk.type === nk.f.LobbyFilesChanged && vk) {
            if ("string" !== typeof kk.files) return void WX();
            try {
              rX(JSON.parse(kk.files))
            } catch (Gk) {
              console.error("[CodeCollab] Failed to parse lobby files", Gk), WX()
            }
            return
          }
          if (kk.type === nk.f.EngineSettings && vk) return void pC(Pe(kk.engineSettings));
          const Xk = kk.type === nk.f.Joined ? (0, nk.m)(kk.docKey) : null,
            Sk = vk && "lobby" === (null === (ek = CX.current) || void 0 === ek ? void 0 : ek.kind) && (0, fk.i)(CX.current.path) && "lobby" === (null === Xk || void 0 === Xk ? void 0 : Xk.kind) && (0, fk.i)(Xk.path);
          if (!Ck || kk.docKey === Ck || Sk)
            if (kk.type !== nk.f.ForceClose) {
              if (Ek)
                if (kk.type === nk.f.Joined) {
                  var wk;
                  const Vk = JSON.parse(kk.peers),
                    Yk = kk.existingCursors ? JSON.parse(kk.existingCursors) : [],
                    Kk = (0, hk.c)(),
                    Qk = Ge(),
                    {
                      gsUrl: Jk,
                      gameNameWithVariation: Pk,
                      lobbyName: xk
                    } = Qk,
                    ck = null !== (wk = (0, nk.m)(kk.docKey)) && void 0 !== wk ? wk : CX.current;
                  ck && (CX.current = ck, "lobby" === ck.kind && (gC(ck.path), XX.current = ck.path));
                  const Ak = ck || (vk ? {
                    kind: "lobby",
                    path: XX.current
                  } : {
                    kind: "codeBlock",
                    pos: Ok
                  });

                  function yk(ek) {
                    var Ck, Xk;
                    if (ek.schematicId && DC(ek.schematicId), !eX.current) return;
                    const Sk = null !== (Ck = ek.code) && void 0 !== Ck ? Ck : "",
                      Tk = null !== (Xk = ek.collabVersion) && void 0 !== Xk ? Xk : 0;
                    mk.current = Sk, vk || Fe(Sk), vk && ek.files ? zC(ek.files) : vk && zC((kk => ({
                      ...kk,
                      [XX.current]: Sk
                    })));
                    const wk = {
                      doc: Sk,
                      version: Tk,
                      clientID: Kk,
                      docKey: Ak,
                      peers: Vk,
                      editorCount: kk.editorCount,
                      existingCursors: Yk,
                      httpConfig: Qk
                    };
                    if (aC(wk), "lobby" === Ak.kind) {
                      var ik;
                      const kk = {
                        doc: Sk,
                        version: Tk,
                        clientID: Kk,
                        docKey: Ak,
                        httpConfig: Qk
                      };
                      for (const ek of [...QX.current]) ek(kk);
                      null === (ik = JX.current) || void 0 === ik || ik.startWhenReady()
                    }
                    ek.canSeeCode ? (clearTimeout(PC.current), Ce({
                      message: null,
                      type: null
                    })) : function(kk) {
                      clearTimeout(PC.current), Ce(kk)
                    }(TS);
                    const Gk = Ze.current;
                    Ze.current = null, vk && Gk && ek.files && Gk in ek.files && Gk !== XX.current && ZX(Gk)
                  }
                  vk ? CS(XX.current).then(yk).catch((kk => {
                    console.error("[CodeCollab] Failed to fetch lobby code via HTTP", kk), UX()
                  })) : (0, uk.postJsonWithMetricsCookiesAndJsonResponse)(`${Jk}/code/get-code-block`, dk.Hb["get-code-block"].toBuffer({
                    gameNameWithVariation: Pk,
                    lobbyName: xk,
                    pos: Ok
                  }), {
                    retries: 1
                  }).then(yk).catch((kk => {
                    console.error("[CodeCollab] Failed to fetch code block via HTTP", kk), UX()
                  }))
                } else if (kk.type === nk.f.Presence) {
                if (!Ck) return;
                const Uk = JSON.parse(kk.peers);
                aC((ek => ek ? {
                  ...ek,
                  peers: Uk,
                  editorCount: kk.editorCount
                } : ek))
              }
            } else {
              var ik;
              if (!Ck) return;
              Ek && vk && "keptOpen" === kk.updates && Tk.k.Xd("CodeEditorKeepEdits");
              const Rk = CX.current;
              eX.current = !1, CX.current = null, aC(null);
              if (!vk || "close" === kk.updates) return (0, zX.i)(), void(Ek && tk());
              if (!Ek) return;
              const lk = GX.current,
                Zk = YX.current;
              YX.current = null;
              const ak = "lobby" === (null === Rk || void 0 === Rk ? void 0 : Rk.kind) && Rk.path === (null === Zk || void 0 === Zk ? void 0 : Zk.fromPath),
                qk = Zk && (ak || Zk.toPath in lk || (0, fk.i)(Zk.toPath)) ? Zk.toPath : XX.current in lk ? XX.current : null !== (ik = (0, fk.d)(lk)) && void 0 !== ik ? ik : pk.e;
              lX(qk)
            }
        })), (0, wk.h)("WorldLinkedSchematic", (kk => {
          DC(kk)
        })), (0, wk.h)("refetchCode", (() => {
          xk.featureFlags.canSeePlayerWrittenText && Ek && eX.current && (SC || (UX(), vk ? Tk.k.Xd("EditLobbyCode", {
            pos: Ok
          }) : Tk.k.Xd("EditCodeBlock", {
            pos: Ok,
            canChangePos: Nk.current
          })))
        }));
        const uS = (0, Xk.useCallback)((() => {
            Ek && (Ae(!1), window.open("/docs", "_blank", "popup=yes,width=1200,height=800"))
          }), [Ek]),
          KS = (0, Xk.useCallback)((() => {
            Ae(!1)
          }), []);
        (0, Xk.useEffect)((() => {
          Ek && SC && ("docsButton" === GC && Qe ? (0, MC.f)("docsButton") : GC && MC.g.includes(GC) && !Qe && (Ae(!0), se(!1)))
        }), [Ek, SC, GC, Qe, se]);
        const QS = (0, Xk.useCallback)((() => {
          se(!1)
        }), [se]);
        (0, Xk.useEffect)((() => {
          Ek && SC && XC && ("aiHelperButton" === uC && Ee ? (0, MC.f)("aiHelperButton") : uC && MC.b.includes(uC) && !Ee && (se(!0), Ae(!1)))
        }), [Ek, SC, XC, uC, Ee, se]), (0, Xk.useEffect)((() => {
          if (!wS || !SC) return;
          const kk = vk ? "worldCode" : "codeBlock";
          return (0, MC.y)(kk, !0), () => {
            (0, MC.y)(kk, !1)
          }
        }), [wS, SC, vk]), (0, Xk.useEffect)((() => {
          if (Ek) return () => {
            KC.current ? KC.current = !1 : (0, MC.u)()
          }
        }), [Ek]), (0, Xk.useEffect)((() => {
          (0, MC.B)("exportButton", !!oC)
        }), [oC]);
        const {
          t: JS
        } = (0, Rk.D)(), PS = !Ee && ve > ge, xS = PS ? Pk.S : Pk.B, cS = (0, Xk.useCallback)(((kk, ek, Ck) => {
          Tk.k.Xd("CodeEditorGoToLine", {
            path: kk,
            line: ek,
            column: Ck
          }), vk && ZX(kk)
        }), [vk, ZX]), AS = (0, Xk.useMemo)((() => vk ? cX.g : Ok && aX.forBlock(Ok)), [vk, Ok]), yS = (0, Xk.useCallback)((() => {
          const kk = CX.current;
          "codeBlock" === (null === kk || void 0 === kk ? void 0 : kk.kind) ? Tk.k.Xd("codeCollabRun", {
            docKey: (0, nk.t)(kk),
            runId: aX.startRun(kk.pos)
          }): iS(!0)
        }), [iS]), US = !!SC && (vk || !!Nk.current), RS = AX({
          store: AS,
          codeBlock: !vk,
          run: US ? yS : null,
          goToLine: cS
        }), lS = (0, Xk.useCallback)((kk => {
          xX.current = kk
        }), []), pS = function(kk, ek) {
          const [Ck, Sk] = (0, Xk.useState)(null);
          return (0, Xk.useEffect)((() => {
            if (!ek) return void Sk(null);
            let Ck = !1;
            return Bk(kk).then((kk => {
              Ck || Sk(kk)
            }), (kk => {
              console.error("[CodeEditor] could not collect the imported plugins", kk), Ck || Sk(null)
            })), () => {
              Ck = !0
            }
          }), [kk, ek]), Ck
        }(LC, Ek);
        (0, Xk.useEffect)((() => {
          pS && NC && !pS.includes(NC) && (BC(null), kX(null), vk && !eX.current && lX(XX.current))
        }), [NC, pS, vk, lX]), PX.current = {
          collabState: ZC,
          ensureJoinedPath: pX,
          waitForLobbyPath: nX,
          pullLobbyFiles: WX,
          t: JS,
          canEditCode: !!SC
        }, JX.current || (JX.current = new we({
          getLobbyFiles: () => ({
            ...GX.current,
            ...(0, sk.m)(WC.current.assets)
          }),
          deleteSchematic: async kk => {
            const ek = await Ve({
              action: "remove",
              path: kk,
              expectedRevision: WC.current.revision
            });
            HC(ek)
          },
          getActivePath: () => XX.current,
          getCollabSnapshot: () => {
            var kk;
            if (SX.current) return null;
            const ek = null === (kk = PX.current) || void 0 === kk ? void 0 : kk.collabState;
            return ek ? {
              doc: ek.doc,
              version: ek.version,
              clientID: ek.clientID,
              docKey: ek.docKey,
              httpConfig: ek.httpConfig
            } : null
          },
          replaceActiveDoc: (kk, ek) => {
            var Ck, Xk;
            return null !== (Ck = null === (Xk = xX.current) || void 0 === Xk ? void 0 : Xk.call(xX, kk, ek)) && void 0 !== Ck && Ck
          },
          ensureJoined: kk => PX.current.ensureJoinedPath(kk),
          createFile: (kk, ek) => {
            !1 !== (null === ek || void 0 === ek ? void 0 : ek.focus) && (VX.current = kk), ik.gameBridge.send("sendCodeCollab", {
              VX: nk.b.CreateFile,
              YX: (0, nk.t)({
                kind: "lobby",
                path: XX.current
              }),
              IG: kk
            })
          },
          renameFile: (kk, ek) => {
            const Ck = (0, nk.t)({
              kind: "lobby",
              path: XX.current
            });
            XX.current === kk && (YX.current = {
              fromPath: kk,
              toPath: ek
            }, gC(ek)), ik.gameBridge.send("sendCodeCollab", {
              VX: nk.b.RenameFile,
              YX: Ck,
              IG: kk,
              tG: ek
            })
          },
          deleteFile: kk => {
            fX(kk)
          },
          waitForLobbyPath: (kk, ek, Ck) => PX.current.waitForLobbyPath(kk, ek, Ck),
          pullLobbyFiles: () => PX.current.pullLobbyFiles(),
          setMessage: (kk, ek) => {
            yX({
              message: kk,
              type: ek
            })
          },
          onUnlinked: () => {
            uX(!1)
          },
          t: kk => PX.current.t(kk),
          canEditCode: () => PX.current.canEditCode,
          getStorageKey: () => {
            const {
              gameNameWithVariation: kk,
              lobbyName: ek
            } = ik.gameBridge.latest("connectedGame");
            return (0, Fk.e)(kk, ek)
          }
        }));
        const nS = (0, Xk.useCallback)((async kk => {
            const ek = JX.current;
            if (!ek) return !1;
            try {
              return await ek.writeLobbyFiles(kk)
            } catch (Ck) {
              return console.error("World Code AI: couldn't write the change", Ck), !1
            }
          }), []),
          fS = (0, Xk.useCallback)((async kk => {
            var ek, Ck;
            const Xk = null === (ek = kk.find((kk => kk.path === RX.d))) || void 0 === ek ? void 0 : ek.text,
              Sk = CX.current;
            return void 0 !== Xk && "codeBlock" === (null === Sk || void 0 === Sk ? void 0 : Sk.kind) && (!(null === (Ck = xX.current) || void 0 === Ck || !Ck.call(xX, (0, nk.t)(Sk), Xk)) && (mk.current = Xk, Fe(Xk), !0))
          }), []),
          ZS = (0, Xk.useCallback)((async () => {
            try {
              var kk, ek;
              const Ck = await CS(pk.e);
              return !1 === Ck.canSeeCode ? null : null !== (kk = Ck.files) && void 0 !== kk ? kk : {
                [pk.e]: null !== (ek = Ck.code) && void 0 !== ek ? ek : ""
              }
            } catch (Ck) {
              return console.error("World Code AI: couldn't read World Code for a code block", Ck), null
            }
          }), []),
          aS = (0, Xk.useMemo)((() => ({
            [RX.d]: Be
          })), [Be]),
          qS = (0, Xk.useCallback)(((kk, ek) => {
            Tk.k.Xd("CodeEditorGoToLine", {
              path: RX.d,
              line: ek
            })
          }), []);
        (0, Xk.useEffect)((() => {
          Ee && Ek && Ne(ve)
        }), [Ee, Ek, ve]);
        const bS = (0, Xk.useCallback)((() => {
            var kk, ek;
            iS();
            const Ck = (0, xk.isTouchscreen)() ? "open World Code again" : `press ${null!==(kk=null===(ek=ck.t.OpenCodeEditor)||void 0===ek?void 0:ek[0])&&void 0!==kk?kk:"F8"}`,
              Xk = vk ? `\ud83e\udd16 Try out your change, then ${Ck} to tell the AI Helper how it went.` : "\ud83e\udd16 Click the code block to try your change, then open it again to tell the AI Helper how it went.";
            Tk.k.Xd("chat", {
              content: [{
                str: Xk,
                style: {
                  color: qk.x.cyanUiText
                }
              }]
            })
          }), [iS, vk]),
          rS = (0, Xk.useCallback)((kk => {
            const ek = Ok,
              Ck = Nk.current;
            vk || !ek || ik.gameBridge.lookup("codeBlockClickable", ek) ? (0, zX.m)(kk, {
              submit: () => {
                iS(), Tk.k.Xd("chat", {
                  content: [{
                    str: "\ud83e\udd16 Testing your change. The AI Helper comes back in a moment.",
                    style: {
                      color: qk.x.cyanUiText
                    }
                  }]
                }), !vk && ek && setTimeout((() => {
                  ik.gameBridge.send("clickCodeBlock", ek)
                }), 1e3)
              },
              reopen: () => {
                (0, JC.t)() || (vk ? Tk.k.Xd("EditLobbyCode", {
                  pos: ek
                }) : Tk.k.Xd("EditCodeBlock", {
                  pos: ek,
                  canChangePos: Ck
                }))
              }
            }) : bS()
          }), [iS, vk, Ok, bS]),
          MS = (0, Xk.useCallback)((() => {
            se(!1)
          }), [se]),
          jS = (0, Xk.useRef)(OX);
        jS.current = OX;
        const LS = (0, Xk.useCallback)((function(kk) {
            let ek = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            Tk.k.Xd("WorldCodeAiDraft", {
              text: kk,
              send: ek
            }), Tk.k.Xd("EditLobbyCode", {
              pos: Ok
            })
          }), [Ok]),
          zS = (0, Xk.useCallback)((kk => {
            kk.codeBlock && !vk && jS.current(), kk.codeBlock ? Tk.k.Xd("EditCodeBlock", {
              pos: [...kk.pos],
              canChangePos: kk.canChangePos
            }) : Tk.k.Xd("EditLobbyCode", {
              pos: Ok
            })
          }), [Ok, vk]);
        (0, wk.h)("WorldCodeAiDraft", (kk => {
          vk && (te(kk), se(!0))
        }));
        const hS = !!SC && !!GC && MC.g.includes(GC),
          DS = !!SC && !!uC && MC.b.includes(uC);
        (0, Xk.useEffect)((() => {
          Ek && Ee && XC && !hS && Ae(!1)
        }), [Ek, Ee, XC, hS]);
        const ES = (0, Xk.useCallback)((() => {
            se(!1), Ae(!1)
          }), [se]),
          {
            fd: sS,
            setWorld: IS,
            toggleWorld: tS
          } = function(kk) {
            let {
              showAi: ek,
              showDocs: Ck,
              showChat: Sk,
              showConsole: Tk,
              hideOtherRightPanels: wk
            } = kk;
            const [ik, Gk] = (0, Xk.useState)("hidden"), Vk = (0, Xk.useRef)(null), Yk = (0, Xk.useCallback)((() => {
              Vk.current = null, Gk((kk => "hidden" === kk ? kk : (0, qe.h)() ? "hidden" : "shown"))
            }), []);
            (0, Xk.useEffect)((() => {
              (ek || Ck) && Yk()
            }), [ek, Ck, Yk]), (0, Xk.useEffect)((() => {
              Sk && Yk()
            }), [Sk, Yk]), (0, Xk.useEffect)((() => {
              Tk && Yk()
            }), [Tk, Yk]);
            const dk = "hidden" !== ik && (0, qe.h)();
            (0, Xk.useLayoutEffect)((() => {
              if (dk) {
                const kk = document.activeElement;
                kk instanceof HTMLElement && kk.closest(".cm-content") && (Vk.current = kk, kk.blur())
              } else {
                var kk;
                null === (kk = Vk.current) || void 0 === kk || kk.focus(), Vk.current = null
              }
            }), [dk]);
            const uk = (0, Xk.useCallback)((() => {
              "hidden" === ik ? (Gk("shown"), (0, qe.h)() && wk()) : Gk("hidden")
            }), [ik, wk]);
            return {
              fd: ik,
              setWorld: Gk,
              toggleWorld: uk
            }
          }({
            showAi: Ee,
            showDocs: Qe,
            showChat: ye,
            showConsole: RS.shown,
            hideOtherRightPanels: ES
          }),
          WS = (0, Xk.useCallback)((() => {
            IS("hidden")
          }), [IS]),
          HS = (0, Xk.useCallback)((() => {
            Ue(!1)
          }), []),
          vS = Ee && null !== eC && XC,
          mS = (0, Xk.useCallback)((() => {
            te(null)
          }), []),
          [OS, gS] = (0, Xk.useState)(null);
        (0, wk.h)("WorldCodeAiSelection", (kk => {
          Ek && (gS(kk), se(!0), Ae(!1))
        }));
        const NS = (0, Xk.useCallback)((() => {
          gS(null)
        }), []);
        (0, Xk.useEffect)((() => cX.g.subscribeErrors((kk => {
          let {
            text: ek
          } = kk;
          (vk || null !== kC.current) && (He((kk => [...kk, ek].slice(-10))), me((kk => kk + 1)), (0, zX.f)(ek))
        }))), [vk]), (0, Xk.useEffect)((() => {
          if (!Ek || !vk || !KX) return;
          let kk = !1;
          return (async (ek, Ck) => {
            const Xk = await (null === (ek = JX.current) || void 0 === ek ? void 0 : ek.tryRestoreHandle());
            !kk && Xk && (uX(!0), null === (Ck = JX.current) || void 0 === Ck || Ck.startWhenReady())
          })(), () => {
            kk = !0
          }
        }), [Ek, vk, KX]), (0, Xk.useEffect)((() => {
          var kk;
          Ek || (null === (kk = JX.current) || void 0 === kk || kk.stopContinuousSync(), UX(!1), QC.current && (QC.current = !1, (0, Vk.c)()))
        }), [Ek, UX]);
        const BS = (0, Xk.useCallback)((async () => {
            if (KX && JX.current) try {
              if (!await JX.current.linkFolder()) return;
              uX(!0), await JX.current.startWhenReady()
            } catch (kk) {
              console.error("[WorldCodeDirectorySync] Link failed", kk), yX({
                message: JS("codeEditor:directorySyncError"),
                type: "warning"
              })
            }
          }), [KX, JS]),
          FS = (0, Xk.useCallback)((async () => {
            JX.current && await JX.current.unlinkFolder()
          }), []),
          ko = (0, Xk.useCallback)((() => {
            KX ? dX ? FS() : BS() : Mk.NotificationProvider.showAlertPopup({
              title: "codeEditor:directorySyncUnsupported",
              subtitle: "codeEditor:directorySyncUnsupportedBody",
              confirmText: "general:ok",
              middleScreenPopupContainerClassName: Wk.b
            })
          }), [KX, dX, BS, FS]),
          eo = {
            chat: ye && pe,
            console: RS.shown,
            worldView: "hidden" !== sS,
            docs: Qe,
            ai: vS
          },
          Co = RC(be.filter((kk => eo[kk]))),
          Xo = kk => Co.includes(kk),
          So = Xo("worldView") && !(vk && null !== re),
          oo = kk => eo[kk] && !Xo(kk),
          To = (kk, ek) => () => {
            oo(kk) ? Oe(kk) : ek()
          },
          wo = hS && oo("docs") ? "docs" : DS && oo("ai") && "ai";
        (0, Xk.useEffect)((() => {
          wo && Oe(wo)
        }), [wo]);
        const io = (0, Lk.jsx)(iX, {
            shown: sS,
            inView: So,
            setShown: IS,
            canInsertCode: !!SC && !NC,
            unlock: vk ? IX : tX
          }),
          Go = (0, Lk.jsx)(Xk.Suspense, {
            fallback: (0, Lk.jsx)("div", {
              className: "DocsPanel",
              children: (0, Lk.jsx)(Ak.b, {})
            }),
            children: (0, Lk.jsx)(BX, {
              popOutDocs: uS,
              hideDocs: KS,
              tutorialEnabled: !!SC
            })
          }),
          Vo = vS && (0, Lk.jsx)(Xk.Suspense, {
            fallback: (0, Lk.jsx)("div", {
              className: "CodeEditorPanelLoading",
              children: (0, Lk.jsx)(Ak.b, {})
            }),
            children: (0, Lk.jsx)(FX, {
              target: eC,
              chatKey: `${nC.gameNameWithVariation}/${nC.lobbyName}/aiHelper`,
              historyKey: `${nC.gameNameWithVariation}/${nC.lobbyName}/${eC.key}`,
              schematicId: hC,
              files: eC.codeBlock ? aS : LC,
              activePath: eC.codeBlock ? RX.d : OC,
              canEdit: !!SC && (eC.codeBlock ? !!Nk.current : !NC),
              isLoaded: null !== ZC,
              errors: We,
              errorCount: ve,
              applyFiles: eC.codeBlock ? fS : nS,
              submit: bS,
              testRun: rS,
              close: MS,
              goToLine: eC.codeBlock ? qS : cS,
              openWorldCode: eC.codeBlock ? LS : void 0,
              readWorldCode: eC.codeBlock ? ZS : void 0,
              viewChunk: kS,
              viewGameState: eS,
              openTarget: SC ? zS : void 0,
              draft: Ie,
              onDraftUsed: mS,
              selection: OS,
              onSelectionUsed: NS
            }, eC.key)
          }),
          Yo = vk && "hidden" !== sS,
          uo = {
            CodeEditorLight: Ye,
            WorldShown: So,
            WorldTouchControl: "touchControls" === ae
          },
          Ko = (0, Lk.jsxs)(Lk.Fragment, {
            children: [(0, Lk.jsx)(bC.g, {
              tooltipInner: JS(oC ? "codeEditor:exportTooltip" : "codeEditor:exportOwnerOnly"),
              delayShow: oC ? void 0 : 0,
              hideTooltip: "exportButton" === TC,
              children: (0, Lk.jsx)(rC.h, {
                tutorial: "welcome",
                step: "exportButton",
                text: JS("codeEditor:tutorialExport"),
                enabled: !!SC,
                children: (0, Lk.jsx)(Pk.i, {
                  className: "CodeEditorButton",
                  disabled: !oC,
                  onClick: () => {
                    GS()
                  },
                  padDestructive: !0,
                  children: JS("codeEditor:exportWorld")
                })
              })
            }), oC && Date.now() < Date.UTC(2027, 0, 1) && (0, Lk.jsx)(EC, {
              onExport: GS
            }), (0, Lk.jsx)(qX, {
              fd: sS,
              setWorld: IS,
              toggleWorld: tS,
              aiShown: vS,
              closeAi: MS
            })]
          }),
          Qo = SC && (0, Lk.jsx)(bC.g, {
            tooltipInner: JS("codeEditor:helpTooltip"),
            hideTooltip: "helpButton" === TC,
            children: (0, Lk.jsx)(rC.h, {
              tutorial: "welcome",
              step: "helpButton",
              text: JS("codeEditor:tutorialHelpButton"),
              placement: "bottom",
              children: (0, Lk.jsx)(Pk.d, {
                className: "CodeEditorHelpButton",
                ariaLabel: JS("codeEditor:helpTooltip"),
                onClick: () => {
                  (0, MC.f)("helpButton"), Mk.NotificationProvider.showCustomPopup({
                    body: kk => (0, Lk.jsx)(jC, {
                      close: kk
                    }),
                    unlockPointerKey: "codeEditorTutorials",
                    middleScreenPopupContainerClassName: Wk.b
                  })
                },
                children: (0, Lk.jsx)("div", {
                  className: "CodeEditorHelpButtonInner",
                  children: (0, Lk.jsx)(bk.c, {
                    name: "circle-question"
                  })
                })
              })
            })
          }),
          Jo = (0, Lk.jsxs)(Lk.Fragment, {
            children: [(0, Lk.jsx)(rC.d, {
              tutorial: "welcome",
              step: "codeBlockIntro",
              text: JS("codeEditor:tutorialCodeBlockIntro"),
              enabled: !!SC && !vk
            }), (0, Lk.jsx)(rC.d, {
              tutorial: "welcome",
              step: "worldCodeIntro",
              text: (0, Lk.jsxs)(Lk.Fragment, {
                children: [(0, Lk.jsx)("p", {
                  children: JS("codeEditor:tutorialWorldCodeWelcome")
                }), (0, Lk.jsxs)("ul", {
                  className: "TutorialStepList",
                  children: [(0, Lk.jsx)("li", {
                    children: JS("codeEditor:tutorialWorldCodeUseSetUp")
                  }), (0, Lk.jsx)("li", {
                    children: JS("codeEditor:tutorialWorldCodeUseReact")
                  }), (0, Lk.jsx)("li", {
                    children: JS("codeEditor:tutorialWorldCodeUseRun")
                  })]
                })]
              }),
              enabled: !!SC && vk
            }), (0, Lk.jsx)(zk, {
              peers: null !== (ek = null === ZC || void 0 === ZC ? void 0 : ZC.peers) && void 0 !== ek ? ek : []
            }), (0, Lk.jsxs)("div", {
              className: Uk()("CodeEditorMainArea", {
                WorldCovers: So && "expanded" === sS,
                WorldCoversWhenNarrow: So && "shown" === sS
              }),
              children: [(0, Lk.jsxs)(lC, {
                panels: {
                  chat: eo.chat && {
                    content: (0, Lk.jsx)(vC, {
                      inputRef: Re
                    }),
                    close: HS
                  },
                  console: eo.console && {
                    content: RS.render(),
                    close: RS.close
                  },
                  worldView: eo.worldView && {
                    content: io,
                    close: WS
                  },
                  docs: eo.docs && {
                    content: Go,
                    close: hS ? void 0 : KS
                  },
                  ai: eo.ai && {
                    content: Vo,
                    close: DS ? void 0 : MS
                  }
                },
                worldExpanded: "expanded" === sS,
                children: [vk && (0, Lk.jsx)(Hk, {
                  schematics: IC.assets,
                  onManageSchematic: kk => {
                    SC && Mk.NotificationProvider.showCustomPopup({
                      body: ek => (0, Lk.jsx)(Je, {
                        initialPath: kk,
                        onChanged: HC,
                        onClose: ek
                      }),
                      unlockPointerKey: "worldCodeSchematics",
                      middleScreenPopupContainerClassName: Wk.b
                    })
                  },
                  files: LC,
                  activePath: OC,
                  canEdit: !!SC,
                  directoryLinked: dX,
                  pluginNames: null !== pS && void 0 !== pS ? pS : oS,
                  activePluginName: NC,
                  activePluginFile: FC,
                  onSelect: ZX,
                  onSelectPlugin: bX,
                  onToggleDirectorySync: ko,
                  onCreate: kk => {
                    VX.current = kk, ik.gameBridge.send("sendCodeCollab", {
                      VX: nk.b.CreateFile,
                      YX: (0, nk.t)({
                        kind: "lobby",
                        path: XX.current
                      }),
                      IG: kk
                    })
                  },
                  onRename: (kk, ek) => {
                    XX.current === kk && (YX.current = {
                      fromPath: kk,
                      toPath: ek
                    }, gC(ek)), ik.gameBridge.send("sendCodeCollab", {
                      VX: nk.b.RenameFile,
                      YX: (0, nk.t)({
                        kind: "lobby",
                        path: XX.current
                      }),
                      IG: kk,
                      tG: ek
                    })
                  },
                  onRenameFolder: (kk, ek) => {
                    const [Ck] = (0, fk.k)([XX.current], kk, ek);
                    Ck && (YX.current = {
                      fromPath: Ck[0],
                      toPath: Ck[1]
                    }, gC(Ck[1])), ik.gameBridge.send("sendCodeCollab", {
                      VX: nk.b.RenameFolder,
                      YX: (0, nk.t)({
                        kind: "lobby",
                        path: XX.current
                      }),
                      IG: kk,
                      tG: ek
                    })
                  },
                  onDelete: fX
                }), (0, Lk.jsx)(Xk.Suspense, {
                  fallback: (0, Lk.jsx)("div", {
                    className: "CodeEditorContent",
                    children: (0, Lk.jsx)(Ak.b, {})
                  }),
                  children: (0, Lk.jsx)(NX, {
                    isLobbyCode: vk,
                    code: ZC ? ZC.doc : mk.current,
                    files: vk ? LC : void 0,
                    activePath: vk ? OC : void 0,
                    pluginName: NC,
                    pluginFile: FC,
                    pluginSource: NC && FC ? null === (Ck = Dk.f[NC]) || void 0 === Ck ? void 0 : Ck.files[FC] : void 0,
                    onChange: dS,
                    canEditCode: SC,
                    setTemporaryMessage: yX,
                    onEscape: HX,
                    showTooltips: Te,
                    lightMode: Ye,
                    collabState: ZC,
                    setActiveDocReplacer: lS,
                    showAiHints: XC && ue,
                    canAiChangeCode: US,
                    consoleStore: AS,
                    onRemoteDocChange: kk => {
                      var ek;
                      (mk.current = kk, vk) ? (zC((ek => ({
                        ...ek,
                        [XX.current]: kk
                      }))), null === (ek = JX.current) || void 0 === ek || ek.onDocTextChanged(XX.current, kk)) : Fe(kk)
                    }
                  })
                })]
              }), (0, Lk.jsx)("div", {
                className: Uk()("CodeEditorMessage", {
                  CodeEditorMessageHidden: !oe.message,
                  CodeEditorMessageSuccess: "success" === oe.type
                }),
                children: oe.message && (0, Lk.jsx)(Kk.e, {
                  level: 2,
                  className: "CodeEditorMessageText",
                  children: oe.message
                })
              })]
            }), !vk && SC && Nk.current && (0, Lk.jsx)(xe, {
              length: Be.length
            }), vk && SC && !NC && (0, Lk.jsx)(xe, {
              length: null !== (yk = null === (jk = LC[OC]) || void 0 === jk ? void 0 : jk.length) && void 0 !== yk ? yk : 0,
              worldCodeOtherFilesLength: (0, fk.m)(LC, OC)
            }), (null === oX || void 0 === oX ? void 0 : oX.fallback) && (0, Lk.jsx)(ce, {
              fallback: oX.fallback,
              onGoToLine: cS
            }), (0, Lk.jsxs)("div", {
              className: "CodeEditorButtons",
              "data-pad-hint-bar-avoid": !0,
              children: [(0, Lk.jsx)(bC.g, {
                tooltipInner: JS(Ye ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                placement: "top",
                children: (0, Lk.jsx)(Pk.d, {
                  className: "CodeEditorButton CodeEditorThemeButton",
                  ariaLabel: JS(Ye ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                  onClick: () => {
                    de(!Ye)
                  },
                  children: (0, Lk.jsx)(bk.c, {
                    name: Ye ? "moon" : "sun-bright"
                  })
                })
              }), (0, Lk.jsx)(bC.g, {
                tooltipInner: JS(Yo ? "codeEditorWorld:submitCodeTooltip" : "codeEditor:submitCodeTooltip"),
                placement: "top",
                children: (0, Lk.jsx)(Pk.i, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    iS(Yo), Yo && Oe("worldView")
                  },
                  padDefaultFocus: !0,
                  children: JS("codeEditor:submitCode")
                })
              }), (0, Lk.jsxs)(MX, {
                forceOpen: VC,
                children: [(0, Lk.jsx)(rC.h, {
                  tutorial: iC,
                  step: Qe ? "hideDocsButton" : "docsButton",
                  text: JS(Qe ? "codeEditor:tutorialHideDocs" : "codeEditor:tutorialDocs"),
                  enabled: !!SC,
                  placement: "top",
                  waitForClick: !0,
                  onPrevious: Qe && "welcome" === iC ? KS : void 0,
                  children: (0, Lk.jsx)(jX, {
                    id: "docs",
                    shown: Xo("docs"),
                    toggle: To("docs", (() => {
                      (0, MC.f)(Qe ? "hideDocsButton" : "docsButton"), Ae(!Qe), se(!1)
                    }))
                  })
                }), pe && (0, Lk.jsx)(jX, {
                  id: "chat",
                  shown: Xo("chat"),
                  toggle: To("chat", (() => {
                    le.current = !ye, Ue(!ye)
                  }))
                }), AS && (0, Lk.jsx)(jX, {
                  id: "console",
                  shown: Xo("console"),
                  toggle: To("console", RS.toggle)
                }), (0, Lk.jsx)(jX, {
                  id: "worldView",
                  className: "CodeEditorWorldEntry",
                  shown: So,
                  toggle: To("worldView", tS)
                })]
              }), XC && (0, Lk.jsx)(rC.h, {
                tutorial: dC,
                step: Ee ? "hideAiHelperButton" : "aiHelperButton",
                text: JS(Ee ? "codeEditorAiTutorial:hideAiHelperButton" : "welcome" === dC ? "codeEditorAiTutorial:welcomeAiHelperButton" : "codeEditorAiTutorial:aiHelperButton"),
                enabled: !!SC,
                placement: "top",
                waitForClick: !0,
                onPrevious: Ee && "welcome" === dC ? QS : void 0,
                children: (0, Lk.jsx)(xS, {
                  className: "CodeEditorButton",
                  onClick: To("ai", (() => {
                    (0, MC.f)(Ee ? "hideAiHelperButton" : "aiHelperButton"), se(!Ee), Ae(!1)
                  })),
                  children: Ee && !oo("ai") ? "Hide AI Helper" : PS ? "Fix error with AI" : "AI Helper"
                })
              }), (0, Lk.jsx)(bC.g, {
                tooltipInner: JS("codeEditor:formatCodeTooltip"),
                placement: "top",
                children: (0, Lk.jsx)(Pk.d, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    Tk.k.Xd("FormatCode")
                  },
                  children: JS("codeEditor:formatCode")
                })
              }), (0, Lk.jsx)(bC.g, {
                tooltipInner: JS("codeEditor:copyCodeTooltip"),
                placement: "top",
                children: (0, Lk.jsx)(Pk.d, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    (0, Sk.k)(mk.current).then((() => {
                      yX({
                        message: "Successfully copied code to clipboard",
                        type: "success"
                      })
                    })).catch((() => {
                      yX({
                        message: "Failed to copy code to clipboard",
                        type: "warning"
                      })
                    }))
                  },
                  children: JS("codeEditor:copyCode")
                })
              }), (0, Lk.jsx)(bC.g, {
                tooltipInner: JS(Te ? "codeEditor:hideTooltipsTooltip" : "codeEditor:showTooltipsTooltip"),
                placement: "top",
                children: (0, Lk.jsx)(Pk.d, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    ie(!Te)
                  },
                  children: JS(Te ? "codeEditor:hideTooltips" : "codeEditor:showTooltips")
                })
              }), !vk && (0, Lk.jsx)(bC.g, {
                tooltipInner: JS("codeEditor:worldCodeTooltip"),
                placement: "top",
                hideTooltip: "worldCodeButton" === TC,
                children: (0, Lk.jsx)(rC.h, {
                  tutorial: "welcome",
                  step: "worldCodeButton",
                  text: JS("codeEditor:tutorialWorldCodeButton"),
                  enabled: !!SC,
                  placement: "top",
                  waitForClick: !0,
                  children: (0, Lk.jsx)(Pk.B, {
                    className: "CodeEditorButton",
                    onClick: () => {
                      "worldCodeButton" === TC && ((0, MC.f)("worldCodeButton"), KC.current = !0), Tk.k.Xd("EditLobbyCode", {
                        pos: Ok
                      })
                    },
                    children: JS("codeEditor:worldCode")
                  })
                })
              }), (vk || TX || XC) && (0, Lk.jsx)(bC.g, {
                tooltipInner: JS("codeEditor:moreOptionsTooltip"),
                placement: "top",
                children: (0, Lk.jsx)(Pk.d, {
                  className: "CodeEditorButton CodeEditorMoreButton",
                  onClick: () => {
                    yC(!0)
                  },
                  children: (0, Lk.jsx)(bk.c, {
                    name: "ellipsis"
                  })
                })
              })]
            }), AC && (0, Lk.jsx)(rk.d, {
              middleScreenPopupContainerClassName: "CodeEditorMoreOptionsPopup",
              close: () => {
                yC(!1)
              },
              body: (0, Lk.jsx)(qC, {
                engine: TX,
                onSetEngine: YS,
                aiHints: XC ? {
                  shown: ue,
                  setShown: Ke
                } : null,
                isWorldCode: vk,
                variation: fC ? {
                  name: xC,
                  setName: cC,
                  reload: VS
                } : null
              })
            })]
          });
        return vk ? Ek && (0, Lk.jsxs)(EX.b, {
          className: Uk()("CodeEditorBg", uo),
          bleed: !0,
          "data-taps-while-playing": "",
          children: [(0, Lk.jsx)(sX.f, {
            children: (0, Lk.jsxs)("div", {
              className: "CodeEditorBarControls",
              children: [Ko, Qo]
            })
          }), Jo]
        }) : (0, Lk.jsxs)(Qk.e, {
          className: Uk()("CodeEditorBg", uo),
          close: OX,
          escDoesExit: !1,
          show: Ek,
          togglePointerLock: !1,
          tapsWhilePlaying: !0,
          globallyUniqueKey: "CodeBlockEditor",
          children: [(0, Lk.jsx)("div", {
            className: "CodeEditorTitle",
            children: "Code Block"
          }), (0, Lk.jsxs)("div", {
            className: "CodeEditorTopBar",
            children: [(0, Lk.jsx)("div", {
              className: "CodeEditorTopLeft",
              children: Ko
            }), (0, Lk.jsxs)("div", {
              className: "CodeEditorTopRight",
              children: [Qo, (0, Lk.jsx)(bC.g, {
                tooltipInner: JS("codeEditor:closeTooltip"),
                children: (0, Lk.jsx)("div", {
                  className: "CodeEditorCloseButtonClickZone",
                  "data-click-sound": "on",
                  onClick: () => {
                    OX()
                  },
                  children: (0, Lk.jsx)(Pk.h, {
                    className: "CodeEditorCloseButton"
                  })
                })
              })]
            })]
          }), Jo]
        })
      }))
  },
  43278: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => dk,
      h: () => Yk
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(2007),
      ik = Ck(1402);
    const Gk = 200,
      Vk = 160;

    function Yk() {
      return window.matchMedia("(max-width: 900px)").matches
    }

    function dk(kk) {
      let {
        side: ek,
        defaultSize: Ck,
        covers: Sk,
        onClose: Yk,
        className: dk,
        children: uk
      } = kk;
      const Kk = (0, Xk.useRef)(null),
        [Qk, Jk] = (0, Xk.useState)(null),
        [Pk, xk] = (0, Xk.useState)(Ck);
      Pk !== Ck && (xk(Ck), Jk(null));
      const ck = (0, Xk.useRef)(null),
        Ak = "top" === ek || "bottom" === ek,
        yk = kk => Ak ? kk.clientY : kk.clientX,
        Uk = () => {
          ck.current = null
        };
      return (0, ik.jsxs)("div", {
        ref: Kk,
        className: Tk()("ResizableSidePanel", ek && `ResizableSidePanel-${ek}`, dk, {
          Covers: "always" === Sk,
          CoversWhenNarrow: "narrow" === Sk,
          Dragged: null !== Qk
        }),
        style: {
          [Ak ? "height" : "width"]: null !== Qk && void 0 !== Qk ? Qk : Ck
        },
        children: [uk, ek && (0, ik.jsx)("div", {
          className: "ResizableSidePanelHandle",
          role: "separator",
          "aria-orientation": Ak ? "horizontal" : "vertical",
          onPointerDown: kk => {
            if (0 !== kk.button) return;
            kk.preventDefault();
            const ek = Kk.current,
              Ck = Array.from(ek.parentElement.children).reduce(((kk, Ck) => {
                const Xk = getComputedStyle(Ck);
                if (Ck === ek || "0" === Xk.flexGrow) return kk;
                const Sk = Ak ? Xk.minHeight : Xk.minWidth,
                  Tk = parseFloat(Sk);
                "auto" === Sk || Sk.endsWith("px") || console.warn(`ResizableSidePanel: a neighbour's minimum ${Sk} isn't a length, so it may be squeezed`);
                const wk = Math.max(Vk, Tk || 0);
                return kk + Math.max(0, (kk => Ak ? kk.clientHeight : kk.clientWidth)(Ck) - wk)
              }), 0),
              Xk = Ak ? ek.offsetHeight : ek.offsetWidth,
              Sk = Math.min(Gk, Xk),
              Tk = Math.max(Sk, Xk + Ck);
            ck.current = {
              start: yk(kk),
              startSize: Xk,
              minSize: Sk,
              maxSize: Tk
            }, kk.currentTarget.setPointerCapture(kk.pointerId)
          },
          onPointerMove: kk => {
            const Ck = ck.current;
            if (!Ck) return;
            const Xk = "right" === ek || "bottom" === ek ? Ck.start - yk(kk) : yk(kk) - Ck.start;
            Jk(Math.min(Ck.maxSize, Math.max(Ck.minSize, Ck.startSize + Xk)))
          },
          onPointerUp: Uk,
          onPointerCancel: Uk,
          onLostPointerCapture: Uk
        }), Yk && (0, ik.jsx)(wk.h, {
          className: "ResizableSidePanelClose",
          onClick: Yk
        })]
      })
    }
  },
  43291: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk
    });
    var Xk = Ck(43196);

    function Sk(kk, ek) {
      var Ck;
      const Xk = Tk(kk, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]),
        Sk = null === (Ck = /^([\w$.]+) (?:needs|couldn't|didn't|isn't a function)/.exec(Xk)) || void 0 === Ck ? void 0 : Ck[1],
        wk = Sk && void 0 !== ek ? function(kk, ek) {
          const Ck = ek.replace(/[$.]/g, "\\$&"),
            Xk = new RegExp(`(^|[^\\w$.])${Ck}\\s*\\(`),
            Sk = kk.split("\n").flatMap(((kk, ek) => Xk.test(kk) ? [ek + 1] : []));
          return 1 === Sk.length ? Sk[0] : void 0
        }(ek, Sk) : void 0;
      return wk ? {
        text: Tk(kk, !1),
        line: wk
      } : {
        text: Xk
      }
    }

    function Tk(kk, ek) {
      const Ck = kk.replace(Xk.k, ""),
        [Sk, ...Tk] = Ck.split("\n"),
        {
          when: wk,
          rest: ik
        } = function(kk) {
          const ek = /^Error in world code init:\s*/.exec(kk);
          if (ek) return {
            when: "when your world started",
            rest: kk.slice(ek[0].length)
          };
          const Ck = /^World code (?:error|could not start):\s*/.exec(kk);
          if (Ck) return {
            when: "",
            rest: kk.slice(Ck[0].length)
          };
          const Xk = /^World code (\w+):\s*/.exec(kk);
          return Xk ? {
            when: `in ${Xk[1]}`,
            rest: kk.slice(Xk[0].length)
          } : {
            when: "",
            rest: kk
          }
        }(Sk.trim()),
        Gk = wk && ek ? ` ${wk}` : "",
        Vk = /(?:ApiError:\s*)?(\w+) didn't work/.exec(ik);
      if (Vk) {
        var Yk, dk, uk, Kk, Qk;
        const kk = /^Invalid argument #(\d+)(?:\s*\(([^)]*)\))?:?\s*(.*)$/.exec(null !== (Yk = null === (dk = Tk[0]) || void 0 === dk ? void 0 : dk.trim()) && void 0 !== Yk ? Yk : ""),
          ek = null === (uk = /^Expected(?: type)?:?\s*(.*)$/.exec(null !== (Kk = null === (Qk = Tk[1]) || void 0 === Qk ? void 0 : Qk.trim()) && void 0 !== Kk ? Kk : "")) || void 0 === uk ? void 0 : uk[1],
          Ck = ek ? function(kk) {
            const ek = kk.split(/\s+or\s+/)[0].trim();
            return /^(a|an|the)\s/i.test(ek) || !/^[a-z]/i.test(ek) ? ek : `${/^[aeiou]/i.test(ek)?"an":"a"} ${ek}`
          }(ek) : void 0;
        return Ck && null !== kk && void 0 !== kk && kk[3] ? `api.${Vk[1]} needs ${Ck}, but it got ${kk[3]}${Gk}.` : kk ? `api.${Vk[1]} couldn't use its ${Jk=Number(kk[1]),1===Jk?"first":2===Jk?"second":3===Jk?"third":4===Jk?"fourth":`#${Jk}`} argument${Gk}.${Ck?` It needs ${Ck}.`:""}` : `api.${Vk[1]} didn't work${Gk}.`
      }
      var Jk;
      const Pk = /TypeError:\s*(?:(.+?) is )?not a function/.exec(ik);
      if (Pk) return Pk[1] ? `${Pk[1]} isn't a function${Gk}. Check its name is spelt exactly right.` : `Your code called something that isn't a function${Gk}. Check each name it calls is spelt exactly right.`;
      const xk = /ReferenceError:\s*'?([^'\s]+)'? is not defined/.exec(ik);
      if (xk) return `${xk[1]} isn't defined${Gk}. Check the spelling, or create it before using it.`;
      const ck = /TypeError:\s*[Cc]annot read propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(reading '([^']+)'\))?/.exec(ik);
      if (ck) {
        var Ak;
        const kk = null !== (Ak = ck[1]) && void 0 !== Ak ? Ak : ck[3];
        return `Your code tried to read${kk?` .${kk}`:" something"} from ${ck[2]}${Gk}: a value it expected wasn't there.`
      }
      const yk = /TypeError:\s*[Cc]annot set propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(setting '([^']+)'\))?/.exec(ik);
      if (yk) {
        var Uk;
        const kk = null !== (Uk = yk[1]) && void 0 !== Uk ? Uk : yk[3];
        return `Your code tried to set ${kk?`.${kk}`:"something"} on ${yk[2]}${Gk}: a value it expected wasn't there.`
      }
      const Rk = /TypeError:\s*[Cc]annot create property '([^']+)' on (number|string|boolean|bigint) '(.*)'/.exec(ik);
      if (Rk) {
        const [, kk, ek, Ck] = Rk, {
          thing: Xk,
          kind: Sk
        } = function(kk, ek) {
          return "string" === kk ? {
            thing: `the text "${ek}"`,
            kind: "text"
          } : "boolean" === kk ? {
            thing: `the value ${ek}`,
            kind: "true or false"
          } : {
            thing: `the number ${ek}`,
            kind: "a number"
          }
        }(ek, Ck);
        return `Your code tried to give ${Xk} a .${kk}${Gk}, but ${Sk} can't hold anything.`
      }
      return /RangeError:\s*Maximum call stack size exceeded|InternalError:\s*stack overflow/.test(ik) ? `A function kept calling itself and never stopped${Gk}.` : `Your code hit an error${Gk}: ${ik.replace(/^\w*Error:\s*/,"")}`
    }
  },
  43246: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Gk,
      f: () => ik,
      j: () => wk
    });
    var Xk = Ck(43254),
      Sk = Ck(43262),
      Tk = Ck(1402);
    const wk = new Xk.b("aiHelperMistralSafetyCheck"),
      ik = new Sk.e((() => {
        wk.set(!0)
      }), {
        title: "aiHelperSafetyCheck:title",
        confirmText: "aiHelperSafetyCheck:turnOn",
        notice: async () => {
          const {
            WorldCodeAiMistralNotice: kk
          } = await Ck.e(194).then((() => Ck(11079)));
          return (0, Tk.jsx)(kk, {})
        },
        optOut: {
          cancelText: "aiHelperSafetyCheck:noThanks",
          decline: () => {
            wk.set(!1)
          }
        }
      });
    async function Gk() {
      return null !== await wk.refresh() ? wk.get() : null === wk.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await ik.ask(), wk.get())
    }
  },
  43262: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk
    });
    var Xk = Ck(43219);
    class Sk {
      constructor(kk, ek) {
        this.accept = kk, this.popup = ek, this.isAsking = !1, this.closePopup = null
      }
      async ask() {
        if (this.isAsking) return !1;
        this.isAsking = !0;
        try {
          var kk, ek;
          const [{
            NotificationProvider: Tk
          }, wk] = await Promise.all([Promise.resolve().then((() => Ck(1874))), this.popup.notice()]), ik = Tk.showPromptPopup({
            title: this.popup.title,
            subtitle: wk,
            confirmText: this.popup.confirmText,
            cancelText: null !== (kk = null === (ek = this.popup.optOut) || void 0 === ek ? void 0 : ek.cancelText) && void 0 !== kk ? kk : "general:cancel",
            tone: void 0 === this.popup.optOut ? "default" : "neutral",
            disablePressBackgroundToClose: void 0 !== this.popup.optOut,
            middleScreenPopupContainerClassName: Xk.b
          });
          this.closePopup = ik.tearDownNotification;
          const Gk = await ik.getResult();
          if (!0 === Gk) this.accept();
          else if (!1 === Gk) {
            var Sk;
            null === (Sk = this.popup.optOut) || void 0 === Sk || Sk.decline()
          }
          return !0 === Gk
        } finally {
          this.isAsking = !1, this.closePopup = null
        }
      }
      close() {
        return !!this.closePopup && (this.closePopup(), !0)
      }
    }
  },
  43337: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Sk,
      c: () => Xk
    });
    const Xk = {
      key: "worldCode",
      label: "World Code",
      codeBlock: !1
    };

    function Sk(kk, ek, Ck) {
      return {
        key: kk,
        label: `Code block at ${ek.join(", ")}`,
        codeBlock: !0,
        pos: ek,
        canChangePos: Ck
      }
    }
  },
  43330: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Xk,
      h: () => Tk,
      l: () => wk,
      n: () => Sk
    });
    const Xk = "code block",
      Sk = "World Code/";

    function Tk(kk) {
      return kk.trim().toLowerCase().startsWith(Sk.toLowerCase())
    }

    function wk(kk) {
      return kk.trim().slice(Sk.length).replace(/^\.?\//, "")
    }
  },
  43254: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Gk,
      e: () => Yk
    });
    var Xk = Ck(62),
      Sk = Ck(26),
      Tk = Ck(34);
    let wk = null;
    async function ik() {
      var kk, ek;
      return wk ??= Promise.resolve().then((() => Ck(1420))).then((kk => kk.userContextManager)), null !== (kk = null === (ek = (await wk).peekCurrentUserContextOwner()) || void 0 === ek ? void 0 : ek.whamm) && void 0 !== kk ? kk : null
    }
    class Gk {
      constructor(kk) {
        this.storageKey = kk, this.player = null, this.accountChanges = 0, this.unsaved = new Map, this.listeners = new Set, this.listening = !1, this.subscribe = kk => (this.listen(), this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        })
      }
      get() {
        var kk, ek;
        return null === this.player ? null : null !== (kk = null !== (ek = this.unsaved.get(this.player)) && void 0 !== ek ? ek : this.readAnswers()[this.player]) && void 0 !== kk ? kk : null
      }
      getPlayer() {
        return this.player
      }
      async refresh() {
        this.listen();
        const kk = this.accountChanges,
          ek = await ik().catch((kk => (console.error(`AI Helper: couldn't look up the player for ${this.storageKey}`, kk), null)));
        return null !== ek && ek !== this.player && kk === this.accountChanges && (this.player = ek, this.notify()), this.get()
      }
      set(kk) {
        null !== this.player ? (Tk.f.setItem(this.storageKey, {
          ...this.readAnswers(),
          [this.player]: kk
        }) ? this.unsaved.delete(this.player) : this.unsaved.set(this.player, kk), this.notify()) : console.warn(`AI Helper: ${this.storageKey} answered before the player was known`)
      }
      readAnswers() {
        const kk = Tk.f.getItem(this.storageKey);
        return null !== kk && "object" === typeof kk ? kk : {}
      }
      listen() {
        this.listening || (this.listening = !0, window.addEventListener("storage", (() => {
          this.notify()
        })), Sk.k.subscribe("userContextUpdated", (() => {
          this.accountChanges++, null !== this.player && (this.player = null, this.notify()), this.refresh()
        })))
      }
      notify() {
        for (const kk of this.listeners) kk()
      }
    }

    function Vk(kk) {
      return {
        answer: kk.get(),
        hasPlayer: null !== kk.getPlayer()
      }
    }

    function Yk(kk) {
      const [ek, Ck] = (0, Xk.useState)((() => Vk(kk)));
      return (0, Xk.useEffect)((() => {
        const ek = kk.subscribe((() => {
          Ck(Vk(kk))
        }));
        return kk.refresh(), ek
      }), [kk]), ek
    }
  },
  43265: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk,
      e: () => Vk,
      g: () => Yk,
      j: () => Qk,
      n: () => dk,
      q: () => Gk,
      s: () => uk,
      t: () => Kk,
      v: () => Jk
    });
    var Xk = Ck(62),
      Sk = Ck(34),
      Tk = Ck(116);
    class wk {
      constructor(kk, ek, Ck) {
        let Xk = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this.storageKey = kk, this.defaultValue = ek, this.parse = Ck, this.canChange = Xk, this.value = null, this.listeners = new Set, this.get = () => {
          if (!this.canChange) return this.defaultValue;
          var kk;
          null === this.value && (this.value = null !== (kk = this.parse(Sk.f.getItem(this.storageKey))) && void 0 !== kk ? kk : this.defaultValue);
          return this.value
        }, this.set = kk => {
          this.value = kk, Sk.f.setItem(this.storageKey, kk);
          for (const ek of this.listeners) ek(kk)
        }
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
    }

    function ik(kk) {
      return "boolean" === typeof kk ? kk : null
    }
    const Gk = new wk("codeEditorLightMode", !1, ik),
      Vk = new wk("codeEditorAiHints", !0, ik),
      Yk = new wk("codeEditorAiKeySafetyCheck", !0, ik, Tk.featureFlags.isOwnTopLevelSite),
      dk = new wk("codeEditorErrorNotes", !0, ik),
      uk = new wk("codeEditorLogNotes", !1, ik),
      Kk = new wk("codeEditorWhatRan", !1, ik),
      Qk = new wk("codeEditorConsoleShown", !0, ik);

    function Jk(kk) {
      const [ek, Ck] = (0, Xk.useState)(kk.get);
      return (0, Xk.useEffect)((() => {
        const ek = kk.subscribe(Ck);
        return Ck(kk.get()), ek
      }), [kk]), [ek, kk.set]
    }
  },
  43219: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Xk
    });
    const Xk = "CodeEditorPopup"
  },
  43272: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Vk,
      e: () => Gk
    });
    var Xk = Ck(1874),
      Sk = Ck(43246),
      Tk = Ck(43265),
      wk = Ck(43219);

    function ik(kk, ek, Ck) {
      kk ? Ck(!0) : Xk.NotificationProvider.showPromptPopup({
        title: ek,
        confirmText: "general:yes",
        tone: "destructive",
        cancelText: "general:no",
        middleScreenPopupContainerClassName: wk.b
      }).getResult().then((kk => {
        !0 === kk && Ck(!1)
      }))
    }

    function Gk(kk) {
      ik(kk, "aiHelperSafetyCheck:offWarning", (kk => {
        Sk.j.set(kk)
      }))
    }

    function Vk(kk) {
      ik(kk, "codeEditorAiKeySafetyCheck:offWarning", Tk.g.set)
    }
  },
  43300: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk,
      i: () => Tk,
      k: () => wk
    });
    var Xk = Ck(43196);

    function Sk(kk, ek) {
      return "errors" === ek ? (0, Xk.l)(kk.kind) : "logs" !== ek || ("log" === kk.kind || "result" === kk.kind)
    }

    function Tk(kk) {
      return "pending" === kk.verdict
    }

    function wk(kk) {
      return kk.findLast((kk => !Tk(kk)))
    }
  },
  43316: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Tk
    });
    var Xk = Ck(43196);

    function Sk(kk) {
      var ek;
      let {
        kind: Ck,
        text: Xk,
        callback: Sk,
        codeBlock: Tk,
        location: wk
      } = kk;
      return JSON.stringify([Ck, null !== Sk && void 0 !== Sk ? Sk : null, null !== Tk && void 0 !== Tk ? Tk : null, wk ? [wk.path, wk.line, null !== (ek = wk.column) && void 0 !== ek ? ek : null] : null, Xk])
    }
    class Tk {
      constructor() {
        this.nextEntryId = 1, this.outputRunEntryIds = new Map
      }
      forgetRepeats() {
        this.outputRunEntryIds.clear()
      }
      add(kk, ek, Ck, Tk, wk, ik) {
        var Gk, Vk;
        const Yk = function(kk, ek) {
            return "log" === kk ? ek.replace(/^Log: /, "") : "error" === kk ? ek.replace(Xk.k, "") : ek
          }(Ck.kind, Tk),
          dk = null !== (Gk = Ck.repeats) && void 0 !== Gk ? Gk : 1,
          uk = null === (Vk = Ck.codeBlock) || void 0 === Vk ? void 0 : Vk.pos,
          Kk = Sk({
            kind: Ck.kind,
            text: Yk,
            callback: Ck.callback,
            codeBlock: uk,
            location: Ck.location
          }),
          Qk = this.outputRunEntryIds.get(Kk),
          Jk = void 0 === Qk ? -1 : kk.findIndex((kk => kk.id === Qk));
        if (-1 !== Jk) {
          const Ck = {
            ...kk[Jk],
            count: kk[Jk].count + dk,
            lastAt: ik
          };
          return {
            entries: [...kk.slice(0, Jk), Ck, ...kk.slice(Jk + 1)],
            runs: ek
          }
        }
        const Pk = {
          id: this.nextEntryId++,
          kind: Ck.kind,
          text: Yk,
          ...void 0 !== Ck.callback ? {
            callback: Ck.callback
          } : {},
          ...uk ? {
            codeBlock: uk
          } : {},
          ...Ck.location ? {
            location: Ck.location
          } : {},
          count: dk,
          lastAt: ik,
          runId: wk
        };
        if (this.outputRunEntryIds.set(Kk, Pk.id), kk.length < 500) return {
          entries: [...kk, Pk],
          runs: ek
        };
        const xk = [...kk, Pk],
          ck = xk.findIndex((kk => {
            let {
              kind: ek
            } = kk;
            return !(0, Xk.l)(ek)
          })),
          Ak = -1 === ck ? 0 : ck,
          yk = xk[Ak],
          Uk = [...xk.slice(0, Ak), ...xk.slice(Ak + 1)],
          Rk = Sk(yk);
        return this.outputRunEntryIds.get(Rk) === yk.id && this.outputRunEntryIds.delete(Rk), {
          entries: Uk,
          runs: ek.filter((kk => kk.id >= Uk[0].runId))
        }
      }
    }
  },
  43308: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Vk,
      g: () => Yk
    });
    var Xk = Ck(43196),
      Sk = Ck(6262),
      Tk = Ck(42969),
      wk = Ck(43316),
      ik = Ck(43300),
      Gk = Ck(43321);
    const Vk = 2e4;
    const Yk = new class {
      constructor(kk) {
        this.deps = kk, this.state = {
          entries: [],
          runs: [],
          activity: null
        }, this.listeners = new Set, this.errorListeners = new Set, this.stopListening = [], this.nextRunId = 1, this.entryMerger = new wk.e, this.outputLoad = null, this.lateRunId = null, this.leaveArmed = !1, this.getState = () => this.state, this.subscribe = kk => (this.listeners.add(kk), this.listen(), () => {
          this.listeners.delete(kk), this.stopIfUnheard()
        }), this.subscribeErrors = kk => (this.errorListeners.add(kk), this.listen(), () => {
          this.errorListeners.delete(kk), this.stopIfUnheard()
        })
      }
      startRun() {
        this.addRun("pending", !0), this.deps.setTimeout((() => {
          this.settleUnansweredRuns()
        }), Vk)
      }
      clear() {
        var kk, ek;
        this.entryMerger.forgetRepeats();
        const Ck = null !== (kk = null === (ek = (0, ik.k)(this.state.runs)) || void 0 === ek ? void 0 : ek.id) && void 0 !== kk ? kk : 0,
          Xk = this.state.runs.filter((kk => kk.id >= Ck));
        this.setState({
          ...this.state,
          entries: [],
          runs: Xk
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
        const ek = (0, ik.k)(this.state.runs),
          Ck = new Set(this.state.entries.map((kk => kk.runId)));
        return kk.filter((kk => (0, ik.i)(kk) || kk === ek || Ck.has(kk.id)))
      }
      addRun(kk, ek) {
        this.armLeave();
        const Ck = "pending" === kk,
          Xk = this.withoutEmptyRuns(this.state.runs),
          Sk = Xk.findIndex(ik.i),
          Tk = Ck || -1 === Sk ? Xk.length : Sk,
          wk = Tk === Xk.length ? this.nextRunId : Xk[Tk].id;
        this.nextRunId++;
        const Gk = {
            id: wk,
            startedAt: this.deps.now(),
            verdict: kk,
            callbacks: [],
            mine: ek
          },
          Vk = Xk.slice(Tk).map((kk => ({
            ...kk,
            id: kk.id + 1
          }))),
          Yk = [...Xk.slice(0, Tk), Gk, ...Vk];
        return Ck ? this.setState({
          ...this.state,
          runs: Yk
        }) : this.beginOutputRun(Yk, kk), wk
      }
      beginOutputRun(kk, ek) {
        this.entryMerger.forgetRepeats(), this.setState({
          ...this.state,
          runs: kk,
          activity: "notStarted" === ek ? this.state.activity : null
        })
      }
      updateRun(kk, ek) {
        const Ck = this.state.runs.map((Ck => Ck.id === kk ? {
          ...Ck,
          ...ek
        } : Ck));
        this.setState({
          ...this.state,
          runs: Ck
        })
      }
      answerRun(kk) {
        var ek, Ck, Xk;
        const Sk = this.state.runs.at(-1),
          Tk = (null === Sk || void 0 === Sk ? void 0 : Sk.id) === this.lateRunId && "unchanged" === Sk.verdict && this.deps.now() - Sk.startedAt < 6e4,
          wk = null !== (ek = this.state.runs.findLast(ik.i)) && void 0 !== ek ? ek : Tk ? Sk : void 0;
        if (!wk) return null;
        this.lateRunId = null;
        const Gk = null !== (Ck = null === (Xk = (0, ik.k)(this.state.runs)) || void 0 === Xk ? void 0 : Xk.callbacks) && void 0 !== Ck ? Ck : [];
        return this.beginOutputRun(this.state.runs.map((ek => ek === wk ? {
          ...ek,
          verdict: kk,
          callbacks: []
        } : (0, ik.i)(ek) ? {
          ...ek,
          verdict: "unchanged",
          callbacks: Gk
        } : ek)), kk), wk.id
      }
      settleUnansweredRuns() {
        var kk, ek;
        const Ck = this.deps.now(),
          Xk = this.state.runs.filter((kk => (0, ik.i)(kk) && Ck - kk.startedAt >= Vk));
        if (0 === Xk.length) {
          const kk = this.state.runs.find(ik.i);
          return void(kk && this.deps.setTimeout((() => {
            this.settleUnansweredRuns()
          }), kk.startedAt + Vk - Ck))
        }
        const Sk = null !== (kk = null === (ek = (0, ik.k)(this.state.runs)) || void 0 === ek ? void 0 : ek.callbacks) && void 0 !== kk ? kk : [];
        this.entryMerger.forgetRepeats(), this.lateRunId = Xk[Xk.length - 1].id;
        const Tk = this.state.runs.map((kk => Xk.includes(kk) ? {
          ...kk,
          verdict: "unchanged",
          callbacks: Sk
        } : kk));
        this.setState({
          ...this.state,
          runs: Tk
        })
      }
      followLoad(kk, ek) {
        var Ck;
        const Xk = this.outputLoad;
        if (null !== Xk && kk <= Xk.load && (null !== Xk.runId || !ek)) return this.outputLoad = {
          ...Xk,
          started: Xk.started || ek
        }, this.outputLoad;
        const Sk = null === Xk && !ek && !this.state.runs.some(ik.i) ? null : null !== (Ck = this.answerRun("running")) && void 0 !== Ck ? Ck : this.addRun("running", !1);
        return this.outputLoad = {
          load: kk,
          runId: Sk,
          started: ek
        }, this.outputLoad
      }
      addLine(kk) {
        var ek;
        let {
          content: Ck,
          worldCodeOutput: Tk
        } = kk;
        if (!Tk) return;
        this.armLeave();
        const wk = void 0 === Tk.load ? null : this.followLoad(Tk.load, "started" === Tk.kind);
        if ("started" === Tk.kind) {
          var Gk;
          if (wk && null !== wk.runId) this.updateRun(wk.runId, {
            verdict: "running",
            callbacks: null !== (Gk = Tk.callbacks) && void 0 !== Gk ? Gk : [],
            mine: !0 === Tk.submittedByYou
          });
          return
        }
        const Vk = "notStarted" === Tk.kind || "error" === Tk.kind && Tk.callback === Xk.g;
        wk && null !== wk.runId && Vk && !wk.started ? this.updateRun(wk.runId, {
          verdict: "failed",
          callbacks: []
        }) : "notStarted" !== Tk.kind || null !== (null === wk || void 0 === wk ? void 0 : wk.runId) && (wk || null !== this.answerRun("notStarted")) || this.addRun("notStarted", !1);
        const Yk = (0, Sk.g)(Ck),
          dk = (0, ik.k)(this.state.runs),
          uk = null !== (ek = null === dk || void 0 === dk ? void 0 : dk.id) && void 0 !== ek ? ek : 0,
          Kk = (0, Xk.l)(Tk.kind),
          {
            entries: Qk,
            runs: Jk
          } = this.entryMerger.add(this.state.entries, this.state.runs, Tk, Yk, uk, this.deps.now());
        if (this.setState({
            ...this.state,
            entries: Qk,
            runs: Jk
          }), Kk) {
          var Pk;
          const kk = {
            text: Yk,
            runId: uk,
            mine: null !== (Pk = null === dk || void 0 === dk ? void 0 : dk.mine) && void 0 !== Pk && Pk
          };
          for (const ek of this.errorListeners) ek(kk)
        }
      }
      addActivity(kk) {
        let {
          load: ek,
          windowMs: Ck,
          callbacks: Xk
        } = kk;
        if (this.armLeave(), this.followLoad(ek, !1).load !== ek) return;
        const Sk = this.deps.now(),
          Tk = {
            windowMs: Ck,
            callbacks: Xk.map((kk => {
              let {
                callback: ek,
                runs: Ck,
                recentRuns: Xk,
                errors: Tk,
                ms: wk,
                lastRanMsAgo: ik
              } = kk;
              return {
                callback: ek,
                runs: Ck,
                recentRuns: Xk,
                errors: Tk,
                ms: wk,
                lastRanAt: null === ik ? null : Sk - ik
              }
            })).sort(((kk, ek) => kk.callback.localeCompare(ek.callback)))
          };
        this.setState({
          ...this.state,
          activity: Tk
        })
      }
      setState(kk) {
        this.state = kk;
        for (const ek of this.listeners) ek()
      }
    }({
      source: new Gk.d,
      onNextLeave: Tk.b,
      now: Date.now,
      setTimeout: (kk, ek) => {
        window.setTimeout(kk, ek)
      }
    })
  },
  43321: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Sk
    });
    var Xk = Ck(26);
    class Sk {
      subscribeChat(kk) {
        return (0, Xk.l)("chat", kk)
      }
      subscribeActivity(kk) {
        return (0, Xk.l)("worldCodeCallbackActivity", kk)
      }
      subscribeRuns(kk) {
        return (0, Xk.l)("codeBlockRun", kk)
      }
    }
  },
  43233: (kk, ek, Ck) => {
    Ck.d(ek, {
      D: () => uk,
      F: () => Mk,
      H: () => pk,
      L: () => nk,
      P: () => rk,
      c: () => Qk,
      e: () => Gk,
      f: () => Jk,
      g: () => Zk,
      j: () => ik,
      n: () => Yk,
      q: () => Kk,
      u: () => Pk,
      x: () => yk,
      y: () => ak,
      z: () => fk
    });
    var Xk = Ck(4758),
      Sk = Ck(43229);
    const Tk = "bloxd-world-code-directory-sync",
      wk = "handles",
      ik = "[INVALID SCHEMATIC PLACEHOLDER]";

    function Gk(kk, ek) {
      return `${kk}::${ek}`
    }
    const Vk = new Set(["node_modules", ".git"]);

    function Yk() {
      return "undefined" !== typeof window && "function" === typeof window.showDirectoryPicker
    }

    function dk() {
      return new Promise(((kk, ek) => {
        const Ck = indexedDB.open(Tk, 1);
        Ck.onupgradeneeded = () => {
          const kk = Ck.result;
          kk.objectStoreNames.contains(wk) || kk.createObjectStore(wk)
        }, Ck.onsuccess = () => {
          kk(Ck.result)
        }, Ck.onerror = () => {
          var kk;
          ek(null !== (kk = Ck.error) && void 0 !== kk ? kk : new Error("Failed to open directory sync IndexedDB"))
        }
      }))
    }
    async function uk(kk, ek) {
      const Ck = await dk();
      try {
        await new Promise(((Xk, Sk) => {
          const Tk = Ck.transaction(wk, "readwrite");
          Tk.objectStore(wk).put(ek, kk), Tk.oncomplete = () => {
            Xk()
          }, Tk.onerror = () => {
            var kk;
            Sk(null !== (kk = Tk.error) && void 0 !== kk ? kk : new Error("Failed to store directory handle"))
          }
        }))
      } finally {
        Ck.close()
      }
    }
    async function Kk(kk) {
      const ek = await dk();
      try {
        return await new Promise(((Ck, Xk) => {
          const Sk = ek.transaction(wk, "readonly").objectStore(wk).get(kk);
          Sk.onsuccess = () => {
            var kk;
            Ck(null !== (kk = Sk.result) && void 0 !== kk ? kk : null)
          }, Sk.onerror = () => {
            var kk;
            Xk(null !== (kk = Sk.error) && void 0 !== kk ? kk : new Error("Failed to load directory handle"))
          }
        }))
      } finally {
        ek.close()
      }
    }
    async function Qk(kk) {
      const ek = await dk();
      try {
        await new Promise(((Ck, Xk) => {
          const Sk = ek.transaction(wk, "readwrite");
          Sk.objectStore(wk).delete(kk), Sk.oncomplete = () => {
            Ck()
          }, Sk.onerror = () => {
            var kk;
            Xk(null !== (kk = Sk.error) && void 0 !== kk ? kk : new Error("Failed to clear directory handle"))
          }
        }))
      } finally {
        ek.close()
      }
    }
    async function Jk(kk) {
      const ek = {
        mode: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "readwrite"
      };
      return "granted" === await kk.queryPermission(ek) || "granted" === await kk.requestPermission(ek)
    }
    async function Pk(kk) {
      if (!Yk()) return null;
      try {
        const ek = await window.showDirectoryPicker({
          mode: "readwrite"
        });
        return await uk(kk, ek), ek
      } catch (ek) {
        if (function(kk) {
            return kk instanceof DOMException && "AbortError" === kk.name
          }(ek)) return null;
        throw ek
      }
    }

    function xk(kk) {
      return kk.startsWith(".") || Vk.has(kk)
    }

    function ck(kk) {
      if (!kk) return !0;
      const ek = kk.split("/");
      for (const Ck of ek)
        if ("" === Ck || "." === Ck || ".." === Ck) return !1;
      return !0
    }
    async function Ak(kk, ek, Ck) {
      for await (const [Tk, wk] of kk.entries()) {
        if ("directory" === wk.kind) {
          if (xk(Tk)) continue;
          const kk = ek ? `${ek}/${Tk}` : Tk;
          if (!ck(kk)) continue;
          await Ak(wk, kk, Ck);
          continue
        }
        const kk = ek ? `${ek}/${Tk}` : Tk;
        if (!(0, Xk.q)(kk) && !(0, Sk.d)(kk)) continue;
        const ik = await wk.getFile();
        Ck[kk] = (0, Sk.d)(kk) ? await qk(ik) : await ik.text()
      }
    }
    async function yk(kk) {
      const ek = {};
      return await Ak(kk, "", ek), ek
    }

    function Uk(kk) {
      return !(!kk || kk !== kk.trim() || kk.startsWith("/") || kk.includes("\\") || kk.includes("\0")) && ck(kk)
    }
    async function Rk(kk, ek, Ck) {
      const Xk = ek.split("/"),
        Sk = Xk[Xk.length - 1];
      let Tk = kk;
      for (let wk = 0; wk < Xk.length - 1; wk++) Tk = await Tk.getDirectoryHandle(Xk[wk], {
        create: Ck
      });
      return {
        dir: Tk,
        fileName: Sk
      }
    }
    async function lk(kk, ek, Ck) {
      if (!Uk(ek)) throw new Error(`Refusing to write unsafe path: ${ek}`);
      const {
        dir: Xk,
        fileName: Sk
      } = await Rk(kk, ek, !0), Tk = await Xk.getFileHandle(Sk, {
        create: !0
      }), wk = await Tk.createWritable();
      await wk.write(Ck), await wk.close()
    }
    async function pk(kk, ek, Ck) {
      const Xk = await async function(kk, ek) {
        if (!Uk(ek)) return null;
        try {
          const {
            dir: Ck,
            fileName: Xk
          } = await Rk(kk, ek, !1), Sk = await Ck.getFileHandle(Xk), Tk = await Sk.getFile();
          return await Tk.text()
        } catch (Ck) {
          if (Ck instanceof DOMException && ("NotFoundError" === Ck.name || "NotAllowedError" === Ck.name)) return null;
          throw Ck
        }
      }(kk, ek);
      Xk !== Ck && await lk(kk, ek, Ck)
    }
    async function nk(kk, ek, Ck) {
      if (!(0, Xk.q)(ek) && !(0, Sk.d)(ek)) throw new Error(`Refusing to write non-allowlisted path: ${ek}`);
      if ((0, Sk.d)(ek)) {
        if (await bk(kk, ek) === ik) throw new Error(`Move the binary schematic ${ek} outside the linked folder before syncing its placeholder`)
      }
      await lk(kk, ek, Ck)
    }
    async function fk(kk, ek) {
      if (!Uk(ek)) throw new Error(`Refusing to remove unsafe path: ${ek}`);
      try {
        const {
          dir: Ck,
          fileName: Xk
        } = await Rk(kk, ek, !1);
        await Ck.removeEntry(Xk)
      } catch (Ck) {
        if (Ck instanceof DOMException && ("NotFoundError" === Ck.name || "NotAllowedError" === Ck.name)) return;
        throw Ck
      }
    }
    async function Zk(kk, ek) {
      if (!Uk(ek)) return null;
      try {
        const Ck = ek.split("/");
        let Xk = kk;
        for (const kk of Ck) Xk = await Xk.getDirectoryHandle(kk);
        return Xk
      } catch (Ck) {
        if (Ck instanceof DOMException && ("NotFoundError" === Ck.name || "NotAllowedError" === Ck.name)) return null;
        throw Ck
      }
    }
    async function ak(kk, ek) {
      if ((0, Xk.q)(ek) || (0, Sk.d)(ek)) {
        if ((0, Sk.d)(ek)) {
          if (await bk(kk, ek) === ik) throw new Error(`Refusing to remove a binary schematic: ${ek}`)
        }
        await fk(kk, ek)
      }
    }
    async function qk(kk) {
      if (kk.size > 64) return ik;
      const ek = await kk.text();
      return Array.from(ek).some((kk => {
        const ek = kk.charCodeAt(0);
        return ek < 9 || ek > 13 && ek < 32 || 65533 === ek
      })) ? ik : ek
    }
    async function bk(kk, ek) {
      try {
        const {
          dir: Ck,
          fileName: Xk
        } = await Rk(kk, ek, !1);
        return await qk(await (await Ck.getFileHandle(Xk)).getFile())
      } catch (Ck) {
        if (Ck instanceof DOMException && "NotFoundError" === Ck.name) return null;
        throw Ck
      }
    }
    async function rk(kk, ek) {
      const Ck = await yk(kk);
      for (const Xk of Object.keys(Ck)) Xk in ek || (0, Sk.d)(Xk) || await ak(kk, Xk);
      for (const [Tk, wk] of Object.entries(ek))((0, Xk.q)(Tk) || (0, Sk.d)(Tk)) && await nk(kk, Tk, wk)
    }

    function Mk(kk, ek) {
      var Ck, Xk;
      let Sk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Tk = null !== (Ck = Sk.debounceMs) && void 0 !== Ck ? Ck : 300,
        wk = null !== (Xk = Sk.pollMs) && void 0 !== Xk ? Xk : 1e3;
      let ik = !1,
        Gk = null,
        Vk = null,
        Yk = null;
      const dk = () => {
          ik || (Gk && clearTimeout(Gk), Gk = setTimeout((() => {
            Gk = null, uk()
          }), Tk))
        },
        uk = async () => {
          if (!ik) try {
            if (!await Jk(kk, "readwrite")) return;
            const Ck = await yk(kk);
            ik || ek(Ck)
          } catch (Ck) {
            console.error("[WorldCodeDirectorySync] Failed to read watched directory", Ck)
          }
        };
      uk();
      const Kk = window.FileSystemObserver;
      if (Kk) try {
        Yk = new Kk((() => {
          dk()
        })), Yk.observe(kk, {
          recursive: !0
        })
      } catch (Qk) {
        console.warn("[WorldCodeDirectorySync] FileSystemObserver unavailable, falling back to polling", Qk), Yk = null
      }
      return Yk || (Vk = setInterval((() => {
        dk()
      }), wk)), () => {
        ik = !0, Gk && clearTimeout(Gk), Vk && clearInterval(Vk), Yk && Yk.disconnect()
      }
    }
  },
  43012: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Ak
    });
    var Xk = Ck(1579),
      Sk = Ck(62),
      Tk = Ck(83),
      wk = Ck(1510),
      ik = Ck(1363),
      Gk = Ck.n(ik),
      Vk = Ck(2501),
      Yk = Ck(1917),
      dk = Ck(1596),
      uk = Ck(2043),
      Kk = Ck(2372),
      Qk = Ck(2036),
      Jk = Ck(2384),
      Pk = Ck(2002),
      xk = Ck(1402);
    const ck = 14;

    function Ak(kk) {
      let {
        className: ek,
        triggerElementRef: Ck,
        options: ik
      } = kk;
      const {
        t: Ak
      } = (0, wk.D)(), [yk, Uk] = (0, Sk.useState)(!1), [Rk, lk] = (0, Sk.useState)({
        x: 0,
        y: 0
      }), pk = (0, Sk.useRef)(null), nk = ik.filter((kk => !1 !== kk.show)), fk = (0, Sk.useRef)(!1);
      return fk.current = nk.length > 0, (0, Sk.useEffect)((() => {
        let kk = null;
        const ek = ek => {
            kk = {
              x: ek.clientX,
              y: ek.clientY
            }
          },
          Xk = ek => {
            if (null === kk || !(0, Qk.d)(kk, ek)) return;
            kk = null, fk.current && (0, Jk.h)();
            const Ck = ck * (0, Vk.getRemInPx)();
            lk({
              x: Math.min(ek.clientX, window.innerWidth - Ck - 5),
              y: ek.clientY
            }), Uk((kk => !kk))
          },
          Sk = kk => {
            var ek;
            null !== (ek = pk.current) && void 0 !== ek && ek.contains(kk.relatedTarget) || Uk(!1)
          },
          Tk = Ck.current;
        return Tk.addEventListener("pointerdown", ek), Tk.addEventListener("pointerup", Xk), Tk.addEventListener("mouseleave", Sk), () => {
          Tk.removeEventListener("pointerdown", ek), Tk.removeEventListener("pointerup", Xk), Tk.removeEventListener("mouseleave", Sk)
        }
      }), [Ck]), (0, Sk.useEffect)((() => {
        if (yk) return (0, Kk.b)("pointerdown", (kk => {
          !pk.current || pk.current.contains(kk.target) || Ck.current.contains(kk.target) || Uk(!1)
        }))
      }), [yk, Ck]), (0, Sk.useLayoutEffect)((() => {
        if (!yk || !pk.current) return;
        const kk = pk.current.getBoundingClientRect().height,
          ek = Math.max(5, window.innerHeight - kk - 5);
        Rk.y > ek && lk({
          x: Rk.x,
          y: ek
        })
      }), [yk, Rk]), (0, dk.n)("popup", pk, (() => {
        Uk(!1)
      }), yk), yk && 0 !== nk.length ? (0, Tk.createPortal)((0, xk.jsx)(Xk.e, {
        level: 3,
        surface: "raised",
        ref: pk,
        className: Gk()("FloatingActions", {
          [ek]: ek
        }),
        style: {
          width: `${ck}rem`,
          top: Rk.y,
          left: Rk.x
        },
        children: nk.map((kk => {
          let {
            icon: ek,
            text: Ck,
            onPointerDown: Xk,
            analyticsClick: Sk
          } = kk;
          return (0, xk.jsxs)("div", {
            className: "FloatingAction",
            "data-pad-focusable": !0,
            onPointerUp: kk => {
              (0, Jk.m)(), void 0 !== Sk && (0, uk.reportAnalyticsClick)(Sk), Xk(kk), Uk(!1), kk.stopPropagation()
            },
            children: [(0, xk.jsx)(Yk.c, {
              name: ek
            }), (0, xk.jsx)("div", {
              children: Ak(Ck)
            })]
          }, Ck)
        }))
      }), (0, Pk.b)()) : null
    }
  },
  43014: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => dk
    });
    var Xk = Ck(2792),
      Sk = Ck(4780),
      Tk = Ck(43022),
      wk = Ck(43025);
    const ik = {
      kick: "lobbyManageEntry:kicked",
      ban: "lobbyManageEntry:banned",
      unban: "lobbyManageEntry:unbanned"
    };

    function Gk(kk, ek) {
      return async () => function(kk, ek, Ck) {
        return null === ek ? {
          message: {
            key: "lobbyManageEntry:noAnswer"
          },
          next: null
        } : ek.ok ? {
          message: {
            key: ik[kk.type]
          },
          next: Ck
        } : {
          message: {
            fromServer: ek.message
          },
          next: null
        }
      }(kk, await (0, Tk.e)(kk), ek())
    }

    function Vk(kk) {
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
        run: Gk({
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
            run: Gk({
              type: "unban",
              name: kk
            }, (() => null))
          }
        }(kk)))
      }
    }

    function Yk(kk, ek) {
      if (null === kk) return [];
      const Ck = [],
        Xk = function(kk, ek) {
          var Ck, Xk;
          return null !== (Ck = null !== (Xk = kk.here.find((kk => kk.name === ek))) && void 0 !== Xk ? Xk : kk.away.find((kk => kk.name === ek))) && void 0 !== Ck ? Ck : null
        }(kk, ek);
      var Tk, ik;
      null !== Xk && void 0 !== Xk && Xk.can.kick && Ck.push((Tk = ek, ik = Xk.can.ban, {
        kind: "act",
        icon: "person-falling-burst",
        text: "lobbyManageEntry:kick",
        destructive: !1,
        confirm: null,
        analyticsClick: {
          id: "lobby_manage.kick",
          value: "profile_card"
        },
        run: Gk({
          type: "kick",
          name: Tk
        }, (() => ik ? Vk(Tk) : null))
      })), null !== Xk && void 0 !== Xk && Xk.can.ban && Ck.push(Vk(ek));
      const Yk = null !== Xk && (0, wk.m)(Xk).length > 0;
      let dk = "lobbyManageEntry:manageLobby";
      return Yk && (dk = "none" === Xk.role ? "lobbyManageEntry:giveRole" : "lobbyManageEntry:changeRole"), Ck.push({
        kind: "leave",
        icon: "users-gear",
        text: dk,
        destructive: !1,
        onClick: () => {
          (0, Sk.d)({
            page: "players",
            focusName: ek,
            source: Yk ? "profile_card_role" : "profile_card"
          })
        }
      }), Ck
    }

    function dk(kk) {
      var ek;
      return Yk(null !== (ek = Xk.c.get("lobbyManage")) && void 0 !== ek ? ek : null, kk)
    }
  },
  43022: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Yk,
      e: () => Gk
    });
    var Xk = Ck(2043),
      Sk = Ck(2792),
      Tk = Ck(2756);
    const wk = 1e4;
    let ik = 0;

    function Gk(kk) {
      const ek = ++ik;
      return new Promise((Ck => {
        const ik = ek => {
            Gk(), clearTimeout(Vk), !1 === (null === ek || void 0 === ek ? void 0 : ek.ok) && (0, Xk.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: kk.type
            }), Ck(ek)
          },
          Gk = Sk.c.subscribe("lobbyManage", (kk => {
            const Ck = function(kk, ek) {
              var Ck;
              return null !== (Ck = null === kk || void 0 === kk ? void 0 : kk.results.find((kk => kk.requestId === ek))) && void 0 !== Ck ? Ck : null
            }(kk, ek);
            null !== Ck && ik(Ck)
          })),
          Vk = setTimeout((() => {
            ik(null)
          }), wk);
        Tk.gameBridge.send("lobbyManage", {
          ...kk,
          requestId: ek
        })
      }))
    }
    const Vk = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class Yk {
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gk;
        this.onChange = kk, this.sendAction = ek, this.pending = new Map, this.statuses = new Map
      }
      send(kk, ek, Ck) {
        var Xk;
        return this.statuses.delete(ek), this.pending.set(ek, (null !== (Xk = this.pending.get(ek)) && void 0 !== Xk ? Xk : 0) + 1), this.sendAction(kk).then((kk => {
          var Xk;
          const Sk = null !== kk && void 0 !== kk ? kk : {
              requestId: -1,
              ok: !1,
              message: Vk
            },
            Tk = (null !== (Xk = this.pending.get(ek)) && void 0 !== Xk ? Xk : 1) - 1;
          Tk > 0 ? this.pending.set(ek, Tk) : this.pending.delete(ek);
          const wk = !Sk.ok || Sk.message.length > 0 ? Sk.message : null === Ck ? null : [Ck];
          return null !== wk && this.statuses.set(ek, {
            ok: Sk.ok,
            text: wk,
            until: Date.now() + 4e3
          }), this.onChange(), Sk
        }))
      }
      show(kk, ek) {
        this.statuses.set(kk, {
          ...ek,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(kk) {
        for (const [ek, Ck] of this.statuses) Ck.until <= kk && this.statuses.delete(ek)
      }
      nextDeadline() {
        let kk = null;
        for (const Ck of this.statuses.values()) {
          var ek;
          kk = Math.min(null !== (ek = kk) && void 0 !== ek ? ek : 1 / 0, Ck.until)
        }
        return kk
      }
      statusOf(kk, ek) {
        const Ck = this.statuses.get(kk);
        return !Ck || Ck.until <= ek ? null : {
          ok: Ck.ok,
          text: Ck.text
        }
      }
      isPending(kk) {
        return this.pending.has(kk)
      }
    }
  },
  43025: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => ik,
      g: () => dk,
      i: () => Yk,
      m: () => Vk,
      n: () => wk,
      p: () => Xk,
      t: () => Tk
    });
    const Xk = 2;

    function Sk(kk, ek, Ck) {
      const Xk = kk.filter((kk => kk.name !== ek)),
        Sk = Xk.filter((kk => "none" === kk.role)).sort(((kk, ek) => ek.at - kk.at)),
        Tk = Xk.filter((kk => "none" !== kk.role)).sort(((kk, ek) => Ck.indexOf(kk.role) - Ck.indexOf(ek.role) || ek.at - kk.at));
      return [...kk.some((kk => kk.name === ek)) && null !== ek ? [ek] : [], ...[...Sk, ...Tk].map((kk => kk.name))]
    }

    function Tk(kk, ek) {
      const Ck = kk.banned.map((kk => kk.name)),
        Xk = new Set(Ck);
      return {
        here: Sk(kk.here, ek, kk.roles.map((kk => kk.role))),
        away: kk.away.filter((kk => !Xk.has(kk.name))).map((kk => kk.name)),
        banned: Ck
      }
    }

    function wk(kk, ek, Ck) {
      const Xk = new Set([...kk.here, ...kk.away, ...kk.banned]),
        Sk = Tk(ek, Ck),
        wk = ek => {
          const Ck = Sk[ek].filter((kk => !Xk.has(kk)));
          for (const kk of Ck) Xk.add(kk);
          return [...kk[ek], ...Ck]
        };
      return {
        here: wk("here"),
        away: wk("away"),
        banned: wk("banned")
      }
    }

    function ik(kk, ek) {
      const Ck = kk.here.find((kk => kk.name === ek));
      if (Ck) return {
        section: "here",
        player: Ck
      };
      const Xk = kk.banned.find((kk => kk.name === ek));
      if (Xk) return {
        section: "banned",
        bannedAt: Xk.at
      };
      const Sk = kk.away.find((kk => kk.name === ek));
      return Sk ? {
        section: "away",
        player: Sk
      } : {
        section: "gone"
      }
    }
    const Gk = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function Vk(kk) {
      const ek = kk.can.roles.filter((ek => "none" !== ek || "none" !== kk.role));
      return ek.some((ek => ek !== kk.role)) ? ek : []
    }

    function Yk(kk, ek) {
      if ("banned" === kk.section) return {
        ...Gk,
        unban: !0
      };
      if ("gone" === kk.section) return Gk;
      const {
        player: Ck
      } = kk, Xk = "here" === kk.section, Sk = Vk(Ck), Tk = Xk && ek && null !== Ck.gamemode && Ck.can.gamemode;
      return {
        gamemode: Tk,
        roles: Sk,
        fixedRole: 0 !== Sk.length || "none" === Ck.role && !Tk ? null : Ck.role,
        kick: Xk && Ck.can.kick,
        ban: Ck.can.ban,
        unban: !1
      }
    }

    function dk(kk, ek) {
      return kk.here.filter((kk => kk.name !== ek && "none" === kk.role && kk.can.kick)).length
    }
  },
  43242: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => wk,
      f: () => ik
    });
    var Xk = Ck(62),
      Sk = Ck(4762),
      Tk = Ck(43022);

    function wk() {
      const kk = (0, Sk.i)("lobbyManage"),
        [ek, Ck] = (0, Xk.useReducer)((kk => kk + 1), 0),
        [wk] = (0, Xk.useState)((() => new Tk.b(Ck)));
      return (0, Xk.useEffect)((() => {
        const kk = wk.nextDeadline();
        if (null === kk) return;
        const ek = setTimeout((() => {
          wk.expire(Date.now()), Ck()
        }), Math.max(0, kk - Date.now()));
        return () => {
          clearTimeout(ek)
        }
      })), (0, Xk.useMemo)((() => null === kk ? null : {
        state: kk,
        send: (kk, ek, Xk) => {
          const Sk = wk.send(kk, ek, null !== Xk && void 0 !== Xk ? Xk : null);
          return Ck(), Sk
        },
        statusOf: kk => wk.statusOf(kk, Date.now()),
        showStatus: (kk, ek) => {
          wk.show(kk, ek)
        },
        isPending: kk => wk.isPending(kk)
      }), [kk, ek, wk])
    }

    function ik() {
      const [kk, ek] = (0, Xk.useState)(new Map);
      return {
        get: ek => kk.get(ek),
        hold: (0, Xk.useCallback)(((kk, Ck, Xk) => {
          ek((ek => new Map(ek).set(kk, Ck))), Xk.then((() => {
            ek((ek => {
              const Ck = new Map(ek);
              return Ck.delete(kk), Ck
            }))
          }))
        }), [])
      }
    }
  },
  39733: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => uk,
      g: () => Qk
    });
    var Xk = Ck(62),
      Sk = Ck(1874),
      Tk = Ck(1510),
      wk = Ck(2019),
      ik = Ck(7146),
      Gk = Ck(8741),
      Vk = Ck(1579),
      Yk = Ck(1618),
      dk = Ck(1402);

    function uk(kk) {
      let {
        loading: ek,
        schematics: Ck,
        onSchematicPicked: Xk,
        selectedSchematicIdList: Sk = [],
        disableAutoExport: Gk
      } = kk;
      const {
        t: Vk
      } = (0, Tk.D)();
      return (0, dk.jsxs)("div", {
        className: "SchematicList",
        children: [ek && (0, dk.jsx)(wk.b, {}), !ek && 0 === Ck.length && (0, dk.jsx)("div", {
          className: "NoSchematicsText",
          children: Vk("worldBuilder:noSavedSchematic")
        }), !ek && Ck.map((kk => (0, dk.jsx)(ik.g, {
          source: {
            type: "schematic",
            schematic: kk
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            Xk(kk)
          },
          isSelected: Sk.includes(kk.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: kk.isAutoExported && Gk,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, kk.schematicId)))]
      })
    }

    function Kk(kk) {
      let {
        ownedSchematics: ek,
        currentWorldSchematicId: Ck,
        onClose: Sk
      } = kk;
      const {
        t: wk
      } = (0, Tk.D)(), [ik, Kk] = (0, Xk.useState)(null);
      return (0, dk.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === ik && (0, dk.jsxs)(dk.Fragment, {
          children: [(0, dk.jsx)(Yk.c, {
            role: "heading",
            "aria-level": 1,
            children: wk("worldBuilder:schematicList")
          }), (0, dk.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, dk.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: wk("worldBuilder:clickSchematicForOptions")
            }), (0, dk.jsx)(Vk.e, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, dk.jsx)(uk, {
                loading: !1,
                schematics: ek,
                onSchematicPicked: kk => {
                  Kk(kk)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== ik && (0, dk.jsx)(Gk.h, {
          schematic: ik,
          inSourceWorld: ik.schematicId === Ck,
          onSchematicUpdate: kk => {
            Kk(kk)
          },
          onClose: () => {
            Kk(null), Sk()
          }
        })]
      })
    }

    function Qk(kk) {
      let {
        ownedSchematics: ek,
        currentWorldSchematicId: Ck,
        onClose: Xk
      } = kk;
      Sk.NotificationProvider.showCustomPopup({
        body: kk => (0, dk.jsx)(Kk, {
          ownedSchematics: ek,
          currentWorldSchematicId: Ck,
          onClose: kk
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Xk,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  39864: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => pk,
      f: () => Rk,
      h: () => lk,
      j: () => Qk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(62),
      wk = Ck(83),
      ik = Ck(1893),
      Gk = Ck(2007),
      Vk = Ck(1884),
      Yk = Ck(1596),
      dk = Ck(1510),
      uk = Ck(39870),
      Kk = Ck(1402);

    function Qk(kk) {
      const [ek, Ck] = (0, Tk.useState)((() => (0, uk.k)(kk)));
      return (0, Tk.useEffect)((() => (Ck((0, uk.k)(kk)), (0, uk.G)((() => {
        Ck((0, uk.k)(kk))
      })))), [kk]), ek
    }

    function Jk(kk, ek) {
      "function" === typeof kk ? kk(ek) : kk && (kk.current = ek)
    }

    function Pk(kk) {
      let {
        tutorial: ek,
        step: Ck,
        enabled: Xk = !0
      } = kk;
      const Sk = Qk(ek);
      return Xk && Sk === Ck
    }

    function xk(kk, ek) {
      const Ck = (0, uk.l)(kk),
        Xk = Ck.indexOf(ek);
      return !Ck.slice(Xk + 1).some((ek => (0, uk.r)(kk, ek)))
    }

    function ck(kk, ek, Ck, Xk) {
      let {
        tutorial: Sk,
        step: Tk,
        waitForClick: wk = !1,
        onPrevious: ik
      } = kk;
      const Gk = ek && (0, uk.q)(Sk, Tk),
        Vk = ek && !xk(Sk, Tk),
        dk = wk ? Xk : Ck;
      let Kk = null;
      Gk ? Kk = () => {
        null === ik || void 0 === ik || ik(), (0, uk.p)(Sk, Tk)
      } : Vk && (Kk = () => {
        (0, uk.h)(Sk)
      }), (0, Yk.n)("popup", null !== dk && void 0 !== dk ? dk : Ck, Kk, ek && null !== dk, null, Gk ? void 0 : "controller:menusSkipTutorial")
    }

    function Ak(kk) {
      let {
        tutorial: ek,
        step: Ck,
        text: Xk,
        waitForClick: Sk = !1,
        onPrevious: Tk
      } = kk;
      const {
        t: wk
      } = (0, dk.D)(), ik = xk(ek, Ck);
      return (0, Kk.jsxs)(Kk.Fragment, {
        children: [(0, Kk.jsx)("div", {
          className: "TutorialStepText",
          children: Xk
        }), (0, Kk.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, uk.q)(ek, Ck) && (0, Kk.jsx)(Gk.g, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Tk || void 0 === Tk || Tk(), (0, uk.p)(ek, Ck)
            },
            children: wk("tutorial:back")
          }), !Sk && (0, Kk.jsx)(Gk.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, uk.f)(Ck)
            },
            padDefaultFocus: !0,
            children: wk(ik ? "tutorial:done" : "tutorial:next")
          }), !ik && (0, Kk.jsx)(Gk.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, uk.h)(ek)
            },
            children: wk("tutorial:skip")
          })]
        })]
      })
    }
    const yk = 6;

    function Uk(kk) {
      let {
        rect: ek,
        margin: Ck
      } = kk;
      const Xk = Math.max(0, ek.top - Ck),
        Sk = ek.bottom + Ck,
        Tk = Math.max(0, ek.left - Ck),
        wk = ek.right + Ck;
      return (0, Kk.jsxs)(Kk.Fragment, {
        children: [(0, Kk.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: Xk
          }
        }), (0, Kk.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Sk,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Kk.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Xk,
            left: 0,
            width: Tk,
            height: Sk - Xk
          }
        }), (0, Kk.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Xk,
            left: wk,
            right: 0,
            height: Sk - Xk
          }
        })]
      })
    }

    function Rk(kk) {
      let {
        target: ek,
        placement: Ck,
        boxRef: Xk,
        className: Gk,
        spotlight: Yk = !0,
        spotlightMargin: dk = yk,
        children: uk
      } = kk;
      const {
        getArrowProps: Qk,
        getTooltipProps: Jk,
        setTooltipRef: Pk,
        setTriggerRef: xk,
        update: ck
      } = (0, ik.b)({
        placement: Ck,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, dk]
      });
      (0, Tk.useLayoutEffect)((() => {
        xk(ek)
      }), [ek, xk]);
      const Ak = function(kk, ek) {
        const [Ck, Xk] = (0, Tk.useState)(null);
        return (0, Tk.useEffect)((() => {
          if (!ek || !kk) return void Xk(null);
          let Ck = 0,
            Sk = null;
          const Tk = () => {
            const ek = kk.getBoundingClientRect();
            Sk && ek.left === Sk.left && ek.top === Sk.top && ek.width === Sk.width && ek.height === Sk.height || (Sk = ek, Xk(ek)), Ck = requestAnimationFrame(Tk)
          };
          return Tk(), () => {
            cancelAnimationFrame(Ck)
          }
        }), [kk, ek]), Ck
      }(ek, Yk);
      (0, Tk.useEffect)((() => {
        null === ck || void 0 === ck || ck()
      }), [Ak, ck]), (0, Tk.useEffect)((() => {
        if (Yk || !ek || !ck) return;
        const kk = new ResizeObserver((() => {
          ck()
        }));
        return kk.observe(ek), ek.parentElement && kk.observe(ek.parentElement), () => {
          kk.disconnect()
        }
      }), [ek, Yk, ck]), (0, Tk.useEffect)((() => {
        Yk && (null === ek || void 0 === ek || ek.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [ek, Yk]);
      const Rk = (0, Tk.useCallback)((kk => {
        Pk(kk), Xk && (Xk.current = kk)
      }), [Pk, Xk]);
      return (0, wk.createPortal)((0, Kk.jsxs)(Kk.Fragment, {
        children: [Ak && (0, Kk.jsx)(Uk, {
          rect: Ak,
          margin: dk
        }), (0, Kk.jsxs)("div", {
          ref: Rk,
          ...Jk({
            className: Sk()("tooltip-container SmallTextLight TutorialStep", Gk)
          }),
          children: [uk, (0, Kk.jsx)("div", {
            ...Qk({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Vk.n)())
    }
    const lk = (0, Tk.forwardRef)((function(kk, ek) {
      let {
        placement: Ck = "right",
        children: Xk,
        ...Sk
      } = kk;
      const wk = Pk(Sk),
        ik = (0, Tk.useRef)(null),
        Gk = (0, Tk.useRef)(null);
      ck(Sk, wk, ik, Gk);
      const [Vk, Yk] = (0, Tk.useState)(null), dk = Xk.ref, uk = (0, Tk.useCallback)((kk => {
        Gk.current = kk, Yk(kk), Jk(ek, kk), Jk(dk, kk)
      }), [ek, dk]);
      return (0, Kk.jsxs)(Kk.Fragment, {
        children: [(0, Tk.cloneElement)(Xk, {
          ref: uk
        }), wk && (0, Kk.jsx)(Rk, {
          target: Vk,
          placement: Ck,
          boxRef: ik,
          children: (0, Kk.jsx)(Ak, {
            ...Sk
          })
        })]
      })
    }));

    function pk(kk) {
      const ek = Pk(kk),
        Ck = (0, Tk.useRef)(null);
      return ck(kk, ek, Ck, null), ek ? (0, wk.createPortal)((0, Kk.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Kk.jsx)("div", {
          ref: Ck,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Kk.jsx)(Ak, {
            ...kk
          })
        })
      }), (0, Vk.n)()) : null
    }
  },
  43208: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => wk
    });
    var Xk = Ck(2794),
      Sk = Ck(2792),
      Tk = Ck(2756);

    function wk() {
      var kk, ek;
      const Ck = null === (kk = Sk.c.get("shopInfo")) || void 0 === kk || null === (ek = kk[Xk.o]) || void 0 === ek ? void 0 : ek.items[Xk.q];
      !Ck || Ck.hidden ? Tk.gameBridge.send("sendChatMessage", {
        Qw: "//export",
        channelName: null
      }) : Tk.gameBridge.send("buyShopItem", {
        categoryKey: Xk.o,
        itemKey: Xk.q,
        userInput: ""
      })
    }
  },
  39870: (kk, ek, Ck) => {
    Ck.d(ek, {
      B: () => hk,
      D: () => jk,
      G: () => Dk,
      b: () => Gk,
      f: () => ak,
      g: () => ik,
      h: () => Mk,
      k: () => fk,
      l: () => Rk,
      p: () => rk,
      q: () => bk,
      r: () => nk,
      u: () => Lk,
      y: () => zk
    });
    var Xk = Ck(34);
    const Sk = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Tk = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      wk = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      ik = Tk.filter((kk => "docsButton" !== kk)),
      Gk = wk.filter((kk => "aiHelperButton" !== kk)),
      Vk = "codeEditorTutorials",
      Yk = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      dk = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let uk = null,
      Kk = null;
    const Qk = new Set,
      Jk = new Set;
    let Pk = null;
    const xk = new Set,
      ck = new Set;

    function Ak() {
      ck.forEach((kk => {
        kk()
      }))
    }

    function yk() {
      if (!uk) {
        const kk = Xk.f.getItem(Vk);
        uk = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof kk && null !== kk ? kk : {}
        }
      }
      return uk
    }

    function Uk(kk) {
      const ek = yk();
      ek[kk] || (uk = {
        ...ek,
        [kk]: !0
      }, Xk.f.setItem(Vk, uk))
    }

    function Rk(kk) {
      return "docsOverview" === kk ? Tk : "aiHelperOverview" === kk ? wk : Kk ? Sk[Kk] : []
    }

    function lk(kk) {
      return ("worldCodeButton" !== kk || !yk().worldCodeIntroShown) && !xk.has(kk)
    }

    function pk(kk) {
      var ek;
      return (null === (ek = Pk) || void 0 === ek ? void 0 : ek.name) === kk ? Pk.stepsDone : Qk
    }

    function nk(kk, ek) {
      if (! function(kk) {
          return Pk ? Pk.name === kk : "welcome" === kk
        }(kk) || !lk(ek) || pk(kk).has(ek)) return !1;
      if (Pk) return !0;
      const Ck = Yk[ek];
      return Ck ? !yk()[Ck] || Jk.has(ek) : !yk()[dk[kk]]
    }

    function fk(kk) {
      var ek;
      return null !== (ek = Rk(kk).find((ek => nk(kk, ek)))) && void 0 !== ek ? ek : null
    }

    function Zk(kk) {
      var ek;
      Uk(dk[kk]), (null === (ek = Pk) || void 0 === ek ? void 0 : ek.name) === kk && (Pk = null)
    }

    function ak(kk) {
      const ek = (Pk ? [Pk.name] : ["welcome", "docsOverview"]).find((ek => fk(ek) === kk));
      if (!ek) return;
      pk(ek).add(kk);
      const Ck = Yk[kk];
      Ck && (Uk(Ck), Pk || Jk.add(kk)), null === fk(ek) && Zk(ek), Ak()
    }

    function qk(kk, ek) {
      const Ck = Rk(kk),
        Xk = pk(kk);
      for (let Sk = Ck.indexOf(ek) - 1; Sk >= 0; Sk--)
        if (Xk.has(Ck[Sk]) && lk(Ck[Sk])) return Ck[Sk];
      return null
    }

    function bk(kk, ek) {
      return null !== qk(kk, ek)
    }

    function rk(kk, ek) {
      const Ck = qk(kk, ek);
      Ck && (pk(kk).delete(Ck), Ak())
    }

    function Mk(kk) {
      Zk(kk), "welcome" === kk && Rk("welcome").forEach((kk => {
        const ek = Yk[kk];
        ek && Uk(ek)
      })), Ak()
    }

    function jk(kk) {
      Pk = {
        name: kk,
        stepsDone: new Set
      }, Ak()
    }

    function Lk() {
      (Pk || 0 !== Qk.size || 0 !== Jk.size) && (Pk = null, Qk.clear(), Jk.clear(), Ak())
    }

    function zk(kk, ek) {
      const Ck = ek ? kk : Kk === kk ? null : Kk;
      Ck !== Kk && (Kk = Ck, Ak())
    }

    function hk(kk, ek) {
      xk.has(kk) === ek && (ek ? xk.delete(kk) : xk.add(kk), Ak())
    }

    function Dk(kk) {
      return ck.add(kk), () => {
        ck.delete(kk)
      }
    }
  },
  42396: (kk, ek, Ck) => {
    Ck.d(ek, {
      C: () => xk,
      F: () => ck,
      H: () => Uk,
      e: () => Sk,
      g: () => Qk,
      i: () => wk,
      j: () => Jk,
      n: () => yk,
      p: () => uk,
      r: () => Rk,
      s: () => Tk,
      u: () => Yk,
      v: () => dk,
      z: () => Ak
    });
    var Xk = Ck(2713);
    const Sk = [{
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

    function Tk(kk) {
      return (0, Xk.l)(kk.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function wk(kk, ek) {
      const {
        numLines: Ck,
        charsPerLine: Xk
      } = Sk[ek];
      return pk(kk, Ck, Xk, !1)
    }
    const ik = 7 / 8,
      Gk = .25,
      Vk = 8;

    function Yk(kk, ek) {
      return {
        width: Math.min(kk, Vk) - 2 * Gk,
        height: Math.min(ek, Vk) - 2 * Gk
      }
    }

    function dk(kk, ek, Ck) {
      const Xk = Yk(kk, ek),
        {
          numLines: Tk,
          charsPerLine: wk
        } = Sk[Ck];
      return {
        numLines: Math.max(1, Math.floor(Tk / ik * Xk.height)),
        charsPerLine: Math.max(1, Math.floor(wk * Xk.width))
      }
    }

    function uk(kk, ek, Ck, Xk) {
      const {
        numLines: Sk,
        charsPerLine: Tk
      } = dk(Ck, Xk, ek);
      return pk(kk, Sk, Tk, !1)
    }
    const Kk = Math.max(...Sk.map(((kk, ek) => {
        const {
          numLines: Ck,
          charsPerLine: Xk
        } = dk(Vk, Vk, ek);
        return Ck * (3 * Xk + 1)
      }))),
      Qk = (Math.max(17e3, Kk + 1e3), 32e3);

    function Jk(kk) {
      return kk.slice(0, Qk)
    }
    const Pk = 512e3,
      xk = 64,
      ck = Pk;

    function Ak(kk) {
      const ek = Math.max(0, ck - kk);
      return Math.min(Pk, ek)
    }

    function yk(kk, ek) {
      return kk.slice(0, Ak(ek))
    }
    const Uk = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      Aw: {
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

    function Rk(kk, ek) {
      const {
        numLines: Ck,
        charsPerLine: Xk
      } = Uk[ek];
      return pk(kk, Ck, Xk, !1)
    }

    function lk(kk, ek) {
      var Ck;
      return (null !== (Ck = kk.codePointAt(ek)) && void 0 !== Ck ? Ck : 0) > 65535
    }

    function pk(kk, ek, Ck, Xk, Sk) {
      (Sk || Xk) && (kk = kk.slice(0, null !== Sk && void 0 !== Sk ? Sk : ek * Ck));
      const Tk = kk.split("\n");
      if (Tk.length > ek && Tk.splice(ek, Tk.length - ek), !Xk)
        for (let wk = 0; wk < Tk.length; wk++) {
          const kk = Tk[wk];
          if (kk.length > Ck) {
            const Xk = Ck > 1 && lk(kk, Ck - 1) ? Ck - 1 : Ck;
            Tk[wk] = kk.substring(0, Xk), Tk.length < ek && Tk.splice(wk + 1, 0, kk.substring(Xk))
          }
        }
      return Tk.join("\n")
    }
  },
  43284: (kk, ek, Ck) => {
    function Xk(kk, ek) {
      return null === kk || null === ek ? kk === ek : kk[0] === ek[0] && kk[1] === ek[1] && kk[2] === ek[2]
    }

    function Sk(kk) {
      return [kk[0] + .5, kk[1] + .5, kk[2] + .5]
    }
    Ck.d(ek, {
      e: () => Sk,
      i: () => Xk
    })
  },
  43216: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Gk,
      f: () => ik
    });
    const Xk = {
        files: {
          "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
          "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
        },
        dependencies: [],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  debugLog: () => debugLog\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:debugLog.ts\nfunction debugLog(message) {\n  console.log(`[debug] ${message}`);\n}\n\n// world-code-plugin:index.ts\nonPlayerJoin = (player) => {\n  api.log(`Player ${player} joined - Love from Debug Plugin!`);\n};\n',
        types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
      },
      Sk = {
        files: {
          "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\n\nexport type DialogueOpts = {\n\t/** Shown above the line, such as a name. */\n\tspeakerName?: string | CustomTextStyling\n\t/** A preset such as "regular" or "gruff", or every synth parameter. Omit for a silent line. */\n\tvoice?: SpeechVoice\n\t/** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n\tdurationMs?: number\n}\n\nconst hideTimeouts: Record<PlayerId, TimeoutId> = {}\n\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item\'s icon inline\n * @param opts - The speaker\'s name, the voice that reads it out, and how long it stays up\n */\nexport function sayDialogue(playerId: PlayerId, text: DialogueText, opts: DialogueOpts = {}) {\n\tif (hideTimeouts[playerId] !== undefined) {\n\t\tclearTimeout(hideTimeouts[playerId])\n\t\t// Cleared first, so a line said again replays rather than matching the value already set\n\t\tapi.setClientOption(playerId, "dialogue", null)\n\t}\n\tapi.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice })\n\thideTimeouts[playerId] = setTimeout(\n\t\t() => {\n\t\t\tclearDialogue(playerId)\n\t\t},\n\t\topts.durationMs ?? DEFAULT_DURATION_MS,\n\t\tplayerId,\n\t)\n}\n\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\nexport function clearDialogue(playerId: PlayerId) {\n\tif (hideTimeouts[playerId] === undefined) {\n\t\treturn\n\t}\n\tclearTimeout(hideTimeouts[playerId])\n\tdelete hideTimeouts[playerId]\n\tapi.setClientOption(playerId, "dialogue", null)\n}\n\nonPlayerLeave = (playerId: PlayerId) => {\n\tdelete hideTimeouts[playerId]\n}\n'
        },
        dependencies: ["helpers"],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  clearDialogue: () => clearDialogue,\n  sayDialogue: () => sayDialogue\n});\nmodule.exports = __toCommonJS(index_exports);\nvar import_helpers = require("@plugins/helpers");\nvar DEFAULT_DURATION_MS = 6e3;\nvar hideTimeouts = {};\nfunction sayDialogue(playerId, text, opts = {}) {\n  if (hideTimeouts[playerId] !== void 0) {\n    (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n    api.setClientOption(playerId, "dialogue", null);\n  }\n  api.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice });\n  hideTimeouts[playerId] = (0, import_helpers.setTimeout)(\n    () => {\n      clearDialogue(playerId);\n    },\n    opts.durationMs ?? DEFAULT_DURATION_MS,\n    playerId\n  );\n}\nfunction clearDialogue(playerId) {\n  if (hideTimeouts[playerId] === void 0) {\n    return;\n  }\n  (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n  delete hideTimeouts[playerId];\n  api.setClientOption(playerId, "dialogue", null);\n}\nonPlayerLeave = (playerId) => {\n  delete hideTimeouts[playerId];\n};\n',
        types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every synth parameter. Omit for a silent line. */\n    voice?: SpeechVoice;\n    /** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n    durationMs?: number;\n};\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item's icon inline\n * @param opts - The speaker's name, the voice that reads it out, and how long it stays up\n */\ndeclare function sayDialogue(playerId: PlayerId, text: DialogueText, opts?: DialogueOpts): void;\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\ndeclare function clearDialogue(playerId: PlayerId): void;\n\nexport { clearDialogue, sayDialogue };\nexport type { DialogueOpts };\n"
      },
      Tk = {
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
      ik = {
        debug: {
          name: "debug",
          specifier: "@plugins/debug",
          sourceVfsPath: "/node_modules/@plugins/debug/index.ts",
          typesVfsPath: "/node_modules/@plugins/debug/index.d.ts",
          files: Xk.files,
          dependencies: Xk.dependencies,
          bundledSource: Xk.bundledSource,
          types: Xk.types
        },
        dialogue: {
          name: "dialogue",
          specifier: "@plugins/dialogue",
          sourceVfsPath: "/node_modules/@plugins/dialogue/index.ts",
          typesVfsPath: "/node_modules/@plugins/dialogue/index.d.ts",
          files: Sk.files,
          dependencies: Sk.dependencies,
          bundledSource: Sk.bundledSource,
          types: Sk.types
        },
        helpers: {
          name: "helpers",
          specifier: "@plugins/helpers",
          sourceVfsPath: "/node_modules/@plugins/helpers/index.ts",
          typesVfsPath: "/node_modules/@plugins/helpers/index.d.ts",
          files: Tk.files,
          dependencies: Tk.dependencies,
          bundledSource: Tk.bundledSource,
          types: Tk.types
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

    function Gk(kk) {
      const ek = [],
        Ck = new Set,
        Xk = kk => {
          if (Ck.has(kk)) return;
          const Sk = ik[kk];
          if (Sk) {
            Ck.add(kk);
            for (const kk of Sk.dependencies) Xk(kk);
            ek.push(kk)
          }
        };
      for (const Sk of kk) Xk(Sk);
      return ek
    }
  },
  43222: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Gk,
      e: () => ik,
      i: () => wk,
      j: () => Tk,
      k: () => Vk,
      m: () => Yk,
      q: () => Qk,
      r: () => Kk,
      u: () => uk
    });
    var Xk = Ck(758);
    const Sk = ["quickjs", "ses"];

    function Tk(kk) {
      return Sk.includes(kk)
    }

    function wk(kk) {
      return kk === Xk.e || kk === Xk.h
    }

    function ik(kk, ek) {
      return kk === Xk.e && ek === Xk.h || kk === Xk.h && ek === Xk.e
    }

    function Gk(kk) {
      const ek = Xk.h in kk,
        Ck = Xk.e in kk;
      return ek && Ck ? null : ek ? Xk.h : Ck ? Xk.e : null
    }

    function Vk(kk, ek, Ck) {
      const Xk = `${ek}/`;
      return kk.filter((kk => kk.startsWith(Xk))).map((kk => [kk, `${Ck}/${kk.slice(Xk.length)}`]))
    }

    function Yk(kk, ek) {
      let Ck = 0;
      for (const [Xk, Sk] of Object.entries(kk)) Xk !== ek && (Ck += Sk.length);
      return Ck
    }
    const dk = "@plugins/";

    function uk(kk) {
      return `${dk}${kk}`
    }

    function Kk(kk, ek) {
      return `/node_modules/@plugins/${kk}/${ek}`
    }

    function Qk(kk) {
      if (!kk.startsWith(dk)) return null;
      const ek = kk.slice(dk.length);
      return function(kk) {
        return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(kk)
      }(ek) ? ek : null
    }
  },
  43229: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => ik,
      h: () => Sk,
      l: () => wk,
      m: () => Gk,
      n: () => Tk
    });
    var Xk = Ck(4758);
    const Sk = 5,
      Tk = "[SCHEMATIC]",
      wk = 1024e4;

    function ik(kk) {
      return kk.endsWith(".bloxdschem") && (0, Xk.q)(kk.slice(0, -11) + ".ts") && kk.length <= 64
    }

    function Gk(kk) {
      return Object.fromEntries(Object.keys(kk).map((kk => [kk, Tk])))
    }
  },
  43031: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);