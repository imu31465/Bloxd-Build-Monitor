export const id = 373;
export const ids = [373];
export const modules = {
  55477: (ww, Pw, Uw) => {
    function Fw() {
      return Fw = Object.assign ? Object.assign.bind() : function(ww) {
        for (var Pw = 1; Pw < arguments.length; Pw++) {
          var Uw = arguments[Pw];
          for (var Fw in Uw)({}).hasOwnProperty.call(Uw, Fw) && (ww[Fw] = Uw[Fw])
        }
        return ww
      }, Fw.apply(null, arguments)
    }
    Uw.d(Pw, {
      c: () => ew,
      g: () => pw
    });
    var Dw = !1;
    try {
      Dw = "undefined" !== typeof localStorage
    } catch (hw) {}
    var uw = "undefined" !== typeof process,
      jw = Dw && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || uw && {
        NODE_ENV: "production",
        PUBLIC_URL: "",
        WDS_SOCKET_HOST: void 0,
        WDS_SOCKET_PATH: void 0,
        WDS_SOCKET_PORT: void 0,
        FAST_REFRESH: !0,
        REACT_APP_DEV_URLS: "false"
      }.DEBUG ? console.log : function(ww) {
        return ""
      };

    function pw(ww, Pw, Uw, Dw, uw) {
      void 0 === Dw && (Dw = {});
      var jw = Fw({}, Kw(Uw), Dw),
        pw = function(ww, Pw, Uw, Dw, uw) {
          var jw = [].concat(Pw),
            pw = Qw(ww, Uw, Dw),
            ow = pw.compilerHost,
            Lw = pw.updateFile,
            Kw = pw.deleteFile,
            tw = new Map,
            ew = 0,
            hw = Fw({}, ow, {
              getProjectVersion: function() {
                return ew.toString()
              },
              getCompilationSettings: function() {
                return Uw
              },
              getCustomTransformers: function() {
                return uw
              },
              getScriptFileNames: function() {
                return jw.slice()
              },
              getScriptSnapshot: function(Pw) {
                var Uw = ww.readFile(Pw);
                if (Uw && "string" === typeof Uw) return Dw.ScriptSnapshot.fromString(Uw)
              },
              getScriptVersion: function(ww) {
                return tw.get(ww) || "0"
              },
              writeFile: ww.writeFile
            }),
            Ew = {
              languageServiceHost: hw,
              updateFile: function(ww) {
                ew++, tw.set(ww.fileName, ew.toString()), jw.includes(ww.fileName) || jw.push(ww.fileName), Lw(ww)
              },
              deleteFile: function(ww) {
                ew++, tw.set(ww.fileName, ew.toString());
                var Pw = jw.indexOf(ww.fileName); - 1 !== Pw && jw.splice(Pw, 1), Kw(ww)
              }
            };
          return Ew
        }(ww, Pw, jw, Uw, uw),
        ow = pw.languageServiceHost,
        Lw = pw.updateFile,
        tw = pw.deleteFile,
        ew = Uw.createLanguageService(ow),
        hw = ew.getCompilerOptionsDiagnostics();
      if (hw.length) {
        var Ew = Qw(ww, Dw, Uw);
        throw new Error(Uw.formatDiagnostics(hw, Ew.compilerHost))
      }
      return {
        name: "vfs",
        sys: ww,
        languageService: ew,
        getSourceFile: function(ww) {
          var Pw;
          return null == (Pw = ew.getProgram()) ? void 0 : Pw.getSourceFile(ww)
        },
        createFile: function(ww, Pw) {
          Lw(Uw.createSourceFile(ww, Pw, jw.target, !1))
        },
        updateFile: function(ww, Pw, Fw) {
          var Dw = ew.getProgram().getSourceFile(ww);
          if (!Dw) throw new Error("Did not find a source file for " + ww);
          var uw = Dw.text,
            jw = null != Fw ? Fw : Uw.createTextSpan(0, uw.length),
            pw = uw.slice(0, jw.start) + Pw + uw.slice(jw.start + jw.length),
            ow = Uw.updateSourceFile(Dw, pw, {
              span: jw,
              newLength: Pw.length
            });
          Lw(ow)
        },
        deleteFile: function(ww) {
          var Pw = ew.getProgram().getSourceFile(ww);
          Pw && tw(Pw)
        }
      }
    }

    function ow(ww) {
      throw new Error("Method '" + ww + "' is not implemented.")
    }

    function Lw(ww, Pw) {
      return function() {
        for (var Uw = arguments.length, Fw = new Array(Uw), Dw = 0; Dw < Uw; Dw++) Fw[Dw] = arguments[Dw];
        var uw = Pw.apply(void 0, Fw),
          pw = "string" === typeof uw ? uw.slice(0, 80) + "..." : uw;
        return jw.apply(void 0, ["> " + ww].concat(Fw)), jw("< " + pw), uw
      }
    }
    var Kw = function(ww) {
        return Fw({}, ww.getDefaultCompilerOptions(), {
          jsx: ww.JsxEmit.React,
          strict: !0,
          esModuleInterop: !0,
          module: ww.ModuleKind.ESNext,
          suppressOutputPathCheck: !0,
          skipLibCheck: !0,
          skipDefaultLibCheck: !0
        }, ww.versionMajorMinor && Number(ww.versionMajorMinor.split(".")[0]) >= 6 ? {
          ignoreDeprecations: "6.0"
        } : {
          moduleResolution: ww.ModuleResolutionKind.NodeJs
        })
      },
      tw = function(ww) {
        return ww.replace("/", "/lib.").toLowerCase()
      };

    function ew(ww) {
      return {
        args: [],
        createDirectory: function() {
          return ow("createDirectory")
        },
        directoryExists: Lw("directoryExists", (function(Pw) {
          return Array.from(ww.keys()).some((function(ww) {
            return ww.startsWith(Pw)
          }))
        })),
        exit: function() {
          return ow("exit")
        },
        fileExists: Lw("fileExists", (function(Pw) {
          return ww.has(Pw) || ww.has(tw(Pw))
        })),
        getCurrentDirectory: function() {
          return "/"
        },
        getDirectories: function() {
          return []
        },
        getExecutingFilePath: function() {
          return ow("getExecutingFilePath")
        },
        readDirectory: Lw("readDirectory", (function(Pw) {
          return "/" === Pw ? Array.from(ww.keys()) : []
        })),
        readFile: Lw("readFile", (function(Pw) {
          var Uw;
          return null != (Uw = ww.get(Pw)) ? Uw : ww.get(tw(Pw))
        })),
        resolvePath: function(ww) {
          return ww
        },
        newLine: "\n",
        useCaseSensitiveFileNames: !0,
        write: function() {
          return ow("write")
        },
        writeFile: function(Pw, Uw) {
          ww.set(Pw, Uw)
        },
        deleteFile: function(Pw) {
          ww.delete(Pw)
        }
      }
    }

    function Qw(ww, Pw, Uw) {
      var Dw = new Map;
      return {
        compilerHost: Fw({}, ww, {
          getCanonicalFileName: function(ww) {
            return ww
          },
          getDefaultLibFileName: function() {
            return "/" + Uw.getDefaultLibFileName(Pw)
          },
          getNewLine: function() {
            return ww.newLine
          },
          getSourceFile: function(Fw, uw) {
            var jw, pw;
            return Dw.get(Fw) || (pw = Uw.createSourceFile(Fw, ww.readFile(Fw), null != (jw = null != uw ? uw : Pw.target) ? jw : Kw(Uw).target, !1), Dw.set(pw.fileName, pw), pw)
          },
          useCaseSensitiveFileNames: function() {
            return ww.useCaseSensitiveFileNames
          }
        }),
        updateFile: function(Pw) {
          var Uw = Dw.has(Pw.fileName);
          return ww.writeFile(Pw.fileName, Pw.text), Dw.set(Pw.fileName, Pw), Uw
        },
        deleteFile: function(Pw) {
          var Uw = Dw.has(Pw.fileName);
          return Dw.delete(Pw.fileName), ww.deleteFile(Pw.fileName), Uw
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);