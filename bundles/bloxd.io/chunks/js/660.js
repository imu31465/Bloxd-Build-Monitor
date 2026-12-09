export const id = 660;
export const ids = [660];
export const modules = {
  57034: (ee, Qe, je) => {
    function le() {
      return le = Object.assign ? Object.assign.bind() : function(ee) {
        for (var Qe = 1; Qe < arguments.length; Qe++) {
          var je = arguments[Qe];
          for (var le in je)({}).hasOwnProperty.call(je, le) && (ee[le] = je[le])
        }
        return ee
      }, le.apply(null, arguments)
    }
    je.d(Qe, {
      e: () => ie,
      f: () => ne
    });
    var Me = !1;
    try {
      Me = "undefined" !== typeof localStorage
    } catch (we) {}
    var ae = "undefined" !== typeof process,
      Re = Me && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || ae && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(ee) {
        return ""
      };

    function ne(ee, Qe, je, Me, ae) {
      void 0 === Me && (Me = {});
      var Re = le({}, oe(je), Me),
        ne = function(ee, Qe, je, Me, ae) {
          var Re = [].concat(Qe),
            ne = Ae(ee, je, Me),
            Ye = ne.compilerHost,
            re = ne.updateFile,
            oe = ne.deleteFile,
            Ke = new Map,
            ie = 0,
            we = le({}, Ye, {
              getProjectVersion: function() {
                return ie.toString()
              },
              getCompilationSettings: function() {
                return je
              },
              getCustomTransformers: function() {
                return ae
              },
              getScriptFileNames: function() {
                return Re.slice()
              },
              getScriptSnapshot: function(Qe) {
                var je = ee.readFile(Qe);
                if (je && "string" === typeof je) return Me.ScriptSnapshot.fromString(je)
              },
              getScriptVersion: function(ee) {
                return Ke.get(ee) || "0"
              },
              writeFile: ee.writeFile
            }),
            fe = {
              languageServiceHost: we,
              updateFile: function(ee) {
                ie++, Ke.set(ee.fileName, ie.toString()), Re.includes(ee.fileName) || Re.push(ee.fileName), re(ee)
              },
              deleteFile: function(ee) {
                ie++, Ke.set(ee.fileName, ie.toString());
                var Qe = Re.indexOf(ee.fileName); - 1 !== Qe && Re.splice(Qe, 1), oe(ee)
              }
            };
          return fe
        }(ee, Qe, Re, je, ae),
        Ye = ne.languageServiceHost,
        re = ne.updateFile,
        Ke = ne.deleteFile,
        ie = je.createLanguageService(Ye),
        we = ie.getCompilerOptionsDiagnostics();
      if (we.length) {
        var fe = Ae(ee, Me, je);
        throw new Error(je.formatDiagnostics(we, fe.compilerHost))
      }
      return {
        name: "vfs",
        sys: ee,
        languageService: ie,
        getSourceFile: function(ee) {
          var Qe;
          return null == (Qe = ie.getProgram()) ? void 0 : Qe.getSourceFile(ee)
        },
        createFile: function(ee, Qe) {
          re(je.createSourceFile(ee, Qe, Re.target, !1))
        },
        updateFile: function(ee, Qe, le) {
          var Me = ie.getProgram().getSourceFile(ee);
          if (!Me) throw new Error("Did not find a source file for " + ee);
          var ae = Me.text,
            Re = null != le ? le : je.createTextSpan(0, ae.length),
            ne = ae.slice(0, Re.start) + Qe + ae.slice(Re.start + Re.length),
            Ye = je.updateSourceFile(Me, ne, {
              span: Re,
              newLength: Qe.length
            });
          re(Ye)
        },
        deleteFile: function(ee) {
          var Qe = ie.getProgram().getSourceFile(ee);
          Qe && Ke(Qe)
        }
      }
    }

    function Ye(ee) {
      throw new Error("Method '" + ee + "' is not implemented.")
    }

    function re(ee, Qe) {
      return function() {
        for (var je = arguments.length, le = new Array(je), Me = 0; Me < je; Me++) le[Me] = arguments[Me];
        var ae = Qe.apply(void 0, le),
          ne = "string" === typeof ae ? ae.slice(0, 80) + "..." : ae;
        return Re.apply(void 0, ["> " + ee].concat(le)), Re("< " + ne), ae
      }
    }
    var oe = function(ee) {
        return le({}, ee.getDefaultCompilerOptions(), {
          jsx: ee.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: ee.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, ee.versionMajorMinor && Number(ee.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: ee.ModuleResolutionKind.NodeJs
        })
      },
      Ke = function(ee) {
        return ee.replace("/", "/lib.").toLowerCase()
      };

    function ie(ee) {
      return {
        args: [],
        createDirectory: function() {
          return Ye("createDirectory")
        },
        directoryExists: re("directoryExists", (function(Qe) {
          return Array.from(ee.keys()).some((function(ee) {
            return ee.startsWith(Qe)
          }))
        })),
        exit: function() {
          return Ye("exit")
        },
        fileExists: re("fileExists", (function(Qe) {
          return ee.has(Qe) || ee.has(Ke(Qe))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return Ye("getExecutingFilePath")
        },
        readDirectory: re("readDirectory", (function(Qe) {
          return "/" === Qe ? Array.from(ee.keys()) : []
        })),
        readFile: re("readFile", (function(Qe) {
          var je;
          return null != (je = ee.get(Qe)) ? je : ee.get(Ke(Qe))
        })),
        resolvePath: function(ee) {
          return ee
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return Ye("write")
        },
        writeFile: function(Qe, je) {
          ee.set(Qe, je)
        },
        deleteFile: function(Qe) {
          ee.delete(Qe)
        }
      }
    }

    function Ae(ee, Qe, je) {
      var Me = new Map;
      return {
        compilerHost: le({}, ee, {
          getCanonicalFileName: function(ee) {
            return ee
          },
          getDefaultLibFileName: function() {
            return "/" + je.getDefaultLibFileName(Qe)
          },
          getNewLine: function() {
            return ee.newLine
          },
          getSourceFile: function(le, ae) {
            var Re, ne;
            return Me.get(le) || (ne = je.createSourceFile(le, ee.readFile(le), null != (Re = null != ae ? ae : Qe.target) ? Re : oe(je).target, !1), Me.set(ne.fileName, ne), ne)
          },
          useCaseSensitiveFileNames: function() {
            return ee.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(Qe) {
          var je = Me.has(Qe.fileName);
          return ee.writeFile(Qe.fileName, Qe.text), Me.set(Qe.fileName, Qe), je
        },
        deleteFile: function(Qe) {
          var je = Me.has(Qe.fileName);
          return Me.delete(Qe.fileName), ee.deleteFile(Qe.fileName), je
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);