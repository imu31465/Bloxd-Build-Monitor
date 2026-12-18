export const id = 265;
export const ids = [265];
export const modules = {
  41825: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Ke
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(5618),
      te = Ne(29),
      le = Ne(3169),
      se = Ne(5402),
      Qe = Ne(2699),
      xe = Ne(23),
      Re = Ne(2610),
      Le = Ne(41834),
      me = Ne(4045),
      he = Ne(5535),
      ue = Ne(4947),
      He = Ne(4932),
      Xe = Ne(4930),
      de = Ne(6639),
      Ve = Ne(41836),
      Fe = Ne(3149),
      Se = Ne(2705),
      Ze = (Ne(41852), Ne(1411));

    function je(ee) {
      for (let Ne = ee.length - 1; Ne >= 0; Ne--) {
        const Me = "string" === typeof(Pe = ee[Ne]) ? Pe : "str" in Pe && "string" === typeof Pe.str ? Pe.str : "";
        if ("" !== Me.trim()) return Me
      }
      var Pe;
      return ""
    }

    function Ke(ee) {
      let {
        messages: Pe,
        reportedPlayers: Ne
      } = ee;
      return (0, Ze.jsx)(Ze.Fragment, {
        children: Pe.map((ee => (0, Ze.jsx)(ze, {
          message: ee,
          reportedPlayers: Ne
        }, ee.clientChatMsgId)))
      })
    }
    const ze = (0, Me.memo)((function(ee) {
      var Pe;
      let {
        message: Ne,
        reportedPlayers: qe
      } = ee;
      const Ke = (0, Me.useRef)(null),
        [ze] = (0, Me.useState)(Fe.k),
        {
          author: We
        } = Ne,
        ke = null === We || void 0 === We ? void 0 : We.id,
        De = null !== (Pe = null === We || void 0 === We ? void 0 : We.name) && void 0 !== Pe ? Pe : void 0,
        Je = (0, Qe.c)(De),
        ve = null !== We && void 0 !== We && We.profileEffect ? me.e[We.profileEffect] : void 0,
        pe = null !== We && !We.local,
        {
          worldCodeLineId: Ae
        } = Ne,
        ne = (0, Se.i)("hiddenPlayerNames", (ee => (0, he.k)(pe, De, ee))),
        Ue = null === Ne.serverChatMsgId || null === We ? null : {
          text: je(Ne.content),
          hiddenFromReplay: Ne.hiddenFromReplay,
          serverChatMsgId: Ne.serverChatMsgId,
          authorId: We.id
        },
        we = (0, se.h)(pe && null !== De && void 0 !== De ? De : null),
        Ee = (0, Xe.f)(Ke);
      (0, Me.useEffect)((() => () => {
        Xe.c.closeIfOwner(Ke)
      }), []);
      const Te = null !== We && null !== Ae,
        oe = [];
      pe && null !== Ue && !qe.includes(ke) && oe.push({
        icon: "flag",
        text: Te ? "general:reportPlayer" : "general:report",
        onClick: () => {
          te.l.Dx("OpenReportMenu", {
            playerEId: ke,
            playerName: De,
            Rt: Ue,
            serverChatMsgId: Ue.serverChatMsgId
          })
        }
      }), null !== Ae && oe.push({
        icon: "flag",
        text: Te ? "general:reportGameMessage" : "general:report",
        onClick: () => {
          te.l.Dx("OpenReportMenu", {
            playerEId: null,
            playerName: void 0,
            Rt: {
              text: (0, Ye.c)(Ne.content),
              hiddenFromReplay: Ne.hiddenFromReplay
            },
            serverChatMsgId: Ae
          })
        }
      });
      const ge = pe && void 0 !== De ? (0, de.e)(we, De, Ue) : [];
      return (0, Ze.jsxs)("div", {
        ref: Ke,
        className: ye()("MessageWrapper", {
          ChatMsgSelectWrapper: ke,
          Still: ze
        }),
        "data-replay-hidden": Ne.hiddenFromReplay ? "" : void 0,
        onContextMenu: ne ? ee => {
          (0, ue.g)(Ke, ee, {
            ...(0, he.i)(ke, De),
            showLocation: !1,
            status: null,
            extraActions: oe,
            moderationActions: (0, Ve.e)(De),
            friendRequestSource: "chat"
          }, xe.d.get("isTouchScreen"))
        } : void 0,
        onPointerDown: ne ? ee => {
          (0, He.b)(ee, (() => (0, he.i)(ke, De).playerSocialPreview))
        } : void 0,
        children: [ve && (0, Ze.jsx)(ve, {
          className: "ChatMessageBackground",
          simple: !0
        }), (pe || null !== Ae) && !Ee && (0, Ze.jsx)(Le.b, {
          className: "ChatFloatingActions",
          triggerElementRef: Ke,
          options: [...oe.map((ee => {
            let {
              icon: Pe,
              text: Ne,
              onClick: Me
            } = ee;
            return {
              icon: Pe,
              text: Ne,
              onPointerDown: Me
            }
          })), ...ge, {
            icon: "user-plus",
            text: "socialBar:sendFriendRequest",
            onPointerDown: ee => {
              (0, le.n)(De, "chat")
            },
            analyticsClick: {
              id: "social.add_friend",
              value: "chat"
            },
            show: ne && "blocked" !== we
          }]
        }), (0, Ze.jsx)(Re.b, {
          text: Ne.content,
          friendBadgeFor: Je ? De : void 0
        }, Ne.clientChatMsgId)]
      }, Ne.clientChatMsgId)
    }))
  },
  42155: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      CodeEditor: () => Yq
    });
    var Me = Ne(64),
      qe = Ne(29),
      ye = Ne(1966),
      Ye = Ne(449),
      te = Ne(2640),
      le = Ne(42160),
      se = Ne(42185),
      Qe = Ne(2705),
      xe = Ne(3472),
      Re = Ne(1464),
      Le = Ne(1623),
      me = Ne(7031),
      he = Ne(4262),
      ue = Ne(1974),
      He = Ne(99),
      Xe = Ne(2617),
      de = Ne(1982),
      Ve = Ne(1373),
      Fe = Ne.n(Ve),
      Se = Ne(1535),
      Ze = Ne(437),
      je = Ne(792),
      Ke = Ne(4256),
      ze = Ne(42204),
      We = Ne(767),
      ke = Ne(41276),
      De = Ne(459),
      Je = Ne(1874),
      ve = Ne(1838),
      pe = Ne(1834),
      Ae = Ne(4205),
      ne = Ne(1411);

    function Ue(ee) {
      let {
        peers: Pe
      } = ee;
      const [Ne, qe] = (0, Me.useState)(null), ye = (0, Qe.m)("players"), Ye = (0, Me.useRef)(Pe);
      Pe.length > 0 && (Ye.current = Pe);
      const te = Ye.current;
      return 0 === te.length ? null : (0, ne.jsx)("div", {
        className: "CodeEditorPresence",
        children: te.map((ee => {
          var Pe, Me;
          const Ye = null !== (Pe = null === (Me = ye.byId[ee.playerId]) || void 0 === Me ? void 0 : Me.cosmetics) && void 0 !== Pe ? Pe : {};
          return (0, ne.jsxs)("div", {
            className: Fe()("PresenceIcon", {
              Viewer: !ee.isEditor
            }),
            style: {
              backgroundColor: ee.colour
            },
            onMouseEnter: () => {
              qe(ee.playerId)
            },
            onMouseLeave: () => {
              qe(null)
            },
            children: [(0, ne.jsx)(Ae.e, {
              cosmetics: Ye
            }), Ne === ee.playerId && (0, ne.jsx)("div", {
              className: "PresenceTooltip",
              style: {
                backgroundColor: ee.colour
              },
              children: ee.playerName
            })]
          }, ee.playerId)
        }))
      })
    }
    var we = Ne(1133),
      Ee = Ne(42191),
      Te = Ne(41834),
      oe = Ne(42209);

    function ge(ee) {
      const Pe = ee.split("/"),
        Ne = [];
      for (let Me = 1; Me < Pe.length; Me++) Ne.push(Pe.slice(0, Me).join("/"));
      return Ne
    }

    function Ge(ee) {
      return ee.slice(ee.lastIndexOf("/") + 1)
    }
    var re = Ne(42197);
    const Be = (0, Me.memo)((function(ee) {
      var Pe;
      let {
        files: Ne,
        activePath: qe,
        canEdit: ye,
        directoryLinked: Ye,
        pluginNames: te,
        activePluginName: le,
        activePluginFile: se,
        onSelect: Qe,
        onSelectPlugin: xe,
        onCreate: Re,
        onRename: Le,
        onRenameFolder: me,
        onDelete: he,
        onToggleDirectorySync: He,
        schematics: Xe,
        onManageSchematic: de
      } = ee;
      const {
        t: Ve
      } = (0, Se.D)(), Fe = null !== (Pe = (0, ze.e)(Ne)) && void 0 !== Pe ? Pe : je.c, Ze = Object.keys(Ne), [We, De] = (0, Me.useState)((() => new Set)), ve = function(ee, Pe, Ne) {
        const Me = {
          folders: new Map,
          files: []
        };
        for (const Ye of ee) {
          if (Ye === Pe) continue;
          let ee = Me;
          for (const Pe of ge(Ye)) {
            let Ne = ee.folders.get(Pe);
            Ne || (Ne = {
              folders: new Map,
              files: []
            }, ee.folders.set(Pe, Ne)), ee = Ne
          }
          ee.files.push(Ye)
        }
        const qe = [];
        ee.includes(Pe) && qe.push({
          kind: "file",
          path: Pe,
          name: Ge(Pe),
          depth: 0
        });
        const ye = (ee, Pe) => {
          const Me = [...ee.folders.entries()].sort(((ee, Pe) => {
            let [Ne] = ee, [Me] = Pe;
            return Ne.localeCompare(Me)
          }));
          for (const [Ye, te] of Me) {
            const ee = Ne.has(Ye);
            qe.push({
              kind: "folder",
              path: Ye,
              name: Ge(Ye),
              depth: Pe,
              collapsed: ee
            }), ee || ye(te, Pe + 1)
          }
          ee.files.sort(((ee, Pe) => ee.localeCompare(Pe)));
          for (const Ne of ee.files) qe.push({
            kind: "file",
            path: Ne,
            name: Ge(Ne),
            depth: Pe
          })
        };
        return ye(Me, 0), qe
      }(Ze, Fe, We);
      (0, Me.useEffect)((() => {
        De((ee => {
          const Pe = new Set(ee);
          let Ne = !1;
          for (const Me of ge(qe)) Ne = Pe.delete(Me) || Ne;
          return Ne ? Pe : ee
        }))
      }), [qe]);
      const Ae = Ze.length >= ke.E,
        Ue = (ee, Pe) => {
          if (ee.length > Ke.w) return `Path must be at most ${Ke.w} characters`;
          if (!(0, Ke.t)(ee)) return "Use a relative .js, .ts, or .d.ts path, e.g. lib/util.js";
          if ("index.d.ts" === ee) return "index.d.ts cannot be the world-code entry";
          const Me = !!Pe && (0, ze.f)(Pe, ee);
          if (Pe && (0, ze.g)(Pe) && !Me) return `Cannot rename ${Pe} (only swapping ${je.c} and ${je.g} is allowed)`;
          if (ee in Ne) return "A file with that path already exists";
          if ((0, ze.g)(ee) && !Me) {
            if ((ee === je.c ? je.g : je.c) in Ne) return `World code cannot have both ${je.c} and ${je.g}`
          }
          return null
        },
        we = ee => {
          pe.NotificationProvider.showInputPopup({
            title: "codeEditor:newFile",
            subtitle: "codeEditor:newFilePathHint",
            placeholderText: "lib/util.js",
            initialValue: void 0 === ee ? void 0 : `${ee}/`,
            submitText: "general:create",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${re.c}`,
            validate: ee => Ue(ee)
          }).getResult().then((ee => {
            "notificationTornDown" !== ee && null !== ee && "submit" === ee.type && Re(ee.value)
          }))
        },
        Te = ee => {
          pe.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFile",
            subtitle: "codeEditor:newFilePathHint",
            initialValue: ee,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${re.c}`,
            validate: Pe => Pe === ee ? "That is already the file's path" : Ue(Pe, ee)
          }).getResult().then((Pe => {
            "notificationTornDown" !== Pe && null !== Pe && "submit" === Pe.type && Le(ee, Pe.value)
          }))
        },
        Be = ee => {
          const Pe = ee => ee.replace(/\/+$/, "");
          pe.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFolder",
            subtitle: "codeEditor:renameFolderHint",
            initialValue: ee,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${re.c}`,
            validate: Ne => {
              const Me = Pe(Ne);
              if (Me === ee) return "That is already the folder's path";
              for (const [Pe, qe] of(0, ze.m)(Ze, ee, Me)) {
                const ee = Ue(qe, Pe);
                if (null !== ee) return ee
              }
              return null
            }
          }).getResult().then((Ne => {
            "notificationTornDown" !== Ne && null !== Ne && "submit" === Ne.type && me(ee, Pe(Ne.value))
          }))
        },
        Ce = ee => {
          pe.NotificationProvider.showPromptPopup({
            title: "codeEditor:deleteFile",
            subtitle: "codeEditor:deleteFileConfirm",
            textOpts: {
              subtitle: {
                path: ee
              }
            },
            confirmText: "general:delete",
            tone: "destructive",
            cancelText: "general:cancel",
            middleScreenPopupContainerClassName: re.c
          }).getResult().then((Pe => {
            !0 === Pe && he(ee)
          }))
        };
      return (0, ne.jsxs)("div", {
        className: "CodeEditorFileTree",
        children: [(0, ne.jsxs)("div", {
          className: "FileTreeHeader",
          children: [(0, ne.jsx)("span", {
            children: "Files"
          }), ye && !Ae && (0, ne.jsx)(ue.r, {
            className: "FileTreeHeaderButton",
            onClick: () => {
              we()
            },
            children: (0, ne.jsx)(Je.b, {
              name: "plus"
            })
          })]
        }), (0, ne.jsxs)("div", {
          className: "FileTreeList",
          children: [ve.map((ee => {
            const Pe = ee.path;
            if ("folder" === ee.kind) return (0, ne.jsx)(Ie, {
              path: Pe,
              name: ee.name,
              depth: ee.depth,
              collapsed: ee.collapsed,
              onToggle: () => {
                var ee;
                ee = Pe, De((Pe => {
                  const Ne = new Set(Pe);
                  return Ne.delete(ee) || Ne.add(ee), Ne
                }))
              },
              canCreate: ye && !Ae,
              canRename: ye,
              onCreate: we,
              onRename: Be
            }, `folder:${Pe}`);
            const Me = (0, ze.g)(Pe),
              Ye = je.c in Ne && je.g in Ne,
              te = !Me || Ye,
              se = null === le && Pe === qe;
            return (0, ne.jsx)(Oe, {
              path: Pe,
              label: ee.name,
              depth: ee.depth,
              isActive: se,
              canRename: ye,
              onSelect: Qe,
              onRename: Te,
              onDelete: Ce,
              canDelete: te && ye
            }, Pe)
          })), (0, ne.jsxs)("div", {
            className: "FileTreeHeader Secondary",
            children: [(0, ne.jsxs)("span", {
              children: ["Schematics (", Object.keys(Xe).length, "/", oe.e, ")"]
            }), ye && (0, ne.jsx)(ue.r, {
              className: "FileTreeHeaderButton",
              disabled: Object.keys(Xe).length >= oe.e,
              onClick: () => {
                de("")
              },
              children: (0, ne.jsx)(Je.b, {
                name: "plus"
              })
            })]
          }), Object.keys(Xe).sort().map((ee => (0, ne.jsx)(Oe, {
            path: ee,
            isActive: !1,
            canRename: !1,
            canDelete: !1,
            onSelect: de
          }, ee))), te.length > 0 && (0, ne.jsxs)(ne.Fragment, {
            children: [(0, ne.jsx)("div", {
              className: "FileTreeHeader Secondary",
              children: (0, ne.jsx)("span", {
                children: "Plugins"
              })
            }), te.map((ee => {
              var Pe;
              const Ne = Ee.f[ee],
                Me = Object.keys(null !== (Pe = null === Ne || void 0 === Ne ? void 0 : Ne.files) && void 0 !== Pe ? Pe : {
                  "index.ts": ""
                }).sort(((ee, Pe) => "index.ts" === ee ? -1 : "index.ts" === Pe ? 1 : ee.localeCompare(Pe)));
              return (0, ne.jsxs)("div", {
                children: [(0, ne.jsx)("div", {
                  className: "FileTreePluginName",
                  children: (0, ze.v)(ee)
                }), Me.map((Pe => (0, ne.jsx)(Oe, {
                  path: Pe,
                  nested: !0,
                  isActive: le === ee && se === Pe,
                  canRename: !1,
                  onSelect: () => {
                    xe(ee, Pe)
                  },
                  canDelete: !1
                }, Pe)))]
              }, ee)
            }))]
          })]
        }), (0, ne.jsx)("div", {
          className: "FileTreeFooter",
          children: (0, ne.jsx)(ue.e, {
            className: "FileTreeFooterButton",
            onClick: He,
            children: Ve(Ye ? "codeEditor:directorySyncUnlink" : "codeEditor:directorySyncLink")
          })
        })]
      })
    }));

    function Ce(ee) {
      return ee > 0 ? {
        className: "Indented",
        style: {
          "--tree-depth": ee
        }
      } : {
        className: void 0,
        style: void 0
      }
    }

    function fe(ee) {
      let {
        depth: Pe
      } = ee;
      return (0, ne.jsx)(ne.Fragment, {
        children: Array.from({
          length: Pe
        }, ((ee, Pe) => (0, ne.jsx)("span", {
          className: "FileTreeIndentGuide",
          style: {
            "--guide-level": Pe
          }
        }, Pe)))
      })
    }

    function Ie(ee) {
      let {
        path: Pe,
        name: Ne,
        depth: Me,
        collapsed: qe,
        onToggle: ye,
        canCreate: Ye,
        canRename: te,
        onCreate: le,
        onRename: se
      } = ee;
      const Qe = [];
      Ye && Qe.push({
        icon: "plus",
        text: "codeEditor:newFile",
        onPointerDown: () => {
          le(Pe)
        }
      }), te && Qe.push({
        icon: "pen",
        text: "codeEditor:renameFolder",
        onPointerDown: () => {
          se(Pe)
        }
      });
      const xe = Ce(Me);
      return (0, ne.jsxs)("div", {
        className: Fe()("FileTreeItem FileTreeFolder", xe.className),
        style: xe.style,
        children: [(0, ne.jsx)(fe, {
          depth: Me
        }), (0, ne.jsxs)("button", {
          type: "button",
          className: "FileTreeItemName",
          "aria-expanded": !qe,
          onClick: ye,
          children: [(0, ne.jsx)(Je.b, {
            className: "FileTreeFolderCaret",
            name: qe ? "caret-right" : "caret-down"
          }), (0, ne.jsx)(Je.b, {
            className: "FileTreeFolderIcon",
            name: qe ? "folder" : "folder-open"
          }), Ne]
        }), (0, ne.jsx)(ie, {
          path: Pe,
          actions: Qe
        })]
      })
    }

    function ie(ee) {
      let {
        path: Pe,
        actions: Ne
      } = ee;
      const qe = (0, Me.useRef)(null);
      return 0 === Ne.length ? null : (0, ne.jsxs)("div", {
        ref: qe,
        className: "FileTreeItemActions",
        children: [(0, ne.jsx)("button", {
          type: "button",
          className: "FileTreeActionMenuButton",
          "aria-label": `Actions for ${Pe}`,
          children: (0, ne.jsx)(Je.b, {
            name: "ellipsis"
          })
        }), (0, ne.jsx)(Te.b, {
          triggerElementRef: qe,
          options: Ne
        })]
      })
    }

    function Oe(ee) {
      let {
        path: Pe,
        label: Ne = Pe,
        depth: Me = 0,
        isActive: qe,
        canRename: ye,
        onSelect: Ye,
        onRename: te,
        onDelete: le,
        canDelete: se,
        nested: Qe
      } = ee;
      const xe = [];
      ye && te && xe.push({
        icon: "pen",
        text: "codeEditor:rename",
        onPointerDown: () => {
          te(Pe)
        }
      }), se && le && xe.push({
        icon: "xmark",
        text: "general:delete",
        onPointerDown: () => {
          le(Pe)
        }
      });
      const Re = Ce(Me);
      return (0, ne.jsxs)("div", {
        className: Fe()("FileTreeItem", Re.className, {
          Active: qe,
          Nested: Qe
        }),
        style: Re.style,
        children: [(0, ne.jsx)(fe, {
          depth: Me
        }), (0, ne.jsx)("button", {
          type: "button",
          className: "FileTreeItemName",
          title: Ne === Pe ? void 0 : Pe,
          onClick: () => {
            Ye(Pe)
          },
          children: Ne
        }), (0, ne.jsx)(ie, {
          path: Pe,
          actions: xe
        })]
      })
    }
    async function ce(ee) {
      const Pe = (0, ze.e)(ee);
      if (!Pe || "" === ee[Pe].trim()) return [];
      const {
        collectImportedWorldCodePluginNames: Me
      } = await Promise.all([Ne.e(373), Ne.e(374)]).then((() => Ne(55434)));
      return (0, Ee.d)(Me(ee))
    }
    var ae = Ne(42218),
      be = Ne(755),
      eP = Ne(1658);

    function PP(ee, Pe) {
      const Ne = Object.keys(ee),
        Me = Object.keys(Pe);
      if (Ne.length !== Me.length) return !1;
      for (const qe of Ne)
        if (!(qe in Pe) || ee[qe] !== Pe[qe]) return !1;
      return !0
    }

    function NP(ee, Pe) {
      const Ne = [],
        Me = [],
        qe = [];
      for (const ye of Object.keys(Pe)) ye in ee ? ee[ye] !== Pe[ye] && qe.push(ye) : Ne.push(ye);
      for (const ye of Object.keys(ee)) ye in Pe || Me.push(ye);
      return Ne.sort(), Me.sort(), qe.sort(), {
        creates: Ne,
        deletes: Me,
        updates: qe
      }
    }

    function MP(ee, Pe) {
      var Ne;
      const Me = {
          ...ee
        },
        qe = (0, ze.e)(Pe),
        ye = (0, ze.e)(Me);
      if (je.c in Me && je.g in Me) {
        const ee = null !== qe && void 0 !== qe ? qe : je.g,
          Ne = ee === je.c ? je.g : je.c;
        var Ye;
        if (!(ee in Me)) Me[ee] = null !== (Ye = Pe[ee]) && void 0 !== Ye ? Ye : "";
        return delete Me[Ne], Me
      }
      var te;
      return qe && !(qe in Me) ? (ye || (Me[qe] = null !== (te = Pe[qe]) && void 0 !== te ? te : ""), Me) : (ye || qe || (Me[je.c] = null !== (Ne = Me[je.c]) && void 0 !== Ne ? Ne : "", delete Me[je.g]), Me)
    }

    function qP(ee, Pe) {
      const Ne = (0, ze.e)(Pe),
        Me = je.c in Pe && je.g in Pe;
      return ee.filter((ee => !(0, ze.g)(ee) || (!!Me || Ne !== ee)))
    }
    async function yP(ee, Pe, Me) {
      const qe = ee.getLobbyFiles(),
        ye = (0, ke.m)(Me, (0, ze.n)(qe, Pe)),
        Ye = await ee.ensureJoined(Pe),
        le = (0, Ke.A)(Ye.docKey);
      if (Ye.doc === ye) return;
      for (let Ne = 0; Ne < 100; Ne++) {
        const Ne = ee.getCollabSnapshot();
        if (Ne && (0, Ke.A)(Ne.docKey) === le && ee.getActivePath() === Pe) {
          if (ee.replaceActiveDoc(le, ye)) return;
          await (0, be.E)(40)
        } else await (0, be.E)(40)
      }
      const {
        ChangeSet: se
      } = await Ne.e(370).then((() => Ne(55060))), Qe = ee.getCollabSnapshot(), Le = Qe && (0, Ke.A)(Qe.docKey) === le ? Qe : Ye;
      await async function(ee, Pe, Ne, Me) {
        const qe = ee.of({
            from: 0,
            to: Ne.length,
            insert: Me
          }, Ne.length),
          ye = JSON.stringify([{
            clientID: Pe.clientID,
            changes: qe.toJSON()
          }]),
          Ye = (0, Ke.A)(Pe.docKey);
        ye.length <= Ke.j ? te.gameBridge.send("sendCodeCollab", {
          Aq: Ke.e.Push,
          nq: Ye,
          Uq: Pe.version,
          Tq: ye
        }) : await (0, Re.postJsonWithMetricsCookiesAndJsonResponse)(`${Pe.httpConfig.gsUrl}/code/collab-push`, xe.k["collab-push"].toBuffer({
          gameNameWithVariation: Pe.httpConfig.gameNameWithVariation,
          lobbyName: Pe.httpConfig.lobbyName,
          docKey: Ye,
          version: Pe.version,
          updates: ye
        }), {
          retries: 0
        })
      }(se, Le, Le.doc, ye)
    }
    class YP {
      constructor(ee) {
        this.handle = null, this.lastSynced = {}, this.lastLobbySeen = null, this.pendingDocText = new Map, this.flushingDocText = !1, this.recheckingDisk = !1, this.stopWatch = null, this.lobbyPollTimer = null, this.running = !1, this.applying = !1, this.reconcileSettled = !1, this.reconcileInFlight = !1, this.linked = !1, this.scaffoldedPluginNamesKey = null, this.scaffoldingLocalTypes = Promise.resolve(), this.bridge = void 0, this.bridge = ee
      }
      async writeLobbyFiles(ee) {
        const Pe = {
            ...this.bridge.getLobbyFiles()
          },
          Ne = {
            ...Pe
          };
        for (const {
            path: ye,
            text: Ye
          }
          of ee) Ne[ye] = Ye;
        if (!ee.every((ee => {
            let {
              path: Pe,
              text: Me
            } = ee;
            return (0, ke.m)(Me, (0, ze.n)(Ne, Pe)) === Me
          }))) return !1;
        const Me = [];
        try {
          for (const {
              path: Pe,
              text: Ne
            }
            of ee) Me.push(Pe), Pe in this.bridge.getLobbyFiles() || (this.bridge.createFile(Pe, {
            focus: !1
          }), await this.bridge.waitForLobbyPath(Pe, !0)), await yP(this.bridge, Pe, Ne)
        } catch (qe) {
          for (const ee of Me) ee in Pe ? await yP(this.bridge, ee, Pe[ee]).catch((Pe => {
            console.error("World Code AI: couldn't put back", ee, Pe)
          })) : this.bridge.deleteFile(ee);
          throw qe
        }
        return !0
      }
      isLinked() {
        return this.linked
      }
      async linkFolder() {
        if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), !1;
        const ee = await (0, ae.w)(this.bridge.getStorageKey());
        return !!ee && (this.handle = ee, this.linked = !0, this.reconcileSettled = !1, await this.scaffoldLocalTypes(ee), !0)
      }
      async unlinkFolder() {
        const ee = this.bridge.getStorageKey();
        this.pendingDocText.clear(), this.stopContinuousSync(), this.handle = null, this.linked = !1, this.reconcileSettled = !1, this.lastSynced = {}, this.lastLobbySeen = null, this.scaffoldedPluginNamesKey = null, await (0, ae.c)(ee), this.bridge.onUnlinked()
      }
      async tryRestoreHandle() {
        const ee = this.bridge.getStorageKey(),
          Pe = await (0, ae.t)(ee);
        return !!Pe && (!!await (0, ae.j)(Pe, "readwrite") && (this.handle = Pe, this.linked = !0, await (0, ae.J)(ee, Pe), await this.scaffoldLocalTypes(Pe), !0))
      }
      scaffoldLocalTypes(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bridge.getLobbyFiles();
        return this.scaffoldingLocalTypes = this.scaffoldingLocalTypes.then((async () => {
          try {
            const Me = (await ce(Pe)).map((ee => Ee.f[ee])),
              qe = Me.map((ee => {
                var Pe;
                return `${ee.name}:${Object.keys(null!==(Pe=null===ee||void 0===ee?void 0:ee.files)&&void 0!==Pe?Pe:{}).sort().join(",")}`
              })).join("\0");
            if (this.scaffoldedPluginNamesKey === qe) return;
            const {
              ensureLocalBloxdTypes: ye
            } = await Promise.all([Ne.e(123), Ne.e(371), Ne.e(378)]).then((() => Ne(55443)));
            await ye(ee, Me), this.scaffoldedPluginNamesKey = qe
          } catch (Me) {
            console.error("[WorldCodeDirectorySync] Failed to scaffold local @bloxd types", Me)
          }
        })), this.scaffoldingLocalTypes
      }
      async startWhenReady() {
        this.linked && this.handle && !this.running && !this.reconcileInFlight && this.bridge.getCollabSnapshot() && (this.reconcileSettled ? this.beginWatch() : await this.runInitialReconcileAndSync())
      }
      stopContinuousSync() {
        this.flushDocTextToDisk(), this.running = !1, this.stopWatch && (this.stopWatch(), this.stopWatch = null), this.lobbyPollTimer && (clearInterval(this.lobbyPollTimer), this.lobbyPollTimer = null)
      }
      async onLobbyFilesChanged(ee) {
        this.handle && await this.scaffoldLocalTypes(this.handle, ee), this.running && this.handle && !this.applying && await this.applyRemoteTreeToDisk(ee)
      }
      async onDocTextChanged(ee, Pe) {
        if (!this.handle) return;
        const Ne = [this.scaffoldLocalTypes(this.handle, {
          ...this.bridge.getLobbyFiles(),
          [ee]: Pe
        })];
        this.running && (this.pendingDocText.set(ee, Pe), Ne.push(this.flushDocTextToDisk())), await Promise.all(Ne)
      }
      async flushDocTextToDisk() {
        if (this.flushingDocText || this.applying || !this.handle || 0 === this.pendingDocText.size) return;
        const ee = this.handle;
        this.flushingDocText = !0, this.applying = !0;
        try {
          for (; this.pendingDocText.size > 0;) {
            const Pe = [...this.pendingDocText];
            this.pendingDocText.clear();
            for (const [Ne, Me] of Pe) this.lastSynced[Ne] !== Me && (await (0, ae.S)(ee, Ne, Me), this.lastSynced = {
              ...this.lastSynced,
              [Ne]: Me
            })
          }
        } catch (Pe) {
          console.error("[WorldCodeDirectorySync] Failed to write remote doc to disk", Pe), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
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
            await this.onDiskFilesChanged(await (0, ae.z)(this.handle))
          } catch (ee) {
            console.error("[WorldCodeDirectorySync] Failed to re-check disk after sync", ee)
          } finally {
            this.recheckingDisk = !1
          }
        }
      }
      async runInitialReconcileAndSync() {
        if (this.handle && !this.reconcileInFlight) {
          this.reconcileInFlight = !0;
          try {
            if (!await (0, ae.j)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
            await this.bridge.pullLobbyFiles();
            const Pe = this.bridge.getLobbyFiles(),
              Ne = await (0, ae.z)(this.handle);
            for (const ee of Object.keys(Pe).filter(oe.b)) {
              if (Ne[ee] === ae.p) return void this.bridge.setMessage(`Move ${ee} outside the linked folder before syncing its placeholder.`, "warning");
              Ne[ee] = oe.j
            }
            if (PP(Ne, Pe)) {
              for (const ee of Object.keys(Pe).filter(oe.b)) await (0, ae.S)(this.handle, ee, oe.j);
              return this.lastSynced = {
                ...Ne
              }, void this.beginWatch()
            }
            const Me = await this.promptReconcile(function(ee) {
              return null !== (0, ze.e)(ee)
            }(Ne));
            if ("unlink" === Me) return void await this.unlinkFolder();
            if ("dismissed" === Me) return void(this.reconcileSettled = !0);
            this.applying = !0;
            try {
              if ("local" === Me) {
                if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), void(this.reconcileSettled = !0);
                await this.applyLocalTreeToLobby(Ne);
                for (const ee of Object.keys(Pe).filter(oe.b)) await (0, ae.S)(this.handle, ee, oe.j);
                this.lastSynced = {
                  ...await (0, ae.z)(this.handle)
                }
              } else await (0, ae.V)(this.handle, Pe), this.lastSynced = {
                ...Pe
              }
            } catch (ee) {
              return console.error("[WorldCodeDirectorySync] Reconcile failed", ee), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning"), void(this.reconcileSettled = !0)
            } finally {
              this.applying = !1, this.settleAfterApplying()
            }
            this.beginWatch()
          } finally {
            this.reconcileInFlight = !1
          }
        }
      }
      async promptReconcile(ee) {
        return await new Promise((Pe => {
          const Ne = [{
              choice: "local",
              Button: ue.e,
              labelKey: "directorySyncUseLocal",
              descriptionKey: "directorySyncUseLocalDescription"
            }, {
              choice: "live",
              Button: ue.e,
              labelKey: "directorySyncUseLive",
              descriptionKey: "directorySyncUseLiveDescription"
            }, {
              choice: "unlink",
              Button: ue.e,
              labelKey: "directorySyncUseUnlink",
              descriptionKey: "directorySyncUseUnlinkDescription"
            }],
            Me = (0, ne.jsxs)("div", {
              className: "CodeEditorDirectorySyncPrompt",
              children: [(0, ne.jsx)(eP.b, {
                children: this.bridge.t("codeEditor:directorySyncDifferTitle")
              }), (0, ne.jsx)("div", {
                className: "CodeEditorDirectorySyncPromptBody",
                children: ee ? this.bridge.t("codeEditor:directorySyncDifferBody") : this.bridge.t("codeEditor:directorySyncLocalInvalidEntry")
              }), (0, ne.jsx)("div", {
                className: "CodeEditorDirectorySyncOptions",
                children: Ne.filter((Pe => "local" !== Pe.choice || ee)).map((ee => {
                  let {
                    choice: Ne,
                    Button: Me,
                    labelKey: ye,
                    descriptionKey: Ye
                  } = ee;
                  return (0, ne.jsxs)("div", {
                    className: "CodeEditorDirectorySyncOption",
                    children: [(0, ne.jsx)(Me, {
                      className: "CodeEditorButton",
                      onClick: () => {
                        (ee => {
                          qe.tearDownNotification(), Pe(ee)
                        })(Ne)
                      },
                      children: this.bridge.t(`codeEditor:${ye}`)
                    }), (0, ne.jsx)("div", {
                      className: "CodeEditorDirectorySyncOptionDescription",
                      children: this.bridge.t(`codeEditor:${Ye}`)
                    })]
                  }, Ne)
                }))
              })]
            }),
            qe = pe.NotificationProvider.showCustomPopup({
              body: Me,
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "worldCodeDirectorySync",
              middleScreenPopupContainerClassName: re.c
            });
          qe.getResult().then((ee => {
            "notificationTornDown" === ee && Pe("dismissed")
          }))
        }))
      }
      beginWatch() {
        this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, ae.N)(this.handle, (ee => {
          this.onDiskFilesChanged(ee)
        })), this.lobbyPollTimer = setInterval((() => {
          this.pollRemoteLobbyFiles()
        }), 2e3))
      }
      async pollRemoteLobbyFiles() {
        if (this.running && !this.applying) try {
          await this.bridge.pullLobbyFiles()
        } catch (ee) {
          console.error("[WorldCodeDirectorySync] Lobby poll failed", ee)
        }
      }
      async onDiskFilesChanged(ee) {
        if (!this.running || !this.handle || this.applying) return;
        if (!this.bridge.canEditCode()) return;
        const Pe = this.bridge.getLobbyFiles();
        let Ne = MP(ee, this.lastSynced);
        for (const ye in Pe)
          if ((0, oe.b)(ye) && Ne[ye] === ae.p) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
        const Me = Object.keys(Ne).filter((ee => (0, oe.b)(ee) && !(ee in Pe)));
        Me.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
        for (const ye of Object.keys(Pe).filter(oe.b))(ye in Ne || Me.length > 0 || !(ye in this.lastSynced)) && (Ne[ye] = oe.j);
        if (!PP(Ne, ee)) {
          this.applying = !0;
          try {
            await this.persistEntryRepair(ee, Ne), Ne = MP(await (0, ae.z)(this.handle), this.lastSynced)
          } finally {
            this.applying = !1
          }
        }
        if (!PP(Ne, this.lastSynced)) {
          this.applying = !0;
          try {
            const ee = NP(this.lastSynced, Ne);
            if (await this.pushDiskDeltaToLobby(Ne, Pe), null !== this.lastLobbySeen)
              for (const Ne of [...ee.creates, ...ee.updates, ...ee.deletes])(0, oe.b)(Ne) || (Ne in Pe ? this.lastLobbySeen[Ne] = Pe[Ne] : delete this.lastLobbySeen[Ne]);
            this.lastSynced = {
              ...Ne
            }
          } catch (qe) {
            console.error("[WorldCodeDirectorySync] Disk\u2192lobby sync failed", qe), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async persistEntryRepair(ee, Pe) {
        if (this.handle) {
          for (const Ne of Object.keys(ee)) Ne in Pe || await (0, ae.C)(this.handle, Ne);
          for (const [Ne, Me] of Object.entries(Pe)) ee[Ne] !== Me && await (0, ae.S)(this.handle, Ne, Me)
        }
      }
      async applyRemoteTreeToDisk(ee) {
        if (!this.handle) return;
        const Pe = this.lastLobbySeen;
        if (null === Pe) return void(this.lastLobbySeen = {
          ...ee
        });
        const Ne = Object.keys(ee).filter((Ne => Pe[Ne] !== ee[Ne])),
          Me = Object.keys(Pe).filter((Pe => !(Pe in ee)));
        if (0 !== Ne.length || 0 !== Me.length) {
          this.applying = !0;
          try {
            for (const Pe of [...Me, ...Ne]) try {
              if (Pe in ee) await (0, ae.S)(this.handle, Pe, ee[Pe]), this.lastSynced = {
                ...this.lastSynced,
                [Pe]: ee[Pe]
              }, this.lastLobbySeen = {
                ...this.lastLobbySeen,
                [Pe]: ee[Pe]
              };
              else {
                await (0, ae.C)(this.handle, Pe);
                const ee = {
                  ...this.lastSynced
                };
                delete ee[Pe], this.lastSynced = ee;
                const Ne = {
                  ...this.lastLobbySeen
                };
                delete Ne[Pe], this.lastLobbySeen = Ne
              }
            } catch (qe) {
              console.error("[WorldCodeDirectorySync] Lobby\u2192disk sync failed", qe), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
            }
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async renameLobbyEntryIfSwitched(ee, Pe) {
        const Ne = function(ee, Pe) {
          const Ne = (0, ze.e)(ee),
            Me = (0, ze.e)(Pe);
          return Ne && Me && Ne !== Me ? {
            from: Ne,
            to: Me
          } : null
        }(ee, Pe);
        return !!Ne && (this.bridge.renameFile(Ne.from, Ne.to), await this.bridge.waitForLobbyPath(Ne.to, !0), !0)
      }
      async applyLocalTreeToLobby(ee) {
        var Pe;
        const Ne = this.bridge.getActivePath();
        await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), ee);
        const Me = this.bridge.getLobbyFiles(),
          qe = NP(Me, ee),
          ye = qP(qe.deletes, Me);
        for (const se of qe.creates)(0, oe.b)(se) || (this.bridge.createFile(se, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(se, !0));
        for (const se of ye)(0, oe.b)(se) || (this.bridge.deleteFile(se), await this.bridge.waitForLobbyPath(se, !1));
        if (!(0, ze.e)(this.bridge.getLobbyFiles()) && !(0, ze.e)(ee)) {
          if (this.bridge.createFile(je.c, {
              focus: !1
            }), await this.bridge.waitForLobbyPath(je.c, !0), !this.handle) return;
          await (0, ae.S)(this.handle, je.c, ""), ee = {
            ...ee,
            [je.c]: ""
          }
        }
        const Ye = this.bridge.getLobbyFiles();
        for (const se of Object.keys(ee))(0, oe.b)(se) || Ye[se] !== ee[se] && await yP(this.bridge, se, ee[se]);
        const te = this.bridge.getLobbyFiles(),
          le = Ne in te ? Ne : null !== (Pe = (0, ze.e)(te)) && void 0 !== Pe ? Pe : je.c;
        await this.bridge.ensureJoined(le)
      }
      async pushDiskDeltaToLobby(ee, Pe) {
        const Ne = this.bridge.getActivePath(),
          Me = await this.renameLobbyEntryIfSwitched(Pe, ee) ? this.bridge.getLobbyFiles() : Pe,
          qe = NP(this.lastSynced, ee),
          ye = qP(qe.deletes, Me).filter((ee => ee in Me));
        for (const Ye of qe.creates)(0, oe.b)(Ye) || (Ye in this.bridge.getLobbyFiles() || (this.bridge.createFile(Ye, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(Ye, !0)), await yP(this.bridge, Ye, ee[Ye]));
        for (const Ye of ye)(0, oe.b)(Ye) ? await this.bridge.deleteSchematic(Ye) : (this.bridge.deleteFile(Ye), await this.bridge.waitForLobbyPath(Ye, !1));
        for (const Ye of qe.updates)(0, oe.b)(Ye) || await yP(this.bridge, Ye, ee[Ye]);
        Ne in this.bridge.getLobbyFiles() && this.bridge.getActivePath() !== Ne && await this.bridge.ensureJoined(Ne)
      }
    }
    var tP = Ne(1541);

    function lP() {
      const {
        websocketUrl: ee,
        gameNameWithVariation: Pe,
        lobbyName: Ne
      } = te.gameBridge.latest("connectedGame");
      return {
        gsUrl: tP.clientSideServerUrls.getHttpUrlFromWebSocketUrl(ee),
        gameNameWithVariation: Pe,
        lobbyName: Ne
      }
    }
    async function sP(ee) {
      const {
        gsUrl: Pe,
        gameNameWithVariation: Ne,
        lobbyName: Me
      } = lP();
      return await (0, Re.postBinaryWithMetricsCookiesAndCustomResponse)(`${Pe}/code/schematics`, xe.Qc.schematics.toBuffer({
        gameNameWithVariation: Ne,
        lobbyName: Me,
        request: JSON.stringify(ee)
      }), {
        retries: 0
      }, Re.HttpPayloadType.json)
    }
    var QP = Ne(742),
      xP = Ne(2327),
      RP = Ne(38352);

    function LP(ee) {
      let {
        path: Pe,
        revision: Ne
      } = ee;
      const [qe, ye] = (0, Me.useState)(""), [Ye, te] = (0, Me.useState)(!1), [le, se] = (0, Me.useState)(0);
      return (0, Me.useEffect)((() => {
        let ee = !1;
        return ye(""), te(!1), sP({
          action: "preview",
          path: Pe
        }).then((Pe => {
          ee || ye(`data:image/webp;base64,${Pe.previewBase64}`)
        })).catch((Pe => {
          console.error("Could not load schematic preview", Pe), ee || te(!0)
        })), () => {
          ee = !0
        }
      }), [Pe, Ne, le]), (0, ne.jsxs)("div", {
        className: "SchematicPreview",
        children: [qe && (0, ne.jsx)("img", {
          src: qe,
          alt: `Preview of ${Pe}`
        }), !qe && !Ye && (0, ne.jsx)(de.b, {
          loaderType: "Secondary"
        }), Ye && (0, ne.jsxs)(ne.Fragment, {
          children: [(0, ne.jsx)("div", {
            className: "SmallTextLight",
            role: "status",
            children: "Preview unavailable."
          }), (0, ne.jsx)(ue.e, {
            onClick: () => {
              se(le + 1)
            },
            children: "Retry preview"
          })]
        })]
      })
    }
    var mP = Ne(6143);

    function hP(ee) {
      var Pe;
      let {
        initialPath: Ne,
        onChanged: qe,
        onClose: ye
      } = ee;
      const Ye = "" === Ne,
        [te, le] = (0, Me.useState)(null),
        [se, Qe] = (0, Me.useState)(Ne),
        [xe, Le] = (0, Me.useState)(!1),
        [me, he] = (0, Me.useState)(!1),
        [He, Xe] = (0, Me.useState)(null),
        [de, Ve] = (0, Me.useState)(!1),
        [Fe, Se] = (0, Me.useState)(""),
        Ze = (0, Me.useRef)(null),
        je = (0, Me.useRef)(!1),
        Ke = (0, Me.useRef)(!0);
      (0, Me.useEffect)((() => (Ke.current = !0, sP({
        action: "state"
      }).then((ee => {
        Ke.current && le(ee)
      })).catch((ee => {
        console.error("Could not load schematic assets", ee), Ke.current && Se("Could not load schematics. Reopen this panel to retry.")
      })), () => {
        Ke.current = !1
      })), []);
      const ze = null === te || void 0 === te ? void 0 : te.assets[Ne],
        We = Object.keys(null !== (Pe = null === te || void 0 === te ? void 0 : te.assets) && void 0 !== Pe ? Pe : {}).length,
        ke = se.trim(),
        De = ke ? (0, oe.b)(ke) ? null !== te && void 0 !== te && te.assets[ke] && (Ye || ke !== Ne) ? "A schematic already uses that path." : "" : "Use a relative path ending in .bloxdschem." : "",
        Je = !!ke && !De && (Ye ? We < oe.e : ke !== Ne),
        ve = de || !te;
      async function pe(ee) {
        if (!je.current && Ke.current) {
          je.current = !0, Ve(!0), Se("");
          try {
            const Pe = await sP({
              ...ee,
              expectedRevision: te.revision
            });
            qe(Pe), Ke.current && ye()
          } catch (Ne) {
            var Pe;
            if (console.error("Schematic asset operation failed", Ne), Ke.current) Se(Ne instanceof QP.b ? null !== (Pe = Ne.errorMessageForUser) && void 0 !== Pe ? Pe : Ne.message : String(Ne));
            try {
              const ee = await sP({
                action: "state"
              });
              qe(ee), Ke.current && le(ee)
            } catch (Me) {
              console.error("Could not refresh schematic assets", Me)
            }
          } finally {
            je.current = !1, Ke.current && Ve(!1)
          }
        }
      }
      return (0, ne.jsxs)("div", {
        className: "WorldCodeSchematicPanel InputGenericPopup PromptGenericPopup FileTreePathPopup",
        children: [(0, ne.jsx)(eP.b, {
          children: Ye ? "New schematic" : xe ? "Rename schematic" : "Schematic"
        }), Fe && (0, ne.jsx)("div", {
          className: "InputGenericPopupError SmallTextLight",
          role: "alert",
          children: Fe
        }), !te && !Fe && (0, ne.jsx)("div", {
          className: "SmallTextLight",
          children: "Loading schematic\u2026"
        }), (0, ne.jsxs)("fieldset", {
          disabled: ve,
          children: [Ye || xe ? (0, ne.jsxs)("label", {
            className: "SchematicField",
            children: [(0, ne.jsx)("span", {
              className: "SmallTextBold",
              children: "Project path"
            }), (0, ne.jsx)("div", {
              className: "InputGenericPopupInputRow",
              children: (0, ne.jsx)(xP.b, {
                className: "InputGenericPopupInput",
                defaultValue: Ne,
                placeholderText: "maps/arena.bloxdschem",
                maxLength: 64,
                onValueChange: Qe
              }, xe ? "rename" : "create")
            })]
          }) : (0, ne.jsx)("div", {
            className: "SchematicPath SmallTextBold",
            children: Ne
          }), (Ye || xe) && De && (0, ne.jsx)("div", {
            className: "InputGenericPopupError SmallTextLight",
            role: "alert",
            children: De
          }), Ye ? (0, ne.jsxs)(ne.Fragment, {
            children: [We >= oe.e && (0, ne.jsxs)("div", {
              className: "SmallTextLight",
              children: ["Delete a schematic before adding another (", oe.e, " maximum)."]
            }), me ? (0, ne.jsxs)(ne.Fragment, {
              children: [(0, ne.jsx)("div", {
                className: "SmallTextBold",
                children: "Choose from profile"
              }), (0, ne.jsx)("div", {
                className: "SchematicProfilePicker",
                "aria-disabled": ve || !Je,
                children: (0, ne.jsx)(RP.c, {
                  loading: null === He,
                  schematics: null !== He && void 0 !== He ? He : [],
                  disableAutoExport: !0,
                  onSchematicPicked: ee => {
                    !ve && Je && pe({
                      action: "profile",
                      path: ke,
                      schematicId: ee.schematicId
                    })
                  }
                })
              }), (0, ne.jsx)("div", {
                className: "InputGenericPopupButtons",
                children: (0, ne.jsx)(ue.e, {
                  className: "InputGenericPopupButton",
                  disabled: ve,
                  onClick: () => {
                    he(!1)
                  },
                  children: "Back"
                })
              })]
            }) : (0, ne.jsxs)("div", {
              className: "InputGenericPopupButtons",
              children: [(0, ne.jsx)(ue.e, {
                className: "InputGenericPopupButton",
                disabled: ve || !Je,
                onClick: () => {
                  (0, mP.g)(Ze.current)
                },
                children: "Upload Schematic"
              }), (0, ne.jsx)(ue.e, {
                className: "InputGenericPopupButton",
                disabled: ve || !Je,
                onClick: () => {
                  !async function() {
                    if (he(!0), Se(""), !He) try {
                      const ee = await (0, Re.postJsonWithMetricsCookiesAndJsonResponse)(`${tP.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
                        retries: 0,
                        minTimeout: 3e3
                      });
                      Ke.current && Xe(ee)
                    } catch (ee) {
                      console.error("Could not load profile schematics", ee), Ke.current && (he(!1), Se("Could not load your schematics. Try again."))
                    }
                  }()
                },
                children: "Choose from profile"
              })]
            }), (0, ne.jsx)("input", {
              ref: Ze,
              type: "file",
              accept: ".bloxdschem",
              hidden: !0,
              onChange: ee => {
                var Pe;
                const Ne = null === (Pe = ee.target.files) || void 0 === Pe ? void 0 : Pe[0];
                if (ee.target.value = "", !Ne) return;
                if (Ne.size > oe.f) return void Se("The schematic file is too large.");
                const Me = ke;
                Ve(!0);
                const qe = new FileReader;
                qe.onload = () => {
                  pe({
                    action: "upload",
                    path: Me,
                    base64: String(qe.result).split(",")[1]
                  })
                }, qe.onerror = () => {
                  console.error("Could not read schematic file", qe.error), Ke.current && (Ve(!1), Se("Could not read the selected file."))
                }, qe.readAsDataURL(Ne)
              }
            })]
          }) : ze ? (0, ne.jsxs)(ne.Fragment, {
            children: [!xe && (0, ne.jsx)(LP, {
              path: Ne,
              revision: te.revision
            }), !xe && (0, ne.jsxs)("p", {
              className: "SchematicDetails SmallTextLight",
              children: [Math.ceil(ze.byteSize / 1024), " KB \xb7 ", ze.dimensions.join(" \xd7 "), " blocks"]
            }), (0, ne.jsx)("div", {
              className: "InputGenericPopupButtons",
              children: xe ? (0, ne.jsxs)(ne.Fragment, {
                children: [(0, ne.jsx)(ue.e, {
                  className: "InputGenericPopupButton",
                  disabled: ve || !Je,
                  onClick: () => {
                    pe({
                      action: "rename",
                      path: Ne,
                      newPath: ke
                    })
                  },
                  children: "Rename"
                }), (0, ne.jsx)(ue.e, {
                  className: "InputGenericPopupButton",
                  disabled: ve,
                  onClick: () => {
                    Le(!1), Qe(Ne)
                  },
                  children: "Cancel"
                })]
              }) : (0, ne.jsxs)(ne.Fragment, {
                children: [(0, ne.jsx)(ue.e, {
                  className: "InputGenericPopupButton",
                  disabled: ve,
                  onClick: () => {
                    Le(!0)
                  },
                  children: "Rename"
                }), (0, ne.jsx)(ue.R, {
                  className: "InputGenericPopupButton",
                  disabled: ve,
                  onClick: () => {
                    pe({
                      action: "remove",
                      path: Ne
                    })
                  },
                  children: "Delete"
                })]
              })
            })]
          }) : te && (0, ne.jsx)("div", {
            className: "SmallTextLight",
            children: "This schematic is no longer in the project."
          })]
        })]
      })
    }

    function uP(ee) {
      if ("string" !== typeof ee) return null;
      try {
        const Pe = JSON.parse(ee);
        return (0, ze.j)(null === Pe || void 0 === Pe ? void 0 : Pe.worldCodeEngine) && "boolean" === typeof Pe.engineLocked && function(ee) {
          if (null === ee) return !0;
          const Pe = null === ee || void 0 === ee ? void 0 : ee.location;
          return "string" === typeof(null === ee || void 0 === ee ? void 0 : ee.reason) && (null === Pe || "string" === typeof(null === Pe || void 0 === Pe ? void 0 : Pe.path) && Number.isInteger(Pe.line))
        }(Pe.fallback) ? Pe : (console.error("[CodeCollab] Malformed engine settings", ee), null)
      } catch (Pe) {
        return console.error("[CodeCollab] Failed to parse engine settings", Pe), null
      }
    }

    function HP(ee) {
      let {
        length: Pe,
        worldCodeOtherFilesLength: Ne
      } = ee;
      const {
        t: Me,
        selectedLanguage: qe
      } = (0, Se.D)(), ye = void 0 !== Ne, Ye = ye ? (le = Ne, (te = Pe) >= (0, ke.D)(le) ? "full" : te + le >= 48e4 ? "counter" : "none") : function(ee) {
        return ee >= ke.g ? "full" : ee >= 3e4 ? "counter" : "none"
      }(Pe);
      var te, le;
      const se = "full" === Ye ? ye ? "codeEditor:worldCodeFull" : "codeEditor:codeBlockFull" : "codeEditor:codeBlockLength",
        Qe = (0, Se.s)(qe.code, se),
        xe = (ye ? ke.G : ke.g).toLocaleString(Qe),
        Re = ye ? Pe + Ne : Pe;
      return (0, ne.jsxs)(ne.Fragment, {
        children: ["counter" === Ye && (0, ne.jsx)("div", {
          className: "CodeEditorLengthNotice CodeEditorLengthCounter",
          children: Me(se, {
            length: Re.toLocaleString(Qe),
            max: xe
          })
        }), (0, ne.jsx)("div", {
          className: "full" === Ye ? "CodeEditorLengthNotice" : void 0,
          role: "status",
          children: "full" === Ye && Me(se, {
            max: xe
          })
        })]
      })
    }

    function XP(ee) {
      let {
        fallback: Pe,
        onGoToLine: Ne
      } = ee;
      const {
        t: Me
      } = (0, Se.D)(), {
        location: qe
      } = Pe;
      return (0, ne.jsxs)("div", {
        className: "CodeEditorEngineNotice",
        children: [Me("codeEditorEngine:notice", {
          reason: Pe.reason
        }), qe && (0, ne.jsxs)(ne.Fragment, {
          children: [" ", (0, ne.jsx)("button", {
            type: "button",
            className: "CodeEditorEngineNoticeLink",
            onClick: () => {
              Ne(qe.path, qe.line)
            },
            children: Me("codeEditorEngine:goToLine", {
              line: String(qe.line)
            })
          })]
        })]
      })
    }
    var dP = Ne(42166),
      VP = Ne(8013),
      FP = Ne(42223),
      SP = Ne(6840),
      ZP = Ne(42228),
      jP = Ne(42235),
      KP = Ne(42242),
      zP = Ne(42251),
      WP = Ne(80),
      kP = Ne(1159),
      DP = Ne(42255);
    const JP = ["chat", "console", "worldView", "docs", "ai"],
      vP = {
        chat: "codeEditorChat:title",
        console: "codeEditorConsole:title",
        worldView: "codeEditorWorld:title",
        docs: "general:docs",
        ai: "codeEditorWorld:aiPane"
      },
      pP = {
        chat: "comment-dots",
        console: "terminal",
        worldView: "globe",
        docs: "file-lines",
        ai: "sparkle"
      },
      AP = ["left", "right", "top", "bottom"];

    function nP(ee) {
      return {
        ids: [ee],
        active: ee
      }
    }
    const UP = {
      left: [nP("chat")],
      right: [nP("worldView"), nP("docs"), nP("ai")],
      top: [],
      bottom: [nP("console")]
    };

    function wP(ee) {
      return "left" === ee || "right" === ee
    }

    function EP(ee, Pe) {
      return AP.find((Ne => ee[Ne].some((ee => ee.ids.includes(Pe)))))
    }

    function TP(ee, Pe) {
      return ee[EP(ee, Pe)].find((ee => ee.ids.includes(Pe)))
    }

    function oP(ee, Pe) {
      return Object.fromEntries(AP.map((Ne => [Ne, ee[Ne].map(Pe).filter((ee => ee.ids.length > 0))])))
    }

    function gP(ee, Pe) {
      const Ne = ee.ids.indexOf(Pe);
      if (-1 === Ne) return ee;
      const Me = ee.ids.filter((ee => ee !== Pe));
      return {
        ids: Me,
        active: ee.active === Pe ? Me[Math.min(Ne, Me.length - 1)] : ee.active
      }
    }

    function GP(ee, Pe, Ne) {
      if ("join" in Ne) return Ne.join === Pe ? ee : oP(ee, (ee => {
        const Me = gP(ee, Pe);
        return Me.ids.includes(Ne.join) ? {
          ids: [...Me.ids, Pe],
          active: Pe
        } : Me
      }));
      const Me = oP(ee, (ee => gP(ee, Pe)));
      return Me[Ne.dock].push(nP(Pe)), Me
    }

    function rP(ee, Pe) {
      return TP(ee, Pe).active === Pe ? ee : oP(ee, (ee => ee.ids.includes(Pe) ? {
        ...ee,
        active: Pe
      } : ee))
    }

    function BP(ee, Pe) {
      return oP(ee, (ee => {
        const Ne = ee.ids.filter((ee => Pe.includes(ee)));
        return {
          ids: Ne,
          active: Ne.includes(ee.active) ? ee.active : Ne[0]
        }
      }))
    }

    function CP(ee, Pe) {
      return AP.every((Ne => ee[Ne].length === Pe[Ne].length && ee[Ne].every(((ee, Me) => {
        const qe = Pe[Ne][Me];
        return ee.active === qe.active && ee.ids.length === qe.ids.length && ee.ids.every(((ee, Pe) => qe.ids[Pe] === ee))
      }))))
    }
    const fP = new KP.d("codeEditorPanelDocks", UP, (function(ee) {
      if ("object" !== typeof ee || null === ee) return null;
      const Pe = new Set,
        Ne = Object.fromEntries(AP.map((Ne => {
          const Me = ee[Ne],
            qe = (Array.isArray(Me) ? Me : []).flatMap((ee => {
              if ("object" !== typeof ee || null === ee) return [];
              const {
                ids: Ne,
                active: Me
              } = ee, qe = (Array.isArray(Ne) ? Ne : []).filter((ee => !(!JP.includes(ee) || Pe.has(ee)) && (Pe.add(ee), !0)));
              return 0 === qe.length ? [] : [{
                ids: qe,
                active: qe.includes(Me) ? Me : qe[0]
              }]
            }));
          return [Ne, qe]
        })));
      for (const Me of JP) Pe.has(Me) || Ne[EP(UP, Me)].push(nP(Me));
      return Ne
    }));

    function IP(ee) {
      fP.set(rP(fP.get(), ee))
    }

    function iP(ee) {
      let {
        ids: Pe,
        front: Ne,
        closers: Me,
        activate: qe,
        onPress: ye,
        consumeClick: Ye
      } = ee;
      const {
        t: te
      } = (0, Se.D)();
      return (0, ne.jsx)("div", {
        className: "PanelTabStrip",
        role: "tablist",
        "data-pad-tabs": "2",
        children: Pe.map((ee => {
          const Pe = te(vP[ee]),
            le = Me[ee],
            se = "worldView" === ee && ee !== Ne;
          return (0, ne.jsxs)("div", {
            className: Fe()("PanelTab", {
              Front: ee === Ne,
              Closable: !!le,
              Paused: se
            }),
            children: [(0, ne.jsxs)("button", {
              type: "button",
              className: "PanelTabButton",
              role: "tab",
              "aria-selected": ee === Ne,
              "data-pad-tab": !0,
              "data-pad-selected": ee === Ne ? "true" : "false",
              "data-pad-key": `panelTab-${ee}`,
              onPointerDown: ye && (Pe => {
                ye(ee, Pe)
              }),
              onClick: () => {
                Ye() || qe(ee)
              },
              children: [ye && (0, ne.jsx)(Je.b, {
                name: "grip-dots-vertical",
                className: "PanelTabGrip"
              }), (0, ne.jsx)(Je.b, {
                name: se ? "pause" : pP[ee]
              }), (0, ne.jsx)("span", {
                className: "PanelTabTitle",
                children: se ? te("codeEditorPanels:worldPaused") : Pe
              })]
            }), le && (0, ne.jsx)("button", {
              type: "button",
              className: "PanelTabClose",
              "aria-label": te("codeEditorPanels:closeTab", {
                panel: Pe
              }),
              onClick: le,
              children: (0, ne.jsx)(Je.b, {
                name: "xmark"
              })
            })]
          }, ee)
        }))
      })
    }
    const OP = [
        ["worldView", "max(18rem, 40%)"],
        ["docs", "40%"],
        ["ai", "max(18rem, 36%)"],
        ["console", "max(18rem, 28%)"],
        ["chat", "max(16rem, 24%)"]
      ],
      cP = ["ai", "docs"];

    function aP(ee) {
      return ee.includes("console") ? "max(10rem, 45%)" : ee.some((ee => cP.includes(ee))) ? "max(18rem, 38%)" : "max(12rem, 30%)"
    }

    function bP(ee) {
      let {
        id: Pe,
        host: Ne,
        front: qe
      } = ee;
      const ye = (0, Me.useRef)(null);
      return (0, Me.useLayoutEffect)((() => {
        const ee = ye.current;
        return ee.appendChild(Ne), () => {
          ee.removeChild(Ne)
        }
      }), [Ne]), (0, ne.jsx)("div", {
        ref: ye,
        className: Fe()("CodeEditorPanelSlot", {
          Behind: !qe
        }),
        "data-panel-id": Pe
      })
    }

    function eN(ee) {
      let {
        dock: Pe,
        groups: Ne,
        groupKey: Me,
        size: qe,
        hostFor: ye,
        closers: Ye,
        worldExpanded: te,
        movable: le,
        onPress: se,
        consumeClick: Qe,
        activate: xe,
        hint: Re
      } = ee;
      const me = wP(Pe),
        he = Ne.some((ee => "worldView" === ee.active)),
        ue = he && te,
        He = ee => Ne.some((Pe => Pe.ids.includes(ee)));
      return (0, ne.jsx)(DP.c, {
        side: Pe,
        defaultSize: qe,
        covers: ue ? "always" : He("worldView") || He("ai") ? "narrow" : void 0,
        className: Fe()({
          HoldsWorld: He("worldView")
        }),
        children: (0, ne.jsx)("div", {
          className: Fe()("CodeEditorDock", me ? "Vertical" : "Horizontal", {
            WorldInFront: he,
            WorldExpanded: ue,
            Movable: le
          }),
          "data-dock": Pe,
          children: Ne.map(((ee, Pe) => {
            const qe = Pe === Ne.length - 1,
              te = ee.active,
              he = ee.ids.length > 1,
              ue = "worldView" === te && !he && me ? void 0 : 100 / Ne.length + "%";
            return (0, ne.jsx)(DP.c, {
              side: qe ? void 0 : me ? "top" : "left",
              defaultSize: qe ? void 0 : ue,
              onClose: he ? void 0 : Ye[te],
              className: Fe()("CodeEditorDockedPanel", {
                DockedWorld: "worldView" === te,
                Tabbed: he
              }),
              children: (0, ne.jsxs)("div", {
                className: "CodeEditorPanelGroup",
                "data-group-front": te,
                children: [he && (0, ne.jsx)(iP, {
                  ids: ee.ids,
                  front: te,
                  closers: Ye,
                  activate: xe,
                  onPress: le ? se : void 0,
                  consumeClick: Qe
                }), (0, ne.jsx)("div", {
                  className: "CodeEditorPanelGroupBody",
                  "data-pad-tab-panel": !0,
                  children: ee.ids.map((ee => (0, ne.jsx)(bP, {
                    id: ee,
                    host: ye(ee),
                    front: ee === te
                  }, ee)))
                }), (null === Re || void 0 === Re ? void 0 : Re.front) === te && (0, ne.jsx)(Le.e, {
                  level: 2,
                  className: "CodeEditorPanelGroupHint",
                  children: Re.content
                })]
              })
            }, Me(ee))
          }))
        })
      })
    }
    const PN = 40,
      NN = {
        left: [-1, 0],
        right: [1, 0],
        top: [0, -1],
        bottom: [0, 1]
      };

    function MN(ee) {
      return [ee.left + ee.width / 2, ee.top + ee.height / 2]
    }

    function qN(ee) {
      const [Pe, Ne] = MN(ee);
      return {
        left: Pe - 70,
        top: Ne - 70,
        width: 140,
        height: 140
      }
    }

    function yN(ee, Pe) {
      const {
        left: Ne,
        top: Me,
        width: qe,
        height: ye
      } = ee;
      return Pe ? {
        left: Ne,
        top: Me + ye / 2,
        width: qe,
        height: ye / 2
      } : {
        left: Ne + qe / 2,
        top: Me,
        width: qe / 2,
        height: ye
      }
    }

    function YN(ee, Pe) {
      let {
        main: Ne,
        centre: Me
      } = Pe;
      if (wP(ee)) {
        const Pe = .3 * Me.width;
        return {
          left: "left" === ee ? Me.left : Me.left + Me.width - Pe,
          top: Ne.top,
          width: Pe,
          height: Ne.height
        }
      }
      const qe = .3 * Me.height;
      return {
        left: Me.left,
        top: "top" === ee ? Me.top : Me.top + Me.height - qe,
        width: Me.width,
        height: qe
      }
    }

    function tN(ee, Pe, Ne, Me) {
      return wP(ee) ? Ne.codeWidth + Me - Pe.width < 280 : Ne.code.height + Me - Pe.height < 160
    }

    function lN(ee, Pe, Ne) {
      const [Me, qe] = MN(Pe), ye = ee.filter((ee => "worldView" !== ee));
      let Ye = null,
        te = 1 / 0;
      for (const le of ye.length > 0 ? ye : ee) {
        const ee = Ne.groups[le];
        if (ee) {
          const [Pe, Ne] = MN(ee), ye = Math.hypot(Pe - Me, Ne - qe);
          ye < te && (Ye = le, te = ye)
        }
      }
      return Ye
    }

    function sN(ee, Pe, Ne, Me) {
      const qe = BP(ee, Pe),
        ye = AP.flatMap((ee => qe[ee].filter((ee => !ee.ids.includes(Ne))).map((ee => ee.active)))),
        Ye = ee => qe[ee].filter((ee => ee.ids.some((ee => ee !== Ne)))).length + 1,
        te = EP(ee, Ne),
        le = 1 === qe[te].length && 1 === qe[te][0].ids.length && !!Me.docks[te],
        se = ee => le && wP(ee) === wP(te) ? wP(ee) ? Me.docks[te].width : Me.docks[te].height : 0,
        Qe = qe[te].some((ee => 1 === ee.ids.length && ee.ids[0] === Ne)),
        xe = ee => {
          const Pe = Me.docks[ee];
          if (!Pe || ee === te && Qe) return !1;
          const ye = ((ee, Pe) => {
            const ye = qe[ee].findIndex((ee => ee.ids.includes("worldView"))),
              Ye = qe[ee][ye],
              te = null === Ye || void 0 === Ye ? void 0 : Ye.ids.filter((ee => ee !== Ne));
            return wP(ee) && "worldView" !== Ne && "worldView" === (null === te || void 0 === te ? void 0 : te.join()) ? 1 === Ye.ids.length && ye < qe[ee].length - 1 ? Me.groups.worldView.height : Math.min(9 * Pe.width / 16, Pe.height / 2) : 0
          })(ee, Pe);
          return ((wP(ee) ? Pe.height : Pe.width) - ye) / (Ye(ee) - (ye > 0 ? 1 : 0)) < 160
        },
        Re = [],
        Le = (ye, Ye) => {
          var te;
          Ye ? Re.push({
            ...ye,
            place: {
              join: Ye
            },
            preview: Me.groups[Ye],
            keepsCodeRoom: !0
          }) : (te = ye.place, CP(BP(GP(ee, Ne, te), Pe), qe) || Re.push({
            ...ye,
            keepsCodeRoom: !1
          }))
        },
        [me, he] = MN(Me.main),
        [ue, He] = MN(Me.code),
        Xe = {
          left: [Me.main.left + 10 + 20, he],
          right: [Me.main.left + Me.main.width - 10 - 20, he],
          top: [me, Me.main.top + 10 + 20],
          bottom: [me, Me.main.top + Me.main.height - 10 - 20]
        };
      for (const de of AP) {
        const ee = {
            dock: de
          },
          Pe = Me.docks[de],
          Ne = Ye(de) > 1 && Pe ? yN(Pe, wP(de)) : YN(de, Me),
          te = (0 === qe[de].length ? tN(de, Ne, Me, se(de)) : xe(de)) ? lN(ye, Ne, Me) : null,
          [le, Qe] = NN[de];
        Le({
          key: `edge-${de}`,
          kind: "edge",
          arrow: de,
          x: Xe[de][0],
          y: Xe[de][1],
          place: ee,
          preview: Ne
        }, te), Le({
          key: `compass-${de}`,
          kind: "compass",
          arrow: de,
          x: ue + 44 * le,
          y: He + 44 * Qe,
          place: ee,
          preview: Ne
        }, te)
      }
      for (const de of ye) {
        const ee = Me.groups[de];
        if (ee) {
          const [Pe, Ne] = MN(ee);
          Re.push({
            key: `tab-${de}`,
            kind: "tab",
            arrow: null,
            x: Pe,
            y: Ne,
            place: {
              join: de
            },
            preview: ee,
            keepsCodeRoom: !1
          })
        }
      }
      return Re
    }

    function QN(ee, Pe, Ne) {
      var Me, qe;
      return null !== (Me = null !== (qe = ee.find((ee => Math.abs(Pe - ee.x) <= 20 && Math.abs(Ne - ee.y) <= 20))) && void 0 !== qe ? qe : ee.find((ee => "tab" === ee.kind && (ee => {
        let {
          left: Me,
          top: qe,
          width: ye,
          height: Ye
        } = ee;
        return Pe >= Me && Pe <= Me + ye && Ne >= qe && Ne <= qe + Ye
      })(ee.preview)))) && void 0 !== Me ? Me : null
    }
    const xN = {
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

    function RN(ee) {
      let {
        drag: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Se.D)(), {
        main: Me,
        guides: qe,
        target: ye
      } = Pe, Ye = ee => ({
        left: ee.left - Me.left,
        top: ee.top - Me.top,
        width: ee.width,
        height: ee.height
      }), te = qe.some((ee => "compass" === ee.kind)), le = Pe.x - Me.left > Me.width - 200;
      return (0, ne.jsxs)("div", {
        className: "PanelDockGuides",
        children: [ye && (0, ne.jsx)("div", {
          className: "PanelDockPreview",
          style: Ye(ye.preview)
        }), te && (0, ne.jsx)(Le.e, {
          level: 2,
          className: "PanelDockCompassPlate",
          style: Ye(qN(Pe.code))
        }), qe.map((ee => {
          const Pe = ee.arrow && xN[ee.arrow];
          return (0, ne.jsxs)("div", {
            className: Fe()("PanelDockGuide", `PanelDockGuide-${ee.kind}`, {
              Targeted: ee === ye
            }),
            style: Ye({
              left: ee.x - 20,
              top: ee.y - 20,
              width: PN,
              height: PN
            }),
            children: [Pe && (0, ne.jsx)(Je.b, {
              name: Pe.name,
              flip: Pe.flip
            }), !Pe && (0, ne.jsx)(Je.b, {
              name: "layer-group"
            })]
          }, ee.key)
        })), (0, ne.jsxs)(Le.e, {
          level: 2,
          className: Fe()("PanelDockDragLabel", {
            Left: le
          }),
          style: {
            left: Pe.x - Me.left,
            top: Pe.y - Me.top
          },
          children: [Ne(vP[Pe.id]), ye && "join" in ye.place && (0, ne.jsx)("div", {
            className: "PanelDockDragNote",
            children: Ne(ye.keepsCodeRoom ? "codeEditorPanels:joinsForCode" : "codeEditorPanels:joins", {
              group: Ne(vP[ye.place.join])
            })
          })]
        })]
      })
    }
    var LN = Ne(55),
      mN = Ne(2197),
      hN = Ne(2398);

    function uN(ee, Pe) {
      (0, Me.useEffect)((() => {
        if (!ee) return;
        const Ne = ee => {
          if ("Escape" === ee.key) {
            if (!(0, mN.x)(Pe)) return;
            ee.stopPropagation(), ee.preventDefault(), Pe()
          } else Ne = ee.code, Object.entries(Xe.D).some((ee => {
            let [Pe, Me] = ee;
            const qe = LN.e[Pe];
            return qe.includes("ui") && !qe.includes("core") && Me.includes(Ne)
          })) && !(0, hN.isTextEntry)(ee.target) && ee.preventDefault();
          var Ne
        };
        window.addEventListener("keydown", Ne, !0);
        const Me = (0, mN.q)(Pe);
        return () => {
          window.removeEventListener("keydown", Ne, !0), Me()
        }
      }), [ee, Pe])
    }

    function HN(ee) {
      const {
        left: Pe,
        top: Ne,
        width: Me,
        height: qe
      } = ee.getBoundingClientRect();
      return {
        left: Pe,
        top: Ne,
        width: Me,
        height: qe
      }
    }

    function XN(ee) {
      var Pe, Ne;
      const Me = HN(ee.querySelector(".CodeEditorCentreRow")),
        qe = {
          main: HN(ee),
          centre: HN(ee.querySelector(".CodeEditorCentre")),
          code: Me,
          codeWidth: Me.width - (null !== (Pe = null === (Ne = ee.querySelector(".CodeEditorCentreRow > .CodeEditorFileTree")) || void 0 === Ne ? void 0 : Ne.getBoundingClientRect().width) && void 0 !== Pe ? Pe : 0),
          docks: {},
          groups: {}
        };
      for (const ye of ee.querySelectorAll("[data-dock]")) qe.docks[ye.dataset.dock] = HN(ye);
      for (const ye of ee.querySelectorAll("[data-group-front]")) qe.groups[ye.dataset.groupFront] = HN(ye);
      return qe
    }

    function dN(ee, Pe, Ne) {
      const [qe, ye] = (0, Me.useState)(null), Ye = (0, Me.useRef)({
        layout: ee,
        shown: Pe,
        onDrop: Ne
      });
      Ye.current = {
        layout: ee,
        shown: Pe,
        onDrop: Ne
      };
      const te = (0, Me.useRef)(null),
        le = (0, Me.useRef)(!1);
      uN(null !== qe, (0, Me.useCallback)((() => {
        var ee;
        null === (ee = te.current) || void 0 === ee || ee.call(te)
      }), []));
      const se = (0, Me.useCallback)(((ee, Pe) => {
        if (0 !== Pe.button || te.current) return;
        Pe.preventDefault();
        const Ne = Pe.currentTarget,
          Me = Ne.closest(".CodeEditorMainArea"),
          {
            pointerId: qe,
            clientX: se,
            clientY: Qe
          } = Pe;
        let xe = null;
        le.current = !1;
        const Re = Pe => {
            if (Pe.pointerId === qe) {
              if (!xe) {
                if (Math.hypot(Pe.clientX - se, Pe.clientY - Qe) < 6) return;
                const {
                  layout: Ne,
                  shown: qe
                } = Ye.current, ye = XN(Me);
                xe = {
                  id: ee,
                  x: 0,
                  y: 0,
                  main: ye.main,
                  code: ye.code,
                  guides: sN(Ne, qe, ee, ye),
                  target: null
                }, le.current = !0
              }
              Pe.preventDefault(), xe = {
                ...xe,
                x: Pe.clientX,
                y: Pe.clientY,
                target: QN(xe.guides, Pe.clientX, Pe.clientY)
              }, ye(xe)
            }
          },
          Le = Pe => {
            if (Pe.pointerId !== qe) return;
            const Ne = xe && QN(xe.guides, Pe.clientX, Pe.clientY);
            ue(), he(), Ne && Ye.current.onDrop(ee, Ne.place, Ne.keepsCodeRoom)
          },
          me = ee => {
            ee.pointerId === qe && He()
          },
          he = () => {
            setTimeout((() => {
              le.current = !1
            }))
          },
          ue = () => {
            te.current = null, window.removeEventListener("pointermove", Re), window.removeEventListener("pointerup", Le), window.removeEventListener("lostpointercapture", me), Ne.isConnected && Ne.hasPointerCapture(qe) && Ne.releasePointerCapture(qe), ye(null)
          },
          He = () => {
            ue(), le.current && window.addEventListener("pointerup", he, {
              once: !0
            })
          };
        te.current = He, Ne.setPointerCapture(qe), window.addEventListener("pointermove", Re), window.addEventListener("pointerup", Le), window.addEventListener("lostpointercapture", me)
      }), []);
      return {
        drag: qe,
        press: se,
        consumeClick: (0, Me.useCallback)((() => le.current), [])
      }
    }

    function VN() {
      const ee = (0, kP.l)(DP.d),
        [Pe, Ne] = (0, KP.C)(fP),
        Me = ee ? UP : Pe,
        qe = CP(Me, UP) ? null : () => {
          Ne(UP)
        };
      return {
        narrow: ee,
        layout: Me,
        setLayout: Ne,
        reset: qe
      }
    }

    function FN(ee) {
      const {
        layout: Pe
      } = VN();
      return function(ee, Pe) {
        const Ne = BP(ee, Pe);
        return AP.flatMap((ee => Ne[ee].map((ee => ee.active))))
      }(Pe, ee)
    }

    function SN(ee) {
      let {
        panels: Pe,
        worldExpanded: Ne,
        children: qe
      } = ee;
      const {
        t: ye
      } = (0, Se.D)(), {
        narrow: Ye,
        layout: te,
        setLayout: le
      } = VN(), se = !Ye && !Ne, Qe = JP.filter((ee => !1 !== Pe[ee])), xe = ee => Pe[ee], [Re] = (0, Me.useState)((() => new Map)), Le = (0, Me.useRef)(te), me = (0, Me.useRef)(null);
      CP(Le.current, te) || (me.current ??= function(ee) {
        const Pe = [],
          Ne = document.activeElement;
        let Me = null;
        for (const qe of ee) {
          for (const ee of qe.querySelectorAll("*")) 0 === ee.scrollTop && 0 === ee.scrollLeft || Pe.push([ee, ee.scrollTop, ee.scrollLeft]);
          Ne instanceof HTMLElement && qe.contains(Ne) && (Me = () => Ne)
        }
        return () => {
          var ee, Ne;
          for (const [Me, qe, ye] of Pe) Me.scrollTop = qe, Me.scrollLeft = ye;
          null === (ee = Me) || void 0 === ee || null === (Ne = ee()) || void 0 === Ne || Ne.focus({
            preventScroll: !0
          })
        }
      }(Re.values())), (0, Me.useLayoutEffect)((() => {
        var ee;
        Le.current = te, null === (ee = me.current) || void 0 === ee || ee.call(me), me.current = null
      }), [te]);
      const [he, ue] = (0, Me.useState)(null);
      (0, Me.useEffect)((() => {
        if (!he) return;
        const ee = setTimeout((() => {
          ue(null)
        }), 5e3);
        return () => {
          clearTimeout(ee)
        }
      }), [he]);
      const He = (0, Me.useCallback)(((ee, Pe) => {
          ue({
            front: ee,
            content: ye("codeEditorPanels:joinedForCode", {
              panel: ye(vP[ee]),
              group: ye(vP[Pe])
            })
          })
        }), [ye]),
        Xe = (0, Me.useCallback)(((ee, Pe, Ne) => {
          le(GP(fP.get(), ee, Pe)), Ne && "join" in Pe && He(ee, Pe.join)
        }), [le, He]),
        {
          drag: de,
          press: Ve,
          consumeClick: Ze
        } = dN(te, Qe, Xe),
        je = (0, Me.useRef)(null);
      je.current = (ee, Pe) => {
        const Ne = Pe.target;
        se && Ne.closest("[data-panel-drag]") && !Ne.closest("button, a, input, textarea, select, label, [role='button'], [data-pad-focusable]") && Ve(ee, Pe)
      };
      const Ke = ee => {
          let Pe = Re.get(ee);
          return Pe || (Pe = document.createElement("div"), Pe.className = "CodeEditorPanelHost", Pe.addEventListener("pointerdown", (Pe => {
            je.current(ee, Pe)
          })), Re.set(ee, Pe)), Pe
        },
        ze = (ee, Pe) => {
          const Ne = function(ee, Pe, Ne, Me) {
            const qe = EP(ee, Ne),
              ye = BP(ee, Pe)[qe],
              Ye = Me.groups[Ne];
            if (!ye.some((ee => 1 === ee.ids.length && ee.ids[0] === Ne)) || !Ye) return null;
            const te = wP(qe);
            return (ye.length > 1 ? (te ? Ye.height : Ye.width) < 160 : te ? Me.codeWidth < 280 : Me.code.height < 160) ? lN(Object.keys(Me.groups).filter((ee => ee !== Ne)), Ye, Me) : null
          }(Pe, Qe, ee, XN(Ke(ee).closest(".CodeEditorMainArea")));
          return Ne ? (He(ee, Ne), GP(Pe, ee, {
            join: Ne
          })) : Pe
        },
        We = (0, Me.useRef)(null),
        ke = Qe.join();
      (0, Me.useLayoutEffect)((() => {
        const ee = We.current;
        We.current = Qe;
        const Pe = Qe.filter((Pe => ee && !ee.includes(Pe)));
        if (Ye || 0 === Pe.length) return;
        const Ne = fP.get(),
          Me = Pe.reduce(rP, Ne),
          qe = 1 === Pe.length ? ze(Pe[0], Me) : Me;
        CP(qe, Ne) || le(qe)
      }), [ke, Ye]);
      const De = Object.fromEntries(Qe.map((ee => [ee, xe(ee).close]))),
        Je = BP(te, Qe),
        ve = ee => TP(te, ee.ids[0]).ids[0],
        pe = function(ee) {
          const Pe = Pe => ee[Pe].flatMap((ee => ee.ids)),
            Ne = ee => {
              const Ne = Pe(ee);
              return Ne.length > 0 ? OP.find((ee => {
                let [Pe] = ee;
                return Ne.includes(Pe)
              }))[1] : "0px"
            },
            Me = Pe("left").some((ee => "chat" !== ee));
          return {
            left: Ne("left"),
            right: Me ? `min(${Ne("right")}, calc(70% - ${Ne("left")}))` : Ne("right"),
            top: aP(Pe("top")),
            bottom: aP(Pe("bottom"))
          }
        }(Je),
        Ae = ee => Je[ee].length > 0 && (0, ne.jsx)(eN, {
          dock: ee,
          groups: Je[ee],
          groupKey: ve,
          size: pe[ee],
          hostFor: Ke,
          closers: De,
          worldExpanded: Ne,
          movable: se,
          onPress: Ve,
          consumeClick: Ze,
          activate: IP,
          hint: he
        });
      return (0, ne.jsxs)(ne.Fragment, {
        children: [Ae("left"), (0, ne.jsxs)("div", {
          className: Fe()("CodeEditorCentre", {
            HoldsWorld: [...Je.top, ...Je.bottom].some((ee => ee.ids.includes("worldView")))
          }),
          children: [Ae("top"), (0, ne.jsx)("div", {
            className: "CodeEditorCentreRow",
            children: qe
          }), Ae("bottom")]
        }), Ae("right"), de && (0, ne.jsx)(RN, {
          drag: de
        }), Qe.map((ee => (0, WP.createPortal)(xe(ee).content, Ke(ee), ee)))]
      })
    }

    function ZN(ee) {
      let {
        label: Pe,
        hint: Ne
      } = ee;
      return (0, ne.jsxs)("span", {
        className: "CodeEditorOptionText",
        children: [(0, ne.jsx)("span", {
          children: Pe
        }), (0, ne.jsx)("span", {
          className: "CodeEditorOptionHint",
          children: Ne
        })]
      })
    }

    function jN(ee) {
      let {
        label: Pe,
        hint: Ne,
        checked: Me,
        onChange: qe
      } = ee;
      return (0, ne.jsxs)("label", {
        className: "CodeEditorMoreOptionsRow CodeEditorOptionSwitch",
        children: [(0, ne.jsx)(ZN, {
          label: Pe,
          hint: Ne
        }), (0, ne.jsx)(SP.e, {
          checked: Me,
          onChange: ee => {
            qe(ee.target.checked)
          }
        })]
      })
    }

    function KN(ee) {
      let {
        setting: Pe,
        label: Ne,
        hint: Me
      } = ee;
      const [qe, ye] = (0, KP.C)(Pe);
      return (0, ne.jsx)(jN, {
        label: Ne,
        hint: Me,
        checked: qe,
        onChange: ye
      })
    }

    function zN() {
      const {
        t: ee
      } = (0, Se.D)(), Pe = (0, FP.b)(), Ne = (0, FP.e)();
      return Pe ? (0, ne.jsx)(ne.Fragment, {
        children: ["logs", "errors"].map((Me => {
          var qe;
          const ye = dP.p[Me],
            Ye = Pe.state.rules.find((ee => ee.key === ye));
          return Ye ? (0, ne.jsx)(jN, {
            label: ee("logs" === Me ? "codeEditorConsole:logsInChat" : "codeEditorConsole:errorsInChat"),
            hint: ee("codeEditorConsole:inChatHint"),
            checked: null !== (qe = Ne.get(ye)) && void 0 !== qe ? qe : !0 === Ye.value,
            onChange: ee => {
              Ne.hold(ye, ee, Pe.send({
                type: "setRule",
                key: ye,
                value: ee
              }, `rule:${ye}`))
            }
          }, ye) : null
        }))
      }) : null
    }

    function WN() {
      const {
        t: ee
      } = (0, Se.D)(), {
        reset: Pe
      } = VN();
      return Pe ? (0, ne.jsxs)("div", {
        className: "CodeEditorMoreOptionsRow",
        children: [(0, ne.jsx)(ZN, {
          label: ee("codeEditorPanels:panelLayout"),
          hint: ee("codeEditorPanels:panelLayoutHint")
        }), (0, ne.jsx)(ue.i, {
          className: "CodeEditorButton",
          onClick: Pe,
          children: ee("codeEditorPanels:resetLayout")
        })]
      }) : null
    }

    function kN(ee) {
      let {
        engine: Pe,
        onSetEngine: Ne,
        aiHints: Me,
        isWorldCode: qe,
        variation: ye
      } = ee;
      const {
        t: Ye
      } = (0, Se.D)(), [te] = (0, KP.C)(KP.k), {
        answer: le,
        hasPlayer: se
      } = (0, jP.h)(ZP.g);
      return (0, ne.jsxs)("div", {
        className: "CodeEditorMoreOptions",
        children: [(0, ne.jsx)(eP.b, {
          children: Ye("codeEditor:moreOptions")
        }), Pe && (0, ne.jsx)(jN, {
          label: Ye("codeEditorEngine:toggle"),
          hint: Ye("codeEditorEngine:toggleHint"),
          checked: "ses" === Pe,
          onChange: ee => {
            Ne(ee ? "ses" : "quickjs")
          }
        }), Me && (0, ne.jsx)(jN, {
          label: Ye("codeEditorAiHints:toggle"),
          hint: Ye("codeEditorAiHints:toggleHint"),
          checked: Me.shown,
          onChange: Me.setShown
        }), Me && se && (0, ne.jsx)(jN, {
          label: Ye("aiHelperSafetyCheck:toggle"),
          hint: Ye("aiHelperSafetyCheck:toggleHint"),
          checked: !0 === le,
          onChange: zP.f
        }), Me && KP.k.canChange && (0, ne.jsx)(jN, {
          label: Ye("codeEditorAiKeySafetyCheck:toggle"),
          hint: Ye("codeEditorAiKeySafetyCheck:toggleHint"),
          checked: te,
          onChange: zP.b
        }), (0, ne.jsx)(KN, {
          setting: KP.p,
          label: Ye("codeEditorConsole:errorNotes"),
          hint: Ye("codeEditorConsole:errorNotesHint")
        }), (0, ne.jsx)(KN, {
          setting: KP.x,
          label: Ye("codeEditorConsole:logNotes"),
          hint: Ye("codeEditorConsole:logNotesHint")
        }), qe && (0, ne.jsx)(KN, {
          setting: KP.A,
          label: Ye("codeEditorWhatRan:toggle"),
          hint: Ye("codeEditorWhatRan:toggleHint")
        }), (0, ne.jsx)(zN, {}), (0, ne.jsx)(WN, {}), ye && (0, ne.jsxs)("div", {
          className: "CodeEditorMoreOptionsRow",
          children: [(0, ne.jsx)(VP.e, {
            label: "codeEditor:variationLabel",
            children: (0, ne.jsx)(xP.b, {
              className: "CodeEditorVariationInput",
              maxLength: 32,
              defaultValue: ye.name,
              onValueChange: ye.setName,
              onEnter: ye.reload
            })
          }), (0, ne.jsx)(ue.D, {
            className: "CodeEditorButton",
            onClick: ye.reload,
            children: Ye("codeEditor:reloadAsVariation")
          })]
        })]
      })
    }
    var DN = Ne(1847),
      JN = Ne(38633),
      vN = Ne(38635);

    function pN(ee) {
      let {
        close: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Se.D)(), Me = [{
        name: Ne("codeEditor:welcomeTutorial"),
        tutorial: "welcome"
      }, {
        name: Ne("codeEditor:docsOverviewTutorial"),
        tutorial: "docsOverview"
      }, {
        name: Ne("codeEditorAiTutorial:tutorialName"),
        tutorial: "aiHelperOverview"
      }];
      return (0, ne.jsxs)("div", {
        className: "PromptGenericPopup CodeEditorTutorialsPopup",
        children: [(0, ne.jsx)(eP.b, {
          children: Ne("codeEditor:tutorialsTitle")
        }), (0, ne.jsx)("div", {
          className: "CodeEditorTutorialsList",
          children: Me.map((ee => (0, ne.jsx)(ue.e, {
            className: "CodeEditorTutorialsListButton",
            onClick: () => {
              Pe(), (0, vN.G)(ee.tutorial)
            },
            children: ee.name
          }, ee.tutorial)))
        })]
      })
    }
    var AN = Ne(37);

    function nN() {
      const {
        t: ee
      } = (0, Se.D)();
      return (0, ne.jsxs)("div", {
        className: "WinterGameJamDescription",
        children: [(0, ne.jsx)("p", {
          children: ee("winterGameJam:enter")
        }), (0, ne.jsx)("p", {
          children: ee("winterGameJam:prize")
        })]
      })
    }
    const UN = "winterGameJamPopupShown",
      wN = ["welcome", "docsOverview", "aiHelperOverview"];

    function EN(ee) {
      let {
        onExport: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Se.D)(), qe = (0, Me.useRef)(null), ye = (0, Me.useRef)(Pe);
      ye.current = Pe;
      const Ye = () => {
        AN.k.setItem(UN, !0), qe.current = function(ee) {
          let {
            onPublish: Pe
          } = ee;
          return pe.NotificationProvider.showCustomPopup({
            body: ee => (0, ne.jsx)(ve.m, {
              className: "WinterGameJamPopup",
              title: "winterGameJam:title",
              subtitle: (0, ne.jsx)(nN, {}),
              confirm: {
                text: "winterGameJam:publish",
                onClick: () => {
                  ee(), Pe()
                }
              }
            }),
            unlockPointerKey: "winterGameJam",
            middleScreenPopupContainerClassName: re.c
          })
        }({
          onPublish: () => {
            ye.current("Holiday")
          }
        })
      };
      return (0, Me.useEffect)((() => {
        const ee = () => {
          !0 === AN.k.getItem(UN) || wN.some((ee => null !== (0, vN.k)(ee))) || pe.NotificationProvider.hasPopup() || Ye()
        };
        let Pe = setTimeout(ee, 0);
        const Ne = () => {
            clearTimeout(Pe), Pe = setTimeout(ee, 0)
          },
          Me = (0, vN.I)(Ne),
          ye = pe.NotificationProvider.subscribePopupChanges(Ne);
        return () => {
          var ee;
          clearTimeout(Pe), Me(), ye(), null === (ee = qe.current) || void 0 === ee || ee.tearDownNotification()
        }
      }), []), (0, ne.jsxs)(ue.e, {
        className: "CodeEditorButton WinterGameJamButton",
        ariaLabel: Ne("winterGameJam:button"),
        onClick: Ye,
        children: [(0, ne.jsx)(Je.b, {
          name: "snowflake"
        }), (0, ne.jsx)("span", {
          className: "WinterGameJamButtonLabel",
          children: Ne("winterGameJam:button")
        })]
      })
    }
    var TN = Ne(804),
      oN = Ne(2610),
      gN = Ne(41825),
      GN = Ne(5609);
    const rN = (0, Me.forwardRef)((function(ee, Pe) {
      let {
        value: Ne,
        onChange: Me,
        onSubmit: qe,
        placeholder: ye,
        maxLength: Ye,
        rows: te = 2,
        allowNewLines: le = !1,
        onKeyDown: se,
        before: Qe
      } = ee;
      const {
        t: xe
      } = (0, Se.D)(), Re = "" !== Ne.trim(), Le = () => {
        Re && qe()
      };
      return (0, ne.jsxs)("div", {
        className: "PanelPromptInputRow",
        children: [Qe, (0, ne.jsx)("textarea", {
          ref: Pe,
          className: "PanelPromptInput",
          value: Ne,
          maxLength: Ye,
          rows: te,
          placeholder: ye,
          spellCheck: !1,
          autoComplete: "off",
          onChange: ee => {
            Me(le ? ee.target.value : ee.target.value.replace(/\r?\n/g, " "))
          },
          onKeyDown: ee => {
            ee.nativeEvent.isComposing || 229 === ee.nativeEvent.keyCode ? ee.stopPropagation() : "Escape" !== ee.key && (ee.stopPropagation(), null === se || void 0 === se || se(ee), ee.defaultPrevented || "Enter" !== ee.key || le && ee.shiftKey || (ee.preventDefault(), Le()))
          }
        }), (0, ne.jsx)(ue.e, {
          className: "PanelPromptSend",
          disabled: !Re,
          onClick: Le,
          ariaLabel: xe("codeEditorPanels:send"),
          children: (0, ne.jsx)(Je.b, {
            name: "arrow-up"
          })
        })]
      })
    }));

    function BN(ee) {
      let {
        inputRef: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Se.D)(), {
        messages: qe,
        reportedPlayers: ye,
        channel: Ye
      } = (0, GN.p)(), [te, le] = (0, Me.useState)(""), se = (0, Me.useRef)({
        stepsBack: 0,
        text: ""
      });
      return (0, ne.jsxs)("div", {
        className: "CodeEditorChatPanel",
        "data-replay-redact": !0,
        children: [(0, ne.jsx)("div", {
          className: "CodeEditorChatHeader",
          "data-panel-drag": !0,
          children: (0, ne.jsx)("span", {
            className: "CodeEditorChatTitle",
            children: Ne("codeEditorChat:title")
          })
        }), 0 === qe.length ? (0, ne.jsx)("div", {
          className: "CodeEditorChatEmpty",
          children: Ne("codeEditorChat:empty")
        }) : (0, ne.jsx)("div", {
          className: "ChatMessages CodeEditorChatMessages",
          children: (0, ne.jsx)(gN.c, {
            messages: qe,
            reportedPlayers: ye
          })
        }), (0, ne.jsx)(rN, {
          ref: Pe,
          value: te,
          onChange: le,
          onSubmit: () => {
            (0, GN.m)(te), le(""), se.current = {
              stepsBack: 0,
              text: ""
            }
          },
          maxLength: De.Hc,
          rows: 1,
          placeholder: Ye ? Ne("touchOnly" === (0, TN.d)() ? "codeEditorChat:channelPlaceholderTouch" : "codeEditorChat:channelPlaceholder", {
            channel: Ye.channelName
          }) : Ne("codeEditorChat:placeholder"),
          before: Ye && (0, ne.jsx)("button", {
            type: "button",
            className: "CodeEditorChatChannel",
            style: {
              backgroundColor: Ye.elementBgColor
            },
            onClick: () => {
              GN.d.selectNextChannel(), Pe.current.focus()
            },
            children: (0, ne.jsx)(oN.b, {
              text: Ye.elementContent
            })
          }),
          onKeyDown: ee => {
            const Pe = te === se.current.text;
            if ("ArrowUp" !== ee.key && "ArrowDown" !== ee.key || !Pe && "" !== te) "Tab" === ee.key && !ee.shiftKey && Ye && (ee.preventDefault(), GN.d.selectNextChannel());
            else {
              ee.preventDefault();
              const Ne = Pe ? se.current.stepsBack : 0;
              se.current = (0, GN.i)(Ne + ("ArrowUp" === ee.key ? 1 : -1)), le(se.current.text)
            }
          }
        })]
      })
    }
    var CN = Ne(23),
      fN = Ne(2614),
      IN = Ne(1668);
    class iN {
      constructor(ee, Pe, Ne) {
        this.measure = ee, this.apply = Pe, this.now = Ne, this.last = null, this.resizedAt = -1 / 0, this.resizing = !1, this.stretchedAt = null
      }
      get rect() {
        var ee, Pe;
        return null !== (ee = null === (Pe = this.last) || void 0 === Pe ? void 0 : Pe.rect) && void 0 !== ee ? ee : null
      }
      sync() {
        const ee = function(ee) {
          const Pe = Math.round(ee.left),
            Ne = Math.round(ee.top);
          return {
            left: Pe,
            top: Ne,
            width: Math.round(ee.right) - Pe,
            height: Math.round(ee.bottom) - Ne
          }
        }(this.measure());
        if (ee.width <= 0 || ee.height <= 0) return;
        const Pe = this.now(),
          Ne = this.last;
        let Me = {
          width: ee.width,
          height: ee.height
        };
        null === Ne || ee.width === Ne.rect.width && ee.height === Ne.rect.height || (this.resizing = Pe - this.resizedAt < 100, this.resizedAt = Pe);
        const qe = null !== Ne && this.resizing && Pe - this.resizedAt < 100 && (ee.width !== Ne.bufferSize.width || ee.height !== Ne.bufferSize.height);
        qe && (this.stretchedAt ??= Pe), qe && Pe - this.stretchedAt < 250 ? Me = Ne.bufferSize : this.stretchedAt = null;
        const ye = {
          rect: ee,
          bufferSize: Me
        };
        var Ye, te;
        null !== Ne && (te = ye, (Ye = Ne).rect.left === te.rect.left && Ye.rect.top === te.rect.top && Ye.rect.width === te.rect.width && Ye.rect.height === te.rect.height && Ye.bufferSize.width === te.bufferSize.width && Ye.bufferSize.height === te.bufferSize.height) || (this.last = ye, this.apply(ye))
      }
      stop() {
        null !== this.last && (this.last = null, this.apply(null))
      }
    }

    function ON(ee) {
      const {
        style: Pe
      } = document.documentElement;
      for (const [Ne, Me] of [
          ["--worldViewLeft", null === ee || void 0 === ee ? void 0 : ee.left],
          ["--worldViewTop", null === ee || void 0 === ee ? void 0 : ee.top],
          ["--worldViewWidth", null === ee || void 0 === ee ? void 0 : ee.width],
          ["--worldViewHeight", null === ee || void 0 === ee ? void 0 : ee.height]
        ]) void 0 === Me ? Pe.removeProperty(Ne) : Pe.setProperty(Ne, `${Me}px`)
    }
    var cN = Ne(1663);

    function aN(ee) {
      return (0, cN.v)().some((Pe => Pe !== ee))
    }

    function bN(ee, Pe) {
      return ee.map((ee => Pe ? String(ee) : ee.toFixed(1))).join(", ")
    }

    function eM(ee) {
      let {
        freeCamera: Pe,
        picking: Ne,
        hovered: qe
      } = ee;
      const {
        t: ye
      } = (0, Se.D)(), Ye = (0, Me.useRef)(null), le = (0, Me.useRef)(null);
      return (0, Me.useEffect)((() => {
        const ee = (ee, Pe) => {
            ee.textContent !== Pe && (ee.textContent = Pe)
          },
          Ne = () => {
            const Ne = Pe ? te.gameBridge.lookup("freeCameraPos", null) : null;
            ee(Ye.current, bN(null !== Ne && void 0 !== Ne ? Ne : te.gameBridge.lookup("localPos", null), !1));
            const Me = te.gameBridge.lookup("targetedBlockPos", null);
            ee(le.current, Me ? bN(Me, !0) : "-")
          };
        return Ne(), (0, IN.cb)(Ne)
      }), [Pe]), (0, ne.jsxs)("div", {
        className: "WorldPanelCoordinates",
        children: [(0, ne.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: ye(Pe ? "codeEditorWorld:camera" : "codeEditorWorld:position")
        }), (0, ne.jsx)("span", {
          ref: Ye
        }), (0, ne.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: ye("codeEditorWorld:lookingAt")
        }), (0, ne.jsx)("span", {
          ref: le,
          hidden: Ne
        }), Ne && (0, ne.jsxs)(ne.Fragment, {
          children: [(0, ne.jsx)("span", {
            children: qe ? bN(qe.pos, !0) : "-"
          }), qe && (0, ne.jsx)("span", {
            className: "WorldPanelCoordsName",
            children: qe.name
          })]
        })]
      })
    }
    var PM = Ne(42261),
      NM = Ne(1989);

    function MM(ee) {
      const Pe = ee.currentTarget.getBoundingClientRect();
      return {
        x: (ee.clientX - Pe.left) / Pe.width,
        y: (ee.clientY - Pe.top) / Pe.height
      }
    }

    function qM(ee) {
      const [Pe, Ne] = (0, Me.useState)(!1), [qe, ye] = (0, Me.useState)(null), Ye = (0, Me.useRef)(null);
      (0, Me.useEffect)((() => {
        if (!Pe) return;
        let ee = null,
          Ne = null,
          Me = 1 / 0;
        const qe = (0, IN.$)((Pe => {
          Me += Pe;
          const qe = Ye.current;
          if (qe === Ne && Me < 100) return;
          Ne = qe, Me = 0;
          const le = qe && te.gameBridge.lookup("blockAtViewPoint", qe);
          var se, Qe;
          (se = le) === (Qe = ee) || null !== se && null !== Qe && se.name === Qe.name && (0, PM.i)(se.pos, Qe.pos) && (0, PM.i)(se.normal, Qe.normal) || (ee = le, ye(le), te.gameBridge.send("setBlockHighlight", le))
        }));
        return () => {
          qe(), null !== ee && te.gameBridge.send("setBlockHighlight", null), ye(null)
        }
      }), [Pe]);
      const le = (0, Me.useCallback)((() => {
        Ne(!1)
      }), []);
      uN(Pe, le);
      const se = Me => {
          if (!Pe) return;
          const qe = te.gameBridge.lookup("blockAtViewPoint", MM(Me));
          null !== qe && (Ne(!1), ee(qe.pos))
        },
        Qe = Pe ? (0, NM.h)(se, "pointerup") : null,
        xe = {
          onPointerDown: ee => {
            null === Qe || void 0 === Qe || Qe.onPointerDown(ee)
          },
          onPointerMove: ee => {
            Ye.current = MM(ee)
          },
          onPointerLeave: () => {
            Ye.current = null
          },
          onPointerUp: null === Qe || void 0 === Qe ? void 0 : Qe.onPointerUp,
          onClick: ee => {
            "pointerType" in ee.nativeEvent && "touch" === ee.nativeEvent.pointerType || se(ee)
          }
        };
      return {
        picking: Pe,
        setPicking: Ne,
        hovered: qe,
        slotHandlers: xe
      }
    }

    function yM(ee) {
      te.gameBridge.send("setFreeCameraMovesFly", ee)
    }

    function YM(ee) {
      let {
        shown: Pe,
        inView: Ne,
        setShown: Ye,
        canInsertCode: te,
        unlock: le
      } = ee;
      const {
        t: se
      } = (0, Se.D)(), {
        isTouchScreen: xe
      } = (0, CN.m)(["isTouchScreen"]), Re = (0, Me.useRef)(null), Le = (0, Me.useCallback)((() => {
        var ee;
        null === (ee = Re.current.closest(".CodeEditorBg").querySelector(".cm-content")) || void 0 === ee || ee.focus()
      }), []), {
        control: me,
        take: He,
        release: Xe,
        blocked: de
      } = function(ee, Pe) {
        const [Ne, qe] = (0, Me.useState)("none"), Ye = (0, Me.useRef)("none"), [te, le] = (0, Me.useState)(!1), se = ee => {
          Ye.current = ee, qe(ee)
        }, Qe = (0, Me.useCallback)((() => {
          const Ne = Ye.current;
          "none" !== Ne && (se("none"), (0, cN.A)(Pe.request), "mouse" === Ne && ee())
        }), [ee, Pe]), xe = (0, Me.useCallback)((ee => {
          aN(Pe.request) ? le(!0) : (se("mouse" === ee && "touchOnly" !== (0, TN.d)() ? "mouse" : "touch"), (0, cN.w)(Pe.request))
        }), [Pe]);
        return (0, ye.i)("pointerLockUpdate", (ee => {
          ee && "touch" === Ye.current && "touchOnly" !== (0, TN.d)() ? se("mouse") : ee || "mouse" !== Ye.current || Qe()
        })), (0, Me.useEffect)((() => {
          if (!te) return;
          const ee = () => {
            aN(Pe.request) || le(!1)
          };
          return ee(), (0, cN.r)(ee)
        }), [te, Pe]), uN("none" !== Ne, Qe), (0, Me.useEffect)((() => {
          if ("none" === Ne) return;
          const ee = ee => {
            (0, hN.isTextEntry)(ee.target) && Qe()
          };
          return document.addEventListener("focusin", ee), () => {
            document.removeEventListener("focusin", ee)
          }
        }), [Ne, Qe]), (0, Me.useEffect)((() => (document.addEventListener("pointerlockerror", Qe), () => {
          document.removeEventListener("pointerlockerror", Qe)
        })), [Qe]), (0, Me.useEffect)((() => () => {
          "none" !== Ye.current && Pe.wanted() && (0, cN.A)(Pe.request)
        }), [Pe]), {
          control: Ne,
          take: xe,
          release: Qe,
          blocked: te
        }
      }(Le, le), Ve = (0, kP.l)(DP.d);
      (0, Me.useEffect)((() => {
        "touch" !== me || "shown" !== Pe || Ve ? "none" === me && "expanded" === Pe && Ye("shown") : Ye("expanded")
      }), [me, Ve]),
      function(ee, Pe, Ne) {
        const qe = (0, Me.useRef)(Pe);
        qe.current = Pe;
        const ye = (0, Me.useRef)(null);
        (0, Me.useLayoutEffect)((() => {
          if (!Ne) return;
          const Pe = new iN((() => ee.current.getBoundingClientRect()), (ee => {
            var Pe;
            "none" !== qe.current && ON(null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.rect) && void 0 !== Pe ? Pe : null), (0, IN.eb)().setGameView(ee)
          }), (() => performance.now()));
          ye.current = Pe, Pe.sync();
          const Me = (0, IN.X)((() => {
            Pe.sync()
          }));
          return () => {
            Me(), CN.d.set({
              worldPanelHud: null
            }), Pe.stop(), ye.current = null
          }
        }), [ee, Ne]), (0, Me.useLayoutEffect)((() => {
          const ee = ye.current;
          ee && (ee.sync(), ON("none" === Pe ? null : ee.rect), CN.d.set({
            worldPanelHud: Pe
          }))
        }), [Pe, Ne])
      }(Re, "touch" === me ? "touchControls" : "none", Ne), (0, Me.useEffect)((() => {
        Ne || Xe()
      }), [Ne, Xe]);
      const {
        picking: Ze,
        setPicking: je,
        hovered: Ke,
        slotHandlers: {
          onPointerDown: ze,
          ...We
        }
      } = qM((ee => {
        qe.l.Dx("CodeEditorInsertText", {
          text: `[${ee.join(", ")}]`,
          focus: !xe
        }), (0, DP.d)() && Ye("hidden")
      })), ke = function() {
        const {
          allowed: ee,
          movesFly: Pe
        } = (0, Qe.m)("freeCamera"), Ne = (0, Me.useRef)(Pe), qe = (0, Me.useRef)(Pe);
        return qe.current !== Pe && (qe.current = Pe, Ne.current = Pe), (0, Me.useEffect)((() => () => {
          Ne.current && yM(!1)
        }), []), {
          allowed: ee,
          on: Pe,
          toggle: () => {
            Ne.current = !Pe, yM(!Pe)
          }
        }
      }(), De = (0, he.j)("hideCoordinates"), ve = (0, Qe.m)("localPlayerAlive"), pe = !ve || de;
      (0, Me.useEffect)((() => {
        ve || Xe()
      }), [ve, Xe]), (0, Me.useEffect)((() => {
        !pe && te && Ne || je(!1)
      }), [pe, te, Ne, je]);
      const Ae = ke.on ? ue.m : ue.e,
        Ue = Ze ? ue.m : ue.e;
      return (0, ne.jsxs)("div", {
        className: "WorldPanel",
        children: [(0, ne.jsxs)("div", {
          className: "WorldPanelHeader",
          "data-panel-drag": !0,
          children: [(0, ne.jsx)("span", {
            className: "WorldPanelTitle",
            children: se("codeEditorWorld:title")
          }), "touch" === me && !Ve && (0, ne.jsx)(ue.e, {
            className: "WorldPanelButton",
            onClick: Xe,
            children: se("codeEditorWorld:backToCode")
          }), !pe && ke.allowed && !xe && (0, ne.jsx)(DN.i, {
            tooltipInner: se("codeEditorWorld:freeCameraTooltip"),
            hoverOnly: !0,
            children: (0, ne.jsx)(Ae, {
              className: "WorldPanelButton",
              ariaPressed: ke.on,
              ariaLabel: se("codeEditorWorld:freeCamera"),
              onClick: ke.toggle,
              children: (0, ne.jsx)(Je.b, {
                name: "video"
              })
            })
          }), !pe && te && (0, ne.jsx)(DN.i, {
            tooltipInner: se("codeEditorWorld:pickTooltip"),
            hoverOnly: !0,
            children: (0, ne.jsxs)(Ue, {
              className: "WorldPanelButton",
              ariaPressed: Ze,
              onClick: () => {
                Xe(), je(!Ze)
              },
              children: [(0, ne.jsx)(Je.b, {
                name: "crosshairs"
              }), se("codeEditorWorld:pick")]
            })
          })]
        }), !De && (0, ne.jsx)(eM, {
          freeCamera: ke.on,
          picking: Ze,
          hovered: Ke
        }), (0, ne.jsxs)("div", {
          ref: Re,
          className: Fe()("WorldPanelSlot", {
            TouchControl: "touch" === me,
            Picking: Ze
          }),
          onPointerDown: ee => {
            0 !== ee.button || pe || Ze || He(ee.pointerType), ze(ee)
          },
          ...We,
          children: [!pe && !Ze && (0, ne.jsx)("div", {
            className: "WorldPanelCrosshair",
            children: "+"
          }), !pe && "touch" !== me && (0, ne.jsxs)("div", {
            className: "WorldPanelHint",
            children: [Ze && se(xe ? "codeEditorWorld:tapToPick" : "codeEditorWorld:clickToPick"), !Ze && "none" === me && !ke.on && se(xe ? "codeEditorWorld:tapToPlay" : "codeEditorWorld:clickToPlay"), !Ze && "none" === me && ke.on && se("codeEditorWorld:clickToFly"), "mouse" === me && (0, ne.jsxs)(ne.Fragment, {
              children: [(0, ne.jsx)(fN.e, {
                noaAction: "OpenLobbyLeaderboard"
              }), se("codeEditorWorld:backToCode")]
            })]
          }), pe && (0, ne.jsxs)("div", {
            className: "WorldPanelWaiting",
            children: [(0, ne.jsx)("span", {
              children: se(ve ? "codeEditorWorld:gameWaiting" : "codeEditorWorld:died")
            }), (0, ne.jsx)(ue.e, {
              onClick: mN.e,
              children: se("codeEditorWorld:toGame")
            })]
          })]
        })]
      })
    }
    var tM = Ne(5060),
      lM = Ne(4825),
      sM = Ne(42265),
      QM = Ne(42274);

    function xM(ee) {
      return "notStarted" === ee.verdict || "failed" === ee.verdict || "notRun" === ee.verdict
    }

    function RM(ee, Pe) {
      return "pending" === Pe.verdict ? ee("codeEditorConsole:blockRunPending", {
        n: Pe.id
      }) : "failed" === Pe.verdict ? ee("codeEditorConsole:blockRunFailed", {
        n: Pe.id
      }) : "notRun" === Pe.verdict ? void 0 === Pe.reason ? ee("codeEditorConsole:blockRunNotRun", {
        n: Pe.id
      }) : ee("codeEditorConsole:blockRunNotRunBecause", {
        n: Pe.id,
        reason: Pe.reason
      }) : ee("codeEditorConsole:blockRunRan", {
        n: Pe.id
      })
    }

    function LM(ee, Pe) {
      return "pending" === Pe.verdict ? ee("codeEditorConsole:runPending", {
        n: Pe.id
      }) : xM(Pe) ? ee("failed" === Pe.verdict ? "codeEditorConsole:runFailed" : "codeEditorConsole:runNotStarted", {
        n: Pe.id
      }) : "unchanged" === Pe.verdict ? ee("codeEditorConsole:runUnchanged", {
        n: Pe.id
      }) : Pe.callbacks.length > 0 ? ee("codeEditorConsole:runRunning", {
        n: Pe.id,
        callbacks: Pe.callbacks.join(", ")
      }) : ee("codeEditorConsole:runRunningNoCallbacks", {
        n: Pe.id
      })
    }
    const mM = (0, Me.memo)((function(ee) {
      let {
        entry: Pe,
        goToLine: Ne
      } = ee;
      const {
        t: qe
      } = (0, Se.D)(), [ye, Ye] = (0, Me.useState)(!1), te = (0, dP.m)(Pe.kind), {
        location: le
      } = Pe;
      return (0, ne.jsxs)("div", {
        className: Fe()("ConsoleRow", {
          ConsoleRowError: te,
          ConsoleRowNotice: "notice" === Pe.kind,
          ConsoleRowResult: "result" === Pe.kind
        }),
        children: [(0, ne.jsxs)("div", {
          className: "ConsoleRowMain",
          children: [void 0 !== Pe.callback && (0, ne.jsx)("span", {
            className: "ConsoleRowCallback",
            children: Pe.callback
          }), (0, ne.jsx)("span", {
            className: "ConsoleRowText",
            children: te ? (0, sM.c)(Pe.text, void 0, void 0 === Pe.callback).text : Pe.text
          }), Pe.count > 1 && (0, ne.jsxs)("span", {
            className: "ConsoleRowCount",
            "aria-label": qe("codeEditorConsole:repeats", {
              count: Pe.count
            }),
            children: ["\xd7", Pe.count]
          }), le && (0, ne.jsx)("button", {
            type: "button",
            className: "ConsoleRowLine",
            "aria-label": Pe.codeBlock ? qe("codeEditorConsole:goToBlockLine", {
              line: le.line
            }) : qe("codeEditorConsole:goToLine", {
              path: le.path,
              line: le.line
            }),
            onClick: () => {
              Ne(le)
            },
            children: Pe.codeBlock ? qe("codeEditorConsole:blockLine", {
              line: le.line
            }) : `${le.path}:${le.line}`
          }), te && (0, ne.jsx)("button", {
            type: "button",
            className: "ConsoleRowDetails",
            "aria-expanded": ye,
            onClick: () => {
              Ye(!ye)
            },
            children: qe(ye ? "codeEditorConsole:hideDetails" : "codeEditorConsole:showDetails")
          })]
        }), ye && (0, ne.jsx)("pre", {
          className: "ConsoleRowRaw",
          children: Pe.text
        })]
      })
    }));

    function hM(ee) {
      var Pe;
      let {
        state: Ne,
        filter: qe,
        codeBlock: ye,
        goToLine: Ye
      } = ee;
      const {
        t: te
      } = (0, Se.D)(), le = (0, Me.useRef)(null), se = (0, Me.useRef)(!0), Qe = (0, Me.useRef)(0);
      (0, Me.useLayoutEffect)((() => {
        const ee = le.current;
        se.current && (ee.scrollTop = ee.scrollHeight)
      }), [Ne.entries, Ne.runs, qe]), (0, Me.useEffect)((() => {
        const ee = le.current,
          Pe = new ResizeObserver((() => {
            se.current && (ee.scrollTop = ee.scrollHeight)
          }));
        return Pe.observe(ee), () => {
          Pe.disconnect()
        }
      }), []);
      const xe = new Map;
      for (const Me of Ne.entries) {
        if (!(0, QM.e)(Me, qe)) continue;
        const ee = xe.get(Me.runId);
        ee ? ee.push(Me) : xe.set(Me.runId, [Me])
      }
      const Re = ee => (0, ne.jsx)(mM, {
        entry: ee,
        goToLine: Ye
      }, ee.id);
      return (0, ne.jsx)("div", {
        className: "ConsoleListView",
        children: (0, ne.jsxs)("div", {
          ref: le,
          className: "ConsoleList",
          onScroll: ee => {
            const Pe = ee.currentTarget,
              Ne = Pe.scrollTop < Qe.current;
            Qe.current = Pe.scrollTop, se.current = Pe.scrollHeight - Pe.scrollTop - Pe.clientHeight < 8 || se.current && !Ne
          },
          children: [(null !== (Pe = xe.get(0)) && void 0 !== Pe ? Pe : []).map(Re), Ne.runs.map((ee => {
            var Pe;
            return (0, ne.jsxs)(Me.Fragment, {
              children: [(0, ne.jsx)("div", {
                className: Fe()("ConsoleRunDivider", {
                  ConsoleRunFailed: xM(ee)
                }),
                children: ye ? RM(te, ee) : LM(te, ee)
              }), (null !== (Pe = xe.get(ee.id)) && void 0 !== Pe ? Pe : []).map(Re)]
            }, ee.id)
          }))]
        })
      })
    }

    function uM(ee) {
      let {
        store: Pe,
        codeBlock: Ne,
        run: qe,
        goToLine: ye
      } = ee;
      const {
        t: Ye
      } = (0, Se.D)(), te = (0, lM.e)(Pe), [le, se] = (0, Me.useState)("all"), Qe = 0 === te.entries.length && 0 === te.runs.length;
      return (0, ne.jsxs)("div", {
        className: "CodeEditorConsolePanel",
        "data-replay-redact": !0,
        children: [(0, ne.jsxs)("div", {
          className: "CodeEditorConsoleHeader",
          "data-panel-drag": !0,
          children: [(0, ne.jsx)("span", {
            className: "CodeEditorConsoleTitle",
            children: Ye("codeEditorConsole:title")
          }), qe && (0, ne.jsx)(DN.i, {
            tooltipInner: Ye(Ne ? "codeEditorConsole:blockRunTooltip" : "codeEditorConsole:runTooltip"),
            hoverOnly: !0,
            children: (0, ne.jsxs)(ue.m, {
              className: "CodeEditorConsoleButton",
              onClick: qe,
              children: [(0, ne.jsx)(Je.b, {
                name: "play"
              }), Ye("codeEditorConsole:run")]
            })
          }), (0, ne.jsx)(DN.i, {
            tooltipInner: Ye("codeEditorConsole:clearTooltip"),
            hoverOnly: !0,
            children: (0, ne.jsx)(ue.e, {
              className: "CodeEditorConsoleButton",
              ariaLabel: Ye("codeEditorConsole:clear"),
              onClick: () => {
                Pe.clear()
              },
              children: (0, ne.jsx)(Je.b, {
                name: "trash-can"
              })
            })
          })]
        }), (0, ne.jsx)("div", {
          className: "CodeEditorConsoleFilters",
          children: (0, ne.jsx)(tM.d, {
            options: [{
              value: "all",
              label: Ye("codeEditorConsole:filterAll")
            }, {
              value: "errors",
              label: Ye("codeEditorConsole:filterErrors")
            }, {
              value: "logs",
              label: Ye("codeEditorConsole:filterLogs")
            }],
            value: le,
            onChange: se,
            ariaLabel: Ye("codeEditorConsole:filterLabel"),
            keepsFocus: !0
          })
        }), Qe && (0, ne.jsx)("div", {
          className: "CodeEditorConsoleEmpty",
          children: Ye(qe ? Ne ? "codeEditorConsole:blockEmpty" : "codeEditorConsole:empty" : "codeEditorConsole:emptyViewOnly")
        }), !Qe && (0, ne.jsx)(hM, {
          state: te,
          filter: le,
          codeBlock: Ne,
          goToLine: ye
        })]
      })
    }
    var HM = Ne(42280);

    function XM(ee) {
      let {
        store: Pe,
        codeBlock: Ne,
        run: qe,
        goToLine: ye
      } = ee;
      const [Ye, te] = (0, KP.C)(KP.l), le = null !== Pe && Ye, se = (0, Me.useCallback)((() => {
        te(!0), IP("console")
      }), [te]), Qe = (0, Me.useCallback)((() => {
        te(!1)
      }), [te]), xe = (0, Me.useCallback)((() => {
        Ye ? Qe() : se()
      }), [Ye, Qe, se]);
      (0, Me.useEffect)((() => {
        if (null !== Pe) return function(ee, Pe, Ne) {
          var Me, qe;
          if (!Pe) {
            let ee = 0;
            return HM.d.subscribeErrors((Pe => {
              let {
                mine: Me,
                runId: qe
              } = Pe;
              Me && qe !== ee && !(0, DP.d)() && (ee = qe, Ne())
            }))
          }
          let ye = null !== (Me = null === (qe = ee.getState().runs.at(-1)) || void 0 === qe ? void 0 : qe.id) && void 0 !== Me ? Me : 0;
          return ee.subscribe((() => {
            const Pe = ee.getState().runs.at(-1);
            "failed" !== (null === Pe || void 0 === Pe ? void 0 : Pe.verdict) || Pe.id === ye || (0, DP.d)() || (ye = Pe.id, Ne())
          }))
        }(Pe, Ne, se)
      }), [Pe, Ne, se]);
      const Re = (0, Me.useCallback)((ee => {
        let {
          path: Pe,
          line: Ne,
          column: Me
        } = ee;
        ye(Pe, Ne, void 0 === Me ? void 0 : Me - 1)
      }), [ye]);
      return {
        shown: le,
        toggle: xe,
        close: Qe,
        render: () => Pe && (0, ne.jsx)(uM, {
          store: Pe,
          codeBlock: Ne,
          run: qe,
          goToLine: Re
        })
      }
    }
    var dM = Ne(5618),
      VM = Ne(3437),
      FM = Ne(42291),
      SM = Ne(42287),
      ZM = Ne(42289);

    function jM(ee) {
      return ee.join(",")
    }
    const KM = {
      entries: [],
      runs: [],
      activity: null
    };
    class zM {
      constructor() {
        this.state = KM, this.nextRunId = 1, this.merger = new SM.c, this.listeners = new Set, this.getState = () => this.state, this.subscribe = ee => (this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }), this.clear = () => {
          this.merger.forgetRepeats();
          const ee = this.state.runs.at(-1);
          this.setState({
            ...this.state,
            entries: [],
            runs: this.state.runs.filter((Pe => Pe === ee || (0, QM.g)(Pe)))
          })
        }
      }
      startRun(ee) {
        this.merger.forgetRepeats();
        const Pe = {
            id: this.nextRunId++,
            startedAt: ee,
            verdict: "pending",
            callbacks: [],
            mine: !0
          },
          Ne = [...this.state.runs, Pe],
          Me = Ne.length > 50 ? Ne[0].id : null;
        return this.setState({
          ...this.state,
          runs: null === Me ? Ne : Ne.slice(1),
          entries: null === Me ? this.state.entries : this.state.entries.filter((ee => ee.runId > Me))
        }), Pe
      }
      settle(ee, Pe) {
        const Ne = this.state.runs.find((Pe => {
          let {
            id: Ne
          } = Pe;
          return Ne === ee
        }));
        Ne && (0, QM.g)(Ne) && this.setState({
          ...this.state,
          runs: this.state.runs.map((ee => ee === Ne ? {
            ...ee,
            ...Pe
          } : ee))
        })
      }
      addLine(ee, Pe, Ne) {
        var Me, qe, ye;
        const Ye = null === (Me = Pe.codeBlock) || void 0 === Me ? void 0 : Me.line,
          te = void 0 === Ye ? Pe : {
            ...Pe,
            location: {
              path: FM.d,
              line: Ye
            }
          },
          le = null !== (qe = null === (ye = this.state.runs.at(-1)) || void 0 === ye ? void 0 : ye.id) && void 0 !== qe ? qe : 0,
          {
            entries: se,
            runs: Qe
          } = this.merger.add(this.state.entries, this.state.runs, te, ee, le, Ne);
        this.setState({
          ...this.state,
          entries: se,
          runs: Qe
        })
      }
      setState(ee) {
        this.state = ee;
        for (const Pe of this.listeners) Pe()
      }
    }
    const WM = new class {
      constructor(ee) {
        this.deps = ee, this.blocks = new Map, this.leaveArmed = !1, ee.source.subscribeChat((ee => {
          this.addLine(ee)
        })), ee.source.subscribeRuns((ee => {
          this.settleRun(ee)
        }))
      }
      forBlock(ee) {
        return this.blockAt(ee)
      }
      startRun(ee) {
        const Pe = this.blockAt(ee),
          Ne = Pe.startRun(this.deps.now());
        return this.deps.setTimeout((() => {
          Pe.settle(Ne.id, {
            verdict: "notRun"
          })
        }), HM.c), Ne.id
      }
      blockAt(ee) {
        this.armLeave();
        const Pe = jM(ee);
        let Ne = this.blocks.get(Pe);
        return Ne || (Ne = new zM, this.blocks.set(Pe, Ne)), Ne
      }
      armLeave() {
        this.leaveArmed || (this.leaveArmed = !0, this.deps.onNextLeave((() => {
          this.leaveArmed = !1, this.blocks.clear()
        })))
      }
      settleRun(ee) {
        var Pe;
        null === (Pe = this.blocks.get(jM(ee.pos))) || void 0 === Pe || Pe.settle(ee.runId, {
          verdict: ee.verdict,
          ..."notRun" === ee.verdict && null !== ee.reason ? {
            reason: ee.reason
          } : {}
        })
      }
      addLine(ee) {
        let {
          content: Pe,
          worldCodeOutput: Ne
        } = ee;
        var Me;
        null !== Ne && void 0 !== Ne && Ne.codeBlock && (null === (Me = this.blocks.get(jM(Ne.codeBlock.pos))) || void 0 === Me || Me.addLine((0, dM.c)(Pe), Ne, this.deps.now()))
      }
    }({
      source: new ZM.e,
      onNextLeave: VM.e,
      now: Date.now,
      setTimeout: (ee, Pe) => {
        window.setTimeout(ee, Pe)
      }
    });

    function kM(ee) {
      let {
        xR: Pe,
        setWorld: Ne,
        toggleWorld: Me,
        aiShown: qe,
        closeAi: ye
      } = ee;
      const {
        t: Ye
      } = (0, Se.D)(), te = qe ? "ai" : "hidden" !== Pe ? "world" : "code", le = [{
        value: "code",
        label: Ye("codeEditorWorld:codePane")
      }, {
        value: "world",
        label: Ye("codeEditorWorld:title")
      }];
      qe && le.push({
        value: "ai",
        label: Ye("codeEditorWorld:aiPane")
      });
      return (0, ne.jsx)("div", {
        className: "CodeEditorPaneSwitch",
        children: (0, ne.jsx)(tM.d, {
          options: le,
          value: te,
          onChange: ee => {
            "world" !== ee ? (qe && ye(), Ne("hidden")) : "hidden" === Pe ? Me() : ye()
          },
          ariaLabel: Ye("codeEditorWorld:panes"),
          keepsFocus: !0
        })
      })
    }
    var DM = Ne(1639),
      JM = Ne(2957);

    function vM(ee) {
      let {
        forceOpen: Pe,
        children: Ne
      } = ee;
      const {
        t: qe
      } = (0, Se.D)(), [ye, Ye] = (0, Me.useState)(!1), te = ye || Pe, le = (0, Me.useRef)(null), se = (0, Me.useRef)(null), Qe = (0, Me.useCallback)((() => {
        Ye(!1)
      }), []);
      return (0, JM.c)(le, Qe), uN(ye, Qe), (0, DM.m)("popup", se, Qe, te), (0, ne.jsxs)("div", {
        ref: le,
        className: "CodeEditorWindowsMenu",
        children: [(0, ne.jsx)(DN.i, {
          tooltipInner: qe("codeEditorPanels:windowsTooltip"),
          placement: "top",
          hideTooltip: te,
          children: (0, ne.jsxs)(ue.D, {
            className: "CodeEditorButton",
            ariaExpanded: te,
            onClick: () => {
              Ye(!ye)
            },
            children: [qe("codeEditorPanels:windows"), (0, ne.jsx)(Je.b, {
              name: "caret-up",
              className: "CodeEditorWindowsCaret"
            })]
          })
        }), te && (0, ne.jsx)(Le.e, {
          level: 3,
          surface: "raised",
          ref: se,
          className: "CodeEditorWindowsList",
          children: Ne
        })]
      })
    }
    const pM = (0, Me.forwardRef)((function(ee, Pe) {
      let {
        id: Ne,
        shown: Me,
        toggle: qe,
        className: ye
      } = ee;
      const {
        t: Ye
      } = (0, Se.D)();
      return (0, ne.jsxs)("label", {
        ref: Pe,
        className: Fe()("CodeEditorWindowEntry", ye),
        "data-pad-focusable": !0,
        children: [(0, ne.jsx)(Je.b, {
          name: pP[Ne]
        }), (0, ne.jsx)("span", {
          className: "CodeEditorWindowName",
          children: Ye(vP[Ne])
        }), (0, ne.jsx)(SP.e, {
          checked: Me,
          onChange: qe
        })]
      })
    }));
    var AM = Ne(38792),
      nM = Ne(6533),
      UM = Ne(1381),
      wM = Ne(1389),
      EM = Ne(38675),
      TM = Ne(38667);
    const oM = {
        request: cN.e,
        wanted: () => (0, wM.g)(UM.h.stack())
      },
      gM = {
        request: cN.i,
        wanted: () => null !== UM.h.topDialog()
      };
    var GM = Ne(1955),
      rM = Ne(2405);

    function BM() {
      return (0, GM.o)({
        byPlayer: !0
      }), !0
    }

    function CM(ee, Pe) {
      const Ne = (0, Me.useRef)(Pe);
      Ne.current = Pe, (0, Me.useEffect)((() => {
        if (!ee) return;
        const Pe = ee => {
          (0, hN.isTextEntry)(ee.target) && !(0, rM.e)(ee) && (0, Xe.B)(ee.code) && (ee.stopPropagation(), ee.preventDefault(), function(ee) {
            const Pe = Ne => {
              Ne.code === ee && ("keyup" === Ne.type ? (window.removeEventListener("keydown", Pe, !0), window.removeEventListener("keyup", Pe, !0)) : Ne.repeat && Ne.stopPropagation())
            };
            window.addEventListener("keydown", Pe, !0), window.addEventListener("keyup", Pe, !0)
          }(ee.code), Ne.current())
        };
        window.addEventListener("keydown", Pe, !0);
        const Me = (0, mN.b)(BM);
        return () => {
          window.removeEventListener("keydown", Pe, !0), Me()
        }
      }), [ee])
    }
    var fM = Ne(42293),
      IM = Ne(1993),
      iM = Ne(4250);
    const OM = (0, Me.lazy)((() => Promise.all([Ne.e(373), Ne.e(370), Ne.e(372), Ne.e(369), Ne.e(123), Ne.e(371), Ne.e(140), Ne.e(167), Ne.e(368)]).then((() => Ne(55050))))),
      cM = (0, Me.lazy)((() => Promise.all([Ne.e(118), Ne.e(120), Ne.e(121), Ne.e(119), Ne.e(375)]).then((() => Ne(55223))))),
      aM = (0, Me.lazy)((() => Promise.all([Ne.e(373), Ne.e(372), Ne.e(123), Ne.e(120), Ne.e(121), Ne.e(119), Ne.e(371), Ne.e(140), Ne.e(131)]).then((() => Ne(55228)))));

    function bM(ee) {
      return te.gameBridge.query("worldCodeAiChunk", ee)
    }

    function eq() {
      return te.gameBridge.query("worldCodeAiGameState", null)
    }

    function Pq(ee) {
      const {
        gsUrl: Pe,
        gameNameWithVariation: Ne,
        lobbyName: Me
      } = lP();
      return (0, Re.postJsonWithMetricsCookiesAndJsonResponse)(`${Pe}/code/get-lobby-code`, xe.Qc["get-lobby-code"].toBuffer({
        gameNameWithVariation: Ne,
        lobbyName: Me,
        path: ee
      }), {
        retries: 1
      })
    }

    function Nq(ee) {
      void 0 !== ee && (0, IM.reportAnalyticsClick)({
        id: "code_editor.open",
        value: ee
      })
    }
    let Mq = !1;
    const qq = [],
      yq = {
        message: "You do not have permission to view the code.",
        type: "warning"
      },
      Yq = (0, Me.memo)((function(ee) {
        var Pe, Ne, Ve, Ae;
        let {
          show: Te,
          onOpen: ge,
          onClose: Ge,
          isLobbyCode: Ce
        } = ee;
        const fe = (0, Me.useRef)(""),
          [Ie, ie] = (0, Me.useState)(null),
          Oe = (0, Me.useRef)(Ce),
          [eP, PP] = (0, Me.useState)({
            message: null,
            type: null
          }),
          [NP, MP] = (0, Me.useState)(""),
          qP = eP.message ? eP : {
            message: NP,
            type: "warning"
          },
          [yP, tP] = (0, Me.useState)(!0),
          [QP, xP] = (0, KP.C)(KP.t),
          [RP, LP] = (0, KP.C)(KP.g),
          [mP, dP] = (0, Me.useState)(!1),
          [VP, FP] = (0, Me.useState)(!1),
          SP = (0, Me.useRef)(null),
          ZP = (0, Me.useRef)(!1);
        (0, Me.useEffect)((() => {
          var ee;
          VP && ZP.current && (ZP.current = !1, null === (ee = SP.current) || void 0 === ee || ee.focus())
        }), [VP]);
        const jP = (0, AM.d)(),
          zP = (0, Me.useRef)(null),
          WP = (0, Me.useRef)(null);
        (0, Me.useEffect)((() => {
          Te && (zP.current = null)
        }), [Te]);
        const {
          worldPanelHud: kP
        } = (0, CN.m)(["worldPanelHud"]), vP = (0, UM.n)(), pP = ee => {
          !Te || "Tx" === ee && Ce || (zP.current = ee, lN.current = !0)
        };
        (0, ye.i)("OpenReportMenu", (() => {
          pP("Tx")
        })), (0, ye.i)("OpenStoreFromCodeEditor", (() => {
          pP("store")
        })), (0, Me.useEffect)((() => {
          const ee = zP.current,
            Pe = (0, wM.w)(vP);
          null === ee || "Tx" === ee && ("makeReport" === Pe || "makeDiscordReport" === Pe) || "store" === ee && vP.some((ee => "page" === ee.kind)) || (zP.current = null, vP.every((ee => "pause" === ee.kind)) ? Ce ? (WP.current = cN.current, qe.l.Dx("EditLobbyCode", {
            pos: Ie
          })) : qe.l.Dx("EditCodeBlock", {
            pos: Ie,
            canChangePos: Oe.current
          }) : (0, vN.A)())
        }), [vP, Ce, Ie]), (0, Me.useEffect)((() => {
          if (Te) return () => {
            WP.current = null
          }
        }), [Te]);
        const [AP, nP] = function() {
          const [ee, Pe] = (0, Me.useState)(Mq);
          return (0, ye.i)("CodeEditorAiHelperShown", (ee => {
            Pe(ee)
          })), [ee, (0, Me.useCallback)((ee => {
            Mq = ee, qe.l.Dx("CodeEditorAiHelperShown", ee)
          }), [])]
        }(), [UP, wP] = (0, Me.useState)(null), [EP, TP] = (0, Me.useState)([]), [oP, gP] = (0, Me.useState)(0), [GP, rP] = (0, Me.useState)(0), [BP, CP] = (0, Me.useState)(""), fP = (0, Me.useRef)(null), [iP, OP] = (0, Me.useState)(Ce ? fM.g : null), cP = Ce || null !== Ie, aP = (0, he.j)("canEditCode"), bP = (0, he.j)("canUseDevCreativeItems"), eN = (0, JN.i)("welcome"), PN = (0, JN.i)("docsOverview"), NN = PN ? "docsOverview" : "welcome", MN = null !== PN && void 0 !== PN ? PN : eN, qN = !!aP && ("docsButton" === MN || "hideDocsButton" === MN), yN = (0, JN.i)("aiHelperOverview"), YN = yN ? "aiHelperOverview" : "welcome", tN = null !== yN && void 0 !== yN ? yN : eN, lN = (0, Me.useRef)(!1), sN = (0, Me.useRef)(!1), QN = (0, Me.useRef)(null), [xN, RN] = (0, Me.useState)(""), [LN, hN] = (0, Me.useState)(!1), [uN, HN] = (0, Me.useState)(null), XN = (0, Qe.m)("connectedGame"), dN = Ce && aP && "classic" === XN.gameNameWithVariation && !(0, Ze.z)(XN.lobbyName), [VN, ZN] = (0, Me.useState)(null), [jN, KN] = (0, Me.useState)({
          [je.c]: ""
        }), [zN, WN] = (0, Me.useState)(void 0), AN = `${XN.gameNameWithVariation}/${XN.lobbyName}`;
        (0, Me.useEffect)((() => {
          WN(void 0)
        }), [AN]);
        const [nN, UN] = (0, Me.useState)({
          assets: {},
          revision: 0
        }), wN = (0, Me.useRef)(nN), TN = (0, Me.useCallback)((ee => {
          var Pe;
          ee.revision < wN.current.revision || (wN.current = ee, UN(ee), MP(ee.startupError ? `Schematics could not load: ${ee.startupError}` : ""), null === (Pe = QM.current) || void 0 === Pe || Pe.onLobbyFilesChanged({
            ...NM.current,
            ...(0, oe.i)(ee.assets)
          }))
        }), []), [oN, gN] = (0, Me.useState)(je.c), [GN, rN] = (0, Me.useState)(null), [fN, IN] = (0, Me.useState)(null), iN = (0, Me.useRef)(!1), ON = (0, Me.useRef)(null), cN = (0, Me.useRef)(oN);
        cN.current = oN;
        const aN = (0, Me.useRef)(GN);
        aN.current = GN;
        const bN = GN ? null : uN,
          eM = bN && !bN.engineLocked ? bN.worldCodeEngine : null,
          PM = (0, Me.useRef)(fN);
        PM.current = fN;
        const NM = (0, Me.useRef)(jN);
        NM.current = jN;
        const MM = (0, Me.useRef)(null),
          qM = (0, Me.useRef)(null),
          [yM, tM] = (0, Me.useState)(!1),
          lM = (0, ae.r)(),
          sM = (0, Me.useRef)([]),
          QM = (0, Me.useRef)(null),
          xM = (0, Me.useRef)(null),
          RM = (0, Me.useRef)(null);

        function LM(ee) {
          PP(ee), clearTimeout(QN.current), QN.current = setTimeout((() => {
            PP({
              message: null,
              type: null
            })
          }), 3e3)
        }
        const mM = (0, Me.useCallback)((function() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            iN.current && ON.current && (te.gameBridge.send("sendCodeCollab", {
              Aq: Ke.e.Leave,
              nq: (0, Ke.A)(ON.current),
              jt: !!ee || null
            }), iN.current = !1, ON.current = null), ZN(null)
          }), []),
          hM = (0, Me.useCallback)((ee => {
            const Pe = {
              kind: "lobby",
              path: ee
            };
            ON.current = Pe, gN(ee), fe.current = "", te.gameBridge.send("sendCodeCollab", {
              Aq: Ke.e.Join,
              nq: (0, Ke.A)(Pe)
            }), iN.current = !0
          }), []),
          uM = (0, Me.useCallback)((ee => {
            var Pe;
            const Ne = null === (Pe = xM.current) || void 0 === Pe ? void 0 : Pe.collabState;
            return Ne && "lobby" === Ne.docKey.kind && Ne.docKey.path === ee && cN.current === ee ? Promise.resolve({
              doc: Ne.doc,
              version: Ne.version,
              clientID: Ne.clientID,
              docKey: Ne.docKey,
              httpConfig: Ne.httpConfig
            }) : new Promise(((Pe, Ne) => {
              const Me = setTimeout((() => {
                  sM.current = sM.current.filter((ee => ee !== qe)), Ne(new Error(`Timed out joining ${ee}`))
                }), 15e3),
                qe = Ne => {
                  "lobby" === Ne.docKey.kind && Ne.docKey.path === ee && (clearTimeout(Me), sM.current = sM.current.filter((ee => ee !== qe)), Pe(Ne))
                };
              sM.current.push(qe), cN.current !== ee ? (mM(!0), hM(ee)) : iN.current || hM(ee)
            }))
          }), [hM, mM]),
          dM = (0, Me.useCallback)((async function(ee, Pe) {
            let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1e4;
            const Me = Date.now();
            let qe = ee in NM.current;
            for (; qe !== Pe;) {
              if (Date.now() - Me > Ne) throw new Error(`Timed out waiting for lobby path ${ee} present=${Pe}`);
              await (0, be.E)(50), qe = ee in NM.current
            }
          }), []),
          VM = (0, Me.useCallback)((ee => {
            const Pe = NM.current,
              Ne = je.c in Pe && je.g in Pe;
            if (!(0, ze.g)(ee) || Ne) {
              if (cN.current === ee) {
                var Me;
                const qe = Ne && (0, ze.g)(ee) ? ee === je.c ? je.g : je.c : null !== (Me = (0, ze.e)(Pe)) && void 0 !== Me ? Me : je.c;
                qM.current = {
                  fromPath: ee,
                  toPath: qe
                }, gN(qe)
              }
              te.gameBridge.send("sendCodeCollab", {
                Aq: Ke.e.DeleteFile,
                nq: (0, Ke.A)({
                  kind: "lobby",
                  path: cN.current
                }),
                Kt: ee
              })
            }
          }), []),
          SM = (0, Me.useCallback)((ee => {
            WP.current = null, rN(null), IN(null), !Ce || ee === cN.current && iN.current || (mM(!0), hM(ee))
          }), [Ce, mM, hM]),
          ZM = (0, Me.useCallback)(((ee, Pe) => {
            const Ne = Ee.f[ee],
              Me = Ne && Pe in Ne.files ? Pe : "index.ts";
            if (ee !== aN.current || Me !== PM.current) {
              var qe;
              if (ee !== aN.current) null === (qe = QM.current) || void 0 === qe || qe.stopContinuousSync(), mM(!0);
              rN(ee), IN(Me)
            }
          }), [mM]),
          jM = (0, Me.useCallback)((ee => {
            var Pe;
            const Ne = cN.current,
              Me = NM.current[Ne],
              qe = iN.current && !aN.current && Ne in ee && void 0 !== Me ? {
                ...ee,
                [Ne]: Me
              } : ee;
            KN(qe);
            const ye = MM.current;
            if (ye && ye in ee) MM.current = null, ye !== cN.current && SM(ye);
            else if (!(cN.current in ee) && iN.current && !aN.current) {
              var Ye;
              SM(null !== (Ye = (0, ze.e)(ee)) && void 0 !== Ye ? Ye : je.c)
            }
            null === (Pe = QM.current) || void 0 === Pe || Pe.onLobbyFilesChanged({
              ...qe,
              ...(0, oe.i)(wN.current.assets)
            })
          }), [SM]),
          KM = (0, Me.useCallback)((() => Pq(cN.current).then((async ee => {
            if (!iN.current || !ee.files) return null;
            jM(ee.files);
            const Pe = await sP({
              action: "state"
            });
            return TN(Pe), {
              ...ee.files,
              ...(0, oe.i)(Pe.assets)
            }
          })).catch((ee => (console.error("[CodeCollab] Failed to fetch lobby files via HTTP", ee), LM({
            message: "Could not refresh the file list",
            type: "warning"
          }), null)))), [jM, TN]),
          zM = () => {
            Ge()
          },
          DM = Te && (0, iM.j)(vP);
        CM(DM, zM), (0, Me.useEffect)((() => {
          if (MP(""), !Te || !Ce) return;
          let ee = !1;
          return wN.current = {
            assets: {},
            revision: 0
          }, UN(wN.current), sP({
            action: "state"
          }).then((Pe => {
            ee || TN(Pe)
          })).catch((Pe => {
            console.error("Could not load project schematics", Pe), ee || MP("Could not load schematics. Reopen the Code Editor to retry.")
          })), () => {
            ee = !0
          }
        }), [Te, Ce, TN]);
        const JM = (0, Me.useCallback)((function() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            ON.current && ("lobby" === ON.current.kind && HM.d.startRun(), te.gameBridge.send("sendCodeCollab", {
              Aq: Ke.e.Submit,
              nq: (0, Ke.A)(ON.current),
              ...ee ? {
                Tq: "keepOpen"
              } : {}
            }))
          }), []),
          GM = function() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
            "exportButton" === eN && ((0, vN.e)("exportButton"), lN.current = !0), (0, le.g)(ee), sN.current = !0, zM()
          },
          rM = (0, Me.useCallback)((() => {
            if (!ON.current || "lobby" !== ON.current.kind) return;
            const ee = xN.trim();
            (0, We.x)(ee) ? (te.gameBridge.send("sendCodeCollab", {
              Aq: Ke.e.ReloadAsVariation,
              nq: (0, Ke.A)(ON.current),
              Tq: ee
            }), hN(!1)) : LM({
              message: "Variation must be 1-32 characters: A-Z, a-z, 0-9, _, -",
              type: "warning"
            })
          }), [xN]),
          IM = (0, Me.useCallback)((ee => {
            te.gameBridge.send("sendCodeCollab", {
              Aq: Ke.e.SetEngine,
              nq: (0, Ke.A)({
                kind: "lobby",
                path: cN.current
              }),
              Tq: ee
            })
          }), []),
          Yq = (0, Me.useCallback)((ee => {
            if (!aN.current && aP && (Oe.current || Ce)) {
              if (Ce) {
                var Pe;
                const Ne = (0, ze.n)(NM.current, cN.current),
                  Me = (0, ke.m)(ee, Ne);
                return fe.current = Me, KN((ee => ({
                  ...ee,
                  [cN.current]: Me
                }))), void(null === (Pe = QM.current) || void 0 === Pe || Pe.onDocTextChanged(cN.current, Me))
              }
              fe.current = ee, CP(ee)
            }
          }), [aP, Ce]);
        (0, ye.i)("EditLobbyCode", (ee => {
          var Pe;
          let {
            pos: Ne,
            source: Me
          } = ee;
          He.featureFlags.canSeePlayerWrittenText && Ce && (mM(), ie(Ne), fe.current = "", KN({
            [je.c]: ""
          }), HN(null), gN(je.c), rN(null), IN(null), MM.current = null, qM.current = null, null === (Pe = QM.current) || void 0 === Pe || Pe.stopContinuousSync(), (0, wM.j)(UM.h.stack(), Ye.k.WORLD_CODE) || ge(), Nq(Me), hM(je.c))
        })), (0, ye.i)("EditCodeBlock", (ee => {
          let {
            pos: Pe,
            canChangePos: Ne,
            source: Me
          } = ee;
          if (He.featureFlags.canSeePlayerWrittenText && !Ce)
            if (mM(), null !== Pe && (Pe = [...Pe]), ie(Pe), Oe.current = Ne, null !== Pe) {
              var qe;
              fe.current = "", CP(""), ge(), "codeEditor" === (null === (qe = UM.h.topDialog()) || void 0 === qe ? void 0 : qe.menu) && Nq(Me);
              const ee = {
                  kind: "codeBlock",
                  pos: Pe
                },
                ye = (0, Ke.A)(ee);
              fP.current !== ye && (fP.current = ye, TP([]), rP(oP)), OP((0, fM.c)(ye, [Pe[0], Pe[1], Pe[2]], !!Ne)), ON.current = ee, te.gameBridge.send("sendCodeCollab", {
                Aq: Ke.e.Join,
                nq: (0, Ke.A)(ee)
              }), iN.current = !0
            } else Te && Ge()
        })), (0, ye.i)("codeCollabRejoin", (ee => {
          const Pe = ON.current ? (0, Ke.A)(ON.current) : null;
          Pe && ee.docKey === Pe && (fe.current = ee.doc, Ce || CP(ee.doc), ZN((Pe => Pe ? {
            ...Pe,
            doc: ee.doc,
            version: ee.version,
            clientID: (0, we.d)()
          } : Pe)))
        })), (0, ye.i)("codeCollab", (ee => {
          var Pe;
          const Ne = ON.current ? (0, Ke.A)(ON.current) : null;
          if (ee.type === Ke.i.LobbyFilesChanged && Ce) {
            if ("string" !== typeof ee.files) return void KM();
            try {
              jM(JSON.parse(ee.files))
            } catch (le) {
              console.error("[CodeCollab] Failed to parse lobby files", le), KM()
            }
            return
          }
          if (ee.type === Ke.i.EngineSettings && Ce) return void HN(uP(ee.engineSettings));
          const Me = ee.type === Ke.i.Joined ? (0, Ke.l)(ee.docKey) : null,
            ye = Ce && "lobby" === (null === (Pe = ON.current) || void 0 === Pe ? void 0 : Pe.kind) && (0, ze.g)(ON.current.path) && "lobby" === (null === Me || void 0 === Me ? void 0 : Me.kind) && (0, ze.g)(Me.path);
          if (!Ne || ee.docKey === Ne || ye)
            if (ee.type !== Ke.i.ForceClose) {
              if (Te)
                if (ee.type === Ke.i.Joined) {
                  var Ye;
                  const se = JSON.parse(ee.peers),
                    Qe = ee.existingCursors ? JSON.parse(ee.existingCursors) : [],
                    Le = (0, we.d)(),
                    me = lP(),
                    {
                      gsUrl: he,
                      gameNameWithVariation: ue,
                      lobbyName: He
                    } = me,
                    Xe = null !== (Ye = (0, Ke.l)(ee.docKey)) && void 0 !== Ye ? Ye : ON.current;
                  Xe && (ON.current = Xe, "lobby" === Xe.kind && (gN(Xe.path), cN.current = Xe.path));
                  const de = Xe || (Ce ? {
                    kind: "lobby",
                    path: cN.current
                  } : {
                    kind: "codeBlock",
                    pos: Ie
                  });

                  function Ve(Pe) {
                    var Ne, Me;
                    if (Pe.schematicId && WN(Pe.schematicId), !iN.current) return;
                    const qe = null !== (Ne = Pe.code) && void 0 !== Ne ? Ne : "",
                      ye = null !== (Me = Pe.collabVersion) && void 0 !== Me ? Me : 0;
                    fe.current = qe, Ce || CP(qe), Ce && Pe.files ? KN(Pe.files) : Ce && KN((ee => ({
                      ...ee,
                      [cN.current]: qe
                    })));
                    const Ye = {
                      doc: qe,
                      version: ye,
                      clientID: Le,
                      docKey: de,
                      peers: se,
                      editorCount: ee.editorCount,
                      existingCursors: Qe,
                      httpConfig: me
                    };
                    if (ZN(Ye), "lobby" === de.kind) {
                      var te;
                      const ee = {
                        doc: qe,
                        version: ye,
                        clientID: Le,
                        docKey: de,
                        httpConfig: me
                      };
                      for (const Pe of [...sM.current]) Pe(ee);
                      null === (te = QM.current) || void 0 === te || te.startWhenReady()
                    }
                    Pe.canSeeCode ? (clearTimeout(QN.current), PP({
                      message: null,
                      type: null
                    })) : function(ee) {
                      clearTimeout(QN.current), PP(ee)
                    }(yq);
                    const le = WP.current;
                    WP.current = null, Ce && le && Pe.files && le in Pe.files && le !== cN.current && SM(le)
                  }
                  Ce ? Pq(cN.current).then(Ve).catch((ee => {
                    console.error("[CodeCollab] Failed to fetch lobby code via HTTP", ee), mM()
                  })) : (0, Re.postJsonWithMetricsCookiesAndJsonResponse)(`${he}/code/get-code-block`, xe.Qc["get-code-block"].toBuffer({
                    gameNameWithVariation: ue,
                    lobbyName: He,
                    pos: Ie
                  }), {
                    retries: 1
                  }).then(Ve).catch((ee => {
                    console.error("[CodeCollab] Failed to fetch code block via HTTP", ee), mM()
                  }))
                } else if (ee.type === Ke.i.Presence) {
                if (!Ne) return;
                const Fe = JSON.parse(ee.peers);
                ZN((Pe => Pe ? {
                  ...Pe,
                  peers: Fe,
                  editorCount: ee.editorCount
                } : Pe))
              }
            } else {
              var te;
              if (!Ne) return;
              Te && Ce && "keptOpen" === ee.updates && qe.l.Dx("CodeEditorKeepEdits");
              const Se = ON.current;
              iN.current = !1, ON.current = null, ZN(null);
              if (!Ce || "close" === ee.updates) return (0, nM.e)(), void(Te && Ge());
              if (!Te) return;
              const Ze = NM.current,
                We = qM.current;
              qM.current = null;
              const ke = "lobby" === (null === Se || void 0 === Se ? void 0 : Se.kind) && Se.path === (null === We || void 0 === We ? void 0 : We.fromPath),
                De = We && (ke || We.toPath in Ze || (0, ze.g)(We.toPath)) ? We.toPath : cN.current in Ze ? cN.current : null !== (te = (0, ze.e)(Ze)) && void 0 !== te ? te : je.c;
              hM(De)
            }
        })), (0, ye.i)("WorldLinkedSchematic", (ee => {
          WN(ee)
        })), (0, ye.i)("refetchCode", (() => {
          He.featureFlags.canSeePlayerWrittenText && Te && iN.current && (aP || (mM(), Ce ? qe.l.Dx("EditLobbyCode", {
            pos: Ie
          }) : qe.l.Dx("EditCodeBlock", {
            pos: Ie,
            canChangePos: Oe.current
          })))
        }));
        const tq = (0, Me.useCallback)((() => {
            Te && (dP(!1), window.open("/docs", "_blank", "popup=yes,width=1200,height=800"))
          }), [Te]),
          lq = (0, Me.useCallback)((() => {
            dP(!1)
          }), []);
        (0, Me.useEffect)((() => {
          Te && aP && ("docsButton" === MN && mP ? (0, vN.e)("docsButton") : MN && vN.h.includes(MN) && !mP && (dP(!0), nP(!1)))
        }), [Te, aP, MN, mP, nP]);
        const sq = (0, Me.useCallback)((() => {
          nP(!1)
        }), [nP]);
        (0, Me.useEffect)((() => {
          Te && aP && cP && ("aiHelperButton" === tN && AP ? (0, vN.e)("aiHelperButton") : tN && vN.c.includes(tN) && !AP && (nP(!0), dP(!1)))
        }), [Te, aP, cP, tN, AP, nP]), (0, Me.useEffect)((() => {
          if (!DM || !aP) return;
          const ee = Ce ? "worldCode" : "codeBlock";
          return (0, vN.E)(ee, !0), () => {
            (0, vN.E)(ee, !1)
          }
        }), [DM, aP, Ce]), (0, Me.useEffect)((() => {
          if (Te) return () => {
            lN.current ? lN.current = !1 : (0, vN.A)()
          }
        }), [Te]), (0, Me.useEffect)((() => {
          (0, vN.F)("exportButton", !!bP)
        }), [bP]);
        const {
          t: Qq
        } = (0, Se.D)(), xq = !AP && oP > GP, Rq = xq ? ue.R : ue.D, Lq = (0, Me.useCallback)(((ee, Pe, Ne) => {
          qe.l.Dx("CodeEditorGoToLine", {
            path: ee,
            line: Pe,
            column: Ne
          }), Ce && SM(ee)
        }), [Ce, SM]), mq = (0, Me.useMemo)((() => Ce ? HM.d : Ie && WM.forBlock(Ie)), [Ce, Ie]), hq = (0, Me.useCallback)((() => {
          const ee = ON.current;
          "codeBlock" === (null === ee || void 0 === ee ? void 0 : ee.kind) ? qe.l.Dx("codeCollabRun", {
            docKey: (0, Ke.A)(ee),
            runId: WM.startRun(ee.pos)
          }): JM(!0)
        }), [JM]), uq = !!aP && (Ce || !!Oe.current), Hq = XM({
          store: mq,
          codeBlock: !Ce,
          run: uq ? hq : null,
          goToLine: Lq
        }), Xq = (0, Me.useCallback)((ee => {
          RM.current = ee
        }), []), dq = function(ee, Pe) {
          const [Ne, qe] = (0, Me.useState)(null);
          return (0, Me.useEffect)((() => {
            if (!Pe) return void qe(null);
            let Ne = !1;
            return ce(ee).then((ee => {
              Ne || qe(ee)
            }), (ee => {
              console.error("[CodeEditor] could not collect the imported plugins", ee), Ne || qe(null)
            })), () => {
              Ne = !0
            }
          }), [ee, Pe]), Ne
        }(jN, Te);
        (0, Me.useEffect)((() => {
          dq && GN && !dq.includes(GN) && (rN(null), IN(null), Ce && !iN.current && hM(cN.current))
        }), [GN, dq, Ce, hM]), xM.current = {
          collabState: VN,
          ensureJoinedPath: uM,
          waitForLobbyPath: dM,
          pullLobbyFiles: KM,
          t: Qq,
          canEditCode: !!aP
        }, QM.current || (QM.current = new YP({
          getLobbyFiles: () => ({
            ...NM.current,
            ...(0, oe.i)(wN.current.assets)
          }),
          deleteSchematic: async ee => {
            const Pe = await sP({
              action: "remove",
              path: ee,
              expectedRevision: wN.current.revision
            });
            TN(Pe)
          },
          getActivePath: () => cN.current,
          getCollabSnapshot: () => {
            var ee;
            if (aN.current) return null;
            const Pe = null === (ee = xM.current) || void 0 === ee ? void 0 : ee.collabState;
            return Pe ? {
              doc: Pe.doc,
              version: Pe.version,
              clientID: Pe.clientID,
              docKey: Pe.docKey,
              httpConfig: Pe.httpConfig
            } : null
          },
          replaceActiveDoc: (ee, Pe) => {
            var Ne, Me;
            return null !== (Ne = null === (Me = RM.current) || void 0 === Me ? void 0 : Me.call(RM, ee, Pe)) && void 0 !== Ne && Ne
          },
          ensureJoined: ee => xM.current.ensureJoinedPath(ee),
          createFile: (ee, Pe) => {
            !1 !== (null === Pe || void 0 === Pe ? void 0 : Pe.focus) && (MM.current = ee), te.gameBridge.send("sendCodeCollab", {
              Aq: Ke.e.CreateFile,
              nq: (0, Ke.A)({
                kind: "lobby",
                path: cN.current
              }),
              Kt: ee
            })
          },
          renameFile: (ee, Pe) => {
            const Ne = (0, Ke.A)({
              kind: "lobby",
              path: cN.current
            });
            cN.current === ee && (qM.current = {
              fromPath: ee,
              toPath: Pe
            }, gN(Pe)), te.gameBridge.send("sendCodeCollab", {
              Aq: Ke.e.RenameFile,
              nq: Ne,
              Kt: ee,
              zt: Pe
            })
          },
          deleteFile: ee => {
            VM(ee)
          },
          waitForLobbyPath: (ee, Pe, Ne) => xM.current.waitForLobbyPath(ee, Pe, Ne),
          pullLobbyFiles: () => xM.current.pullLobbyFiles(),
          setMessage: (ee, Pe) => {
            LM({
              message: ee,
              type: Pe
            })
          },
          onUnlinked: () => {
            tM(!1)
          },
          t: ee => xM.current.t(ee),
          canEditCode: () => xM.current.canEditCode,
          getStorageKey: () => {
            const {
              gameNameWithVariation: ee,
              lobbyName: Pe
            } = te.gameBridge.latest("connectedGame");
            return (0, ae.g)(ee, Pe)
          }
        }));
        const Vq = (0, Me.useCallback)((async ee => {
            const Pe = QM.current;
            if (!Pe) return !1;
            try {
              return await Pe.writeLobbyFiles(ee)
            } catch (Ne) {
              return console.error("World Code AI: couldn't write the change", Ne), !1
            }
          }), []),
          Fq = (0, Me.useCallback)((async ee => {
            var Pe, Ne;
            const Me = null === (Pe = ee.find((ee => ee.path === FM.d))) || void 0 === Pe ? void 0 : Pe.text,
              qe = ON.current;
            return void 0 !== Me && "codeBlock" === (null === qe || void 0 === qe ? void 0 : qe.kind) && (!(null === (Ne = RM.current) || void 0 === Ne || !Ne.call(RM, (0, Ke.A)(qe), Me)) && (fe.current = Me, CP(Me), !0))
          }), []),
          Sq = (0, Me.useCallback)((async () => {
            try {
              var ee, Pe;
              const Ne = await Pq(je.c);
              return !1 === Ne.canSeeCode ? null : null !== (ee = Ne.files) && void 0 !== ee ? ee : {
                [je.c]: null !== (Pe = Ne.code) && void 0 !== Pe ? Pe : ""
              }
            } catch (Ne) {
              return console.error("World Code AI: couldn't read World Code for a code block", Ne), null
            }
          }), []),
          Zq = (0, Me.useMemo)((() => ({
            [FM.d]: BP
          })), [BP]),
          jq = (0, Me.useCallback)(((ee, Pe) => {
            qe.l.Dx("CodeEditorGoToLine", {
              path: FM.d,
              line: Pe
            })
          }), []);
        (0, Me.useEffect)((() => {
          AP && Te && rP(oP)
        }), [AP, Te, oP]);
        const Kq = (0, Me.useCallback)((() => {
            var ee, Pe;
            JM();
            const Ne = (0, He.isTouchscreen)() ? "open World Code again" : `press ${null!==(ee=null===(Pe=Xe.D.OpenCodeEditor)||void 0===Pe?void 0:Pe[0])&&void 0!==ee?ee:"F8"}`,
              Me = Ce ? `\ud83e\udd16 Try out your change, then ${Ne} to tell the AI Helper how it went.` : "\ud83e\udd16 Click the code block to try your change, then open it again to tell the AI Helper how it went.";
            qe.l.Dx("chat", {
              content: [{
                str: Me,
                style: {
                  color: De.x.cyanUiText
                }
              }]
            })
          }), [JM, Ce]),
          zq = (0, Me.useCallback)((ee => {
            const Pe = Ie,
              Ne = Oe.current;
            Ce || !Pe || te.gameBridge.lookup("codeBlockClickable", Pe) ? (0, nM.i)(ee, {
              submit: () => {
                JM(), qe.l.Dx("chat", {
                  content: [{
                    str: "\ud83e\udd16 Testing your change. The AI Helper comes back in a moment.",
                    style: {
                      color: De.x.cyanUiText
                    }
                  }]
                }), !Ce && Pe && setTimeout((() => {
                  te.gameBridge.send("clickCodeBlock", Pe)
                }), 1e3)
              },
              reopen: () => {
                (0, mN.r)() || (Ce ? qe.l.Dx("EditLobbyCode", {
                  pos: Pe
                }) : qe.l.Dx("EditCodeBlock", {
                  pos: Pe,
                  canChangePos: Ne
                }))
              }
            }) : Kq()
          }), [JM, Ce, Ie, Kq]),
          Wq = (0, Me.useCallback)((() => {
            nP(!1)
          }), [nP]),
          kq = (0, Me.useRef)(zM);
        kq.current = zM;
        const Dq = (0, Me.useCallback)((function(ee) {
            let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            qe.l.Dx("WorldCodeAiDraft", {
              text: ee,
              send: Pe
            }), qe.l.Dx("EditLobbyCode", {
              pos: Ie
            })
          }), [Ie]),
          Jq = (0, Me.useCallback)((ee => {
            ee.codeBlock && !Ce && kq.current(), ee.codeBlock ? qe.l.Dx("EditCodeBlock", {
              pos: [...ee.pos],
              canChangePos: ee.canChangePos
            }) : qe.l.Dx("EditLobbyCode", {
              pos: Ie
            })
          }), [Ie, Ce]);
        (0, ye.i)("WorldCodeAiDraft", (ee => {
          Ce && (wP(ee), nP(!0))
        }));
        const vq = !!aP && !!MN && vN.h.includes(MN),
          pq = !!aP && !!tN && vN.c.includes(tN);
        (0, Me.useEffect)((() => {
          Te && AP && cP && !vq && dP(!1)
        }), [Te, AP, cP, vq]);
        const Aq = (0, Me.useCallback)((() => {
            nP(!1), dP(!1)
          }), [nP]),
          {
            xR: nq,
            setWorld: Uq,
            toggleWorld: wq
          } = function(ee) {
            let {
              showAi: Pe,
              showDocs: Ne,
              showChat: qe,
              showConsole: ye,
              hideOtherRightPanels: Ye
            } = ee;
            const [te, le] = (0, Me.useState)("hidden"), se = (0, Me.useRef)(null), Qe = (0, Me.useCallback)((() => {
              se.current = null, le((ee => "hidden" === ee ? ee : (0, DP.d)() ? "hidden" : "shown"))
            }), []);
            (0, Me.useEffect)((() => {
              (Pe || Ne) && Qe()
            }), [Pe, Ne, Qe]), (0, Me.useEffect)((() => {
              qe && Qe()
            }), [qe, Qe]), (0, Me.useEffect)((() => {
              ye && Qe()
            }), [ye, Qe]);
            const xe = "hidden" !== te && (0, DP.d)();
            (0, Me.useLayoutEffect)((() => {
              if (xe) {
                const ee = document.activeElement;
                ee instanceof HTMLElement && ee.closest(".cm-content") && (se.current = ee, ee.blur())
              } else {
                var ee;
                null === (ee = se.current) || void 0 === ee || ee.focus(), se.current = null
              }
            }), [xe]);
            const Re = (0, Me.useCallback)((() => {
              "hidden" === te ? (le("shown"), (0, DP.d)() && Ye()) : le("hidden")
            }), [te, Ye]);
            return {
              xR: te,
              setWorld: le,
              toggleWorld: Re
            }
          }({
            showAi: AP,
            showDocs: mP,
            showChat: VP,
            showConsole: Hq.shown,
            hideOtherRightPanels: Aq
          }),
          Eq = (0, Me.useCallback)((() => {
            Uq("hidden")
          }), [Uq]),
          Tq = (0, Me.useCallback)((() => {
            FP(!1)
          }), []),
          oq = AP && null !== iP && cP,
          gq = (0, Me.useCallback)((() => {
            wP(null)
          }), []),
          [Gq, rq] = (0, Me.useState)(null);
        (0, ye.i)("WorldCodeAiSelection", (ee => {
          Te && (rq(ee), nP(!0), dP(!1))
        }));
        const Bq = (0, Me.useCallback)((() => {
          rq(null)
        }), []);
        (0, Me.useEffect)((() => HM.d.subscribeErrors((ee => {
          let {
            text: Pe
          } = ee;
          (Ce || null !== fP.current) && (TP((ee => [...ee, Pe].slice(-10))), gP((ee => ee + 1)), (0, nM.c)(Pe))
        }))), [Ce]), (0, Me.useEffect)((() => {
          if (!Te || !Ce || !lM) return;
          let ee = !1;
          return (async (Pe, Ne) => {
            const Me = await (null === (Pe = QM.current) || void 0 === Pe ? void 0 : Pe.tryRestoreHandle());
            !ee && Me && (tM(!0), null === (Ne = QM.current) || void 0 === Ne || Ne.startWhenReady())
          })(), () => {
            ee = !0
          }
        }), [Te, Ce, lM]), (0, Me.useEffect)((() => {
          var ee;
          Te || (null === (ee = QM.current) || void 0 === ee || ee.stopContinuousSync(), mM(!1), sN.current && (sN.current = !1, (0, se.d)()))
        }), [Te, mM]);
        const Cq = (0, Me.useCallback)((async () => {
            if (lM && QM.current) try {
              if (!await QM.current.linkFolder()) return;
              tM(!0), await QM.current.startWhenReady()
            } catch (ee) {
              console.error("[WorldCodeDirectorySync] Link failed", ee), LM({
                message: Qq("codeEditor:directorySyncError"),
                type: "warning"
              })
            }
          }), [lM, Qq]),
          fq = (0, Me.useCallback)((async () => {
            QM.current && await QM.current.unlinkFolder()
          }), []),
          Iq = (0, Me.useCallback)((() => {
            lM ? yM ? fq() : Cq() : pe.NotificationProvider.showAlertPopup({
              title: "codeEditor:directorySyncUnsupported",
              subtitle: "codeEditor:directorySyncUnsupportedBody",
              confirmText: "general:ok",
              middleScreenPopupContainerClassName: re.c
            })
          }), [lM, yM, Cq, fq]),
          iq = {
            chat: VP && jP,
            console: Hq.shown,
            worldView: "hidden" !== nq,
            docs: mP,
            ai: oq
          },
          Oq = FN(JP.filter((ee => iq[ee]))),
          cq = ee => Oq.includes(ee),
          aq = cq("worldView") && !(Ce && null !== (0, wM.I)(vP)),
          bq = ee => iq[ee] && !cq(ee),
          ey = (ee, Pe) => () => {
            bq(ee) ? IP(ee) : Pe()
          },
          Py = vq && bq("docs") ? "docs" : pq && bq("ai") && "ai";
        (0, Me.useEffect)((() => {
          Py && IP(Py)
        }), [Py]);
        const Ny = (0, ne.jsx)(YM, {
            shown: nq,
            inView: aq,
            setShown: Uq,
            canInsertCode: !!aP && !GN,
            unlock: Ce ? oM : gM
          }),
          My = (0, ne.jsx)(Me.Suspense, {
            fallback: (0, ne.jsx)("div", {
              className: "DocsPanel",
              children: (0, ne.jsx)(de.b, {})
            }),
            children: (0, ne.jsx)(cM, {
              popOutDocs: tq,
              hideDocs: lq,
              tutorialEnabled: !!aP
            })
          }),
          qy = oq && (0, ne.jsx)(Me.Suspense, {
            fallback: (0, ne.jsx)("div", {
              className: "CodeEditorPanelLoading",
              children: (0, ne.jsx)(de.b, {})
            }),
            children: (0, ne.jsx)(aM, {
              target: iP,
              chatKey: `${XN.gameNameWithVariation}/${XN.lobbyName}/aiHelper`,
              historyKey: `${XN.gameNameWithVariation}/${XN.lobbyName}/${iP.key}`,
              schematicId: zN,
              files: iP.codeBlock ? Zq : jN,
              activePath: iP.codeBlock ? FM.d : oN,
              canEdit: !!aP && (iP.codeBlock ? !!Oe.current : !GN),
              isLoaded: null !== VN,
              errors: EP,
              errorCount: oP,
              applyFiles: iP.codeBlock ? Fq : Vq,
              submit: Kq,
              testRun: zq,
              close: Wq,
              goToLine: iP.codeBlock ? jq : Lq,
              openWorldCode: iP.codeBlock ? Dq : void 0,
              readWorldCode: iP.codeBlock ? Sq : void 0,
              viewChunk: bM,
              viewGameState: eq,
              openTarget: aP ? Jq : void 0,
              draft: UP,
              onDraftUsed: gq,
              selection: Gq,
              onSelectionUsed: Bq
            }, iP.key)
          }),
          yy = Ce && "hidden" !== nq,
          Yy = {
            CodeEditorLight: QP,
            WorldShown: aq,
            WorldTouchControl: "touchControls" === kP
          },
          ty = (0, ne.jsxs)(ne.Fragment, {
            children: [(0, ne.jsx)(DN.i, {
              tooltipInner: Qq(bP ? "codeEditor:exportTooltip" : "codeEditor:exportOwnerOnly"),
              delayShow: bP ? void 0 : 0,
              hideTooltip: "exportButton" === eN,
              children: (0, ne.jsx)(JN.e, {
                tutorial: "welcome",
                step: "exportButton",
                text: Qq("codeEditor:tutorialExport"),
                enabled: !!aP,
                children: (0, ne.jsx)(ue.m, {
                  className: "CodeEditorButton",
                  disabled: !bP,
                  onClick: () => {
                    GM()
                  },
                  padDestructive: !0,
                  children: Qq("codeEditor:exportWorld")
                })
              })
            }), bP && Date.now() < Date.UTC(2027, 0, 1) && (0, ne.jsx)(EN, {
              onExport: GM
            }), (0, ne.jsx)(kM, {
              xR: nq,
              setWorld: Uq,
              toggleWorld: wq,
              aiShown: oq,
              closeAi: Wq
            })]
          }),
          ly = aP && (0, ne.jsx)(DN.i, {
            tooltipInner: Qq("codeEditor:helpTooltip"),
            hideTooltip: "helpButton" === eN,
            children: (0, ne.jsx)(JN.e, {
              tutorial: "welcome",
              step: "helpButton",
              text: Qq("codeEditor:tutorialHelpButton"),
              placement: "bottom",
              children: (0, ne.jsx)(ue.e, {
                className: "CodeEditorHelpButton",
                ariaLabel: Qq("codeEditor:helpTooltip"),
                onClick: () => {
                  (0, vN.e)("helpButton"), pe.NotificationProvider.showCustomPopup({
                    body: ee => (0, ne.jsx)(pN, {
                      close: ee
                    }),
                    unlockPointerKey: "codeEditorTutorials",
                    middleScreenPopupContainerClassName: re.c
                  })
                },
                children: (0, ne.jsx)("div", {
                  className: "CodeEditorHelpButtonInner",
                  children: (0, ne.jsx)(Je.b, {
                    name: "circle-question"
                  })
                })
              })
            })
          }),
          sy = (0, ne.jsxs)(ne.Fragment, {
            children: [(0, ne.jsx)(JN.b, {
              tutorial: "welcome",
              step: "codeBlockIntro",
              text: Qq("codeEditor:tutorialCodeBlockIntro"),
              enabled: !!aP && !Ce
            }), (0, ne.jsx)(JN.b, {
              tutorial: "welcome",
              step: "worldCodeIntro",
              text: (0, ne.jsxs)(ne.Fragment, {
                children: [(0, ne.jsx)("p", {
                  children: Qq("codeEditor:tutorialWorldCodeWelcome")
                }), (0, ne.jsxs)("ul", {
                  className: "TutorialStepList",
                  children: [(0, ne.jsx)("li", {
                    children: Qq("codeEditor:tutorialWorldCodeUseSetUp")
                  }), (0, ne.jsx)("li", {
                    children: Qq("codeEditor:tutorialWorldCodeUseReact")
                  }), (0, ne.jsx)("li", {
                    children: Qq("codeEditor:tutorialWorldCodeUseRun")
                  })]
                })]
              }),
              enabled: !!aP && Ce
            }), (0, ne.jsx)(Ue, {
              peers: null !== (Pe = null === VN || void 0 === VN ? void 0 : VN.peers) && void 0 !== Pe ? Pe : []
            }), (0, ne.jsxs)("div", {
              className: Fe()("CodeEditorMainArea", {
                WorldCovers: aq && "expanded" === nq,
                WorldCoversWhenNarrow: aq && "shown" === nq
              }),
              children: [(0, ne.jsxs)(SN, {
                panels: {
                  chat: iq.chat && {
                    content: (0, ne.jsx)(BN, {
                      inputRef: SP
                    }),
                    close: Tq
                  },
                  console: iq.console && {
                    content: Hq.render(),
                    close: Hq.close
                  },
                  worldView: iq.worldView && {
                    content: Ny,
                    close: Eq
                  },
                  docs: iq.docs && {
                    content: My,
                    close: vq ? void 0 : lq
                  },
                  ai: iq.ai && {
                    content: qy,
                    close: pq ? void 0 : Wq
                  }
                },
                worldExpanded: "expanded" === nq,
                children: [Ce && (0, ne.jsx)(Be, {
                  schematics: nN.assets,
                  onManageSchematic: ee => {
                    aP && pe.NotificationProvider.showCustomPopup({
                      body: Pe => (0, ne.jsx)(hP, {
                        initialPath: ee,
                        onChanged: TN,
                        onClose: Pe
                      }),
                      unlockPointerKey: "worldCodeSchematics",
                      middleScreenPopupContainerClassName: re.c
                    })
                  },
                  files: jN,
                  activePath: oN,
                  canEdit: !!aP,
                  directoryLinked: yM,
                  pluginNames: null !== dq && void 0 !== dq ? dq : qq,
                  activePluginName: GN,
                  activePluginFile: fN,
                  onSelect: SM,
                  onSelectPlugin: ZM,
                  onToggleDirectorySync: Iq,
                  onCreate: ee => {
                    MM.current = ee, te.gameBridge.send("sendCodeCollab", {
                      Aq: Ke.e.CreateFile,
                      nq: (0, Ke.A)({
                        kind: "lobby",
                        path: cN.current
                      }),
                      Kt: ee
                    })
                  },
                  onRename: (ee, Pe) => {
                    cN.current === ee && (qM.current = {
                      fromPath: ee,
                      toPath: Pe
                    }, gN(Pe)), te.gameBridge.send("sendCodeCollab", {
                      Aq: Ke.e.RenameFile,
                      nq: (0, Ke.A)({
                        kind: "lobby",
                        path: cN.current
                      }),
                      Kt: ee,
                      zt: Pe
                    })
                  },
                  onRenameFolder: (ee, Pe) => {
                    const [Ne] = (0, ze.m)([cN.current], ee, Pe);
                    Ne && (qM.current = {
                      fromPath: Ne[0],
                      toPath: Ne[1]
                    }, gN(Ne[1])), te.gameBridge.send("sendCodeCollab", {
                      Aq: Ke.e.RenameFolder,
                      nq: (0, Ke.A)({
                        kind: "lobby",
                        path: cN.current
                      }),
                      Kt: ee,
                      zt: Pe
                    })
                  },
                  onDelete: VM
                }), (0, ne.jsx)(Me.Suspense, {
                  fallback: (0, ne.jsx)("div", {
                    className: "CodeEditorContent",
                    children: (0, ne.jsx)(de.b, {})
                  }),
                  children: (0, ne.jsx)(OM, {
                    isLobbyCode: Ce,
                    code: VN ? VN.doc : fe.current,
                    files: Ce ? jN : void 0,
                    activePath: Ce ? oN : void 0,
                    pluginName: GN,
                    pluginFile: fN,
                    pluginSource: GN && fN ? null === (Ne = Ee.f[GN]) || void 0 === Ne ? void 0 : Ne.files[fN] : void 0,
                    onChange: Yq,
                    canEditCode: aP,
                    setTemporaryMessage: LM,
                    onEscape: BM,
                    showTooltips: yP,
                    lightMode: QP,
                    collabState: VN,
                    setActiveDocReplacer: Xq,
                    showAiHints: cP && RP,
                    canAiChangeCode: uq,
                    consoleStore: mq,
                    onRemoteDocChange: ee => {
                      var Pe;
                      (fe.current = ee, Ce) ? (KN((Pe => ({
                        ...Pe,
                        [cN.current]: ee
                      }))), null === (Pe = QM.current) || void 0 === Pe || Pe.onDocTextChanged(cN.current, ee)) : CP(ee)
                    }
                  })
                })]
              }), (0, ne.jsx)("div", {
                className: Fe()("CodeEditorMessage", {
                  CodeEditorMessageHidden: !qP.message,
                  CodeEditorMessageSuccess: "success" === qP.type
                }),
                children: qP.message && (0, ne.jsx)(Le.e, {
                  level: 2,
                  className: "CodeEditorMessageText",
                  children: qP.message
                })
              })]
            }), !Ce && aP && Oe.current && (0, ne.jsx)(HP, {
              length: BP.length
            }), Ce && aP && !GN && (0, ne.jsx)(HP, {
              length: null !== (Ve = null === (Ae = jN[oN]) || void 0 === Ae ? void 0 : Ae.length) && void 0 !== Ve ? Ve : 0,
              worldCodeOtherFilesLength: (0, ze.n)(jN, oN)
            }), (null === bN || void 0 === bN ? void 0 : bN.fallback) && (0, ne.jsx)(XP, {
              fallback: bN.fallback,
              onGoToLine: Lq
            }), (0, ne.jsxs)("div", {
              className: "CodeEditorButtons",
              "data-pad-hint-bar-avoid": !0,
              children: [(0, ne.jsx)(DN.i, {
                tooltipInner: Qq(QP ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                placement: "top",
                children: (0, ne.jsx)(ue.e, {
                  className: "CodeEditorButton CodeEditorThemeButton",
                  ariaLabel: Qq(QP ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                  onClick: () => {
                    xP(!QP)
                  },
                  children: (0, ne.jsx)(Je.b, {
                    name: QP ? "moon" : "sun-bright"
                  })
                })
              }), (0, ne.jsx)(DN.i, {
                tooltipInner: Qq(yy ? "codeEditorWorld:submitCodeTooltip" : "codeEditor:submitCodeTooltip"),
                placement: "top",
                children: (0, ne.jsx)(ue.m, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    JM(yy), yy && IP("worldView")
                  },
                  padDefaultFocus: !0,
                  children: Qq("codeEditor:submitCode")
                })
              }), (0, ne.jsxs)(vM, {
                forceOpen: qN,
                children: [(0, ne.jsx)(JN.e, {
                  tutorial: NN,
                  step: mP ? "hideDocsButton" : "docsButton",
                  text: Qq(mP ? "codeEditor:tutorialHideDocs" : "codeEditor:tutorialDocs"),
                  enabled: !!aP,
                  placement: "top",
                  waitForClick: !0,
                  onPrevious: mP && "welcome" === NN ? lq : void 0,
                  children: (0, ne.jsx)(pM, {
                    id: "docs",
                    shown: cq("docs"),
                    toggle: ey("docs", (() => {
                      (0, vN.e)(mP ? "hideDocsButton" : "docsButton"), dP(!mP), nP(!1)
                    }))
                  })
                }), jP && (0, ne.jsx)(pM, {
                  id: "chat",
                  shown: cq("chat"),
                  toggle: ey("chat", (() => {
                    ZP.current = !VP, FP(!VP)
                  }))
                }), mq && (0, ne.jsx)(pM, {
                  id: "console",
                  shown: cq("console"),
                  toggle: ey("console", Hq.toggle)
                }), (0, ne.jsx)(pM, {
                  id: "worldView",
                  className: "CodeEditorWorldEntry",
                  shown: aq,
                  toggle: ey("worldView", wq)
                })]
              }), cP && (0, ne.jsx)(JN.e, {
                tutorial: YN,
                step: AP ? "hideAiHelperButton" : "aiHelperButton",
                text: Qq(AP ? "codeEditorAiTutorial:hideAiHelperButton" : "welcome" === YN ? "codeEditorAiTutorial:welcomeAiHelperButton" : "codeEditorAiTutorial:aiHelperButton"),
                enabled: !!aP,
                placement: "top",
                waitForClick: !0,
                onPrevious: AP && "welcome" === YN ? sq : void 0,
                children: (0, ne.jsx)(Rq, {
                  className: "CodeEditorButton",
                  onClick: ey("ai", (() => {
                    (0, vN.e)(AP ? "hideAiHelperButton" : "aiHelperButton"), nP(!AP), dP(!1)
                  })),
                  children: AP && !bq("ai") ? "Hide AI Helper" : xq ? "Fix error with AI" : "AI Helper"
                })
              }), (0, ne.jsx)(DN.i, {
                tooltipInner: Qq("codeEditor:formatCodeTooltip"),
                placement: "top",
                children: (0, ne.jsx)(ue.e, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    qe.l.Dx("FormatCode")
                  },
                  children: Qq("codeEditor:formatCode")
                })
              }), (0, ne.jsx)(DN.i, {
                tooltipInner: Qq("codeEditor:copyCodeTooltip"),
                placement: "top",
                children: (0, ne.jsx)(ue.e, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    navigator.clipboard.writeText(fe.current).then((() => {
                      LM({
                        message: "Successfully copied code to clipboard",
                        type: "success"
                      })
                    })).catch((() => {
                      LM({
                        message: "Failed to copy code to clipboard",
                        type: "warning"
                      })
                    }))
                  },
                  children: Qq("codeEditor:copyCode")
                })
              }), (0, ne.jsx)(DN.i, {
                tooltipInner: Qq(yP ? "codeEditor:hideTooltipsTooltip" : "codeEditor:showTooltipsTooltip"),
                placement: "top",
                children: (0, ne.jsx)(ue.e, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    tP(!yP)
                  },
                  children: Qq(yP ? "codeEditor:hideTooltips" : "codeEditor:showTooltips")
                })
              }), !Ce && (0, ne.jsx)(DN.i, {
                tooltipInner: Qq("codeEditor:worldCodeTooltip"),
                placement: "top",
                hideTooltip: "worldCodeButton" === eN,
                children: (0, ne.jsx)(JN.e, {
                  tutorial: "welcome",
                  step: "worldCodeButton",
                  text: Qq("codeEditor:tutorialWorldCodeButton"),
                  enabled: !!aP,
                  placement: "top",
                  waitForClick: !0,
                  children: (0, ne.jsx)(ue.D, {
                    className: "CodeEditorButton",
                    onClick: () => {
                      "worldCodeButton" === eN && ((0, vN.e)("worldCodeButton"), lN.current = !0), qe.l.Dx("EditLobbyCode", {
                        pos: Ie
                      })
                    },
                    children: Qq("codeEditor:worldCode")
                  })
                })
              }), (Ce || eM || cP) && (0, ne.jsx)(DN.i, {
                tooltipInner: Qq("codeEditor:moreOptionsTooltip"),
                placement: "top",
                children: (0, ne.jsx)(ue.e, {
                  className: "CodeEditorButton CodeEditorMoreButton",
                  onClick: () => {
                    hN(!0)
                  },
                  children: (0, ne.jsx)(Je.b, {
                    name: "ellipsis"
                  })
                })
              })]
            }), LN && (0, ne.jsx)(ve.d, {
              middleScreenPopupContainerClassName: "CodeEditorMoreOptionsPopup",
              close: () => {
                hN(!1)
              },
              body: (0, ne.jsx)(kN, {
                engine: eM,
                onSetEngine: IM,
                aiHints: cP ? {
                  shown: RP,
                  setShown: LP
                } : null,
                isWorldCode: Ce,
                variation: dN ? {
                  name: xN,
                  setName: RN,
                  reload: rM
                } : null
              })
            })]
          });
        return Ce ? Te && (0, ne.jsxs)(EM.b, {
          className: Fe()("CodeEditorBg", Yy),
          bleed: !0,
          "data-taps-while-playing": "",
          children: [(0, ne.jsx)(TM.h, {
            children: (0, ne.jsxs)("div", {
              className: "CodeEditorBarControls",
              children: [ty, ly]
            })
          }), sy]
        }) : (0, ne.jsxs)(me.c, {
          className: Fe()("CodeEditorBg", Yy),
          close: zM,
          escDoesExit: !1,
          show: Te,
          togglePointerLock: !1,
          tapsWhilePlaying: !0,
          globallyUniqueKey: "CodeBlockEditor",
          children: [(0, ne.jsx)("div", {
            className: "CodeEditorTitle",
            children: "Code Block"
          }), (0, ne.jsxs)("div", {
            className: "CodeEditorTopBar",
            children: [(0, ne.jsx)("div", {
              className: "CodeEditorTopLeft",
              children: ty
            }), (0, ne.jsxs)("div", {
              className: "CodeEditorTopRight",
              children: [ly, (0, ne.jsx)(DN.i, {
                tooltipInner: Qq("codeEditor:closeTooltip"),
                children: (0, ne.jsx)("div", {
                  className: "CodeEditorCloseButtonClickZone",
                  onClick: () => {
                    zM()
                  },
                  children: (0, ne.jsx)(ue.l, {
                    className: "CodeEditorCloseButton"
                  })
                })
              })]
            })]
          }), sy]
        })
      }))
  },
  42255: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => xe,
      d: () => Qe
    });
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(1974),
      te = Ne(1411);
    const le = 200,
      se = 160;

    function Qe() {
      return window.matchMedia("(max-width: 900px)").matches
    }

    function xe(ee) {
      let {
        side: Pe,
        defaultSize: Ne,
        covers: qe,
        onClose: Qe,
        className: xe,
        children: Re
      } = ee;
      const Le = (0, Me.useRef)(null),
        [me, he] = (0, Me.useState)(null),
        [ue, He] = (0, Me.useState)(Ne);
      ue !== Ne && (He(Ne), he(null));
      const Xe = (0, Me.useRef)(null),
        de = "top" === Pe || "bottom" === Pe,
        Ve = ee => de ? ee.clientY : ee.clientX,
        Fe = () => {
          Xe.current = null
        };
      return (0, te.jsxs)("div", {
        ref: Le,
        className: ye()("ResizableSidePanel", Pe && `ResizableSidePanel-${Pe}`, xe, {
          Covers: "always" === qe,
          CoversWhenNarrow: "narrow" === qe,
          Dragged: null !== me
        }),
        style: {
          [de ? "height" : "width"]: null !== me && void 0 !== me ? me : Ne
        },
        children: [Re, Pe && (0, te.jsx)("div", {
          className: "ResizableSidePanelHandle",
          role: "separator",
          "aria-orientation": de ? "horizontal" : "vertical",
          onPointerDown: ee => {
            if (0 !== ee.button) return;
            ee.preventDefault();
            const Pe = Le.current,
              Ne = Array.from(Pe.parentElement.children).reduce(((ee, Ne) => {
                const Me = getComputedStyle(Ne);
                if (Ne === Pe || "0" === Me.flexGrow) return ee;
                const qe = de ? Me.minHeight : Me.minWidth,
                  ye = parseFloat(qe);
                "auto" === qe || qe.endsWith("px") || console.warn(`ResizableSidePanel: a neighbour's minimum ${qe} isn't a length, so it may be squeezed`);
                const Ye = Math.max(se, ye || 0);
                return ee + Math.max(0, (ee => de ? ee.clientHeight : ee.clientWidth)(Ne) - Ye)
              }), 0),
              Me = de ? Pe.offsetHeight : Pe.offsetWidth,
              qe = Math.min(le, Me),
              ye = Math.max(qe, Me + Ne);
            Xe.current = {
              start: Ve(ee),
              startSize: Me,
              minSize: qe,
              maxSize: ye
            }, ee.currentTarget.setPointerCapture(ee.pointerId)
          },
          onPointerMove: ee => {
            const Ne = Xe.current;
            if (!Ne) return;
            const Me = "right" === Pe || "bottom" === Pe ? Ne.start - Ve(ee) : Ve(ee) - Ne.start;
            he(Math.min(Ne.maxSize, Math.max(Ne.minSize, Ne.startSize + Me)))
          },
          onPointerUp: Fe,
          onPointerCancel: Fe,
          onLostPointerCapture: Fe
        }), Qe && (0, te.jsx)(Ye.l, {
          className: "ResizableSidePanelClose",
          onClick: Qe
        })]
      })
    }
  },
  42265: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => qe
    });
    var Me = Ne(42166);

    function qe(ee, Pe) {
      var Ne;
      const Me = ye(ee, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]),
        qe = null === (Ne = /^([\w$.]+) (?:needs|couldn't|didn't|isn't a function)/.exec(Me)) || void 0 === Ne ? void 0 : Ne[1],
        Ye = qe && void 0 !== Pe ? function(ee, Pe) {
          const Ne = Pe.replace(/[$.]/g, "\\$&"),
            Me = new RegExp(`(^|[^\\w$.])${Ne}\\s*\\(`),
            qe = ee.split("\n").flatMap(((ee, Pe) => Me.test(ee) ? [Pe + 1] : []));
          return 1 === qe.length ? qe[0] : void 0
        }(Pe, qe) : void 0;
      return Ye ? {
        text: ye(ee, !1),
        line: Ye
      } : {
        text: Me
      }
    }

    function ye(ee, Pe) {
      const Ne = ee.replace(Me.i, ""),
        [qe, ...ye] = Ne.split("\n"),
        {
          when: Ye,
          rest: te
        } = function(ee) {
          const Pe = /^Error in world code init:\s*/.exec(ee);
          if (Pe) return {
            when: "when your world started",
            rest: ee.slice(Pe[0].length)
          };
          const Ne = /^World code (?:error|could not start):\s*/.exec(ee);
          if (Ne) return {
            when: "",
            rest: ee.slice(Ne[0].length)
          };
          const Me = /^World code (\w+):\s*/.exec(ee);
          return Me ? {
            when: `in ${Me[1]}`,
            rest: ee.slice(Me[0].length)
          } : {
            when: "",
            rest: ee
          }
        }(qe.trim()),
        le = Ye && Pe ? ` ${Ye}` : "",
        se = /(?:ApiError:\s*)?(\w+) didn't work/.exec(te);
      if (se) {
        var Qe, xe, Re, Le, me;
        const ee = /^Invalid argument #(\d+)(?:\s*\(([^)]*)\))?:?\s*(.*)$/.exec(null !== (Qe = null === (xe = ye[0]) || void 0 === xe ? void 0 : xe.trim()) && void 0 !== Qe ? Qe : ""),
          Pe = null === (Re = /^Expected(?: type)?:?\s*(.*)$/.exec(null !== (Le = null === (me = ye[1]) || void 0 === me ? void 0 : me.trim()) && void 0 !== Le ? Le : "")) || void 0 === Re ? void 0 : Re[1],
          Ne = Pe ? function(ee) {
            const Pe = ee.split(/\s+or\s+/)[0].trim();
            return /^(a|an|the)\s/i.test(Pe) || !/^[a-z]/i.test(Pe) ? Pe : `${/^[aeiou]/i.test(Pe)?"an":"a"} ${Pe}`
          }(Pe) : void 0;
        return Ne && null !== ee && void 0 !== ee && ee[3] ? `api.${se[1]} needs ${Ne}, but it got ${ee[3]}${le}.` : ee ? `api.${se[1]} couldn't use its ${he=Number(ee[1]),1===he?"first":2===he?"second":3===he?"third":4===he?"fourth":`#${he}`} argument${le}.${Ne?` It needs ${Ne}.`:""}` : `api.${se[1]} didn't work${le}.`
      }
      var he;
      const ue = /TypeError:\s*(?:(.+?) is )?not a function/.exec(te);
      if (ue) return ue[1] ? `${ue[1]} isn't a function${le}. Check its name is spelt exactly right.` : `Your code called something that isn't a function${le}. Check each name it calls is spelt exactly right.`;
      const He = /ReferenceError:\s*'?([^'\s]+)'? is not defined/.exec(te);
      if (He) return `${He[1]} isn't defined${le}. Check the spelling, or create it before using it.`;
      const Xe = /TypeError:\s*[Cc]annot read propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(reading '([^']+)'\))?/.exec(te);
      if (Xe) {
        var de;
        const ee = null !== (de = Xe[1]) && void 0 !== de ? de : Xe[3];
        return `Your code tried to read${ee?` .${ee}`:" something"} from ${Xe[2]}${le}: a value it expected wasn't there.`
      }
      const Ve = /TypeError:\s*[Cc]annot set propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(setting '([^']+)'\))?/.exec(te);
      if (Ve) {
        var Fe;
        const ee = null !== (Fe = Ve[1]) && void 0 !== Fe ? Fe : Ve[3];
        return `Your code tried to set ${ee?`.${ee}`:"something"} on ${Ve[2]}${le}: a value it expected wasn't there.`
      }
      const Se = /TypeError:\s*[Cc]annot create property '([^']+)' on (number|string|boolean|bigint) '(.*)'/.exec(te);
      if (Se) {
        const [, ee, Pe, Ne] = Se, {
          thing: Me,
          kind: qe
        } = function(ee, Pe) {
          return "string" === ee ? {
            thing: `the text "${Pe}"`,
            kind: "text"
          } : "boolean" === ee ? {
            thing: `the value ${Pe}`,
            kind: "true or false"
          } : {
            thing: `the number ${Pe}`,
            kind: "a number"
          }
        }(Pe, Ne);
        return `Your code tried to give ${Me} a .${ee}${le}, but ${qe} can't hold anything.`
      }
      return /RangeError:\s*Maximum call stack size exceeded|InternalError:\s*stack overflow/.test(te) ? `A function kept calling itself and never stopped${le}.` : `Your code hit an error${le}: ${te.replace(/^\w*Error:\s*/,"")}`
    }
  },
  42228: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => le,
      e: () => te,
      g: () => Ye
    });
    var Me = Ne(42235),
      qe = Ne(42239),
      ye = Ne(1411);
    const Ye = new Me.d("aiHelperMistralSafetyCheck"),
      te = new qe.e((() => {
        Ye.set(!0)
      }), {
        title: "aiHelperSafetyCheck:title",
        confirmText: "aiHelperSafetyCheck:turnOn",
        notice: async () => {
          const {
            WorldCodeAiMistralNotice: ee
          } = await Ne.e(191).then((() => Ne(10145)));
          return (0, ye.jsx)(ee, {})
        },
        optOut: {
          cancelText: "aiHelperSafetyCheck:noThanks",
          decline: () => {
            Ye.set(!1)
          }
        }
      });
    async function le() {
      return null !== await Ye.refresh() ? Ye.get() : null === Ye.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await te.ask(), Ye.get())
    }
  },
  42239: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => qe
    });
    var Me = Ne(42197);
    class qe {
      constructor(ee, Pe) {
        this.accept = ee, this.popup = Pe, this.isAsking = !1, this.closePopup = null
      }
      async ask() {
        if (this.isAsking) return !1;
        this.isAsking = !0;
        try {
          var ee, Pe;
          const [{
            NotificationProvider: ye
          }, Ye] = await Promise.all([Promise.resolve().then((() => Ne(1834))), this.popup.notice()]), te = ye.showPromptPopup({
            title: this.popup.title,
            subtitle: Ye,
            confirmText: this.popup.confirmText,
            cancelText: null !== (ee = null === (Pe = this.popup.optOut) || void 0 === Pe ? void 0 : Pe.cancelText) && void 0 !== ee ? ee : "general:cancel",
            tone: void 0 === this.popup.optOut ? "default" : "neutral",
            disablePressBackgroundToClose: void 0 !== this.popup.optOut,
            middleScreenPopupContainerClassName: Me.c
          });
          this.closePopup = te.tearDownNotification;
          const le = await te.getResult();
          if (!0 === le) this.accept();
          else if (!1 === le) {
            var qe;
            null === (qe = this.popup.optOut) || void 0 === qe || qe.decline()
          }
          return !0 === le
        } finally {
          this.isAsking = !1, this.closePopup = null
        }
      }
      close() {
        return !!this.closePopup && (this.closePopup(), !0)
      }
    }
  },
  42293: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => qe,
      g: () => Me
    });
    const Me = {
      key: "worldCode",
      label: "World Code",
      codeBlock: !1
    };

    function qe(ee, Pe, Ne) {
      return {
        key: ee,
        label: `Code block at ${Pe.join(", ")}`,
        codeBlock: !0,
        pos: Pe,
        canChangePos: Ne
      }
    }
  },
  42291: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Me,
      e: () => ye,
      h: () => Ye,
      l: () => qe
    });
    const Me = "code block",
      qe = "World Code/";

    function ye(ee) {
      return ee.trim().toLowerCase().startsWith(qe.toLowerCase())
    }

    function Ye(ee) {
      return ee.trim().slice(qe.length).replace(/^\.?\//, "")
    }
  },
  42235: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => le,
      h: () => Qe
    });
    var Me = Ne(64),
      qe = Ne(29),
      ye = Ne(37);
    let Ye = null;
    async function te() {
      var ee, Pe;
      return Ye ??= Promise.resolve().then((() => Ne(1464))).then((ee => ee.userContextManager)), null !== (ee = null === (Pe = (await Ye).peekCurrentUserContextOwner()) || void 0 === Pe ? void 0 : Pe.whamm) && void 0 !== ee ? ee : null
    }
    class le {
      constructor(ee) {
        this.storageKey = ee, this.player = null, this.accountChanges = 0, this.unsaved = new Map, this.listeners = new Set, this.listening = !1, this.subscribe = ee => (this.listen(), this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        })
      }
      get() {
        var ee, Pe;
        return null === this.player ? null : null !== (ee = null !== (Pe = this.unsaved.get(this.player)) && void 0 !== Pe ? Pe : this.readAnswers()[this.player]) && void 0 !== ee ? ee : null
      }
      getPlayer() {
        return this.player
      }
      async refresh() {
        this.listen();
        const ee = this.accountChanges,
          Pe = await te().catch((ee => (console.error(`AI Helper: couldn't look up the player for ${this.storageKey}`, ee), null)));
        return null !== Pe && Pe !== this.player && ee === this.accountChanges && (this.player = Pe, this.notify()), this.get()
      }
      set(ee) {
        null !== this.player ? (ye.k.setItem(this.storageKey, {
          ...this.readAnswers(),
          [this.player]: ee
        }) ? this.unsaved.delete(this.player) : this.unsaved.set(this.player, ee), this.notify()) : console.warn(`AI Helper: ${this.storageKey} answered before the player was known`)
      }
      readAnswers() {
        const ee = ye.k.getItem(this.storageKey);
        return null !== ee && "object" === typeof ee ? ee : {}
      }
      listen() {
        this.listening || (this.listening = !0, window.addEventListener("storage", (() => {
          this.notify()
        })), qe.l.subscribe("userContextUpdated", (() => {
          this.accountChanges++, null !== this.player && (this.player = null, this.notify()), this.refresh()
        })))
      }
      notify() {
        for (const ee of this.listeners) ee()
      }
    }

    function se(ee) {
      return {
        answer: ee.get(),
        hasPlayer: null !== ee.getPlayer()
      }
    }

    function Qe(ee) {
      const [Pe, Ne] = (0, Me.useState)((() => se(ee)));
      return (0, Me.useEffect)((() => {
        const Pe = ee.subscribe((() => {
          Ne(se(ee))
        }));
        return ee.refresh(), Pe
      }), [ee]), Pe
    }
  },
  42242: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      A: () => Le,
      C: () => he,
      d: () => Ye,
      g: () => se,
      k: () => Qe,
      l: () => me,
      p: () => xe,
      t: () => le,
      x: () => Re
    });
    var Me = Ne(64),
      qe = Ne(37),
      ye = Ne(99);
    class Ye {
      constructor(ee, Pe, Ne) {
        let Me = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this.storageKey = ee, this.defaultValue = Pe, this.parse = Ne, this.canChange = Me, this.value = null, this.listeners = new Set, this.get = () => {
          if (!this.canChange) return this.defaultValue;
          var ee;
          null === this.value && (this.value = null !== (ee = this.parse(qe.k.getItem(this.storageKey))) && void 0 !== ee ? ee : this.defaultValue);
          return this.value
        }, this.set = ee => {
          this.value = ee, qe.k.setItem(this.storageKey, ee);
          for (const Pe of this.listeners) Pe(ee)
        }
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
    }

    function te(ee) {
      return "boolean" === typeof ee ? ee : null
    }
    const le = new Ye("codeEditorLightMode", !1, te),
      se = new Ye("codeEditorAiHints", !0, te),
      Qe = new Ye("codeEditorAiKeySafetyCheck", !0, te, ye.featureFlags.isOwnTopLevelSite),
      xe = new Ye("codeEditorErrorNotes", !0, te),
      Re = new Ye("codeEditorLogNotes", !1, te),
      Le = new Ye("codeEditorWhatRan", !1, te),
      me = new Ye("codeEditorConsoleShown", !0, te);

    function he(ee) {
      const [Pe, Ne] = (0, Me.useState)(ee.get);
      return (0, Me.useEffect)((() => {
        const Pe = ee.subscribe(Ne);
        return Ne(ee.get()), Pe
      }), [ee]), [Pe, ee.set]
    }
  },
  42197: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Me
    });
    const Me = "CodeEditorPopup"
  },
  42251: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => se,
      f: () => le
    });
    var Me = Ne(1834),
      qe = Ne(42228),
      ye = Ne(42242),
      Ye = Ne(42197);

    function te(ee, Pe, Ne) {
      ee ? Ne(!0) : Me.NotificationProvider.showPromptPopup({
        title: Pe,
        confirmText: "general:yes",
        tone: "destructive",
        cancelText: "general:no",
        middleScreenPopupContainerClassName: Ye.c
      }).getResult().then((ee => {
        !0 === ee && Ne(!1)
      }))
    }

    function le(ee) {
      te(ee, "aiHelperSafetyCheck:offWarning", (ee => {
        qe.g.set(ee)
      }))
    }

    function se(ee) {
      te(ee, "codeEditorAiKeySafetyCheck:offWarning", ye.k.set)
    }
  },
  42274: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => qe,
      g: () => ye,
      k: () => Ye
    });
    var Me = Ne(42166);

    function qe(ee, Pe) {
      return "errors" === Pe ? (0, Me.m)(ee.kind) : "logs" !== Pe || ("log" === ee.kind || "result" === ee.kind)
    }

    function ye(ee) {
      return "pending" === ee.verdict
    }

    function Ye(ee) {
      return ee.findLast((ee => !ye(ee)))
    }
  },
  42287: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ye
    });
    var Me = Ne(42166);

    function qe(ee) {
      var Pe;
      let {
        kind: Ne,
        text: Me,
        callback: qe,
        codeBlock: ye,
        location: Ye
      } = ee;
      return JSON.stringify([Ne, null !== qe && void 0 !== qe ? qe : null, null !== ye && void 0 !== ye ? ye : null, Ye ? [Ye.path, Ye.line, null !== (Pe = Ye.column) && void 0 !== Pe ? Pe : null] : null, Me])
    }
    class ye {
      constructor() {
        this.nextEntryId = 1, this.outputRunEntryIds = new Map
      }
      forgetRepeats() {
        this.outputRunEntryIds.clear()
      }
      add(ee, Pe, Ne, ye, Ye, te) {
        var le, se;
        const Qe = function(ee, Pe) {
            return "log" === ee ? Pe.replace(/^Log: /, "") : "error" === ee ? Pe.replace(Me.i, "") : Pe
          }(Ne.kind, ye),
          xe = null !== (le = Ne.repeats) && void 0 !== le ? le : 1,
          Re = null === (se = Ne.codeBlock) || void 0 === se ? void 0 : se.pos,
          Le = qe({
            kind: Ne.kind,
            text: Qe,
            callback: Ne.callback,
            codeBlock: Re,
            location: Ne.location
          }),
          me = this.outputRunEntryIds.get(Le),
          he = void 0 === me ? -1 : ee.findIndex((ee => ee.id === me));
        if (-1 !== he) {
          const Ne = {
            ...ee[he],
            count: ee[he].count + xe,
            lastAt: te
          };
          return {
            entries: [...ee.slice(0, he), Ne, ...ee.slice(he + 1)],
            runs: Pe
          }
        }
        const ue = {
          id: this.nextEntryId++,
          kind: Ne.kind,
          text: Qe,
          ...void 0 !== Ne.callback ? {
            callback: Ne.callback
          } : {},
          ...Re ? {
            codeBlock: Re
          } : {},
          ...Ne.location ? {
            location: Ne.location
          } : {},
          count: xe,
          lastAt: te,
          runId: Ye
        };
        if (this.outputRunEntryIds.set(Le, ue.id), ee.length < 500) return {
          entries: [...ee, ue],
          runs: Pe
        };
        const He = [...ee, ue],
          Xe = He.findIndex((ee => {
            let {
              kind: Pe
            } = ee;
            return !(0, Me.m)(Pe)
          })),
          de = -1 === Xe ? 0 : Xe,
          Ve = He[de],
          Fe = [...He.slice(0, de), ...He.slice(de + 1)],
          Se = qe(Ve);
        return this.outputRunEntryIds.get(Se) === Ve.id && this.outputRunEntryIds.delete(Se), {
          entries: Fe,
          runs: Pe.filter((ee => ee.id >= Fe[0].runId))
        }
      }
    }
  },
  42280: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => se,
      d: () => Qe
    });
    var Me = Ne(42166),
      qe = Ne(5618),
      ye = Ne(3437),
      Ye = Ne(42287),
      te = Ne(42274),
      le = Ne(42289);
    const se = 2e4;
    const Qe = new class {
      constructor(ee) {
        this.deps = ee, this.state = {
          entries: [],
          runs: [],
          activity: null
        }, this.listeners = new Set, this.errorListeners = new Set, this.stopListening = [], this.nextRunId = 1, this.entryMerger = new Ye.c, this.outputLoad = null, this.lateRunId = null, this.leaveArmed = !1, this.getState = () => this.state, this.subscribe = ee => (this.listeners.add(ee), this.listen(), () => {
          this.listeners.delete(ee), this.stopIfUnheard()
        }), this.subscribeErrors = ee => (this.errorListeners.add(ee), this.listen(), () => {
          this.errorListeners.delete(ee), this.stopIfUnheard()
        })
      }
      startRun() {
        this.addRun("pending", !0), this.deps.setTimeout((() => {
          this.settleUnansweredRuns()
        }), se)
      }
      clear() {
        var ee, Pe;
        this.entryMerger.forgetRepeats();
        const Ne = null !== (ee = null === (Pe = (0, te.k)(this.state.runs)) || void 0 === Pe ? void 0 : Pe.id) && void 0 !== ee ? ee : 0,
          Me = this.state.runs.filter((ee => ee.id >= Ne));
        this.setState({
          ...this.state,
          entries: [],
          runs: Me
        })
      }
      listen() {
        this.stopListening.length > 0 || (this.stopListening = [this.deps.source.subscribeChat((ee => {
          this.addLine(ee)
        })), this.deps.source.subscribeActivity((ee => {
          this.addActivity(ee)
        }))])
      }
      stopIfUnheard() {
        if (!(this.listeners.size > 0 || this.errorListeners.size > 0)) {
          for (const ee of this.stopListening) ee();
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
      withoutEmptyRuns(ee) {
        const Pe = (0, te.k)(this.state.runs),
          Ne = new Set(this.state.entries.map((ee => ee.runId)));
        return ee.filter((ee => (0, te.g)(ee) || ee === Pe || Ne.has(ee.id)))
      }
      addRun(ee, Pe) {
        this.armLeave();
        const Ne = "pending" === ee,
          Me = this.withoutEmptyRuns(this.state.runs),
          qe = Me.findIndex(te.g),
          ye = Ne || -1 === qe ? Me.length : qe,
          Ye = ye === Me.length ? this.nextRunId : Me[ye].id;
        this.nextRunId++;
        const le = {
            id: Ye,
            startedAt: this.deps.now(),
            verdict: ee,
            callbacks: [],
            mine: Pe
          },
          se = Me.slice(ye).map((ee => ({
            ...ee,
            id: ee.id + 1
          }))),
          Qe = [...Me.slice(0, ye), le, ...se];
        return Ne ? this.setState({
          ...this.state,
          runs: Qe
        }) : this.beginOutputRun(Qe, ee), Ye
      }
      beginOutputRun(ee, Pe) {
        this.entryMerger.forgetRepeats(), this.setState({
          ...this.state,
          runs: ee,
          activity: "notStarted" === Pe ? this.state.activity : null
        })
      }
      updateRun(ee, Pe) {
        const Ne = this.state.runs.map((Ne => Ne.id === ee ? {
          ...Ne,
          ...Pe
        } : Ne));
        this.setState({
          ...this.state,
          runs: Ne
        })
      }
      answerRun(ee) {
        var Pe, Ne, Me;
        const qe = this.state.runs.at(-1),
          ye = (null === qe || void 0 === qe ? void 0 : qe.id) === this.lateRunId && "unchanged" === qe.verdict && this.deps.now() - qe.startedAt < 6e4,
          Ye = null !== (Pe = this.state.runs.findLast(te.g)) && void 0 !== Pe ? Pe : ye ? qe : void 0;
        if (!Ye) return null;
        this.lateRunId = null;
        const le = null !== (Ne = null === (Me = (0, te.k)(this.state.runs)) || void 0 === Me ? void 0 : Me.callbacks) && void 0 !== Ne ? Ne : [];
        return this.beginOutputRun(this.state.runs.map((Pe => Pe === Ye ? {
          ...Pe,
          verdict: ee,
          callbacks: []
        } : (0, te.g)(Pe) ? {
          ...Pe,
          verdict: "unchanged",
          callbacks: le
        } : Pe)), ee), Ye.id
      }
      settleUnansweredRuns() {
        var ee, Pe;
        const Ne = this.deps.now(),
          Me = this.state.runs.filter((ee => (0, te.g)(ee) && Ne - ee.startedAt >= se));
        if (0 === Me.length) {
          const ee = this.state.runs.find(te.g);
          return void(ee && this.deps.setTimeout((() => {
            this.settleUnansweredRuns()
          }), ee.startedAt + se - Ne))
        }
        const qe = null !== (ee = null === (Pe = (0, te.k)(this.state.runs)) || void 0 === Pe ? void 0 : Pe.callbacks) && void 0 !== ee ? ee : [];
        this.entryMerger.forgetRepeats(), this.lateRunId = Me[Me.length - 1].id;
        const ye = this.state.runs.map((ee => Me.includes(ee) ? {
          ...ee,
          verdict: "unchanged",
          callbacks: qe
        } : ee));
        this.setState({
          ...this.state,
          runs: ye
        })
      }
      followLoad(ee, Pe) {
        var Ne;
        const Me = this.outputLoad;
        if (null !== Me && ee <= Me.load && (null !== Me.runId || !Pe)) return this.outputLoad = {
          ...Me,
          started: Me.started || Pe
        }, this.outputLoad;
        const qe = null === Me && !Pe && !this.state.runs.some(te.g) ? null : null !== (Ne = this.answerRun("running")) && void 0 !== Ne ? Ne : this.addRun("running", !1);
        return this.outputLoad = {
          load: ee,
          runId: qe,
          started: Pe
        }, this.outputLoad
      }
      addLine(ee) {
        var Pe;
        let {
          content: Ne,
          worldCodeOutput: ye
        } = ee;
        if (!ye) return;
        this.armLeave();
        const Ye = void 0 === ye.load ? null : this.followLoad(ye.load, "started" === ye.kind);
        if ("started" === ye.kind) {
          var le;
          if (Ye && null !== Ye.runId) this.updateRun(Ye.runId, {
            verdict: "running",
            callbacks: null !== (le = ye.callbacks) && void 0 !== le ? le : [],
            mine: !0 === ye.submittedByYou
          });
          return
        }
        const se = "notStarted" === ye.kind || "error" === ye.kind && ye.callback === Me.f;
        Ye && null !== Ye.runId && se && !Ye.started ? this.updateRun(Ye.runId, {
          verdict: "failed",
          callbacks: []
        }) : "notStarted" !== ye.kind || null !== (null === Ye || void 0 === Ye ? void 0 : Ye.runId) && (Ye || null !== this.answerRun("notStarted")) || this.addRun("notStarted", !1);
        const Qe = (0, qe.c)(Ne),
          xe = (0, te.k)(this.state.runs),
          Re = null !== (Pe = null === xe || void 0 === xe ? void 0 : xe.id) && void 0 !== Pe ? Pe : 0,
          Le = (0, Me.m)(ye.kind),
          {
            entries: me,
            runs: he
          } = this.entryMerger.add(this.state.entries, this.state.runs, ye, Qe, Re, this.deps.now());
        if (this.setState({
            ...this.state,
            entries: me,
            runs: he
          }), Le) {
          var ue;
          const ee = {
            text: Qe,
            runId: Re,
            mine: null !== (ue = null === xe || void 0 === xe ? void 0 : xe.mine) && void 0 !== ue && ue
          };
          for (const Pe of this.errorListeners) Pe(ee)
        }
      }
      addActivity(ee) {
        let {
          load: Pe,
          windowMs: Ne,
          callbacks: Me
        } = ee;
        if (this.armLeave(), this.followLoad(Pe, !1).load !== Pe) return;
        const qe = this.deps.now(),
          ye = {
            windowMs: Ne,
            callbacks: Me.map((ee => {
              let {
                callback: Pe,
                runs: Ne,
                recentRuns: Me,
                errors: ye,
                ms: Ye,
                lastRanMsAgo: te
              } = ee;
              return {
                callback: Pe,
                runs: Ne,
                recentRuns: Me,
                errors: ye,
                ms: Ye,
                lastRanAt: null === te ? null : qe - te
              }
            })).sort(((ee, Pe) => ee.callback.localeCompare(Pe.callback)))
          };
        this.setState({
          ...this.state,
          activity: ye
        })
      }
      setState(ee) {
        this.state = ee;
        for (const Pe of this.listeners) Pe()
      }
    }({
      source: new le.e,
      onNextLeave: ye.e,
      now: Date.now,
      setTimeout: (ee, Pe) => {
        window.setTimeout(ee, Pe)
      }
    })
  },
  42289: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => qe
    });
    var Me = Ne(29);
    class qe {
      subscribeChat(ee) {
        return (0, Me.m)("chat", ee)
      }
      subscribeActivity(ee) {
        return (0, Me.m)("worldCodeCallbackActivity", ee)
      }
      subscribeRuns(ee) {
        return (0, Me.m)("codeBlockRun", ee)
      }
    }
  },
  42218: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      C: () => ke,
      G: () => ze,
      J: () => Re,
      N: () => pe,
      O: () => je,
      S: () => Ke,
      V: () => ve,
      c: () => me,
      g: () => le,
      j: () => he,
      m: () => We,
      p: () => te,
      r: () => Qe,
      t: () => Le,
      w: () => ue,
      z: () => Ve
    });
    var Me = Ne(4256),
      qe = Ne(42209);
    const ye = "bloxd-world-code-directory-sync",
      Ye = "handles",
      te = "[INVALID SCHEMATIC PLACEHOLDER]";

    function le(ee, Pe) {
      return `${ee}::${Pe}`
    }
    const se = new Set(["node_modules", ".git"]);

    function Qe() {
      return "undefined" !== typeof window && "function" === typeof window.showDirectoryPicker
    }

    function xe() {
      return new Promise(((ee, Pe) => {
        const Ne = indexedDB.open(ye, 1);
        Ne.onupgradeneeded = () => {
          const ee = Ne.result;
          ee.objectStoreNames.contains(Ye) || ee.createObjectStore(Ye)
        }, Ne.onsuccess = () => {
          ee(Ne.result)
        }, Ne.onerror = () => {
          var ee;
          Pe(null !== (ee = Ne.error) && void 0 !== ee ? ee : new Error("Failed to open directory sync IndexedDB"))
        }
      }))
    }
    async function Re(ee, Pe) {
      const Ne = await xe();
      try {
        await new Promise(((Me, qe) => {
          const ye = Ne.transaction(Ye, "readwrite");
          ye.objectStore(Ye).put(Pe, ee), ye.oncomplete = () => {
            Me()
          }, ye.onerror = () => {
            var ee;
            qe(null !== (ee = ye.error) && void 0 !== ee ? ee : new Error("Failed to store directory handle"))
          }
        }))
      } finally {
        Ne.close()
      }
    }
    async function Le(ee) {
      const Pe = await xe();
      try {
        return await new Promise(((Ne, Me) => {
          const qe = Pe.transaction(Ye, "readonly").objectStore(Ye).get(ee);
          qe.onsuccess = () => {
            var ee;
            Ne(null !== (ee = qe.result) && void 0 !== ee ? ee : null)
          }, qe.onerror = () => {
            var ee;
            Me(null !== (ee = qe.error) && void 0 !== ee ? ee : new Error("Failed to load directory handle"))
          }
        }))
      } finally {
        Pe.close()
      }
    }
    async function me(ee) {
      const Pe = await xe();
      try {
        await new Promise(((Ne, Me) => {
          const qe = Pe.transaction(Ye, "readwrite");
          qe.objectStore(Ye).delete(ee), qe.oncomplete = () => {
            Ne()
          }, qe.onerror = () => {
            var ee;
            Me(null !== (ee = qe.error) && void 0 !== ee ? ee : new Error("Failed to clear directory handle"))
          }
        }))
      } finally {
        Pe.close()
      }
    }
    async function he(ee) {
      const Pe = {
        mode: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "readwrite"
      };
      return "granted" === await ee.queryPermission(Pe) || "granted" === await ee.requestPermission(Pe)
    }
    async function ue(ee) {
      if (!Qe()) return null;
      try {
        const Pe = await window.showDirectoryPicker({
          mode: "readwrite"
        });
        return await Re(ee, Pe), Pe
      } catch (Pe) {
        if (function(ee) {
            return ee instanceof DOMException && "AbortError" === ee.name
          }(Pe)) return null;
        throw Pe
      }
    }

    function He(ee) {
      return ee.startsWith(".") || se.has(ee)
    }

    function Xe(ee) {
      if (!ee) return !0;
      const Pe = ee.split("/");
      for (const Ne of Pe)
        if ("" === Ne || "." === Ne || ".." === Ne) return !1;
      return !0
    }
    async function de(ee, Pe, Ne) {
      for await (const [ye, Ye] of ee.entries()) {
        if ("directory" === Ye.kind) {
          if (He(ye)) continue;
          const ee = Pe ? `${Pe}/${ye}` : ye;
          if (!Xe(ee)) continue;
          await de(Ye, ee, Ne);
          continue
        }
        const ee = Pe ? `${Pe}/${ye}` : ye;
        if (!(0, Me.t)(ee) && !(0, qe.b)(ee)) continue;
        const te = await Ye.getFile();
        Ne[ee] = (0, qe.b)(ee) ? await De(te) : await te.text()
      }
    }
    async function Ve(ee) {
      const Pe = {};
      return await de(ee, "", Pe), Pe
    }

    function Fe(ee) {
      return !(!ee || ee !== ee.trim() || ee.startsWith("/") || ee.includes("\\") || ee.includes("\0")) && Xe(ee)
    }
    async function Se(ee, Pe, Ne) {
      const Me = Pe.split("/"),
        qe = Me[Me.length - 1];
      let ye = ee;
      for (let Ye = 0; Ye < Me.length - 1; Ye++) ye = await ye.getDirectoryHandle(Me[Ye], {
        create: Ne
      });
      return {
        dir: ye,
        fileName: qe
      }
    }
    async function Ze(ee, Pe, Ne) {
      if (!Fe(Pe)) throw new Error(`Refusing to write unsafe path: ${Pe}`);
      const {
        dir: Me,
        fileName: qe
      } = await Se(ee, Pe, !0), ye = await Me.getFileHandle(qe, {
        create: !0
      }), Ye = await ye.createWritable();
      await Ye.write(Ne), await Ye.close()
    }
    async function je(ee, Pe, Ne) {
      const Me = await async function(ee, Pe) {
        if (!Fe(Pe)) return null;
        try {
          const {
            dir: Ne,
            fileName: Me
          } = await Se(ee, Pe, !1), qe = await Ne.getFileHandle(Me), ye = await qe.getFile();
          return await ye.text()
        } catch (Ne) {
          if (Ne instanceof DOMException && ("NotFoundError" === Ne.name || "NotAllowedError" === Ne.name)) return null;
          throw Ne
        }
      }(ee, Pe);
      Me !== Ne && await Ze(ee, Pe, Ne)
    }
    async function Ke(ee, Pe, Ne) {
      if (!(0, Me.t)(Pe) && !(0, qe.b)(Pe)) throw new Error(`Refusing to write non-allowlisted path: ${Pe}`);
      if ((0, qe.b)(Pe)) {
        if (await Je(ee, Pe) === te) throw new Error(`Move the binary schematic ${Pe} outside the linked folder before syncing its placeholder`)
      }
      await Ze(ee, Pe, Ne)
    }
    async function ze(ee, Pe) {
      if (!Fe(Pe)) throw new Error(`Refusing to remove unsafe path: ${Pe}`);
      try {
        const {
          dir: Ne,
          fileName: Me
        } = await Se(ee, Pe, !1);
        await Ne.removeEntry(Me)
      } catch (Ne) {
        if (Ne instanceof DOMException && ("NotFoundError" === Ne.name || "NotAllowedError" === Ne.name)) return;
        throw Ne
      }
    }
    async function We(ee, Pe) {
      if (!Fe(Pe)) return null;
      try {
        const Ne = Pe.split("/");
        let Me = ee;
        for (const ee of Ne) Me = await Me.getDirectoryHandle(ee);
        return Me
      } catch (Ne) {
        if (Ne instanceof DOMException && ("NotFoundError" === Ne.name || "NotAllowedError" === Ne.name)) return null;
        throw Ne
      }
    }
    async function ke(ee, Pe) {
      if ((0, Me.t)(Pe) || (0, qe.b)(Pe)) {
        if ((0, qe.b)(Pe)) {
          if (await Je(ee, Pe) === te) throw new Error(`Refusing to remove a binary schematic: ${Pe}`)
        }
        await ze(ee, Pe)
      }
    }
    async function De(ee) {
      if (ee.size > 64) return te;
      const Pe = await ee.text();
      return Array.from(Pe).some((ee => {
        const Pe = ee.charCodeAt(0);
        return Pe < 9 || Pe > 13 && Pe < 32 || 65533 === Pe
      })) ? te : Pe
    }
    async function Je(ee, Pe) {
      try {
        const {
          dir: Ne,
          fileName: Me
        } = await Se(ee, Pe, !1);
        return await De(await (await Ne.getFileHandle(Me)).getFile())
      } catch (Ne) {
        if (Ne instanceof DOMException && "NotFoundError" === Ne.name) return null;
        throw Ne
      }
    }
    async function ve(ee, Pe) {
      const Ne = await Ve(ee);
      for (const Me of Object.keys(Ne)) Me in Pe || (0, qe.b)(Me) || await ke(ee, Me);
      for (const [ye, Ye] of Object.entries(Pe))((0, Me.t)(ye) || (0, qe.b)(ye)) && await Ke(ee, ye, Ye)
    }

    function pe(ee, Pe) {
      var Ne, Me;
      let qe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const ye = null !== (Ne = qe.debounceMs) && void 0 !== Ne ? Ne : 300,
        Ye = null !== (Me = qe.pollMs) && void 0 !== Me ? Me : 1e3;
      let te = !1,
        le = null,
        se = null,
        Qe = null;
      const xe = () => {
          te || (le && clearTimeout(le), le = setTimeout((() => {
            le = null, Re()
          }), ye))
        },
        Re = async () => {
          if (!te) try {
            if (!await he(ee, "readwrite")) return;
            const Ne = await Ve(ee);
            te || Pe(Ne)
          } catch (Ne) {
            console.error("[WorldCodeDirectorySync] Failed to read watched directory", Ne)
          }
        };
      Re();
      const Le = window.FileSystemObserver;
      if (Le) try {
        Qe = new Le((() => {
          xe()
        })), Qe.observe(ee, {
          recursive: !0
        })
      } catch (me) {
        console.warn("[WorldCodeDirectorySync] FileSystemObserver unavailable, falling back to polling", me), Qe = null
      }
      return Qe || (se = setInterval((() => {
        xe()
      }), Ye)), () => {
        te = !0, le && clearTimeout(le), se && clearInterval(se), Qe && Qe.disconnect()
      }
    }
  },
  41834: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Xe
    });
    var Me = Ne(1623),
      qe = Ne(64),
      ye = Ne(80),
      Ye = Ne(1535),
      te = Ne(1373),
      le = Ne.n(te),
      se = Ne(2398),
      Qe = Ne(1874),
      xe = Ne(1639),
      Re = Ne(1993),
      Le = Ne(2315),
      me = Ne(1989),
      he = Ne(1968),
      ue = Ne(1411);
    const He = 14;

    function Xe(ee) {
      let {
        className: Pe,
        triggerElementRef: Ne,
        options: te
      } = ee;
      const {
        t: Xe
      } = (0, Ye.D)(), [de, Ve] = (0, qe.useState)(!1), [Fe, Se] = (0, qe.useState)({
        x: 0,
        y: 0
      }), Ze = (0, qe.useRef)(null);
      (0, qe.useEffect)((() => {
        let ee = null;
        const Pe = Pe => {
            ee = {
              x: Pe.clientX,
              y: Pe.clientY
            }
          },
          Me = Pe => {
            if (null === ee || !(0, me.e)(ee, Pe)) return;
            ee = null;
            const Ne = He * (0, se.getRemInPx)();
            Se({
              x: Math.min(Pe.clientX, window.innerWidth - Ne - 5),
              y: Pe.clientY
            }), Ve((ee => !ee))
          },
          qe = ee => {
            var Pe;
            null !== (Pe = Ze.current) && void 0 !== Pe && Pe.contains(ee.relatedTarget) || Ve(!1)
          },
          ye = Ne.current;
        return ye.addEventListener("pointerdown", Pe), ye.addEventListener("pointerup", Me), ye.addEventListener("mouseleave", qe), () => {
          ye.removeEventListener("pointerdown", Pe), ye.removeEventListener("pointerup", Me), ye.removeEventListener("mouseleave", qe)
        }
      }), [Ne]), (0, qe.useEffect)((() => {
        if (de) return (0, Le.c)("pointerdown", (ee => {
          !Ze.current || Ze.current.contains(ee.target) || Ne.current.contains(ee.target) || Ve(!1)
        }))
      }), [de, Ne]), (0, qe.useLayoutEffect)((() => {
        if (!de || !Ze.current) return;
        const ee = Ze.current.getBoundingClientRect().height,
          Pe = Math.max(5, window.innerHeight - ee - 5);
        Fe.y > Pe && Se({
          x: Fe.x,
          y: Pe
        })
      }), [de, Fe]), (0, xe.m)("popup", Ze, (() => {
        Ve(!1)
      }), de);
      const je = te.filter((ee => !1 !== ee.show));
      return de && 0 !== je.length ? (0, ye.createPortal)((0, ue.jsx)(Me.e, {
        level: 3,
        surface: "raised",
        ref: Ze,
        className: le()("FloatingActions", {
          [Pe]: Pe
        }),
        style: {
          width: `${He}rem`,
          top: Fe.y,
          left: Fe.x
        },
        children: je.map((ee => {
          let {
            icon: Pe,
            text: Ne,
            onPointerDown: Me,
            analyticsClick: qe
          } = ee;
          return (0, ue.jsxs)("div", {
            className: "FloatingAction",
            "data-pad-focusable": !0,
            onPointerUp: ee => {
              void 0 !== qe && (0, Re.reportAnalyticsClick)(qe), Me(ee), Ve(!1), ee.stopPropagation()
            },
            children: [(0, ue.jsx)(Qe.b, {
              name: Pe
            }), (0, ue.jsx)("div", {
              children: Xe(Ne)
            })]
          }, Ne)
        }))
      }), (0, he.e)()) : null
    }
  },
  41836: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => xe
    });
    var Me = Ne(2676),
      qe = Ne(4280),
      ye = Ne(41840),
      Ye = Ne(41849);
    const te = {
      kick: "lobbyManageEntry:kicked",
      ban: "lobbyManageEntry:banned",
      unban: "lobbyManageEntry:unbanned"
    };

    function le(ee, Pe) {
      return async () => function(ee, Pe, Ne) {
        return null === Pe ? {
          message: {
            key: "lobbyManageEntry:noAnswer"
          },
          next: null
        } : Pe.ok ? {
          message: {
            key: te[ee.type]
          },
          next: Ne
        } : {
          message: {
            fromServer: Pe.message
          },
          next: null
        }
      }(ee, await (0, ye.f)(ee), Pe())
    }

    function se(ee) {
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
        run: le({
          type: "ban",
          name: ee
        }, (() => function(ee) {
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
            run: le({
              type: "unban",
              name: ee
            }, (() => null))
          }
        }(ee)))
      }
    }

    function Qe(ee, Pe) {
      if (null === ee) return [];
      const Ne = [],
        Me = function(ee, Pe) {
          var Ne, Me;
          return null !== (Ne = null !== (Me = ee.here.find((ee => ee.name === Pe))) && void 0 !== Me ? Me : ee.away.find((ee => ee.name === Pe))) && void 0 !== Ne ? Ne : null
        }(ee, Pe);
      var ye, te;
      null !== Me && void 0 !== Me && Me.can.kick && Ne.push((ye = Pe, te = Me.can.ban, {
        kind: "act",
        icon: "person-falling-burst",
        text: "lobbyManageEntry:kick",
        destructive: !1,
        confirm: null,
        analyticsClick: {
          id: "lobby_manage.kick",
          value: "profile_card"
        },
        run: le({
          type: "kick",
          name: ye
        }, (() => te ? se(ye) : null))
      })), null !== Me && void 0 !== Me && Me.can.ban && Ne.push(se(Pe));
      const Qe = null !== Me && (0, Ye.m)(Me).length > 0;
      let xe = "lobbyManageEntry:manageLobby";
      return Qe && (xe = "none" === Me.role ? "lobbyManageEntry:giveRole" : "lobbyManageEntry:changeRole"), Ne.push({
        kind: "leave",
        icon: "users-gear",
        text: xe,
        destructive: !1,
        onClick: () => {
          (0, qe.i)({
            page: "players",
            focusName: Pe,
            source: Qe ? "profile_card_role" : "profile_card"
          })
        }
      }), Ne
    }

    function xe(ee) {
      var Pe;
      return Qe(null !== (Pe = Me.b.get("lobbyManage")) && void 0 !== Pe ? Pe : null, ee)
    }
  },
  41840: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Qe,
      f: () => le
    });
    var Me = Ne(1993),
      qe = Ne(2676),
      ye = Ne(2640);
    const Ye = 1e4;
    let te = 0;

    function le(ee) {
      const Pe = ++te;
      return new Promise((Ne => {
        const te = Pe => {
            le(), clearTimeout(se), !1 === (null === Pe || void 0 === Pe ? void 0 : Pe.ok) && (0, Me.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: ee.type
            }), Ne(Pe)
          },
          le = qe.b.subscribe("lobbyManage", (ee => {
            const Ne = function(ee, Pe) {
              var Ne;
              return null !== (Ne = null === ee || void 0 === ee ? void 0 : ee.results.find((ee => ee.requestId === Pe))) && void 0 !== Ne ? Ne : null
            }(ee, Pe);
            null !== Ne && te(Ne)
          })),
          se = setTimeout((() => {
            te(null)
          }), Ye);
        ye.gameBridge.send("lobbyManage", {
          ...ee,
          requestId: Pe
        })
      }))
    }
    const se = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class Qe {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : le;
        this.onChange = ee, this.sendAction = Pe, this.pending = new Map, this.statuses = new Map
      }
      send(ee, Pe, Ne) {
        var Me;
        return this.statuses.delete(Pe), this.pending.set(Pe, (null !== (Me = this.pending.get(Pe)) && void 0 !== Me ? Me : 0) + 1), this.sendAction(ee).then((ee => {
          var Me;
          const qe = null !== ee && void 0 !== ee ? ee : {
              requestId: -1,
              ok: !1,
              message: se
            },
            ye = (null !== (Me = this.pending.get(Pe)) && void 0 !== Me ? Me : 1) - 1;
          ye > 0 ? this.pending.set(Pe, ye) : this.pending.delete(Pe);
          const Ye = !qe.ok || qe.message.length > 0 ? qe.message : null === Ne ? null : [Ne];
          return null !== Ye && this.statuses.set(Pe, {
            ok: qe.ok,
            text: Ye,
            until: Date.now() + 4e3
          }), this.onChange(), qe
        }))
      }
      show(ee, Pe) {
        this.statuses.set(ee, {
          ...Pe,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(ee) {
        for (const [Pe, Ne] of this.statuses) Ne.until <= ee && this.statuses.delete(Pe)
      }
      nextDeadline() {
        let ee = null;
        for (const Ne of this.statuses.values()) {
          var Pe;
          ee = Math.min(null !== (Pe = ee) && void 0 !== Pe ? Pe : 1 / 0, Ne.until)
        }
        return ee
      }
      statusOf(ee, Pe) {
        const Ne = this.statuses.get(ee);
        return !Ne || Ne.until <= Pe ? null : {
          ok: Ne.ok,
          text: Ne.text
        }
      }
      isPending(ee) {
        return this.pending.has(ee)
      }
    }
  },
  41849: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => te,
      g: () => xe,
      k: () => Qe,
      m: () => se,
      p: () => Ye,
      q: () => Me,
      s: () => ye
    });
    const Me = 2;

    function qe(ee, Pe, Ne) {
      const Me = ee.filter((ee => ee.name !== Pe)),
        qe = Me.filter((ee => "none" === ee.role)).sort(((ee, Pe) => Pe.at - ee.at)),
        ye = Me.filter((ee => "none" !== ee.role)).sort(((ee, Pe) => Ne.indexOf(ee.role) - Ne.indexOf(Pe.role) || Pe.at - ee.at));
      return [...ee.some((ee => ee.name === Pe)) && null !== Pe ? [Pe] : [], ...[...qe, ...ye].map((ee => ee.name))]
    }

    function ye(ee, Pe) {
      const Ne = ee.banned.map((ee => ee.name)),
        Me = new Set(Ne);
      return {
        here: qe(ee.here, Pe, ee.roles.map((ee => ee.role))),
        away: ee.away.filter((ee => !Me.has(ee.name))).map((ee => ee.name)),
        banned: Ne
      }
    }

    function Ye(ee, Pe, Ne) {
      const Me = new Set([...ee.here, ...ee.away, ...ee.banned]),
        qe = ye(Pe, Ne),
        Ye = Pe => {
          const Ne = qe[Pe].filter((ee => !Me.has(ee)));
          for (const ee of Ne) Me.add(ee);
          return [...ee[Pe], ...Ne]
        };
      return {
        here: Ye("here"),
        away: Ye("away"),
        banned: Ye("banned")
      }
    }

    function te(ee, Pe) {
      const Ne = ee.here.find((ee => ee.name === Pe));
      if (Ne) return {
        section: "here",
        player: Ne
      };
      const Me = ee.banned.find((ee => ee.name === Pe));
      if (Me) return {
        section: "banned",
        bannedAt: Me.at
      };
      const qe = ee.away.find((ee => ee.name === Pe));
      return qe ? {
        section: "away",
        player: qe
      } : {
        section: "gone"
      }
    }
    const le = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function se(ee) {
      const Pe = ee.can.roles.filter((Pe => "none" !== Pe || "none" !== ee.role));
      return Pe.some((Pe => Pe !== ee.role)) ? Pe : []
    }

    function Qe(ee, Pe) {
      if ("banned" === ee.section) return {
        ...le,
        unban: !0
      };
      if ("gone" === ee.section) return le;
      const {
        player: Ne
      } = ee, Me = "here" === ee.section, qe = se(Ne), ye = Me && Pe && null !== Ne.gamemode && Ne.can.gamemode;
      return {
        gamemode: ye,
        roles: qe,
        fixedRole: 0 !== qe.length || "none" === Ne.role && !ye ? null : Ne.role,
        kick: Me && Ne.can.kick,
        ban: Ne.can.ban,
        unban: !1
      }
    }

    function xe(ee, Pe) {
      return ee.here.filter((ee => ee.name !== Pe && "none" === ee.role && ee.can.kick)).length
    }
  },
  42223: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Ye,
      e: () => te
    });
    var Me = Ne(64),
      qe = Ne(4262),
      ye = Ne(41840);

    function Ye() {
      const ee = (0, qe.j)("lobbyManage"),
        [Pe, Ne] = (0, Me.useReducer)((ee => ee + 1), 0),
        [Ye] = (0, Me.useState)((() => new ye.c(Ne)));
      return (0, Me.useEffect)((() => {
        const ee = Ye.nextDeadline();
        if (null === ee) return;
        const Pe = setTimeout((() => {
          Ye.expire(Date.now()), Ne()
        }), Math.max(0, ee - Date.now()));
        return () => {
          clearTimeout(Pe)
        }
      })), (0, Me.useMemo)((() => null === ee ? null : {
        state: ee,
        send: (ee, Pe, Me) => {
          const qe = Ye.send(ee, Pe, null !== Me && void 0 !== Me ? Me : null);
          return Ne(), qe
        },
        statusOf: ee => Ye.statusOf(ee, Date.now()),
        showStatus: (ee, Pe) => {
          Ye.show(ee, Pe)
        },
        isPending: ee => Ye.isPending(ee)
      }), [ee, Pe, Ye])
    }

    function te() {
      const [ee, Pe] = (0, Me.useState)(new Map);
      return {
        get: Pe => ee.get(Pe),
        hold: (0, Me.useCallback)(((ee, Ne, Me) => {
          Pe((Pe => new Map(Pe).set(ee, Ne))), Me.then((() => {
            Pe((Pe => {
              const Ne = new Map(Pe);
              return Ne.delete(ee), Ne
            }))
          }))
        }), [])
      }
    }
  },
  38352: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Re,
      d: () => me
    });
    var Me = Ne(64),
      qe = Ne(1834),
      ye = Ne(1535),
      Ye = Ne(1982),
      te = Ne(6541),
      le = Ne(8002),
      se = Ne(1623),
      Qe = Ne(1658),
      xe = Ne(1411);

    function Re(ee) {
      let {
        loading: Pe,
        schematics: Ne,
        onSchematicPicked: Me,
        selectedSchematicIdList: qe = [],
        disableAutoExport: le
      } = ee;
      const {
        t: se
      } = (0, ye.D)();
      return (0, xe.jsxs)("div", {
        className: "SchematicList",
        children: [Pe && (0, xe.jsx)(Ye.b, {}), !Pe && 0 === Ne.length && (0, xe.jsx)("div", {
          className: "NoSchematicsText",
          children: se("worldBuilder:noSavedSchematic")
        }), !Pe && Ne.map((ee => (0, xe.jsx)(te.h, {
          source: {
            type: "schematic",
            schematic: ee
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            Me(ee)
          },
          isSelected: qe.includes(ee.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: ee.isAutoExported && le,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, ee.schematicId)))]
      })
    }

    function Le(ee) {
      let {
        ownedSchematics: Pe,
        currentWorldSchematicId: Ne,
        onClose: qe
      } = ee;
      const {
        t: Ye
      } = (0, ye.D)(), [te, Le] = (0, Me.useState)(null);
      return (0, xe.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === te && (0, xe.jsxs)(xe.Fragment, {
          children: [(0, xe.jsx)(Qe.b, {
            role: "heading",
            "aria-level": 1,
            children: Ye("worldBuilder:schematicList")
          }), (0, xe.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, xe.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: Ye("worldBuilder:clickSchematicForOptions")
            }), (0, xe.jsx)(se.e, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, xe.jsx)(Re, {
                loading: !1,
                schematics: Pe,
                onSchematicPicked: ee => {
                  Le(ee)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== te && (0, xe.jsx)(le.j, {
          schematic: te,
          inSourceWorld: te.schematicId === Ne,
          onSchematicUpdate: ee => {
            Le(ee)
          },
          onClose: () => {
            Le(null), qe()
          }
        })]
      })
    }

    function me(ee) {
      let {
        ownedSchematics: Pe,
        currentWorldSchematicId: Ne,
        onClose: Me
      } = ee;
      qe.NotificationProvider.showCustomPopup({
        body: ee => (0, xe.jsx)(Le, {
          ownedSchematics: Pe,
          currentWorldSchematicId: Ne,
          onClose: ee
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: Me,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  38633: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => je,
      d: () => Se,
      e: () => Ze,
      i: () => me
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(64),
      Ye = Ne(80),
      te = Ne(1856),
      le = Ne(1974),
      se = Ne(1847),
      Qe = Ne(1639),
      xe = Ne(1535),
      Re = Ne(38635),
      Le = Ne(1411);

    function me(ee) {
      const [Pe, Ne] = (0, ye.useState)((() => (0, Re.k)(ee)));
      return (0, ye.useEffect)((() => (Ne((0, Re.k)(ee)), (0, Re.I)((() => {
        Ne((0, Re.k)(ee))
      })))), [ee]), Pe
    }

    function he(ee, Pe) {
      "function" === typeof ee ? ee(Pe) : ee && (ee.current = Pe)
    }

    function ue(ee) {
      let {
        tutorial: Pe,
        step: Ne,
        enabled: Me = !0
      } = ee;
      const qe = me(Pe);
      return Me && qe === Ne
    }

    function He(ee, Pe) {
      const Ne = (0, Re.n)(ee),
        Me = Ne.indexOf(Pe);
      return !Ne.slice(Me + 1).some((Pe => (0, Re.x)(ee, Pe)))
    }

    function Xe(ee, Pe, Ne, Me) {
      let {
        tutorial: qe,
        step: ye,
        waitForClick: Ye = !1,
        onPrevious: te
      } = ee;
      const le = Pe && (0, Re.v)(qe, ye),
        se = Pe && !He(qe, ye),
        xe = Ye ? Me : Ne;
      let Le = null;
      le ? Le = () => {
        null === te || void 0 === te || te(), (0, Re.r)(qe, ye)
      } : se && (Le = () => {
        (0, Re.j)(qe)
      }), (0, Qe.m)("popup", null !== xe && void 0 !== xe ? xe : Ne, Le, Pe && null !== xe, null, le ? void 0 : "controller:menusSkipTutorial")
    }

    function de(ee) {
      let {
        tutorial: Pe,
        step: Ne,
        text: Me,
        waitForClick: qe = !1,
        onPrevious: ye
      } = ee;
      const {
        t: Ye
      } = (0, xe.D)(), te = He(Pe, Ne);
      return (0, Le.jsxs)(Le.Fragment, {
        children: [(0, Le.jsx)("div", {
          className: "TutorialStepText",
          children: Me
        }), (0, Le.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, Re.v)(Pe, Ne) && (0, Le.jsx)(le.i, {
            className: "TutorialStepButton",
            onClick: () => {
              null === ye || void 0 === ye || ye(), (0, Re.r)(Pe, Ne)
            },
            children: Ye("tutorial:back")
          }), !qe && (0, Le.jsx)(le.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Re.e)(Ne)
            },
            padDefaultFocus: !0,
            children: Ye(te ? "tutorial:done" : "tutorial:next")
          }), !te && (0, Le.jsx)(le.i, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Re.j)(Pe)
            },
            children: Ye("tutorial:skip")
          })]
        })]
      })
    }
    const Ve = 6;

    function Fe(ee) {
      let {
        rect: Pe,
        margin: Ne
      } = ee;
      const Me = Math.max(0, Pe.top - Ne),
        qe = Pe.bottom + Ne,
        ye = Math.max(0, Pe.left - Ne),
        Ye = Pe.right + Ne;
      return (0, Le.jsxs)(Le.Fragment, {
        children: [(0, Le.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: Me
          }
        }), (0, Le.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: qe,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Le.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Me,
            left: 0,
            width: ye,
            height: qe - Me
          }
        }), (0, Le.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Me,
            left: Ye,
            right: 0,
            height: qe - Me
          }
        })]
      })
    }

    function Se(ee) {
      let {
        target: Pe,
        placement: Ne,
        boxRef: Me,
        className: le,
        spotlight: Qe = !0,
        spotlightMargin: xe = Ve,
        children: Re
      } = ee;
      const {
        getArrowProps: me,
        getTooltipProps: he,
        setTooltipRef: ue,
        setTriggerRef: He,
        update: Xe
      } = (0, te.d)({
        placement: Ne,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, xe]
      });
      (0, ye.useLayoutEffect)((() => {
        He(Pe)
      }), [Pe, He]);
      const de = function(ee, Pe) {
        const [Ne, Me] = (0, ye.useState)(null);
        return (0, ye.useEffect)((() => {
          if (!Pe || !ee) return void Me(null);
          let Ne = 0,
            qe = null;
          const ye = () => {
            const Pe = ee.getBoundingClientRect();
            qe && Pe.left === qe.left && Pe.top === qe.top && Pe.width === qe.width && Pe.height === qe.height || (qe = Pe, Me(Pe)), Ne = requestAnimationFrame(ye)
          };
          return ye(), () => {
            cancelAnimationFrame(Ne)
          }
        }), [ee, Pe]), Ne
      }(Pe, Qe);
      (0, ye.useEffect)((() => {
        null === Xe || void 0 === Xe || Xe()
      }), [de, Xe]), (0, ye.useEffect)((() => {
        if (Qe || !Pe || !Xe) return;
        const ee = new ResizeObserver((() => {
          Xe()
        }));
        return ee.observe(Pe), Pe.parentElement && ee.observe(Pe.parentElement), () => {
          ee.disconnect()
        }
      }), [Pe, Qe, Xe]), (0, ye.useEffect)((() => {
        Qe && (null === Pe || void 0 === Pe || Pe.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [Pe, Qe]);
      const Se = (0, ye.useCallback)((ee => {
        ue(ee), Me && (Me.current = ee)
      }), [ue, Me]);
      return (0, Ye.createPortal)((0, Le.jsxs)(Le.Fragment, {
        children: [de && (0, Le.jsx)(Fe, {
          rect: de,
          margin: xe
        }), (0, Le.jsxs)("div", {
          ref: Se,
          ...he({
            className: qe()("tooltip-container SmallTextLight TutorialStep", le)
          }),
          children: [Re, (0, Le.jsx)("div", {
            ...me({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, se.n)())
    }
    const Ze = (0, ye.forwardRef)((function(ee, Pe) {
      let {
        placement: Ne = "right",
        children: Me,
        ...qe
      } = ee;
      const Ye = ue(qe),
        te = (0, ye.useRef)(null),
        le = (0, ye.useRef)(null);
      Xe(qe, Ye, te, le);
      const [se, Qe] = (0, ye.useState)(null), xe = Me.ref, Re = (0, ye.useCallback)((ee => {
        le.current = ee, Qe(ee), he(Pe, ee), he(xe, ee)
      }), [Pe, xe]);
      return (0, Le.jsxs)(Le.Fragment, {
        children: [(0, ye.cloneElement)(Me, {
          ref: Re
        }), Ye && (0, Le.jsx)(Se, {
          target: se,
          placement: Ne,
          boxRef: te,
          children: (0, Le.jsx)(de, {
            ...qe
          })
        })]
      })
    }));

    function je(ee) {
      const Pe = ue(ee),
        Ne = (0, ye.useRef)(null);
      return Xe(ee, Pe, Ne, null), Pe ? (0, Ye.createPortal)((0, Le.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Le.jsx)("div", {
          ref: Ne,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Le.jsx)(de, {
            ...ee
          })
        })
      }), (0, se.n)()) : null
    }
  },
  42185: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye
    });
    var Me = Ne(2681),
      qe = Ne(2676),
      ye = Ne(2640);

    function Ye() {
      var ee, Pe;
      const Ne = null === (ee = qe.b.get("shopInfo")) || void 0 === ee || null === (Pe = ee[Me.j]) || void 0 === Pe ? void 0 : Pe.items[Me.k];
      !Ne || Ne.hidden ? ye.gameBridge.send("sendChatMessage", {
        Rt: "//export",
        channelName: null
      }) : ye.gameBridge.send("buyShopItem", {
        categoryKey: Me.j,
        itemKey: Me.k,
        userInput: ""
      })
    }
  },
  38635: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      A: () => ne,
      E: () => Ue,
      F: () => we,
      G: () => Ae,
      I: () => Ee,
      c: () => le,
      e: () => ke,
      h: () => te,
      j: () => pe,
      k: () => ze,
      n: () => Se,
      r: () => ve,
      v: () => Je,
      x: () => Ke
    });
    var Me = Ne(37);
    const qe = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      ye = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      Ye = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      te = ye.filter((ee => "docsButton" !== ee)),
      le = Ye.filter((ee => "aiHelperButton" !== ee)),
      se = "codeEditorTutorials",
      Qe = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      xe = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let Re = null,
      Le = null;
    const me = new Set,
      he = new Set;
    let ue = null;
    const He = new Set,
      Xe = new Set;

    function de() {
      Xe.forEach((ee => {
        ee()
      }))
    }

    function Ve() {
      if (!Re) {
        const ee = Me.k.getItem(se);
        Re = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof ee && null !== ee ? ee : {}
        }
      }
      return Re
    }

    function Fe(ee) {
      const Pe = Ve();
      Pe[ee] || (Re = {
        ...Pe,
        [ee]: !0
      }, Me.k.setItem(se, Re))
    }

    function Se(ee) {
      return "docsOverview" === ee ? ye : "aiHelperOverview" === ee ? Ye : Le ? qe[Le] : []
    }

    function Ze(ee) {
      return ("worldCodeButton" !== ee || !Ve().worldCodeIntroShown) && !He.has(ee)
    }

    function je(ee) {
      var Pe;
      return (null === (Pe = ue) || void 0 === Pe ? void 0 : Pe.name) === ee ? ue.stepsDone : me
    }

    function Ke(ee, Pe) {
      if (! function(ee) {
          return ue ? ue.name === ee : "welcome" === ee
        }(ee) || !Ze(Pe) || je(ee).has(Pe)) return !1;
      if (ue) return !0;
      const Ne = Qe[Pe];
      return Ne ? !Ve()[Ne] || he.has(Pe) : !Ve()[xe[ee]]
    }

    function ze(ee) {
      var Pe;
      return null !== (Pe = Se(ee).find((Pe => Ke(ee, Pe)))) && void 0 !== Pe ? Pe : null
    }

    function We(ee) {
      var Pe;
      Fe(xe[ee]), (null === (Pe = ue) || void 0 === Pe ? void 0 : Pe.name) === ee && (ue = null)
    }

    function ke(ee) {
      const Pe = (ue ? [ue.name] : ["welcome", "docsOverview"]).find((Pe => ze(Pe) === ee));
      if (!Pe) return;
      je(Pe).add(ee);
      const Ne = Qe[ee];
      Ne && (Fe(Ne), ue || he.add(ee)), null === ze(Pe) && We(Pe), de()
    }

    function De(ee, Pe) {
      const Ne = Se(ee),
        Me = je(ee);
      for (let qe = Ne.indexOf(Pe) - 1; qe >= 0; qe--)
        if (Me.has(Ne[qe]) && Ze(Ne[qe])) return Ne[qe];
      return null
    }

    function Je(ee, Pe) {
      return null !== De(ee, Pe)
    }

    function ve(ee, Pe) {
      const Ne = De(ee, Pe);
      Ne && (je(ee).delete(Ne), de())
    }

    function pe(ee) {
      We(ee), "welcome" === ee && Se("welcome").forEach((ee => {
        const Pe = Qe[ee];
        Pe && Fe(Pe)
      })), de()
    }

    function Ae(ee) {
      ue = {
        name: ee,
        stepsDone: new Set
      }, de()
    }

    function ne() {
      (ue || 0 !== me.size || 0 !== he.size) && (ue = null, me.clear(), he.clear(), de())
    }

    function Ue(ee, Pe) {
      const Ne = Pe ? ee : Le === ee ? null : Le;
      Ne !== Le && (Le = Ne, de())
    }

    function we(ee, Pe) {
      He.has(ee) === Pe && (Pe ? He.delete(ee) : He.add(ee), de())
    }

    function Ee(ee) {
      return Xe.add(ee), () => {
        Xe.delete(ee)
      }
    }
  },
  41276: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      A: () => xe,
      D: () => de,
      E: () => He,
      G: () => Xe,
      H: () => Fe,
      c: () => qe,
      g: () => me,
      i: () => Ye,
      l: () => he,
      m: () => Ve,
      p: () => Re,
      s: () => Se,
      w: () => ye,
      z: () => Qe
    });
    var Me = Ne(2608);
    const qe = [{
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

    function ye(ee) {
      return (0, Me.t)(ee.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function Ye(ee, Pe) {
      const {
        numLines: Ne,
        charsPerLine: Me
      } = qe[Pe];
      return Ze(ee, Ne, Me, !1)
    }
    const te = 7 / 8,
      le = .25,
      se = 8;

    function Qe(ee, Pe) {
      return {
        width: Math.min(ee, se) - 2 * le,
        height: Math.min(Pe, se) - 2 * le
      }
    }

    function xe(ee, Pe, Ne) {
      const Me = Qe(ee, Pe),
        {
          numLines: ye,
          charsPerLine: Ye
        } = qe[Ne];
      return {
        numLines: Math.max(1, Math.floor(ye / te * Me.height)),
        charsPerLine: Math.max(1, Math.floor(Ye * Me.width))
      }
    }

    function Re(ee, Pe, Ne, Me) {
      const {
        numLines: qe,
        charsPerLine: ye
      } = xe(Ne, Me, Pe);
      return Ze(ee, qe, ye, !1)
    }
    const Le = Math.max(...qe.map(((ee, Pe) => {
        const {
          numLines: Ne,
          charsPerLine: Me
        } = xe(se, se, Pe);
        return Ne * (3 * Me + 1)
      }))),
      me = (Math.max(17e3, Le + 1e3), 32e3);

    function he(ee) {
      return ee.slice(0, me)
    }
    const ue = 512e3,
      He = 64,
      Xe = ue;

    function de(ee) {
      const Pe = Math.max(0, Xe - ee);
      return Math.min(ue, Pe)
    }

    function Ve(ee, Pe) {
      return ee.slice(0, de(Pe))
    }
    const Fe = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      Vx: {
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

    function Se(ee, Pe) {
      const {
        numLines: Ne,
        charsPerLine: Me
      } = Fe[Pe];
      return Ze(ee, Ne, Me, !1)
    }

    function Ze(ee, Pe, Ne, Me, qe) {
      (qe || Me) && (ee = ee.slice(0, null !== qe && void 0 !== qe ? qe : Pe * Ne));
      const ye = ee.split("\n");
      if (ye.length > Pe && ye.splice(Pe, ye.length - Pe), !Me)
        for (let Ye = 0; Ye < ye.length; Ye++) {
          const ee = ye[Ye];
          ee.length > Ne && (ye[Ye] = ee.substring(0, Ne), ye.length < Pe && ye.splice(Ye + 1, 0, ee.substring(Ne)))
        }
      return ye.join("\n")
    }
  },
  42261: (ee, Pe, Ne) => {
    function Me(ee, Pe) {
      return null === ee || null === Pe ? ee === Pe : ee[0] === Pe[0] && ee[1] === Pe[1] && ee[2] === Pe[2]
    }

    function qe(ee) {
      return [ee[0] + .5, ee[1] + .5, ee[2] + .5]
    }
    Ne.d(Pe, {
      e: () => qe,
      i: () => Me
    })
  },
  42191: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => le,
      f: () => te
    });
    const Me = {
        files: {
          "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
          "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
        },
        dependencies: [],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  debugLog: () => debugLog\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:debugLog.ts\nfunction debugLog(message) {\n  console.log(`[debug] ${message}`);\n}\n\n// world-code-plugin:index.ts\nonPlayerJoin = (player) => {\n  api.log(`Player ${player} joined - Love from Debug Plugin!`);\n};\n',
        types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
      },
      qe = {
        files: {
          "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\n\nexport type DialogueOpts = {\n\t/** Shown above the line, such as a name. */\n\tspeakerName?: string | CustomTextStyling\n\t/** A preset such as "regular" or "gruff", or every synth parameter. Omit for a silent line. */\n\tvoice?: SpeechVoice\n\t/** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n\tdurationMs?: number\n}\n\nconst hideTimeouts: Record<PlayerId, TimeoutId> = {}\n\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item\'s icon inline\n * @param opts - The speaker\'s name, the voice that reads it out, and how long it stays up\n */\nexport function sayDialogue(playerId: PlayerId, text: DialogueText, opts: DialogueOpts = {}) {\n\tif (hideTimeouts[playerId] !== undefined) {\n\t\tclearTimeout(hideTimeouts[playerId])\n\t\t// Cleared first, so a line said again replays rather than matching the value already set\n\t\tapi.setClientOption(playerId, "dialogue", null)\n\t}\n\tapi.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice })\n\thideTimeouts[playerId] = setTimeout(\n\t\t() => {\n\t\t\tclearDialogue(playerId)\n\t\t},\n\t\topts.durationMs ?? DEFAULT_DURATION_MS,\n\t\tplayerId,\n\t)\n}\n\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\nexport function clearDialogue(playerId: PlayerId) {\n\tif (hideTimeouts[playerId] === undefined) {\n\t\treturn\n\t}\n\tclearTimeout(hideTimeouts[playerId])\n\tdelete hideTimeouts[playerId]\n\tapi.setClientOption(playerId, "dialogue", null)\n}\n\nonPlayerLeave = (playerId: PlayerId) => {\n\tdelete hideTimeouts[playerId]\n}\n'
        },
        dependencies: ["helpers"],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  clearDialogue: () => clearDialogue,\n  sayDialogue: () => sayDialogue\n});\nmodule.exports = __toCommonJS(index_exports);\nvar import_helpers = require("@plugins/helpers");\nvar DEFAULT_DURATION_MS = 6e3;\nvar hideTimeouts = {};\nfunction sayDialogue(playerId, text, opts = {}) {\n  if (hideTimeouts[playerId] !== void 0) {\n    (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n    api.setClientOption(playerId, "dialogue", null);\n  }\n  api.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice });\n  hideTimeouts[playerId] = (0, import_helpers.setTimeout)(\n    () => {\n      clearDialogue(playerId);\n    },\n    opts.durationMs ?? DEFAULT_DURATION_MS,\n    playerId\n  );\n}\nfunction clearDialogue(playerId) {\n  if (hideTimeouts[playerId] === void 0) {\n    return;\n  }\n  (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n  delete hideTimeouts[playerId];\n  api.setClientOption(playerId, "dialogue", null);\n}\nonPlayerLeave = (playerId) => {\n  delete hideTimeouts[playerId];\n};\n',
        types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every synth parameter. Omit for a silent line. */\n    voice?: SpeechVoice;\n    /** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n    durationMs?: number;\n};\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item's icon inline\n * @param opts - The speaker's name, the voice that reads it out, and how long it stays up\n */\ndeclare function sayDialogue(playerId: PlayerId, text: DialogueText, opts?: DialogueOpts): void;\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\ndeclare function clearDialogue(playerId: PlayerId): void;\n\nexport { clearDialogue, sayDialogue };\nexport type { DialogueOpts };\n"
      },
      ye = {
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
      Ye = {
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
      te = {
        debug: {
          name: "debug",
          specifier: "@plugins/debug",
          sourceVfsPath: "/node_modules/@plugins/debug/index.ts",
          typesVfsPath: "/node_modules/@plugins/debug/index.d.ts",
          files: Me.files,
          dependencies: Me.dependencies,
          bundledSource: Me.bundledSource,
          types: Me.types
        },
        dialogue: {
          name: "dialogue",
          specifier: "@plugins/dialogue",
          sourceVfsPath: "/node_modules/@plugins/dialogue/index.ts",
          typesVfsPath: "/node_modules/@plugins/dialogue/index.d.ts",
          files: qe.files,
          dependencies: qe.dependencies,
          bundledSource: qe.bundledSource,
          types: qe.types
        },
        helpers: {
          name: "helpers",
          specifier: "@plugins/helpers",
          sourceVfsPath: "/node_modules/@plugins/helpers/index.ts",
          typesVfsPath: "/node_modules/@plugins/helpers/index.d.ts",
          files: ye.files,
          dependencies: ye.dependencies,
          bundledSource: ye.bundledSource,
          types: ye.types
        },
        sessionBasedGame: {
          name: "sessionBasedGame",
          specifier: "@plugins/sessionBasedGame",
          sourceVfsPath: "/node_modules/@plugins/sessionBasedGame/index.ts",
          typesVfsPath: "/node_modules/@plugins/sessionBasedGame/index.d.ts",
          files: Ye.files,
          dependencies: Ye.dependencies,
          bundledSource: Ye.bundledSource,
          types: Ye.types
        }
      };

    function le(ee) {
      const Pe = [],
        Ne = new Set,
        Me = ee => {
          if (Ne.has(ee)) return;
          const qe = te[ee];
          if (qe) {
            Ne.add(ee);
            for (const ee of qe.dependencies) Me(ee);
            Pe.push(ee)
          }
        };
      for (const qe of ee) Me(qe);
      return Pe
    }
  },
  42204: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => le,
      f: () => te,
      g: () => Ye,
      j: () => ye,
      m: () => se,
      n: () => Qe,
      q: () => me,
      r: () => Le,
      v: () => Re
    });
    var Me = Ne(792);
    const qe = ["quickjs", "ses"];

    function ye(ee) {
      return qe.includes(ee)
    }

    function Ye(ee) {
      return ee === Me.c || ee === Me.g
    }

    function te(ee, Pe) {
      return ee === Me.c && Pe === Me.g || ee === Me.g && Pe === Me.c
    }

    function le(ee) {
      const Pe = Me.g in ee,
        Ne = Me.c in ee;
      return Pe && Ne ? null : Pe ? Me.g : Ne ? Me.c : null
    }

    function se(ee, Pe, Ne) {
      const Me = `${Pe}/`;
      return ee.filter((ee => ee.startsWith(Me))).map((ee => [ee, `${Ne}/${ee.slice(Me.length)}`]))
    }

    function Qe(ee, Pe) {
      let Ne = 0;
      for (const [Me, qe] of Object.entries(ee)) Me !== Pe && (Ne += qe.length);
      return Ne
    }
    const xe = "@plugins/";

    function Re(ee) {
      return `${xe}${ee}`
    }

    function Le(ee, Pe) {
      return `/node_modules/@plugins/${ee}/${Pe}`
    }

    function me(ee) {
      if (!ee.startsWith(xe)) return null;
      const Pe = ee.slice(xe.length);
      return function(ee) {
        return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(ee)
      }(Pe) ? Pe : null
    }
  },
  42209: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => te,
      e: () => qe,
      f: () => Ye,
      i: () => le,
      j: () => ye
    });
    var Me = Ne(4256);
    const qe = 5,
      ye = "[SCHEMATIC]",
      Ye = 1024e4;

    function te(ee) {
      return ee.endsWith(".bloxdschem") && (0, Me.t)(ee.slice(0, -11) + ".ts") && ee.length <= 64
    }

    function le(ee) {
      return Object.fromEntries(Object.keys(ee).map((ee => [ee, ye])))
    }
  },
  41852: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);