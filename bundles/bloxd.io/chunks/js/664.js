export const id = 664;
export const ids = [664];
export const modules = {
  57417: (tt, pt, ht) => {
    function Lt() {
      return Lt = Object.assign ? Object.assign.bind() : function(tt) {
        for (var pt = 1; pt < arguments.length; pt++) {
          var ht = arguments[pt];
          for (var Lt in ht)({}).hasOwnProperty.call(ht, Lt) && (tt[Lt] = ht[Lt])
        }
        return tt
      }, Lt.apply(null, arguments)
    }
    ht.d(pt, {
      b: () => Tt,
      f: () => Ut
    });
    var Rt = !1;
    try {
      Rt = "undefined" !== typeof localStorage
    } catch (rt) {}
    var At = "undefined" !== typeof process,
      bt = Rt && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || At && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(tt) {
        return ""
      };

    function Ut(tt, pt, ht, Rt, At) {
      void 0 === Rt && (Rt = {});
      var bt = Lt({}, kt(ht), Rt),
        Ut = function(tt, pt, ht, Rt, At) {
          var bt = [].concat(pt),
            Ut = Ot(tt, ht, Rt),
            Gt = Ut.compilerHost,
            et = Ut.updateFile,
            kt = Ut.deleteFile,
            mt = new Map,
            Tt = 0,
            rt = Lt({}, Gt, {
              getProjectVersion: function() {
                return Tt.toString()
              },
              getCompilationSettings: function() {
                return ht
              },
              getCustomTransformers: function() {
                return At
              },
              getScriptFileNames: function() {
                return bt.slice()
              },
              getScriptSnapshot: function(pt) {
                var ht = tt.readFile(pt);
                if (ht && "string" === typeof ht) return Rt.ScriptSnapshot.fromString(ht)
              },
              getScriptVersion: function(tt) {
                return mt.get(tt) || "0"
              },
              writeFile: tt.writeFile
            }),
            ft = {
              languageServiceHost: rt,
              updateFile: function(tt) {
                Tt++, mt.set(tt.fileName, Tt.toString()), bt.includes(tt.fileName) || bt.push(tt.fileName), et(tt)
              },
              deleteFile: function(tt) {
                Tt++, mt.set(tt.fileName, Tt.toString());
                var pt = bt.indexOf(tt.fileName); - 1 !== pt && bt.splice(pt, 1), kt(tt)
              }
            };
          return ft
        }(tt, pt, bt, ht, At),
        Gt = Ut.languageServiceHost,
        et = Ut.updateFile,
        mt = Ut.deleteFile,
        Tt = ht.createLanguageService(Gt),
        rt = Tt.getCompilerOptionsDiagnostics();
      if (rt.length) {
        var ft = Ot(tt, Rt, ht);
        throw new Error(ht.formatDiagnostics(rt, ft.compilerHost))
      }
      return {
        name: "vfs",
        sys: tt,
        languageService: Tt,
        getSourceFile: function(tt) {
          var pt;
          return null == (pt = Tt.getProgram()) ? void 0 : pt.getSourceFile(tt)
        },
        createFile: function(tt, pt) {
          et(ht.createSourceFile(tt, pt, bt.target, !1))
        },
        updateFile: function(tt, pt, Lt) {
          var Rt = Tt.getProgram().getSourceFile(tt);
          if (!Rt) throw new Error("Did not find a source file for " + tt);
          var At = Rt.text,
            bt = null != Lt ? Lt : ht.createTextSpan(0, At.length),
            Ut = At.slice(0, bt.start) + pt + At.slice(bt.start + bt.length),
            Gt = ht.updateSourceFile(Rt, Ut, {
              span: bt,
              newLength: pt.length
            });
          et(Gt)
        },
        deleteFile: function(tt) {
          var pt = Tt.getProgram().getSourceFile(tt);
          pt && mt(pt)
        }
      }
    }

    function Gt(tt) {
      throw new Error("Method '" + tt + "' is not implemented.")
    }

    function et(tt, pt) {
      return function() {
        for (var ht = arguments.length, Lt = new Array(ht), Rt = 0; Rt < ht; Rt++) Lt[Rt] = arguments[Rt];
        var At = pt.apply(void 0, Lt),
          Ut = "string" === typeof At ? At.slice(0, 80) + "..." : At;
        return bt.apply(void 0, ["> " + tt].concat(Lt)), bt("< " + Ut), At
      }
    }
    var kt = function(tt) {
        return Lt({}, tt.getDefaultCompilerOptions(), {
          jsx: tt.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: tt.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, tt.versionMajorMinor && Number(tt.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: tt.ModuleResolutionKind.NodeJs
        })
      },
      mt = function(tt) {
        return tt.replace("/", "/lib.").toLowerCase()
      };

    function Tt(tt) {
      return {
        args: [],
        createDirectory: function() {
          return Gt("createDirectory")
        },
        directoryExists: et("directoryExists", (function(pt) {
          return Array.from(tt.keys()).some((function(tt) {
            return tt.startsWith(pt)
          }))
        })),
        exit: function() {
          return Gt("exit")
        },
        fileExists: et("fileExists", (function(pt) {
          return tt.has(pt) || tt.has(mt(pt))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return Gt("getExecutingFilePath")
        },
        readDirectory: et("readDirectory", (function(pt) {
          return "/" === pt ? Array.from(tt.keys()) : []
        })),
        readFile: et("readFile", (function(pt) {
          var ht;
          return null != (ht = tt.get(pt)) ? ht : tt.get(mt(pt))
        })),
        resolvePath: function(tt) {
          return tt
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return Gt("write")
        },
        writeFile: function(pt, ht) {
          tt.set(pt, ht)
        },
        deleteFile: function(pt) {
          tt.delete(pt)
        }
      }
    }

    function Ot(tt, pt, ht) {
      var Rt = new Map;
      return {
        compilerHost: Lt({}, tt, {
          getCanonicalFileName: function(tt) {
            return tt
          },
          getDefaultLibFileName: function() {
            return "/" + ht.getDefaultLibFileName(pt)
          },
          getNewLine: function() {
            return tt.newLine
          },
          getSourceFile: function(Lt, At) {
            var bt, Ut;
            return Rt.get(Lt) || (Ut = ht.createSourceFile(Lt, tt.readFile(Lt), null != (bt = null != At ? At : pt.target) ? bt : kt(ht).target, !1), Rt.set(Ut.fileName, Ut), Ut)
          },
          useCaseSensitiveFileNames: function() {
            return tt.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(pt) {
          var ht = Rt.has(pt.fileName);
          return tt.writeFile(pt.fileName, pt.text), Rt.set(pt.fileName, pt), ht
        },
        deleteFile: function(pt) {
          var ht = Rt.has(pt.fileName);
          return Rt.delete(pt.fileName), tt.deleteFile(pt.fileName), ht
        }
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);