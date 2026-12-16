export const id = 251;
export const ids = [251];
export const modules = {
  12749: (ww, Pw) => {
    Pw.discordURLBuilder = function(ww) {
      var Pw;
      const Uw = (null === (Pw = null === window || void 0 === window ? void 0 : window.location) || void 0 === Pw ? void 0 : Pw.hostname) || "localhost",
        Fw = ww.hostname.split("."),
        Dw = !ww.hostname.includes("trycloudflare.com") && !ww.hostname.includes("discordsays.com") && Fw.length > 2 ? `/${Fw[0]}` : "";
      return ww.pathname.startsWith("/.proxy") ? `${ww.protocol}//${Uw}${Dw}${ww.pathname}${ww.search}` : `${ww.protocol}//${Uw}/.proxy/colyseus${Dw}${ww.pathname}${ww.search}`
    }
  },
  12737: (ww, Pw, Uw) => {
    var Fw, Dw, uw, jw, pw = Uw(12662),
      ow = Uw(12741),
      Lw = Uw(12712);
    Fw = new WeakMap, Dw = new WeakMap, uw = new WeakMap, jw = new WeakMap, Pw.Auth = class {
      constructor(ww) {
        this.http = ww, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, Fw.set(this, !1), Dw.set(this, void 0), uw.set(this, void 0), jw.set(this, Lw.createNanoEvents()), ow.getItem(this.settings.key, (ww => this.token = ww))
      }
      set token(ww) {
        this.http.authToken = ww
      }
      get token() {
        return this.http.authToken
      }
      onChange(ww) {
        const Pw = pw.__classPrivateFieldGet(this, jw, "f").on("change", ww);
        return pw.__classPrivateFieldGet(this, Fw, "f") || pw.__classPrivateFieldSet(this, Dw, new Promise(((ww, Pw) => {
          this.getUserData().then((ww => {
            this.emitChange(Object.assign(Object.assign({}, ww), {
              token: this.token
            }))
          })).catch((ww => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            ww()
          }))
        })), "f"), pw.__classPrivateFieldSet(this, Fw, !0, "f"), Pw
      }
      getUserData() {
        return pw.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(ww, Pw, Uw) {
        return pw.__awaiter(this, void 0, void 0, (function*() {
          const Fw = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: ww,
              password: Pw,
              options: Uw
            }
          })).data;
          return this.emitChange(Fw), Fw
        }))
      }
      signInWithEmailAndPassword(ww, Pw) {
        return pw.__awaiter(this, void 0, void 0, (function*() {
          const Uw = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: ww,
              password: Pw
            }
          })).data;
          return this.emitChange(Uw), Uw
        }))
      }
      signInAnonymously(ww) {
        return pw.__awaiter(this, void 0, void 0, (function*() {
          const Pw = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: ww
            }
          })).data;
          return this.emitChange(Pw), Pw
        }))
      }
      sendPasswordResetEmail(ww) {
        return pw.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: ww
            }
          })).data
        }))
      }
      signInWithProvider(ww) {
        return pw.__awaiter(this, arguments, void 0, (function*(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((Uw, Fw) => {
            const Dw = Pw.width || 480,
              jw = Pw.height || 768,
              ow = this.token ? `?token=${this.token}` : "",
              Lw = `Login with ${ww[0].toUpperCase()+ww.substring(1)}`,
              Kw = this.http.client.getHttpEndpoint(`${Pw.prefix||`${this.settings.path}/provider`}/${ww}${ow}`),
              tw = screen.width / 2 - Dw / 2,
              ew = screen.height / 2 - jw / 2;
            pw.__classPrivateFieldSet(this, uw, window.open(Kw, Lw, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + Dw + ", height=" + jw + ", top=" + ew + ", left=" + tw), "f");
            const Qw = ww => {
                void 0 === ww.data.user && void 0 === ww.data.token || (clearInterval(hw), pw.__classPrivateFieldGet(this, uw, "f").close(), pw.__classPrivateFieldSet(this, uw, void 0, "f"), window.removeEventListener("message", Qw), void 0 !== ww.data.error ? Fw(ww.data.error) : (Uw(ww.data), this.emitChange(ww.data)))
              },
              hw = setInterval((() => {
                pw.__classPrivateFieldGet(this, uw, "f") && !pw.__classPrivateFieldGet(this, uw, "f").closed || (pw.__classPrivateFieldSet(this, uw, void 0, "f"), Fw("bP"), window.removeEventListener("message", Qw))
              }), 200);
            window.addEventListener("message", Qw)
          }))
        }))
      }
      signOut() {
        return pw.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(ww) {
        void 0 !== ww.token && (this.token = ww.token, null === ww.token ? ow.removeItem(this.settings.key) : ow.setItem(this.settings.key, ww.token)), pw.__classPrivateFieldGet(this, jw, "f").emit("change", ww)
      }
    }
  },
  12657: (ww, Pw, Uw) => {
    var Fw, Dw = Uw(12662),
      uw = Uw(12668),
      jw = Uw(12670),
      pw = Uw(12729),
      ow = Uw(12737),
      Lw = Uw(12749);
    class Kw extends Error {
      constructor(ww, Pw) {
        super(ww), this.code = Pw, this.name = "MatchMakeError", Object.setPrototypeOf(this, Kw.prototype)
      }
    }
    const tw = "undefined" !== typeof window && "undefined" !== typeof(null === (Fw = null === window || void 0 === window ? void 0 : window.location) || void 0 === Fw ? void 0 : Fw.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class ew {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : tw,
          Pw = arguments.length > 1 ? arguments[1] : void 0;
        var Uw, Fw;
        if ("string" === typeof ww) {
          const Pw = ww.startsWith("/") ? new URL(ww, tw) : new URL(ww),
            Uw = "https:" === Pw.protocol || "wss:" === Pw.protocol,
            Fw = Number(Pw.port || (Uw ? 443 : 80));
          this.settings = {
            hostname: Pw.hostname,
            pathname: Pw.pathname,
            port: Fw,
            secure: Uw,
            searchParams: Pw.searchParams.toString() || void 0
          }
        } else void 0 === ww.port && (ww.port = ww.secure ? 443 : 80), void 0 === ww.pathname && (ww.pathname = ""), this.settings = ww;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new pw.HTTP(this, (null === Pw || void 0 === Pw ? void 0 : Pw.headers) || {}), this.auth = new ow.Auth(this.http), this.urlBuilder = null === Pw || void 0 === Pw ? void 0 : Pw.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (Fw = null === (Uw = null === window || void 0 === window ? void 0 : window.location) || void 0 === Uw ? void 0 : Uw.hostname) || void 0 === Fw ? void 0 : Fw.includes("discordsays.com")) && (this.urlBuilder = Lw.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(ww) {
        return Dw.__awaiter(this, arguments, void 0, (function*(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Uw = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", ww, Pw, Uw)
        }))
      }
      create(ww) {
        return Dw.__awaiter(this, arguments, void 0, (function*(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Uw = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", ww, Pw, Uw)
        }))
      }
      join(ww) {
        return Dw.__awaiter(this, arguments, void 0, (function*(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Uw = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", ww, Pw, Uw)
        }))
      }
      joinById(ww) {
        return Dw.__awaiter(this, arguments, void 0, (function*(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            Uw = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", ww, Pw, Uw)
        }))
      }
      reconnect(ww, Pw) {
        return Dw.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof ww && "string" === typeof Pw) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [Uw, Fw] = ww.split(":");
          if (!Uw || !Fw) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", Uw, {
            reconnectionToken: Fw
          }, Pw)
        }))
      }
      consumeSeatReservation(ww, Pw, Uw) {
        return Dw.__awaiter(this, void 0, void 0, (function*() {
          const Fw = this.createRoom(ww.room.name, Pw);
          Fw.roomId = ww.room.roomId, Fw.sessionId = ww.sessionId;
          const jw = {
            sessionId: Fw.sessionId
          };
          ww.reconnectionToken && (jw.reconnectionToken = ww.reconnectionToken);
          const pw = Uw || Fw;
          return Fw.connect(this.buildEndpoint(ww.room, jw, ww.protocol), ww.devMode && (() => Dw.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${Fw.roomId}'...`);
            let Uw = 0;
            const uw = () => Dw.__awaiter(this, void 0, void 0, (function*() {
              Uw++;
              try {
                yield this.consumeSeatReservation(ww, Pw, pw), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${Fw.roomId}'`)
              } catch (Dw) {
                Uw < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${Uw} out of 8)`), setTimeout(uw, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(uw, 2e3)
          }))), pw, ww, this.http.headers), new Promise(((ww, Pw) => {
            const Uw = (ww, Uw) => Pw(new uw.ServerError(ww, Uw));
            pw.onError.once(Uw), pw.onJoin.once((() => {
              pw.onError.remove(Uw), setTimeout((() => {
                try {
                  const ww = [77, 161, 236, 254, 166, 199, 186, 63, 213, 120, 201, 147, 102, 211, 57, 52, 102, 124, 32, 68];
                  ww && pw.Fq(128, new Uint8Array(ww))
                } catch {}
              }), 3e3), ww(pw)
            }))
          }))
        }))
      }
      createMatchMakeRequest(ww, Pw) {
        return Dw.__awaiter(this, arguments, void 0, (function*(ww, Pw) {
          let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            Fw = arguments.length > 3 ? arguments[3] : void 0,
            Dw = arguments.length > 4 ? arguments[4] : void 0;
          const uw = (yield this.http.post(`matchmake/${ww}/${Pw}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(Uw)
          })).data;
          if (uw.error) throw new Kw(uw.error, uw.code);
          return "reconnect" === ww && (uw.reconnectionToken = Uw.reconnectionToken), yield this.consumeSeatReservation(uw, Fw, Dw)
        }))
      }
      createRoom(ww, Pw) {
        return new jw.pQ(ww, Pw)
      }
      buildEndpoint(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          Fw = this.settings.searchParams || "";
        this.http.authToken && (Pw._authToken = this.http.authToken);
        for (const jw in Pw) Pw.hasOwnProperty(jw) && (Fw += (Fw ? "&" : "") + `${jw}=${Pw[jw]}`);
        "h3" === Uw && (Uw = "http");
        let Dw = this.settings.secure ? `${Uw}s://` : `${Uw}://`;
        ww.publicAddress ? Dw += `${ww.publicAddress}` : Dw += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const uw = `${Dw}/${ww.processId}/${ww.roomId}?${Fw}`;
        return this.urlBuilder ? this.urlBuilder(new URL(uw)) : uw
      }
      getHttpEndpoint() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const Pw = ww.startsWith("/") ? ww : `/${ww}`;
        let Uw = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${Pw}`;
        return this.settings.searchParams && (Uw += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(Uw)) : Uw
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    ew.VERSION = "0.16.22", Pw.Client = ew, Pw.MatchMakeError = Kw
  },
  12673: (ww, Pw, Uw) => {
    var Fw = Uw(12677),
      Dw = Uw(12691);
    Pw.Connection = class {
      constructor(ww) {
        if (this.events = {}, "h3" === ww) this.transport = new Fw.H3TransportTransport(this.events);
        else this.transport = new Dw.WebSocketTransport(this.events)
      }
      connect(ww, Pw) {
        this.transport.connect.call(this.transport, ww, Pw)
      }
      send(ww) {
        this.transport.send(ww)
      }
      sendUnreliable(ww) {
        this.transport.sendUnreliable(ww)
      }
      close(ww, Pw) {
        this.transport.close(ww, Pw)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  12729: (ww, Pw, Uw) => {
    var Fw = Uw(12668);

    function Dw(ww) {
      var Pw = Object.create(null);
      return ww && Object.keys(ww).forEach((function(Uw) {
        if ("default" !== Uw) {
          var Fw = Object.getOwnPropertyDescriptor(ww, Uw);
          Object.defineProperty(Pw, Uw, Fw.get ? Fw : {
            enumerable: !0,
            get: function() {
              return ww[Uw]
            }
          })
        }
      })), Pw.default = ww, Object.freeze(Pw)
    }
    var uw = Dw(Uw(12733));
    Pw.HTTP = class {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = ww, this.headers = Pw
      }
      get(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", ww, Pw)
      }
      post(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", ww, Pw)
      }
      del(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", ww, Pw)
      }
      put(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", ww, Pw)
      }
      request(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return uw[ww](this.client.getHttpEndpoint(Pw), this.getOptions(Uw)).catch((ww => {
          var Pw;
          if (ww.aborted) throw new Fw.AbortError("Request aborted");
          const Uw = ww.statusCode,
            Dw = (null === (Pw = ww.data) || void 0 === Pw ? void 0 : Pw.error) || ww.statusMessage || ww.message;
          if (!Uw && !Dw) throw ww;
          throw new Fw.ServerError(Uw, Dw)
        }))
      }
      getOptions(ww) {
        return ww.headers = Object.assign({}, this.headers, ww.headers), this.authToken && (ww.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (ww.withCredentials = !0), ww
      }
    }
  },
  12702: (ww, Pw) => {
    var Uw, Fw;
    Pw.Protocol = void 0, (Uw = Pw.Protocol || (Pw.Protocol = {}))[Uw.HANDSHAKE = 9] = "HANDSHAKE", Uw[Uw.JOIN_ROOM = 10] = "JOIN_ROOM", Uw[Uw.ERROR = 11] = "ERROR", Uw[Uw.LEAVE_ROOM = 12] = "LEAVE_ROOM", Uw[Uw.ROOM_DATA = 13] = "ROOM_DATA", Uw[Uw.ROOM_STATE = 14] = "ROOM_STATE", Uw[Uw.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", Uw[Uw.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", Uw[Uw.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", Pw.ErrorCode = void 0, (Fw = Pw.ErrorCode || (Pw.ErrorCode = {}))[Fw.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", Fw[Fw.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", Fw[Fw.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", Fw[Fw.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", Fw[Fw.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", Fw[Fw.AUTH_FAILED = 4215] = "AUTH_FAILED", Fw[Fw.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  12670: (ww, Pw, Uw) => {
    var Fw = Uw(12673),
      Dw = Uw(12702),
      uw = Uw(12707),
      jw = Uw(12712),
      pw = Uw(12718),
      ow = Uw(12683),
      Lw = Uw(12722),
      Kw = Uw(12668),
      tw = Uw(12725);
    class ew {
      constructor(ww, Pw) {
        this.onStateChange = pw.createSignal(), this.onError = pw.createSignal(), this.WH = pw.createSignal(), this.onJoin = pw.createSignal(), this.hasJoined = !1, this.onMessageHandlers = jw.createNanoEvents(), this.roomId = null, this.name = ww, this.packr = new tw.Packr, this.packr.encode(void 0), Pw && (this.DW = new(uw.getSerializer("schema")), this.rootSchema = Pw, this.DW.state = new Pw), this.onError(((ww, Pw) => {
          var Uw;
          return null === (Uw = console.warn) || void 0 === Uw ? void 0 : Uw.call(console, `colyseus.js - onError => (${ww}) ${Pw}`)
        })), this.WH((() => this.Ke()))
      }
      connect(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          Dw = arguments.length > 3 ? arguments[3] : void 0,
          uw = arguments.length > 4 ? arguments[4] : void 0;
        const jw = new Fw.Connection(Dw.protocol);
        if (Uw.connection = jw, jw.events.onmessage = ew.prototype.onMessageCallback.bind(Uw), jw.events.onclose = function(ww) {
            var Fw;
            if (!Uw.hasJoined) return null === (Fw = console.warn) || void 0 === Fw || Fw.call(console, `Room connection was closed unexpectedly (${ww.code}): ${ww.reason}`), void Uw.onError.invoke(ww.code, ww.reason);
            ww.code === Kw.CloseCode.DEVMODE_RESTART && Pw ? Pw() : (Uw.WH.invoke(ww.code, ww.reason), Uw.destroy())
          }, jw.events.onerror = function(ww) {
            var Pw;
            null === (Pw = console.warn) || void 0 === Pw || Pw.call(console, `Room, onError (${ww.code}): ${ww.reason}`), Uw.onError.invoke(ww.code, ww.reason)
          }, "h3" === Dw.protocol) {
          const Pw = new URL(ww);
          jw.connect(Pw.origin, Dw)
        } else jw.connect(ww, uw)
      }
      leave() {
        let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((Pw => {
          this.WH((ww => Pw(ww))), this.connection ? ww ? (this.packr.buffer[0] = Dw.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.WH.invoke(Kw.CloseCode.CONSENTED)
        }))
      }
      oe(ww, Pw) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(ww), Pw)
      }
      send(ww, Pw) {
        const Uw = {
          offset: 1
        };
        this.packr.buffer[0] = Dw.Protocol.ROOM_DATA, "string" === typeof ww ? ow.encode.string(this.packr.buffer, ww, Uw) : ow.encode.number(this.packr.buffer, ww, Uw), this.packr.position = 0;
        const Fw = void 0 !== Pw ? this.packr.pack(Pw, 2048 + Uw.offset) : this.packr.buffer.subarray(0, Uw.offset);
        this.connection.send(Fw)
      }
      sendUnreliable(ww, Pw) {
        const Uw = {
          offset: 1
        };
        this.packr.buffer[0] = Dw.Protocol.ROOM_DATA, "string" === typeof ww ? ow.encode.string(this.packr.buffer, ww, Uw) : ow.encode.number(this.packr.buffer, ww, Uw), this.packr.position = 0;
        const Fw = void 0 !== Pw ? this.packr.pack(Pw, 2048 + Uw.offset) : this.packr.buffer.subarray(0, Uw.offset);
        this.connection.sendUnreliable(Fw)
      }
      Fq(ww, Pw) {
        const Uw = {
          offset: 1
        };
        if (this.packr.buffer[0] = Dw.Protocol.ROOM_DATA_BYTES, "string" === typeof ww ? ow.encode.string(this.packr.buffer, ww, Uw) : ow.encode.number(this.packr.buffer, ww, Uw), Pw.byteLength + Uw.offset > this.packr.buffer.byteLength) {
          const ww = new Uint8Array(Uw.offset + Pw.byteLength);
          ww.set(this.packr.buffer), this.packr.useBuffer(ww)
        }
        this.packr.buffer.set(Pw, Uw.offset), this.connection.send(this.packr.buffer.subarray(0, Uw.offset + Pw.byteLength))
      }
      get state() {
        return this.DW.getState()
      }
      Ke() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.WH.clear(), this.onMessageHandlers.events = {}, this.DW instanceof Lw.eC && (this.DW.nt.root.callbacks = {})
      }
      onMessageCallback(ww) {
        const Pw = new Uint8Array(ww.data),
          Uw = {
            offset: 1
          },
          Fw = Pw[0];
        if (Fw === Dw.Protocol.JOIN_ROOM) {
          const ww = ow.decode.utf8Read(Pw, Uw, Pw[Uw.offset++]);
          if (this.serializerId = ow.decode.utf8Read(Pw, Uw, Pw[Uw.offset++]), !this.DW) {
            const ww = uw.getSerializer(this.serializerId);
            this.DW = new ww
          }
          Pw.byteLength > Uw.offset && this.DW.handshake && this.DW.handshake(Pw, Uw), this.reconnectionToken = `${this.roomId}:${ww}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = Dw.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (Fw === Dw.Protocol.ERROR) {
          const ww = ow.decode.number(Pw, Uw),
            Fw = ow.decode.string(Pw, Uw);
          this.onError.invoke(ww, Fw)
        } else if (Fw === Dw.Protocol.LEAVE_ROOM) this.leave();
        else if (Fw === Dw.Protocol.ROOM_STATE) this.DW.setState(Pw, Uw), this.onStateChange.invoke(this.DW.getState());
        else if (Fw === Dw.Protocol.ROOM_STATE_PATCH) this.DW.patch(Pw, Uw), this.onStateChange.invoke(this.DW.getState());
        else if (Fw === Dw.Protocol.ROOM_DATA) {
          const ww = ow.decode.stringCheck(Pw, Uw) ? ow.decode.string(Pw, Uw) : ow.decode.number(Pw, Uw),
            Fw = Pw.byteLength > Uw.offset ? tw.unpack(Pw, {
              start: Uw.offset
            }) : void 0;
          this.dispatchMessage(ww, Fw)
        } else if (Fw === Dw.Protocol.ROOM_DATA_BYTES) {
          const ww = ow.decode.stringCheck(Pw, Uw) ? ow.decode.string(Pw, Uw) : ow.decode.number(Pw, Uw);
          this.dispatchMessage(ww, Pw.subarray(Uw.offset))
        }
      }
      dispatchMessage(ww, Pw) {
        var Uw;
        const Fw = this.getMessageHandlerKey(ww);
        this.onMessageHandlers.events[Fw] ? this.onMessageHandlers.emit(Fw, Pw) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", ww, Pw) : null === (Uw = console.warn) || void 0 === Uw || Uw.call(console, `colyseus.js: onMessage() not registered for type '${ww}'.`)
      }
      destroy() {
        this.DW && this.DW.teardown()
      }
      getMessageHandlerKey(ww) {
        switch (typeof ww) {
          case "string":
            return ww;
          case "number":
            return `i${ww}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    Pw.pQ = ew
  },
  12741: (ww, Pw, Uw) => {
    var Fw = Uw(12662);
    let Dw;

    function uw() {
      if (!Dw) try {
        Dw = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (ww) {}
      return Dw || "undefined" === typeof globalThis.indexedDB || (Dw = new jw), Dw || (Dw = {
        cache: {},
        setItem: function(ww, Pw) {
          this.cache[ww] = Pw
        },
        getItem: function(ww) {
          this.cache[ww]
        },
        removeItem: function(ww) {
          delete this.cache[ww]
        }
      }), Dw
    }
    class jw {
      constructor() {
        this.dbPromise = new Promise((ww => {
          const Pw = indexedDB.open("_colyseus_storage", 1);
          Pw.onupgradeneeded = () => Pw.result.createObjectStore("store"), Pw.onsuccess = () => ww(Pw.result)
        }))
      }
      tx(ww, Pw) {
        return Fw.__awaiter(this, void 0, void 0, (function*() {
          const Uw = (yield this.dbPromise).transaction("store", ww).objectStore("store");
          return Pw(Uw)
        }))
      }
      setItem(ww, Pw) {
        return this.tx("readwrite", (Uw => Uw.put(Pw, ww))).then()
      }
      getItem(ww) {
        return Fw.__awaiter(this, void 0, void 0, (function*() {
          const Pw = yield this.tx("readonly", (Pw => Pw.get(ww)));
          return new Promise((ww => {
            Pw.onsuccess = () => ww(Pw.result)
          }))
        }))
      }
      removeItem(ww) {
        return this.tx("readwrite", (Pw => Pw.delete(ww))).then()
      }
    }
    Pw.getItem = function(ww, Pw) {
      const Uw = uw().getItem(ww);
      "undefined" !== typeof Promise && Uw instanceof Promise ? Uw.then((ww => Pw(ww))) : Pw(Uw)
    }, Pw.removeItem = function(ww) {
      uw().removeItem(ww)
    }, Pw.setItem = function(ww, Pw) {
      uw().setItem(ww, Pw)
    }
  },
  12712: (ww, Pw) => {
    Pw.createNanoEvents = () => ({
      emit(ww) {
        let Pw = this.events[ww] || [];
        for (var Uw = arguments.length, Fw = new Array(Uw > 1 ? Uw - 1 : 0), Dw = 1; Dw < Uw; Dw++) Fw[Dw - 1] = arguments[Dw];
        for (let uw = 0, jw = Pw.length; uw < jw; uw++) Pw[uw](...Fw)
      },
      events: {},
      on(ww, Pw) {
        var Uw;
        return (null === (Uw = this.events[ww]) || void 0 === Uw ? void 0 : Uw.push(Pw)) || (this.events[ww] = [Pw]), () => {
          var Uw;
          this.events[ww] = null === (Uw = this.events[ww]) || void 0 === Uw ? void 0 : Uw.filter((ww => Pw !== ww))
        }
      }
    })
  },
  12718: (ww, Pw) => {
    class Uw {
      constructor() {
        this.handlers = []
      }
      register(ww) {
        return this.handlers.push(ww), this
      }
      invoke() {
        for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
        this.handlers.forEach((ww => ww.apply(this, Pw)))
      }
      invokeAsync() {
        for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
        return Promise.all(this.handlers.map((ww => ww.apply(this, Pw))))
      }
      remove(ww) {
        const Pw = this.handlers.indexOf(ww);
        this.handlers[Pw] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    Pw.EventEmitter = Uw, Pw.createSignal = function() {
      const ww = new Uw;

      function Pw(Pw) {
        return ww.register(Pw, null === this)
      }
      return Pw.once = Pw => {
        const Uw = function() {
          for (var Fw = arguments.length, Dw = new Array(Fw), uw = 0; uw < Fw; uw++) Dw[uw] = arguments[uw];
          Pw.apply(this, Dw), ww.remove(Uw)
        };
        ww.register(Uw)
      }, Pw.remove = Pw => ww.remove(Pw), Pw.invoke = function() {
        return ww.invoke(...arguments)
      }, Pw.invokeAsync = function() {
        return ww.invokeAsync(...arguments)
      }, Pw.clear = () => ww.clear(), Pw
    }
  },
  12668: (ww, Pw) => {
    var Uw;
    Pw.CloseCode = void 0, (Uw = Pw.CloseCode || (Pw.CloseCode = {}))[Uw.CONSENTED = 4e3] = "CONSENTED", Uw[Uw.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class Fw extends Error {
      constructor(ww, Pw) {
        super(Pw), this.name = "ServerError", this.code = ww
      }
    }
    class Dw extends Error {
      constructor(ww) {
        super(ww), this.name = "AbortError"
      }
    }
    Pw.AbortError = Dw, Pw.ServerError = Fw
  },
  12652: (ww, Pw, Uw) => {
    Uw(12654);
    var Fw = Uw(12657),
      Dw = Uw(12702),
      uw = Uw(12670),
      jw = Uw(12737),
      pw = Uw(12668),
      ow = Uw(12722),
      Lw = Uw(12758),
      Kw = Uw(12707);
    Kw.registerSerializer("schema", ow.eC), Kw.registerSerializer("none", Lw.NoneSerializer), Pw.Client = Fw.Client, Pw.MatchMakeError = Fw.MatchMakeError, Object.defineProperty(Pw, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return Dw.ErrorCode
      }
    }), Object.defineProperty(Pw, "Protocol", {
      enumerable: !0,
      get: function() {
        return Dw.Protocol
      }
    }), Pw.pQ = uw.pQ, Pw.Auth = jw.Auth, Pw.ServerError = pw.ServerError, Pw.eC = ow.eC, Pw.getStateCallbacks = ow.getStateCallbacks, Pw.registerSerializer = Kw.registerSerializer
  },
  12654: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = ww => null !== ww && "object" === typeof ww && ww.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  12758: (ww, Pw) => {
    Pw.NoneSerializer = class {
      setState(ww) {}
      getState() {
        return null
      }
      patch(ww) {}
      teardown() {}
      handshake(ww) {}
    }
  },
  12722: (ww, Pw, Uw) => {
    var Fw = Uw(12683);
    Pw.eC = class {
      setState(ww, Pw) {
        this.nt.decode(ww, Pw)
      }
      getState() {
        return this.state
      }
      patch(ww, Pw) {
        return this.nt.decode(ww, Pw)
      }
      teardown() {
        this.nt.root.clearRefs()
      }
      handshake(ww, Pw) {
        this.state ? (Fw.Reflection.decode(ww, Pw), this.nt = new Fw.Decoder(this.state)) : (this.nt = Fw.Reflection.decode(ww, Pw), this.state = this.nt.state)
      }
    }, Pw.getStateCallbacks = function(ww) {
      try {
        return Fw.getDecoderStateCallbacks(ww.DW.nt)
      } catch (Pw) {
        return
      }
    }
  },
  12707: (ww, Pw) => {
    const Uw = {};
    Pw.getSerializer = function(ww) {
      const Pw = Uw[ww];
      if (!Pw) throw new Error("missing serializer: " + ww);
      return Pw
    }, Pw.registerSerializer = function(ww, Pw) {
      Uw[ww] = Pw
    }
  },
  12677: (ww, Pw, Uw) => {
    var Fw = Uw(12662),
      Dw = Uw(12683);
    Pw.H3TransportTransport = class {
      constructor(ww) {
        this.events = ww, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Uw = Pw.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(Pw.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(ww, Uw), this.wt.ready.then((ww => {
          console.log("WebTransport ready!", ww), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((ww => {
            this.reader = ww.value.readable.getReader(), this.writer = ww.value.writable.getWriter(), this.sendSeatReservation(Pw.room.roomId, Pw.sessionId, Pw.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((ww => {
            console.error("failed to read incoming stream", ww), console.error("TODO: close the connection")
          }))
        })).catch((ww => {
          console.log("WebTransport not ready!", ww), this._close()
        })), this.wt.closed.then((ww => {
          console.log("WebTransport closed w/ success", ww), this.events.onclose({
            code: ww.closeCode,
            reason: ww.reason
          })
        })).catch((ww => {
          console.log("WebTransport closed w/ error", ww), this.events.onerror(ww), this.events.onclose({
            code: ww.closeCode,
            reason: ww.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(ww) {
        const Pw = Dw.encode.number(this.lengthPrefixBuffer, ww.length, {
            offset: 0
          }),
          Uw = new Uint8Array(Pw + ww.length);
        Uw.set(this.lengthPrefixBuffer.subarray(0, Pw), 0), Uw.set(ww, Pw), this.writer.write(Uw)
      }
      sendUnreliable(ww) {
        const Pw = Dw.encode.number(this.lengthPrefixBuffer, ww.length, {
            offset: 0
          }),
          Uw = new Uint8Array(Pw + ww.length);
        Uw.set(this.lengthPrefixBuffer.subarray(0, Pw), 0), Uw.set(ww, Pw), this.unreliableWriter.write(Uw)
      }
      close(ww, Pw) {
        try {
          this.wt.close({
            closeCode: ww,
            reason: Pw
          })
        } catch (Uw) {
          console.error(Uw)
        }
      }
      readIncomingData() {
        return Fw.__awaiter(this, void 0, void 0, (function*() {
          let ww;
          for (; this.isOpen;) {
            try {
              ww = yield this.reader.read();
              const Pw = ww.value,
                Uw = {
                  offset: 0
                };
              do {
                const ww = Dw.decode.number(Pw, Uw);
                this.events.onmessage({
                  data: Pw.subarray(Uw.offset, Uw.offset + ww)
                }), Uw.offset += ww
              } while (Uw.offset < Pw.length)
            } catch (Pw) {
              -1 === Pw.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", Pw);
              break
            }
            if (ww.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return Fw.__awaiter(this, void 0, void 0, (function*() {
          let ww;
          for (; this.isOpen;) {
            try {
              ww = yield this.unreliableReader.read();
              const Pw = ww.value,
                Uw = {
                  offset: 0
                };
              do {
                const ww = Dw.decode.number(Pw, Uw);
                this.events.onmessage({
                  data: Pw.subarray(Uw.offset, Uw.offset + ww)
                }), Uw.offset += ww
              } while (Uw.offset < Pw.length)
            } catch (Pw) {
              -1 === Pw.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", Pw);
              break
            }
            if (ww.done) break
          }
        }))
      }
      sendSeatReservation(ww, Pw, Uw) {
        const Fw = {
            offset: 0
          },
          uw = [];
        Dw.encode.string(uw, ww, Fw), Dw.encode.string(uw, Pw, Fw), Uw && Dw.encode.string(uw, Uw, Fw), this.writer.write(new Uint8Array(uw).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  12691: (ww, Pw, Uw) => {
    var Fw = Uw(12696);
    const Dw = globalThis.WebSocket || Fw;
    Pw.WebSocketTransport = class {
      constructor(ww) {
        this.events = ww
      }
      send(ww) {
        this.ws.send(ww)
      }
      sendUnreliable(ww) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(ww, Pw) {
        try {
          this.ws = new Dw(ww, {
            headers: Pw,
            protocols: this.protocols
          })
        } catch (Uw) {
          this.ws = new Dw(ww, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(ww, Pw) {
        this.ws.close(ww, Pw)
      }
      get isOpen() {
        return this.ws.readyState === Dw.OPEN
      }
    }
  },
  12696: ww => {
    ww.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  12733: (ww, Pw, Uw) => {
    function Fw(ww, Pw) {
      Pw.headers = ww.headers || {}, Pw.statusMessage = ww.statusText, Pw.statusCode = ww.status, Pw.data = ww.response
    }

    function Dw(ww, Pw, Uw) {
      return new Promise((function(Dw, uw) {
        Uw = Uw || {};
        var jw, pw, ow, Lw = new XMLHttpRequest,
          Kw = Uw.body,
          tw = Uw.headers || {};
        for (jw in Uw.timeout && (Lw.timeout = Uw.timeout), Lw.ontimeout = Lw.onerror = function(ww) {
            ww.timeout = "timeout" == ww.type, uw(ww)
          }, Lw.onabort = function(ww) {
            ww.aborted = !0, uw(ww)
          }, Lw.open(ww, Pw.href || Pw), Lw.onload = function() {
            for (ow = Lw.getAllResponseHeaders().trim().split(/[\r\n]+/), Fw(Lw, Lw); pw = ow.shift();) pw = pw.split(": "), Lw.headers[pw.shift().toLowerCase()] = pw.join(": ");
            if ((pw = Lw.headers["content-type"]) && ~pw.indexOf("application/json")) try {
              Lw.data = JSON.parse(Lw.data, Uw.reviver)
            } catch (ww) {
              return Fw(Lw, ww), uw(ww)
            }(Lw.status >= 400 ? uw : Dw)(Lw)
          }, typeof FormData < "u" && Kw instanceof FormData || Kw && "object" == typeof Kw && (tw["content-type"] = "application/json", Kw = JSON.stringify(Kw)), Lw.withCredentials = !!Uw.withCredentials, tw) Lw.setRequestHeader(jw, tw[jw]);
        Lw.send(Kw), Uw.signal && Uw.signal.addEventListener("abort", (function() {
          Lw.abort()
        }))
      }))
    }
    Uw.r(Pw), Uw.d(Pw, {
      del: () => ow,
      get: () => uw,
      patch: () => pw,
      post: () => jw,
      put: () => Lw,
      send: () => Dw
    });
    var uw = Dw.bind(Dw, "GET"),
      jw = Dw.bind(Dw, "POST"),
      pw = Dw.bind(Dw, "PATCH"),
      ow = Dw.bind(Dw, "DELETE"),
      Lw = Dw.bind(Dw, "PUT")
  },
  12725: (ww, Pw, Uw) => {
    var Fw, Dw, uw;
    Uw.r(Pw), Uw.d(Pw, {
      ALWAYS: () => VP,
      C1: () => aw,
      DECIMAL_FIT: () => IP,
      DECIMAL_ROUND: () => rP,
      Decoder: () => LP,
      Encoder: () => TP,
      FLOAT32_OPTIONS: () => hP,
      NEVER: () => JP,
      Packr: () => iP,
      RESERVE_START_SPACE: () => bP,
      RESET_BUFFER_MODE: () => NP,
      REUSE_BUFFER_MODE: () => XP,
      Unpackr: () => Mw,
      addExtension: () => CP,
      clearSource: () => pP,
      decode: () => QP,
      decodeIter: () => wU,
      encode: () => cP,
      encodeIter: () => PU,
      isNativeAccelerationEnabled: () => Cw,
      mapsAsObjects: () => FU,
      pack: () => OP,
      roundFloat32: () => sP,
      unpack: () => tP,
      unpackMultiple: () => eP,
      useRecords: () => UU
    });
    try {
      Fw = new TextDecoder
    } catch (DU) {}
    var jw = 0;
    const pw = [];
    var ow, Lw, Kw, tw, ew, Qw = pw,
      hw = 0,
      Ew = {},
      Zw = 0,
      gw = 0,
      Ww = [],
      nw = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class sw {}
    const aw = new sw;
    aw.name = "MessagePack 0xC1";
    var Aw, lw, dw, Hw = !1,
      qw = 2;
    try {
      new Function("")
    } catch (DU) {
      qw = 1 / 0
    }
    class Mw {
      constructor(ww) {
        ww && (!1 === ww.useRecords && void 0 === ww.mapsAsObjects && (ww.mapsAsObjects = !0), ww.sequential && !1 !== ww.trusted && (ww.trusted = !0, ww.structures || 0 == ww.useRecords || (ww.structures = [], ww.maxSharedStructures || (ww.maxSharedStructures = 0))), ww.structures ? ww.structures.sharedLength = ww.structures.length : ww.getStructures && ((ww.structures = []).uninitialized = !0, ww.structures.sharedLength = 0), ww.int64AsNumber && (ww.int64AsType = "number")), Object.assign(this, ww)
      }
      unpack(ww, Pw) {
        if (Dw) return jP((() => (pP(), this ? this.unpack(ww, Pw) : Mw.prototype.unpack.call(nw, ww, Pw))));
        ww.buffer || ww.constructor !== ArrayBuffer || (ww = "undefined" !== typeof Buffer ? Buffer.from(ww) : new Uint8Array(ww)), "object" === typeof Pw ? (uw = Pw.end || ww.length, jw = Pw.start || 0) : (jw = 0, uw = Pw > -1 ? Pw : ww.length), hw = 0, gw = 0, Lw = null, Qw = pw, Kw = null, Dw = ww;
        try {
          ew = ww.dataView || (ww.dataView = new DataView(ww.buffer, ww.byteOffset, ww.byteLength))
        } catch (DU) {
          if (Dw = null, ww instanceof Uint8Array) throw DU;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (ww && "object" == typeof ww ? ww.constructor.name : typeof ww))
        }
        if (this instanceof Mw) {
          if (Ew = this, this.structures) return ow = this.structures, mw(Pw);
          (!ow || ow.length > 0) && (ow = [])
        } else Ew = nw, (!ow || ow.length > 0) && (ow = []);
        return mw(Pw)
      }
      unpackMultiple(ww, Pw) {
        let Uw, Fw = 0;
        try {
          Hw = !0;
          let Dw = ww.length,
            uw = this ? this.unpack(ww, Dw) : KP.unpack(ww, Dw);
          if (!Pw) {
            for (Uw = [uw]; jw < Dw;) Fw = jw, Uw.push(mw());
            return Uw
          }
          if (!1 === Pw(uw, Fw, jw)) return;
          for (; jw < Dw;)
            if (Fw = jw, !1 === Pw(mw(), Fw, jw)) return
        } catch (DU) {
          throw DU.lastPosition = Fw, DU.values = Uw, DU
        } finally {
          Hw = !1, pP()
        }
      }
      _mergeStructures(ww, Pw) {
        lw && (ww = lw.call(this, ww)), ww = ww || [], Object.isFrozen(ww) && (ww = ww.map((ww => ww.slice(0))));
        for (let Uw = 0, Fw = ww.length; Uw < Fw; Uw++) {
          let Pw = ww[Uw];
          Pw && (Pw.isShared = !0, Uw >= 32 && (Pw.highByte = Uw - 32 >> 5))
        }
        ww.sharedLength = ww.length;
        for (let Uw in Pw || [])
          if (Uw >= 0) {
            let Fw = ww[Uw],
              Dw = Pw[Uw];
            Dw && (Fw && ((ww.restoreStructures || (ww.restoreStructures = []))[Uw] = Fw), ww[Uw] = Dw)
          } return this.structures = ww
      }
      decode(ww, Pw) {
        return this.unpack(ww, Pw)
      }
    }

    function mw(ww) {
      try {
        if (!Ew.trusted && !Hw) {
          let ww = ow.sharedLength || 0;
          ww < ow.length && (ow.length = ww)
        }
        let Pw;
        if (Ew.randomAccessStructure && Dw[jw] < 64 && Dw[jw] >= 32 && Aw ? (Pw = Aw(Dw, jw, uw, Ew), Dw = null, ww && ww.lazy || !Pw || (Pw = Pw.toJSON()), jw = uw) : Pw = Bw(), Kw && (jw = Kw.postBundlePosition, Kw = null), Hw && (ow.restoreStructures = null), jw == uw) ow && ow.restoreStructures && fw(), ow = null, Dw = null, tw && (tw = null);
        else {
          if (jw > uw) throw new Error("Unexpected end of MessagePack data");
          if (!Hw) {
            let ww;
            try {
              ww = JSON.stringify(Pw, ((ww, Pw) => "bigint" === typeof Pw ? `${Pw}n` : Pw)).slice(0, 100)
            } catch (DU) {
              ww = "(JSON view not available " + DU + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + ww)
          }
        }
        return Pw
      } catch (DU) {
        throw ow && ow.restoreStructures && fw(), pP(), (DU instanceof RangeError || DU.message.startsWith("Unexpected end of buffer") || jw > uw) && (DU.incomplete = !0), DU
      }
    }

    function fw() {
      for (let ww in ow.restoreStructures) ow[ww] = ow.restoreStructures[ww];
      ow.restoreStructures = null
    }

    function Bw() {
      let ww = Dw[jw++];
      if (ww < 160) {
        if (ww < 128) {
          if (ww < 64) return ww;
          {
            let Pw = ow[63 & ww] || Ew.getStructures && iw()[63 & ww];
            return Pw ? (Pw.read || (Pw.read = Yw(Pw, 63 & ww)), Pw.read()) : ww
          }
        }
        if (ww < 144) {
          if (ww -= 128, Ew.mapsAsObjects) {
            let Pw = {};
            for (let Uw = 0; Uw < ww; Uw++) {
              let ww = bw();
              "__proto__" === ww && (ww = "__proto_"), Pw[ww] = Bw()
            }
            return Pw
          } {
            let Pw = new Map;
            for (let Uw = 0; Uw < ww; Uw++) Pw.set(Bw(), Bw());
            return Pw
          }
        } {
          ww -= 144;
          let Pw = new Array(ww);
          for (let Uw = 0; Uw < ww; Uw++) Pw[Uw] = Bw();
          return Ew.freezeData ? Object.freeze(Pw) : Pw
        }
      }
      if (ww < 192) {
        let Pw = ww - 160;
        if (gw >= jw) return Lw.slice(jw - Zw, (jw += Pw) - Zw);
        if (0 == gw && uw < 140) {
          let ww = Pw < 16 ? Vw(Pw) : Jw(Pw);
          if (null != ww) return ww
        }
        return kw(Pw)
      } {
        let Pw;
        switch (ww) {
          case 192:
            return null;
          case 193:
            return Kw ? (Pw = Bw(), Pw > 0 ? Kw[1].slice(Kw.position1, Kw.position1 += Pw) : Kw[0].slice(Kw.position0, Kw.position0 -= Pw)) : aw;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (Pw = Dw[jw++], void 0 === Pw) throw new Error("Unexpected end of buffer");
            return Iw(Pw);
          case 197:
            return Pw = ew.getUint16(jw), jw += 2, Iw(Pw);
          case 198:
            return Pw = ew.getUint32(jw), jw += 4, Iw(Pw);
          case 199:
            return Xw(Dw[jw++]);
          case 200:
            return Pw = ew.getUint16(jw), jw += 2, Xw(Pw);
          case 201:
            return Pw = ew.getUint32(jw), jw += 4, Xw(Pw);
          case 202:
            if (Pw = ew.getFloat32(jw), Ew.useFloat32 > 2) {
              let ww = oP[(127 & Dw[jw]) << 1 | Dw[jw + 1] >> 7];
              return jw += 4, (ww * Pw + (Pw > 0 ? .5 : -.5) | 0) / ww
            }
            return jw += 4, Pw;
          case 203:
            return Pw = ew.getFloat64(jw), jw += 8, Pw;
          case 204:
            return Dw[jw++];
          case 205:
            return Pw = ew.getUint16(jw), jw += 2, Pw;
          case 206:
            return Pw = ew.getUint32(jw), jw += 4, Pw;
          case 207:
            return "number" === Ew.int64AsType ? (Pw = 4294967296 * ew.getUint32(jw), Pw += ew.getUint32(jw + 4)) : "string" === Ew.int64AsType ? Pw = ew.getBigUint64(jw).toString() : "auto" === Ew.int64AsType ? (Pw = ew.getBigUint64(jw), Pw <= BigInt(2) << BigInt(52) && (Pw = Number(Pw))) : Pw = ew.getBigUint64(jw), jw += 8, Pw;
          case 208:
            return ew.getInt8(jw++);
          case 209:
            return Pw = ew.getInt16(jw), jw += 2, Pw;
          case 210:
            return Pw = ew.getInt32(jw), jw += 4, Pw;
          case 211:
            return "number" === Ew.int64AsType ? (Pw = 4294967296 * ew.getInt32(jw), Pw += ew.getUint32(jw + 4)) : "string" === Ew.int64AsType ? Pw = ew.getBigInt64(jw).toString() : "auto" === Ew.int64AsType ? (Pw = ew.getBigInt64(jw), Pw >= BigInt(-2) << BigInt(52) && Pw <= BigInt(2) << BigInt(52) && (Pw = Number(Pw))) : Pw = ew.getBigInt64(jw), jw += 8, Pw;
          case 212:
            if (Pw = Dw[jw++], 114 == Pw) return PP(63 & Dw[jw++]);
            {
              let ww = Ww[Pw];
              if (ww) return ww.read ? (jw++, ww.read(Bw())) : ww.noBuffer ? (jw++, ww()) : ww(Dw.subarray(jw, ++jw));
              throw new Error("Unknown extension " + Pw)
            }
          case 213:
            return Pw = Dw[jw], 114 == Pw ? (jw++, PP(63 & Dw[jw++], Dw[jw++])) : Xw(2);
          case 214:
            return Xw(4);
          case 215:
            return Xw(8);
          case 216:
            return Xw(16);
          case 217:
            return Pw = Dw[jw++], gw >= jw ? Lw.slice(jw - Zw, (jw += Pw) - Zw) : xw(Pw);
          case 218:
            return Pw = ew.getUint16(jw), gw >= (jw += 2) ? Lw.slice(jw - Zw, (jw += Pw) - Zw) : Gw(Pw);
          case 219:
            return Pw = ew.getUint32(jw), gw >= (jw += 4) ? Lw.slice(jw - Zw, (jw += Pw) - Zw) : vw(Pw);
          case 220:
            return Pw = ew.getUint16(jw), jw += 2, Rw(Pw);
          case 221:
            return Pw = ew.getUint32(jw), jw += 4, Rw(Pw);
          case 222:
            return Pw = ew.getUint16(jw), jw += 2, Ow(Pw);
          case 223:
            return Pw = ew.getUint32(jw), jw += 4, Ow(Pw);
          default:
            if (ww >= 224) return ww - 256;
            if (void 0 === ww) {
              let ww = new Error("Unexpected end of MessagePack data");
              throw ww.incomplete = !0, ww
            }
            throw new Error("Unknown MessagePack token " + ww)
        }
      }
    }
    const zw = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function Yw(ww, Pw) {
      function Uw() {
        if (Uw.count++ > qw) {
          let Uw = ww.read = new Function("r", "return function(){return " + (Ew.freezeData ? "Object.freeze" : "") + "({" + ww.map((ww => "__proto__" === ww ? "__proto_:r()" : zw.test(ww) ? ww + ":r()" : "[" + JSON.stringify(ww) + "]:r()")).join(",") + "})}")(Bw);
          return 0 === ww.highByte && (ww.read = Sw(Pw, ww.read)), Uw()
        }
        let Fw = {};
        for (let Pw = 0, Uw = ww.length; Pw < Uw; Pw++) {
          let Uw = ww[Pw];
          "__proto__" === Uw && (Uw = "__proto_"), Fw[Uw] = Bw()
        }
        return Ew.freezeData ? Object.freeze(Fw) : Fw
      }
      return Uw.count = 0, 0 === ww.highByte ? Sw(Pw, Uw) : Uw
    }
    const Sw = (ww, Pw) => function() {
      let Uw = Dw[jw++];
      if (0 === Uw) return Pw();
      let Fw = ww < 32 ? -(ww + (Uw << 5)) : ww + (Uw << 5),
        uw = ow[Fw] || iw()[Fw];
      if (!uw) throw new Error("Record id is not defined for " + Fw);
      return uw.read || (uw.read = Yw(uw, ww)), uw.read()
    };

    function iw() {
      let ww = jP((() => (Dw = null, Ew.getStructures())));
      return ow = Ew._mergeStructures(ww, ow)
    }
    var kw = yw,
      xw = yw,
      Gw = yw,
      vw = yw;
    let Cw = !1;

    function yw(ww) {
      let Pw;
      if (ww < 16 && (Pw = Vw(ww))) return Pw;
      if (ww > 64 && Fw) return Fw.decode(Dw.subarray(jw, jw += ww));
      const Uw = jw + ww,
        uw = [];
      for (Pw = ""; jw < Uw;) {
        const ww = Dw[jw++];
        if (0 === (128 & ww)) uw.push(ww);
        else if (192 === (224 & ww)) {
          const Pw = 63 & Dw[jw++];
          uw.push((31 & ww) << 6 | Pw)
        } else if (224 === (240 & ww)) {
          const Pw = 63 & Dw[jw++],
            Uw = 63 & Dw[jw++];
          uw.push((31 & ww) << 12 | Pw << 6 | Uw)
        } else if (240 === (248 & ww)) {
          let Pw = (7 & ww) << 18 | (63 & Dw[jw++]) << 12 | (63 & Dw[jw++]) << 6 | 63 & Dw[jw++];
          Pw > 65535 && (Pw -= 65536, uw.push(Pw >>> 10 & 1023 | 55296), Pw = 56320 | 1023 & Pw), uw.push(Pw)
        } else uw.push(ww);
        uw.length >= 4096 && (Pw += Tw.apply(String, uw), uw.length = 0)
      }
      return uw.length > 0 && (Pw += Tw.apply(String, uw)), Pw
    }

    function Rw(ww) {
      let Pw = new Array(ww);
      for (let Uw = 0; Uw < ww; Uw++) Pw[Uw] = Bw();
      return Ew.freezeData ? Object.freeze(Pw) : Pw
    }

    function Ow(ww) {
      if (Ew.mapsAsObjects) {
        let Pw = {};
        for (let Uw = 0; Uw < ww; Uw++) {
          let ww = bw();
          "__proto__" === ww && (ww = "__proto_"), Pw[ww] = Bw()
        }
        return Pw
      } {
        let Pw = new Map;
        for (let Uw = 0; Uw < ww; Uw++) Pw.set(Bw(), Bw());
        return Pw
      }
    }
    var Tw = String.fromCharCode;

    function Jw(ww) {
      let Pw = jw,
        Uw = new Array(ww);
      for (let Fw = 0; Fw < ww; Fw++) {
        const ww = Dw[jw++];
        if ((128 & ww) > 0) return void(jw = Pw);
        Uw[Fw] = ww
      }
      return Tw.apply(String, Uw)
    }

    function Vw(ww) {
      if (ww < 4) {
        if (ww < 2) {
          if (0 === ww) return "";
          {
            let ww = Dw[jw++];
            return (128 & ww) > 1 ? void(jw -= 1) : Tw(ww)
          }
        } {
          let Pw = Dw[jw++],
            Uw = Dw[jw++];
          if ((128 & Pw) > 0 || (128 & Uw) > 0) return void(jw -= 2);
          if (ww < 3) return Tw(Pw, Uw);
          let Fw = Dw[jw++];
          return (128 & Fw) > 0 ? void(jw -= 3) : Tw(Pw, Uw, Fw)
        }
      } {
        let Pw = Dw[jw++],
          Uw = Dw[jw++],
          Fw = Dw[jw++],
          uw = Dw[jw++];
        if ((128 & Pw) > 0 || (128 & Uw) > 0 || (128 & Fw) > 0 || (128 & uw) > 0) return void(jw -= 4);
        if (ww < 6) {
          if (4 === ww) return Tw(Pw, Uw, Fw, uw);
          {
            let ww = Dw[jw++];
            return (128 & ww) > 0 ? void(jw -= 5) : Tw(Pw, Uw, Fw, uw, ww)
          }
        }
        if (ww < 8) {
          let pw = Dw[jw++],
            ow = Dw[jw++];
          if ((128 & pw) > 0 || (128 & ow) > 0) return void(jw -= 6);
          if (ww < 7) return Tw(Pw, Uw, Fw, uw, pw, ow);
          let Lw = Dw[jw++];
          return (128 & Lw) > 0 ? void(jw -= 7) : Tw(Pw, Uw, Fw, uw, pw, ow, Lw)
        } {
          let pw = Dw[jw++],
            ow = Dw[jw++],
            Lw = Dw[jw++],
            Kw = Dw[jw++];
          if ((128 & pw) > 0 || (128 & ow) > 0 || (128 & Lw) > 0 || (128 & Kw) > 0) return void(jw -= 8);
          if (ww < 10) {
            if (8 === ww) return Tw(Pw, Uw, Fw, uw, pw, ow, Lw, Kw);
            {
              let ww = Dw[jw++];
              return (128 & ww) > 0 ? void(jw -= 9) : Tw(Pw, Uw, Fw, uw, pw, ow, Lw, Kw, ww)
            }
          }
          if (ww < 12) {
            let tw = Dw[jw++],
              ew = Dw[jw++];
            if ((128 & tw) > 0 || (128 & ew) > 0) return void(jw -= 10);
            if (ww < 11) return Tw(Pw, Uw, Fw, uw, pw, ow, Lw, Kw, tw, ew);
            let Qw = Dw[jw++];
            return (128 & Qw) > 0 ? void(jw -= 11) : Tw(Pw, Uw, Fw, uw, pw, ow, Lw, Kw, tw, ew, Qw)
          } {
            let tw = Dw[jw++],
              ew = Dw[jw++],
              Qw = Dw[jw++],
              hw = Dw[jw++];
            if ((128 & tw) > 0 || (128 & ew) > 0 || (128 & Qw) > 0 || (128 & hw) > 0) return void(jw -= 12);
            if (ww < 14) {
              if (12 === ww) return Tw(Pw, Uw, Fw, uw, pw, ow, Lw, Kw, tw, ew, Qw, hw);
              {
                let ww = Dw[jw++];
                return (128 & ww) > 0 ? void(jw -= 13) : Tw(Pw, Uw, Fw, uw, pw, ow, Lw, Kw, tw, ew, Qw, hw, ww)
              }
            } {
              let Ew = Dw[jw++],
                Zw = Dw[jw++];
              if ((128 & Ew) > 0 || (128 & Zw) > 0) return void(jw -= 14);
              if (ww < 15) return Tw(Pw, Uw, Fw, uw, pw, ow, Lw, Kw, tw, ew, Qw, hw, Ew, Zw);
              let gw = Dw[jw++];
              return (128 & gw) > 0 ? void(jw -= 15) : Tw(Pw, Uw, Fw, uw, pw, ow, Lw, Kw, tw, ew, Qw, hw, Ew, Zw, gw)
            }
          }
        }
      }
    }

    function rw() {
      let ww, Pw = Dw[jw++];
      if (Pw < 192) ww = Pw - 160;
      else switch (Pw) {
        case 217:
          ww = Dw[jw++];
          break;
        case 218:
          ww = ew.getUint16(jw), jw += 2;
          break;
        case 219:
          ww = ew.getUint32(jw), jw += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return yw(ww)
    }

    function Iw(ww) {
      return Ew.copyBuffers ? Uint8Array.prototype.slice.call(Dw, jw, jw += ww) : Dw.subarray(jw, jw += ww)
    }

    function Xw(ww) {
      let Pw = Dw[jw++];
      if (Ww[Pw]) {
        let Uw;
        return Ww[Pw](Dw.subarray(jw, Uw = jw += ww), (ww => {
          jw = ww;
          try {
            return Bw()
          } finally {
            jw = Uw
          }
        }))
      }
      throw new Error("Unknown extension type " + Pw)
    }
    var Nw = new Array(4096);

    function bw() {
      let ww = Dw[jw++];
      if (!(ww >= 160 && ww < 192)) return jw--, wP(Bw());
      if (ww -= 160, gw >= jw) return Lw.slice(jw - Zw, (jw += ww) - Zw);
      if (!(0 == gw && uw < 180)) return kw(ww);
      let Pw, Uw = 4095 & (ww << 5 ^ (ww > 1 ? ew.getUint16(jw) : ww > 0 ? Dw[jw] : 0)),
        Fw = Nw[Uw],
        pw = jw,
        ow = jw + ww - 3,
        Kw = 0;
      if (Fw && Fw.bytes == ww) {
        for (; pw < ow;) {
          if (Pw = ew.getUint32(pw), Pw != Fw[Kw++]) {
            pw = 1879048192;
            break
          }
          pw += 4
        }
        for (ow += 3; pw < ow;)
          if (Pw = Dw[pw++], Pw != Fw[Kw++]) {
            pw = 1879048192;
            break
          } if (pw === ow) return jw = pw, Fw.string;
        ow -= 3, pw = jw
      }
      for (Fw = [], Nw[Uw] = Fw, Fw.bytes = ww; pw < ow;) Pw = ew.getUint32(pw), Fw.push(Pw), pw += 4;
      for (ow += 3; pw < ow;) Pw = Dw[pw++], Fw.push(Pw);
      let tw = ww < 16 ? Vw(ww) : Jw(ww);
      return Fw.string = null != tw ? tw : kw(ww)
    }

    function wP(ww) {
      if ("string" === typeof ww) return ww;
      if ("number" === typeof ww || "boolean" === typeof ww || "bigint" === typeof ww) return ww.toString();
      if (null == ww) return ww + "";
      if (Ew.allowArraysInMapKeys && Array.isArray(ww) && ww.flat().every((ww => ["string", "number", "boolean", "bigint"].includes(typeof ww)))) return ww.flat().toString();
      throw new Error("Invalid property type for record: " + typeof ww)
    }
    const PP = (ww, Pw) => {
      let Uw = Bw().map(wP),
        Fw = ww;
      void 0 !== Pw && (ww = ww < 32 ? -((Pw << 5) + ww) : (Pw << 5) + ww, Uw.highByte = Pw);
      let Dw = ow[ww];
      return Dw && (Dw.isShared || Hw) && ((ow.restoreStructures || (ow.restoreStructures = []))[ww] = Dw), ow[ww] = Uw, Uw.read = Yw(Uw, Fw), Uw.read()
    };
    Ww[0] = () => {}, Ww[0].noBuffer = !0, Ww[66] = ww => {
      let Pw = ww.length,
        Uw = BigInt(128 & ww[0] ? ww[0] - 256 : ww[0]);
      for (let Fw = 1; Fw < Pw; Fw++) Uw <<= BigInt(8), Uw += BigInt(ww[Fw]);
      return Uw
    };
    let UP = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    Ww[101] = () => {
      let ww = Bw();
      return (UP[ww[0]] || Error)(ww[1], {
        cause: ww[2]
      })
    }, Ww[105] = ww => {
      if (!1 === Ew.structuredClone) throw new Error("Structured clone extension is disabled");
      let Pw = ew.getUint32(jw - 4);
      tw || (tw = new Map);
      let Uw, Fw = Dw[jw];
      Uw = Fw >= 144 && Fw < 160 || 220 == Fw || 221 == Fw ? [] : {};
      let uw = {
        target: Uw
      };
      tw.set(Pw, uw);
      let pw = Bw();
      return uw.used ? Object.assign(Uw, pw) : (uw.target = pw, pw)
    }, Ww[112] = ww => {
      if (!1 === Ew.structuredClone) throw new Error("Structured clone extension is disabled");
      let Pw = ew.getUint32(jw - 4),
        Uw = tw.get(Pw);
      return Uw.used = !0, Uw.target
    }, Ww[115] = () => new Set(Bw());
    const FP = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((ww => ww + "Array"));
    let DP = "object" === typeof globalThis ? globalThis : window;
    Ww[116] = ww => {
      let Pw = ww[0],
        Uw = FP[Pw];
      if (!Uw) {
        if (16 === Pw) {
          let Pw = new ArrayBuffer(ww.length - 1);
          return new Uint8Array(Pw).set(ww.subarray(1)), Pw
        }
        throw new Error("Could not find typed array for code " + Pw)
      }
      return new DP[Uw](Uint8Array.prototype.slice.call(ww, 1).buffer)
    }, Ww[120] = () => {
      let ww = Bw();
      return new RegExp(ww[0], ww[1])
    };
    const uP = [];

    function jP(ww) {
      dw && dw();
      let Pw = uw,
        Uw = jw,
        Fw = hw,
        pw = Zw,
        Ww = gw,
        nw = Lw,
        sw = Qw,
        aw = tw,
        Aw = Kw,
        lw = new Uint8Array(Dw.slice(0, uw)),
        qw = ow,
        Mw = ow.slice(0, ow.length),
        mw = Ew,
        fw = Hw,
        Bw = ww();
      return uw = Pw, jw = Uw, hw = Fw, Zw = pw, gw = Ww, Lw = nw, Qw = sw, tw = aw, Kw = Aw, Dw = lw, Hw = fw, (ow = qw).splice(0, ow.length, ...Mw), Ew = mw, ew = new DataView(Dw.buffer, Dw.byteOffset, Dw.byteLength), Bw
    }

    function pP() {
      Dw = null, tw = null, ow = null
    }
    Ww[98] = ww => {
      let Pw = (ww[0] << 24) + (ww[1] << 16) + (ww[2] << 8) + ww[3],
        Uw = jw;
      return jw += Pw - ww.length, Kw = uP, (Kw = [rw(), rw()]).position0 = 0, Kw.position1 = 0, Kw.postBundlePosition = jw, jw = Uw, Bw()
    }, Ww[255] = ww => 4 == ww.length ? new Date(1e3 * (16777216 * ww[0] + (ww[1] << 16) + (ww[2] << 8) + ww[3])) : 8 == ww.length ? new Date(((ww[0] << 22) + (ww[1] << 14) + (ww[2] << 6) + (ww[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & ww[3]) + 16777216 * ww[4] + (ww[5] << 16) + (ww[6] << 8) + ww[7])) : 12 == ww.length ? new Date(((ww[0] << 24) + (ww[1] << 16) + (ww[2] << 8) + ww[3]) / 1e6 + 1e3 * ((128 & ww[4] ? -281474976710656 : 0) + 1099511627776 * ww[6] + 4294967296 * ww[7] + 16777216 * ww[8] + (ww[9] << 16) + (ww[10] << 8) + ww[11])) : new Date("invalid");
    const oP = new Array(147);
    for (let uU = 0; uU < 256; uU++) oP[uU] = +("1e" + Math.floor(45.15 - .30103 * uU));
    const LP = Mw;
    var KP = new Mw({
      useRecords: !1
    });
    const tP = KP.unpack,
      eP = KP.unpackMultiple,
      QP = KP.unpack,
      hP = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let EP, ZP, gP, WP = new Float32Array(1),
      nP = new Uint8Array(WP.buffer, 0, 4);

    function sP(ww) {
      WP[0] = ww;
      let Pw = oP[(127 & nP[3]) << 1 | nP[2] >> 7];
      return (Pw * ww + (ww > 0 ? .5 : -.5) | 0) / Pw
    }
    try {
      EP = new TextEncoder
    } catch (DU) {}
    const aP = "undefined" !== typeof Buffer,
      AP = aP ? function(ww) {
        return Buffer.allocUnsafeSlow(ww)
      } : Uint8Array,
      lP = aP ? Buffer : Uint8Array,
      dP = aP ? 4294967296 : 2144337920;
    let HP, qP, MP, mP, fP, BP = 0,
      zP = null;
    const YP = /[\u0080-\uFFFF]/,
      SP = Symbol("record-id");
    class iP extends Mw {
      constructor(ww) {
        let Pw, Uw, Fw, Dw;
        super(ww), this.offset = 0;
        let uw = lP.prototype.utf8Write ? function(ww, Pw) {
            return HP.utf8Write(ww, Pw, HP.byteLength - Pw)
          } : !(!EP || !EP.encodeInto) && function(ww, Pw) {
            return EP.encodeInto(ww, HP.subarray(Pw)).written
          },
          jw = this;
        ww || (ww = {});
        let pw = ww && ww.sequential,
          ow = ww.structures || ww.saveStructures,
          Lw = ww.maxSharedStructures;
        if (null == Lw && (Lw = ow ? 32 : 0), Lw > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        ww.structuredClone && void 0 == ww.moreTypes && (this.moreTypes = !0);
        let Kw = ww.maxOwnStructures;
        null == Kw && (Kw = ow ? 32 : 64), this.structures || 0 == ww.useRecords || (this.structures = []);
        let tw = Lw > 32 || Kw + Lw > 64,
          ew = Lw + 64,
          Qw = Lw + Kw + 64;
        if (Qw > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let hw = [],
          Ew = 0,
          Zw = 0;
        this.pack = this.encode = function(ww, uw) {
          if (HP || (HP = new AP(8192), MP = HP.dataView || (HP.dataView = new DataView(HP.buffer, 0, 8192)), BP = 0), mP = HP.length - 10, mP - BP < 2048 ? (HP = new AP(HP.length), MP = HP.dataView || (HP.dataView = new DataView(HP.buffer, 0, HP.length)), mP = HP.length - 10, BP = 0) : BP = BP + 7 & 2147483640, Pw = BP, uw & bP && (BP += 255 & uw), Dw = jw.structuredClone ? new Map : null, jw.bundleStrings && "string" !== typeof ww ? (zP = [], zP.size = 1 / 0) : zP = null, Fw = jw.structures, Fw) {
            Fw.uninitialized && (Fw = jw._mergeStructures(jw.getStructures()));
            let ww = Fw.sharedLength || 0;
            if (ww > Lw) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + Fw.sharedLength);
            if (!Fw.transitions) {
              Fw.transitions = Object.create(null);
              for (let Pw = 0; Pw < ww; Pw++) {
                let ww = Fw[Pw];
                if (!ww) continue;
                let Uw, Dw = Fw.transitions;
                for (let Pw = 0, Fw = ww.length; Pw < Fw; Pw++) {
                  let Fw = ww[Pw];
                  Uw = Dw[Fw], Uw || (Uw = Dw[Fw] = Object.create(null)), Dw = Uw
                }
                Dw[SP] = Pw + 64
              }
              this.lastNamedStructuresLength = ww
            }
            pw || (Fw.nextId = ww + 64)
          }
          let ow;
          Uw && (Uw = !1);
          try {
            jw.randomAccessStructure && ww && ww.constructor && ww.constructor === Object ? Mw(ww) : nw(ww);
            let Uw = zP;
            if (zP && vP(Pw, nw, 0), Dw && Dw.idsToInsert) {
              let ww = Dw.idsToInsert.sort(((ww, Pw) => ww.offset > Pw.offset ? 1 : -1)),
                Fw = ww.length,
                uw = -1;
              for (; Uw && Fw > 0;) {
                let Dw = ww[--Fw].offset + Pw;
                Dw < Uw.stringsPosition + Pw && -1 === uw && (uw = 0), Dw > Uw.position + Pw ? uw >= 0 && (uw += 6) : (uw >= 0 && (MP.setUint32(Uw.position + Pw, MP.getUint32(Uw.position + Pw) + uw), uw = -1), Uw = Uw.previous, Fw++)
              }
              uw >= 0 && Uw && MP.setUint32(Uw.position + Pw, MP.getUint32(Uw.position + Pw) + uw), BP += 6 * ww.length, BP > mP && dw(BP), jw.offset = BP;
              let pw = function(ww, Pw) {
                let Uw, Fw = 6 * Pw.length,
                  Dw = ww.length - Fw;
                for (; Uw = Pw.pop();) {
                  let Pw = Uw.offset,
                    uw = Uw.id;
                  ww.copyWithin(Pw + Fw, Pw, Dw), Fw -= 6;
                  let jw = Pw + Fw;
                  ww[jw++] = 214, ww[jw++] = 105, ww[jw++] = uw >> 24, ww[jw++] = uw >> 16 & 255, ww[jw++] = uw >> 8 & 255, ww[jw++] = 255 & uw, Dw = Pw
                }
                return ww
              }(HP.subarray(Pw, BP), ww);
              return Dw = null, pw
            }
            return jw.offset = BP, uw & XP ? (HP.start = Pw, HP.end = BP, HP) : HP.subarray(Pw, BP)
          } catch (DU) {
            throw ow = DU, DU
          } finally {
            if (Fw && (gw(), Uw && jw.saveStructures)) {
              let Uw = Fw.sharedLength || 0,
                Dw = HP.subarray(Pw, BP),
                pw = yP(Fw, jw);
              if (!ow) return !1 === jw.saveStructures(pw, pw.isCompatible) ? jw.pack(ww, uw) : (jw.lastNamedStructuresLength = Uw, HP.length > 1073741824 && (HP = null), Dw)
            }
            HP.length > 1073741824 && (HP = null), uw & NP && (BP = Pw)
          }
        };
        const gw = () => {
            Zw < 10 && Zw++;
            let ww = Fw.sharedLength || 0;
            if (Fw.length > ww && !pw && (Fw.length = ww), Ew > 1e4) Fw.transitions = null, Zw = 0, Ew = 0, hw.length > 0 && (hw = []);
            else if (hw.length > 0 && !pw) {
              for (let ww = 0, Pw = hw.length; ww < Pw; ww++) hw[ww][SP] = 0;
              hw = []
            }
          },
          Ww = ww => {
            var Pw = ww.length;
            Pw < 16 ? HP[BP++] = 144 | Pw : Pw < 65536 ? (HP[BP++] = 220, HP[BP++] = Pw >> 8, HP[BP++] = 255 & Pw) : (HP[BP++] = 221, MP.setUint32(BP, Pw), BP += 4);
            for (let Uw = 0; Uw < Pw; Uw++) nw(ww[Uw])
          },
          nw = ww => {
            BP > mP && (HP = dw(BP));
            var Uw, Fw = typeof ww;
            if ("string" === Fw) {
              let Fw, Dw = ww.length;
              if (zP && Dw >= 4 && Dw < 4096) {
                if ((zP.size += Dw) > 21760) {
                  let ww, Uw, Fw = (zP[0] ? 3 * zP[0].length + zP[1].length : 0) + 10;
                  BP + Fw > mP && (HP = dw(BP + Fw)), zP.position ? (Uw = zP, HP[BP] = 200, BP += 3, HP[BP++] = 98, ww = BP - Pw, BP += 4, vP(Pw, nw, 0), MP.setUint16(ww + Pw - 3, BP - Pw - ww)) : (HP[BP++] = 214, HP[BP++] = 98, ww = BP - Pw, BP += 4), zP = ["", ""], zP.previous = Uw, zP.size = 0, zP.position = ww
                }
                let Uw = YP.test(ww);
                return zP[Uw ? 0 : 1] += ww, HP[BP++] = 193, void nw(Uw ? -Dw : Dw)
              }
              Fw = Dw < 32 ? 1 : Dw < 256 ? 2 : Dw < 65536 ? 3 : 5;
              let jw = 3 * Dw;
              if (BP + jw > mP && (HP = dw(BP + jw)), Dw < 64 || !uw) {
                let Pw, uw, jw, pw = BP + Fw;
                for (Pw = 0; Pw < Dw; Pw++) uw = ww.charCodeAt(Pw), uw < 128 ? HP[pw++] = uw : uw < 2048 ? (HP[pw++] = uw >> 6 | 192, HP[pw++] = 63 & uw | 128) : 55296 === (64512 & uw) && 56320 === (64512 & (jw = ww.charCodeAt(Pw + 1))) ? (uw = 65536 + ((1023 & uw) << 10) + (1023 & jw), Pw++, HP[pw++] = uw >> 18 | 240, HP[pw++] = uw >> 12 & 63 | 128, HP[pw++] = uw >> 6 & 63 | 128, HP[pw++] = 63 & uw | 128) : (HP[pw++] = uw >> 12 | 224, HP[pw++] = uw >> 6 & 63 | 128, HP[pw++] = 63 & uw | 128);
                Uw = pw - BP - Fw
              } else Uw = uw(ww, BP + Fw);
              Uw < 32 ? HP[BP++] = 160 | Uw : Uw < 256 ? (Fw < 2 && HP.copyWithin(BP + 2, BP + 1, BP + 1 + Uw), HP[BP++] = 217, HP[BP++] = Uw) : Uw < 65536 ? (Fw < 3 && HP.copyWithin(BP + 3, BP + 2, BP + 2 + Uw), HP[BP++] = 218, HP[BP++] = Uw >> 8, HP[BP++] = 255 & Uw) : (Fw < 5 && HP.copyWithin(BP + 5, BP + 3, BP + 3 + Uw), HP[BP++] = 219, MP.setUint32(BP, Uw), BP += 4), BP += Uw
            } else if ("number" === Fw)
              if (ww >>> 0 === ww) ww < 32 || ww < 128 && !1 === this.useRecords || ww < 64 && !this.randomAccessStructure ? HP[BP++] = ww : ww < 256 ? (HP[BP++] = 204, HP[BP++] = ww) : ww < 65536 ? (HP[BP++] = 205, HP[BP++] = ww >> 8, HP[BP++] = 255 & ww) : (HP[BP++] = 206, MP.setUint32(BP, ww), BP += 4);
              else if ((ww | 0) === ww) ww >= -32 ? HP[BP++] = 256 + ww : ww >= -128 ? (HP[BP++] = 208, HP[BP++] = ww + 256) : ww >= -32768 ? (HP[BP++] = 209, MP.setInt16(BP, ww), BP += 2) : (HP[BP++] = 210, MP.setInt32(BP, ww), BP += 4);
            else {
              let Pw;
              if ((Pw = this.useFloat32) > 0 && ww < 4294967296 && ww >= -2147483648) {
                let Uw;
                if (HP[BP++] = 202, MP.setFloat32(BP, ww), Pw < 4 || ((Uw = ww * oP[(127 & HP[BP]) << 1 | HP[BP + 1] >> 7]) | 0) === Uw) return void(BP += 4);
                BP--
              }
              HP[BP++] = 203, MP.setFloat64(BP, ww), BP += 8
            } else if ("object" === Fw || "function" === Fw)
              if (ww) {
                if (Dw) {
                  let Uw = Dw.get(ww);
                  if (Uw) {
                    if (!Uw.id) {
                      let ww = Dw.idsToInsert || (Dw.idsToInsert = []);
                      Uw.id = ww.push(Uw)
                    }
                    return HP[BP++] = 214, HP[BP++] = 112, MP.setUint32(BP, Uw.id), void(BP += 4)
                  }
                  Dw.set(ww, {
                    offset: BP - Pw
                  })
                }
                let uw = ww.constructor;
                if (uw === Object) lw(ww);
                else if (uw === Array) Ww(ww);
                else if (uw === Map)
                  if (this.mapAsEmptyObject) HP[BP++] = 128;
                  else {
                    (Uw = ww.size) < 16 ? HP[BP++] = 128 | Uw : Uw < 65536 ? (HP[BP++] = 222, HP[BP++] = Uw >> 8, HP[BP++] = 255 & Uw) : (HP[BP++] = 223, MP.setUint32(BP, Uw), BP += 4);
                    for (let [Pw, Uw] of ww) nw(Pw), nw(Uw)
                  }
                else {
                  for (let Pw = 0, Uw = ZP.length; Pw < Uw; Pw++) {
                    if (ww instanceof gP[Pw]) {
                      let Uw = ZP[Pw];
                      if (Uw.write) {
                        Uw.type && (HP[BP++] = 212, HP[BP++] = Uw.type, HP[BP++] = 0);
                        let Pw = Uw.write.call(this, ww);
                        return void(Pw === ww ? Array.isArray(ww) ? Ww(ww) : lw(ww) : nw(Pw))
                      }
                      let Fw, Dw = HP,
                        uw = MP,
                        jw = BP;
                      HP = null;
                      try {
                        Fw = Uw.pack.call(this, ww, (ww => (HP = Dw, Dw = null, BP += ww, BP > mP && dw(BP), {
                          target: HP,
                          targetView: MP,
                          position: BP - ww
                        })), nw)
                      } finally {
                        Dw && (HP = Dw, MP = uw, BP = jw, mP = HP.length - 10)
                      }
                      return void(Fw && (Fw.length + BP > mP && dw(Fw.length + BP), BP = GP(Fw, HP, BP, Uw.type)))
                    }
                  }
                  if (Array.isArray(ww)) Ww(ww);
                  else {
                    if (ww.toJSON) {
                      const Pw = ww.toJSON();
                      if (Pw !== ww) return nw(Pw)
                    }
                    if ("function" === Fw) return nw(this.writeFunction && this.writeFunction(ww));
                    lw(ww)
                  }
                }
              } else HP[BP++] = 192;
            else if ("boolean" === Fw) HP[BP++] = ww ? 195 : 194;
            else if ("bigint" === Fw) {
              if (ww < BigInt(1) << BigInt(63) && ww >= -(BigInt(1) << BigInt(63))) HP[BP++] = 211, MP.setBigInt64(BP, ww);
              else if (ww < BigInt(1) << BigInt(64) && ww > 0) HP[BP++] = 207, MP.setBigUint64(BP, ww);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return nw(ww.toString());
                  if (this.useBigIntExtension && ww < BigInt(2) ** BigInt(1023) && ww > -(BigInt(2) ** BigInt(1023))) {
                    HP[BP++] = 199, BP++, HP[BP++] = 66;
                    let Pw, Uw = [];
                    do {
                      let Fw = ww & BigInt(255);
                      Pw = (Fw & BigInt(128)) === (ww < BigInt(0) ? BigInt(128) : BigInt(0)), Uw.push(Fw), ww >>= BigInt(8)
                    } while (ww !== BigInt(0) && ww !== BigInt(-1) || !Pw);
                    HP[BP - 2] = Uw.length;
                    for (let ww = Uw.length; ww > 0;) HP[BP++] = Number(Uw[--ww]);
                    return
                  }
                  throw new RangeError(ww + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                HP[BP++] = 203, MP.setFloat64(BP, Number(ww))
              }
              BP += 8
            } else {
              if ("undefined" !== Fw) throw new Error("Unknown type: " + Fw);
              this.encodeUndefinedAsNil ? HP[BP++] = 192 : (HP[BP++] = 212, HP[BP++] = 0, HP[BP++] = 0)
            }
          },
          sw = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? ww => {
            let Pw;
            if (this.skipValues) {
              Pw = [];
              for (let Uw in ww) "function" === typeof ww.hasOwnProperty && !ww.hasOwnProperty(Uw) || this.skipValues.includes(ww[Uw]) || Pw.push(Uw)
            } else Pw = Object.keys(ww);
            let Uw, Fw = Pw.length;
            if (Fw < 16 ? HP[BP++] = 128 | Fw : Fw < 65536 ? (HP[BP++] = 222, HP[BP++] = Fw >> 8, HP[BP++] = 255 & Fw) : (HP[BP++] = 223, MP.setUint32(BP, Fw), BP += 4), this.coercibleKeyAsNumber)
              for (let Dw = 0; Dw < Fw; Dw++) {
                Uw = Pw[Dw];
                let Fw = Number(Uw);
                nw(isNaN(Fw) ? Uw : Fw), nw(ww[Uw])
              } else
                for (let Dw = 0; Dw < Fw; Dw++) nw(Uw = Pw[Dw]), nw(ww[Uw])
          } : ww => {
            HP[BP++] = 222;
            let Uw = BP - Pw;
            BP += 2;
            let Fw = 0;
            for (let Pw in ww)("function" !== typeof ww.hasOwnProperty || ww.hasOwnProperty(Pw)) && (nw(Pw), nw(ww[Pw]), Fw++);
            if (Fw > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            HP[Uw++ + Pw] = Fw >> 8, HP[Uw + Pw] = 255 & Fw
          },
          aw = !1 === this.useRecords ? sw : ww.progressiveRecords && !tw ? ww => {
            let Uw, Dw, uw = Fw.transitions || (Fw.transitions = Object.create(null)),
              jw = BP++ - Pw;
            for (let pw in ww)
              if ("function" !== typeof ww.hasOwnProperty || ww.hasOwnProperty(pw)) {
                if (Uw = uw[pw], Uw) uw = Uw;
                else {
                  let ow = Object.keys(ww),
                    Lw = uw;
                  uw = Fw.transitions;
                  let Kw = 0;
                  for (let ww = 0, Pw = ow.length; ww < Pw; ww++) {
                    let Pw = ow[ww];
                    Uw = uw[Pw], Uw || (Uw = uw[Pw] = Object.create(null), Kw++), uw = Uw
                  }
                  jw + Pw + 1 == BP ? (BP--, Hw(uw, ow, Kw)) : qw(uw, ow, jw, Kw), Dw = !0, uw = Lw[pw]
                }
                nw(ww[pw])
              } if (!Dw) {
              let Uw = uw[SP];
              Uw ? HP[jw + Pw] = Uw : qw(uw, Object.keys(ww), jw, 0)
            }
          } : ww => {
            let Pw, Uw = Fw.transitions || (Fw.transitions = Object.create(null)),
              Dw = 0;
            for (let Fw in ww)("function" !== typeof ww.hasOwnProperty || ww.hasOwnProperty(Fw)) && (Pw = Uw[Fw], Pw || (Pw = Uw[Fw] = Object.create(null), Dw++), Uw = Pw);
            let uw = Uw[SP];
            uw ? uw >= 96 && tw ? (HP[BP++] = 96 + (31 & (uw -= 96)), HP[BP++] = uw >> 5) : HP[BP++] = uw : Hw(Uw, Uw.__keys__ || Object.keys(ww), Dw);
            for (let Fw in ww)("function" !== typeof ww.hasOwnProperty || ww.hasOwnProperty(Fw)) && nw(ww[Fw])
          },
          Aw = "function" == typeof this.useRecords && this.useRecords,
          lw = Aw ? ww => {
            Aw(ww) ? aw(ww) : sw(ww)
          } : aw,
          dw = ww => {
            let Uw;
            if (ww > 16777216) {
              if (ww - Pw > dP) throw new Error("Packed buffer would be larger than maximum buffer size");
              Uw = Math.min(dP, 4096 * Math.round(Math.max((ww - Pw) * (ww > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else Uw = 1 + (Math.max(ww - Pw << 2, HP.length - 1) >> 12) << 12;
            let Fw = new AP(Uw);
            return MP = Fw.dataView || (Fw.dataView = new DataView(Fw.buffer, 0, Uw)), ww = Math.min(ww, HP.length), HP.copy ? HP.copy(Fw, 0, Pw, ww) : Fw.set(HP.slice(Pw, ww)), BP -= Pw, Pw = 0, mP = Fw.length - 10, HP = Fw
          },
          Hw = (ww, Pw, Dw) => {
            let uw = Fw.nextId;
            uw || (uw = 64), uw < ew && this.shouldShareStructure && !this.shouldShareStructure(Pw) ? (uw = Fw.nextOwnId, uw < Qw || (uw = ew), Fw.nextOwnId = uw + 1) : (uw >= Qw && (uw = ew), Fw.nextId = uw + 1);
            let jw = Pw.highByte = uw >= 96 && tw ? uw - 96 >> 5 : -1;
            ww[SP] = uw, ww.__keys__ = Pw, Fw[uw - 64] = Pw, uw < ew ? (Pw.isShared = !0, Fw.sharedLength = uw - 63, Uw = !0, jw >= 0 ? (HP[BP++] = 96 + (31 & uw), HP[BP++] = jw) : HP[BP++] = uw) : (jw >= 0 ? (HP[BP++] = 213, HP[BP++] = 114, HP[BP++] = 96 + (31 & uw), HP[BP++] = jw) : (HP[BP++] = 212, HP[BP++] = 114, HP[BP++] = uw), Dw && (Ew += Zw * Dw), hw.length >= Kw && (hw.shift()[SP] = 0), hw.push(ww), nw(Pw))
          },
          qw = (ww, Uw, Fw, Dw) => {
            let uw = HP,
              jw = BP,
              pw = mP,
              ow = Pw;
            HP = qP, BP = 0, Pw = 0, HP || (qP = HP = new AP(8192)), mP = HP.length - 10, Hw(ww, Uw, Dw), qP = HP;
            let Lw = BP;
            if (HP = uw, BP = jw, mP = pw, Pw = ow, Lw > 1) {
              let ww = BP + Lw - 1;
              ww > mP && dw(ww);
              let Uw = Fw + Pw;
              HP.copyWithin(Uw + Lw, Uw + 1, BP), HP.set(qP.slice(0, Lw), Uw), BP = ww
            } else HP[Fw + Pw] = qP[0]
          },
          Mw = ww => {
            let Dw = fP(ww, HP, Pw, BP, Fw, dw, ((ww, Pw, Fw) => {
              if (Fw) return Uw = !0;
              BP = Pw;
              let Dw = HP;
              return nw(ww), gw(), Dw !== HP ? {
                position: BP,
                targetView: MP,
                target: HP
              } : BP
            }), this);
            if (0 === Dw) return lw(ww);
            BP = Dw
          }
      }
      useBuffer(ww) {
        HP = ww, MP = HP.dataView || (HP.dataView = new DataView(HP.buffer, HP.byteOffset, HP.byteLength)), BP = 0
      }
      set position(ww) {
        BP = ww
      }
      get position() {
        return BP
      }
      set buffer(ww) {
        HP = ww
      }
      get buffer() {
        return HP
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function kP(ww, Pw, Uw, Fw) {
      let Dw = ww.byteLength;
      if (Dw + 1 < 256) {
        var {
          target: uw,
          position: jw
        } = Uw(4 + Dw);
        uw[jw++] = 199, uw[jw++] = Dw + 1
      } else if (Dw + 1 < 65536) {
        var {
          target: uw,
          position: jw
        } = Uw(5 + Dw);
        uw[jw++] = 200, uw[jw++] = Dw + 1 >> 8, uw[jw++] = Dw + 1 & 255
      } else {
        var {
          target: uw,
          position: jw,
          targetView: pw
        } = Uw(7 + Dw);
        uw[jw++] = 201, pw.setUint32(jw, Dw + 1), jw += 4
      }
      uw[jw++] = 116, uw[jw++] = Pw, ww.buffer || (ww = new Uint8Array(ww)), uw.set(new Uint8Array(ww.buffer, ww.byteOffset, ww.byteLength), jw)
    }

    function xP(ww, Pw) {
      let Uw = ww.byteLength;
      var Fw, Dw;
      if (Uw < 256) {
        var {
          target: Fw,
          position: Dw
        } = Pw(Uw + 2);
        Fw[Dw++] = 196, Fw[Dw++] = Uw
      } else if (Uw < 65536) {
        var {
          target: Fw,
          position: Dw
        } = Pw(Uw + 3);
        Fw[Dw++] = 197, Fw[Dw++] = Uw >> 8, Fw[Dw++] = 255 & Uw
      } else {
        var {
          target: Fw,
          position: Dw,
          targetView: uw
        } = Pw(Uw + 5);
        Fw[Dw++] = 198, uw.setUint32(Dw, Uw), Dw += 4
      }
      Fw.set(ww, Dw)
    }

    function GP(ww, Pw, Uw, Fw) {
      let Dw = ww.length;
      switch (Dw) {
        case 1:
          Pw[Uw++] = 212;
          break;
        case 2:
          Pw[Uw++] = 213;
          break;
        case 4:
          Pw[Uw++] = 214;
          break;
        case 8:
          Pw[Uw++] = 215;
          break;
        case 16:
          Pw[Uw++] = 216;
          break;
        default:
          Dw < 256 ? (Pw[Uw++] = 199, Pw[Uw++] = Dw) : Dw < 65536 ? (Pw[Uw++] = 200, Pw[Uw++] = Dw >> 8, Pw[Uw++] = 255 & Dw) : (Pw[Uw++] = 201, Pw[Uw++] = Dw >> 24, Pw[Uw++] = Dw >> 16 & 255, Pw[Uw++] = Dw >> 8 & 255, Pw[Uw++] = 255 & Dw)
      }
      return Pw[Uw++] = Fw, Pw.set(ww, Uw), Uw += Dw
    }

    function vP(ww, Pw, Uw) {
      if (zP.length > 0) {
        MP.setUint32(zP.position + ww, BP + Uw - zP.position - ww), zP.stringsPosition = BP - ww;
        let Fw = zP;
        zP = null, Pw(Fw[0]), Pw(Fw[1])
      }
    }

    function CP(ww) {
      if (ww.Class) {
        if (!ww.pack && !ww.write) throw new Error("Extension has no pack or write function");
        if (ww.pack && !ww.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        gP.unshift(ww.Class), ZP.unshift(ww)
      }! function(ww) {
        ww.unpack ? Ww[ww.type] = ww.unpack : Ww[ww.type] = ww
      }(ww)
    }

    function yP(ww, Pw) {
      return ww.isCompatible = ww => {
        let Uw = !ww || (Pw.lastNamedStructuresLength || 0) === ww.length;
        return Uw || Pw._mergeStructures(ww), Uw
      }, ww
    }
    gP = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, sw], ZP = [{
      pack(ww, Pw, Uw) {
        let Fw = ww.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === ww.getMilliseconds()) && Fw >= 0 && Fw < 4294967296) {
          let {
            target: ww,
            targetView: Uw,
            position: Dw
          } = Pw(6);
          ww[Dw++] = 214, ww[Dw++] = 255, Uw.setUint32(Dw, Fw)
        } else if (Fw > 0 && Fw < 4294967296) {
          let {
            target: Uw,
            targetView: Dw,
            position: uw
          } = Pw(10);
          Uw[uw++] = 215, Uw[uw++] = 255, Dw.setUint32(uw, 4e6 * ww.getMilliseconds() + (Fw / 1e3 / 4294967296 | 0)), Dw.setUint32(uw + 4, Fw)
        } else if (isNaN(Fw)) {
          if (this.onInvalidDate) return Pw(0), Uw(this.onInvalidDate());
          let {
            target: ww,
            targetView: Fw,
            position: Dw
          } = Pw(3);
          ww[Dw++] = 212, ww[Dw++] = 255, ww[Dw++] = 255
        } else {
          let {
            target: Uw,
            targetView: Dw,
            position: uw
          } = Pw(15);
          Uw[uw++] = 199, Uw[uw++] = 12, Uw[uw++] = 255, Dw.setUint32(uw, 1e6 * ww.getMilliseconds()), Dw.setBigInt64(uw + 4, BigInt(Math.floor(Fw)))
        }
      }
    }, {
      pack(ww, Pw, Uw) {
        if (this.setAsEmptyObject) return Pw(0), Uw({});
        let Fw = Array.from(ww),
          {
            target: Dw,
            position: uw
          } = Pw(this.moreTypes ? 3 : 0);
        this.moreTypes && (Dw[uw++] = 212, Dw[uw++] = 115, Dw[uw++] = 0), Uw(Fw)
      }
    }, {
      pack(ww, Pw, Uw) {
        let {
          target: Fw,
          position: Dw
        } = Pw(this.moreTypes ? 3 : 0);
        this.moreTypes && (Fw[Dw++] = 212, Fw[Dw++] = 101, Fw[Dw++] = 0), Uw([ww.name, ww.message, ww.cause])
      }
    }, {
      pack(ww, Pw, Uw) {
        let {
          target: Fw,
          position: Dw
        } = Pw(this.moreTypes ? 3 : 0);
        this.moreTypes && (Fw[Dw++] = 212, Fw[Dw++] = 120, Fw[Dw++] = 0), Uw([ww.source, ww.flags])
      }
    }, {
      pack(ww, Pw) {
        this.moreTypes ? kP(ww, 16, Pw) : xP(aP ? Buffer.from(ww) : new Uint8Array(ww), Pw)
      }
    }, {
      pack(ww, Pw) {
        let Uw = ww.constructor;
        Uw !== lP && this.moreTypes ? kP(ww, FP.indexOf(Uw.name), Pw) : xP(ww, Pw)
      }
    }, {
      pack(ww, Pw) {
        let {
          target: Uw,
          position: Fw
        } = Pw(1);
        Uw[Fw] = 193
      }
    }];
    let RP = new iP({
      useRecords: !1
    });
    const OP = RP.pack,
      cP = RP.pack,
      TP = iP,
      {
        NEVER: JP,
        ALWAYS: VP,
        DECIMAL_ROUND: rP,
        DECIMAL_FIT: IP
      } = hP,
      XP = 512,
      NP = 1024,
      bP = 2048;
    const wU = function(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!ww || "object" !== typeof ww) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const Uw = new Mw(Pw);
        let Fw;
        const Dw = ww => {
          let Pw;
          Fw && (ww = Buffer.concat([Fw, ww]), Fw = void 0);
          try {
            Pw = Uw.unpackMultiple(ww)
          } catch (Dw) {
            if (!Dw.incomplete) throw Dw;
            Fw = ww.slice(Dw.lastPosition), Pw = Dw.values
          }
          return Pw
        };
        return "function" === typeof ww[Symbol.iterator] ? function*() {
          for (const Pw of ww) yield* Dw(Pw)
        }() : "function" === typeof ww[Symbol.asyncIterator] ? async function*() {
          for await (const Pw of ww) yield* Dw(Pw)
        }(): void 0
      },
      PU = function(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (ww && "object" === typeof ww) {
          if ("function" === typeof ww[Symbol.iterator]) return function*(ww, Pw) {
            const Uw = new iP(Pw);
            for (const Fw of ww) yield Uw.pack(Fw)
          }(ww, Pw);
          if ("function" === typeof ww.then || "function" === typeof ww[Symbol.asyncIterator]) return async function*(ww, Pw) {
            const Uw = new iP(Pw);
            for await (const Fw of ww) yield Uw.pack(Fw)
          }(ww, Pw);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      UU = !1,
      FU = !0
  },
  12683: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      $changes: () => Ew,
      $childType: () => Zw,
      $decoder: () => Kw,
      $deleteByIndex: () => Qw,
      $encoder: () => Lw,
      $filter: () => tw,
      $getByIndex: () => ew,
      $numFields: () => qw,
      $refId: () => pw,
      $track: () => ow,
      $values: () => aw,
      ArraySchema: () => FF,
      Callbacks: () => FD,
      ChangeTree: () => BU,
      CollectionSchema: () => jF,
      Decoder: () => rF,
      Encoder: () => cF,
      FieldBuilder: () => LF,
      MapSchema: () => uF,
      Metadata: () => rP,
      OPERATION: () => Dw,
      Reflection: () => bF,
      ReflectionField: () => XF,
      ReflectionType: () => NF,
      Root: () => zF,
      Schema: () => fF,
      SetSchema: () => pF,
      StateCallbackStrategy: () => UD,
      StateView: () => xF,
      StreamSchema: () => oF,
      TypeContext: () => yP,
      createPool: () => uD,
      decode: () => sP,
      decodeKeyValueOperation: () => XU,
      decodeSchemaOperation: () => IU,
      defineCustomTypes: () => dP,
      defineTypes: () => qF,
      deprecated: () => dF,
      dumpChanges: () => mF,
      encode: () => UP,
      encodeArray: () => vU,
      encodeIndexedEntry: () => xU,
      encodeKeyValueOperation: () => GU,
      encodeMapEntry: () => kU,
      encodeSchemaOperation: () => iU,
      te: () => ZF,
      fullStateOnly: () => sF,
      getDecoderStateCallbacks: () => wD,
      getEncodeDescriptor: () => PU,
      getRawChangesCallback: () => PD,
      isBuilder: () => KF,
      patchOnly: () => nF,
      registerType: () => lP,
      schema: () => MF,
      t: () => hF,
      type: () => aF,
      unreliable: () => WF,
      view: () => gF
    });
    const Fw = 255;
    var Dw;

    function uw(ww) {
      Object.defineProperty(ww, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(ww) {
      ww[ww.ADD = 128] = "ADD", ww[ww.REPLACE = 0] = "REPLACE", ww[ww.DELETE = 64] = "DELETE", ww[ww.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", ww[ww.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", ww[ww.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", ww[ww.CLEAR = 10] = "CLEAR", ww[ww.REVERSE = 15] = "REVERSE", ww[ww.MOVE = 32] = "MOVE", ww[ww.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", ww[ww.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(Dw || (Dw = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const jw = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const ww = "colyseus.symbolRegistry",
        Pw = jw[ww] || (jw[ww] = Object.create(null));
      Symbol.for = function(ww) {
        return Pw[ww] || (Pw[ww] = Symbol(ww))
      }, Symbol.keyFor = function(ww) {
        for (const Uw in Pw)
          if (Pw[Uw] === ww) return Uw
      }
    }
    const pw = Symbol.for("$refId"),
      ow = "~track",
      Lw = "~encoder",
      Kw = "~decoder",
      tw = "~filter",
      ew = "~getByIndex",
      Qw = "~deleteByIndex",
      hw = "~resyncPrune",
      Ew = Symbol.for("$changes"),
      Zw = Symbol.for("$childType"),
      gw = Symbol.for("$proxyTarget"),
      Ww = "~onEncodeEnd",
      nw = "~reset",
      sw = "~onDecodeEnd",
      aw = Symbol.for("$values"),
      Aw = "~builder",
      lw = "~descriptors",
      dw = "~__encodeDescriptor",
      Hw = "~encoders",
      qw = "~__numFields",
      Mw = "~__refTypeFieldIndexes",
      mw = "~__viewFieldIndexes",
      fw = "$__fieldIndexesByViewTag",
      Bw = "~__unreliableFieldIndexes",
      zw = "~__patchOnlyFieldIndexes",
      Yw = "~__fullSyncSkipIndexes",
      Sw = "~__fullStateOnlyFieldIndexes",
      iw = "~__streamFieldIndexes",
      kw = "~__streamPriorities";
    let xw;
    try {
      xw = new TextEncoder
    } catch (jD) {}
    const Gw = new ArrayBuffer(8),
      vw = new Int32Array(Gw),
      Cw = new Float32Array(Gw),
      yw = new Float64Array(Gw),
      Rw = new BigInt64Array(Gw),
      Ow = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(ww, Pw) {
        for (var Uw = 0, Fw = 0, Dw = 0, uw = ww.length; Dw < uw; Dw++)(Uw = ww.charCodeAt(Dw)) < 128 ? Fw += 1 : Uw < 2048 ? Fw += 2 : Uw < 55296 || Uw >= 57344 ? Fw += 3 : (Dw++, Fw += 4);
        return Fw
      };

    function Tw(ww, Pw, Uw) {
      for (var Fw = 0, Dw = 0, uw = Pw.length; Dw < uw; Dw++)(Fw = Pw.charCodeAt(Dw)) < 128 ? ww[Uw.offset++] = Fw : Fw < 2048 ? (ww[Uw.offset] = 192 | Fw >> 6, ww[Uw.offset + 1] = 128 | 63 & Fw, Uw.offset += 2) : Fw < 55296 || Fw >= 57344 ? (ww[Uw.offset] = 224 | Fw >> 12, ww[Uw.offset + 1] = 128 | Fw >> 6 & 63, ww[Uw.offset + 2] = 128 | 63 & Fw, Uw.offset += 3) : (Dw++, Fw = 65536 + ((1023 & Fw) << 10 | 1023 & Pw.charCodeAt(Dw)), ww[Uw.offset] = 240 | Fw >> 18, ww[Uw.offset + 1] = 128 | Fw >> 12 & 63, ww[Uw.offset + 2] = 128 | Fw >> 6 & 63, ww[Uw.offset + 3] = 128 | 63 & Fw, Uw.offset += 4)
    }

    function Jw(ww, Pw, Uw) {
      ww[Uw.offset++] = 255 & Pw
    }

    function Vw(ww, Pw, Uw) {
      ww[Uw.offset++] = 255 & Pw, ww[Uw.offset++] = Pw >> 8 & 255
    }

    function rw(ww, Pw, Uw) {
      ww[Uw.offset++] = 255 & Pw, ww[Uw.offset++] = Pw >> 8 & 255
    }

    function Iw(ww, Pw, Uw) {
      ww[Uw.offset++] = 255 & Pw, ww[Uw.offset++] = Pw >> 8 & 255, ww[Uw.offset++] = Pw >> 16 & 255, ww[Uw.offset++] = Pw >> 24 & 255
    }

    function Xw(ww, Pw, Uw) {
      const Fw = Pw >> 24,
        Dw = Pw >> 16,
        uw = Pw >> 8,
        jw = Pw;
      ww[Uw.offset++] = 255 & jw, ww[Uw.offset++] = 255 & uw, ww[Uw.offset++] = 255 & Dw, ww[Uw.offset++] = 255 & Fw
    }

    function Nw(ww, Pw, Uw) {
      const Fw = Math.floor(Pw / Math.pow(2, 32));
      Xw(ww, Pw >>> 0, Uw), Xw(ww, Fw, Uw)
    }

    function bw(ww, Pw, Uw) {
      const Fw = Pw / Math.pow(2, 32) | 0;
      Xw(ww, Pw >>> 0, Uw), Xw(ww, Fw, Uw)
    }

    function wP(ww, Pw, Uw) {
      Cw[0] = Pw, Iw(ww, vw[0], Uw)
    }

    function PP(ww, Pw, Uw) {
      yw[0] = Pw, Iw(ww, vw[0], Uw), Iw(ww, vw[1], Uw)
    }
    const UP = {
        int8: Jw,
        uint8: function(ww, Pw, Uw) {
          ww[Uw.offset++] = 255 & Pw
        },
        int16: Vw,
        uint16: rw,
        int32: Iw,
        uint32: Xw,
        int64: Nw,
        uint64: bw,
        bigint64: function(ww, Pw, Uw) {
          Rw[0] = BigInt.asIntN(64, Pw), Iw(ww, vw[0], Uw), Iw(ww, vw[1], Uw)
        },
        biguint64: function(ww, Pw, Uw) {
          Rw[0] = BigInt.asIntN(64, Pw), Iw(ww, vw[0], Uw), Iw(ww, vw[1], Uw)
        },
        float32: wP,
        float64: PP,
        boolean: function(ww, Pw, Uw) {
          ww[Uw.offset++] = Pw ? 1 : 0
        },
        string: function(ww, Pw, Uw) {
          Pw || (Pw = "");
          let Fw = Ow(Pw, "utf8"),
            Dw = 0;
          if (Fw < 32) ww[Uw.offset++] = 160 | Fw, Dw = 1;
          else if (Fw < 256) ww[Uw.offset++] = 217, ww[Uw.offset++] = Fw, Dw = 2;
          else if (Fw < 65536) ww[Uw.offset++] = 218, rw(ww, Fw, Uw), Dw = 3;
          else {
            if (!(Fw < 4294967296)) throw new Error("String too long");
            ww[Uw.offset++] = 219, Xw(ww, Fw, Uw), Dw = 5
          }
          return Tw(ww, Pw, Uw), Dw + Fw
        },
        number: function ww(Pw, Uw, Fw) {
          return isNaN(Uw) ? ww(Pw, 0, Fw) : isFinite(Uw) ? Uw !== (0 | Uw) ? Math.abs(Uw) <= 34028235e31 && (Cw[0] = Uw, Math.abs(Math.abs(Cw[0]) - Math.abs(Uw)) < 1e-4) ? (Pw[Fw.offset++] = 202, wP(Pw, Uw, Fw), 5) : (Pw[Fw.offset++] = 203, PP(Pw, Uw, Fw), 9) : Uw >= 0 ? Uw < 128 ? (Pw[Fw.offset++] = 255 & Uw, 1) : Uw < 256 ? (Pw[Fw.offset++] = 204, Pw[Fw.offset++] = 255 & Uw, 2) : Uw < 65536 ? (Pw[Fw.offset++] = 205, rw(Pw, Uw, Fw), 3) : Uw < 4294967296 ? (Pw[Fw.offset++] = 206, Xw(Pw, Uw, Fw), 5) : (Pw[Fw.offset++] = 207, bw(Pw, Uw, Fw), 9) : Uw >= -32 ? (Pw[Fw.offset++] = 224 | Uw + 32, 1) : Uw >= -128 ? (Pw[Fw.offset++] = 208, Jw(Pw, Uw, Fw), 2) : Uw >= -32768 ? (Pw[Fw.offset++] = 209, Vw(Pw, Uw, Fw), 3) : Uw >= -2147483648 ? (Pw[Fw.offset++] = 210, Iw(Pw, Uw, Fw), 5) : (Pw[Fw.offset++] = 211, Nw(Pw, Uw, Fw), 9) : ww(Pw, Uw > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, Fw)
        },
        utf8Write: Tw,
        utf8Length: Ow
      },
      FP = new ArrayBuffer(8),
      DP = new Int32Array(FP),
      uP = new Float32Array(FP),
      jP = new Float64Array(FP),
      pP = new BigUint64Array(FP),
      oP = new BigInt64Array(FP);

    function LP(ww, Pw, Uw) {
      Uw > ww.length - Pw.offset && (Uw = ww.length - Pw.offset);
      for (var Fw = "", Dw = 0, uw = Pw.offset, jw = Pw.offset + Uw; uw < jw; uw++) {
        var pw = ww[uw];
        if (0 !== (128 & pw))
          if (192 !== (224 & pw))
            if (224 !== (240 & pw)) {
              if (240 !== (248 & pw)) {
                console.error("decode.utf8Read(): Invalid byte " + pw + " at offset " + uw + ". Skip to end of string: " + (Pw.offset + Uw));
                break
              }(Dw = (7 & pw) << 18 | (63 & ww[++uw]) << 12 | (63 & ww[++uw]) << 6 | 63 & ww[++uw]) >= 65536 ? (Dw -= 65536, Fw += String.fromCharCode(55296 + (Dw >>> 10), 56320 + (1023 & Dw))) : Fw += String.fromCharCode(Dw)
            } else Fw += String.fromCharCode((15 & pw) << 12 | (63 & ww[++uw]) << 6 | 63 & ww[++uw]);
        else Fw += String.fromCharCode((31 & pw) << 6 | 63 & ww[++uw]);
        else Fw += String.fromCharCode(pw)
      }
      return Pw.offset += Uw, Fw
    }

    function KP(ww, Pw) {
      return tP(ww, Pw) << 24 >> 24
    }

    function tP(ww, Pw) {
      return ww[Pw.offset++]
    }

    function eP(ww, Pw) {
      return QP(ww, Pw) << 16 >> 16
    }

    function QP(ww, Pw) {
      return ww[Pw.offset++] | ww[Pw.offset++] << 8
    }

    function hP(ww, Pw) {
      return ww[Pw.offset++] | ww[Pw.offset++] << 8 | ww[Pw.offset++] << 16 | ww[Pw.offset++] << 24
    }

    function EP(ww, Pw) {
      return hP(ww, Pw) >>> 0
    }

    function ZP(ww, Pw) {
      return DP[0] = hP(ww, Pw), uP[0]
    }

    function gP(ww, Pw) {
      return DP[0] = hP(ww, Pw), DP[1] = hP(ww, Pw), jP[0]
    }

    function WP(ww, Pw) {
      const Uw = EP(ww, Pw);
      return hP(ww, Pw) * Math.pow(2, 32) + Uw
    }

    function nP(ww, Pw) {
      const Uw = EP(ww, Pw);
      return EP(ww, Pw) * Math.pow(2, 32) + Uw
    }
    const sP = {
        utf8Read: LP,
        int8: KP,
        uint8: tP,
        int16: eP,
        uint16: QP,
        int32: hP,
        uint32: EP,
        float32: ZP,
        float64: gP,
        int64: WP,
        uint64: nP,
        bigint64: function(ww, Pw) {
          return DP[0] = hP(ww, Pw), DP[1] = hP(ww, Pw), oP[0]
        },
        biguint64: function(ww, Pw) {
          return DP[0] = hP(ww, Pw), DP[1] = hP(ww, Pw), pP[0]
        },
        boolean: function(ww, Pw) {
          return tP(ww, Pw) > 0
        },
        string: function(ww, Pw) {
          const Uw = ww[Pw.offset++];
          let Fw;
          return Uw < 192 ? Fw = 31 & Uw : 217 === Uw ? Fw = tP(ww, Pw) : 218 === Uw ? Fw = QP(ww, Pw) : 219 === Uw && (Fw = EP(ww, Pw)), LP(ww, Pw, Fw)
        },
        number: function(ww, Pw) {
          const Uw = ww[Pw.offset++];
          return Uw < 128 ? Uw : 202 === Uw ? ZP(ww, Pw) : 203 === Uw ? gP(ww, Pw) : 204 === Uw ? tP(ww, Pw) : 205 === Uw ? QP(ww, Pw) : 206 === Uw ? EP(ww, Pw) : 207 === Uw ? nP(ww, Pw) : 208 === Uw ? KP(ww, Pw) : 209 === Uw ? eP(ww, Pw) : 210 === Uw ? hP(ww, Pw) : 211 === Uw ? WP(ww, Pw) : Uw > 223 ? -1 * (255 - Uw + 1) : void 0
        },
        stringCheck: function(ww, Pw) {
          const Uw = ww[Pw.offset];
          return Uw < 192 && Uw > 160 || 217 === Uw || 218 === Uw || 219 === Uw
        }
      },
      aP = {},
      AP = new Map;

    function lP(ww, Pw) {
      Pw.constructor && (Object.prototype.hasOwnProperty.call(Pw, "constructor") && null == Pw.constructor[Symbol.metadata] && uw(Pw.constructor), AP.set(Pw.constructor, ww), aP[ww] = Pw), Pw.encode && (UP[ww] = Pw.encode), Pw.decode && (sP[ww] = Pw.decode)
    }

    function dP(ww) {
      for (const Pw in ww) lP(Pw, ww[Pw]);
      return ww => aF(ww)
    }
    const HP = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function qP() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function MP(ww) {
      return ww._stream ??= qP()
    }

    function mP(ww, Pw, Uw) {
      0 === Pw.activeViews.size && MP(ww).broadcastPending.add(Uw)
    }

    function fP(ww, Pw, Uw, Fw) {
      const uw = ww._stream;
      if (void 0 === uw) return !0;
      let jw = !1;
      return uw.broadcastPending.delete(Fw) ? jw = !0 : uw.sentBroadcast.delete(Fw) && uw.broadcastDeletes.add(Fw), Pw.forEachActiveView((ww => {
        const Pw = uw.pendingByView.get(ww.id);
        if (Pw?.has(Fw)) return Pw.delete(Fw), void(jw = !0);
        const pw = uw.sentByView.get(ww.id);
        if (pw?.has(Fw)) {
          pw.delete(Fw);
          let Pw = ww.changes.get(Uw);
          void 0 === Pw && (Pw = new Map, ww.changes.set(Uw, Pw)), Pw.set(Fw, Dw.DELETE)
        }
      })), jw
    }

    function BP(ww, Pw) {
      const Uw = ww._stream?.pendingByView;
      if (void 0 === Uw) return !1;
      for (const [Fw, Dw] of Uw)
        if (Dw.size > 0 && void 0 !== Pw.activeViews.get(Fw)?.deref()) return !0;
      return !1
    }

    function zP(ww) {
      const Pw = ww._stream;
      return void 0 !== Pw && (Pw.broadcastPending.size > 0 || Pw.broadcastDeletes.size > 0)
    }

    function YP(ww, Pw, Uw) {
      const Fw = MP(ww);
      let Dw = Fw.pendingByView.get(Pw);
      void 0 === Dw && (Dw = new Set, Fw.pendingByView.set(Pw, Dw)), Dw.add(Uw)
    }

    function SP(ww, Pw) {
      const Uw = ww._stream;
      void 0 !== Uw && (Uw.pendingByView.delete(Pw), Uw.sentByView.delete(Pw), Uw.priorityByView?.delete(Pw))
    }
    const iP = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function kP(ww) {
      if (null == ww || "object" !== typeof ww) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: Pw,
        max: Uw
      } = ww;
      if ("number" !== typeof Pw || "number" !== typeof Uw || !(Uw > Pw) || !Number.isFinite(Pw) || !Number.isFinite(Uw)) throw new Error(`t.quantized(): require finite min < max (got min=${Pw}, max=${Uw}).`);
      const Fw = ww.bits ?? 16;
      if (8 !== Fw && 16 !== Fw && 32 !== Fw) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${Fw}).`);
      const Dw = ww.mode ?? "clamp";
      if ("clamp" !== Dw && "wrap" !== Dw) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(Dw)}).`);
      const uw = "wrap" === Dw,
        jw = Math.pow(2, Fw);
      return {
        min: Pw,
        max: Uw,
        bits: Fw,
        wrap: uw,
        wire: iP[Fw],
        range: Uw - Pw,
        span: uw ? jw : Pw === -Uw ? jw - 2 : jw - 1
      }
    }

    function xP(ww) {
      return null !== ww && "object" === typeof ww && void 0 !== ww.quantized
    }

    function GP(ww, Pw) {
      if (ww.wrap) {
        if (!Number.isFinite(Pw)) return 0;
        const Uw = ww.range;
        let Fw = (Pw - ww.min) % Uw;
        Fw < 0 && (Fw += Uw);
        const Dw = ww.span;
        return Math.floor(Fw / Uw * Dw + .5) % Dw
      }
      if (Pw !== Pw) return 0;
      const Uw = Pw < ww.min ? ww.min : Pw > ww.max ? ww.max : Pw;
      return Math.floor((Uw - ww.min) / ww.range * ww.span + .5)
    }

    function vP(ww, Pw) {
      return ww.min + Pw / ww.span * ww.range
    }

    function CP(ww) {
      const Pw = UP[ww.wire];
      return (Uw, Fw, Dw) => Pw(Uw, GP(ww, Fw), Dw)
    }
    class yP {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(ww) {
        const Pw = Object.getPrototypeOf(ww);
        if (Pw !== fF) {
          let Uw = yP.inheritedTypes.get(Pw);
          Uw || (Uw = new Set, yP.inheritedTypes.set(Pw, Uw)), Uw.add(ww)
        }
      }
      static cache(ww) {
        let Pw = yP.cachedContexts.get(ww);
        return Pw || (Pw = new yP(ww), yP.cachedContexts.set(ww, Pw)), Pw
      }
      constructor(ww) {
        ww && this.discoverTypes(ww)
      }
      has(ww) {
        return this.schemas.has(ww)
      }
      get(ww) {
        return this.types[ww]
      }
      add(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(ww) && (this.types[Pw] = ww, null == ww[Symbol.metadata] && rP.initialize(ww), this.schemas.set(ww, Pw), !0)
      }
      getTypeId(ww) {
        return this.schemas.get(ww)
      }
      discoverTypes(ww) {
        if (!this.add(ww)) return;
        yP.inheritedTypes.get(ww)?.forEach((ww => {
          this.discoverTypes(ww)
        }));
        let Pw = ww;
        for (;
          (Pw = Object.getPrototypeOf(Pw)) && Pw !== fF && Pw !== Function.prototype;) this.discoverTypes(Pw);
        const Uw = ww[Symbol.metadata];
        (Uw[mw] || Uw[iw]) && (this.hasFilters = !0);
        for (const Fw in Uw) {
          const ww = Uw[Fw].type;
          if ("string" !== typeof ww && !xP(ww))
            if ("function" === typeof ww) this.discoverTypes(ww);
            else {
              const Pw = Object.values(ww)[0];
              if ("string" === typeof Pw) continue;
              this.discoverTypes(Pw)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function RP(ww) {
      const Pw = cP(ww);
      return Pw ? {
        complexTypeKlass: aP[Pw],
        childType: ww[Pw]
      } : {
        complexTypeKlass: !1,
        childType: ww
      }
    }

    function OP(ww, Pw) {
      const Uw = TP(ww),
        Fw = cP(Uw),
        Dw = Fw && cP(Uw[Fw]);
      if (Dw) throw new Error(`${Pw?`${Pw}: `:""}@colyseus/schema: nested collections are not supported ("${Fw}" of "${Dw}"). Collections can only hold primitive types or Schema classes, wrap the inner ${Dw} in a Schema class.`);
      return Uw
    }

    function cP(ww) {
      return "object" === typeof ww && null !== ww ? Object.keys(ww).find((ww => void 0 !== aP[ww])) : void 0
    }

    function TP(ww) {
      if ("object" !== typeof ww || null === ww) return ww;
      if (Array.isArray(ww)) return {
        array: TP(ww[0])
      };
      const Pw = function(ww) {
        const Pw = Object.keys(ww),
          Uw = Pw.filter((ww => /\d+/.test(ww)));
        if (Uw.length > 0 && Uw.length === Pw.length / 2 && ww[ww[Uw[0]]] == Uw[0]) return "number";
        if (Pw.length > 0 && Pw.every((Pw => ww[Pw] === Pw))) return "string"
      }(ww);
      if (Pw) return Pw;
      if (xP(ww)) return "string" === typeof ww.quantized.wire ? ww : {
        quantized: kP(ww.quantized)
      };
      if (void 0 !== ww.type) return TP(ww.type);
      const Uw = cP(ww);
      return Uw && (ww[Uw] = TP(ww[Uw])), ww
    }
    const JP = [Mw, Bw, zw, Yw, Sw, iw, Hw];

    function VP(ww, Pw, Uw) {
      ww[Pw] || Object.defineProperty(ww, Pw, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), ww[Pw].push(Uw)
    }
    const rP = {
        addField(ww, Pw, Uw, Fw, Dw) {
          if (Pw >= 63) throw new Error(`Can't define field '${Uw}'.\nSchema instances may only have up to 63 fields.`);
          ww[Pw] = Object.assign(ww[Pw] || {}, {
            type: Fw,
            index: Pw,
            name: Uw
          }), Object.defineProperty(ww, lw, {
            value: ww[lw] || {},
            enumerable: !1,
            configurable: !0
          }), ww[lw][Uw] = Dw || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(ww, qw, {
            value: Pw,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(ww, Uw, {
            value: Pw,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof ww[Pw].type || xP(ww[Pw].type) || (void 0 === ww[Mw] && Object.defineProperty(ww, Mw, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), ww[Mw].push(Pw));
          const uw = ww[Pw].type;
          if (uw && "object" === typeof uw && void 0 !== uw.stream) {
            if (void 0 !== uw.array) throw new Error(HP);
            ww[Pw].stream = !0, ww[iw] || Object.defineProperty(ww, iw, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), ww[iw].includes(Pw) || ww[iw].push(Pw);
            const Dw = Fw?.priority;
            "function" === typeof Dw && rP.setStreamPriority(ww, Uw, Dw)
          }
        },
        setTag(ww, Pw, Uw) {
          const Fw = ww[Pw];
          if (ww[Fw].tag = Uw, ww[mw] || (Object.defineProperty(ww, mw, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(ww, fw, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), ww[mw].push(Fw), Uw < 0) ww[fw][Uw] || (ww[fw][Uw] = []), ww[fw][Uw].push(Fw);
          else
            for (let Dw = Uw; Dw > 0; Dw &= Dw - 1) {
              const Pw = Dw & -Dw;
              ww[fw][Pw] || (ww[fw][Pw] = []), ww[fw][Pw].push(Fw)
            }
        },
        setUnreliable(ww, Pw) {
          const Uw = ww[Pw];
          if ("string" !== typeof ww[Uw].type) throw new Error(`@unreliable cannot be applied to ref-type field "${Pw}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          ww[Uw].unreliable = !0, ww[Bw] || Object.defineProperty(ww, Bw, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ww[Bw].push(Uw)
        },
        setPatchOnly(ww, Pw) {
          const Uw = ww[Pw];
          if (ww[Uw].fullStateOnly) throw new Error(`field "${Pw}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          ww[Uw].patchOnly = !0, VP(ww, zw, Uw), VP(ww, Yw, Uw)
        },
        setDeprecated(ww, Pw) {
          const Uw = ww[Pw];
          ww[Uw].deprecated = !0, VP(ww, Yw, Uw), Object.defineProperty(ww, Uw, {
            value: ww[Uw],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(ww, Pw) {
          const Uw = ww[Pw];
          if (ww[Uw].patchOnly) throw new Error(`field "${Pw}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          ww[Uw].fullStateOnly = !0, VP(ww, Sw, Uw)
        },
        setStream(ww, Pw) {
          const Uw = ww[Pw];
          ww[Uw].stream = !0, ww[iw] || Object.defineProperty(ww, iw, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ww[iw].push(Uw)
        },
        setStreamPriority(ww, Pw, Uw) {
          const Fw = ww[Pw];
          ww[kw] || Object.defineProperty(ww, kw, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), ww[kw][Fw] = Uw
        },
        getStreamPriority: (ww, Pw) => ww?.[kw]?.[Pw],
        defineField(ww, Pw, Uw, Fw, Dw) {
          const uw = OP(Dw, `${ww.name}.${Fw}`),
            {
              complexTypeKlass: jw,
              childType: pw
            } = RP(uw);
          rP.addField(Pw, Uw, Fw, uw, lF(Fw, Uw, pw, jw)), Pw[lw][Fw] && Object.defineProperty(ww.prototype, Fw, Pw[lw][Fw]), ("string" === typeof uw || xP(uw)) && (Pw[Hw] || Object.defineProperty(Pw, Hw, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), Pw[Hw][Uw] = "string" === typeof uw ? UP[uw] : CP(uw.quantized))
        },
        setFields(ww, Pw) {
          const Uw = ww.prototype.constructor;
          yP.register(Uw);
          const Fw = Object.getPrototypeOf(Uw),
            Dw = Fw && Fw[Symbol.metadata],
            uw = rP.initialize(Uw);
          Uw[ow] || (Uw[ow] = fF[ow]), Uw[Lw] || (Uw[Lw] = fF[Lw]), Uw[Kw] || (Uw[Kw] = fF[Kw]), Uw.prototype.toJSON || (Uw.prototype.toJSON = fF.prototype.toJSON);
          let jw = uw[qw] ?? (Dw && Dw[qw]) ?? -1;
          jw++, uw[Hw] || Object.defineProperty(uw, Hw, {
            value: Dw?.[Hw] ? [...Dw[Hw]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const pw in Pw) {
            if (void 0 !== uw[pw]) throw new Error(`@colyseus/schema: Duplicate '${pw}' definition on '${Uw.name||"(anonymous)"}'.`);
            rP.defineField(Uw, uw, jw, pw, Pw[pw]), jw++
          }
          return ww
        },
        isDeprecated: (ww, Pw) => !0 === ww[Pw].deprecated,
        initialize(ww) {
          const Pw = Object.getPrototypeOf(ww),
            Uw = Pw[Symbol.metadata];
          let Fw = ww[Symbol.metadata] ?? Object.create(null);
          if (Pw !== fF && Fw === Uw && (Fw = Object.create(null), Uw)) {
            Object.setPrototypeOf(Fw, Uw), Object.defineProperty(Fw, qw, {
              value: Uw[qw],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== Uw[mw] && (Object.defineProperty(Fw, mw, {
              value: [...Uw[mw]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(Fw, fw, {
              value: {
                ...Uw[fw]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const ww of JP) {
              const Pw = Uw[ww];
              void 0 !== Pw && Object.defineProperty(Fw, ww, {
                value: [...Pw],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(Fw, lw, {
              value: {
                ...Uw[lw]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(ww, Symbol.metadata, {
            value: Fw,
            writable: !1,
            configurable: !0
          }), Fw
        },
        isValidInstance: ww => ww.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(ww.constructor[Symbol.metadata], qw),
        getFields(ww) {
          const Pw = ww[Symbol.metadata],
            Uw = {};
          for (let Fw = 0; Fw <= Pw[qw]; Fw++) Uw[Pw[Fw].name] = Pw[Fw].type;
          return Uw
        },
        hasViewTagAtIndex: (ww, Pw) => ww?.[mw]?.includes(Pw),
        hasUnreliableAtIndex: (ww, Pw) => ww?.[Bw]?.includes(Pw),
        hasPatchOnlyAtIndex: (ww, Pw) => ww?.[zw]?.includes(Pw),
        hasFullStateOnlyAtIndex: (ww, Pw) => ww?.[Sw]?.includes(Pw),
        hasStreamAtIndex: (ww, Pw) => ww?.[iw]?.includes(Pw)
      },
      IP = (ww, Pw, Uw) => ww(Pw, Uw);
    class XP {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(ww) {
        this.ops = new Uint8Array(Math.max(ww + 1, 1))
      }
      record(ww, Pw) {
        const Uw = this.ops[ww];
        0 === Uw ? this.ops[ww] = Pw : (Uw === Dw.DELETE || Uw === Dw.ADD && Pw === Dw.DELETE_AND_ADD) && (this.ops[ww] = Dw.DELETE_AND_ADD), ww < 32 ? this.dirtyLow |= 1 << ww : this.dirtyHigh |= 1 << ww - 32
      }
      recordDelete(ww, Pw) {
        this.ops[ww] = Pw, ww < 32 ? this.dirtyLow |= 1 << ww : this.dirtyHigh |= 1 << ww - 32
      }
      recordRaw(ww, Pw) {
        this.record(ww, Pw)
      }
      operationAt(ww) {
        const Pw = this.ops[ww];
        return 0 === Pw ? void 0 : Pw
      }
      setOperationAt(ww, Pw) {
        this.ops[ww] = Pw
      }
      forEach(ww) {
        this.forEachWithCtx(ww, IP)
      }
      forEachWithCtx(ww, Pw) {
        let Uw = this.dirtyLow,
          Fw = this.dirtyHigh;
        const Dw = this.ops;
        for (; 0 !== Uw;) {
          const Fw = Uw & -Uw,
            uw = 31 - Math.clz32(Fw);
          Uw ^= Fw, Pw(ww, uw, Dw[uw])
        }
        for (; 0 !== Fw;) {
          const Uw = Fw & -Fw,
            uw = 31 - Math.clz32(Uw) + 32;
          Fw ^= Uw, Pw(ww, uw, Dw[uw])
        }
      }
      size() {
        return bP(this.dirtyLow) + bP(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class NP {
      uG = new Map;
      pureOps = [];
      record(ww, Pw) {
        const Uw = this.uG.get(ww);
        void 0 === Uw ? this.uG.set(ww, Pw) : (Uw === Dw.DELETE || Uw === Dw.ADD && Pw === Dw.DELETE_AND_ADD) && this.uG.set(ww, Dw.DELETE_AND_ADD)
      }
      recordDelete(ww, Pw) {
        this.uG.set(ww, Pw)
      }
      recordRaw(ww, Pw) {
        this.uG.set(ww, Pw)
      }
      recordPure(ww) {
        this.pureOps.push([this.uG.size, ww])
      }
      operationAt(ww) {
        return this.uG.get(ww)
      }
      setOperationAt(ww, Pw) {
        this.uG.has(ww) && this.uG.set(ww, Pw)
      }
      forEach(ww) {
        this.forEachWithCtx(ww, IP)
      }
      forEachWithCtx(ww, Pw) {
        const Uw = this.pureOps;
        if (Uw.length > 0) {
          let Fw = 0,
            Dw = 0;
          for (const [uw, jw] of this.uG) {
            for (; Fw < Uw.length && Uw[Fw][0] <= Dw;) {
              const Dw = Uw[Fw++][1];
              Pw(ww, -Dw, Dw)
            }
            Pw(ww, uw, jw), Dw++
          }
          for (; Fw < Uw.length;) {
            const Dw = Uw[Fw++][1];
            Pw(ww, -Dw, Dw)
          }
        } else
          for (const [Fw, Dw] of this.uG) Pw(ww, Fw, Dw)
      }
      size() {
        return this.uG.size + this.pureOps.length
      }
      has() {
        return this.uG.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.uG.clear(), this.pureOps.length = 0
      }
      shift(ww) {
        const Pw = new Map;
        for (const [Uw, Fw] of this.uG) Pw.set(Uw + ww, Fw);
        this.uG = Pw
      }
    }

    function bP(ww) {
      return 16843009 * ((ww = (858993459 & (ww -= ww >>> 1 & 1431655765)) + (ww >>> 2 & 858993459)) + (ww >>> 4) & 252645135) >>> 24
    }

    function wU(ww) {
      if (void 0 === ww) return 0;
      let Pw = 0;
      for (let Uw = 0, Fw = ww.length; Uw < Fw; Uw++) {
        const Fw = ww[Uw];
        Fw < 32 && (Pw |= 1 << Fw)
      }
      return Pw
    }

    function PU(ww) {
      const Pw = ww.constructor;
      if (Object.prototype.hasOwnProperty.call(Pw, dw)) return Pw[dw];
      const Uw = Pw[Symbol.metadata],
        Fw = rP.isValidInstance(ww),
        Dw = (Uw?.[mw]?.length ?? 0) > 0,
        uw = function(ww) {
          const Pw = [],
            Uw = [],
            Fw = [],
            Dw = [],
            uw = ww?.[qw];
          if (void 0 === uw) return {
            names: Pw,
            types: Uw,
            tags: Fw,
            encoders: Dw
          };
          const jw = ww[Hw];
          for (let pw = 0; pw <= uw; pw++) {
            const uw = ww[pw];
            void 0 !== uw ? (Pw[pw] = uw.name, Uw[pw] = uw.type, Fw[pw] = uw.tag, Dw[pw] = jw?.[pw]) : (Pw[pw] = void 0, Uw[pw] = void 0, Fw[pw] = void 0, Dw[pw] = void 0)
          }
          return {
            names: Pw,
            types: Uw,
            tags: Fw,
            encoders: Dw
          }
        }(Uw),
        jw = Fw && !Dw ? void 0 : Pw[tw],
        pw = {
          encoder: Pw[Lw],
          filter: jw,
          metadata: Uw,
          isSchema: Fw,
          filterBitmask: Fw ? wU(Uw?.[mw]) : 0,
          hasAnyFullStateOnly: (Uw?.[Sw]?.length ?? 0) > 0,
          hasAnyUnreliable: (Uw?.[Bw]?.length ?? 0) > 0,
          hasAnyStream: (Uw?.[iw]?.length ?? 0) > 0,
          hasAnyView: Dw,
          fullStateOnlyBitmask: wU(Uw?.[Sw]),
          unreliableBitmask: wU(Uw?.[Bw]),
          streamBitmask: wU(Uw?.[iw]),
          names: uw.names,
          types: uw.types,
          tags: uw.tags,
          encoders: uw.encoders
        };
      return Object.defineProperty(Pw, dw, {
        value: pw,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), pw
    }

    function UU(ww, Pw) {
      if (void 0 !== ww.parentRef && Pw(ww.parentRef, ww._parentIndex)) return !0;
      for (let Uw = ww.extraParents; void 0 !== Uw; Uw = Uw.next)
        if (Pw(Uw.ref, Uw.index)) return !0;
      return !1
    }
    const FU = (ww, Pw) => {
        ww.isFieldUnreliable(Pw) ? ww.ensureUnreliableRecorder().record(Pw, Dw.ADD) : ww.record(Pw, Dw.ADD)
      },
      DU = (ww, Pw) => ww(Pw);

    function uU(ww, Pw, Uw) {
      const Fw = ww.refTarget;
      if (void 0 !== Fw[Zw]) {
        if (ww.isPatchOnly) return;
        if (Array.isArray(Fw.items)) {
          const ww = Fw.items;
          for (let Fw = 0, Dw = ww.length; Fw < Dw; Fw++) void 0 !== ww[Fw] && Uw(Pw, Fw)
        } else if (void 0 !== Fw.journal)
          for (const [ww, Dw] of Fw.journal.keyByIndex) Fw.$items.has(Dw) && Uw(Pw, ww);
        else if (void 0 !== Fw.$items)
          for (const ww of Fw.$items.keys()) Uw(Pw, ww)
      } else {
        const Dw = ww.metadata;
        if (!Dw) return;
        const uw = Dw[qw] ?? -1,
          jw = Dw[Yw],
          pw = ww.encDescriptor.names;
        for (let ww = 0; ww <= uw; ww++) {
          const Dw = pw[ww];
          if (void 0 === Dw) continue;
          if (jw && jw.includes(ww)) continue;
          const uw = Fw[Dw];
          void 0 !== uw && null !== uw && Uw(Pw, ww)
        }
      }
    }

    function jU(ww, Pw, Uw, Fw) {
      ! function(ww, Pw, Uw) {
        if (!Pw) return;
        const Fw = Pw[Ew],
          Dw = !Fw._isSchema;
        let uw;
        Dw ? (Pw = Fw.parent, Uw = Fw.parentIndex, uw = Pw?.[Ew].metadata) : uw = Fw.metadata;
        const jw = (uw?.[zw]?.includes(Uw) ? HU : 0) | (uw?.[Sw]?.includes(Uw) ? qU : 0),
          pw = Fw.flags & fU | jw,
          ow = ww.flags;
        ww.flags = ow | pw;
        pw & ~ow & qU && (ww.reset(), ww.unreliableRecorder?.reset());
        const Lw = ww.root?.types;
        if (!Lw?.hasFilters) return;
        const Kw = uw?.[mw]?.includes(Uw) ?? !1,
          tw = uw?.[iw]?.includes(Uw) ?? !1,
          ew = Fw.isFiltered || Kw || tw;
        if (ww.isFiltered = ew, tw && !Dw) {
          ww.isStreamCollection = !0;
          const Pw = MP(ww.ref);
          if (void 0 === Pw.priority) {
            const ww = rP.getStreamPriority(uw, Uw);
            void 0 !== ww && (Pw.priority = ww)
          }
          ww.root?.registerStream(ww.ref)
        }
        if (ew) {
          const Pw = oU(ww);
          ww.isVisibilitySharedWithParent = Fw.isFiltered && Pw && !tw && (!Kw || Dw && uw[Uw].tag !== EF)
        }
      }(ww, Pw, Uw), ww.isFullStateOnly || (ww.has() && ww.root?.enqueueChangeTree(ww), ww.unreliableRecorder?.has() && ww.root?.enqueueUnreliable(ww), ww.has() || ww.unreliableRecorder?.has() || ww.root?.enqueueChangeTree(ww))
    }

    function pU(ww) {
      const Pw = ww.pendingFilterRefresh;
      for (let Uw = 0; Uw < Pw.length; Uw++) {
        const ww = Pw[Uw];
        0 !== (ww.flags & mU) && LU(ww)
      }
      Pw.length = 0
    }

    function oU(ww) {
      return ww._isSchema || "string" !== typeof ww.refTarget[Zw]
    }

    function LU(ww) {
      ww.flags &= ~mU;
      const Pw = ww.root;
      if (void 0 === Pw || void 0 === ww.parentRef) return;
      const Uw = oU(ww);
      let Fw = hU(ww, ww.parentRef, ww._parentIndex, Uw);
      for (let uw = ww.extraParents; void 0 !== uw && Fw !== QU; uw = uw.next) Fw |= hU(ww, uw.ref, uw.index, Uw);
      if (0 === Fw) return;
      ww.isVisibilitySharedWithParent = 0 !== (Fw & eU);
      const Dw = 0 === (Fw & tU);
      Dw !== ww.isFiltered && (ww.isFiltered = Dw, Dw || ww.isFullStateOnly || (ww.forEachLiveWithCtx(ww, FU), ww.has() && Pw.enqueueChangeTree(ww), ww.unreliableRecorder?.has() && Pw.enqueueUnreliable(ww)), ww.forEachChildWithCtx(ww, EU))
    }
    const KU = 1,
      tU = 2,
      eU = 4,
      QU = KU | tU | eU;

    function hU(ww, Pw, Uw, Fw) {
      const Dw = Pw[Ew];
      if (Dw.root !== ww.root || ! function(ww, Pw, Uw) {
          const Fw = Pw.refTarget;
          if (Pw.isArray) {
            const Pw = Fw.items,
              Dw = Pw[Uw];
            if (void 0 !== Dw && Dw[Ew] === ww) return !0;
            for (let Uw = 0, Fw = Pw.length; Uw < Fw; Uw++) {
              const Fw = Pw[Uw];
              if (void 0 !== Fw && Fw[Ew] === ww) return !0
            }
            return !1
          }
          const Dw = Pw.getValue(Uw);
          return void 0 !== Dw && Dw[Ew] === ww
        }(ww, Dw, Uw)) return 0;
      Dw.flags & mU && LU(Dw);
      let uw = KU;
      if (Dw._isSchema) {
        void 0 !== Dw.encDescriptor.tags[Uw] || Dw.isFieldStream(Uw) || (Dw.isFiltered ? Fw && (uw |= eU) : uw |= tU)
      } else if (Dw.isFiltered) {
        if (Fw && !Dw.isStreamCollection) {
          const ww = Dw.parent?.[Ew];
          (ww?._isSchema ? ww.encDescriptor.tags[Dw.parentIndex] : void 0) !== EF && (uw |= eU)
        }
      } else uw |= tU;
      return uw
    }
    const EU = (ww, Pw, Uw) => {
      LU(Pw)
    };

    function ZU(ww, Pw, Uw, Fw) {
      if (ww.addParent(Pw, Fw), !Uw) return;
      const Dw = Uw.add(ww);
      Uw !== ww.root && (ww.root = Uw, jU(ww, Pw, Fw));
      const uw = Pw?.[Ew];
      if (void 0 !== uw && void 0 !== uw.subscribedViews && void 0 !== Pw[Zw] && function(ww, Pw, Uw, Fw) {
          const Dw = ww.subscribedViews;
          if (void 0 === Dw) return;
          const uw = ww.isStreamCollection,
            jw = uw ? ww.ref : void 0,
            pw = uw ? void 0 : Uw[Ew];
          for (let ow = 0, Lw = Dw.length; ow < Lw; ow++) {
            let ww = Dw[ow];
            for (; 0 !== ww;) {
              const Uw = ww & -ww;
              ww ^= Uw;
              const Lw = 32 * ow + (31 - Math.clz32(Uw)),
                Kw = Fw.activeViews.get(Lw),
                tw = Kw?.deref();
              void 0 !== tw ? uw ? YP(jw, Lw, Pw) : void 0 !== pw && tw.markVisible(pw) : Dw[ow] &= ~Uw
            }
          }
        }(uw, Fw, ww.ref, Uw), Dw) {
        let Pw = sU[aU];
        void 0 === Pw && (Pw = {
          parentRef: void 0,
          root: void 0
        }, sU[aU] = Pw), Pw.parentRef = ww.ref, Pw.root = Uw, aU++, WU(ww, Pw, AU), aU--
      }
    }

    function gU(ww, Pw, Uw) {
      ww(Pw, Uw)
    }

    function WU(ww, Pw, Uw) {
      const Fw = ww.refTarget;
      if (Fw[Zw]) {
        if ("string" !== typeof Fw[Zw]) {
          const ww = Fw.items;
          if (void 0 !== ww)
            for (let Fw = 0, Dw = ww.length; Fw < Dw; Fw++) {
              const Dw = ww[Fw];
              Dw && Uw(Pw, Dw[Ew], Fw)
            } else {
              const ww = Fw.$items,
                Dw = Fw._collectionIndexes;
              for (const Fw of ww.keys()) {
                const uw = ww.get(Fw);
                uw && Uw(Pw, uw[Ew], Dw?.[Fw] ?? Fw)
              }
            }
        }
      } else {
        const Dw = ww.metadata,
          uw = Dw?.[Mw];
        if (!uw) return;
        const jw = ww.encDescriptor.names;
        for (let ww = 0, pw = uw.length; ww < pw; ww++) {
          const Dw = uw[ww],
            pw = Fw[jw[Dw]];
          pw && Uw(Pw, pw[Ew], Dw)
        }
      }
    }

    function nU(ww, Pw, Uw) {
      Pw.root !== ww ? Pw.setRoot(ww) : ww.add(Pw)
    }
    const sU = [];
    let aU = 0;

    function AU(ww, Pw, Uw) {
      if (Pw.root === ww.root) return ww.root.add(Pw), void ww.root.moveNextToParent(Pw);
      Pw.setParent(ww.parentRef, ww.root, Uw)
    }

    function lU(ww, Pw, Uw) {
      const Fw = (3 & Uw) << 3;
      return Uw < 4 ? ww >>> Fw & 255 : Pw >>> Fw & 255
    }
    const dU = (ww, Pw, Uw) => ww(Pw, Uw);
    const HU = 16,
      qU = 32,
      MU = 128,
      mU = 256,
      fU = HU | qU;
    class BU {
      ref;
      refTarget;
      get isArray() {
        return this.refTarget !== this.ref
      }
      metadata;
      encDescriptor;
      root;
      parentRef;
      _parentIndex;
      extraParents;
      flags = 4;
      refCount = 0;
      _fullSyncGen = 0;
      _isSchema = !1;
      dirtyLow = 0;
      dirtyHigh = 0;
      opsLow = 0;
      opsHigh = 0;
      ops;
      collDirty;
      collPureOps;
      unreliableRecorder;
      paused = !1;
      changesNode;
      unreliableChangesNode;
      visibleViews;
      tagViews;
      subscribedViews;
      get isFiltered() {
        return 0 !== (1 & this.flags)
      }
      set isFiltered(ww) {
        this.flags = ww ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(ww) {
        this.flags = ww ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(ww) {
        this.flags = ww ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(ww) {
        this.flags = ww ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & HU)
      }
      set isPatchOnly(ww) {
        this.flags = ww ? this.flags | HU : this.flags & ~HU
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & qU)
      }
      set isFullStateOnly(ww) {
        this.flags = ww ? this.flags | qU : this.flags & ~qU
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(ww) {
        this.flags = ww ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & MU)
      }
      set needsRestage(ww) {
        this.flags = ww ? this.flags | MU : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new XP(this.metadata?.[qw] ?? 0) : new NP), this.unreliableRecorder
      }
      isFieldUnreliable(ww) {
        const Pw = this.encDescriptor;
        return !!Pw.hasAnyUnreliable && (ww < 32 ? 0 !== (Pw.unreliableBitmask & 1 << ww) : rP.hasUnreliableAtIndex(this.metadata, ww))
      }
      isFieldFullStateOnly(ww) {
        if (this.isFullStateOnly) return !0;
        const Pw = this.encDescriptor;
        return !!Pw.hasAnyFullStateOnly && (ww < 32 ? 0 !== (Pw.fullStateOnlyBitmask & 1 << ww) : rP.hasFullStateOnlyAtIndex(this.metadata, ww))
      }
      isFieldStream(ww) {
        const Pw = this.encDescriptor;
        return !!Pw.hasAnyStream && (ww < 32 ? 0 !== (Pw.streamBitmask & 1 << ww) : rP.hasStreamAtIndex(this.metadata, ww))
      }
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww;
        this.ref = ww, this.refTarget = Pw;
        const Uw = PU(ww);
        this.encDescriptor = Uw, this.metadata = Uw.metadata;
        const Fw = Uw.isSchema;
        if (this._isSchema = Fw, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, Fw) {
          const ww = this.metadata?.[qw] ?? 0;
          ww > 7 && (this.ops = new Uint8Array(ww + 1))
        } else this.collDirty = new Map
      }
      _opAt(ww) {
        const Pw = this.ops;
        if (void 0 !== Pw) return Pw[ww];
        const Uw = (3 & ww) << 3;
        return ww < 4 ? this.opsLow >>> Uw & 255 : this.opsHigh >>> Uw & 255
      }
      _opPut(ww, Pw) {
        const Uw = this.ops;
        if (void 0 !== Uw) return void(Uw[ww] = Pw);
        const Fw = (3 & ww) << 3,
          Dw = ~(255 << Fw);
        ww < 4 ? this.opsLow = this.opsLow & Dw | Pw << Fw : this.opsHigh = this.opsHigh & Dw | Pw << Fw
      }
      _markDirty(ww) {
        ww < 32 ? this.dirtyLow |= 1 << ww : this.dirtyHigh |= 1 << ww - 32
      }
      record(ww, Pw) {
        if (this._isSchema) {
          const Uw = this._opAt(ww);
          0 === Uw ? this._opPut(ww, Pw) : (Uw === Dw.DELETE || Uw === Dw.ADD && Pw === Dw.DELETE_AND_ADD) && this._opPut(ww, Dw.DELETE_AND_ADD), this._markDirty(ww)
        } else {
          const Uw = this.collDirty,
            Fw = Uw.get(ww);
          let uw;
          uw = void 0 === Fw ? Pw : Fw === Dw.DELETE || Fw === Dw.ADD && Pw === Dw.DELETE_AND_ADD ? Dw.DELETE_AND_ADD : Fw, Uw.set(ww, uw)
        }
      }
      recordDelete(ww, Pw) {
        this._isSchema ? (this._opPut(ww, Pw), this._markDirty(ww)) : this.collDirty.set(ww, Pw)
      }
      recordRaw(ww, Pw) {
        this._isSchema ? (this._opPut(ww, Pw), this._markDirty(ww)) : this.collDirty.set(ww, Pw)
      }
      recordPure(ww) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, ww])
      }
      operationAt(ww) {
        if (this._isSchema) {
          const Pw = this._opAt(ww);
          return 0 === Pw ? void 0 : Pw
        }
        return this.collDirty.get(ww)
      }
      setOperationAt(ww, Pw) {
        if (this._isSchema) this._opPut(ww, Pw);
        else {
          const Uw = this.collDirty;
          Uw.has(ww) && Uw.set(ww, Pw)
        }
      }
      forEach(ww) {
        this.forEachWithCtx(ww, dU)
      }
      forEachWithCtx(ww, Pw) {
        if (this._isSchema) {
          let Uw = this.dirtyLow,
            Fw = this.dirtyHigh;
          const Dw = this.ops;
          if (void 0 !== Dw) {
            for (; 0 !== Uw;) {
              const Fw = Uw & -Uw,
                uw = 31 - Math.clz32(Fw);
              Uw ^= Fw, Pw(ww, uw, Dw[uw])
            }
            for (; 0 !== Fw;) {
              const Uw = Fw & -Fw,
                uw = 31 - Math.clz32(Uw) + 32;
              Fw ^= Uw, Pw(ww, uw, Dw[uw])
            }
          } else {
            const Fw = this.opsLow,
              Dw = this.opsHigh;
            for (; 0 !== Uw;) {
              const uw = Uw & -Uw,
                jw = 31 - Math.clz32(uw);
              Uw ^= uw, Pw(ww, jw, lU(Fw, Dw, jw))
            }
          }
          return
        }
        const Uw = this.collDirty,
          Fw = this.collPureOps;
        if (void 0 !== Fw && Fw.length > 0) {
          let Dw = 0,
            uw = 0;
          for (const [jw, pw] of Uw) {
            for (; Dw < Fw.length && Fw[Dw][0] <= uw;) {
              const Uw = Fw[Dw++][1];
              Pw(ww, -Uw, Uw)
            }
            Pw(ww, jw, pw), uw++
          }
          for (; Dw < Fw.length;) {
            const Uw = Fw[Dw++][1];
            Pw(ww, -Uw, Uw)
          }
        } else
          for (const [Dw, uw] of Uw) Pw(ww, Dw, uw)
      }
      size() {
        return this._isSchema ? bP(this.dirtyLow) + bP(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
      }
      has() {
        return this._isSchema ? 0 !== (this.dirtyLow | this.dirtyHigh) : this.collDirty.size > 0 || void 0 !== this.collPureOps && this.collPureOps.length > 0
      }
      reset() {
        if (this._isSchema) return this.dirtyLow = 0, this.dirtyHigh = 0, void(void 0 !== this.ops ? this.ops.fill(0) : (this.opsLow = 0, this.opsHigh = 0));
        this.collDirty.clear(), void 0 !== this.collPureOps && (this.collPureOps.length = 0), this.flags &= -513
      }
      recycle() {
        if (void 0 !== this.root) throw new Error(`@colyseus/schema: cannot recycle an attached ChangeTree (${this.ref?.constructor?.name}). Remove the instance from its parent collection before releasing it to a pool.`);
        this.reset(), this.unreliableRecorder?.reset(), this.flags = 132, this._fullSyncGen = 0, this.parentRef = void 0, this._parentIndex = void 0, this.extraParents = void 0, this.changesNode = void 0, this.unreliableChangesNode = void 0, this.paused = !1, this.visibleViews = void 0, this.tagViews = void 0, this.subscribedViews = void 0
      }
      insertAt(ww, Pw) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const Uw = this.collDirty,
          Fw = new Map,
          uw = !this.paused && !this.isFullStateOnly;
        if (ww > 0)
          for (const [Dw, jw] of Uw) Dw < ww && Fw.set(Dw, jw);
        if (uw)
          for (let jw = 0; jw < Pw; jw++) Fw.set(ww + jw, Dw.ADD);
        for (const [Dw, jw] of Uw) Dw >= ww && Fw.set(Dw + Pw, jw);
        this.collDirty = Fw, uw && this.root?.enqueueChangeTree(this)
      }
      removeAt(ww, Pw) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const Uw = this.collDirty,
          Fw = ww + Pw;
        let Dw = !1;
        for (const jw of Uw.keys())
          if (jw >= Fw) {
            Dw = !0;
            break
          } if (!Dw) {
          for (let Pw = ww; Pw < Fw; Pw++) Uw.delete(Pw);
          return
        }
        const uw = new Map;
        for (const [jw, pw] of Uw) jw < ww ? uw.set(jw, pw) : jw >= Fw && uw.set(jw - Pw, pw);
        this.collDirty = uw
      }
      unshift(ww) {
        this.insertAt(0, ww)
      }
      setRoot(ww) {
        ! function(ww, Pw) {
          ww.root = Pw;
          const Uw = Pw.add(ww);
          jU(ww, ww.parent, ww.parentIndex), Uw && WU(ww, Pw, nU)
        }(this, ww)
      }
      setParent(ww, Pw, Uw) {
        ZU(this, ww, Pw, Uw)
      }
      forEachChild(ww) {
        WU(this, ww, gU)
      }
      forEachChildWithCtx(ww, Pw) {
        WU(this, ww, Pw)
      }
      forEachLive(ww) {
        uU(this, ww, DU)
      }
      forEachLiveWithCtx(ww, Pw) {
        uU(this, ww, Pw)
      }
      operation(ww) {
        this.paused || this.isFullStateOnly || (this.recordPure(ww), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(ww, Pw, Uw) {
        if (!this.paused && !this.isFieldFullStateOnly(ww)) {
          if (this.isFieldUnreliable(ww) && !this.isNew) {
            const Fw = this.ensureUnreliableRecorder();
            return Uw ? Fw.recordRaw(ww, Pw) : Fw.record(ww, Pw), void this.root?.enqueueUnreliable(this)
          }
          Uw ? this.recordRaw(ww, Pw) : this.record(ww, Pw), this.root?.enqueueChangeTree(this)
        }
      }
      change(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dw.ADD;
        this._routeAndRecord(ww, Pw, !1)
      }
      indexedOperation(ww, Pw) {
        this._routeAndRecord(ww, Pw, !0)
      }
      getChange(ww) {
        return this.operationAt(ww)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(ww) {
        const Pw = this.paused;
        this.paused = !0;
        try {
          return ww()
        } finally {
          this.paused = Pw
        }
      }
      markDirty(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dw.ADD;
        const Uw = this.paused;
        this.paused = !1;
        try {
          this.change(ww, Pw)
        } finally {
          this.paused = Uw
        }
      }
      getValue(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[ew](ww, Pw)
      }
      delete(ww, Pw) {
        if (void 0 === ww) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${ww}'`)
          } catch (jD) {
            console.warn(jD)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(ww)) return this.getValue(ww);
        const Uw = this.isFieldUnreliable(ww) && !this.isNew;
        Uw ? this.ensureUnreliableRecorder().recordDelete(ww, Pw ?? Dw.DELETE) : this.recordDelete(ww, Pw ?? Dw.DELETE);
        const Fw = this.getValue(ww);
        return Fw && Fw[Ew] && this.root?.remove(Fw[Ew]), Uw ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), Fw
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[Ww]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[Ww]?.()
      }
      discard() {
        this._isSchema || this.refTarget[Ww]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const ww = ww => {
          if (ww < 0) return;
          const Pw = this.getValue(ww);
          Pw && Pw[Ew] && Pw[Ew].discardAll()
        };
        this.forEach(ww), this.unreliableRecorder?.forEach(ww), this.discard()
      }
      get changed() {
        return this.has() || (this.unreliableRecorder?.has() ?? !1)
      }
      get parent() {
        return this.parentRef
      }
      get parentIndex() {
        return this._parentIndex
      }
      addParent(ww, Pw) {
        ! function(ww, Pw, Uw) {
          if (ww.parentRef) {
            if (ww.parentRef[Ew] === Pw[Ew]) return void(ww._parentIndex = Uw);
            if (UU(ww, ((ww, Uw) => ww[Ew] === Pw[Ew]))) return void(ww._parentIndex = Uw)
          }
          void 0 === ww.parentRef ? (ww.parentRef = Pw, ww._parentIndex = Uw) : (ww.extraParents = {
            ref: ww.parentRef,
            index: ww._parentIndex,
            next: ww.extraParents
          }, ww.parentRef = Pw, ww._parentIndex = Uw)
        }(this, ww, Pw)
      }
      setParentIndex(ww, Pw) {
        ! function(ww, Pw, Uw) {
          if (void 0 !== ww.extraParents)
            if (ww.parentRef[Ew] !== Pw[Ew]) {
              for (let Fw = ww.extraParents; void 0 !== Fw; Fw = Fw.next)
                if (Fw.ref[Ew] === Pw[Ew]) return void(Fw.index = Uw)
            } else ww._parentIndex = Uw;
          else ww._parentIndex = Uw
        }(this, ww, Pw)
      }
      removeParent() {
        return function(ww, Pw) {
          if (ww.parentRef && ww.parentRef[Ew] === Pw[Ew]) return ww.extraParents ? (ww.parentRef = ww.extraParents.ref, ww._parentIndex = ww.extraParents.index, ww.extraParents = ww.extraParents.next) : (ww.parentRef = void 0, ww._parentIndex = void 0), !0;
          let Uw = ww.extraParents,
            Fw = null;
          for (; Uw;) {
            if (Uw.ref[Ew] === Pw[Ew]) return Fw ? Fw.next = Uw.next : ww.extraParents = Uw.next, !0;
            Fw = Uw, Uw = Uw.next
          }
          return void 0 === ww.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(ww) {
        return function(ww, Pw) {
          if (void 0 !== ww.parentRef && Pw(ww.parentRef, ww._parentIndex)) return {
            ref: ww.parentRef,
            index: ww._parentIndex
          };
          for (let Uw = ww.extraParents; void 0 !== Uw; Uw = Uw.next)
            if (Pw(Uw.ref, Uw.index)) return {
              ref: Uw.ref,
              index: Uw.index
            }
        }(this, ww)
      }
      hasParent(ww) {
        return UU(this, ww)
      }
      indexInParent(ww) {
        return function(ww, Pw) {
          if (ww.parentRef && ww.parentRef[Ew] === Pw[Ew]) return ww._parentIndex;
          for (let Uw = ww.extraParents; void 0 !== Uw; Uw = Uw.next)
            if (Uw.ref[Ew] === Pw[Ew]) return Uw.index
        }(this, ww)
      }
      getAllParents() {
        return function(ww) {
          const Pw = [];
          ww.parentRef && Pw.push({
            ref: ww.parentRef,
            index: ww._parentIndex
          });
          let Uw = ww.extraParents;
          for (; Uw;) Pw.push({
            ref: Uw.ref,
            index: Uw.index
          }), Uw = Uw.next;
          return Pw
        }(this)
      }
    }
    class zU {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(ww) {
        this.ref = ww
      }
      change() {}
      delete() {}
      indexedOperation() {}
      operation() {}
      setParent() {}
      addParent() {}
      setParentIndex() {}
      removeParent() {
        return !1
      }
      getChange() {
        return 0
      }
      discard() {}
      discardAll() {}
      pause() {}
      resume() {}
      untracked(ww) {
        return ww()
      }
      markDirty() {}
      forEachChild(ww) {
        const Pw = this.ref;
        if (Pw[Zw]) {
          if ("string" !== typeof Pw[Zw])
            for (const [Uw, Fw] of Pw.entries()) Fw && ww(Fw[Ew], Pw._collectionIndexes?.[Uw] ?? Uw);
          return
        }
        const Uw = Pw.constructor,
          Fw = Uw?.[Symbol.metadata];
        if (!Fw) return;
        const Dw = Fw[Mw] ?? [];
        for (let uw = 0; uw < Dw.length; uw++) {
          const Uw = Dw[uw],
            jw = Pw[Fw[Uw].name];
          jw && ww(jw[Ew], Uw)
        }
      }
      forEachChildWithCtx(ww, Pw) {
        this.forEachChild(((Uw, Fw) => Pw(ww, Uw, Fw)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function YU(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww;
      var Uw;
      Object.defineProperty(ww, Ew, {
        value: (Uw = Pw, new zU(Uw)),
        enumerable: !1,
        writable: !0
      })
    }

    function SU(ww, Pw, Uw, Fw, uw, jw, ow) {
      void 0 !== ow ? ow(Pw, Fw, jw) : "string" === typeof Uw ? UP[Uw]?.(Pw, Fw, jw) : null != Uw[Symbol.metadata] ? (UP.number(Pw, Fw[pw], jw), (uw & Dw.ADD) === Dw.ADD && ww.tryEncodeTypeId(Pw, Uw, Fw.constructor, jw)) : UP.number(Pw, Fw[pw], jw)
    }
    const iU = function(ww, Pw, Uw, Fw, uw, jw, pw, ow) {
        if (Pw[jw.offset++] = 255 & (Fw | uw), uw === Dw.DELETE) return;
        const Lw = Uw.encDescriptor,
          Kw = Uw.ref,
          tw = Kw[aw][Fw] ?? Kw[Lw.names[Fw]];
        SU(ww, Pw, Lw.types[Fw], tw, uw, jw, Lw.encoders[Fw])
      },
      kU = function(ww, Pw, Uw, Fw, uw, jw) {
        if (Pw[jw.offset++] = 255 & uw, UP.number(Pw, Fw, jw), uw === Dw.DELETE) return;
        const pw = Uw.ref;
        if ((uw & Dw.ADD) === Dw.ADD) {
          const ww = pw.$indexes.get(Fw);
          UP.string(Pw, ww, jw)
        }
        SU(ww, Pw, pw[Zw], pw[ew](Fw), uw, jw)
      },
      xU = function(ww, Pw, Uw, Fw, uw, jw) {
        if (Pw[jw.offset++] = 255 & uw, UP.number(Pw, Fw, jw), uw === Dw.DELETE) return;
        const pw = Uw.ref;
        SU(ww, Pw, pw[Zw], pw[ew](Fw), uw, jw)
      },
      GU = function(ww, Pw, Uw, Fw, uw, jw) {
        const pw = Uw.ref;
        (uw & Dw.ADD) === Dw.ADD && "function" === typeof pw.set ? kU(ww, Pw, Uw, Fw, uw, jw) : xU(ww, Pw, Uw, Fw, uw, jw)
      },
      vU = function(ww, Pw, Uw, Fw, uw, jw, ow, Lw) {
        const Kw = Uw.refTarget,
          tw = Kw[Zw],
          Qw = "string" !== typeof tw;
        let hw;
        if (Lw && Uw.isFiltered && Qw) {
          const ww = Kw.tmpItems[Fw];
          if (!ww) return;
          if (hw = ww[pw], uw === Dw.DELETE) uw = Dw.DELETE_BY_REFID;
          else if ((uw & Dw.ADD) === Dw.ADD) uw = Dw.ADD_BY_REFID;
          else if ((uw & Dw.MOVE) === Dw.MOVE) return
        } else if (uw === Dw.DELETE && Qw) {
          const ww = Kw.tmpItems[Fw];
          if (!ww) return;
          hw = ww[pw], uw = Dw.DELETE_BY_REFID
        } else hw = Fw;
        if (Pw[jw.offset++] = 255 & uw, UP.number(Pw, hw, jw), uw === Dw.DELETE || uw === Dw.DELETE_BY_REFID) return;
        SU(ww, Pw, tw, Kw[ew](Fw, ow), uw, jw)
      };

    function CU(ww, Pw, Uw, Fw, uw, jw, ow) {
      const Lw = ww.resyncVisited;
      let Kw = Lw.get(ww.currentRefId);
      if (void 0 === Kw && Lw.set(ww.currentRefId, Kw = new Set), Kw.add(Fw), void 0 !== uw && Uw === Dw.ADD && uw !== jw) {
        const Uw = uw[pw];
        void 0 !== Uw && (ww.root.removeRef(Uw), ow?.push({
          ref: Pw,
          refId: ww.currentRefId,
          op: Dw.DELETE,
          dynamicIndex: Fw,
          value: void 0,
          previousValue: uw
        }))
      }
    }

    function yU(ww, Pw, Uw, Fw) {
      const Dw = Pw[pw];
      if (void 0 === Dw || Uw.has(Dw)) return;
      Uw.add(Dw);
      const uw = Pw.constructor[Symbol.metadata],
        jw = uw?.[Mw];
      if (void 0 === jw) return;
      const ow = uw[zw];
      for (let pw = 0; pw < jw.length; pw++) {
        const Dw = jw[pw];
        if (void 0 !== ow && ow.includes(Dw)) continue;
        const Lw = uw[Dw],
          Kw = Pw[Lw.name];
        Kw && (fF.is(Lw.type) ? yU(ww, Kw, Uw, Fw) : RU(ww, Kw, Uw, Fw))
      }
    }

    function RU(ww, Pw, Uw, Fw) {
      const uw = Pw[gw] ?? Pw,
        jw = uw[pw];
      if (void 0 === jw || Uw.has(jw)) return;
      Uw.add(jw);
      const ow = ww.resyncVisited.get(jw);
      if (void 0 === ow) return;
      const Lw = ww.root;
      uw[hw](ow, ((ww, Uw) => {
        Fw?.push({
          ref: Pw,
          refId: jw,
          op: Dw.DELETE,
          dynamicIndex: Uw,
          value: void 0,
          previousValue: ww
        });
        const uw = ww?.[pw];
        void 0 !== uw && Lw.removeRef(uw)
      }), (Pw => {
        fF.isSchema(Pw) && yU(ww, Pw, Uw, Fw)
      }))
    }
    const OU = 1,
      cU = 2,
      TU = 3,
      JU = 4,
      VU = 5;

    function rU(ww, Pw, Uw, Fw, uw, jw, ow, Lw, Kw) {
      const tw = ww.root;
      let ew;
      if ((Pw & Dw.DELETE) === Dw.DELETE) {
        const ww = uw?.[pw];
        void 0 !== ww && tw.removeRef(ww), Pw !== Dw.DELETE_AND_ADD && Uw[Qw](Fw), ew = void 0
      }
      if (Pw === Dw.DELETE);
      else if ("string" === typeof jw) ew = sP[jw](ow, Lw);
      else if (xP(jw)) ew = function(ww, Pw, Uw) {
        return vP(ww, (0, sP[ww.wire])(Pw, Uw))
      }(jw.quantized, ow, Lw);
      else if (fF.is(jw)) {
        const Uw = sP.number(ow, Lw);
        if (ew = tw.refs.get(Uw), (Pw & Dw.ADD) === Dw.ADD) {
          const Fw = ww.getInstanceType(ow, Lw, jw);
          ew || (ew = ww.createInstanceOfType(Fw)), tw.addRef(Uw, ew, ew !== uw || Pw === Dw.DELETE_AND_ADD && ew === uw)
        }
      } else {
        const Uw = (hw = Object.keys(jw)[0], aP[hw]),
          Fw = sP.number(ow, Lw);
        null !== ww.resyncVisited && function(ww, Pw) {
          const Uw = ww.resyncVisited;
          Uw.has(Pw) || Uw.set(Pw, new Set)
        }(ww, Fw);
        const Qw = tw.refs.has(Fw) ? uw || tw.refs.get(Fw) : Uw.constructor.initializeForDecoder();
        if (ew = Qw.clone(!0), ew[Zw] = Object.values(jw)[0], uw) {
          let ww = uw[pw];
          if (void 0 !== ww && Fw !== ww) {
            (Pw & Dw.DELETE) !== Dw.DELETE && tw.removeRef(ww);
            const Uw = uw.entries();
            let Fw;
            for (;
              (Fw = Uw.next()) && !Fw.done;) {
              const [Pw, Uw] = Fw.value;
              "object" === typeof Uw && (ww = Uw[pw]), Kw?.push({
                ref: uw,
                refId: ww,
                op: Dw.DELETE,
                field: Pw,
                value: void 0,
                previousValue: Uw
              })
            }
          }
        }
        tw.addRef(Fw, ew, Qw !== uw || Pw === Dw.DELETE_AND_ADD && Qw === uw)
      }
      var hw;
      return ew
    }
    const IU = function(ww, Pw, Uw, Fw, Dw) {
        const uw = Pw[Uw.offset++],
          jw = Fw.constructor[Symbol.metadata],
          pw = uw >> 6 << 6,
          ow = uw % (pw || 255),
          Lw = jw[ow];
        if (void 0 === Lw) return console.warn("@colyseus/schema: field not defined at", {
          index: ow,
          ref: Fw.constructor.name,
          metadata: jw
        }), -1;
        const Kw = !0 === Lw.deprecated,
          tw = Kw ? void 0 : Fw[ew](ow),
          Qw = rU(ww, pw, Fw, ow, tw, Lw.type, Pw, Uw, Dw);
        Kw || (null !== Qw && void 0 !== Qw && (Fw[Lw.name] = Qw), tw !== Qw && Dw?.push({
          ref: Fw,
          refId: ww.currentRefId,
          op: pw,
          field: Lw.name,
          value: Qw,
          previousValue: tw
        }))
      },
      XU = function(ww, Pw, Uw, Fw, uw) {
        const jw = Fw[gw] ?? Fw,
          pw = Pw[Uw.offset++];
        if (pw === Dw.CLEAR) return ww.removeChildRefs(jw, uw), void jw.clear();
        const ow = sP.number(Pw, Uw),
          Lw = jw[Zw],
          Kw = jw.constructor.COLLECTION_KIND;
        let tw;
        (pw & Dw.ADD) === Dw.ADD ? Kw === OU ? (tw = sP.string(Pw, Uw), jw.setIndex(ow, tw)) : tw = ow : tw = jw.getIndex(ow);
        const Qw = jw[ew](ow),
          hw = rU(ww, pw, Fw, ow, Qw, Lw, Pw, Uw, uw);
        if (null !== ww.resyncVisited && CU(ww, Fw, pw, tw, Qw, hw, uw), null !== hw && void 0 !== hw) switch (Kw) {
          case OU:
            jw.$items.set(tw, hw);
            break;
          case cU:
            jw.$setAt(ow, hw, null !== ww.resyncVisited && pw === Dw.ADD ? Dw.REPLACE : pw);
            break;
          case TU:
          case JU:
          case VU:
            jw.$items.has(ow) || (jw.$items.set(ow, hw), "number" === typeof jw.$refId && ow >= jw.$refId && (jw.$refId = ow + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${jw.constructor?.name} \u2014 item at index ${ow} was not stored.`)
        }
        Qw !== hw && uw?.push({
          ref: Fw,
          refId: ww.currentRefId,
          op: pw,
          dynamicIndex: tw,
          value: hw,
          previousValue: Qw
        })
      },
      NU = function(ww, Pw, Uw, Fw, uw) {
        const jw = Fw[gw] ?? Fw;
        let pw, ow = Pw[Uw.offset++];
        if (ow === Dw.CLEAR) return ww.removeChildRefs(jw, uw), void jw.clear();
        if (ow === Dw.REVERSE) return void jw.items.reverse();
        if (ow === Dw.DELETE_BY_REFID) {
          const ow = sP.number(Pw, Uw),
            Lw = ww.root.refs.get(ow);
          if (void 0 === Lw) return;
          if (ww.root.removeRef(ow), pw = jw.findIndex((ww => ww === Lw)), -1 === pw) return;
          return jw[Qw](pw), void uw?.push({
            ref: Fw,
            refId: ww.currentRefId,
            op: Dw.DELETE,
            dynamicIndex: pw,
            value: void 0,
            previousValue: Lw
          })
        }
        if (ow === Dw.ADD_BY_REFID) {
          const Fw = sP.number(Pw, Uw),
            Dw = ww.root.refs.get(Fw);
          Dw && (pw = jw.findIndex((ww => ww === Dw))), -1 !== pw && void 0 !== pw || (pw = jw.length)
        } else pw = sP.number(Pw, Uw);
        const Lw = jw[Zw];
        let Kw = pw;
        const tw = jw.items[pw],
          ew = rU(ww, ow, Fw, pw, tw, Lw, Pw, Uw, uw);
        null !== ww.resyncVisited && CU(ww, Fw, ow, pw, tw, ew, uw), null !== ew && void 0 !== ew && ew !== tw && jw.$setAt(pw, ew, null !== ww.resyncVisited && ow === Dw.ADD ? Dw.REPLACE : ow), tw !== ew && uw?.push({
          ref: Fw,
          refId: ww.currentRefId,
          op: ow,
          dynamicIndex: Kw,
          value: ew,
          previousValue: tw
        })
      };
    class bU extends Error {}

    function wF(ww, Pw, Uw, Fw) {
      if (!(ww instanceof Pw)) throw new bU(`a '${Pw.name}' was expected, but '${ww&&ww.constructor.name}' was provided in ${Uw.constructor.name}#${Fw}`)
    }
    const PF = (ww, Pw) => {
        const Uw = ww.toString(),
          Fw = Pw.toString();
        return Uw < Fw ? -1 : Uw > Fw ? 1 : 0
      },
      UF = {
        get: (ww, Pw) => "symbol" === typeof Pw || isNaN(Pw) ? Reflect.get(ww, Pw) : ww.items[Pw],
        set: (ww, Pw, Uw) => {
          if ("symbol" !== typeof Pw && !isNaN(Pw)) {
            if (void 0 === Uw || null === Uw) ww.$deleteAt(Pw);
            else {
              let Fw;
              if (Uw[Ew]) {
                wF(Uw, ww[Zw], ww, Pw);
                const uw = ww.items[Pw];
                ww.isMovingItems ? (Fw = ww.$wireIndex(Number(Pw)), void 0 !== uw ? Uw[Ew].isNew ? ww[Ew].indexedOperation(Fw, Dw.MOVE_AND_ADD) : (ww[Ew].getChange(Fw) & Dw.DELETE) === Dw.DELETE ? ww[Ew].indexedOperation(Fw, Dw.DELETE_AND_MOVE) : ww[Ew].indexedOperation(Fw, Dw.MOVE) : Uw[Ew].isNew && ww[Ew].indexedOperation(Fw, Dw.ADD), Uw[Ew].setParent(ww, ww[Ew].root, Fw)) : Fw = ww.$changeAt(Number(Pw), Uw), void 0 !== uw && uw[Ew].root?.remove(uw[Ew])
              } else Fw = ww.$changeAt(Number(Pw), Uw);
              ww.items[Pw] = Uw, void 0 !== Fw && (ww.tmpItems[Fw] = Uw)
            }
            return !0
          }
          return Reflect.set(ww, Pw, Uw)
        },
        deleteProperty: (ww, Pw) => ("number" === typeof Pw ? ww.$deleteAt(Pw) : delete ww[Pw], !0),
        has: (ww, Pw) => "symbol" === typeof Pw || isNaN(Number(Pw)) ? Reflect.has(ww, Pw) : Reflect.has(ww.items, Pw)
      };
    class FF {
      [Ew];
      [pw];
      [gw];
      [Zw];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[Lw] = vU;
      static[Kw] = NU;
      static COLLECTION_KIND = cU;
      static[tw](ww, Pw, Uw) {
        if (!Uw) return !0;
        const Fw = ww[gw] ?? ww;
        return "string" === typeof Fw[Zw] || Uw.isChangeTreeVisible(Fw.tmpItems[Pw]?.[Ew])
      }
      static is(ww) {
        return Array.isArray(ww) || void 0 !== ww.array
      }
      static from(ww) {
        return new FF(...Array.from(ww))
      }
      constructor() {
        this[Zw] = void 0, this[gw] = this;
        const ww = new Proxy(this, UF);
        return Object.defineProperty(this, Ew, {
          value: new BU(ww, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), ww
      }
      static initializeForDecoder() {
        const ww = Object.create(FF.prototype);
        ww.items = [], ww.isMovingItems = !1, ww._needsCompaction = !1, ww[Zw] = void 0, ww[gw] = ww;
        const Pw = new Proxy(ww, UF);
        return YU(ww, Pw), Pw
      }
      set length(ww) {
        0 === ww ? this.clear() : ww < this.items.length ? this.splice(ww, this.length - ww) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[Ew].pause()
      }
      resumeTracking() {
        this[Ew].resume()
      }
      untracked(ww) {
        return this[Ew].untracked(ww)
      }
      get isTrackingPaused() {
        return this[Ew].paused
      }
      push() {
        const ww = this[gw],
          Pw = ww.items,
          Uw = ww.tmpItems,
          Fw = ww[Ew],
          uw = ww[Zw];
        let jw = Uw.length;
        for (let pw = 0, ow = arguments.length; pw < ow; pw++, jw++) {
          const ow = pw < 0 || arguments.length <= pw ? void 0 : arguments[pw];
          if (void 0 === ow || null === ow) return;
          "object" === typeof ow && uw && wF(ow, uw, ww, pw), Fw.indexedOperation(jw, Dw.ADD), Pw.push(ow), Uw.push(ow), ow[Ew]?.setParent(this, Fw.root, jw)
        }
        return jw
      }
      pop() {
        const ww = this[gw],
          Pw = ww.tmpItems,
          Uw = ww.deletedIndexes;
        let Fw = -1;
        for (let uw = Pw.length - 1; uw >= 0; uw--)
          if (!0 !== Uw[uw]) {
            Fw = uw;
            break
          } if (Fw < 0) return;
        const Dw = ww.$isUnsentAdd(Fw);
        return ww[Ew].delete(Fw), Dw ? ww.$cancelAdd(Fw) : Uw[Fw] = !0, ww.items.pop()
      }
      at(ww) {
        return ww < 0 && (ww += this.length), this.items[ww]
      }
      $wireIndex(ww) {
        const Pw = this.deletedIndexes;
        if (0 === Pw.length) return ww;
        const Uw = this.tmpItems;
        let Fw = 0;
        for (let Dw = 0; Dw < Uw.length; Dw++)
          if (!0 !== Pw[Dw]) {
            if (Fw === ww) return Dw;
            Fw++
          } return Uw.length + (ww - Fw)
      }
      $isUnsentAdd(ww) {
        const Pw = this[Ew];
        return 0 === (576 & Pw.flags) && !Pw.paused && "string" !== typeof this[Zw] && Pw.operationAt(ww) === Dw.ADD
      }
      $cancelAdd(ww) {
        let Pw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const Uw = this[Ew],
          Fw = this.tmpItems[ww];
        this.tmpItems.splice(ww, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(ww, 1), Uw.removeAt(ww, 1);
        const Dw = Fw?.[Ew];
        void 0 !== Dw && void 0 === Dw.root && Dw.removeParent(this), Pw && this.$reindexChildren(ww)
      }
      $reindexChildren(ww, Pw) {
        if (!this[Ew].hasFilteredFields) return;
        if ("string" === typeof this[Zw]) return;
        const Uw = this.tmpItems,
          Fw = Uw.length;
        if (void 0 !== Pw)
          for (; ww < Fw && Uw[ww] === Pw[ww];) ww++;
        for (let Dw = ww; Dw < Fw; Dw++) Uw[Dw]?.[Ew]?.setParentIndex(this, Dw)
      }
      $changeAt(ww, Pw) {
        if (void 0 === Pw || null === Pw) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[ww] === Pw) return;
        const Uw = void 0 !== this.items[ww] ? "object" === typeof Pw ? Dw.DELETE_AND_ADD : Dw.REPLACE : Dw.ADD,
          Fw = this.$wireIndex(ww),
          uw = this[Ew];
        return uw.change(Fw, Uw), Pw[Ew]?.setParent(this, uw.root, Fw), Fw
      }
      $deleteAt(ww, Pw) {
        this[Ew].delete(this.$wireIndex(ww), Pw)
      }
      $setAt(ww, Pw, Uw) {
        Uw === Dw.ADD && void 0 !== this.items[ww] ? this.items.splice(ww, 0, Pw) : Uw === Dw.DELETE_AND_MOVE ? (this.items.splice(ww, 1), this.items[ww] = Pw) : (ww > this.items.length && (this._needsCompaction = !0), this.items[ww] = Pw)
      }
      clear() {
        const ww = this[gw];
        if (0 === ww.items.length) return;
        const Pw = ww[Ew];
        Pw.forEachChild(((ww, Uw) => {
          Pw.root?.remove(ww)
        })), Pw.discard(), Pw.operation(Dw.CLEAR), ww.items.length = 0, ww.tmpItems.length = 0
      } [nw]() {
        const ww = this[gw] ?? this,
          Pw = ww[Ew];
        if (Pw.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const Uw = ww.items;
        for (let Fw = 0; Fw < Uw.length; Fw++) Uw[Fw]?.[nw]?.();
        ww.items.length = 0, ww.tmpItems.length = 0, ww.deletedIndexes.length = 0, Pw.recycle(), ww[pw] = void 0
      }
      concat() {
        return new FF(...this.items.concat(...arguments))
      }
      join(ww) {
        return this.items.join(ww)
      }
      reverse() {
        const ww = this[gw],
          Pw = ww[Ew];
        if (Pw.has() || ww.deletedIndexes.length > 0) {
          const Pw = ww.items.slice().reverse();
          return this.clear(), this.push(...Pw), this
        }
        return Pw.operation(Dw.REVERSE), ww.items.reverse(), ww.tmpItems.reverse(), ww.$reindexChildren(0), this
      }
      shift() {
        const ww = this[gw],
          Pw = ww.items;
        if (0 === Pw.length) return;
        const Uw = ww[Ew],
          Fw = ww.deletedIndexes;
        let uw = 0;
        for (; !0 === Fw[uw];) uw++;
        const jw = ww.$isUnsentAdd(uw);
        return Uw.delete(uw, Dw.DELETE), jw ? ww.$cancelAdd(uw) : Fw[uw] = !0, Pw.shift()
      }
      slice(ww, Pw) {
        const Uw = new FF;
        return Uw.push(...this.items.slice(ww, Pw)), Uw
      }
      sort() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : PF;
        const Pw = this[gw];
        Pw.isMovingItems = !0;
        const Uw = Pw[Ew];
        return Pw.items.sort(ww).forEach(((ww, Pw) => Uw.change(Pw, Dw.REPLACE))), Pw.tmpItems.sort(ww), Pw.$reindexChildren(0), Pw.isMovingItems = !1, this
      }
      splice(ww, Pw) {
        const Uw = this[gw],
          Fw = Uw[Ew],
          uw = Uw.items,
          jw = Uw.tmpItems,
          pw = Uw.deletedIndexes,
          ow = uw.length,
          Lw = jw.length;
        for (var Kw = arguments.length, tw = new Array(Kw > 2 ? Kw - 2 : 0), ew = 2; ew < Kw; ew++) tw[ew - 2] = arguments[ew];
        const Qw = tw.length,
          hw = [];
        for (let Dw = 0; Dw < Lw; Dw++) !0 !== pw[Dw] && hw.push(Dw);
        let Zw;
        if (ow > ww) {
          void 0 === Pw && (Pw = ow - ww);
          for (let uw = ww; uw < ww + Pw; uw++) {
            const ww = hw[uw],
              Pw = Uw.$isUnsentAdd(ww);
            Fw.delete(ww, Dw.DELETE), Pw ? (Zw ??= []).push(ww) : pw[ww] = !0
          }
        } else Pw = 0;
        if (Qw > 0) {
          const uw = hw[ww] ?? ow,
            Lw = Math.min(Qw, Pw);
          for (let ww = 0; ww < Lw; ww++) {
            const Pw = uw + ww;
            let Uw;
            const ow = void 0 !== Zw ? Zw.indexOf(Pw) : -1; - 1 !== ow ? (Zw.splice(ow, 1), Uw = Dw.ADD) : Uw = pw[Pw] ? Dw.DELETE_AND_ADD : Dw.ADD, Fw.indexedOperation(Pw, Uw), jw[Pw] = tw[ww], pw[Pw] = !1, tw[ww][Ew]?.setParent(this, Fw.root, Pw)
          }
          const Kw = Qw - Lw;
          if (Kw > 0) {
            const ww = uw + Lw;
            Fw.insertAt(ww, Kw);
            for (let Pw = 0; Pw < Kw; Pw++) tw[Lw + Pw][Ew]?.setParent(this, Fw.root, ww + Pw);
            pw.length > 0 && pw.splice(ww, 0, ...new Array(Kw).fill(!1)), jw.splice(ww, 0, ...tw.slice(Lw)), Uw.$reindexChildren(ww + Kw)
          }
        }
        if (void 0 !== Zw && Zw.length > 0) {
          for (let ww = Zw.length - 1; ww >= 0; ww--) Uw.$cancelAdd(Zw[ww], !1);
          Uw.$reindexChildren(Zw[0])
        }
        return Fw.root?.enqueueChangeTree(Fw), uw.splice(ww, Pw, ...tw)
      }
      unshift() {
        const ww = this[gw],
          Pw = ww[Ew];
        Pw.unshift(arguments.length);
        for (let Fw = 0; Fw < arguments.length; Fw++)(Fw < 0 || arguments.length <= Fw ? void 0 : arguments[Fw])?.[Ew]?.setParent(this, Pw.root, Fw);
        const Uw = ww.deletedIndexes;
        return Uw.length > 0 && Uw.unshift(...new Array(arguments.length).fill(!1)), ww.tmpItems.unshift(...arguments), ww.$reindexChildren(arguments.length), ww.items.unshift(...arguments)
      }
      indexOf(ww, Pw) {
        return this.items.indexOf(ww, Pw)
      }
      lastIndexOf(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(ww, Pw)
      }
      every(ww, Pw) {
        return this.items.every(ww, Pw)
      }
      some(ww, Pw) {
        return this.items.some(ww, Pw)
      }
      forEach(ww, Pw) {
        return this.items.forEach(ww, Pw)
      }
      map(ww, Pw) {
        return this.items.map(ww, Pw)
      }
      filter(ww, Pw) {
        return this.items.filter(ww, Pw)
      }
      reduce(ww, Pw) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(ww, Pw) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(ww, Pw) {
        return this.items.find(ww, Pw)
      }
      findIndex(ww, Pw) {
        return this.items.findIndex(ww, Pw)
      }
      fill(ww, Pw, Uw) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(ww, Pw, Uw) {
        throw new Error("ArraySchema#copyWithin() not implemented")
      }
      toString() {
        return this.items.toString()
      }
      toLocaleString() {
        return this.items.toLocaleString()
      } [Symbol.iterator]() {
        return this.items[Symbol.iterator]()
      }
      static get[Symbol.species]() {
        return FF
      } [Symbol.unscopables];
      entries() {
        return this.items.entries()
      }
      keys() {
        return this.items.keys()
      }
      values() {
        return this.items.values()
      }
      includes(ww, Pw) {
        return this.items.includes(ww, Pw)
      }
      flatMap(ww, Pw) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(ww) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(ww, Pw) {
        const Uw = this.items.slice();
        return ww < 0 && (ww += this.length), Uw[ww] = Pw, new FF(...Uw)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(ww) {
        return this.items.slice().sort(ww)
      }
      toSpliced(ww, Pw) {
        for (var Uw = arguments.length, Fw = new Array(Uw > 2 ? Uw - 2 : 0), Dw = 2; Dw < Uw; Dw++) Fw[Dw - 2] = arguments[Dw];
        const uw = this.items.slice();
        return uw.splice.apply(uw, arguments), uw
      }
      shuffle() {
        return this.move((ww => {
          let Pw = this.items.length;
          for (; 0 != Pw;) {
            let ww = Math.floor(Math.random() * Pw);
            Pw--, [this[Pw], this[ww]] = [this[ww], this[Pw]]
          }
        }))
      }
      move(ww) {
        return this.isMovingItems = !0, ww(this), this.isMovingItems = !1, this
      } [ew](ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Uw = this[gw] ?? this;
        return Pw || Uw.deletedIndexes[ww] ? Uw.items[ww] : Uw.tmpItems[ww] || Uw.items[ww]
      } [Qw](ww) {
        const Pw = this[gw] ?? this;
        Pw.items[ww] = void 0, Pw._needsCompaction = !0
      } [Ww]() {
        const ww = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, ww), this.deletedIndexes.length = 0)
      } [sw]() {
        const ww = this[gw] ?? this;
        ww._needsCompaction && (ww._needsCompaction = !1, ww.items = ww.items.filter((ww => void 0 !== ww)))
      } [hw](ww, Pw, Uw) {
        const Fw = this[gw] ?? this,
          Dw = Fw.items;
        let uw = !1;
        for (let jw = 0; jw < Dw.length; jw++) {
          const pw = Dw[jw];
          ww.has(jw) ? Uw(pw) : (uw = !0, Pw(pw, jw), Fw[Qw](jw))
        }
        uw && Fw[sw]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((ww => "function" === typeof ww.toJSON ? ww.toJSON() : ww))
      }
      clone(ww) {
        let Pw;
        return ww ? (Pw = new FF, Pw.push(...this.items)) : Pw = new FF(...this.map((ww => ww[Ew] ? ww.clone() : ww))), Pw
      }
    }
    lP("array", {
      constructor: FF
    });
    class DF {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(ww) {
        const Pw = this.indexByKey[ww];
        return void 0 === Pw ? void 0 : Pw
      }
      assign(ww) {
        const Pw = this.nextIndex++;
        return this.indexByKey[ww] = Pw, this.keyByIndex.set(Pw, ww), Pw
      }
      snapshot(ww, Pw) {
        (this.snapshots ??= new Map).set(ww, Pw)
      }
      forgetSnapshot(ww) {
        this.snapshots?.delete(ww)
      }
      snapshotAt(ww) {
        return this.snapshots?.get(ww)
      }
      setIndex(ww, Pw) {
        this.keyByIndex.set(ww, Pw), this.indexByKey[Pw] = ww
      }
      keyOf(ww) {
        return this.keyByIndex.get(ww)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [ww] of this.snapshots) {
            const Pw = this.keyByIndex.get(ww);
            void 0 !== Pw && (delete this.indexByKey[Pw], this.keyByIndex.delete(ww))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class uF {
      [Ew];
      [pw];
      childType;
      [Zw];
      $items = new Map;
      journal = new DF;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ww) {
        (this._stream ??= qP()).maxPerTick = ww
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ww) {
        (this._stream ??= qP()).priority = ww
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[Lw] = kU;
      static[Kw] = XU;
      static COLLECTION_KIND = OU;
      static[tw](ww, Pw, Uw) {
        if (!Uw || "string" === typeof ww[Zw]) return !0;
        const Fw = ww[ew](Pw) ?? ww.journal.snapshotAt(Pw);
        return Uw.isChangeTreeVisible(Fw[Ew])
      }
      static is(ww) {
        return void 0 !== ww.map
      }
      constructor(ww) {
        if (Object.defineProperty(this, Ew, {
            value: new BU(this),
            enumerable: !1,
            writable: !0
          }), this[Zw] = void 0, ww)
          if (ww instanceof Map || ww instanceof uF) ww.forEach(((ww, Pw) => this.set(Pw, ww)));
          else
            for (const Pw in ww) this.set(Pw, ww[Pw])
      }
      static initializeForDecoder() {
        const ww = Object.create(uF.prototype);
        return ww.$items = new Map, ww.journal = new DF, ww[Zw] = void 0, YU(ww), ww
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return uF
      }
      set(ww, Pw) {
        if (void 0 === Pw || null === Pw) throw new Error(`MapSchema#set('${ww}', ${Pw}): trying to set ${Pw} value on '${ww}'.`);
        "object" === typeof Pw && this[Zw] && wF(Pw, this[Zw], this, ww), ww = ww.toString();
        const Uw = this[Ew],
          Fw = void 0 !== Pw[Ew],
          uw = this.journal;
        let jw, pw = uw.indexOf(ww);
        if (void 0 !== pw) {
          jw = Dw.REPLACE;
          const Uw = this.$items.get(ww);
          if (Uw === Pw) return;
          Fw && (jw = Dw.DELETE_AND_ADD, void 0 !== Uw && Uw[Ew].root?.remove(Uw[Ew])), void 0 !== uw.snapshotAt(pw) && uw.forgetSnapshot(pw)
        } else pw = uw.assign(ww), jw = Dw.ADD;
        return this.$items.set(ww, Pw), jw === Dw.ADD && Uw.isStreamCollection ? void 0 !== Uw.root && mP(this, Uw.root, pw) : Uw.change(pw, jw), Fw && Pw[Ew].setParent(this, Uw.root, pw), this
      }
      get(ww) {
        return this.$items.get(ww)
      }
      getOrInsert(ww, Pw) {
        return this.$items.has(ww) ? this.$items.get(ww) : (this.set(ww, Pw), Pw)
      }
      getOrInsertComputed(ww, Pw) {
        if (this.$items.has(ww)) return this.$items.get(ww);
        const Uw = Pw(ww);
        return this.set(ww, Uw), Uw
      }
      delete(ww) {
        if (!this.$items.has(ww)) return !1;
        const Pw = this.journal.indexOf(ww),
          Uw = this.$items.get(ww),
          Fw = this[Ew];
        if (Fw.isStreamCollection) {
          const Dw = Fw.root;
          let uw = !1;
          return void 0 !== Dw && (uw = fP(this, Dw, this[pw], Pw)), void 0 !== Uw?.[Ew] && Dw?.remove(Uw[Ew]), this.$items.delete(ww), uw || this.journal.snapshot(Pw, Uw), !0
        }
        return this.journal.snapshot(Pw, Uw), Fw.delete(Pw), this.$items.delete(ww)
      }
      clear() {
        const ww = this[Ew];
        ww.discard(), ww.forEachChild(((Pw, Uw) => {
          ww.root?.remove(Pw)
        })), this.journal.reset(), this.$items.clear(), ww.operation(Dw.CLEAR)
      } [nw]() {
        const ww = this[Ew];
        if (ww.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((ww => ww?.[nw]?.())), this.$items.clear(), this.journal.reset(), ww.recycle(), this[pw] = void 0
      }
      has(ww) {
        return this.$items.has(ww)
      }
      forEach(ww) {
        this.$items.forEach(ww)
      }
      entries() {
        return this.$items.entries()
      }
      keys() {
        return this.$items.keys()
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[Ew].pause()
      }
      resumeTracking() {
        this[Ew].resume()
      }
      untracked(ww) {
        return this[Ew].untracked(ww)
      }
      get isTrackingPaused() {
        return this[Ew].paused
      }
      setIndex(ww, Pw) {
        this.journal.setIndex(ww, Pw)
      }
      getIndex(ww) {
        return this.journal.keyOf(ww)
      } [ew](ww) {
        const Pw = this.journal.keyOf(ww);
        return void 0 !== Pw ? this.$items.get(Pw) : void 0
      } [Qw](ww) {
        const Pw = this.journal.keyOf(ww);
        void 0 !== Pw && (this.$items.delete(Pw), this.journal.keyByIndex.delete(ww))
      } [hw](ww, Pw, Uw) {
        let Fw = null;
        if (this.$items.forEach(((Dw, uw) => {
            ww.has(uw) ? Uw(Dw) : ((Fw ??= new Set).add(uw), Pw(Dw, uw))
          })), null !== Fw) {
          Fw.forEach((ww => {
            this.$items.delete(ww), delete this.journal.indexByKey[ww]
          }));
          const ww = [];
          this.journal.keyByIndex.forEach(((Pw, Uw) => {
            Fw.has(Pw) && ww.push(Uw)
          }));
          for (let Pw = 0; Pw < ww.length; Pw++) this.journal.keyByIndex.delete(ww[Pw])
        }
      } [Ww]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(ww) {
        SP(this, ww)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (ww => {
          let [Pw, Uw] = ww;
          return [Pw, "function" === typeof Uw.toJSON ? Uw.toJSON() : Uw]
        })))
      }
      clone(ww) {
        let Pw;
        return ww ? Pw = Object.assign(new uF, this) : (Pw = new uF, this.forEach(((ww, Uw) => {
          ww[Ew] ? Pw.set(Uw, ww.clone()) : Pw.set(Uw, ww)
        }))), Pw
      }
    }
    lP("map", {
      constructor: uF
    });
    class jF {
      [Ew];
      [pw];
      [Zw];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ww) {
        (this._stream ??= qP()).maxPerTick = ww
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ww) {
        (this._stream ??= qP()).priority = ww
      }
      static[Lw] = xU;
      static[Kw] = XU;
      static COLLECTION_KIND = JU;
      static[tw](ww, Pw, Uw) {
        return !Uw || "string" === typeof ww[Zw] || Uw.isChangeTreeVisible((ww[ew](Pw) ?? ww.deletedItems[Pw])[Ew])
      }
      static is(ww) {
        return void 0 !== ww.collection
      }
      constructor(ww) {
        Object.defineProperty(this, Ew, {
          value: new BU(this),
          enumerable: !1,
          writable: !0
        }), this[Zw] = void 0, ww && ww.forEach((ww => this.add(ww)))
      }
      static initializeForDecoder() {
        const ww = Object.create(jF.prototype);
        return ww.$items = new Map, ww.deletedItems = {}, ww.$refId = 0, ww[Zw] = void 0, YU(ww), ww
      }
      add(ww) {
        const Pw = this.$refId++,
          Uw = this[Ew];
        return this.$items.set(Pw, ww), Uw.isStreamCollection ? void 0 !== Uw.root && mP(this, Uw.root, Pw) : Uw.change(Pw), void 0 !== ww[Ew] && ww[Ew].setParent(this, Uw.root, Pw), Pw
      }
      at(ww) {
        const Pw = Array.from(this.$items.keys())[ww];
        return this.$items.get(Pw)
      }
      entries() {
        return this.$items.entries()
      }
      delete(ww) {
        const Pw = this.$items.entries();
        let Uw, Fw;
        for (;
          (Fw = Pw.next()) && !Fw.done;)
          if (ww === Fw.value[1]) {
            Uw = Fw.value[0];
            break
          } if (void 0 === Uw) return !1;
        const Dw = this[Ew];
        if (Dw.isStreamCollection) {
          const ww = Dw.root,
            Pw = this.$items.get(Uw);
          return void 0 !== ww && fP(this, ww, this[pw], Uw), void 0 !== Pw?.[Ew] && ww?.remove(Pw[Ew]), this.deletedItems[Uw] = Pw, this.$items.delete(Uw)
        }
        return this.deletedItems[Uw] = Dw.delete(Uw), this.$items.delete(Uw)
      }
      clear() {
        const ww = this[Ew];
        ww.discard(), ww.forEachChild(((Pw, Uw) => {
          ww.root?.remove(Pw)
        })), this.$items.clear(), ww.operation(Dw.CLEAR)
      } [nw]() {
        const ww = this[Ew];
        if (ww.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((ww => ww?.[nw]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, ww.recycle(), this[pw] = void 0
      }
      has(ww) {
        return Array.from(this.$items.values()).some((Pw => Pw === ww))
      }
      forEach(ww) {
        this.$items.forEach(((Pw, Uw, Fw) => ww(Pw, Uw, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[Ew].pause()
      }
      resumeTracking() {
        this[Ew].resume()
      }
      untracked(ww) {
        return this[Ew].untracked(ww)
      }
      get isTrackingPaused() {
        return this[Ew].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(ww, Pw) {}
      getIndex(ww) {
        return ww
      } [ew](ww) {
        return this.$items.get(ww)
      } [Qw](ww) {
        this.$items.delete(ww)
      } [hw](ww, Pw, Uw) {
        let Fw = null;
        if (this.$items.forEach(((Dw, uw) => {
            ww.has(uw) ? Uw(Dw) : ((Fw ??= []).push(uw), Pw(Dw, uw))
          })), null !== Fw)
          for (let Dw = 0; Dw < Fw.length; Dw++) this[Qw](Fw[Dw])
      } [Ww]() {
        for (const ww in this.deletedItems) delete this.deletedItems[ww]
      }
      _dropView(ww) {
        SP(this, ww)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ww = [];
        return this.forEach(((Pw, Uw) => {
          ww.push("function" === typeof Pw.toJSON ? Pw.toJSON() : Pw)
        })), ww
      }
      clone(ww) {
        let Pw;
        return ww ? Pw = Object.assign(new jF, this) : (Pw = new jF, this.forEach((ww => {
          ww[Ew] ? Pw.add(ww.clone()) : Pw.add(ww)
        }))), Pw
      }
    }
    lP("collection", {
      constructor: jF
    });
    class pF {
      [Ew];
      [pw];
      [Zw];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ww) {
        (this._stream ??= qP()).maxPerTick = ww
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ww) {
        (this._stream ??= qP()).priority = ww
      }
      static[Lw] = xU;
      static[Kw] = XU;
      static COLLECTION_KIND = TU;
      static[tw](ww, Pw, Uw) {
        return !Uw || "string" === typeof ww[Zw] || Uw.isVisible((ww[ew](Pw) ?? ww.deletedItems[Pw])[Ew])
      }
      static is(ww) {
        return void 0 !== ww.set
      }
      constructor(ww) {
        Object.defineProperty(this, Ew, {
          value: new BU(this),
          enumerable: !1,
          writable: !0
        }), this[Zw] = void 0, ww && ww.forEach((ww => this.add(ww)))
      }
      static initializeForDecoder() {
        const ww = Object.create(pF.prototype);
        return ww.$items = new Map, ww.deletedItems = {}, ww.$refId = 0, ww[Zw] = void 0, YU(ww), ww
      }
      add(ww) {
        if (this.has(ww)) return !1;
        const Pw = this.$refId++,
          Uw = this[Ew];
        return this.$items.set(Pw, ww), Uw.isStreamCollection ? void 0 !== Uw.root && mP(this, Uw.root, Pw) : Uw.change(Pw, Dw.ADD), void 0 !== ww[Ew] && ww[Ew].setParent(this, Uw.root, Pw), Pw
      }
      entries() {
        return this.$items.entries()
      }
      delete(ww) {
        const Pw = this.$items.entries();
        let Uw, Fw;
        for (;
          (Fw = Pw.next()) && !Fw.done;)
          if (ww === Fw.value[1]) {
            Uw = Fw.value[0];
            break
          } if (void 0 === Uw) return !1;
        const Dw = this[Ew];
        if (Dw.isStreamCollection) {
          const ww = Dw.root,
            Pw = this.$items.get(Uw);
          return void 0 !== ww && fP(this, ww, this[pw], Uw), void 0 !== Pw?.[Ew] && ww?.remove(Pw[Ew]), this.deletedItems[Uw] = Pw, this.$items.delete(Uw)
        }
        return this.deletedItems[Uw] = Dw.delete(Uw), this.$items.delete(Uw)
      }
      clear() {
        const ww = this[Ew];
        ww.discard(), this.$items.clear(), ww.operation(Dw.CLEAR)
      } [nw]() {
        const ww = this[Ew];
        if (ww.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((ww => ww?.[nw]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, ww.recycle(), this[pw] = void 0
      }
      has(ww) {
        const Pw = this.$items.values();
        let Uw, Fw = !1;
        for (;
          (Uw = Pw.next()) && !Uw.done;)
          if (ww === Uw.value) {
            Fw = !0;
            break
          } return Fw
      }
      forEach(ww) {
        this.$items.forEach(((Pw, Uw, Fw) => ww(Pw, Uw, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[Ew].pause()
      }
      resumeTracking() {
        this[Ew].resume()
      }
      untracked(ww) {
        return this[Ew].untracked(ww)
      }
      get isTrackingPaused() {
        return this[Ew].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(ww, Pw) {}
      getIndex(ww) {
        return ww
      } [ew](ww) {
        return this.$items.get(ww)
      } [Qw](ww) {
        this.$items.delete(ww)
      } [hw](ww, Pw, Uw) {
        let Fw = null;
        if (this.$items.forEach(((Dw, uw) => {
            ww.has(uw) ? Uw(Dw) : ((Fw ??= []).push(uw), Pw(Dw, uw))
          })), null !== Fw)
          for (let Dw = 0; Dw < Fw.length; Dw++) this[Qw](Fw[Dw])
      } [Ww]() {
        for (const ww in this.deletedItems) delete this.deletedItems[ww]
      }
      _dropView(ww) {
        SP(this, ww)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ww = [];
        return this.forEach(((Pw, Uw) => {
          ww.push("function" === typeof Pw.toJSON ? Pw.toJSON() : Pw)
        })), ww
      }
      clone(ww) {
        let Pw;
        return ww ? Pw = Object.assign(new pF, this) : (Pw = new pF, this.forEach((ww => {
          ww[Ew] ? Pw.add(ww.clone()) : Pw.add(ww)
        }))), Pw
      }
    }
    lP("set", {
      constructor: pF
    });
    class oF {
      [Ew];
      [pw];
      [Zw];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(ww) {
        (this._stream ??= qP()).maxPerTick = ww
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(ww) {
        (this._stream ??= qP()).priority = ww
      }
      static $isStream = !0;
      static[Lw] = xU;
      static[Kw] = XU;
      static COLLECTION_KIND = VU;
      static[tw](ww, Pw, Uw) {
        if (!Uw) return !0;
        const Fw = ww[ew](Pw);
        return void 0 !== Fw && Uw.isVisible(Fw[Ew])
      }
      static is(ww) {
        return ww && void 0 !== ww.stream
      }
      constructor() {
        Object.defineProperty(this, Ew, {
          value: new BU(this),
          enumerable: !1,
          writable: !0
        }), this[Zw] = void 0
      }
      static initializeForDecoder() {
        const ww = Object.create(oF.prototype);
        return ww.$items = new Map, ww.$nextPosition = 0, ww._itemIndex = new Map, ww[Zw] = void 0, YU(ww), ww
      }
      add(ww) {
        if (this._itemIndex.has(ww)) return -1;
        const Pw = this.$nextPosition++;
        this.$items.set(Pw, ww), this._itemIndex.set(ww, Pw);
        const Uw = this[Ew].root;
        return void 0 !== ww[Ew] && ww[Ew].setParent(this, Uw, Pw), void 0 !== Uw && mP(this, Uw, Pw), Pw
      }
      remove(ww) {
        const Pw = this._itemIndex.get(ww);
        if (void 0 === Pw) return !1;
        this._itemIndex.delete(ww), this.$items.delete(Pw);
        const Uw = this[Ew].root;
        return void 0 !== Uw && (fP(this, Uw, this[pw], Pw), void 0 !== ww[Ew] && Uw.remove(ww[Ew])), !0
      }
      has(ww) {
        return this._itemIndex.has(ww)
      }
      clear() {
        const ww = this[Ew].root;
        if (void 0 !== ww) {
          ! function(ww, Pw, Uw) {
            const Fw = ww._stream;
            if (void 0 !== Fw) {
              Fw.broadcastPending.clear();
              for (const ww of Fw.sentBroadcast) Fw.broadcastDeletes.add(ww);
              Fw.sentBroadcast.clear(), Pw.forEachActiveView((ww => {
                Fw.pendingByView.get(ww.id)?.clear();
                const Pw = Fw.sentByView.get(ww.id);
                if (void 0 !== Pw && Pw.size > 0) {
                  let Fw = ww.changes.get(Uw);
                  void 0 === Fw && (Fw = new Map, ww.changes.set(Uw, Fw));
                  for (const ww of Pw) Fw.set(ww, Dw.DELETE);
                  Pw.clear()
                }
              }))
            }
          }(this, ww, this[pw]);
          for (const Pw of this.$items.values()) void 0 !== Pw[Ew] && ww.remove(Pw[Ew])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(ww) {
        for (const [Pw, Uw] of this.$items) ww(Uw, Pw, this)
      }
      values() {
        return this.$items.values()
      }
      entries() {
        return this.$items.entries()
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      get length() {
        return this.$items.size
      }
      setIndex(ww, Pw) {}
      getIndex(ww) {
        return ww
      } [ew](ww) {
        return this.$items.get(ww)
      } [Qw](ww) {
        const Pw = this.$items.get(ww);
        void 0 !== Pw && (this._itemIndex.delete(Pw), this.$items.delete(ww))
      } [hw]() {} [Ww]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const ww = [];
        return this.forEach((Pw => {
          ww.push("function" === typeof Pw?.toJSON ? Pw.toJSON() : Pw)
        })), ww
      }
      clone(ww) {
        if (ww) {
          return Object.assign(new oF, this)
        }
        const Pw = new oF;
        return Pw.maxPerTick = this.maxPerTick, this.forEach((ww => {
          Pw.add("function" === typeof ww?.clone ? ww.clone() : ww)
        })), Pw
      }
      _dropView(ww) {
        SP(this, ww)
      }
      _unregister() {}
    }
    lP("stream", {
      constructor: oF
    });
    class LF {
      [Aw] = !0;
      _type;
      _default = void 0;
      _hasDefault = !1;
      _view = void 0;
      _unreliable = !1;
      _patchOnly = !1;
      _deprecated = !1;
      _deprecatedThrows = !0;
      _fullStateOnly = !1;
      _stream = !1;
      _optional = !1;
      _noSync = !1;
      _streamPriority = void 0;
      constructor(ww) {
        this._type = ww
      }
      default (ww) {
        return this._default = ww, this._hasDefault = !0, this
      }
      view(ww) {
        return this._view = ww ?? -1, this
      }
      unreliable() {
        return this._unreliable = !0, this
      }
      patchOnly() {
        return this._patchOnly = !0, this
      }
      fullStateOnly() {
        return this._fullStateOnly = !0, this
      }
      noSync() {
        return this._noSync = !0, this
      }
      stream() {
        const ww = this._type;
        if (ww && "object" === typeof ww && void 0 !== ww.array) throw new Error(HP);
        return this._stream = !0, this
      }
      priority(ww) {
        return this._streamPriority = ww, this
      }
      deprecated() {
        let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = ww, this
      }
      optional() {
        return this._optional = !0, this
      }
      toDefinition() {
        return {
          type: this._type,
          default: this._default,
          hasDefault: this._hasDefault,
          view: this._view,
          unreliable: this._unreliable,
          patchOnly: this._patchOnly,
          deprecated: this._deprecated,
          deprecatedThrows: this._deprecatedThrows,
          fullStateOnly: this._fullStateOnly,
          stream: this._stream,
          optional: this._optional,
          noSync: this._noSync,
          streamPriority: this._streamPriority
        }
      }
    }

    function KF(ww) {
      return null != ww && !0 === ww[Aw]
    }

    function tF(ww) {
      return () => new LF(ww)
    }

    function eF(ww) {
      if (KF(ww)) {
        const Pw = ww._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof Pw?`use the type name instead: t.array("${Pw}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return ww
    }

    function QF(ww) {
      return new LF({
        quantized: kP(ww)
      })
    }
    const hF = Object.freeze({
        string: tF("string"),
        number: tF("number"),
        boolean: tF("boolean"),
        int8: tF("int8"),
        uint8: tF("uint8"),
        int16: tF("int16"),
        uint16: tF("uint16"),
        int32: tF("int32"),
        uint32: tF("uint32"),
        int64: tF("int64"),
        uint64: tF("uint64"),
        float32: tF("float32"),
        float64: tF("float64"),
        bigint64: tF("bigint64"),
        biguint64: tF("biguint64"),
        ref: ww => new LF(ww),
        array: ww => new LF({
          array: eF(ww)
        }),
        map: ww => new LF({
          map: eF(ww)
        }),
        set: ww => new LF({
          set: eF(ww)
        }),
        collection: ww => new LF({
          collection: eF(ww)
        }),
        stream: ww => {
          const Pw = new LF({
            stream: eF(ww)
          });
          return Pw._stream = !0, Pw
        },
        quantized: QF,
        angle: ww => QF({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: ww?.bits ?? 16
        })
      }),
      EF = -1;

    function ZF(ww) {
      return yP.register(ww), ww
    }

    function gF() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EF;
      return function(Pw, Uw) {
        const Fw = rP.initialize(Pw.constructor);
        rP.setTag(Fw, Uw, ww)
      }
    }

    function WF(ww, Pw) {
      const Uw = rP.initialize(ww.constructor);
      rP.setUnreliable(Uw, Pw)
    }

    function nF(ww, Pw) {
      const Uw = rP.initialize(ww.constructor);
      rP.setPatchOnly(Uw, Pw)
    }

    function sF(ww, Pw) {
      const Uw = rP.initialize(ww.constructor);
      rP.setFullStateOnly(Uw, Pw)
    }

    function aF(ww, Pw) {
      return function(Uw, Fw) {
        const Dw = Uw.constructor;
        if (!ww) throw new Error(`${Dw.name}: @type() reference provided for "${Fw}" is undefined. Make sure you don't have any circular dependencies.`);
        ww = OP(ww, `${Dw.name}.${Fw}`), yP.register(Dw);
        const uw = Object.getPrototypeOf(Dw)[Symbol.metadata],
          jw = rP.initialize(Dw);
        let pw = jw[Fw];
        if (void 0 !== jw[pw]) {
          if (jw[pw].deprecated) return;
          if (void 0 !== jw[pw].type) {
            const ww = new Error(`@colyseus/schema: Duplicate '${Fw}' definition on '${Dw.name}'.\nCheck @type() annotation`);
            throw new Error(`${ww.message} ${ww.stack.split("\n")[4].trim()}`)
          }
        } else pw = jw[qw] ?? (uw && uw[qw]) ?? -1, pw++;
        if (Pw && Pw.manual) rP.addField(jw, pw, Fw, ww, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: Pw,
            childType: Uw
          } = RP(ww);
          rP.addField(jw, pw, Fw, ww, lF(Fw, pw, Uw, Pw))
        }
        jw[lw][Fw] && Object.defineProperty(Uw, Fw, jw[lw][Fw]), ("string" === typeof ww || xP(ww)) && (jw[Hw] || Object.defineProperty(jw, Hw, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), jw[Hw][pw] = "string" === typeof ww ? UP[ww] : CP(ww.quantized))
      }
    }
    const AF = {
      number: "number",
      int8: "number",
      uint8: "number",
      int16: "number",
      uint16: "number",
      int32: "number",
      uint32: "number",
      int64: "number",
      uint64: "number",
      float32: "number",
      float64: "number",
      bigint64: "bigint",
      biguint64: "bigint",
      string: "string",
      boolean: "boolean"
    };

    function lF(ww, Pw, Uw, Fw) {
      let uw;
      return uw = Fw ? function(ww, Pw, Uw, Fw) {
        const uw = Fw.constructor === FF,
          jw = Fw.constructor === uF;
        return function(ww) {
          const Fw = this[aw],
            pw = Fw[Pw];
          if (ww !== pw) {
            if (void 0 !== ww && null !== ww) {
              if (!uw || ww instanceof FF)
                if (!jw || ww instanceof uF) ww[Zw] = Uw;
                else {
                  const Pw = new uF;
                  if (Pw[Zw] = Uw, ww instanceof Map) ww.forEach(((ww, Uw) => Pw.set(Uw, ww)));
                  else
                    for (const Uw in ww) Pw.set(Uw, ww[Uw]);
                  ww = Pw
                }
              else {
                const Pw = new FF;
                Pw[Zw] = Uw, Pw.push(...ww), ww = Pw
              }
              const Fw = this[Ew],
                Lw = this.constructor;
              void 0 !== pw && null !== pw && pw[Ew] ? (Fw.root?.remove(pw[Ew]), Lw[ow](Fw, Pw, Dw.DELETE_AND_ADD)) : Lw[ow](Fw, Pw, Dw.ADD), ww[Ew]?.setParent(this, Fw.root, Pw)
            } else void 0 !== pw && null !== pw && this[Ew].delete(Pw);
            Fw[Pw] = ww
          }
        }
      }(0, Pw, Uw, Fw) : "string" === typeof Uw ? function(ww, Pw, Uw) {
        const Fw = AF[Uw],
          uw = "string" === Uw,
          jw = "boolean" === Uw;
        return function(Uw) {
          const pw = this[aw],
            Lw = pw[Pw];
          if (Uw !== Lw) {
            if (void 0 !== Uw && null !== Uw) {
              if (!jw && void 0 !== Fw && typeof Uw !== Fw && (!uw || null !== Uw)) {
                const Pw = Uw && Uw.constructor ? ` (${Uw.constructor.name})` : "";
                throw new bU(`a '${Fw}' was expected, but '${JSON.stringify(Uw)}'${Pw} was provided in ${this.constructor.name}#${ww}`)
              }
              this.constructor[ow](this[Ew], Pw, Dw.ADD)
            } else void 0 !== Lw && null !== Lw && this[Ew].delete(Pw);
            pw[Pw] = Uw
          }
        }
      }(ww, Pw, Uw) : xP(Uw) ? function(ww, Pw, Uw) {
        return function(Fw) {
          const uw = this[aw],
            jw = uw[Pw];
          if (void 0 !== Fw && null !== Fw) {
            if ("number" !== typeof Fw) throw new bU(`a 'number' was expected, but '${JSON.stringify(Fw)}' was provided in ${this.constructor.name}#${ww}`);
            if ((Fw = vP(Uw, GP(Uw, Fw))) === jw) return;
            this.constructor[ow](this[Ew], Pw, Dw.ADD)
          } else {
            if (Fw === jw) return;
            void 0 !== jw && null !== jw && this[Ew].delete(Pw)
          }
          uw[Pw] = Fw
        }
      }(ww, Pw, Uw.quantized) : function(ww, Pw, Uw) {
        return function(Fw) {
          const uw = this[aw],
            jw = uw[Pw];
          if (Fw !== jw) {
            if (void 0 !== Fw && null !== Fw) {
              wF(Fw, Uw, this, ww);
              const uw = this[Ew],
                pw = this.constructor;
              void 0 !== jw && null !== jw && jw[Ew] ? (uw.root?.remove(jw[Ew]), pw[ow](uw, Pw, Dw.DELETE_AND_ADD)) : pw[ow](uw, Pw, Dw.ADD), Fw[Ew]?.setParent(this, uw.root, Pw)
            } else void 0 !== jw && null !== jw && this[Ew].delete(Pw);
            uw[Pw] = Fw
          }
        }
      }(ww, Pw, Uw), {
        get: function() {
          return this[aw][Pw]
        },
        set: uw,
        enumerable: !0,
        configurable: !0
      }
    }

    function dF() {
      let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(Pw, Uw) {
        const Fw = rP.initialize(Pw.constructor);
        rP.setDeprecated(Fw, Uw), ww && (Fw[lw] ??= {}, Fw[lw][Uw] = {
          get: function() {
            throw new Error(`${Uw} is deprecated.`)
          },
          set: function(ww) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(Pw, Uw, Fw[lw][Uw]))
      }
    }
    let HF = !1;

    function qF(ww, Pw, Uw) {
      HF || (HF = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let Fw in Pw) aF(Pw[Fw], Uw)(ww.prototype, Fw);
      return ww
    }

    function MF(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fF;
      if (null == ww || "object" !== typeof ww) throw new Error(`schema(): first argument must be a fields object (got ${typeof ww}).`);
      const Fw = {},
        Dw = {},
        uw = {},
        jw = {},
        pw = (ww, Pw) => {
          if (Pw.hasDefault)((ww, Pw) => {
            "function" === typeof Pw ? jw[ww] = Pw : Pw && "function" === typeof Pw.clone ? jw[ww] = () => Pw.clone() : uw[ww] = Pw
          })(ww, Pw.default);
          else if (!Pw.optional) {
            const Uw = function(ww) {
              if (ww && "object" === typeof ww) {
                if (void 0 !== ww.array) return () => new FF;
                if (void 0 !== ww.map) return () => new uF;
                if (void 0 !== ww.set) return () => new pF;
                if (void 0 !== ww.collection) return () => new jF;
                if (void 0 !== ww.stream) return () => new oF
              } else if ("function" === typeof ww && fF.is(ww) && (!ww.prototype.initialize || 0 === ww.prototype.initialize.length)) return () => new ww
            }(Pw.type);
            Uw && (jw[ww] = Uw)
          }
        },
        ow = {},
        Lw = [],
        Kw = [],
        tw = {},
        ew = [],
        Qw = [],
        hw = {},
        Ew = [];
      for (const aw in ww) {
        const Uw = ww[aw],
          uw = `schema(${Pw?`'${Pw}'`:""}): field '${aw}'`;
        if (KF(Uw)) {
          const ww = Uw.toDefinition();
          if (ww.noSync) {
            if (void 0 !== ww.view || ww.unreliable || ww.patchOnly || ww.fullStateOnly || ww.stream) throw new Error(`${uw} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            pw(aw, ww);
            continue
          }
          if (ww.patchOnly && ww.fullStateOnly) throw new Error(`${uw} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const Pw = OP(ww.type, uw);
          if ("function" === typeof Pw && !fF.is(Pw)) throw new Error(`${uw} is a synced ref to non-Schema class '${Pw.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          Fw[aw] = Pw, void 0 !== ww.view && (ow[aw] = ww.view), ww.unreliable && Lw.push(aw), ww.patchOnly && Kw.push(aw), ww.deprecated && (tw[aw] = ww.deprecatedThrows), ww.fullStateOnly && ew.push(aw), ww.stream && Qw.push(aw), void 0 !== ww.streamPriority && (hw[aw] = ww.streamPriority), ww.optional && Ew.push(aw), pw(aw, ww)
        } else {
          if ("function" !== typeof Uw) throw new Error(`${uw} must be a t.* builder, Schema subclass, or method (got ${typeof Uw}).`);
          fF.is(Uw) ? (Fw[aw] = Uw, Uw.prototype.initialize && 0 !== Uw.prototype.initialize.length || (jw[aw] = () => new Uw)) : Dw[aw] = Uw
        }
      }
      const Zw = ww => {
          for (const Pw in uw) ww[Pw] = uw[Pw];
          for (const Pw in jw) ww[Pw] = jw[Pw]()
        },
        gw = () => {
          const ww = {};
          return Zw(ww), ww
        },
        Ww = "function" === typeof Dw.initialize,
        nw = Dw.initialize ?? Uw._initialize,
        sw = class extends Uw {
          constructor() {
            for (var ww = arguments.length, Pw = new Array(ww), Uw = 0; Uw < ww; Uw++) Pw[Uw] = arguments[Uw];
            const Dw = Pw[0];
            void 0 === Dw ? (super(), Zw(this)) : super(Object.assign(gw(), Ww ? (ww => {
              const Pw = Object.keys(Fw),
                Uw = {};
              for (const Fw in ww) Pw.includes(Fw) || (Uw[Fw] = ww[Fw]);
              return Uw
            })(Dw) : Dw)), nw && new.target === sw && nw.apply(this, Pw)
          }
        };
      Pw && Object.defineProperty(sw, "name", {
        value: Pw
      }), rP.setFields(sw, Fw), sw._getDefaultValues = gw, sw._initialize = nw, Object.assign(sw.prototype, Dw);
      for (const aw in ow) gF(ow[aw])(sw.prototype, aw);
      for (const aw of Lw) WF(sw.prototype, aw);
      for (const aw of Kw) nF(sw.prototype, aw);
      for (const aw in tw) dF(tw[aw])(sw.prototype, aw);
      if (ew.length > 0 || Qw.length > 0) {
        const ww = sw[Symbol.metadata];
        for (const Pw of ew) rP.setFullStateOnly(ww, Pw);
        for (const Pw of Qw) rP.setStream(ww, Pw);
        for (const Pw in hw) rP.setStreamPriority(ww, Pw, hw[Pw])
      }
      if (Ew.length > 0) {
        const ww = sw[Symbol.metadata];
        for (const Pw of Ew) ww[ww[Pw]].optional = !0
      }
      return sw.extend = (ww, Pw) => MF(ww, Pw, sw), sw
    }

    function mF(ww) {
      const Pw = ww[Ew].root,
        Uw = {
          ops: {},
          refs: []
        };
      let Fw = Pw.changes.next;
      for (; Fw;) {
        const ww = Fw.changeTree;
        void 0 !== ww ? (Uw.refs.push(`refId#${ww.ref[pw]}`), ww.forEach(((ww, Pw) => {
          if (ww < 0 || !Pw) return;
          const Fw = Dw[Pw];
          Uw.ops[Fw] || (Uw.ops[Fw] = 0), Uw.ops[Fw]++
        })), Fw = Fw.next) : Fw = Fw.next
      }
      return Uw
    }
    class fF {
      static[Lw] = iU;
      static[Kw] = IU;
      [pw];
      [aw];
      static initialize(ww) {
        Object.defineProperty(ww, Ew, {
          value: new BU(ww),
          enumerable: !1,
          writable: !0
        }), ww[aw] = []
      }
      static initializeForDecoder() {
        const ww = Object.create(this.prototype);
        return YU(ww), ww[aw] = [], ww
      }
      static reset(ww) {
        const Pw = ww?.[Ew];
        if (void 0 === Pw || "function" !== typeof Pw.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== Pw.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${ww.constructor.name}) with multiple parents.`);
        ww[nw]()
      } [nw]() {
        const ww = this.constructor[Symbol.metadata],
          Pw = ww?.[Mw] ?? [],
          Uw = this[aw];
        for (let Fw = 0; Fw < Pw.length; Fw++) {
          const ww = Uw[Pw[Fw]];
          ww?.[nw]?.()
        }
        this[Ew].recycle(), this[pw] = void 0
      }
      static is(ww) {
        const Pw = ww[Symbol.metadata];
        return "object" === typeof Pw && null !== Pw
      }
      static isSchema(ww) {
        return "function" === typeof ww?.assign
      }
      static[ow](ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Dw.ADD;
        ww.change(Pw, Uw)
      }
      static[tw](ww, Pw, Uw) {
        const Fw = ww.constructor[Symbol.metadata],
          Dw = Fw[Pw]?.tag;
        return void 0 === Uw ? void 0 === Dw : void 0 === Dw || (Dw === EF ? Uw.isChangeTreeVisible(ww[Ew]) : Uw.hasTagOnTree(ww[Ew], Dw))
      }
      constructor(ww) {
        fF.initialize(this), ww && fF.assignProps(this, ww)
      }
      assign(ww) {
        return fF.assignProps(this, ww), this
      }
      static assignProps(ww, Pw) {
        const Uw = ww.constructor[Symbol.metadata];
        if (Uw && void 0 !== Uw[qw])
          for (let Dw = 0; Dw <= Uw[qw]; Dw++) {
            const Fw = Uw[Dw];
            if (!Fw) continue;
            const uw = Pw[Fw.name];
            void 0 !== uw && (ww[Fw.name] = uw)
          }
        const Fw = Object.keys(Pw);
        for (let Dw = 0; Dw < Fw.length; Dw++) {
          const uw = Fw[Dw];
          Uw && void 0 !== Uw[uw] || (ww[uw] = Pw[uw])
        }
      }
      restore(ww) {
        const Pw = this.constructor[Symbol.metadata];
        for (const Uw in Pw) {
          const Fw = Pw[Uw],
            Dw = Fw.name,
            uw = Fw.type,
            jw = ww[Dw];
          if (void 0 !== jw && null !== jw)
            if ("string" === typeof uw) this[Dw] = jw;
            else if (fF.is(uw)) {
            const ww = new uw;
            ww.restore(jw), this[Dw] = ww
          } else if ("object" === typeof uw) {
            const ww = Object.keys(uw)[0],
              Pw = uw[ww];
            if ("map" === ww) {
              const ww = this[Dw];
              for (const Uw in jw)
                if (fF.is(Pw)) {
                  const Fw = new Pw;
                  Fw.restore(jw[Uw]), ww.set(Uw, Fw)
                } else ww.set(Uw, jw[Uw])
            } else if ("array" === ww) {
              const ww = this[Dw];
              for (let Uw = 0; Uw < jw.length; Uw++)
                if (fF.is(Pw)) {
                  const Fw = new Pw;
                  Fw.restore(jw[Uw]), ww.push(Fw)
                } else ww.push(jw[Uw])
            }
          }
        }
        return this
      }
      setDirty(ww, Pw) {
        const Uw = this.constructor[Symbol.metadata];
        this[Ew].change(Uw[Uw[ww]].index, Pw)
      }
      pauseTracking() {
        this[Ew].pause()
      }
      resumeTracking() {
        this[Ew].resume()
      }
      untracked(ww) {
        return this[Ew].untracked(ww)
      }
      get isTrackingPaused() {
        return this[Ew].paused
      }
      clone() {
        const ww = Object.create(this.constructor.prototype);
        fF.initialize(ww);
        const Pw = this.constructor[Symbol.metadata];
        for (const Uw in Pw) {
          const Fw = Pw[Uw].name;
          "object" === typeof this[Fw] && "function" === typeof this[Fw]?.clone ? ww[Fw] = this[Fw].clone() : ww[Fw] = this[Fw]
        }
        return ww
      }
      toJSON() {
        const ww = {},
          Pw = this.constructor[Symbol.metadata];
        for (const Uw in Pw) {
          const Fw = Pw[Uw],
            Dw = Fw.name;
          Fw.deprecated || null === this[Dw] || "undefined" === typeof this[Dw] || (ww[Dw] = "function" === typeof this[Dw].toJSON ? this[Dw].toJSON() : this[Dw])
        }
        return ww
      }
      discardAllChanges() {
        this[Ew].discardAll()
      } [ew](ww) {
        return this[this.constructor[Symbol.metadata][ww].name]
      } [Qw](ww) {
        this[this.constructor[Symbol.metadata][ww].name] = void 0
      }
      static debugRefIds(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Fw = arguments.length > 3 ? arguments[3] : void 0,
          Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const uw = Pw ? ` - ${JSON.stringify(ww.toJSON())}` : "",
          jw = ww[Ew],
          ow = ww[pw],
          Lw = Fw ? Fw.root.refCount[ow] : jw.refCount,
          Kw = Lw > 1 ? ` [\xd7${Lw}]` : "";
        let tw = `${function(ww){return new Array(ww).fill(0).map(((Pw,Uw)=>Uw===ww-1?"\u2514\u2500 ":"   ")).join("")}(Uw)}${Dw}${ww.constructor.name} (refId: ${ow})${Kw}${uw}\n`;
        return jw.forEachChild(((Dw, uw) => {
          let jw = uw;
          "number" === typeof uw && ww.$indexes && (jw = ww.$indexes.get(uw) ?? uw);
          const pw = void 0 !== ww.forEach && void 0 !== jw ? `["${jw}"]: ` : "";
          tw += this.debugRefIds(Dw.ref, Pw, Uw + 1, Fw, pw)
        })), tw
      }
      static debugRefIdEncodingOrder(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const Uw = [],
          Fw = ww[Ew];
        if ("changes" === Pw) {
          let ww = Fw.root.changes?.next;
          for (; ww;) ww.changeTree && Uw.push(ww.changeTree.ref[pw]), ww = ww.next;
          return Uw
        }
        const Dw = "allFilteredChanges" === Pw,
          uw = new Set,
          jw = ww => {
            uw.has(ww) || (uw.add(ww), ww.isFiltered === Dw && Uw.push(ww.ref[pw]), ww.forEachChild(((ww, Pw) => jw(ww))))
          };
        return jw(Fw), Uw
      }
      static debugRefIdsFromDecoder(ww) {
        return this.debugRefIds(ww.state, !1, 0, ww)
      }
      static debugChanges(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const Uw = ww[Ew],
          Fw = Pw ? "allChanges" : "changes";
        let uw = `${ww.constructor.name} (${ww[pw]}) -> .${Fw}:\n`;
        return Pw ? Uw.forEachLive((ww => {
          uw += `- [${ww}]: ADD (${JSON.stringify(Uw.getValue(Number(ww),!0))})\n`
        })) : Uw.forEach(((ww, Pw) => {
          ww < 0 || !Pw || (uw += `- [${ww}]: ${Dw[Pw]} (${JSON.stringify(Uw.getValue(Number(ww),!1))})\n`)
        })), uw
      }
    }
    uw(fF);
    const BF = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class zF {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const ww = {};
        for (const Pw in this.changeTrees) ww[Pw] = this.changeTrees[Pw].refCount;
        return ww
      }
      changes = {
        next: void 0,
        tail: void 0,
        nextPosition: 0
      };
      unreliableChanges = {
        next: void 0,
        tail: void 0,
        nextPosition: 0
      };
      pendingFilterRefresh = [];
      enqueueFilterRefresh(ww) {
        this.types.hasFilters && (ww.flags & mU || (ww.flags |= mU, this.pendingFilterRefresh.push(ww)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(ww) {
        this._freeViewIds.push(ww)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(ww) {
        this.activeViews.set(ww.id, new WeakRef(ww))
      }
      unregisterView(ww) {
        this.activeViews.delete(ww.id);
        const Pw = ww.id;
        for (const Uw of this.streamTrees) Uw._dropView(Pw)
      }
      forEachActiveView(ww) {
        for (const [Pw, Uw] of this.activeViews) {
          const Fw = Uw.deref();
          if (void 0 !== Fw) ww(Fw);
          else {
            this.activeViews.delete(Pw);
            for (const ww of this.streamTrees) ww._dropView(Pw)
          }
        }
      }
      registerStream(ww) {
        this.streamTrees.add(ww)
      }
      unregisterStream(ww) {
        this.streamTrees.delete(ww)
      }
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = ww, this.nextUniqueId = Pw
      }
      add(ww) {
        const Pw = ww.ref;
        void 0 === Pw[pw] && (BF.value = this.nextUniqueId++, Object.defineProperty(Pw, pw, BF));
        const Uw = Pw[pw],
          Fw = void 0 === this.changeTrees[Uw];
        Fw && (this.changeTrees[Uw] = ww), ww.needsRestage && (ww.needsRestage = !1, ww.forEachLiveWithCtx(ww, FU));
        const Dw = Fw ? 0 : ww.refCount;
        return ww.refCount = Dw + 1, Dw > 0 && this.enqueueFilterRefresh(ww), Fw
      }
      remove(ww) {
        const Pw = ww.refCount - 1;
        if (Pw <= 0) {
          if (ww.root = void 0, delete this.changeTrees[ww.ref[pw]], ww.isStreamCollection) {
            const Pw = ww.ref;
            Pw._unregister?.(), this.unregisterStream(Pw)
          }
          this.removeFromQueue(ww), this.removeFromUnreliableQueue(ww), ww.refCount = 0, ww.needsRestage = !0, ww.forEachChild(((Pw, Uw) => {
            Pw.removeParent(ww.ref) && (void 0 === Pw.parentRef || Pw.refCount > 0 ? this.remove(Pw) : this.moveNextToParent(Pw))
          }))
        } else ww.refCount = Pw, this.enqueueFilterRefresh(ww), this.recursivelyMoveNextToParent(ww);
        return Pw
      }
      recursivelyMoveNextToParent(ww) {
        this.moveNextToParent(ww), ww.forEachChild(((ww, Pw) => this.recursivelyMoveNextToParent(ww)))
      }
      moveNextToParent(ww) {
        ww.changesNode && this._moveNextToParentInList(this.changes, ww, ww.changesNode, "changesNode"), ww.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, ww, ww.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(ww, Pw, Uw, Fw) {
        const Dw = Pw.parent;
        if (!Dw || !Dw[Ew]) return;
        const uw = Dw[Ew][Fw];
        uw && uw !== Uw && (Uw.position > uw.position || (Uw.prev ? Uw.prev.next = Uw.next : ww.next = Uw.next, Uw.next ? Uw.next.prev = Uw.prev : ww.tail = Uw.prev, Uw.prev = ww.tail, Uw.next = void 0, ww.tail.next = Uw, ww.tail = Uw, Uw.position = ww.nextPosition++))
      }
      enqueueChangeTree(ww) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww.changesNode) || (ww.changesNode = this._appendToList(this.changes, ww))
      }
      enqueueUnreliable(ww) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww.unreliableChangesNode) || (ww.unreliableChangesNode = this._appendToList(this.unreliableChanges, ww))
      }
      _appendToList(ww, Pw) {
        const Uw = this._nodePool;
        let Fw;
        return Uw.length > 0 ? (Fw = Uw.pop(), Fw.changeTree = Pw, Fw.next = void 0, Fw.prev = void 0) : Fw = {
          changeTree: Pw,
          next: void 0,
          prev: void 0,
          position: 0
        }, ww.next ? (Fw.prev = ww.tail, ww.tail.next = Fw, ww.tail = Fw) : (ww.nextPosition = 0, ww.next = Fw, ww.tail = Fw), Fw.position = ww.nextPosition++, Fw
      }
      releaseNode(ww) {
        ww.changeTree = void 0, ww.prev = void 0, ww.next = void 0, this._nodePool.push(ww)
      }
      removeFromQueue(ww) {
        return this._removeNode(this.changes, ww, ww.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(ww) {
        return this._removeNode(this.unreliableChanges, ww, ww.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(ww, Pw, Uw, Fw) {
        return !(!Uw || Uw.changeTree !== Pw) && (Uw.prev ? Uw.prev.next = Uw.next : ww.next = Uw.next, Uw.next ? Uw.next.prev = Uw.prev : ww.tail = Uw.prev, Pw[Fw] = void 0, this.releaseNode(Uw), !0)
      }
    }

    function YF(ww, Pw) {
      if (-1 === Pw || Pw >= ww.length) return !1;
      const Uw = ww.length - 1;
      for (let Fw = Pw; Fw < Uw; Fw++) ww[Fw] = ww[Fw + 1];
      return ww.length = Uw, !0
    }

    function SF(ww, Pw, Uw) {
      const Fw = ~Uw,
        Dw = ww.changeTrees;
      for (const uw in Dw) {
        const ww = Dw[uw],
          Uw = ww.visibleViews;
        void 0 !== Uw && Pw < Uw.length && (Uw[Pw] &= Fw);
        const jw = ww.subscribedViews;
        void 0 !== jw && Pw < jw.length && (jw[Pw] &= Fw);
        const pw = ww.tagViews;
        void 0 !== pw && pw.forEach((ww => {
          Pw < ww.length && (ww[Pw] &= Fw)
        }))
      }
    }
    const iF = new FinalizationRegistry((ww => {
      let {
        root: Pw,
        id: Uw,
        slot: Fw,
        bit: Dw
      } = ww;
      SF(Pw, Fw, Dw), Pw.activeViews.delete(Uw);
      for (const uw of Pw.streamTrees) uw._dropView(Uw);
      Pw.releaseViewId(Uw)
    }));

    function kF(ww) {
      if (void 0 === ww) return "undefined";
      if (null === ww) return "null";
      const Pw = typeof ww;
      return "string" === Pw ? JSON.stringify(ww.length > 30 ? `${ww.slice(0,30)}\u2026` : ww) : "object" !== Pw && "function" !== Pw ? `${Pw} ${String(ww)}` : Array.isArray(ww) ? `Array(${ww.length})` : ww.constructor?.name ?? "Object"
    }
    class xF {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = ww, ww && (this.items = [])
      }
      _bindRoot(ww) {
        void 0 === this._root && (this._root = ww, this.id = ww.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), ww.registerView(this), iF.register(this, {
          root: ww,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), SF(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), iF.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(ww) {
        const Pw = ww.visibleViews,
          Uw = this._slot;
        return void 0 !== Pw && Uw < Pw.length && 0 !== (Pw[Uw] & this._bit)
      }
      markVisible(ww) {
        const Pw = this._slot;
        let Uw = ww.visibleViews;
        for (void 0 === Uw && (Uw = ww.visibleViews = []); Uw.length <= Pw;) Uw.push(0);
        Uw[Pw] |= this._bit
      }
      unmarkVisible(ww) {
        const Pw = ww.visibleViews;
        if (void 0 === Pw) return;
        const Uw = this._slot;
        Uw < Pw.length && (Pw[Uw] &= ~this._bit)
      }
      isSubscribed(ww) {
        const Pw = ww.subscribedViews,
          Uw = this._slot;
        return void 0 !== Pw && Uw < Pw.length && 0 !== (Pw[Uw] & this._bit)
      }
      _setSubscribed(ww) {
        const Pw = this._slot;
        let Uw = ww.subscribedViews;
        for (void 0 === Uw && (Uw = ww.subscribedViews = []); Uw.length <= Pw;) Uw.push(0);
        Uw[Pw] |= this._bit
      }
      _clearSubscribed(ww) {
        const Pw = ww.subscribedViews;
        if (void 0 === Pw) return;
        const Uw = this._slot;
        Uw < Pw.length && (Pw[Uw] &= ~this._bit)
      }
      hasTagOnTree(ww, Pw) {
        const Uw = ww.tagViews;
        if (void 0 === Uw) return !1;
        const Fw = this._slot,
          Dw = this._bit;
        for (let uw = Pw; 0 !== uw; uw &= uw - 1) {
          const ww = Uw.get(uw & -uw);
          if (void 0 !== ww && Fw < ww.length && 0 !== (ww[Fw] & Dw)) return !0
        }
        return !1
      }
      addTag(ww, Pw) {
        if (Pw === EF) return;
        let Uw = ww.tagViews;
        void 0 === Uw && (Uw = ww.tagViews = new Map);
        const Fw = this._slot,
          Dw = this._bit;
        for (let uw = Pw; uw > 0; uw &= uw - 1) {
          const ww = uw & -uw;
          let Pw = Uw.get(ww);
          for (void 0 === Pw && (Pw = [], Uw.set(ww, Pw)); Pw.length <= Fw;) Pw.push(0);
          Pw[Fw] |= Dw
        }
      }
      removeTag(ww, Pw) {
        if (Pw === EF) return;
        const Uw = ww.tagViews;
        if (void 0 === Uw) return;
        const Fw = this._slot,
          Dw = ~this._bit;
        for (let uw = Pw; uw > 0; uw &= uw - 1) {
          const ww = Uw.get(uw & -uw);
          void 0 !== ww && Fw < ww.length && (ww[Fw] &= Dw)
        }
      }
      removeAllTagsOnTree(ww) {
        const Pw = ww.tagViews;
        if (void 0 === Pw) return;
        const Uw = this._slot,
          Fw = ~this._bit;
        Pw.forEach((ww => {
          Uw < ww.length && (ww[Uw] &= Fw)
        }))
      }
      add(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EF,
          Uw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(ww, Pw, Uw, !1)
      }
      _addImmediate(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EF;
        this._add(ww, Pw, !0, !0)
      }
      _add(ww, Pw, Uw, Fw) {
        const uw = ww?.[Ew];
        if (!uw) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${kF(ww)}`), !1;
        const jw = uw.parent;
        if (!jw && 0 !== ww[pw]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${uw.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== uw.root && this._bindRoot(uw.root);
        const ow = jw?.[Ew];
        if (!Fw && ow?.isStreamCollection) return YP(jw, this.id, uw.parentIndex), !0;
        const Lw = ww.constructor[Symbol.metadata],
          Kw = this.isVisible(uw);
        if (!this.iterable || !Uw || Kw && -1 !== this.items.indexOf(ww) || this.items.push(ww), this.markVisible(uw), Uw && jw && this.addParentOf(uw, Pw), !Fw && uw.isStreamCollection) return !0;
        if (Pw === EF && uw.isNew) return this._markSubtreeVisible(uw, Pw), !1;
        let tw = this.changes.get(ww[pw]);
        void 0 === tw && (tw = new Map, this.changes.set(ww[pw], tw));
        let ew = !1;
        const Qw = uw.encDescriptor.tags;
        if (uw.forEachChild(((ww, Uw) => {
            const Fw = Qw[Uw];
            if (void 0 !== Fw) {
              if (!(Fw === EF || Pw !== EF && 0 !== (Fw & Pw))) return
            }
            this.add(ww.ref, Pw, !1) && (ew = !0)
          })), Pw !== EF) {
          this.addTag(uw, Pw);
          const ww = Lw?.[fw];
          if (void 0 !== ww)
            for (let Uw = Pw; Uw > 0; Uw &= Uw - 1) ww[Uw & -Uw]?.forEach((ww => {
              uw.getChange(ww) !== Dw.DELETE && tw.set(ww, Dw.ADD)
            }))
        }
        if ((Pw === EF || !Kw) && (!uw.isNew || ew))
          if (uw.isArray && "string" !== typeof uw.refTarget[Zw]) uw.refTarget.items.length > 0 && (tw.set(-1, Dw.ADD), ew = !0);
          else {
            const ww = uw.encDescriptor.tags;
            uw.forEachLive((Uw => {
              const Fw = ww[Uw];
              (void 0 === Fw || Fw === EF || Pw !== EF && 0 !== (Fw & Pw)) && (tw.set(Uw, Dw.ADD), ew = !0)
            }))
          } return ew
      }
      _markSubtreeVisible(ww, Pw) {
        const Uw = ww.encDescriptor.tags;
        ww.forEachChild(((ww, Fw) => {
          const Dw = Uw[Fw];
          if (void 0 !== Dw) {
            if (!(Dw === EF || Pw !== EF && 0 !== (Dw & Pw))) return
          }
          ww.isNew ? (this.markVisible(ww), this._markSubtreeVisible(ww, Pw)) : this._add(ww.ref, Pw, !1, !1)
        }))
      }
      addParentOf(ww, Pw) {
        const Uw = ww.parent[Ew],
          Fw = ww.parentIndex;
        this.isVisible(Uw) || this.markVisible(Uw);
        const uw = Uw.parent?.[Ew];
        if (uw && this.addParentOf(Uw, Pw), Uw.hasFilteredFields && Uw.getChange(Fw) !== Dw.DELETE) {
          let uw = this.changes.get(Uw.ref[pw]);
          void 0 === uw && (uw = new Map, this.changes.set(Uw.ref[pw], uw));
          const jw = Uw.encDescriptor.tags[Fw];
          void 0 !== jw && jw !== EF && 0 !== (jw & Pw) && this.addTag(Uw, Pw), uw.set(Uw.isArray ? ww : Fw, Dw.ADD)
        }
      }
      _touchAncestorsOf(ww) {
        let Pw = ww.parent?.[Ew];
        if (void 0 === Pw) return;
        const Uw = [];
        for (; void 0 !== Pw;) {
          if (Pw.hasFilteredFields) {
            const ww = Pw.ref[pw];
            if (this.changes.has(ww)) break;
            Uw.push(Pw)
          }
          Pw = Pw.parent?.[Ew]
        }
        for (let Fw = Uw.length - 1; Fw >= 0; Fw--) this.changes.set(Uw[Fw].ref[pw], new Map)
      }
      remove(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EF,
          Uw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Fw = ww?.[Ew];
        if (!Fw) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${kF(ww)}`), this;
        const uw = Fw.parent?.[Ew];
        if (uw?.isStreamCollection) return this.unmarkVisible(Fw), this.iterable && !Uw && YF(this.items, this.items.indexOf(ww)),
          function(ww, Pw, Uw, Fw, uw) {
            const jw = ww._stream;
            if (void 0 === jw) return !1;
            const pw = jw.pendingByView.get(Pw);
            if (pw?.has(Fw)) return pw.delete(Fw), !1;
            const ow = jw.sentByView.get(Pw);
            if (ow?.has(Fw)) {
              ow.delete(Fw);
              let ww = uw.get(Uw);
              return void 0 === ww && (ww = new Map, uw.set(Uw, ww)), ww.set(Fw, Dw.DELETE), !0
            }
          }(Fw.parent, this.id, Fw.parent[pw], Fw.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(Fw), this;
        if (Fw.isStreamCollection) {
          this.unmarkVisible(Fw), this.iterable && !Uw && YF(this.items, this.items.indexOf(ww));
          const Pw = Fw.ref,
            uw = Pw._stream;
          if (void 0 !== uw) {
            uw.pendingByView.get(this.id)?.clear();
            const ww = uw.sentByView.get(this.id);
            if (void 0 !== ww && ww.size > 0) {
              const Uw = Pw[pw];
              let Fw = this.changes.get(Uw);
              void 0 === Fw && (Fw = new Map, this.changes.set(Uw, Fw));
              for (const Pw of ww) Fw.set(Pw, Dw.DELETE);
              ww.clear()
            }
          }
          return this
        }
        this.unmarkVisible(Fw), this.iterable && !Uw && YF(this.items, this.items.indexOf(ww));
        const jw = Fw.ref,
          ow = jw.constructor[Symbol.metadata],
          Lw = jw[pw];
        this._touchAncestorsOf(Fw);
        let Kw = this.changes.get(Lw);
        if (void 0 === Kw && (Kw = new Map, this.changes.set(Lw, Kw)), Pw === EF) {
          const ww = Fw.parent;
          if (ww && !rP.isValidInstance(ww) && Fw.isFiltered) {
            const Pw = uw.isArray ? Fw : Fw.parentIndex,
              Uw = ww[pw];
            let jw = this.changes.get(Uw);
            void 0 === jw ? (jw = new Map, this.changes.set(Uw, jw)) : jw.get(Pw) === Dw.ADD && this._dropPendingEntries(Fw), jw.set(Pw, Dw.DELETE), this._recursiveDeleteVisibleChangeTree(Fw)
          } else ow?.[mw]?.forEach((ww => this._removeViewField(Fw, Kw, ww)))
        } else {
          const ww = ow?.[fw];
          if (void 0 !== ww)
            for (let Uw = Pw; Uw > 0; Uw &= Uw - 1) ww[Uw & -Uw]?.forEach((ww => this._removeViewField(Fw, Kw, ww)))
        }
        return void 0 === Pw ? this.removeAllTagsOnTree(Fw) : this.removeTag(Fw, Pw), this
      }
      has(ww) {
        return this.isVisible(ww[Ew])
      }
      hasTag(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EF;
        return this.hasTagOnTree(ww[Ew], Pw)
      }
      subscribe(ww, Pw) {
        const Uw = ww?.[Ew];
        if (!Uw) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${kF(ww)}`), this;
        if (void 0 === this._root && void 0 !== Uw.root && this._bindRoot(Uw.root), void 0 !== Pw)
          if (Uw.isStreamCollection) {
            const Uw = MP(ww);
            null === Pw ? Uw.priorityByView?.delete(this.id) : (Uw.priorityByView ??= new Map).set(this.id, Pw)
          } else {
            const Pw = ww?.constructor?.name ?? "collection",
              Fw = Uw.parent;
            if (void 0 === Fw) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${Pw} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const ww = Fw?.constructor?.[Symbol.metadata]?.[Uw.parentIndex]?.name,
                Dw = ww ? `${Fw.constructor.name}#${ww}` : Pw;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${Dw} is a ${Pw}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(Uw)) return this;
        const Fw = void 0 !== Uw.parent && !this.isVisible(Uw);
        if (Fw ? (this.addParentOf(Uw, EF), this._add(ww, EF, !1, !1)) : this.markVisible(Uw), this._setSubscribed(Uw), Uw.isStreamCollection) {
          const Pw = ww;
          Uw.forEachChild(((ww, Uw) => {
            YP(Pw, this.id, Uw)
          }))
        } else Fw || Uw.forEachChild((ww => {
          this.markVisible(ww)
        }));
        return this
      }
      unsubscribe(ww) {
        const Pw = ww?.[Ew];
        if (!Pw) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${kF(ww)}`), this;
        if (!this.isSubscribed(Pw)) return this;
        this._clearSubscribed(Pw);
        const Uw = Pw.ref[pw];
        if (Pw.isStreamCollection) {
          const Pw = ww._stream;
          if (void 0 !== Pw) {
            Pw.pendingByView.get(this.id)?.clear();
            const ww = Pw.sentByView.get(this.id);
            if (void 0 !== ww && ww.size > 0) {
              let Pw = this.changes.get(Uw);
              void 0 === Pw && (Pw = new Map, this.changes.set(Uw, Pw));
              for (const Uw of ww) Pw.set(Uw, Dw.DELETE);
              ww.clear()
            }
          }
        } else {
          const ww = Pw.isArray;
          let Fw = this.changes.get(Uw);
          Pw.forEachChild(((Pw, uw) => {
            void 0 === Fw && (Fw = new Map, this.changes.set(Uw, Fw)), Fw.set(ww ? Pw : uw, Dw.DELETE), this.unmarkVisible(Pw)
          }))
        }
        return this.unmarkVisible(Pw), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let ww = 0, Pw = this.items.length; ww < Pw; ww++) this.remove(this.items[ww], EF, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(ww) {
        let Pw = this.isVisible(ww);
        if (!Pw && ww.isVisibilitySharedWithParent)
          if (this.isVisible(ww.parent[Ew])) this.markVisible(ww), Pw = !0;
          else
            for (let Uw = ww.extraParents; void 0 !== Uw; Uw = Uw.next) {
              const Fw = Uw.ref[Ew];
              if (Fw.isFiltered && this.isVisible(Fw)) {
                this.markVisible(ww), Pw = !0;
                break
              }
            }
        return Pw
      }
      _recursiveDeleteVisibleChangeTree(ww) {
        ww.forEachChild((ww => {
          this.unmarkVisible(ww), this._recursiveDeleteVisibleChangeTree(ww)
        }))
      }
      _dropPendingEntries(ww) {
        this.changes.delete(ww.ref[pw]), ww.forEachChild((ww => this._dropPendingEntries(ww)))
      }
      _removeViewField(ww, Pw, Uw) {
        const Fw = Pw.get(Uw) === Dw.ADD;
        Pw.set(Uw, Dw.DELETE);
        const uw = ww.ref[ww.encDescriptor.names[Uw]],
          jw = uw?.[Ew];
        jw && (this.unmarkVisible(jw), this._recursiveDeleteVisibleChangeTree(jw), Fw && this._dropPendingEntries(jw))
      }
    }

    function GF(ww) {
      ww.structSwitchEmitted || (ww.shouldEmitSwitch && (ww.buffer[ww.it.offset++] = 255, UP.number(ww.buffer, ww.ref[pw], ww.it)), ww.structSwitchEmitted = !0)
    }

    function vF(ww, Pw) {
      RF(ww, Pw, Dw.ADD)
    }

    function CF(ww, Pw) {
      if (Pw._fullSyncGen === ww.gen) return;
      Pw._fullSyncGen = ww.gen;
      if (!ww.hasView || ww.view.isChangeTreeVisible(Pw)) {
        const Uw = Pw.encDescriptor;
        ww.changeTree = Pw, ww.ref = Pw.ref, ww.encoder = Uw.encoder, ww.filter = Uw.filter, ww.metadata = Uw.metadata, ww.treeIsFiltered = Pw.isFiltered, ww.isSchema = Uw.isSchema, ww.filterBitmask = Uw.filterBitmask, ww.tags = Uw.tags, ww.structSwitchEmitted = !1, ww.shouldEmitSwitch = ww.hasView || ww.it.offset > ww.initialOffset || Pw !== ww.rootChangeTree, Pw.isArray && Pw.collDirty.size > 0 && (Pw.flags |= 512), uU(Pw, ww, vF)
      }
      WU(Pw, ww, yF)
    }

    function yF(ww, Pw, Uw) {
      CF(ww, Pw)
    }

    function RF(ww, Pw, Uw) {
      if (Pw < 0) {
        if (ww.treeIsFiltered !== ww.emitFiltered) return;
        return GF(ww), void(ww.buffer[ww.it.offset++] = 255 & Math.abs(Pw))
      }
      if ((ww.isSchema ? ww.treeIsFiltered || (Pw < 32 ? 0 !== (ww.filterBitmask & 1 << Pw) : void 0 !== ww.tags[Pw]) : ww.treeIsFiltered) !== ww.emitFiltered) return;
      const Fw = ww.isEncodeAll ? Dw.ADD : Uw;
      void 0 !== Fw && (void 0 === ww.filter || ww.filter(ww.ref, Pw, ww.view)) && (GF(ww), ww.encoder(ww.self, ww.buffer, ww.changeTree, Pw, Fw, ww.it, ww.isEncodeAll, ww.hasView, ww.metadata))
    }

    function OF(ww, Pw) {
      const Uw = new Uint8Array(ww.length + Pw.length);
      return Uw.set(ww, 0), Uw.set(Pw, ww.length), Uw
    }
    class cF {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(cF.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(ww, Pw) {
        this.context = yP.cache(ww.constructor), this.root = Pw ?? new zF(this.context), this.setState(ww)
      }
      setState(ww) {
        this.state = ww, this.state[Ew].setRoot(this.root)
      }
      _encodeCtx = {
        self: void 0,
        buffer: void 0,
        it: void 0,
        changeTree: void 0,
        ref: void 0,
        encoder: void 0,
        filter: void 0,
        metadata: void 0,
        view: void 0,
        isEncodeAll: !1,
        hasView: !1,
        treeIsFiltered: !1,
        isSchema: !1,
        emitFiltered: !1,
        filterBitmask: 0,
        tags: void 0,
        structSwitchEmitted: !1,
        isRootTree: !1,
        shouldEmitSwitch: !1,
        gen: 0,
        initialOffset: 0,
        rootChangeTree: void 0
      };
      _fullSyncGen = 0;
      encode() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Pw = arguments.length > 1 ? arguments[1] : void 0,
          Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ww.offset;
        return this._encodeChannel(ww, Pw, Uw, Fw, !1)
      }
      encodeUnreliable() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Pw = arguments.length > 1 ? arguments[1] : void 0,
          Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ww.offset;
        return this._encodeChannel(ww, Pw, Uw, Fw, !0)
      }
      _encodeChannel(ww, Pw, Uw, Fw, Dw) {
        this.root.pendingFilterRefresh.length > 0 && pU(this.root);
        const uw = void 0 !== Pw,
          jw = this.state[Ew],
          pw = this._encodeCtx;
        pw.self = this, pw.buffer = Uw, pw.it = ww, pw.view = Pw, pw.isEncodeAll = !1, pw.hasView = uw, pw.emitFiltered = uw;
        let ow = Dw ? this.root.unreliableChanges : this.root.changes;
        for (; ow = ow.next;) {
          const Uw = ow.changeTree;
          if (uw && !Pw.isChangeTreeVisible(Uw)) continue;
          const Lw = Dw ? Uw.unreliableRecorder : Uw;
          if (!Lw || !Lw.has()) continue;
          const Kw = Uw.encDescriptor;
          pw.changeTree = Uw, pw.ref = Uw.ref, pw.encoder = Kw.encoder, pw.filter = Kw.filter, pw.metadata = Kw.metadata, pw.treeIsFiltered = Uw.isFiltered, pw.isSchema = Kw.isSchema, pw.filterBitmask = Kw.filterBitmask, pw.tags = Kw.tags, pw.structSwitchEmitted = !1, pw.isRootTree = Uw === jw, pw.shouldEmitSwitch = uw || ww.offset > Fw || !pw.isRootTree, Lw.forEachWithCtx(pw, RF)
        }
        return Dw || uw || !this._isStreamBroadcastMode || this._emitStreamBroadcast(Uw, ww), ww.offset > Uw.byteLength ? (Uw = this._resizeBuffer(Uw, ww.offset), ww.offset = Fw, this._encodeChannel(ww, Pw, Uw, Fw, Dw)) : Uw.subarray(0, ww.offset)
      }
      encodeFullSync(ww, Pw, Uw, Fw) {
        let Dw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ww.offset;
        this.root.pendingFilterRefresh.length > 0 && pU(this.root);
        const uw = void 0 !== Fw,
          jw = this.state[Ew],
          pw = this._encodeCtx;
        return pw.self = this, pw.buffer = Pw, pw.it = ww, pw.view = Fw, pw.isEncodeAll = !0, pw.hasView = uw, pw.emitFiltered = Uw, pw.gen = ++this._fullSyncGen, pw.initialOffset = Dw, pw.rootChangeTree = jw, CF(pw, jw), ww.offset > Pw.byteLength ? (Pw = this._resizeBuffer(Pw, ww.offset), ww.offset = Dw, this.encodeFullSync(ww, Pw, Uw, Fw, Dw)) : Pw.subarray(0, ww.offset)
      }
      _resizeBuffer(ww, Pw) {
        const Uw = Math.ceil(Pw / cF.BUFFER_SIZE) * cF.BUFFER_SIZE,
          Fw = new Uint8Array(Uw);
        return Fw.set(ww), ww === this.sharedBuffer && (this.sharedBuffer = Fw), Fw
      }
      encodeAll() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(ww, Pw, !1)
      }
      encodeAllView(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const Dw = Uw.offset;
        return Fw = this.encodeFullSync(Uw, Fw, !0, ww, Dw), OF(Fw.subarray(0, Pw), Fw.subarray(Dw, Uw.offset))
      }
      ensureCapacity(ww, Pw) {
        if (Pw + cF.BUFFER_SIZE <= ww.byteLength) return ww;
        const Uw = Math.ceil((Pw + cF.BUFFER_SIZE) / cF.BUFFER_SIZE) * cF.BUFFER_SIZE,
          Fw = new Uint8Array(Uw);
        return Fw.set(ww.subarray(0, Pw)), ww === this.sharedBuffer && (this.sharedBuffer = Fw), Fw
      }
      encodeView(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          uw = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const jw = Uw.offset;
        this._emitStreamPriority(ww);
        for (const ow of ww.changes.keys()) {
          const Pw = ww.changes.get(ow),
            uw = this.root.changeTrees[ow];
          if (void 0 === uw) {
            ww.changes.delete(ow);
            continue
          }
          if (0 === Pw.size) continue;
          const jw = uw.encDescriptor,
            Lw = jw.encoder,
            Kw = jw.metadata,
            tw = uw.ref,
            Qw = uw.refTarget;
          Fw = this.ensureCapacity(Fw, Uw.offset), Fw[Uw.offset++] = 255, UP.number(Fw, tw[pw], Uw);
          for (const [ow, hw] of Pw) {
            let Pw;
            if (-1 === ow) {
              const ww = Qw.tmpItems,
                Pw = Qw.deletedIndexes;
              for (let jw = 0; jw < ww.length; jw++) void 0 !== ww[jw] && !0 !== Pw[jw] && Lw(this, Fw, uw, jw, Dw.ADD, Uw, !1, !0, Kw);
              continue
            }
            if ("number" === typeof ow) Pw = ow;
            else {
              const Uw = ow.indexInParent(tw);
              if (void 0 === Uw) continue;
              if (Pw = Uw, hw === Dw.ADD && uw.getChange(Pw) === Dw.DELETE) {
                ww.changes.delete(ow.ref[pw]);
                continue
              }
            }
            Lw(this, Fw, uw, Pw, void 0 !== Qw[ew](Pw) && hw || Dw.DELETE, Uw, !1, !0, Kw)
          }
        }
        return ww.changes.clear(), Fw = this.encode(Uw, ww, Fw), uw ? OF(Fw.subarray(0, Pw), Fw.subarray(jw, Uw.offset)) : Fw.subarray(jw, Uw.offset)
      }
      encodeUnreliableView(ww, Pw, Uw) {
        let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const Dw = Uw.offset;
        return Fw = this.encodeUnreliable(Uw, ww, Fw, Dw), OF(Fw.subarray(0, Pw), Fw.subarray(Dw, Uw.offset))
      }
      _emitStreamBroadcast(ww, Pw) {
        const Uw = this.root.streamTrees;
        for (const Fw of Uw) {
          const Uw = Fw,
            uw = Uw[Ew],
            jw = Uw[pw];
          if (void 0 === jw) continue;
          const ow = Uw._stream,
            Lw = ow.broadcastDeletes,
            Kw = ow.broadcastPending,
            tw = ow.sentBroadcast,
            Qw = Lw.size > 0,
            hw = Kw.size > 0,
            Zw = uw.encDescriptor,
            gw = Zw.encoder,
            Ww = Zw.metadata;
          if (Qw || hw) {
            if (ww[Pw.offset++] = 255, UP.number(ww, jw, Pw), Qw) {
              for (const Uw of Lw) gw(this, ww, uw, Uw, Dw.DELETE, Pw, !1, !1, Ww);
              Lw.clear()
            }
            const Fw = ow.maxPerTick,
              hw = [];
            let Zw = 0;
            const nw = [];
            for (const jw of Kw) {
              if (Zw >= Fw) break;
              const pw = Uw[ew](jw);
              void 0 !== pw ? (gw(this, ww, uw, jw, Dw.ADD, Pw, !1, !1, Ww), tw.add(jw), hw.push(pw), nw.push(jw), Zw++) : nw.push(jw)
            }
            for (const ww of nw) Kw.delete(ww);
            for (const Uw of hw) {
              const Fw = Uw[Ew];
              if (void 0 === Fw) continue;
              const uw = Uw[pw];
              if (void 0 === uw) continue;
              ww[Pw.offset++] = 255, UP.number(ww, uw, Pw);
              const jw = Fw.encDescriptor,
                ow = jw.encoder,
                Lw = jw.metadata;
              Fw.forEachLive((Uw => {
                rP.hasUnreliableAtIndex(Lw, Uw) || ow(this, ww, Fw, Uw, Dw.ADD, Pw, !1, !1, Lw)
              }))
            }
          }
          for (const Fw of tw) {
            const Dw = Uw[ew](Fw);
            if (void 0 === Dw) continue;
            const uw = Dw[Ew];
            if (void 0 === uw || !uw.has()) continue;
            const jw = Dw[pw];
            if (void 0 === jw) continue;
            ww[Pw.offset++] = 255, UP.number(ww, jw, Pw);
            const ow = uw.encDescriptor,
              Lw = ow.encoder,
              Kw = ow.metadata;
            uw.forEach(((Uw, Fw) => {
              Uw < 0 || rP.hasUnreliableAtIndex(Kw, Uw) || Lw(this, ww, uw, Uw, Fw, Pw, !1, !1, Kw)
            }))
          }
        }
      }
      _emitStreamPriority(ww) {
        const Pw = this.root.streamTrees;
        if (0 === Pw.size) return;
        const Uw = ww.id;
        for (const Fw of Pw) {
          const Pw = Fw,
            uw = Pw._stream,
            jw = uw.pendingByView.get(Uw);
          if (void 0 === jw || 0 === jw.size) continue;
          const ow = uw.priorityByView?.get(Uw),
            Lw = void 0 !== ow,
            Kw = uw.priority,
            tw = uw.maxPerTick,
            Qw = [],
            hw = [];
          if (Lw || void 0 !== Kw) {
            const Uw = [],
              Fw = [];
            let Dw = 0;
            for (const uw of jw) {
              const jw = Pw[ew](uw);
              if (void 0 === jw) {
                hw.push(uw);
                continue
              }
              const pw = Lw ? ow(jw) : Kw(ww, jw);
              if (Dw < tw) {
                let ww = Dw++;
                for (; ww > 0 && Fw[ww - 1] < pw;) Fw[ww] = Fw[ww - 1], Uw[ww] = Uw[ww - 1], ww--;
                Fw[ww] = pw, Uw[ww] = uw
              } else if (pw > Fw[tw - 1]) {
                let ww = tw - 1;
                for (; ww > 0 && Fw[ww - 1] < pw;) Fw[ww] = Fw[ww - 1], Uw[ww] = Uw[ww - 1], ww--;
                Fw[ww] = pw, Uw[ww] = uw
              }
            }
            for (let ww = 0; ww < Dw; ww++) Qw.push(Uw[ww])
          } else
            for (const ww of jw) {
              if (Qw.length >= tw) break;
              Qw.push(ww)
            }
          for (const ww of hw) jw.delete(ww);
          const Zw = Qw.length;
          let gw = uw.sentByView.get(Uw);
          void 0 === gw && (gw = new Set, uw.sentByView.set(Uw, gw));
          for (let Uw = 0; Uw < Zw; Uw++) {
            const Fw = Qw[Uw],
              uw = Pw[ew](Fw);
            if (void 0 === uw) {
              jw.delete(Fw);
              continue
            }
            ww._addImmediate(uw);
            const ow = uw[Ew];
            if (void 0 !== ow) {
              const Pw = uw[pw];
              let Uw = ww.changes.get(Pw);
              void 0 === Uw && (Uw = new Map, ww.changes.set(Pw, Uw));
              const Fw = ow.metadata;
              ow.forEachLive((ww => {
                rP.hasUnreliableAtIndex(Fw, ww) || Uw.set(ww, Dw.ADD)
              }))
            }
            jw.delete(Fw), gw.add(Fw)
          }
        }
      }
      discardChanges() {
        const ww = this.root.changes;
        let Pw = ww.next;
        const Uw = this.root;
        for (; Pw;) {
          const ww = Pw.next;
          Pw.changeTree.endEncode(), Uw.releaseNode(Pw), Pw = ww
        }
        ww.next = void 0, ww.tail = void 0
      }
      discardUnreliableChanges() {
        const ww = this.root.unreliableChanges;
        let Pw = ww.next;
        const Uw = this.root;
        for (; Pw;) {
          const ww = Pw.next;
          Pw.changeTree.endEncodeUnreliable(), Uw.releaseNode(Pw), Pw = ww
        }
        ww.next = void 0, ww.tail = void 0
      }
      tryEncodeTypeId(ww, Pw, Uw, Fw) {
        const Dw = this.context.getTypeId(Pw),
          uw = this.context.getTypeId(Uw);
        void 0 !== uw ? Dw !== uw && (ww[Fw.offset++] = 213, UP.number(ww, uw, Fw)) : console.warn(`@colyseus/schema WARNING: Class "${Uw.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const ww = this.root;
        if (0 === ww.streamTrees.size) return !1;
        const Pw = 0 === ww.activeViews.size;
        for (const Uw of ww.streamTrees)
          if (Pw ? zP(Uw) : BP(Uw, ww)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class TF extends Error {
      constructor(ww) {
        super(ww), this.name = "DecodingWarning"
      }
    }
    const JF = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class VF {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(ww, Pw) {
        let Uw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(ww, Pw), void 0 === Pw[pw] ? (JF.value = ww, Object.defineProperty(Pw, pw, JF)) : Pw[pw] !== ww && (Pw[pw] = ww), Uw && (this.refCount[ww] = (this.refCount[ww] || 0) + 1), this.deletedRefs.has(ww) && this.deletedRefs.delete(ww)
      }
      removeRef(ww) {
        const Pw = this.refCount[ww];
        if (void 0 !== Pw)
          if (0 !== Pw)(this.refCount[ww] = Pw - 1) <= 0 && this.deletedRefs.add(ww);
          else try {
            const Pw = this.refs.get(ww);
            throw new TF(`trying to remove refId '${ww}' with 0 refCount (${Pw.constructor.name}: ${JSON.stringify(Pw)})`)
          } catch (jD) {
            console.warn(jD)
          } else try {
            throw new TF("trying to remove refId that doesn't exist: " + ww)
          } catch (jD) {
            console.warn(jD)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((ww => {
          if (this.refCount[ww] > 0) return;
          const Pw = this.refs.get(ww),
            Uw = Pw.constructor[Symbol.metadata];
          if (null != Uw)
            for (const Fw in Uw) {
              const ww = Pw[Uw[Fw].name];
              if ("object" === typeof ww && ww) {
                const Pw = ww[pw];
                void 0 === Pw || this.deletedRefs.has(Pw) || this.removeRef(Pw)
              }
            } else "function" === typeof Pw[Zw] && Array.from(Pw.values()).forEach((ww => {
              const Pw = ww[pw];
              void 0 === Pw || this.deletedRefs.has(Pw) || this.removeRef(Pw)
            }));
          this.refs.delete(ww), delete this.refCount[ww], delete this.callbacks[ww]
        })), this.deletedRefs.clear()
      }
      addCallback(ww, Pw, Uw) {
        if (void 0 === ww) {
          const ww = "number" === typeof Pw ? Dw[Pw] : Pw;
          throw new Error(`Can't addCallback on '${ww}' (refId is undefined)`)
        }
        return this.callbacks[ww] || (this.callbacks[ww] = {}), this.callbacks[ww][Pw] || (this.callbacks[ww][Pw] = []), this.callbacks[ww][Pw].push(Uw), () => this.removeCallback(ww, Pw, Uw)
      }
      removeCallback(ww, Pw, Uw) {
        const Fw = this.callbacks?.[ww]?.[Pw]?.indexOf(Uw);
        void 0 !== Fw && -1 !== Fw && YF(this.callbacks[ww][Pw], Fw)
      }
    }
    class rF {
      context;
      state;
      root;
      currentRefId = 0;
      hC;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(ww, Pw) {
        this.setState(ww), this.context = Pw || new yP(ww.constructor)
      }
      setState(ww) {
        this.state = ww, this.root = new VF, this.root.addRef(0, ww)
      }
      decode(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const Dw = void 0 !== this.hC ? [] : null,
          uw = this.root,
          jw = ww.byteLength;
        let pw = Uw.constructor[Kw];
        for (this.currentRefId = 0; Pw.offset < jw;) {
          if (ww[Pw.offset] == Fw) {
            Pw.offset++, Uw[sw]?.();
            const Fw = sP.number(ww, Pw),
              Dw = uw.refs.get(Fw);
            Dw ? (Uw = Dw, pw = Uw.constructor[Kw], this.currentRefId = Fw) : (console.error(`"refId" not found: ${Fw}`, {
              previousRef: Uw,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(ww, Pw, jw));
            continue
          } - 1 !== pw(this, ww, Pw, Uw, Dw) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(ww, Pw, jw))
        }
        return Uw[sw]?.(), null !== this.resyncVisited && function(ww, Pw) {
          ww.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : yU(ww, ww.state, new Set, Pw)
        }(this, Dw), null !== Dw && this.hC?.(Dw), uw.garbageCollectDeletedRefs(), Dw
      }
      decodeResync(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(ww, Pw)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(ww, Pw, Uw) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const Dw = {
          offset: Pw.offset
        };
        for (; Pw.offset < Uw && (ww[Pw.offset] !== Fw || (Dw.offset = Pw.offset + 1, !this.root.refs.has(sP.number(ww, Dw))));) Pw.offset++
      }
      getInstanceType(ww, Pw, Uw) {
        let Fw;
        if (213 === ww[Pw.offset]) {
          Pw.offset++;
          const Uw = sP.number(ww, Pw);
          Fw = this.context.get(Uw)
        }
        return Fw || Uw
      }
      createInstanceOfType(ww) {
        return ww.initializeForDecoder()
      }
      removeChildRefs(ww, Pw) {
        const Uw = "string" !== typeof ww[Zw],
          Fw = ww[pw];
        ww.forEach(((uw, jw) => {
          Pw?.push({
            ref: ww,
            refId: Fw,
            op: Dw.DELETE,
            field: jw,
            value: void 0,
            previousValue: uw
          }), Uw && this.root.removeRef(uw[pw])
        }))
      }
    }
    const IF = MF({
        min: hF.float64(),
        max: hF.float64(),
        bits: hF.uint8(),
        mode: hF.uint8()
      }, "QuantizedDescriptor"),
      XF = MF({
        name: hF.string(),
        type: hF.string(),
        referencedType: hF.number(),
        childPrimitive: hF.string(),
        quantized: hF.ref(IF).optional()
      }, "ReflectionField"),
      NF = MF({
        id: hF.number(),
        extendsId: hF.number(),
        fields: hF.array(XF)
      }, "ReflectionType"),
      bF = MF({
        types: hF.array(NF),
        rootType: hF.number()
      }, "Reflection");

    function wD(ww) {
      const Pw = ww.root,
        Uw = Pw.callbacks,
        Fw = new WeakMap;
      let uw;

      function jw(ww, Uw) {
        let Lw = Uw.instance?.constructor[Symbol.metadata] || ww,
          Kw = Uw.instance && "function" === typeof Uw.instance.forEach || ww && !fF.is(ww);
        if (Lw && !Kw) {
          const ww = function(ww, Dw, jw, ow) {
            return ow && void 0 !== Uw.instance[Dw] && !Fw.has(uw) && jw(Uw.instance[Dw], void 0), Pw.addCallback(ww[pw], Dw, jw)
          };
          return new Proxy({
            listen: function(Pw, Dw) {
              let jw = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (Uw.instance) return ww(Uw.instance, Pw, Dw, jw);
              {
                let pw = () => {};
                return Uw.onInstanceAvailable(((Uw, ow) => {
                  pw = ww(Uw, Pw, Dw, jw && ow && !Fw.has(uw))
                })), () => pw()
              }
            },
            onChange: function(ww) {
              return Pw.addCallback(Uw.instance[pw], Dw.REPLACE, ww)
            },
            bindTo: function(ww, Fw) {
              return Fw || (Fw = Object.keys(Lw).map((ww => Lw[ww].name))), Pw.addCallback(Uw.instance[pw], Dw.REPLACE, (() => {
                Fw.forEach((Pw => ww[Pw] = Uw.instance[Pw]))
              }))
            }
          }, {
            get(ww, Pw) {
              const Fw = Lw[Lw[Pw]];
              if (Fw) {
                const ww = Uw.instance?.[Pw],
                  Dw = Fw => {
                    const Dw = ow(Uw.instance).listen(Pw, ((ww, Pw) => {
                      Fw(ww, !1), Dw?.()
                    }), !1);
                    void 0 !== ww?.[pw] && Fw(ww, !0)
                  };
                return jw(Fw.type, {
                  instance: void 0 !== ww?.[pw] && ww,
                  parentInstance: Uw.instance,
                  onInstanceAvailable: Dw
                })
              }
              return ww[Pw]
            },
            has: (ww, Pw) => void 0 !== Lw[Pw],
            set(ww, Pw, Uw) {
              throw new Error("not allowed")
            },
            deleteProperty(ww, Pw) {
              throw new Error("not allowed")
            }
          })
        } {
          const ww = function(ww, Uw, jw) {
              return jw && ww.forEach(((ww, Pw) => Uw(ww, Pw))), Pw.addCallback(ww[pw], Dw.ADD, ((ww, Pw) => {
                Fw.set(Uw, !0), uw = Uw, Uw(ww, Pw), Fw.delete(Uw), uw = void 0
              }))
            },
            jw = function(ww, Uw) {
              return Pw.addCallback(ww[pw], Dw.DELETE, Uw)
            },
            ow = function(ww, Uw) {
              return Pw.addCallback(ww[pw], Dw.REPLACE, Uw)
            };
          return new Proxy({
            EY: function(Pw) {
              let Dw = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (Uw.instance) return ww(Uw.instance, Pw, Dw && !Fw.has(uw));
              if (Uw.onInstanceAvailable) {
                let jw = () => {};
                return Uw.onInstanceAvailable(((Uw, pw) => {
                  jw = ww(Uw, Pw, Dw && pw && !Fw.has(uw))
                })), () => jw()
              }
            },
            mG: function(ww) {
              if (Uw.instance) return jw(Uw.instance, ww);
              if (Uw.onInstanceAvailable) {
                let Pw = () => {};
                return Uw.onInstanceAvailable((Uw => {
                  Pw = jw(Uw, ww)
                })), () => Pw()
              }
            },
            onChange: function(ww) {
              if (Uw.instance) return ow(Uw.instance, ww);
              if (Uw.onInstanceAvailable) {
                let Pw = () => {};
                return Uw.onInstanceAvailable((Uw => {
                  Pw = ow(Uw, ww)
                })), () => Pw()
              }
            }
          }, {
            get(ww, Pw) {
              if (!ww[Pw]) throw new Error(`Can't access '${Pw}' through callback proxy. access the instance directly.`);
              return ww[Pw]
            },
            has: (ww, Pw) => void 0 !== ww[Pw],
            set(ww, Pw, Uw) {
              throw new Error("not allowed")
            },
            deleteProperty(ww, Pw) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function ow(ww) {
        return jw(void 0, {
          instance: ww
        })
      }
      return ww.hC = function(ww) {
        const Pw = new Set;
        for (let Fw = 0, uw = ww.length; Fw < uw; Fw++) {
          const uw = ww[Fw],
            jw = uw.refId,
            ow = uw.ref,
            Lw = Uw[jw];
          if (Lw) {
            if ((uw.op & Dw.DELETE) === Dw.DELETE && fF.isSchema(uw.previousValue)) {
              const ww = Uw[uw.previousValue[pw]]?.[Dw.DELETE];
              for (let Pw = ww?.length - 1; Pw >= 0; Pw--) ww[Pw]()
            }
            if (fF.isSchema(ow)) {
              if (!Pw.has(jw)) {
                const ww = Lw?.[Dw.REPLACE];
                for (let Pw = ww?.length - 1; Pw >= 0; Pw--) ww[Pw]()
              }
              if (Lw.hasOwnProperty(uw.field)) {
                const ww = Lw[uw.field];
                for (let Pw = ww?.length - 1; Pw >= 0; Pw--) ww[Pw](uw.value, uw.previousValue)
              }
            } else {
              if ((uw.op & Dw.DELETE) === Dw.DELETE) {
                if (void 0 !== uw.previousValue) {
                  const ww = Lw[Dw.DELETE];
                  for (let Pw = ww?.length - 1; Pw >= 0; Pw--) ww[Pw](uw.previousValue, uw.dynamicIndex ?? uw.field)
                }
                if ((uw.op & Dw.ADD) === Dw.ADD) {
                  const ww = Lw[Dw.ADD];
                  for (let Pw = ww?.length - 1; Pw >= 0; Pw--) ww[Pw](uw.value, uw.dynamicIndex ?? uw.field)
                }
              } else if ((uw.op & Dw.ADD) === Dw.ADD && uw.previousValue !== uw.value) {
                const ww = Lw[Dw.ADD];
                for (let Pw = ww?.length - 1; Pw >= 0; Pw--) ww[Pw](uw.value, uw.dynamicIndex ?? uw.field)
              }
              if (uw.value !== uw.previousValue && (void 0 !== uw.value || void 0 !== uw.previousValue)) {
                const ww = Lw[Dw.REPLACE];
                for (let Pw = ww?.length - 1; Pw >= 0; Pw--) ww[Pw](uw.value, uw.dynamicIndex ?? uw.field)
              }
            }
            Pw.add(jw)
          }
        }
      }, ow
    }

    function PD(ww, Pw) {
      ww.hC = Pw
    }
    bF.encode = function(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const Uw = ww.context,
        Fw = new bF,
        Dw = new cF(Fw),
        uw = Uw.schemas.get(ww.state.constructor);
      uw > 0 && (Fw.rootType = uw);
      const jw = new Set,
        pw = {},
        ow = ww => {
          if (void 0 === ww.extendsId || jw.has(ww.extendsId)) {
            jw.add(ww.id), Fw.types.push(ww);
            const Pw = pw[ww.id];
            void 0 !== Pw && (delete pw[ww.id], Pw.forEach((ww => ow(ww))))
          } else void 0 === pw[ww.extendsId] && (pw[ww.extendsId] = []), pw[ww.extendsId].push(ww)
        };
      Uw.schemas.forEach(((ww, Pw) => {
        const Fw = new NF;
        Fw.id = Number(ww);
        const Dw = Object.getPrototypeOf(Pw);
        Dw !== fF && (Fw.extendsId = Uw.schemas.get(Dw));
        const uw = Pw[Symbol.metadata];
        if (uw !== Dw[Symbol.metadata]) {
          const ww = uw[qw] ?? -1;
          for (let Pw = 0; Pw <= ww; Pw++) {
            const ww = uw[Pw];
            if (void 0 === ww) continue;
            const Dw = ww.name;
            if (!Object.prototype.hasOwnProperty.call(uw, Dw)) continue;
            const jw = new XF;
            let pw;
            if (jw.name = Dw, "string" === typeof ww.type) pw = ww.type;
            else if (xP(ww.type)) {
              const Pw = ww.type.quantized;
              pw = "quantized";
              const Uw = new IF;
              Uw.min = Pw.min, Uw.max = Pw.max, Uw.bits = Pw.bits, Uw.mode = Pw.wrap ? 1 : 0, jw.quantized = Uw
            } else {
              let Pw;
              fF.is(ww.type) ? (pw = "ref", Pw = ww.type) : (pw = Object.keys(ww.type)[0], "string" === typeof ww.type[pw] ? jw.childPrimitive = ww.type[pw] : Pw = ww.type[pw]), jw.referencedType = Pw ? Uw.getTypeId(Pw) : -1
            }
            jw.type = pw, Fw.fields.push(jw)
          }
        }
        ow(Fw)
      }));
      for (const Lw in pw) pw[Lw].forEach((ww => Fw.types.push(ww)));
      return Dw.encodeAll(Pw).slice(0, Pw.offset)
    }, bF.decode = function(ww, Pw) {
      const Uw = new bF;
      new rF(Uw).decode(ww, Pw);
      const Fw = new yP;
      Uw.types.forEach((ww => {
        const Pw = Fw.get(ww.extendsId) ?? fF,
          Uw = class extends Pw {};
        yP.register(Uw), Fw.add(Uw, ww.id)
      }), {});
      Uw.types.forEach((ww => {
        const Pw = Fw.get(ww.id),
          Dw = rP.initialize(Pw),
          uw = [];
        let jw = ww;
        do {
          uw.push(jw), jw = Uw.types.find((ww => ww.id === jw.extendsId))
        } while (jw);
        let pw = 0;
        uw.reverse().forEach((ww => {
          ((ww, Pw, Uw) => {
            Pw.fields.forEach(((Pw, Dw) => {
              const uw = Uw + Dw;
              if (void 0 !== Pw.quantized) {
                const Uw = Pw.quantized;
                rP.addField(ww, uw, Pw.name, {
                  quantized: kP({
                    min: Uw.min,
                    max: Uw.max,
                    bits: Uw.bits,
                    mode: 1 === Uw.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== Pw.referencedType) {
                const Uw = Pw.type,
                  Dw = Fw.get(Pw.referencedType) ?? Pw.childPrimitive;
                "ref" === Uw ? rP.addField(ww, uw, Pw.name, Dw) : rP.addField(ww, uw, Pw.name, {
                  [Uw]: Dw
                })
              } else rP.addField(ww, uw, Pw.name, Pw.type)
            }))
          })(Dw, ww, pw), pw += ww.fields.length
        }))
      }));
      const Dw = new(Fw.get(Uw.rootType || 0));
      return new rF(Dw, Fw)
    }, bF.makeEncodable = function(ww) {
      const Pw = ww[Symbol.metadata];
      if (!Pw) return ww;
      const Uw = Pw[qw];
      if (void 0 === Uw) return ww;
      for (let Fw = 0; Fw <= Uw; Fw++) {
        const Uw = Pw[Fw];
        Uw && rP.defineField(ww, Pw, Fw, Uw.name, Uw.type)
      }
      return Object.prototype.hasOwnProperty.call(ww, dw) && delete ww[dw], ww
    };
    class UD {
      nt;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(ww) {
        this.nt = ww, this.nt.hC = this.hC.bind(this)
      }
      get callbacks() {
        return this.nt.root.callbacks
      }
      get state() {
        return this.nt.state
      }
      addCallback(ww, Pw, Uw) {
        return this.nt.root.addCallback(ww, Pw, Uw)
      }
      addCallbackOrWaitCollectionAvailable(ww, Pw, Uw, Fw) {
        let uw = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          jw = () => {};
        const ow = () => jw(),
          Lw = ww[Pw];
        if (Lw && void 0 !== Lw[pw]) return uw = uw && !1 === this.isTriggering, Uw === Dw.ADD && uw && Lw.forEach(((ww, Pw) => {
          Fw(ww, Pw)
        })), this.addCallback(Lw[pw], Uw, Fw);
        {
          let Dw;
          return Dw = this.addCallback(ww[pw], Pw, ((ww, Pw) => {
            null !== ww && void 0 !== ww && (Dw(), jw = this.addCallback(ww[pw], Uw, Fw))
          })), jw = Dw, ow
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(ww, Pw, Uw) {
        let Fw = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        Fw = Fw && !1 === this.isTriggering;
        const Dw = ww[Pw];
        return Fw && null !== Dw && void 0 !== Dw && Uw(Dw, void 0), this.addCallback(ww[pw], Pw, Uw)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const ww = arguments.length <= 0 ? void 0 : arguments[0],
            Pw = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(ww[pw], Dw.REPLACE, Pw)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Dw.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Dw.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      EY() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Dw.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Dw.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      mG() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], Dw.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], Dw.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(ww, Pw, Uw) {
        let Fw = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const uw = ww.constructor[Symbol.metadata];
        Uw || (Uw = Object.keys(uw).filter((ww => !isNaN(Number(ww)))).map((ww => uw[ww].name)));
        const jw = () => {
          for (const Fw of Uw) {
            const Uw = ww[Fw];
            void 0 !== Uw && (Pw[Fw] = Uw)
          }
        };
        return Fw && jw(), this.addCallback(ww[pw], Dw.REPLACE, jw)
      }
      hC(ww) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let Pw = 0, Uw = ww.length; Pw < Uw; Pw++) {
          const Uw = ww[Pw],
            Fw = Uw.refId,
            uw = Uw.ref,
            jw = this.callbacks[Fw];
          if (jw) {
            if ((Uw.op & Dw.DELETE) === Dw.DELETE && fF.isSchema(Uw.previousValue)) {
              const ww = Uw.previousValue[pw],
                Pw = this.callbacks[ww]?.[Dw.DELETE];
              if (Pw)
                for (let Uw = Pw.length - 1; Uw >= 0; Uw--) try {
                  Pw[Uw]()
                } catch (jD) {
                  console.error(jD)
                }
            }
            if (fF.isSchema(uw)) {
              if (!this.uniqueRefIds.has(Fw)) {
                const ww = jw[Dw.REPLACE];
                if (ww)
                  for (let Pw = ww.length - 1; Pw >= 0; Pw--) try {
                    ww[Pw]()
                  } catch (jD) {
                    console.error(jD)
                  }
              }
              const ww = jw[Uw.field];
              if (ww)
                for (let Pw = ww.length - 1; Pw >= 0; Pw--) try {
                  ww[Pw](Uw.value, Uw.previousValue)
                } catch (jD) {
                  console.error(jD)
                }
            } else {
              const ww = Uw.dynamicIndex ?? Uw.field;
              if ((Uw.op & Dw.DELETE) === Dw.DELETE) {
                if (void 0 !== Uw.previousValue) {
                  const Pw = jw[Dw.DELETE];
                  if (Pw)
                    for (let Fw = Pw.length - 1; Fw >= 0; Fw--) try {
                      Pw[Fw](Uw.previousValue, ww)
                    } catch (jD) {
                      console.error(jD)
                    }
                }
                if ((Uw.op & Dw.ADD) === Dw.ADD) {
                  const Pw = jw[Dw.ADD];
                  if (Pw)
                    for (let Fw = Pw.length - 1; Fw >= 0; Fw--) try {
                      Pw[Fw](Uw.value, ww)
                    } catch (jD) {
                      console.error(jD)
                    }
                }
              } else if ((Uw.op & Dw.ADD) === Dw.ADD && Uw.previousValue !== Uw.value) {
                const Pw = jw[Dw.ADD];
                if (Pw)
                  for (let Fw = Pw.length - 1; Fw >= 0; Fw--) try {
                    Pw[Fw](Uw.value, ww)
                  } catch (jD) {
                    console.error(jD)
                  }
              }
              if (Uw.value !== Uw.previousValue) {
                const Pw = jw[Dw.REPLACE];
                if (Pw)
                  for (let Fw = Pw.length - 1; Fw >= 0; Fw--) try {
                    Pw[Fw](ww, Uw.value)
                  } catch (jD) {
                    console.error(jD)
                  }
              }
            }
            this.uniqueRefIds.add(Fw)
          }
        }
        this.isTriggering = !1
      }
    }
    const FD = {
      get(ww) {
        if (ww instanceof rF) return new UD(ww);
        if ("nt" in ww.DW) return new UD(ww.DW.nt);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(ww) {
        if (ww instanceof rF) return wD(ww);
        if ("nt" in ww.DW) return wD(ww.DW.nt);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (ww, Pw) => PD(ww, Pw)
    };
    class DD {
      _free = [];
      _factory;
      _maxSize;
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = ww, this._maxSize = Pw.maxSize ?? 1 / 0;
        const Uw = Pw.preallocate ?? 0;
        for (let Fw = 0; Fw < Uw; Fw++) this._free.push(ww())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(ww) {
        fF.reset(ww), this._free.length < this._maxSize && this._free.push(ww)
      }
      get size() {
        return this._free.length
      }
    }

    function uD(ww) {
      return new DD((() => new ww), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    lP("map", {
      constructor: uF
    }), lP("array", {
      constructor: FF
    }), lP("set", {
      constructor: pF
    }), lP("collection", {
      constructor: jF
    })
  },
  12662: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      __addDisposableResource: () => kw,
      __assign: () => uw,
      __asyncDelegator: () => Hw,
      __asyncGenerator: () => dw,
      __asyncValues: () => qw,
      __await: () => lw,
      __awaiter: () => hw,
      __classPrivateFieldGet: () => Yw,
      __classPrivateFieldIn: () => iw,
      __classPrivateFieldSet: () => Sw,
      __createBinding: () => Zw,
      __decorate: () => pw,
      __disposeResources: () => Gw,
      __esDecorate: () => Lw,
      __exportStar: () => gw,
      __extends: () => Dw,
      __generator: () => Ew,
      __importDefault: () => zw,
      __importStar: () => Bw,
      __makeTemplateObject: () => Mw,
      __metadata: () => Qw,
      __param: () => ow,
      __propKey: () => tw,
      __read: () => nw,
      __rest: () => jw,
      __rewriteRelativeImportExtension: () => vw,
      __runInitializers: () => Kw,
      __setFunctionName: () => ew,
      __spread: () => sw,
      __spreadArray: () => Aw,
      __spreadArrays: () => aw,
      __values: () => Ww,
      default: () => Cw
    });
    var Fw = function(ww, Pw) {
      return Fw = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(ww, Pw) {
        ww.__proto__ = Pw
      } || function(ww, Pw) {
        for (var Uw in Pw) Object.prototype.hasOwnProperty.call(Pw, Uw) && (ww[Uw] = Pw[Uw])
      }, Fw(ww, Pw)
    };

    function Dw(ww, Pw) {
      if ("function" !== typeof Pw && null !== Pw) throw new TypeError("Class extends value " + String(Pw) + " is not a constructor or null");

      function Uw() {
        this.constructor = ww
      }
      Fw(ww, Pw), ww.prototype = null === Pw ? Object.create(Pw) : (Uw.prototype = Pw.prototype, new Uw)
    }
    var uw = function() {
      return uw = Object.assign || function(ww) {
        for (var Pw, Uw = 1, Fw = arguments.length; Uw < Fw; Uw++)
          for (var Dw in Pw = arguments[Uw]) Object.prototype.hasOwnProperty.call(Pw, Dw) && (ww[Dw] = Pw[Dw]);
        return ww
      }, uw.apply(this, arguments)
    };

    function jw(ww, Pw) {
      var Uw = {};
      for (var Fw in ww) Object.prototype.hasOwnProperty.call(ww, Fw) && Pw.indexOf(Fw) < 0 && (Uw[Fw] = ww[Fw]);
      if (null != ww && "function" === typeof Object.getOwnPropertySymbols) {
        var Dw = 0;
        for (Fw = Object.getOwnPropertySymbols(ww); Dw < Fw.length; Dw++) Pw.indexOf(Fw[Dw]) < 0 && Object.prototype.propertyIsEnumerable.call(ww, Fw[Dw]) && (Uw[Fw[Dw]] = ww[Fw[Dw]])
      }
      return Uw
    }

    function pw(ww, Pw, Uw, Fw) {
      var Dw, uw = arguments.length,
        jw = uw < 3 ? Pw : null === Fw ? Fw = Object.getOwnPropertyDescriptor(Pw, Uw) : Fw;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) jw = Reflect.decorate(ww, Pw, Uw, Fw);
      else
        for (var pw = ww.length - 1; pw >= 0; pw--)(Dw = ww[pw]) && (jw = (uw < 3 ? Dw(jw) : uw > 3 ? Dw(Pw, Uw, jw) : Dw(Pw, Uw)) || jw);
      return uw > 3 && jw && Object.defineProperty(Pw, Uw, jw), jw
    }

    function ow(ww, Pw) {
      return function(Uw, Fw) {
        Pw(Uw, Fw, ww)
      }
    }

    function Lw(ww, Pw, Uw, Fw, Dw, uw) {
      function jw(ww) {
        if (void 0 !== ww && "function" !== typeof ww) throw new TypeError("Function expected");
        return ww
      }
      for (var pw, ow = Fw.kind, Lw = "getter" === ow ? "get" : "setter" === ow ? "set" : "value", Kw = !Pw && ww ? Fw.static ? ww : ww.prototype : null, tw = Pw || (Kw ? Object.getOwnPropertyDescriptor(Kw, Fw.name) : {}), ew = !1, Qw = Uw.length - 1; Qw >= 0; Qw--) {
        var hw = {};
        for (var Ew in Fw) hw[Ew] = "access" === Ew ? {} : Fw[Ew];
        for (var Ew in Fw.access) hw.access[Ew] = Fw.access[Ew];
        hw.addInitializer = function(ww) {
          if (ew) throw new TypeError("Cannot add initializers after decoration has completed");
          uw.push(jw(ww || null))
        };
        var Zw = (0, Uw[Qw])("accessor" === ow ? {
          get: tw.get,
          set: tw.set
        } : tw[Lw], hw);
        if ("accessor" === ow) {
          if (void 0 === Zw) continue;
          if (null === Zw || "object" !== typeof Zw) throw new TypeError("Object expected");
          (pw = jw(Zw.get)) && (tw.get = pw), (pw = jw(Zw.set)) && (tw.set = pw), (pw = jw(Zw.init)) && Dw.unshift(pw)
        } else(pw = jw(Zw)) && ("field" === ow ? Dw.unshift(pw) : tw[Lw] = pw)
      }
      Kw && Object.defineProperty(Kw, Fw.name, tw), ew = !0
    }

    function Kw(ww, Pw, Uw) {
      for (var Fw = arguments.length > 2, Dw = 0; Dw < Pw.length; Dw++) Uw = Fw ? Pw[Dw].call(ww, Uw) : Pw[Dw].call(ww);
      return Fw ? Uw : void 0
    }

    function tw(ww) {
      return "symbol" === typeof ww ? ww : "".concat(ww)
    }

    function ew(ww, Pw, Uw) {
      return "symbol" === typeof Pw && (Pw = Pw.description ? "[".concat(Pw.description, "]") : ""), Object.defineProperty(ww, "name", {
        configurable: !0,
        value: Uw ? "".concat(Uw, " ", Pw) : Pw
      })
    }

    function Qw(ww, Pw) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(ww, Pw)
    }

    function hw(ww, Pw, Uw, Fw) {
      return new(Uw || (Uw = Promise))((function(Dw, uw) {
        function jw(ww) {
          try {
            ow(Fw.next(ww))
          } catch (Pw) {
            uw(Pw)
          }
        }

        function pw(ww) {
          try {
            ow(Fw.throw(ww))
          } catch (Pw) {
            uw(Pw)
          }
        }

        function ow(ww) {
          var Pw;
          ww.done ? Dw(ww.value) : (Pw = ww.value, Pw instanceof Uw ? Pw : new Uw((function(ww) {
            ww(Pw)
          }))).then(jw, pw)
        }
        ow((Fw = Fw.apply(ww, Pw || [])).next())
      }))
    }

    function Ew(ww, Pw) {
      var Uw, Fw, Dw, uw = {
          label: 0,
          sent: function() {
            if (1 & Dw[0]) throw Dw[1];
            return Dw[1]
          },
          trys: [],
          ops: []
        },
        jw = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return jw.next = pw(0), jw.throw = pw(1), jw.return = pw(2), "function" === typeof Symbol && (jw[Symbol.iterator] = function() {
        return this
      }), jw;

      function pw(pw) {
        return function(ow) {
          return function(pw) {
            if (Uw) throw new TypeError("Generator is already executing.");
            for (; jw && (jw = 0, pw[0] && (uw = 0)), uw;) try {
              if (Uw = 1, Fw && (Dw = 2 & pw[0] ? Fw.return : pw[0] ? Fw.throw || ((Dw = Fw.return) && Dw.call(Fw), 0) : Fw.next) && !(Dw = Dw.call(Fw, pw[1])).done) return Dw;
              switch (Fw = 0, Dw && (pw = [2 & pw[0], Dw.value]), pw[0]) {
                case 0:
                case 1:
                  Dw = pw;
                  break;
                case 4:
                  return uw.label++, {
                    value: pw[1],
                    done: !1
                  };
                case 5:
                  uw.label++, Fw = pw[1], pw = [0];
                  continue;
                case 7:
                  pw = uw.ops.pop(), uw.trys.pop();
                  continue;
                default:
                  if (!(Dw = (Dw = uw.trys).length > 0 && Dw[Dw.length - 1]) && (6 === pw[0] || 2 === pw[0])) {
                    uw = 0;
                    continue
                  }
                  if (3 === pw[0] && (!Dw || pw[1] > Dw[0] && pw[1] < Dw[3])) {
                    uw.label = pw[1];
                    break
                  }
                  if (6 === pw[0] && uw.label < Dw[1]) {
                    uw.label = Dw[1], Dw = pw;
                    break
                  }
                  if (Dw && uw.label < Dw[2]) {
                    uw.label = Dw[2], uw.ops.push(pw);
                    break
                  }
                  Dw[2] && uw.ops.pop(), uw.trys.pop();
                  continue
              }
              pw = Pw.call(ww, uw)
            } catch (ow) {
              pw = [6, ow], Fw = 0
            } finally {
              Uw = Dw = 0
            }
            if (5 & pw[0]) throw pw[1];
            return {
              value: pw[0] ? pw[1] : void 0,
              done: !0
            }
          }([pw, ow])
        }
      }
    }
    var Zw = Object.create ? function(ww, Pw, Uw, Fw) {
      void 0 === Fw && (Fw = Uw);
      var Dw = Object.getOwnPropertyDescriptor(Pw, Uw);
      Dw && !("get" in Dw ? !Pw.__esModule : Dw.writable || Dw.configurable) || (Dw = {
        enumerable: !0,
        get: function() {
          return Pw[Uw]
        }
      }), Object.defineProperty(ww, Fw, Dw)
    } : function(ww, Pw, Uw, Fw) {
      void 0 === Fw && (Fw = Uw), ww[Fw] = Pw[Uw]
    };

    function gw(ww, Pw) {
      for (var Uw in ww) "default" === Uw || Object.prototype.hasOwnProperty.call(Pw, Uw) || Zw(Pw, ww, Uw)
    }

    function Ww(ww) {
      var Pw = "function" === typeof Symbol && Symbol.iterator,
        Uw = Pw && ww[Pw],
        Fw = 0;
      if (Uw) return Uw.call(ww);
      if (ww && "number" === typeof ww.length) return {
        next: function() {
          return ww && Fw >= ww.length && (ww = void 0), {
            value: ww && ww[Fw++],
            done: !ww
          }
        }
      };
      throw new TypeError(Pw ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function nw(ww, Pw) {
      var Uw = "function" === typeof Symbol && ww[Symbol.iterator];
      if (!Uw) return ww;
      var Fw, Dw, uw = Uw.call(ww),
        jw = [];
      try {
        for (;
          (void 0 === Pw || Pw-- > 0) && !(Fw = uw.next()).done;) jw.push(Fw.value)
      } catch (pw) {
        Dw = {
          error: pw
        }
      } finally {
        try {
          Fw && !Fw.done && (Uw = uw.return) && Uw.call(uw)
        } finally {
          if (Dw) throw Dw.error
        }
      }
      return jw
    }

    function sw() {
      for (var ww = [], Pw = 0; Pw < arguments.length; Pw++) ww = ww.concat(nw(arguments[Pw]));
      return ww
    }

    function aw() {
      for (var ww = 0, Pw = 0, Uw = arguments.length; Pw < Uw; Pw++) ww += arguments[Pw].length;
      var Fw = Array(ww),
        Dw = 0;
      for (Pw = 0; Pw < Uw; Pw++)
        for (var uw = arguments[Pw], jw = 0, pw = uw.length; jw < pw; jw++, Dw++) Fw[Dw] = uw[jw];
      return Fw
    }

    function Aw(ww, Pw, Uw) {
      if (Uw || 2 === arguments.length)
        for (var Fw, Dw = 0, uw = Pw.length; Dw < uw; Dw++) !Fw && Dw in Pw || (Fw || (Fw = Array.prototype.slice.call(Pw, 0, Dw)), Fw[Dw] = Pw[Dw]);
      return ww.concat(Fw || Array.prototype.slice.call(Pw))
    }

    function lw(ww) {
      return this instanceof lw ? (this.v = ww, this) : new lw(ww)
    }

    function dw(ww, Pw, Uw) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var Fw, Dw = Uw.apply(ww, Pw || []),
        uw = [];
      return Fw = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), jw("next"), jw("throw"), jw("return", (function(ww) {
        return function(Pw) {
          return Promise.resolve(Pw).then(ww, Lw)
        }
      })), Fw[Symbol.asyncIterator] = function() {
        return this
      }, Fw;

      function jw(ww, Pw) {
        Dw[ww] && (Fw[ww] = function(Pw) {
          return new Promise((function(Uw, Fw) {
            uw.push([ww, Pw, Uw, Fw]) > 1 || pw(ww, Pw)
          }))
        }, Pw && (Fw[ww] = Pw(Fw[ww])))
      }

      function pw(ww, Pw) {
        try {
          (Uw = Dw[ww](Pw)).value instanceof lw ? Promise.resolve(Uw.value.v).then(ow, Lw) : Kw(uw[0][2], Uw)
        } catch (Fw) {
          Kw(uw[0][3], Fw)
        }
        var Uw
      }

      function ow(ww) {
        pw("next", ww)
      }

      function Lw(ww) {
        pw("throw", ww)
      }

      function Kw(ww, Pw) {
        ww(Pw), uw.shift(), uw.length && pw(uw[0][0], uw[0][1])
      }
    }

    function Hw(ww) {
      var Pw, Uw;
      return Pw = {}, Fw("next"), Fw("throw", (function(ww) {
        throw ww
      })), Fw("return"), Pw[Symbol.iterator] = function() {
        return this
      }, Pw;

      function Fw(Fw, Dw) {
        Pw[Fw] = ww[Fw] ? function(Pw) {
          return (Uw = !Uw) ? {
            value: lw(ww[Fw](Pw)),
            done: !1
          } : Dw ? Dw(Pw) : Pw
        } : Dw
      }
    }

    function qw(ww) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var Pw, Uw = ww[Symbol.asyncIterator];
      return Uw ? Uw.call(ww) : (ww = Ww(ww), Pw = {}, Fw("next"), Fw("throw"), Fw("return"), Pw[Symbol.asyncIterator] = function() {
        return this
      }, Pw);

      function Fw(Uw) {
        Pw[Uw] = ww[Uw] && function(Pw) {
          return new Promise((function(Fw, Dw) {
            (function(ww, Pw, Uw, Fw) {
              Promise.resolve(Fw).then((function(Pw) {
                ww({
                  value: Pw,
                  done: Uw
                })
              }), Pw)
            })(Fw, Dw, (Pw = ww[Uw](Pw)).done, Pw.value)
          }))
        }
      }
    }

    function Mw(ww, Pw) {
      return Object.defineProperty ? Object.defineProperty(ww, "raw", {
        value: Pw
      }) : ww.raw = Pw, ww
    }
    var mw = Object.create ? function(ww, Pw) {
        Object.defineProperty(ww, "default", {
          enumerable: !0,
          value: Pw
        })
      } : function(ww, Pw) {
        ww.default = Pw
      },
      fw = function(ww) {
        return fw = Object.getOwnPropertyNames || function(ww) {
          var Pw = [];
          for (var Uw in ww) Object.prototype.hasOwnProperty.call(ww, Uw) && (Pw[Pw.length] = Uw);
          return Pw
        }, fw(ww)
      };

    function Bw(ww) {
      if (ww && ww.__esModule) return ww;
      var Pw = {};
      if (null != ww)
        for (var Uw = fw(ww), Fw = 0; Fw < Uw.length; Fw++) "default" !== Uw[Fw] && Zw(Pw, ww, Uw[Fw]);
      return mw(Pw, ww), Pw
    }

    function zw(ww) {
      return ww && ww.__esModule ? ww : {
        default: ww
      }
    }

    function Yw(ww, Pw, Uw, Fw) {
      if ("a" === Uw && !Fw) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof Pw ? ww !== Pw || !Fw : !Pw.has(ww)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === Uw ? Fw : "a" === Uw ? Fw.call(ww) : Fw ? Fw.value : Pw.get(ww)
    }

    function Sw(ww, Pw, Uw, Fw, Dw) {
      if ("m" === Fw) throw new TypeError("Private method is not writable");
      if ("a" === Fw && !Dw) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof Pw ? ww !== Pw || !Dw : !Pw.has(ww)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === Fw ? Dw.call(ww, Uw) : Dw ? Dw.value = Uw : Pw.set(ww, Uw), Uw
    }

    function iw(ww, Pw) {
      if (null === Pw || "object" !== typeof Pw && "function" !== typeof Pw) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof ww ? Pw === ww : ww.has(Pw)
    }

    function kw(ww, Pw, Uw) {
      if (null !== Pw && void 0 !== Pw) {
        if ("object" !== typeof Pw && "function" !== typeof Pw) throw new TypeError("Object expected.");
        var Fw, Dw;
        if (Uw) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          Fw = Pw[Symbol.asyncDispose]
        }
        if (void 0 === Fw) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          Fw = Pw[Symbol.dispose], Uw && (Dw = Fw)
        }
        if ("function" !== typeof Fw) throw new TypeError("Object not disposable.");
        Dw && (Fw = function() {
          try {
            Dw.call(this)
          } catch (ww) {
            return Promise.reject(ww)
          }
        }), ww.stack.push({
          value: Pw,
          dispose: Fw,
          async: Uw
        })
      } else Uw && ww.stack.push({
        async: !0
      });
      return Pw
    }
    var xw = "function" === typeof SuppressedError ? SuppressedError : function(ww, Pw, Uw) {
      var Fw = new Error(Uw);
      return Fw.name = "SuppressedError", Fw.error = ww, Fw.suppressed = Pw, Fw
    };

    function Gw(ww) {
      function Pw(Pw) {
        ww.error = ww.hasError ? new xw(Pw, ww.error, "An error was suppressed during disposal.") : Pw, ww.hasError = !0
      }
      var Uw, Fw = 0;
      return function Dw() {
        for (; Uw = ww.stack.pop();) try {
          if (!Uw.async && 1 === Fw) return Fw = 0, ww.stack.push(Uw), Promise.resolve().then(Dw);
          if (Uw.dispose) {
            var uw = Uw.dispose.call(Uw.value);
            if (Uw.async) return Fw |= 2, Promise.resolve(uw).then(Dw, (function(ww) {
              return Pw(ww), Dw()
            }))
          } else Fw |= 1
        } catch (jw) {
          Pw(jw)
        }
        if (1 === Fw) return ww.hasError ? Promise.reject(ww.error) : Promise.resolve();
        if (ww.hasError) throw ww.error
      }()
    }

    function vw(ww, Pw) {
      return "string" === typeof ww && /^\.\.?\//.test(ww) ? ww.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(ww, Uw, Fw, Dw, uw) {
        return Uw ? Pw ? ".jsx" : ".js" : !Fw || Dw && uw ? Fw + Dw + "." + uw.toLowerCase() + "js" : ww
      })) : ww
    }
    const Cw = {
      __extends: Dw,
      __assign: uw,
      __rest: jw,
      __decorate: pw,
      __param: ow,
      __esDecorate: Lw,
      __runInitializers: Kw,
      __propKey: tw,
      __setFunctionName: ew,
      __metadata: Qw,
      __awaiter: hw,
      __generator: Ew,
      __createBinding: Zw,
      __exportStar: gw,
      __values: Ww,
      __read: nw,
      __spread: sw,
      __spreadArrays: aw,
      __spreadArray: Aw,
      __await: lw,
      __asyncGenerator: dw,
      __asyncDelegator: Hw,
      __asyncValues: qw,
      __makeTemplateObject: Mw,
      __importStar: Bw,
      __importDefault: zw,
      __classPrivateFieldGet: Yw,
      __classPrivateFieldSet: Sw,
      __classPrivateFieldIn: iw,
      __addDisposableResource: kw,
      __disposeResources: Gw,
      __rewriteRelativeImportExtension: vw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);