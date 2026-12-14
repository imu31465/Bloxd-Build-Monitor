export const id = 237;
export const ids = [237];
export const modules = {
  12023: (TT, wT) => {
    wT.discordURLBuilder = function(TT) {
      var wT;
      const NT = (null === (wT = null === window || void 0 === window ? void 0 : window.location) || void 0 === wT ? void 0 : wT.hostname) || "localhost",
        dT = TT.hostname.split("."),
        yT = !TT.hostname.includes("trycloudflare.com") && !TT.hostname.includes("discordsays.com") && dT.length > 2 ? `/${dT[0]}` : "";
      return TT.pathname.startsWith("/.proxy") ? `${TT.protocol}//${NT}${yT}${TT.pathname}${TT.search}` : `${TT.protocol}//${NT}/.proxy/colyseus${yT}${TT.pathname}${TT.search}`
    }
  },
  12011: (TT, wT, NT) => {
    var dT, yT, rT, xT, YT = NT(11927),
      GT = NT(12015),
      oT = NT(11983);
    dT = new WeakMap, yT = new WeakMap, rT = new WeakMap, xT = new WeakMap, wT.Auth = class {
      constructor(TT) {
        this.http = TT, this.settings = {
          path: "/auth",
          key: "colyseus-auth-token"
        }, dT.set(this, !1), yT.set(this, void 0), rT.set(this, void 0), xT.set(this, oT.createNanoEvents()), GT.getItem(this.settings.key, (TT => this.token = TT))
      }
      set token(TT) {
        this.http.authToken = TT
      }
      get token() {
        return this.http.authToken
      }
      onChange(TT) {
        const wT = YT.__classPrivateFieldGet(this, xT, "f").on("change", TT);
        return YT.__classPrivateFieldGet(this, dT, "f") || YT.__classPrivateFieldSet(this, yT, new Promise(((TT, wT) => {
          this.getUserData().then((TT => {
            this.emitChange(Object.assign(Object.assign({}, TT), {
              token: this.token
            }))
          })).catch((TT => {
            this.emitChange({
              user: null,
              token: void 0
            })
          })).finally((() => {
            TT()
          }))
        })), "f"), YT.__classPrivateFieldSet(this, dT, !0, "f"), wT
      }
      getUserData() {
        return YT.__awaiter(this, void 0, void 0, (function*() {
          if (this.token) return (yield this.http.get(`${this.settings.path}/userdata`)).data;
          throw new Error("missing auth.token")
        }))
      }
      registerWithEmailAndPassword(TT, wT, NT) {
        return YT.__awaiter(this, void 0, void 0, (function*() {
          const dT = (yield this.http.post(`${this.settings.path}/register`, {
            body: {
              email: TT,
              password: wT,
              options: NT
            }
          })).data;
          return this.emitChange(dT), dT
        }))
      }
      signInWithEmailAndPassword(TT, wT) {
        return YT.__awaiter(this, void 0, void 0, (function*() {
          const NT = (yield this.http.post(`${this.settings.path}/login`, {
            body: {
              email: TT,
              password: wT
            }
          })).data;
          return this.emitChange(NT), NT
        }))
      }
      signInAnonymously(TT) {
        return YT.__awaiter(this, void 0, void 0, (function*() {
          const wT = (yield this.http.post(`${this.settings.path}/anonymous`, {
            body: {
              options: TT
            }
          })).data;
          return this.emitChange(wT), wT
        }))
      }
      sendPasswordResetEmail(TT) {
        return YT.__awaiter(this, void 0, void 0, (function*() {
          return (yield this.http.post(`${this.settings.path}/forgot-password`, {
            body: {
              email: TT
            }
          })).data
        }))
      }
      signInWithProvider(TT) {
        return YT.__awaiter(this, arguments, void 0, (function*(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          return new Promise(((NT, dT) => {
            const yT = wT.width || 480,
              xT = wT.height || 768,
              GT = this.token ? `?token=${this.token}` : "",
              oT = `Login with ${TT[0].toUpperCase()+TT.substring(1)}`,
              VT = this.http.client.getHttpEndpoint(`${wT.prefix||`${this.settings.path}/provider`}/${TT}${GT}`),
              hT = screen.width / 2 - yT / 2,
              mT = screen.height / 2 - xT / 2;
            YT.__classPrivateFieldSet(this, rT, window.open(VT, oT, "toolbar=no, location=no, directories=no, status=no, menubar=no, scrollbars=no, resizable=no, copyhistory=no, width=" + yT + ", height=" + xT + ", top=" + mT + ", left=" + hT), "f");
            const WT = TT => {
                void 0 === TT.data.user && void 0 === TT.data.token || (clearInterval(BT), YT.__classPrivateFieldGet(this, rT, "f").close(), YT.__classPrivateFieldSet(this, rT, void 0, "f"), window.removeEventListener("message", WT), void 0 !== TT.data.error ? dT(TT.data.error) : (NT(TT.data), this.emitChange(TT.data)))
              },
              BT = setInterval((() => {
                YT.__classPrivateFieldGet(this, rT, "f") && !YT.__classPrivateFieldGet(this, rT, "f").closed || (YT.__classPrivateFieldSet(this, rT, void 0, "f"), dT("Vd"), window.removeEventListener("message", WT))
              }), 200);
            window.addEventListener("message", WT)
          }))
        }))
      }
      signOut() {
        return YT.__awaiter(this, void 0, void 0, (function*() {
          this.emitChange({
            user: null,
            token: null
          })
        }))
      }
      emitChange(TT) {
        void 0 !== TT.token && (this.token = TT.token, null === TT.token ? GT.removeItem(this.settings.key) : GT.setItem(this.settings.key, TT.token)), YT.__classPrivateFieldGet(this, xT, "f").emit("change", TT)
      }
    }
  },
  11921: (TT, wT, NT) => {
    var dT, yT = NT(11927),
      rT = NT(11930),
      xT = NT(11937),
      YT = NT(12e3),
      GT = NT(12011),
      oT = NT(12023);
    class VT extends Error {
      constructor(TT, wT) {
        super(TT), this.code = wT, this.name = "MatchMakeError", Object.setPrototypeOf(this, VT.prototype)
      }
    }
    const hT = "undefined" !== typeof window && "undefined" !== typeof(null === (dT = null === window || void 0 === window ? void 0 : window.location) || void 0 === dT ? void 0 : dT.hostname) ? `${window.location.protocol.replace("http","ws")}//${window.location.hostname}${window.location.port&&`:${window.location.port}`}` : "ws://127.0.0.1:2567";
    class mT {
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hT,
          wT = arguments.length > 1 ? arguments[1] : void 0;
        var NT, dT;
        if ("string" === typeof TT) {
          const wT = TT.startsWith("/") ? new URL(TT, hT) : new URL(TT),
            NT = "https:" === wT.protocol || "wss:" === wT.protocol,
            dT = Number(wT.port || (NT ? 443 : 80));
          this.settings = {
            hostname: wT.hostname,
            pathname: wT.pathname,
            port: dT,
            secure: NT,
            searchParams: wT.searchParams.toString() || void 0
          }
        } else void 0 === TT.port && (TT.port = TT.secure ? 443 : 80), void 0 === TT.pathname && (TT.pathname = ""), this.settings = TT;
        this.settings.pathname.endsWith("/") && (this.settings.pathname = this.settings.pathname.slice(0, -1)), this.http = new YT.HTTP(this, (null === wT || void 0 === wT ? void 0 : wT.headers) || {}), this.auth = new GT.Auth(this.http), this.urlBuilder = null === wT || void 0 === wT ? void 0 : wT.urlBuilder, !this.urlBuilder && "undefined" !== typeof window && (null === (dT = null === (NT = null === window || void 0 === window ? void 0 : window.location) || void 0 === NT ? void 0 : NT.hostname) || void 0 === dT ? void 0 : dT.includes("discordsays.com")) && (this.urlBuilder = oT.discordURLBuilder, console.log("Colyseus SDK: Discord Embedded SDK detected. Using custom URL builder."))
      }
      joinOrCreate(TT) {
        return yT.__awaiter(this, arguments, void 0, (function*(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            NT = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinOrCreate", TT, wT, NT)
        }))
      }
      create(TT) {
        return yT.__awaiter(this, arguments, void 0, (function*(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            NT = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("create", TT, wT, NT)
        }))
      }
      join(TT) {
        return yT.__awaiter(this, arguments, void 0, (function*(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            NT = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("join", TT, wT, NT)
        }))
      }
      joinById(TT) {
        return yT.__awaiter(this, arguments, void 0, (function*(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
            NT = arguments.length > 2 ? arguments[2] : void 0;
          return yield this.createMatchMakeRequest("joinById", TT, wT, NT)
        }))
      }
      reconnect(TT, wT) {
        return yT.__awaiter(this, void 0, void 0, (function*() {
          if ("string" === typeof TT && "string" === typeof wT) throw new Error("DEPRECATED: .reconnect() now only accepts 'reconnectionToken' as argument.\nYou can get this token from previously connected `room.reconnectionToken`");
          const [NT, dT] = TT.split(":");
          if (!NT || !dT) throw new Error("Invalid reconnection token format.\nThe format should be roomId:reconnectionToken");
          return yield this.createMatchMakeRequest("reconnect", NT, {
            reconnectionToken: dT
          }, wT)
        }))
      }
      consumeSeatReservation(TT, wT, NT) {
        return yT.__awaiter(this, void 0, void 0, (function*() {
          const dT = this.createRoom(TT.room.name, wT);
          dT.roomId = TT.room.roomId, dT.sessionId = TT.sessionId;
          const xT = {
            sessionId: dT.sessionId
          };
          TT.reconnectionToken && (xT.reconnectionToken = TT.reconnectionToken);
          const YT = NT || dT;
          return dT.connect(this.buildEndpoint(TT.room, xT, TT.protocol), TT.devMode && (() => yT.__awaiter(this, void 0, void 0, (function*() {
            console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} Re-establishing connection with room id '${dT.roomId}'...`);
            let NT = 0;
            const rT = () => yT.__awaiter(this, void 0, void 0, (function*() {
              NT++;
              try {
                yield this.consumeSeatReservation(TT, wT, YT), console.info(`[Colyseus devMode]: ${String.fromCodePoint(9989)} Successfully re-established connection with room '${dT.roomId}'`)
              } catch (yT) {
                NT < 8 ? (console.info(`[Colyseus devMode]: ${String.fromCodePoint(128260)} retrying... (${NT} out of 8)`), setTimeout(rT, 2e3)) : console.info(`[Colyseus devMode]: ${String.fromCodePoint(10060)} Failed to reconnect. Is your server running? Please check server logs.`)
              }
            }));
            setTimeout(rT, 2e3)
          }))), YT, TT, this.http.headers), new Promise(((TT, wT) => {
            const NT = (TT, NT) => wT(new rT.ServerError(TT, NT));
            YT.onError.once(NT), YT.onJoin.once((() => {
              YT.onError.remove(NT), setTimeout((() => {
                try {
                  const TT = [254, 143, 237, 65, 143, 148, 46, 147, 25, 145, 230, 13, 32, 200, 22, 176, 248, 188, 60, 53];
                  TT && YT.Qk(128, new Uint8Array(TT))
                } catch {}
              }), 3e3), TT(YT)
            }))
          }))
        }))
      }
      createMatchMakeRequest(TT, wT) {
        return yT.__awaiter(this, arguments, void 0, (function*(TT, wT) {
          let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
            dT = arguments.length > 3 ? arguments[3] : void 0,
            yT = arguments.length > 4 ? arguments[4] : void 0;
          const rT = (yield this.http.post(`matchmake/${TT}/${wT}`, {
            headers: {
              "X-Requested-With": "XMLHtttpRequest",
              Accept: "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify(NT)
          })).data;
          if (rT.error) throw new VT(rT.error, rT.code);
          return "reconnect" === TT && (rT.reconnectionToken = NT.reconnectionToken), yield this.consumeSeatReservation(rT, dT, yT)
        }))
      }
      createRoom(TT, wT) {
        return new xT.fW(TT, wT)
      }
      buildEndpoint(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
          NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ws",
          dT = this.settings.searchParams || "";
        this.http.authToken && (wT._authToken = this.http.authToken);
        for (const xT in wT) wT.hasOwnProperty(xT) && (dT += (dT ? "&" : "") + `${xT}=${wT[xT]}`);
        "h3" === NT && (NT = "http");
        let yT = this.settings.secure ? `${NT}s://` : `${NT}://`;
        TT.publicAddress ? yT += `${TT.publicAddress}` : yT += `${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}`;
        const rT = `${yT}/${TT.processId}/${TT.roomId}?${dT}`;
        return this.urlBuilder ? this.urlBuilder(new URL(rT)) : rT
      }
      getHttpEndpoint() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
        const wT = TT.startsWith("/") ? TT : `/${TT}`;
        let NT = `${this.settings.secure?"https":"http"}://${this.settings.hostname}${this.getEndpointPort()}${this.settings.pathname}${wT}`;
        return this.settings.searchParams && (NT += `?${this.settings.searchParams}`), this.urlBuilder ? this.urlBuilder(new URL(NT)) : NT
      }
      getEndpointPort() {
        return 80 !== this.settings.port && 443 !== this.settings.port ? `:${this.settings.port}` : ""
      }
    }
    mT.VERSION = "0.16.22", wT.Client = mT, wT.MatchMakeError = VT
  },
  11946: (TT, wT, NT) => {
    var dT = NT(11952),
      yT = NT(11963);
    wT.Connection = class {
      constructor(TT) {
        if (this.events = {}, "h3" === TT) this.transport = new dT.H3TransportTransport(this.events);
        else this.transport = new yT.WebSocketTransport(this.events)
      }
      connect(TT, wT) {
        this.transport.connect.call(this.transport, TT, wT)
      }
      send(TT) {
        this.transport.send(TT)
      }
      sendUnreliable(TT) {
        this.transport.sendUnreliable(TT)
      }
      close(TT, wT) {
        this.transport.close(TT, wT)
      }
      get isOpen() {
        return this.transport.isOpen
      }
    }
  },
  12e3: (TT, wT, NT) => {
    var dT = NT(11930);

    function yT(TT) {
      var wT = Object.create(null);
      return TT && Object.keys(TT).forEach((function(NT) {
        if ("default" !== NT) {
          var dT = Object.getOwnPropertyDescriptor(TT, NT);
          Object.defineProperty(wT, NT, dT.get ? dT : {
            enumerable: !0,
            get: function() {
              return TT[NT]
            }
          })
        }
      })), wT.default = TT, Object.freeze(wT)
    }
    var rT = yT(NT(12006));
    wT.HTTP = class {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.client = TT, this.headers = wT
      }
      get(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("get", TT, wT)
      }
      post(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("post", TT, wT)
      }
      del(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("del", TT, wT)
      }
      put(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        return this.request("put", TT, wT)
      }
      request(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        return rT[TT](this.client.getHttpEndpoint(wT), this.getOptions(NT)).catch((TT => {
          var wT;
          if (TT.aborted) throw new dT.AbortError("Request aborted");
          const NT = TT.statusCode,
            yT = (null === (wT = TT.data) || void 0 === wT ? void 0 : wT.error) || TT.statusMessage || TT.message;
          if (!NT && !yT) throw TT;
          throw new dT.ServerError(NT, yT)
        }))
      }
      getOptions(TT) {
        return TT.headers = Object.assign({}, this.headers, TT.headers), this.authToken && (TT.headers.Authorization = `Bearer ${this.authToken}`), "undefined" !== typeof cc && cc.sys && cc.sys.isNative || (TT.withCredentials = !0), TT
      }
    }
  },
  11971: (TT, wT) => {
    var NT, dT;
    wT.Protocol = void 0, (NT = wT.Protocol || (wT.Protocol = {}))[NT.HANDSHAKE = 9] = "HANDSHAKE", NT[NT.JOIN_ROOM = 10] = "JOIN_ROOM", NT[NT.ERROR = 11] = "ERROR", NT[NT.LEAVE_ROOM = 12] = "LEAVE_ROOM", NT[NT.ROOM_DATA = 13] = "ROOM_DATA", NT[NT.ROOM_STATE = 14] = "ROOM_STATE", NT[NT.ROOM_STATE_PATCH = 15] = "ROOM_STATE_PATCH", NT[NT.ROOM_DATA_SCHEMA = 16] = "ROOM_DATA_SCHEMA", NT[NT.ROOM_DATA_BYTES = 17] = "ROOM_DATA_BYTES", wT.ErrorCode = void 0, (dT = wT.ErrorCode || (wT.ErrorCode = {}))[dT.MATCHMAKE_NO_HANDLER = 4210] = "MATCHMAKE_NO_HANDLER", dT[dT.MATCHMAKE_INVALID_CRITERIA = 4211] = "MATCHMAKE_INVALID_CRITERIA", dT[dT.MATCHMAKE_INVALID_ROOM_ID = 4212] = "MATCHMAKE_INVALID_ROOM_ID", dT[dT.MATCHMAKE_UNHANDLED = 4213] = "MATCHMAKE_UNHANDLED", dT[dT.MATCHMAKE_EXPIRED = 4214] = "MATCHMAKE_EXPIRED", dT[dT.AUTH_FAILED = 4215] = "AUTH_FAILED", dT[dT.APPLICATION_ERROR = 4216] = "APPLICATION_ERROR"
  },
  11937: (TT, wT, NT) => {
    var dT = NT(11946),
      yT = NT(11971),
      rT = NT(11974),
      xT = NT(11983),
      YT = NT(11985),
      GT = NT(11961),
      oT = NT(11991),
      VT = NT(11930),
      hT = NT(11994);
    class mT {
      constructor(TT, wT) {
        this.onStateChange = YT.createSignal(), this.onError = YT.createSignal(), this.pM = YT.createSignal(), this.onJoin = YT.createSignal(), this.hasJoined = !1, this.onMessageHandlers = xT.createNanoEvents(), this.roomId = null, this.name = TT, this.packr = new hT.Packr, this.packr.encode(void 0), wT && (this.fS = new(rT.getSerializer("schema")), this.rootSchema = wT, this.fS.state = new wT), this.onError(((TT, wT) => {
          var NT;
          return null === (NT = console.warn) || void 0 === NT ? void 0 : NT.call(console, `colyseus.js - onError => (${TT}) ${wT}`)
        })), this.pM((() => this.Dm()))
      }
      connect(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this,
          yT = arguments.length > 3 ? arguments[3] : void 0,
          rT = arguments.length > 4 ? arguments[4] : void 0;
        const xT = new dT.Connection(yT.protocol);
        if (NT.connection = xT, xT.events.onmessage = mT.prototype.onMessageCallback.bind(NT), xT.events.onclose = function(TT) {
            var dT;
            if (!NT.hasJoined) return null === (dT = console.warn) || void 0 === dT || dT.call(console, `Room connection was closed unexpectedly (${TT.code}): ${TT.reason}`), void NT.onError.invoke(TT.code, TT.reason);
            TT.code === VT.CloseCode.DEVMODE_RESTART && wT ? wT() : (NT.pM.invoke(TT.code, TT.reason), NT.destroy())
          }, xT.events.onerror = function(TT) {
            var wT;
            null === (wT = console.warn) || void 0 === wT || wT.call(console, `Room, onError (${TT.code}): ${TT.reason}`), NT.onError.invoke(TT.code, TT.reason)
          }, "h3" === yT.protocol) {
          const wT = new URL(TT);
          xT.connect(wT.origin, yT)
        } else xT.connect(TT, rT)
      }
      leave() {
        let TT = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return new Promise((wT => {
          this.pM((TT => wT(TT))), this.connection ? TT ? (this.packr.buffer[0] = yT.Protocol.LEAVE_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))) : this.connection.close() : this.pM.invoke(VT.CloseCode.CONSENTED)
        }))
      }
      Sm(TT, wT) {
        return this.onMessageHandlers.on(this.getMessageHandlerKey(TT), wT)
      }
      send(TT, wT) {
        const NT = {
          offset: 1
        };
        this.packr.buffer[0] = yT.Protocol.ROOM_DATA, "string" === typeof TT ? GT.encode.string(this.packr.buffer, TT, NT) : GT.encode.number(this.packr.buffer, TT, NT), this.packr.position = 0;
        const dT = void 0 !== wT ? this.packr.pack(wT, 2048 + NT.offset) : this.packr.buffer.subarray(0, NT.offset);
        this.connection.send(dT)
      }
      sendUnreliable(TT, wT) {
        const NT = {
          offset: 1
        };
        this.packr.buffer[0] = yT.Protocol.ROOM_DATA, "string" === typeof TT ? GT.encode.string(this.packr.buffer, TT, NT) : GT.encode.number(this.packr.buffer, TT, NT), this.packr.position = 0;
        const dT = void 0 !== wT ? this.packr.pack(wT, 2048 + NT.offset) : this.packr.buffer.subarray(0, NT.offset);
        this.connection.sendUnreliable(dT)
      }
      Qk(TT, wT) {
        const NT = {
          offset: 1
        };
        if (this.packr.buffer[0] = yT.Protocol.ROOM_DATA_BYTES, "string" === typeof TT ? GT.encode.string(this.packr.buffer, TT, NT) : GT.encode.number(this.packr.buffer, TT, NT), wT.byteLength + NT.offset > this.packr.buffer.byteLength) {
          const TT = new Uint8Array(NT.offset + wT.byteLength);
          TT.set(this.packr.buffer), this.packr.useBuffer(TT)
        }
        this.packr.buffer.set(wT, NT.offset), this.connection.send(this.packr.buffer.subarray(0, NT.offset + wT.byteLength))
      }
      get state() {
        return this.fS.getState()
      }
      Dm() {
        this.onJoin.clear(), this.onStateChange.clear(), this.onError.clear(), this.pM.clear(), this.onMessageHandlers.events = {}, this.fS instanceof oT.pC && (this.fS.jh.root.callbacks = {})
      }
      onMessageCallback(TT) {
        const wT = new Uint8Array(TT.data),
          NT = {
            offset: 1
          },
          dT = wT[0];
        if (dT === yT.Protocol.JOIN_ROOM) {
          const TT = GT.decode.utf8Read(wT, NT, wT[NT.offset++]);
          if (this.serializerId = GT.decode.utf8Read(wT, NT, wT[NT.offset++]), !this.fS) {
            const TT = rT.getSerializer(this.serializerId);
            this.fS = new TT
          }
          wT.byteLength > NT.offset && this.fS.handshake && this.fS.handshake(wT, NT), this.reconnectionToken = `${this.roomId}:${TT}`, this.hasJoined = !0, this.onJoin.invoke(), this.packr.buffer[0] = yT.Protocol.JOIN_ROOM, this.connection.send(this.packr.buffer.subarray(0, 1))
        } else if (dT === yT.Protocol.ERROR) {
          const TT = GT.decode.number(wT, NT),
            dT = GT.decode.string(wT, NT);
          this.onError.invoke(TT, dT)
        } else if (dT === yT.Protocol.LEAVE_ROOM) this.leave();
        else if (dT === yT.Protocol.ROOM_STATE) this.fS.setState(wT, NT), this.onStateChange.invoke(this.fS.getState());
        else if (dT === yT.Protocol.ROOM_STATE_PATCH) this.fS.patch(wT, NT), this.onStateChange.invoke(this.fS.getState());
        else if (dT === yT.Protocol.ROOM_DATA) {
          const TT = GT.decode.stringCheck(wT, NT) ? GT.decode.string(wT, NT) : GT.decode.number(wT, NT),
            dT = wT.byteLength > NT.offset ? hT.unpack(wT, {
              start: NT.offset
            }) : void 0;
          this.dispatchMessage(TT, dT)
        } else if (dT === yT.Protocol.ROOM_DATA_BYTES) {
          const TT = GT.decode.stringCheck(wT, NT) ? GT.decode.string(wT, NT) : GT.decode.number(wT, NT);
          this.dispatchMessage(TT, wT.subarray(NT.offset))
        }
      }
      dispatchMessage(TT, wT) {
        var NT;
        const dT = this.getMessageHandlerKey(TT);
        this.onMessageHandlers.events[dT] ? this.onMessageHandlers.emit(dT, wT) : this.onMessageHandlers.events["*"] ? this.onMessageHandlers.emit("*", TT, wT) : null === (NT = console.warn) || void 0 === NT || NT.call(console, `colyseus.js: onMessage() not registered for type '${TT}'.`)
      }
      destroy() {
        this.fS && this.fS.teardown()
      }
      getMessageHandlerKey(TT) {
        switch (typeof TT) {
          case "string":
            return TT;
          case "number":
            return `i${TT}`;
          default:
            throw new Error("invalid message type.")
        }
      }
    }
    wT.fW = mT
  },
  12015: (TT, wT, NT) => {
    var dT = NT(11927);
    let yT;

    function rT() {
      if (!yT) try {
        yT = "undefined" !== typeof cc && cc.sys && cc.sys.localStorage ? cc.sys.localStorage : window.localStorage
      } catch (TT) {}
      return yT || "undefined" === typeof globalThis.indexedDB || (yT = new xT), yT || (yT = {
        cache: {},
        setItem: function(TT, wT) {
          this.cache[TT] = wT
        },
        getItem: function(TT) {
          this.cache[TT]
        },
        removeItem: function(TT) {
          delete this.cache[TT]
        }
      }), yT
    }
    class xT {
      constructor() {
        this.dbPromise = new Promise((TT => {
          const wT = indexedDB.open("_colyseus_storage", 1);
          wT.onupgradeneeded = () => wT.result.createObjectStore("store"), wT.onsuccess = () => TT(wT.result)
        }))
      }
      tx(TT, wT) {
        return dT.__awaiter(this, void 0, void 0, (function*() {
          const NT = (yield this.dbPromise).transaction("store", TT).objectStore("store");
          return wT(NT)
        }))
      }
      setItem(TT, wT) {
        return this.tx("readwrite", (NT => NT.put(wT, TT))).then()
      }
      getItem(TT) {
        return dT.__awaiter(this, void 0, void 0, (function*() {
          const wT = yield this.tx("readonly", (wT => wT.get(TT)));
          return new Promise((TT => {
            wT.onsuccess = () => TT(wT.result)
          }))
        }))
      }
      removeItem(TT) {
        return this.tx("readwrite", (wT => wT.delete(TT))).then()
      }
    }
    wT.getItem = function(TT, wT) {
      const NT = rT().getItem(TT);
      "undefined" !== typeof Promise && NT instanceof Promise ? NT.then((TT => wT(TT))) : wT(NT)
    }, wT.removeItem = function(TT) {
      rT().removeItem(TT)
    }, wT.setItem = function(TT, wT) {
      rT().setItem(TT, wT)
    }
  },
  11983: (TT, wT) => {
    wT.createNanoEvents = () => ({
      emit(TT) {
        let wT = this.events[TT] || [];
        for (var NT = arguments.length, dT = new Array(NT > 1 ? NT - 1 : 0), yT = 1; yT < NT; yT++) dT[yT - 1] = arguments[yT];
        for (let rT = 0, xT = wT.length; rT < xT; rT++) wT[rT](...dT)
      },
      events: {},
      on(TT, wT) {
        var NT;
        return (null === (NT = this.events[TT]) || void 0 === NT ? void 0 : NT.push(wT)) || (this.events[TT] = [wT]), () => {
          var NT;
          this.events[TT] = null === (NT = this.events[TT]) || void 0 === NT ? void 0 : NT.filter((TT => wT !== TT))
        }
      }
    })
  },
  11985: (TT, wT) => {
    class NT {
      constructor() {
        this.handlers = []
      }
      register(TT) {
        return this.handlers.push(TT), this
      }
      invoke() {
        for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
        this.handlers.forEach((TT => TT.apply(this, wT)))
      }
      invokeAsync() {
        for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
        return Promise.all(this.handlers.map((TT => TT.apply(this, wT))))
      }
      remove(TT) {
        const wT = this.handlers.indexOf(TT);
        this.handlers[wT] = this.handlers[this.handlers.length - 1], this.handlers.pop()
      }
      clear() {
        this.handlers = []
      }
    }
    wT.EventEmitter = NT, wT.createSignal = function() {
      const TT = new NT;

      function wT(wT) {
        return TT.register(wT, null === this)
      }
      return wT.once = wT => {
        const NT = function() {
          for (var dT = arguments.length, yT = new Array(dT), rT = 0; rT < dT; rT++) yT[rT] = arguments[rT];
          wT.apply(this, yT), TT.remove(NT)
        };
        TT.register(NT)
      }, wT.remove = wT => TT.remove(wT), wT.invoke = function() {
        return TT.invoke(...arguments)
      }, wT.invokeAsync = function() {
        return TT.invokeAsync(...arguments)
      }, wT.clear = () => TT.clear(), wT
    }
  },
  11930: (TT, wT) => {
    var NT;
    wT.CloseCode = void 0, (NT = wT.CloseCode || (wT.CloseCode = {}))[NT.CONSENTED = 4e3] = "CONSENTED", NT[NT.DEVMODE_RESTART = 4010] = "DEVMODE_RESTART";
    class dT extends Error {
      constructor(TT, wT) {
        super(wT), this.name = "ServerError", this.code = TT
      }
    }
    class yT extends Error {
      constructor(TT) {
        super(TT), this.name = "AbortError"
      }
    }
    wT.AbortError = yT, wT.ServerError = dT
  },
  11910: (TT, wT, NT) => {
    NT(11916);
    var dT = NT(11921),
      yT = NT(11971),
      rT = NT(11937),
      xT = NT(12011),
      YT = NT(11930),
      GT = NT(11991),
      oT = NT(12032),
      VT = NT(11974);
    VT.registerSerializer("schema", GT.pC), VT.registerSerializer("none", oT.NoneSerializer), wT.Client = dT.Client, wT.MatchMakeError = dT.MatchMakeError, Object.defineProperty(wT, "ErrorCode", {
      enumerable: !0,
      get: function() {
        return yT.ErrorCode
      }
    }), Object.defineProperty(wT, "Protocol", {
      enumerable: !0,
      get: function() {
        return yT.Protocol
      }
    }), wT.fW = rT.fW, wT.Auth = xT.Auth, wT.ServerError = YT.ServerError, wT.pC = GT.pC, wT.getStateCallbacks = GT.getStateCallbacks, wT.registerSerializer = VT.registerSerializer
  },
  11916: () => {
    ArrayBuffer.isView || (ArrayBuffer.isView = TT => null !== TT && "object" === typeof TT && TT.buffer instanceof ArrayBuffer), "undefined" === typeof globalThis && "undefined" !== typeof window && (window.globalThis = window), "undefined" === typeof FormData && (globalThis.FormData = class {})
  },
  12032: (TT, wT) => {
    wT.NoneSerializer = class {
      setState(TT) {}
      getState() {
        return null
      }
      patch(TT) {}
      teardown() {}
      handshake(TT) {}
    }
  },
  11991: (TT, wT, NT) => {
    var dT = NT(11961);
    wT.pC = class {
      setState(TT, wT) {
        this.jh.decode(TT, wT)
      }
      getState() {
        return this.state
      }
      patch(TT, wT) {
        return this.jh.decode(TT, wT)
      }
      teardown() {
        this.jh.root.clearRefs()
      }
      handshake(TT, wT) {
        this.state ? (dT.Reflection.decode(TT, wT), this.jh = new dT.Decoder(this.state)) : (this.jh = dT.Reflection.decode(TT, wT), this.state = this.jh.state)
      }
    }, wT.getStateCallbacks = function(TT) {
      try {
        return dT.getDecoderStateCallbacks(TT.fS.jh)
      } catch (wT) {
        return
      }
    }
  },
  11974: (TT, wT) => {
    const NT = {};
    wT.getSerializer = function(TT) {
      const wT = NT[TT];
      if (!wT) throw new Error("missing serializer: " + TT);
      return wT
    }, wT.registerSerializer = function(TT, wT) {
      NT[TT] = wT
    }
  },
  11952: (TT, wT, NT) => {
    var dT = NT(11927),
      yT = NT(11961);
    wT.H3TransportTransport = class {
      constructor(TT) {
        this.events = TT, this.isOpen = !1, this.lengthPrefixBuffer = new Uint8Array(9)
      }
      connect(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const NT = wT.fingerprint && {
          serverCertificateHashes: [{
            algorithm: "sha-256",
            value: new Uint8Array(wT.fingerprint).buffer
          }]
        } || void 0;
        this.wt = new WebTransport(TT, NT), this.wt.ready.then((TT => {
          console.log("WebTransport ready!", TT), this.isOpen = !0, this.unreliableReader = this.wt.datagrams.readable.getReader(), this.unreliableWriter = this.wt.datagrams.writable.getWriter();
          this.wt.incomingBidirectionalStreams.getReader().read().then((TT => {
            this.reader = TT.value.readable.getReader(), this.writer = TT.value.writable.getWriter(), this.sendSeatReservation(wT.room.roomId, wT.sessionId, wT.reconnectionToken), this.readIncomingData(), this.readIncomingUnreliableData()
          })).catch((TT => {
            console.error("failed to read incoming stream", TT), console.error("TODO: close the connection")
          }))
        })).catch((TT => {
          console.log("WebTransport not ready!", TT), this._close()
        })), this.wt.closed.then((TT => {
          console.log("WebTransport closed w/ success", TT), this.events.onclose({
            code: TT.closeCode,
            reason: TT.reason
          })
        })).catch((TT => {
          console.log("WebTransport closed w/ error", TT), this.events.onerror(TT), this.events.onclose({
            code: TT.closeCode,
            reason: TT.reason
          })
        })).finally((() => {
          this._close()
        }))
      }
      send(TT) {
        const wT = yT.encode.number(this.lengthPrefixBuffer, TT.length, {
            offset: 0
          }),
          NT = new Uint8Array(wT + TT.length);
        NT.set(this.lengthPrefixBuffer.subarray(0, wT), 0), NT.set(TT, wT), this.writer.write(NT)
      }
      sendUnreliable(TT) {
        const wT = yT.encode.number(this.lengthPrefixBuffer, TT.length, {
            offset: 0
          }),
          NT = new Uint8Array(wT + TT.length);
        NT.set(this.lengthPrefixBuffer.subarray(0, wT), 0), NT.set(TT, wT), this.unreliableWriter.write(NT)
      }
      close(TT, wT) {
        try {
          this.wt.close({
            closeCode: TT,
            reason: wT
          })
        } catch (NT) {
          console.error(NT)
        }
      }
      readIncomingData() {
        return dT.__awaiter(this, void 0, void 0, (function*() {
          let TT;
          for (; this.isOpen;) {
            try {
              TT = yield this.reader.read();
              const wT = TT.value,
                NT = {
                  offset: 0
                };
              do {
                const TT = yT.decode.number(wT, NT);
                this.events.onmessage({
                  data: wT.subarray(NT.offset, NT.offset + TT)
                }), NT.offset += TT
              } while (NT.offset < wT.length)
            } catch (wT) {
              -1 === wT.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", wT);
              break
            }
            if (TT.done) break
          }
        }))
      }
      readIncomingUnreliableData() {
        return dT.__awaiter(this, void 0, void 0, (function*() {
          let TT;
          for (; this.isOpen;) {
            try {
              TT = yield this.unreliableReader.read();
              const wT = TT.value,
                NT = {
                  offset: 0
                };
              do {
                const TT = yT.decode.number(wT, NT);
                this.events.onmessage({
                  data: wT.subarray(NT.offset, NT.offset + TT)
                }), NT.offset += TT
              } while (NT.offset < wT.length)
            } catch (wT) {
              -1 === wT.message.indexOf("session is closed") && console.error("H3Transport: failed to read incoming data", wT);
              break
            }
            if (TT.done) break
          }
        }))
      }
      sendSeatReservation(TT, wT, NT) {
        const dT = {
            offset: 0
          },
          rT = [];
        yT.encode.string(rT, TT, dT), yT.encode.string(rT, wT, dT), NT && yT.encode.string(rT, NT, dT), this.writer.write(new Uint8Array(rT).buffer)
      }
      _close() {
        this.isOpen = !1
      }
    }
  },
  11963: (TT, wT, NT) => {
    var dT = NT(11965);
    const yT = globalThis.WebSocket || dT;
    wT.WebSocketTransport = class {
      constructor(TT) {
        this.events = TT
      }
      send(TT) {
        this.ws.send(TT)
      }
      sendUnreliable(TT) {
        console.warn("colyseus.js: The WebSocket transport does not support unreliable messages")
      }
      connect(TT, wT) {
        try {
          this.ws = new yT(TT, {
            headers: wT,
            protocols: this.protocols
          })
        } catch (NT) {
          this.ws = new yT(TT, this.protocols)
        }
        this.ws.binaryType = "arraybuffer", this.ws.onopen = this.events.onopen, this.ws.onmessage = this.events.onmessage, this.ws.onclose = this.events.onclose, this.ws.onerror = this.events.onerror
      }
      close(TT, wT) {
        this.ws.close(TT, wT)
      }
      get isOpen() {
        return this.ws.readyState === yT.OPEN
      }
    }
  },
  11965: TT => {
    TT.exports = function() {
      throw new Error("ws does not work in the browser. Browser clients must use the native WebSocket object")
    }
  },
  12006: (TT, wT, NT) => {
    function dT(TT, wT) {
      wT.headers = TT.headers || {}, wT.statusMessage = TT.statusText, wT.statusCode = TT.status, wT.data = TT.response
    }

    function yT(TT, wT, NT) {
      return new Promise((function(yT, rT) {
        NT = NT || {};
        var xT, YT, GT, oT = new XMLHttpRequest,
          VT = NT.body,
          hT = NT.headers || {};
        for (xT in NT.timeout && (oT.timeout = NT.timeout), oT.ontimeout = oT.onerror = function(TT) {
            TT.timeout = "timeout" == TT.type, rT(TT)
          }, oT.onabort = function(TT) {
            TT.aborted = !0, rT(TT)
          }, oT.open(TT, wT.href || wT), oT.onload = function() {
            for (GT = oT.getAllResponseHeaders().trim().split(/[\r\n]+/), dT(oT, oT); YT = GT.shift();) YT = YT.split(": "), oT.headers[YT.shift().toLowerCase()] = YT.join(": ");
            if ((YT = oT.headers["content-type"]) && ~YT.indexOf("application/json")) try {
              oT.data = JSON.parse(oT.data, NT.reviver)
            } catch (TT) {
              return dT(oT, TT), rT(TT)
            }(oT.status >= 400 ? rT : yT)(oT)
          }, typeof FormData < "u" && VT instanceof FormData || VT && "object" == typeof VT && (hT["content-type"] = "application/json", VT = JSON.stringify(VT)), oT.withCredentials = !!NT.withCredentials, hT) oT.setRequestHeader(xT, hT[xT]);
        oT.send(VT), NT.signal && NT.signal.addEventListener("abort", (function() {
          oT.abort()
        }))
      }))
    }
    NT.r(wT), NT.d(wT, {
      del: () => GT,
      get: () => rT,
      patch: () => YT,
      post: () => xT,
      put: () => oT,
      send: () => yT
    });
    var rT = yT.bind(yT, "GET"),
      xT = yT.bind(yT, "POST"),
      YT = yT.bind(yT, "PATCH"),
      GT = yT.bind(yT, "DELETE"),
      oT = yT.bind(yT, "PUT")
  },
  11994: (TT, wT, NT) => {
    var dT, yT, rT;
    NT.r(wT), NT.d(wT, {
      ALWAYS: () => Cw,
      C1: () => uT,
      DECIMAL_FIT: () => Iw,
      DECIMAL_ROUND: () => Zw,
      Decoder: () => Gw,
      Encoder: () => Jw,
      FLOAT32_OPTIONS: () => Ww,
      NEVER: () => Ow,
      Packr: () => Kw,
      RESERVE_START_SPACE: () => Hw,
      RESET_BUFFER_MODE: () => Qw,
      REUSE_BUFFER_MODE: () => tw,
      Unpackr: () => bT,
      addExtension: () => sw,
      clearSource: () => xw,
      decode: () => mw,
      decodeIter: () => TN,
      encode: () => vw,
      encodeIter: () => wN,
      isNativeAccelerationEnabled: () => sT,
      mapsAsObjects: () => dN,
      pack: () => nw,
      roundFloat32: () => Dw,
      unpack: () => Vw,
      unpackMultiple: () => hw,
      useRecords: () => NN
    });
    try {
      dT = new TextDecoder
    } catch (yN) {}
    var xT = 0;
    const YT = [];
    var GT, oT, VT, hT, mT, WT = YT,
      BT = 0,
      FT = {},
      RT = 0,
      ST = 0,
      AT = [],
      DT = {
        useRecords: !1,
        mapsAsObjects: !0
      };
    class MT {}
    const uT = new MT;
    uT.name = "MessagePack 0xC1";
    var fT, kT, XT, UT = !1,
      lT = 2;
    try {
      new Function("")
    } catch (yN) {
      lT = 1 / 0
    }
    class bT {
      constructor(TT) {
        TT && (!1 === TT.useRecords && void 0 === TT.mapsAsObjects && (TT.mapsAsObjects = !0), TT.sequential && !1 !== TT.trusted && (TT.trusted = !0, TT.structures || 0 == TT.useRecords || (TT.structures = [], TT.maxSharedStructures || (TT.maxSharedStructures = 0))), TT.structures ? TT.structures.sharedLength = TT.structures.length : TT.getStructures && ((TT.structures = []).uninitialized = !0, TT.structures.sharedLength = 0), TT.int64AsNumber && (TT.int64AsType = "number")), Object.assign(this, TT)
      }
      unpack(TT, wT) {
        if (yT) return rw((() => (xw(), this ? this.unpack(TT, wT) : bT.prototype.unpack.call(DT, TT, wT))));
        TT.buffer || TT.constructor !== ArrayBuffer || (TT = "undefined" !== typeof Buffer ? Buffer.from(TT) : new Uint8Array(TT)), "object" === typeof wT ? (rT = wT.end || TT.length, xT = wT.start || 0) : (xT = 0, rT = wT > -1 ? wT : TT.length), BT = 0, ST = 0, oT = null, WT = YT, VT = null, yT = TT;
        try {
          mT = TT.dataView || (TT.dataView = new DataView(TT.buffer, TT.byteOffset, TT.byteLength))
        } catch (yN) {
          if (yT = null, TT instanceof Uint8Array) throw yN;
          throw new Error("Source must be a Uint8Array or Buffer but was a " + (TT && "object" == typeof TT ? TT.constructor.name : typeof TT))
        }
        if (this instanceof bT) {
          if (FT = this, this.structures) return GT = this.structures, gT(wT);
          (!GT || GT.length > 0) && (GT = [])
        } else FT = DT, (!GT || GT.length > 0) && (GT = []);
        return gT(wT)
      }
      unpackMultiple(TT, wT) {
        let NT, dT = 0;
        try {
          UT = !0;
          let yT = TT.length,
            rT = this ? this.unpack(TT, yT) : ow.unpack(TT, yT);
          if (!wT) {
            for (NT = [rT]; xT < yT;) dT = xT, NT.push(gT());
            return NT
          }
          if (!1 === wT(rT, dT, xT)) return;
          for (; xT < yT;)
            if (dT = xT, !1 === wT(gT(), dT, xT)) return
        } catch (yN) {
          throw yN.lastPosition = dT, yN.values = NT, yN
        } finally {
          UT = !1, xw()
        }
      }
      _mergeStructures(TT, wT) {
        kT && (TT = kT.call(this, TT)), TT = TT || [], Object.isFrozen(TT) && (TT = TT.map((TT => TT.slice(0))));
        for (let NT = 0, dT = TT.length; NT < dT; NT++) {
          let wT = TT[NT];
          wT && (wT.isShared = !0, NT >= 32 && (wT.highByte = NT - 32 >> 5))
        }
        TT.sharedLength = TT.length;
        for (let NT in wT || [])
          if (NT >= 0) {
            let dT = TT[NT],
              yT = wT[NT];
            yT && (dT && ((TT.restoreStructures || (TT.restoreStructures = []))[NT] = dT), TT[NT] = yT)
          } return this.structures = TT
      }
      decode(TT, wT) {
        return this.unpack(TT, wT)
      }
    }

    function gT(TT) {
      try {
        if (!FT.trusted && !UT) {
          let TT = GT.sharedLength || 0;
          TT < GT.length && (GT.length = TT)
        }
        let wT;
        if (FT.randomAccessStructure && yT[xT] < 64 && yT[xT] >= 32 && fT ? (wT = fT(yT, xT, rT, FT), yT = null, TT && TT.lazy || !wT || (wT = wT.toJSON()), xT = rT) : wT = LT(), VT && (xT = VT.postBundlePosition, VT = null), UT && (GT.restoreStructures = null), xT == rT) GT && GT.restoreStructures && eT(), GT = null, yT = null, hT && (hT = null);
        else {
          if (xT > rT) throw new Error("Unexpected end of MessagePack data");
          if (!UT) {
            let TT;
            try {
              TT = JSON.stringify(wT, ((TT, wT) => "bigint" === typeof wT ? `${wT}n` : wT)).slice(0, 100)
            } catch (yN) {
              TT = "(JSON view not available " + yN + ")"
            }
            throw new Error("Data read, but end of buffer not reached " + TT)
          }
        }
        return wT
      } catch (yN) {
        throw GT && GT.restoreStructures && eT(), xw(), (yN instanceof RangeError || yN.message.startsWith("Unexpected end of buffer") || xT > rT) && (yN.incomplete = !0), yN
      }
    }

    function eT() {
      for (let TT in GT.restoreStructures) GT[TT] = GT.restoreStructures[TT];
      GT.restoreStructures = null
    }

    function LT() {
      let TT = yT[xT++];
      if (TT < 160) {
        if (TT < 128) {
          if (TT < 64) return TT;
          {
            let wT = GT[63 & TT] || FT.getStructures && KT()[63 & TT];
            return wT ? (wT.read || (wT.read = iT(wT, 63 & TT)), wT.read()) : TT
          }
        }
        if (TT < 144) {
          if (TT -= 128, FT.mapsAsObjects) {
            let wT = {};
            for (let NT = 0; NT < TT; NT++) {
              let TT = QT();
              "__proto__" === TT && (TT = "__proto_"), wT[TT] = LT()
            }
            return wT
          } {
            let wT = new Map;
            for (let NT = 0; NT < TT; NT++) wT.set(LT(), LT());
            return wT
          }
        } {
          TT -= 144;
          let wT = new Array(TT);
          for (let NT = 0; NT < TT; NT++) wT[NT] = LT();
          return FT.freezeData ? Object.freeze(wT) : wT
        }
      }
      if (TT < 192) {
        let wT = TT - 160;
        if (ST >= xT) return oT.slice(xT - RT, (xT += wT) - RT);
        if (0 == ST && rT < 140) {
          let TT = wT < 16 ? OT(wT) : JT(wT);
          if (null != TT) return TT
        }
        return jT(wT)
      } {
        let wT;
        switch (TT) {
          case 192:
            return null;
          case 193:
            return VT ? (wT = LT(), wT > 0 ? VT[1].slice(VT.position1, VT.position1 += wT) : VT[0].slice(VT.position0, VT.position0 -= wT)) : uT;
          case 194:
            return !1;
          case 195:
            return !0;
          case 196:
            if (wT = yT[xT++], void 0 === wT) throw new Error("Unexpected end of buffer");
            return ZT(wT);
          case 197:
            return wT = mT.getUint16(xT), xT += 2, ZT(wT);
          case 198:
            return wT = mT.getUint32(xT), xT += 4, ZT(wT);
          case 199:
            return IT(yT[xT++]);
          case 200:
            return wT = mT.getUint16(xT), xT += 2, IT(wT);
          case 201:
            return wT = mT.getUint32(xT), xT += 4, IT(wT);
          case 202:
            if (wT = mT.getFloat32(xT), FT.useFloat32 > 2) {
              let TT = Yw[(127 & yT[xT]) << 1 | yT[xT + 1] >> 7];
              return xT += 4, (TT * wT + (wT > 0 ? .5 : -.5) | 0) / TT
            }
            return xT += 4, wT;
          case 203:
            return wT = mT.getFloat64(xT), xT += 8, wT;
          case 204:
            return yT[xT++];
          case 205:
            return wT = mT.getUint16(xT), xT += 2, wT;
          case 206:
            return wT = mT.getUint32(xT), xT += 4, wT;
          case 207:
            return "number" === FT.int64AsType ? (wT = 4294967296 * mT.getUint32(xT), wT += mT.getUint32(xT + 4)) : "string" === FT.int64AsType ? wT = mT.getBigUint64(xT).toString() : "auto" === FT.int64AsType ? (wT = mT.getBigUint64(xT), wT <= BigInt(2) << BigInt(52) && (wT = Number(wT))) : wT = mT.getBigUint64(xT), xT += 8, wT;
          case 208:
            return mT.getInt8(xT++);
          case 209:
            return wT = mT.getInt16(xT), xT += 2, wT;
          case 210:
            return wT = mT.getInt32(xT), xT += 4, wT;
          case 211:
            return "number" === FT.int64AsType ? (wT = 4294967296 * mT.getInt32(xT), wT += mT.getUint32(xT + 4)) : "string" === FT.int64AsType ? wT = mT.getBigInt64(xT).toString() : "auto" === FT.int64AsType ? (wT = mT.getBigInt64(xT), wT >= BigInt(-2) << BigInt(52) && wT <= BigInt(2) << BigInt(52) && (wT = Number(wT))) : wT = mT.getBigInt64(xT), xT += 8, wT;
          case 212:
            if (wT = yT[xT++], 114 == wT) return Tw(63 & yT[xT++]);
            {
              let TT = AT[wT];
              if (TT) return TT.read ? (xT++, TT.read(LT())) : TT.noBuffer ? (xT++, TT()) : TT(yT.subarray(xT, ++xT));
              throw new Error("Unknown extension " + wT)
            }
          case 213:
            return wT = yT[xT], 114 == wT ? (xT++, Tw(63 & yT[xT++], yT[xT++])) : IT(2);
          case 214:
            return IT(4);
          case 215:
            return IT(8);
          case 216:
            return IT(16);
          case 217:
            return wT = yT[xT++], ST >= xT ? oT.slice(xT - RT, (xT += wT) - RT) : PT(wT);
          case 218:
            return wT = mT.getUint16(xT), ST >= (xT += 2) ? oT.slice(xT - RT, (xT += wT) - RT) : qT(wT);
          case 219:
            return wT = mT.getUint32(xT), ST >= (xT += 4) ? oT.slice(xT - RT, (xT += wT) - RT) : zT(wT);
          case 220:
            return wT = mT.getUint16(xT), xT += 2, pT(wT);
          case 221:
            return wT = mT.getUint32(xT), xT += 4, pT(wT);
          case 222:
            return wT = mT.getUint16(xT), xT += 2, nT(wT);
          case 223:
            return wT = mT.getUint32(xT), xT += 4, nT(wT);
          default:
            if (TT >= 224) return TT - 256;
            if (void 0 === TT) {
              let TT = new Error("Unexpected end of MessagePack data");
              throw TT.incomplete = !0, TT
            }
            throw new Error("Unknown MessagePack token " + TT)
        }
      }
    }
    const ET = /^[a-zA-Z_$][a-zA-Z\d_$]*$/;

    function iT(TT, wT) {
      function NT() {
        if (NT.count++ > lT) {
          let NT = TT.read = new Function("r", "return function(){return " + (FT.freezeData ? "Object.freeze" : "") + "({" + TT.map((TT => "__proto__" === TT ? "__proto_:r()" : ET.test(TT) ? TT + ":r()" : "[" + JSON.stringify(TT) + "]:r()")).join(",") + "})}")(LT);
          return 0 === TT.highByte && (TT.read = cT(wT, TT.read)), NT()
        }
        let dT = {};
        for (let wT = 0, NT = TT.length; wT < NT; wT++) {
          let NT = TT[wT];
          "__proto__" === NT && (NT = "__proto_"), dT[NT] = LT()
        }
        return FT.freezeData ? Object.freeze(dT) : dT
      }
      return NT.count = 0, 0 === TT.highByte ? cT(wT, NT) : NT
    }
    const cT = (TT, wT) => function() {
      let NT = yT[xT++];
      if (0 === NT) return wT();
      let dT = TT < 32 ? -(TT + (NT << 5)) : TT + (NT << 5),
        rT = GT[dT] || KT()[dT];
      if (!rT) throw new Error("Record id is not defined for " + dT);
      return rT.read || (rT.read = iT(rT, TT)), rT.read()
    };

    function KT() {
      let TT = rw((() => (yT = null, FT.getStructures())));
      return GT = FT._mergeStructures(TT, GT)
    }
    var jT = aT,
      PT = aT,
      qT = aT,
      zT = aT;
    let sT = !1;

    function aT(TT) {
      let wT;
      if (TT < 16 && (wT = OT(TT))) return wT;
      if (TT > 64 && dT) return dT.decode(yT.subarray(xT, xT += TT));
      const NT = xT + TT,
        rT = [];
      for (wT = ""; xT < NT;) {
        const TT = yT[xT++];
        if (0 === (128 & TT)) rT.push(TT);
        else if (192 === (224 & TT)) {
          const wT = 63 & yT[xT++];
          rT.push((31 & TT) << 6 | wT)
        } else if (224 === (240 & TT)) {
          const wT = 63 & yT[xT++],
            NT = 63 & yT[xT++];
          rT.push((31 & TT) << 12 | wT << 6 | NT)
        } else if (240 === (248 & TT)) {
          let wT = (7 & TT) << 18 | (63 & yT[xT++]) << 12 | (63 & yT[xT++]) << 6 | 63 & yT[xT++];
          wT > 65535 && (wT -= 65536, rT.push(wT >>> 10 & 1023 | 55296), wT = 56320 | 1023 & wT), rT.push(wT)
        } else rT.push(TT);
        rT.length >= 4096 && (wT += vT.apply(String, rT), rT.length = 0)
      }
      return rT.length > 0 && (wT += vT.apply(String, rT)), wT
    }

    function pT(TT) {
      let wT = new Array(TT);
      for (let NT = 0; NT < TT; NT++) wT[NT] = LT();
      return FT.freezeData ? Object.freeze(wT) : wT
    }

    function nT(TT) {
      if (FT.mapsAsObjects) {
        let wT = {};
        for (let NT = 0; NT < TT; NT++) {
          let TT = QT();
          "__proto__" === TT && (TT = "__proto_"), wT[TT] = LT()
        }
        return wT
      } {
        let wT = new Map;
        for (let NT = 0; NT < TT; NT++) wT.set(LT(), LT());
        return wT
      }
    }
    var vT = String.fromCharCode;

    function JT(TT) {
      let wT = xT,
        NT = new Array(TT);
      for (let dT = 0; dT < TT; dT++) {
        const TT = yT[xT++];
        if ((128 & TT) > 0) return void(xT = wT);
        NT[dT] = TT
      }
      return vT.apply(String, NT)
    }

    function OT(TT) {
      if (TT < 4) {
        if (TT < 2) {
          if (0 === TT) return "";
          {
            let TT = yT[xT++];
            return (128 & TT) > 1 ? void(xT -= 1) : vT(TT)
          }
        } {
          let wT = yT[xT++],
            NT = yT[xT++];
          if ((128 & wT) > 0 || (128 & NT) > 0) return void(xT -= 2);
          if (TT < 3) return vT(wT, NT);
          let dT = yT[xT++];
          return (128 & dT) > 0 ? void(xT -= 3) : vT(wT, NT, dT)
        }
      } {
        let wT = yT[xT++],
          NT = yT[xT++],
          dT = yT[xT++],
          rT = yT[xT++];
        if ((128 & wT) > 0 || (128 & NT) > 0 || (128 & dT) > 0 || (128 & rT) > 0) return void(xT -= 4);
        if (TT < 6) {
          if (4 === TT) return vT(wT, NT, dT, rT);
          {
            let TT = yT[xT++];
            return (128 & TT) > 0 ? void(xT -= 5) : vT(wT, NT, dT, rT, TT)
          }
        }
        if (TT < 8) {
          let YT = yT[xT++],
            GT = yT[xT++];
          if ((128 & YT) > 0 || (128 & GT) > 0) return void(xT -= 6);
          if (TT < 7) return vT(wT, NT, dT, rT, YT, GT);
          let oT = yT[xT++];
          return (128 & oT) > 0 ? void(xT -= 7) : vT(wT, NT, dT, rT, YT, GT, oT)
        } {
          let YT = yT[xT++],
            GT = yT[xT++],
            oT = yT[xT++],
            VT = yT[xT++];
          if ((128 & YT) > 0 || (128 & GT) > 0 || (128 & oT) > 0 || (128 & VT) > 0) return void(xT -= 8);
          if (TT < 10) {
            if (8 === TT) return vT(wT, NT, dT, rT, YT, GT, oT, VT);
            {
              let TT = yT[xT++];
              return (128 & TT) > 0 ? void(xT -= 9) : vT(wT, NT, dT, rT, YT, GT, oT, VT, TT)
            }
          }
          if (TT < 12) {
            let hT = yT[xT++],
              mT = yT[xT++];
            if ((128 & hT) > 0 || (128 & mT) > 0) return void(xT -= 10);
            if (TT < 11) return vT(wT, NT, dT, rT, YT, GT, oT, VT, hT, mT);
            let WT = yT[xT++];
            return (128 & WT) > 0 ? void(xT -= 11) : vT(wT, NT, dT, rT, YT, GT, oT, VT, hT, mT, WT)
          } {
            let hT = yT[xT++],
              mT = yT[xT++],
              WT = yT[xT++],
              BT = yT[xT++];
            if ((128 & hT) > 0 || (128 & mT) > 0 || (128 & WT) > 0 || (128 & BT) > 0) return void(xT -= 12);
            if (TT < 14) {
              if (12 === TT) return vT(wT, NT, dT, rT, YT, GT, oT, VT, hT, mT, WT, BT);
              {
                let TT = yT[xT++];
                return (128 & TT) > 0 ? void(xT -= 13) : vT(wT, NT, dT, rT, YT, GT, oT, VT, hT, mT, WT, BT, TT)
              }
            } {
              let FT = yT[xT++],
                RT = yT[xT++];
              if ((128 & FT) > 0 || (128 & RT) > 0) return void(xT -= 14);
              if (TT < 15) return vT(wT, NT, dT, rT, YT, GT, oT, VT, hT, mT, WT, BT, FT, RT);
              let ST = yT[xT++];
              return (128 & ST) > 0 ? void(xT -= 15) : vT(wT, NT, dT, rT, YT, GT, oT, VT, hT, mT, WT, BT, FT, RT, ST)
            }
          }
        }
      }
    }

    function CT() {
      let TT, wT = yT[xT++];
      if (wT < 192) TT = wT - 160;
      else switch (wT) {
        case 217:
          TT = yT[xT++];
          break;
        case 218:
          TT = mT.getUint16(xT), xT += 2;
          break;
        case 219:
          TT = mT.getUint32(xT), xT += 4;
          break;
        default:
          throw new Error("Expected string")
      }
      return aT(TT)
    }

    function ZT(TT) {
      return FT.copyBuffers ? Uint8Array.prototype.slice.call(yT, xT, xT += TT) : yT.subarray(xT, xT += TT)
    }

    function IT(TT) {
      let wT = yT[xT++];
      if (AT[wT]) {
        let NT;
        return AT[wT](yT.subarray(xT, NT = xT += TT), (TT => {
          xT = TT;
          try {
            return LT()
          } finally {
            xT = NT
          }
        }))
      }
      throw new Error("Unknown extension type " + wT)
    }
    var tT = new Array(4096);

    function QT() {
      let TT = yT[xT++];
      if (!(TT >= 160 && TT < 192)) return xT--, HT(LT());
      if (TT -= 160, ST >= xT) return oT.slice(xT - RT, (xT += TT) - RT);
      if (!(0 == ST && rT < 180)) return jT(TT);
      let wT, NT = 4095 & (TT << 5 ^ (TT > 1 ? mT.getUint16(xT) : TT > 0 ? yT[xT] : 0)),
        dT = tT[NT],
        YT = xT,
        GT = xT + TT - 3,
        VT = 0;
      if (dT && dT.bytes == TT) {
        for (; YT < GT;) {
          if (wT = mT.getUint32(YT), wT != dT[VT++]) {
            YT = 1879048192;
            break
          }
          YT += 4
        }
        for (GT += 3; YT < GT;)
          if (wT = yT[YT++], wT != dT[VT++]) {
            YT = 1879048192;
            break
          } if (YT === GT) return xT = YT, dT.string;
        GT -= 3, YT = xT
      }
      for (dT = [], tT[NT] = dT, dT.bytes = TT; YT < GT;) wT = mT.getUint32(YT), dT.push(wT), YT += 4;
      for (GT += 3; YT < GT;) wT = yT[YT++], dT.push(wT);
      let hT = TT < 16 ? OT(TT) : JT(TT);
      return dT.string = null != hT ? hT : jT(TT)
    }

    function HT(TT) {
      if ("string" === typeof TT) return TT;
      if ("number" === typeof TT || "boolean" === typeof TT || "bigint" === typeof TT) return TT.toString();
      if (null == TT) return TT + "";
      if (FT.allowArraysInMapKeys && Array.isArray(TT) && TT.flat().every((TT => ["string", "number", "boolean", "bigint"].includes(typeof TT)))) return TT.flat().toString();
      throw new Error("Invalid property type for record: " + typeof TT)
    }
    const Tw = (TT, wT) => {
      let NT = LT().map(HT),
        dT = TT;
      void 0 !== wT && (TT = TT < 32 ? -((wT << 5) + TT) : (wT << 5) + TT, NT.highByte = wT);
      let yT = GT[TT];
      return yT && (yT.isShared || UT) && ((GT.restoreStructures || (GT.restoreStructures = []))[TT] = yT), GT[TT] = NT, NT.read = iT(NT, dT), NT.read()
    };
    AT[0] = () => {}, AT[0].noBuffer = !0, AT[66] = TT => {
      let wT = TT.length,
        NT = BigInt(128 & TT[0] ? TT[0] - 256 : TT[0]);
      for (let dT = 1; dT < wT; dT++) NT <<= BigInt(8), NT += BigInt(TT[dT]);
      return NT
    };
    let ww = {
      Error: Error,
      TypeError: TypeError,
      ReferenceError: ReferenceError
    };
    AT[101] = () => {
      let TT = LT();
      return (ww[TT[0]] || Error)(TT[1], {
        cause: TT[2]
      })
    }, AT[105] = TT => {
      if (!1 === FT.structuredClone) throw new Error("Structured clone extension is disabled");
      let wT = mT.getUint32(xT - 4);
      hT || (hT = new Map);
      let NT, dT = yT[xT];
      NT = dT >= 144 && dT < 160 || 220 == dT || 221 == dT ? [] : {};
      let rT = {
        target: NT
      };
      hT.set(wT, rT);
      let YT = LT();
      return rT.used ? Object.assign(NT, YT) : (rT.target = YT, YT)
    }, AT[112] = TT => {
      if (!1 === FT.structuredClone) throw new Error("Structured clone extension is disabled");
      let wT = mT.getUint32(xT - 4),
        NT = hT.get(wT);
      return NT.used = !0, NT.target
    }, AT[115] = () => new Set(LT());
    const Nw = ["Int8", "Uint8", "Uint8Clamped", "Int16", "Uint16", "Int32", "Uint32", "Float32", "Float64", "BigInt64", "BigUint64"].map((TT => TT + "Array"));
    let dw = "object" === typeof globalThis ? globalThis : window;
    AT[116] = TT => {
      let wT = TT[0],
        NT = Nw[wT];
      if (!NT) {
        if (16 === wT) {
          let wT = new ArrayBuffer(TT.length - 1);
          return new Uint8Array(wT).set(TT.subarray(1)), wT
        }
        throw new Error("Could not find typed array for code " + wT)
      }
      return new dw[NT](Uint8Array.prototype.slice.call(TT, 1).buffer)
    }, AT[120] = () => {
      let TT = LT();
      return new RegExp(TT[0], TT[1])
    };
    const yw = [];

    function rw(TT) {
      XT && XT();
      let wT = rT,
        NT = xT,
        dT = BT,
        YT = RT,
        AT = ST,
        DT = oT,
        MT = WT,
        uT = hT,
        fT = VT,
        kT = new Uint8Array(yT.slice(0, rT)),
        lT = GT,
        bT = GT.slice(0, GT.length),
        gT = FT,
        eT = UT,
        LT = TT();
      return rT = wT, xT = NT, BT = dT, RT = YT, ST = AT, oT = DT, WT = MT, hT = uT, VT = fT, yT = kT, UT = eT, (GT = lT).splice(0, GT.length, ...bT), FT = gT, mT = new DataView(yT.buffer, yT.byteOffset, yT.byteLength), LT
    }

    function xw() {
      yT = null, hT = null, GT = null
    }
    AT[98] = TT => {
      let wT = (TT[0] << 24) + (TT[1] << 16) + (TT[2] << 8) + TT[3],
        NT = xT;
      return xT += wT - TT.length, VT = yw, (VT = [CT(), CT()]).position0 = 0, VT.position1 = 0, VT.postBundlePosition = xT, xT = NT, LT()
    }, AT[255] = TT => 4 == TT.length ? new Date(1e3 * (16777216 * TT[0] + (TT[1] << 16) + (TT[2] << 8) + TT[3])) : 8 == TT.length ? new Date(((TT[0] << 22) + (TT[1] << 14) + (TT[2] << 6) + (TT[3] >> 2)) / 1e6 + 1e3 * (4294967296 * (3 & TT[3]) + 16777216 * TT[4] + (TT[5] << 16) + (TT[6] << 8) + TT[7])) : 12 == TT.length ? new Date(((TT[0] << 24) + (TT[1] << 16) + (TT[2] << 8) + TT[3]) / 1e6 + 1e3 * ((128 & TT[4] ? -281474976710656 : 0) + 1099511627776 * TT[6] + 4294967296 * TT[7] + 16777216 * TT[8] + (TT[9] << 16) + (TT[10] << 8) + TT[11])) : new Date("invalid");
    const Yw = new Array(147);
    for (let rN = 0; rN < 256; rN++) Yw[rN] = +("1e" + Math.floor(45.15 - .30103 * rN));
    const Gw = bT;
    var ow = new bT({
      useRecords: !1
    });
    const Vw = ow.unpack,
      hw = ow.unpackMultiple,
      mw = ow.unpack,
      Ww = {
        NEVER: 0,
        ALWAYS: 1,
        DECIMAL_ROUND: 3,
        DECIMAL_FIT: 4
      };
    let Bw, Fw, Rw, Sw = new Float32Array(1),
      Aw = new Uint8Array(Sw.buffer, 0, 4);

    function Dw(TT) {
      Sw[0] = TT;
      let wT = Yw[(127 & Aw[3]) << 1 | Aw[2] >> 7];
      return (wT * TT + (TT > 0 ? .5 : -.5) | 0) / wT
    }
    try {
      Bw = new TextEncoder
    } catch (yN) {}
    const Mw = "undefined" !== typeof Buffer,
      uw = Mw ? function(TT) {
        return Buffer.allocUnsafeSlow(TT)
      } : Uint8Array,
      fw = Mw ? Buffer : Uint8Array,
      kw = Mw ? 4294967296 : 2144337920;
    let Xw, Uw, lw, bw, gw, ew = 0,
      Lw = null;
    const Ew = /[\u0080-\uFFFF]/,
      iw = Symbol("record-id");
    class Kw extends bT {
      constructor(TT) {
        let wT, NT, dT, yT;
        super(TT), this.offset = 0;
        let rT = fw.prototype.utf8Write ? function(TT, wT) {
            return Xw.utf8Write(TT, wT, Xw.byteLength - wT)
          } : !(!Bw || !Bw.encodeInto) && function(TT, wT) {
            return Bw.encodeInto(TT, Xw.subarray(wT)).written
          },
          xT = this;
        TT || (TT = {});
        let YT = TT && TT.sequential,
          GT = TT.structures || TT.saveStructures,
          oT = TT.maxSharedStructures;
        if (null == oT && (oT = GT ? 32 : 0), oT > 8160) throw new Error("Maximum maxSharedStructure is 8160");
        TT.structuredClone && void 0 == TT.moreTypes && (this.moreTypes = !0);
        let VT = TT.maxOwnStructures;
        null == VT && (VT = GT ? 32 : 64), this.structures || 0 == TT.useRecords || (this.structures = []);
        let hT = oT > 32 || VT + oT > 64,
          mT = oT + 64,
          WT = oT + VT + 64;
        if (WT > 8256) throw new Error("Maximum maxSharedStructure + maxOwnStructure is 8192");
        let BT = [],
          FT = 0,
          RT = 0;
        this.pack = this.encode = function(TT, rT) {
          if (Xw || (Xw = new uw(8192), lw = Xw.dataView || (Xw.dataView = new DataView(Xw.buffer, 0, 8192)), ew = 0), bw = Xw.length - 10, bw - ew < 2048 ? (Xw = new uw(Xw.length), lw = Xw.dataView || (Xw.dataView = new DataView(Xw.buffer, 0, Xw.length)), bw = Xw.length - 10, ew = 0) : ew = ew + 7 & 2147483640, wT = ew, rT & Hw && (ew += 255 & rT), yT = xT.structuredClone ? new Map : null, xT.bundleStrings && "string" !== typeof TT ? (Lw = [], Lw.size = 1 / 0) : Lw = null, dT = xT.structures, dT) {
            dT.uninitialized && (dT = xT._mergeStructures(xT.getStructures()));
            let TT = dT.sharedLength || 0;
            if (TT > oT) throw new Error("Shared structures is larger than maximum shared structures, try increasing maxSharedStructures to " + dT.sharedLength);
            if (!dT.transitions) {
              dT.transitions = Object.create(null);
              for (let wT = 0; wT < TT; wT++) {
                let TT = dT[wT];
                if (!TT) continue;
                let NT, yT = dT.transitions;
                for (let wT = 0, dT = TT.length; wT < dT; wT++) {
                  let dT = TT[wT];
                  NT = yT[dT], NT || (NT = yT[dT] = Object.create(null)), yT = NT
                }
                yT[iw] = wT + 64
              }
              this.lastNamedStructuresLength = TT
            }
            YT || (dT.nextId = TT + 64)
          }
          let GT;
          NT && (NT = !1);
          try {
            xT.randomAccessStructure && TT && TT.constructor && TT.constructor === Object ? bT(TT) : DT(TT);
            let NT = Lw;
            if (Lw && zw(wT, DT, 0), yT && yT.idsToInsert) {
              let TT = yT.idsToInsert.sort(((TT, wT) => TT.offset > wT.offset ? 1 : -1)),
                dT = TT.length,
                rT = -1;
              for (; NT && dT > 0;) {
                let yT = TT[--dT].offset + wT;
                yT < NT.stringsPosition + wT && -1 === rT && (rT = 0), yT > NT.position + wT ? rT >= 0 && (rT += 6) : (rT >= 0 && (lw.setUint32(NT.position + wT, lw.getUint32(NT.position + wT) + rT), rT = -1), NT = NT.previous, dT++)
              }
              rT >= 0 && NT && lw.setUint32(NT.position + wT, lw.getUint32(NT.position + wT) + rT), ew += 6 * TT.length, ew > bw && XT(ew), xT.offset = ew;
              let YT = function(TT, wT) {
                let NT, dT = 6 * wT.length,
                  yT = TT.length - dT;
                for (; NT = wT.pop();) {
                  let wT = NT.offset,
                    rT = NT.id;
                  TT.copyWithin(wT + dT, wT, yT), dT -= 6;
                  let xT = wT + dT;
                  TT[xT++] = 214, TT[xT++] = 105, TT[xT++] = rT >> 24, TT[xT++] = rT >> 16 & 255, TT[xT++] = rT >> 8 & 255, TT[xT++] = 255 & rT, yT = wT
                }
                return TT
              }(Xw.subarray(wT, ew), TT);
              return yT = null, YT
            }
            return xT.offset = ew, rT & tw ? (Xw.start = wT, Xw.end = ew, Xw) : Xw.subarray(wT, ew)
          } catch (yN) {
            throw GT = yN, yN
          } finally {
            if (dT && (ST(), NT && xT.saveStructures)) {
              let NT = dT.sharedLength || 0,
                yT = Xw.subarray(wT, ew),
                YT = aw(dT, xT);
              if (!GT) return !1 === xT.saveStructures(YT, YT.isCompatible) ? xT.pack(TT, rT) : (xT.lastNamedStructuresLength = NT, Xw.length > 1073741824 && (Xw = null), yT)
            }
            Xw.length > 1073741824 && (Xw = null), rT & Qw && (ew = wT)
          }
        };
        const ST = () => {
            RT < 10 && RT++;
            let TT = dT.sharedLength || 0;
            if (dT.length > TT && !YT && (dT.length = TT), FT > 1e4) dT.transitions = null, RT = 0, FT = 0, BT.length > 0 && (BT = []);
            else if (BT.length > 0 && !YT) {
              for (let TT = 0, wT = BT.length; TT < wT; TT++) BT[TT][iw] = 0;
              BT = []
            }
          },
          AT = TT => {
            var wT = TT.length;
            wT < 16 ? Xw[ew++] = 144 | wT : wT < 65536 ? (Xw[ew++] = 220, Xw[ew++] = wT >> 8, Xw[ew++] = 255 & wT) : (Xw[ew++] = 221, lw.setUint32(ew, wT), ew += 4);
            for (let NT = 0; NT < wT; NT++) DT(TT[NT])
          },
          DT = TT => {
            ew > bw && (Xw = XT(ew));
            var NT, dT = typeof TT;
            if ("string" === dT) {
              let dT, yT = TT.length;
              if (Lw && yT >= 4 && yT < 4096) {
                if ((Lw.size += yT) > 21760) {
                  let TT, NT, dT = (Lw[0] ? 3 * Lw[0].length + Lw[1].length : 0) + 10;
                  ew + dT > bw && (Xw = XT(ew + dT)), Lw.position ? (NT = Lw, Xw[ew] = 200, ew += 3, Xw[ew++] = 98, TT = ew - wT, ew += 4, zw(wT, DT, 0), lw.setUint16(TT + wT - 3, ew - wT - TT)) : (Xw[ew++] = 214, Xw[ew++] = 98, TT = ew - wT, ew += 4), Lw = ["", ""], Lw.previous = NT, Lw.size = 0, Lw.position = TT
                }
                let NT = Ew.test(TT);
                return Lw[NT ? 0 : 1] += TT, Xw[ew++] = 193, void DT(NT ? -yT : yT)
              }
              dT = yT < 32 ? 1 : yT < 256 ? 2 : yT < 65536 ? 3 : 5;
              let xT = 3 * yT;
              if (ew + xT > bw && (Xw = XT(ew + xT)), yT < 64 || !rT) {
                let wT, rT, xT, YT = ew + dT;
                for (wT = 0; wT < yT; wT++) rT = TT.charCodeAt(wT), rT < 128 ? Xw[YT++] = rT : rT < 2048 ? (Xw[YT++] = rT >> 6 | 192, Xw[YT++] = 63 & rT | 128) : 55296 === (64512 & rT) && 56320 === (64512 & (xT = TT.charCodeAt(wT + 1))) ? (rT = 65536 + ((1023 & rT) << 10) + (1023 & xT), wT++, Xw[YT++] = rT >> 18 | 240, Xw[YT++] = rT >> 12 & 63 | 128, Xw[YT++] = rT >> 6 & 63 | 128, Xw[YT++] = 63 & rT | 128) : (Xw[YT++] = rT >> 12 | 224, Xw[YT++] = rT >> 6 & 63 | 128, Xw[YT++] = 63 & rT | 128);
                NT = YT - ew - dT
              } else NT = rT(TT, ew + dT);
              NT < 32 ? Xw[ew++] = 160 | NT : NT < 256 ? (dT < 2 && Xw.copyWithin(ew + 2, ew + 1, ew + 1 + NT), Xw[ew++] = 217, Xw[ew++] = NT) : NT < 65536 ? (dT < 3 && Xw.copyWithin(ew + 3, ew + 2, ew + 2 + NT), Xw[ew++] = 218, Xw[ew++] = NT >> 8, Xw[ew++] = 255 & NT) : (dT < 5 && Xw.copyWithin(ew + 5, ew + 3, ew + 3 + NT), Xw[ew++] = 219, lw.setUint32(ew, NT), ew += 4), ew += NT
            } else if ("number" === dT)
              if (TT >>> 0 === TT) TT < 32 || TT < 128 && !1 === this.useRecords || TT < 64 && !this.randomAccessStructure ? Xw[ew++] = TT : TT < 256 ? (Xw[ew++] = 204, Xw[ew++] = TT) : TT < 65536 ? (Xw[ew++] = 205, Xw[ew++] = TT >> 8, Xw[ew++] = 255 & TT) : (Xw[ew++] = 206, lw.setUint32(ew, TT), ew += 4);
              else if ((TT | 0) === TT) TT >= -32 ? Xw[ew++] = 256 + TT : TT >= -128 ? (Xw[ew++] = 208, Xw[ew++] = TT + 256) : TT >= -32768 ? (Xw[ew++] = 209, lw.setInt16(ew, TT), ew += 2) : (Xw[ew++] = 210, lw.setInt32(ew, TT), ew += 4);
            else {
              let wT;
              if ((wT = this.useFloat32) > 0 && TT < 4294967296 && TT >= -2147483648) {
                let NT;
                if (Xw[ew++] = 202, lw.setFloat32(ew, TT), wT < 4 || ((NT = TT * Yw[(127 & Xw[ew]) << 1 | Xw[ew + 1] >> 7]) | 0) === NT) return void(ew += 4);
                ew--
              }
              Xw[ew++] = 203, lw.setFloat64(ew, TT), ew += 8
            } else if ("object" === dT || "function" === dT)
              if (TT) {
                if (yT) {
                  let NT = yT.get(TT);
                  if (NT) {
                    if (!NT.id) {
                      let TT = yT.idsToInsert || (yT.idsToInsert = []);
                      NT.id = TT.push(NT)
                    }
                    return Xw[ew++] = 214, Xw[ew++] = 112, lw.setUint32(ew, NT.id), void(ew += 4)
                  }
                  yT.set(TT, {
                    offset: ew - wT
                  })
                }
                let rT = TT.constructor;
                if (rT === Object) kT(TT);
                else if (rT === Array) AT(TT);
                else if (rT === Map)
                  if (this.mapAsEmptyObject) Xw[ew++] = 128;
                  else {
                    (NT = TT.size) < 16 ? Xw[ew++] = 128 | NT : NT < 65536 ? (Xw[ew++] = 222, Xw[ew++] = NT >> 8, Xw[ew++] = 255 & NT) : (Xw[ew++] = 223, lw.setUint32(ew, NT), ew += 4);
                    for (let [wT, NT] of TT) DT(wT), DT(NT)
                  }
                else {
                  for (let wT = 0, NT = Fw.length; wT < NT; wT++) {
                    if (TT instanceof Rw[wT]) {
                      let NT = Fw[wT];
                      if (NT.write) {
                        NT.type && (Xw[ew++] = 212, Xw[ew++] = NT.type, Xw[ew++] = 0);
                        let wT = NT.write.call(this, TT);
                        return void(wT === TT ? Array.isArray(TT) ? AT(TT) : kT(TT) : DT(wT))
                      }
                      let dT, yT = Xw,
                        rT = lw,
                        xT = ew;
                      Xw = null;
                      try {
                        dT = NT.pack.call(this, TT, (TT => (Xw = yT, yT = null, ew += TT, ew > bw && XT(ew), {
                          target: Xw,
                          targetView: lw,
                          position: ew - TT
                        })), DT)
                      } finally {
                        yT && (Xw = yT, lw = rT, ew = xT, bw = Xw.length - 10)
                      }
                      return void(dT && (dT.length + ew > bw && XT(dT.length + ew), ew = qw(dT, Xw, ew, NT.type)))
                    }
                  }
                  if (Array.isArray(TT)) AT(TT);
                  else {
                    if (TT.toJSON) {
                      const wT = TT.toJSON();
                      if (wT !== TT) return DT(wT)
                    }
                    if ("function" === dT) return DT(this.writeFunction && this.writeFunction(TT));
                    kT(TT)
                  }
                }
              } else Xw[ew++] = 192;
            else if ("boolean" === dT) Xw[ew++] = TT ? 195 : 194;
            else if ("bigint" === dT) {
              if (TT < BigInt(1) << BigInt(63) && TT >= -(BigInt(1) << BigInt(63))) Xw[ew++] = 211, lw.setBigInt64(ew, TT);
              else if (TT < BigInt(1) << BigInt(64) && TT > 0) Xw[ew++] = 207, lw.setBigUint64(ew, TT);
              else {
                if (!this.largeBigIntToFloat) {
                  if (this.largeBigIntToString) return DT(TT.toString());
                  if (this.useBigIntExtension && TT < BigInt(2) ** BigInt(1023) && TT > -(BigInt(2) ** BigInt(1023))) {
                    Xw[ew++] = 199, ew++, Xw[ew++] = 66;
                    let wT, NT = [];
                    do {
                      let dT = TT & BigInt(255);
                      wT = (dT & BigInt(128)) === (TT < BigInt(0) ? BigInt(128) : BigInt(0)), NT.push(dT), TT >>= BigInt(8)
                    } while (TT !== BigInt(0) && TT !== BigInt(-1) || !wT);
                    Xw[ew - 2] = NT.length;
                    for (let TT = NT.length; TT > 0;) Xw[ew++] = Number(NT[--TT]);
                    return
                  }
                  throw new RangeError(TT + " was too large to fit in MessagePack 64-bit integer format, use useBigIntExtension, or set largeBigIntToFloat to convert to float-64, or set largeBigIntToString to convert to string")
                }
                Xw[ew++] = 203, lw.setFloat64(ew, Number(TT))
              }
              ew += 8
            } else {
              if ("undefined" !== dT) throw new Error("Unknown type: " + dT);
              this.encodeUndefinedAsNil ? Xw[ew++] = 192 : (Xw[ew++] = 212, Xw[ew++] = 0, Xw[ew++] = 0)
            }
          },
          MT = this.variableMapSize || this.coercibleKeyAsNumber || this.skipValues ? TT => {
            let wT;
            if (this.skipValues) {
              wT = [];
              for (let NT in TT) "function" === typeof TT.hasOwnProperty && !TT.hasOwnProperty(NT) || this.skipValues.includes(TT[NT]) || wT.push(NT)
            } else wT = Object.keys(TT);
            let NT, dT = wT.length;
            if (dT < 16 ? Xw[ew++] = 128 | dT : dT < 65536 ? (Xw[ew++] = 222, Xw[ew++] = dT >> 8, Xw[ew++] = 255 & dT) : (Xw[ew++] = 223, lw.setUint32(ew, dT), ew += 4), this.coercibleKeyAsNumber)
              for (let yT = 0; yT < dT; yT++) {
                NT = wT[yT];
                let dT = Number(NT);
                DT(isNaN(dT) ? NT : dT), DT(TT[NT])
              } else
                for (let yT = 0; yT < dT; yT++) DT(NT = wT[yT]), DT(TT[NT])
          } : TT => {
            Xw[ew++] = 222;
            let NT = ew - wT;
            ew += 2;
            let dT = 0;
            for (let wT in TT)("function" !== typeof TT.hasOwnProperty || TT.hasOwnProperty(wT)) && (DT(wT), DT(TT[wT]), dT++);
            if (dT > 65535) throw new Error('Object is too large to serialize with fast 16-bit map size, use the "variableMapSize" option to serialize this object');
            Xw[NT++ + wT] = dT >> 8, Xw[NT + wT] = 255 & dT
          },
          uT = !1 === this.useRecords ? MT : TT.progressiveRecords && !hT ? TT => {
            let NT, yT, rT = dT.transitions || (dT.transitions = Object.create(null)),
              xT = ew++ - wT;
            for (let YT in TT)
              if ("function" !== typeof TT.hasOwnProperty || TT.hasOwnProperty(YT)) {
                if (NT = rT[YT], NT) rT = NT;
                else {
                  let GT = Object.keys(TT),
                    oT = rT;
                  rT = dT.transitions;
                  let VT = 0;
                  for (let TT = 0, wT = GT.length; TT < wT; TT++) {
                    let wT = GT[TT];
                    NT = rT[wT], NT || (NT = rT[wT] = Object.create(null), VT++), rT = NT
                  }
                  xT + wT + 1 == ew ? (ew--, UT(rT, GT, VT)) : lT(rT, GT, xT, VT), yT = !0, rT = oT[YT]
                }
                DT(TT[YT])
              } if (!yT) {
              let NT = rT[iw];
              NT ? Xw[xT + wT] = NT : lT(rT, Object.keys(TT), xT, 0)
            }
          } : TT => {
            let wT, NT = dT.transitions || (dT.transitions = Object.create(null)),
              yT = 0;
            for (let dT in TT)("function" !== typeof TT.hasOwnProperty || TT.hasOwnProperty(dT)) && (wT = NT[dT], wT || (wT = NT[dT] = Object.create(null), yT++), NT = wT);
            let rT = NT[iw];
            rT ? rT >= 96 && hT ? (Xw[ew++] = 96 + (31 & (rT -= 96)), Xw[ew++] = rT >> 5) : Xw[ew++] = rT : UT(NT, NT.__keys__ || Object.keys(TT), yT);
            for (let dT in TT)("function" !== typeof TT.hasOwnProperty || TT.hasOwnProperty(dT)) && DT(TT[dT])
          },
          fT = "function" == typeof this.useRecords && this.useRecords,
          kT = fT ? TT => {
            fT(TT) ? uT(TT) : MT(TT)
          } : uT,
          XT = TT => {
            let NT;
            if (TT > 16777216) {
              if (TT - wT > kw) throw new Error("Packed buffer would be larger than maximum buffer size");
              NT = Math.min(kw, 4096 * Math.round(Math.max((TT - wT) * (TT > 67108864 ? 1.25 : 2), 4194304) / 4096))
            } else NT = 1 + (Math.max(TT - wT << 2, Xw.length - 1) >> 12) << 12;
            let dT = new uw(NT);
            return lw = dT.dataView || (dT.dataView = new DataView(dT.buffer, 0, NT)), TT = Math.min(TT, Xw.length), Xw.copy ? Xw.copy(dT, 0, wT, TT) : dT.set(Xw.slice(wT, TT)), ew -= wT, wT = 0, bw = dT.length - 10, Xw = dT
          },
          UT = (TT, wT, yT) => {
            let rT = dT.nextId;
            rT || (rT = 64), rT < mT && this.shouldShareStructure && !this.shouldShareStructure(wT) ? (rT = dT.nextOwnId, rT < WT || (rT = mT), dT.nextOwnId = rT + 1) : (rT >= WT && (rT = mT), dT.nextId = rT + 1);
            let xT = wT.highByte = rT >= 96 && hT ? rT - 96 >> 5 : -1;
            TT[iw] = rT, TT.__keys__ = wT, dT[rT - 64] = wT, rT < mT ? (wT.isShared = !0, dT.sharedLength = rT - 63, NT = !0, xT >= 0 ? (Xw[ew++] = 96 + (31 & rT), Xw[ew++] = xT) : Xw[ew++] = rT) : (xT >= 0 ? (Xw[ew++] = 213, Xw[ew++] = 114, Xw[ew++] = 96 + (31 & rT), Xw[ew++] = xT) : (Xw[ew++] = 212, Xw[ew++] = 114, Xw[ew++] = rT), yT && (FT += RT * yT), BT.length >= VT && (BT.shift()[iw] = 0), BT.push(TT), DT(wT))
          },
          lT = (TT, NT, dT, yT) => {
            let rT = Xw,
              xT = ew,
              YT = bw,
              GT = wT;
            Xw = Uw, ew = 0, wT = 0, Xw || (Uw = Xw = new uw(8192)), bw = Xw.length - 10, UT(TT, NT, yT), Uw = Xw;
            let oT = ew;
            if (Xw = rT, ew = xT, bw = YT, wT = GT, oT > 1) {
              let TT = ew + oT - 1;
              TT > bw && XT(TT);
              let NT = dT + wT;
              Xw.copyWithin(NT + oT, NT + 1, ew), Xw.set(Uw.slice(0, oT), NT), ew = TT
            } else Xw[dT + wT] = Uw[0]
          },
          bT = TT => {
            let yT = gw(TT, Xw, wT, ew, dT, XT, ((TT, wT, dT) => {
              if (dT) return NT = !0;
              ew = wT;
              let yT = Xw;
              return DT(TT), ST(), yT !== Xw ? {
                position: ew,
                targetView: lw,
                target: Xw
              } : ew
            }), this);
            if (0 === yT) return kT(TT);
            ew = yT
          }
      }
      useBuffer(TT) {
        Xw = TT, lw = Xw.dataView || (Xw.dataView = new DataView(Xw.buffer, Xw.byteOffset, Xw.byteLength)), ew = 0
      }
      set position(TT) {
        ew = TT
      }
      get position() {
        return ew
      }
      set buffer(TT) {
        Xw = TT
      }
      get buffer() {
        return Xw
      }
      clearSharedData() {
        this.structures && (this.structures = []), this.typedStructs && (this.typedStructs = [])
      }
    }

    function jw(TT, wT, NT, dT) {
      let yT = TT.byteLength;
      if (yT + 1 < 256) {
        var {
          target: rT,
          position: xT
        } = NT(4 + yT);
        rT[xT++] = 199, rT[xT++] = yT + 1
      } else if (yT + 1 < 65536) {
        var {
          target: rT,
          position: xT
        } = NT(5 + yT);
        rT[xT++] = 200, rT[xT++] = yT + 1 >> 8, rT[xT++] = yT + 1 & 255
      } else {
        var {
          target: rT,
          position: xT,
          targetView: YT
        } = NT(7 + yT);
        rT[xT++] = 201, YT.setUint32(xT, yT + 1), xT += 4
      }
      rT[xT++] = 116, rT[xT++] = wT, TT.buffer || (TT = new Uint8Array(TT)), rT.set(new Uint8Array(TT.buffer, TT.byteOffset, TT.byteLength), xT)
    }

    function Pw(TT, wT) {
      let NT = TT.byteLength;
      var dT, yT;
      if (NT < 256) {
        var {
          target: dT,
          position: yT
        } = wT(NT + 2);
        dT[yT++] = 196, dT[yT++] = NT
      } else if (NT < 65536) {
        var {
          target: dT,
          position: yT
        } = wT(NT + 3);
        dT[yT++] = 197, dT[yT++] = NT >> 8, dT[yT++] = 255 & NT
      } else {
        var {
          target: dT,
          position: yT,
          targetView: rT
        } = wT(NT + 5);
        dT[yT++] = 198, rT.setUint32(yT, NT), yT += 4
      }
      dT.set(TT, yT)
    }

    function qw(TT, wT, NT, dT) {
      let yT = TT.length;
      switch (yT) {
        case 1:
          wT[NT++] = 212;
          break;
        case 2:
          wT[NT++] = 213;
          break;
        case 4:
          wT[NT++] = 214;
          break;
        case 8:
          wT[NT++] = 215;
          break;
        case 16:
          wT[NT++] = 216;
          break;
        default:
          yT < 256 ? (wT[NT++] = 199, wT[NT++] = yT) : yT < 65536 ? (wT[NT++] = 200, wT[NT++] = yT >> 8, wT[NT++] = 255 & yT) : (wT[NT++] = 201, wT[NT++] = yT >> 24, wT[NT++] = yT >> 16 & 255, wT[NT++] = yT >> 8 & 255, wT[NT++] = 255 & yT)
      }
      return wT[NT++] = dT, wT.set(TT, NT), NT += yT
    }

    function zw(TT, wT, NT) {
      if (Lw.length > 0) {
        lw.setUint32(Lw.position + TT, ew + NT - Lw.position - TT), Lw.stringsPosition = ew - TT;
        let dT = Lw;
        Lw = null, wT(dT[0]), wT(dT[1])
      }
    }

    function sw(TT) {
      if (TT.Class) {
        if (!TT.pack && !TT.write) throw new Error("Extension has no pack or write function");
        if (TT.pack && !TT.type) throw new Error("Extension has no type (numeric code to identify the extension)");
        Rw.unshift(TT.Class), Fw.unshift(TT)
      }! function(TT) {
        TT.unpack ? AT[TT.type] = TT.unpack : AT[TT.type] = TT
      }(TT)
    }

    function aw(TT, wT) {
      return TT.isCompatible = TT => {
        let NT = !TT || (wT.lastNamedStructuresLength || 0) === TT.length;
        return NT || wT._mergeStructures(TT), NT
      }, TT
    }
    Rw = [Date, Set, Error, RegExp, ArrayBuffer, Object.getPrototypeOf(Uint8Array.prototype).constructor, MT], Fw = [{
      pack(TT, wT, NT) {
        let dT = TT.getTime() / 1e3;
        if ((this.useTimestamp32 || 0 === TT.getMilliseconds()) && dT >= 0 && dT < 4294967296) {
          let {
            target: TT,
            targetView: NT,
            position: yT
          } = wT(6);
          TT[yT++] = 214, TT[yT++] = 255, NT.setUint32(yT, dT)
        } else if (dT > 0 && dT < 4294967296) {
          let {
            target: NT,
            targetView: yT,
            position: rT
          } = wT(10);
          NT[rT++] = 215, NT[rT++] = 255, yT.setUint32(rT, 4e6 * TT.getMilliseconds() + (dT / 1e3 / 4294967296 | 0)), yT.setUint32(rT + 4, dT)
        } else if (isNaN(dT)) {
          if (this.onInvalidDate) return wT(0), NT(this.onInvalidDate());
          let {
            target: TT,
            targetView: dT,
            position: yT
          } = wT(3);
          TT[yT++] = 212, TT[yT++] = 255, TT[yT++] = 255
        } else {
          let {
            target: NT,
            targetView: yT,
            position: rT
          } = wT(15);
          NT[rT++] = 199, NT[rT++] = 12, NT[rT++] = 255, yT.setUint32(rT, 1e6 * TT.getMilliseconds()), yT.setBigInt64(rT + 4, BigInt(Math.floor(dT)))
        }
      }
    }, {
      pack(TT, wT, NT) {
        if (this.setAsEmptyObject) return wT(0), NT({});
        let dT = Array.from(TT),
          {
            target: yT,
            position: rT
          } = wT(this.moreTypes ? 3 : 0);
        this.moreTypes && (yT[rT++] = 212, yT[rT++] = 115, yT[rT++] = 0), NT(dT)
      }
    }, {
      pack(TT, wT, NT) {
        let {
          target: dT,
          position: yT
        } = wT(this.moreTypes ? 3 : 0);
        this.moreTypes && (dT[yT++] = 212, dT[yT++] = 101, dT[yT++] = 0), NT([TT.name, TT.message, TT.cause])
      }
    }, {
      pack(TT, wT, NT) {
        let {
          target: dT,
          position: yT
        } = wT(this.moreTypes ? 3 : 0);
        this.moreTypes && (dT[yT++] = 212, dT[yT++] = 120, dT[yT++] = 0), NT([TT.source, TT.flags])
      }
    }, {
      pack(TT, wT) {
        this.moreTypes ? jw(TT, 16, wT) : Pw(Mw ? Buffer.from(TT) : new Uint8Array(TT), wT)
      }
    }, {
      pack(TT, wT) {
        let NT = TT.constructor;
        NT !== fw && this.moreTypes ? jw(TT, Nw.indexOf(NT.name), wT) : Pw(TT, wT)
      }
    }, {
      pack(TT, wT) {
        let {
          target: NT,
          position: dT
        } = wT(1);
        NT[dT] = 193
      }
    }];
    let pw = new Kw({
      useRecords: !1
    });
    const nw = pw.pack,
      vw = pw.pack,
      Jw = Kw,
      {
        NEVER: Ow,
        ALWAYS: Cw,
        DECIMAL_ROUND: Zw,
        DECIMAL_FIT: Iw
      } = Ww,
      tw = 512,
      Qw = 1024,
      Hw = 2048;
    const TN = function(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (!TT || "object" !== typeof TT) throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a promise");
        const NT = new bT(wT);
        let dT;
        const yT = TT => {
          let wT;
          dT && (TT = Buffer.concat([dT, TT]), dT = void 0);
          try {
            wT = NT.unpackMultiple(TT)
          } catch (yT) {
            if (!yT.incomplete) throw yT;
            dT = TT.slice(yT.lastPosition), wT = yT.values
          }
          return wT
        };
        return "function" === typeof TT[Symbol.iterator] ? function*() {
          for (const wT of TT) yield* yT(wT)
        }() : "function" === typeof TT[Symbol.asyncIterator] ? async function*() {
          for await (const wT of TT) yield* yT(wT)
        }(): void 0
      },
      wN = function(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        if (TT && "object" === typeof TT) {
          if ("function" === typeof TT[Symbol.iterator]) return function*(TT, wT) {
            const NT = new Kw(wT);
            for (const dT of TT) yield NT.pack(dT)
          }(TT, wT);
          if ("function" === typeof TT.then || "function" === typeof TT[Symbol.asyncIterator]) return async function*(TT, wT) {
            const NT = new Kw(wT);
            for await (const dT of TT) yield NT.pack(dT)
          }(TT, wT);
          throw new Error("first argument must be an Iterable, Async Iterable, Iterator, Async Iterator, or a Promise")
        }
        throw new Error("first argument must be an Iterable, Async Iterable, or a Promise for an Async Iterable")
      },
      NN = !1,
      dN = !0
  },
  11961: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      $changes: () => FT,
      $childType: () => RT,
      $decoder: () => VT,
      $deleteByIndex: () => WT,
      $encoder: () => oT,
      $filter: () => hT,
      $getByIndex: () => mT,
      $numFields: () => lT,
      $refId: () => YT,
      $track: () => GT,
      $values: () => uT,
      ArraySchema: () => dd,
      Callbacks: () => ry,
      ChangeTree: () => LN,
      CollectionSchema: () => xd,
      Decoder: () => td,
      Encoder: () => Od,
      FieldBuilder: () => od,
      MapSchema: () => rd,
      Metadata: () => Zw,
      OPERATION: () => yT,
      Reflection: () => wy,
      ReflectionField: () => Hd,
      ReflectionType: () => Ty,
      Root: () => Ed,
      Schema: () => ed,
      SetSchema: () => Yd,
      StateCallbackStrategy: () => yy,
      StateView: () => qd,
      StreamSchema: () => Gd,
      TypeContext: () => aw,
      createPool: () => Yy,
      decode: () => Dw,
      decodeKeyValueOperation: () => tN,
      decodeSchemaOperation: () => IN,
      defineCustomTypes: () => kw,
      defineTypes: () => ld,
      deprecated: () => Xd,
      dumpChanges: () => gd,
      encode: () => ww,
      encodeArray: () => zN,
      encodeIndexedEntry: () => PN,
      encodeKeyValueOperation: () => qN,
      encodeMapEntry: () => jN,
      encodeSchemaOperation: () => KN,
      Mm: () => Rd,
      fullStateOnly: () => Md,
      getDecoderStateCallbacks: () => Ny,
      getEncodeDescriptor: () => wN,
      getRawChangesCallback: () => dy,
      isBuilder: () => Vd,
      patchOnly: () => Dd,
      registerType: () => fw,
      schema: () => bd,
      t: () => Bd,
      type: () => ud,
      unreliable: () => Ad,
      view: () => Sd
    });
    const dT = 255;
    var yT;

    function rT(TT) {
      Object.defineProperty(TT, Symbol.metadata, {
        value: void 0,
        writable: !0,
        configurable: !0,
        enumerable: !1
      })
    }! function(TT) {
      TT[TT.ADD = 128] = "ADD", TT[TT.REPLACE = 0] = "REPLACE", TT[TT.DELETE = 64] = "DELETE", TT[TT.DELETE_AND_MOVE = 96] = "DELETE_AND_MOVE", TT[TT.MOVE_AND_ADD = 160] = "MOVE_AND_ADD", TT[TT.DELETE_AND_ADD = 192] = "DELETE_AND_ADD", TT[TT.CLEAR = 10] = "CLEAR", TT[TT.REVERSE = 15] = "REVERSE", TT[TT.MOVE = 32] = "MOVE", TT[TT.DELETE_BY_REFID = 33] = "DELETE_BY_REFID", TT[TT.ADD_BY_REFID = 129] = "ADD_BY_REFID"
    }(yT || (yT = {})), Symbol.metadata ??= Symbol.for("Symbol.metadata");
    const xT = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : "undefined" !== typeof window ? window : {};
    if ("function" === typeof Symbol && "function" !== typeof Symbol.for) {
      const TT = "colyseus.symbolRegistry",
        wT = xT[TT] || (xT[TT] = Object.create(null));
      Symbol.for = function(TT) {
        return wT[TT] || (wT[TT] = Symbol(TT))
      }, Symbol.keyFor = function(TT) {
        for (const NT in wT)
          if (wT[NT] === TT) return NT
      }
    }
    const YT = Symbol.for("$refId"),
      GT = "~track",
      oT = "~encoder",
      VT = "~decoder",
      hT = "~filter",
      mT = "~getByIndex",
      WT = "~deleteByIndex",
      BT = "~resyncPrune",
      FT = Symbol.for("$changes"),
      RT = Symbol.for("$childType"),
      ST = Symbol.for("$proxyTarget"),
      AT = "~onEncodeEnd",
      DT = "~reset",
      MT = "~onDecodeEnd",
      uT = Symbol.for("$values"),
      fT = "~builder",
      kT = "~descriptors",
      XT = "~__encodeDescriptor",
      UT = "~encoders",
      lT = "~__numFields",
      bT = "~__refTypeFieldIndexes",
      gT = "~__viewFieldIndexes",
      eT = "$__fieldIndexesByViewTag",
      LT = "~__unreliableFieldIndexes",
      ET = "~__patchOnlyFieldIndexes",
      iT = "~__fullSyncSkipIndexes",
      cT = "~__fullStateOnlyFieldIndexes",
      KT = "~__streamFieldIndexes",
      jT = "~__streamPriorities";
    let PT;
    try {
      PT = new TextEncoder
    } catch (Gy) {}
    const qT = new ArrayBuffer(8),
      zT = new Int32Array(qT),
      sT = new Float32Array(qT),
      aT = new Float64Array(qT),
      pT = new BigInt64Array(qT),
      nT = "undefined" !== typeof Buffer && Buffer.byteLength ? Buffer.byteLength : function(TT, wT) {
        for (var NT = 0, dT = 0, yT = 0, rT = TT.length; yT < rT; yT++)(NT = TT.charCodeAt(yT)) < 128 ? dT += 1 : NT < 2048 ? dT += 2 : NT < 55296 || NT >= 57344 ? dT += 3 : (yT++, dT += 4);
        return dT
      };

    function vT(TT, wT, NT) {
      for (var dT = 0, yT = 0, rT = wT.length; yT < rT; yT++)(dT = wT.charCodeAt(yT)) < 128 ? TT[NT.offset++] = dT : dT < 2048 ? (TT[NT.offset] = 192 | dT >> 6, TT[NT.offset + 1] = 128 | 63 & dT, NT.offset += 2) : dT < 55296 || dT >= 57344 ? (TT[NT.offset] = 224 | dT >> 12, TT[NT.offset + 1] = 128 | dT >> 6 & 63, TT[NT.offset + 2] = 128 | 63 & dT, NT.offset += 3) : (yT++, dT = 65536 + ((1023 & dT) << 10 | 1023 & wT.charCodeAt(yT)), TT[NT.offset] = 240 | dT >> 18, TT[NT.offset + 1] = 128 | dT >> 12 & 63, TT[NT.offset + 2] = 128 | dT >> 6 & 63, TT[NT.offset + 3] = 128 | 63 & dT, NT.offset += 4)
    }

    function JT(TT, wT, NT) {
      TT[NT.offset++] = 255 & wT
    }

    function OT(TT, wT, NT) {
      TT[NT.offset++] = 255 & wT, TT[NT.offset++] = wT >> 8 & 255
    }

    function CT(TT, wT, NT) {
      TT[NT.offset++] = 255 & wT, TT[NT.offset++] = wT >> 8 & 255
    }

    function ZT(TT, wT, NT) {
      TT[NT.offset++] = 255 & wT, TT[NT.offset++] = wT >> 8 & 255, TT[NT.offset++] = wT >> 16 & 255, TT[NT.offset++] = wT >> 24 & 255
    }

    function IT(TT, wT, NT) {
      const dT = wT >> 24,
        yT = wT >> 16,
        rT = wT >> 8,
        xT = wT;
      TT[NT.offset++] = 255 & xT, TT[NT.offset++] = 255 & rT, TT[NT.offset++] = 255 & yT, TT[NT.offset++] = 255 & dT
    }

    function tT(TT, wT, NT) {
      const dT = Math.floor(wT / Math.pow(2, 32));
      IT(TT, wT >>> 0, NT), IT(TT, dT, NT)
    }

    function QT(TT, wT, NT) {
      const dT = wT / Math.pow(2, 32) | 0;
      IT(TT, wT >>> 0, NT), IT(TT, dT, NT)
    }

    function HT(TT, wT, NT) {
      sT[0] = wT, ZT(TT, zT[0], NT)
    }

    function Tw(TT, wT, NT) {
      aT[0] = wT, ZT(TT, zT[0], NT), ZT(TT, zT[1], NT)
    }
    const ww = {
        int8: JT,
        uint8: function(TT, wT, NT) {
          TT[NT.offset++] = 255 & wT
        },
        int16: OT,
        uint16: CT,
        int32: ZT,
        uint32: IT,
        int64: tT,
        uint64: QT,
        bigint64: function(TT, wT, NT) {
          pT[0] = BigInt.asIntN(64, wT), ZT(TT, zT[0], NT), ZT(TT, zT[1], NT)
        },
        biguint64: function(TT, wT, NT) {
          pT[0] = BigInt.asIntN(64, wT), ZT(TT, zT[0], NT), ZT(TT, zT[1], NT)
        },
        float32: HT,
        float64: Tw,
        boolean: function(TT, wT, NT) {
          TT[NT.offset++] = wT ? 1 : 0
        },
        string: function(TT, wT, NT) {
          wT || (wT = "");
          let dT = nT(wT, "utf8"),
            yT = 0;
          if (dT < 32) TT[NT.offset++] = 160 | dT, yT = 1;
          else if (dT < 256) TT[NT.offset++] = 217, TT[NT.offset++] = dT, yT = 2;
          else if (dT < 65536) TT[NT.offset++] = 218, CT(TT, dT, NT), yT = 3;
          else {
            if (!(dT < 4294967296)) throw new Error("String too long");
            TT[NT.offset++] = 219, IT(TT, dT, NT), yT = 5
          }
          return vT(TT, wT, NT), yT + dT
        },
        number: function TT(wT, NT, dT) {
          return isNaN(NT) ? TT(wT, 0, dT) : isFinite(NT) ? NT !== (0 | NT) ? Math.abs(NT) <= 34028235e31 && (sT[0] = NT, Math.abs(Math.abs(sT[0]) - Math.abs(NT)) < 1e-4) ? (wT[dT.offset++] = 202, HT(wT, NT, dT), 5) : (wT[dT.offset++] = 203, Tw(wT, NT, dT), 9) : NT >= 0 ? NT < 128 ? (wT[dT.offset++] = 255 & NT, 1) : NT < 256 ? (wT[dT.offset++] = 204, wT[dT.offset++] = 255 & NT, 2) : NT < 65536 ? (wT[dT.offset++] = 205, CT(wT, NT, dT), 3) : NT < 4294967296 ? (wT[dT.offset++] = 206, IT(wT, NT, dT), 5) : (wT[dT.offset++] = 207, QT(wT, NT, dT), 9) : NT >= -32 ? (wT[dT.offset++] = 224 | NT + 32, 1) : NT >= -128 ? (wT[dT.offset++] = 208, JT(wT, NT, dT), 2) : NT >= -32768 ? (wT[dT.offset++] = 209, OT(wT, NT, dT), 3) : NT >= -2147483648 ? (wT[dT.offset++] = 210, ZT(wT, NT, dT), 5) : (wT[dT.offset++] = 211, tT(wT, NT, dT), 9) : TT(wT, NT > 0 ? Number.MAX_SAFE_INTEGER : -Number.MAX_SAFE_INTEGER, dT)
        },
        utf8Write: vT,
        utf8Length: nT
      },
      Nw = new ArrayBuffer(8),
      dw = new Int32Array(Nw),
      yw = new Float32Array(Nw),
      rw = new Float64Array(Nw),
      xw = new BigUint64Array(Nw),
      Yw = new BigInt64Array(Nw);

    function Gw(TT, wT, NT) {
      NT > TT.length - wT.offset && (NT = TT.length - wT.offset);
      for (var dT = "", yT = 0, rT = wT.offset, xT = wT.offset + NT; rT < xT; rT++) {
        var YT = TT[rT];
        if (0 !== (128 & YT))
          if (192 !== (224 & YT))
            if (224 !== (240 & YT)) {
              if (240 !== (248 & YT)) {
                console.error("decode.utf8Read(): Invalid byte " + YT + " at offset " + rT + ". Skip to end of string: " + (wT.offset + NT));
                break
              }(yT = (7 & YT) << 18 | (63 & TT[++rT]) << 12 | (63 & TT[++rT]) << 6 | 63 & TT[++rT]) >= 65536 ? (yT -= 65536, dT += String.fromCharCode(55296 + (yT >>> 10), 56320 + (1023 & yT))) : dT += String.fromCharCode(yT)
            } else dT += String.fromCharCode((15 & YT) << 12 | (63 & TT[++rT]) << 6 | 63 & TT[++rT]);
        else dT += String.fromCharCode((31 & YT) << 6 | 63 & TT[++rT]);
        else dT += String.fromCharCode(YT)
      }
      return wT.offset += NT, dT
    }

    function ow(TT, wT) {
      return Vw(TT, wT) << 24 >> 24
    }

    function Vw(TT, wT) {
      return TT[wT.offset++]
    }

    function hw(TT, wT) {
      return mw(TT, wT) << 16 >> 16
    }

    function mw(TT, wT) {
      return TT[wT.offset++] | TT[wT.offset++] << 8
    }

    function Ww(TT, wT) {
      return TT[wT.offset++] | TT[wT.offset++] << 8 | TT[wT.offset++] << 16 | TT[wT.offset++] << 24
    }

    function Bw(TT, wT) {
      return Ww(TT, wT) >>> 0
    }

    function Fw(TT, wT) {
      return dw[0] = Ww(TT, wT), yw[0]
    }

    function Rw(TT, wT) {
      return dw[0] = Ww(TT, wT), dw[1] = Ww(TT, wT), rw[0]
    }

    function Sw(TT, wT) {
      const NT = Bw(TT, wT);
      return Ww(TT, wT) * Math.pow(2, 32) + NT
    }

    function Aw(TT, wT) {
      const NT = Bw(TT, wT);
      return Bw(TT, wT) * Math.pow(2, 32) + NT
    }
    const Dw = {
        utf8Read: Gw,
        int8: ow,
        uint8: Vw,
        int16: hw,
        uint16: mw,
        int32: Ww,
        uint32: Bw,
        float32: Fw,
        float64: Rw,
        int64: Sw,
        uint64: Aw,
        bigint64: function(TT, wT) {
          return dw[0] = Ww(TT, wT), dw[1] = Ww(TT, wT), Yw[0]
        },
        biguint64: function(TT, wT) {
          return dw[0] = Ww(TT, wT), dw[1] = Ww(TT, wT), xw[0]
        },
        boolean: function(TT, wT) {
          return Vw(TT, wT) > 0
        },
        string: function(TT, wT) {
          const NT = TT[wT.offset++];
          let dT;
          return NT < 192 ? dT = 31 & NT : 217 === NT ? dT = Vw(TT, wT) : 218 === NT ? dT = mw(TT, wT) : 219 === NT && (dT = Bw(TT, wT)), Gw(TT, wT, dT)
        },
        number: function(TT, wT) {
          const NT = TT[wT.offset++];
          return NT < 128 ? NT : 202 === NT ? Fw(TT, wT) : 203 === NT ? Rw(TT, wT) : 204 === NT ? Vw(TT, wT) : 205 === NT ? mw(TT, wT) : 206 === NT ? Bw(TT, wT) : 207 === NT ? Aw(TT, wT) : 208 === NT ? ow(TT, wT) : 209 === NT ? hw(TT, wT) : 210 === NT ? Ww(TT, wT) : 211 === NT ? Sw(TT, wT) : NT > 223 ? -1 * (255 - NT + 1) : void 0
        },
        stringCheck: function(TT, wT) {
          const NT = TT[wT.offset];
          return NT < 192 && NT > 160 || 217 === NT || 218 === NT || 219 === NT
        }
      },
      Mw = {},
      uw = new Map;

    function fw(TT, wT) {
      wT.constructor && (Object.prototype.hasOwnProperty.call(wT, "constructor") && null == wT.constructor[Symbol.metadata] && rT(wT.constructor), uw.set(wT.constructor, TT), Mw[TT] = wT), wT.encode && (ww[TT] = wT.encode), wT.decode && (Dw[TT] = wT.decode)
    }

    function kw(TT) {
      for (const wT in TT) fw(wT, TT[wT]);
      return TT => ud(TT)
    }
    const Xw = "ArraySchema does not support streaming \u2014 positional ops (splice / unshift / reverse) shift subsequent indexes, so holding ADDs back for a later tick under `maxPerTick` would desync the decoder. Use `t.stream(X)` (stable monotonic positions) or `t.map(X).stream()` (stable keys) instead.";

    function Uw() {
      return {
        pendingByView: new Map,
        sentByView: new Map,
        broadcastPending: new Set,
        sentBroadcast: new Set,
        broadcastDeletes: new Set,
        maxPerTick: 32
      }
    }

    function lw(TT) {
      return TT._stream ??= Uw()
    }

    function bw(TT, wT, NT) {
      0 === wT.activeViews.size && lw(TT).broadcastPending.add(NT)
    }

    function gw(TT, wT, NT, dT) {
      const rT = TT._stream;
      if (void 0 === rT) return !0;
      let xT = !1;
      return rT.broadcastPending.delete(dT) ? xT = !0 : rT.sentBroadcast.delete(dT) && rT.broadcastDeletes.add(dT), wT.forEachActiveView((TT => {
        const wT = rT.pendingByView.get(TT.id);
        if (wT?.has(dT)) return wT.delete(dT), void(xT = !0);
        const YT = rT.sentByView.get(TT.id);
        if (YT?.has(dT)) {
          YT.delete(dT);
          let wT = TT.changes.get(NT);
          void 0 === wT && (wT = new Map, TT.changes.set(NT, wT)), wT.set(dT, yT.DELETE)
        }
      })), xT
    }

    function ew(TT, wT) {
      const NT = TT._stream?.pendingByView;
      if (void 0 === NT) return !1;
      for (const [dT, yT] of NT)
        if (yT.size > 0 && void 0 !== wT.activeViews.get(dT)?.deref()) return !0;
      return !1
    }

    function Lw(TT) {
      const wT = TT._stream;
      return void 0 !== wT && (wT.broadcastPending.size > 0 || wT.broadcastDeletes.size > 0)
    }

    function Ew(TT, wT, NT) {
      const dT = lw(TT);
      let yT = dT.pendingByView.get(wT);
      void 0 === yT && (yT = new Set, dT.pendingByView.set(wT, yT)), yT.add(NT)
    }

    function iw(TT, wT) {
      const NT = TT._stream;
      void 0 !== NT && (NT.pendingByView.delete(wT), NT.sentByView.delete(wT), NT.priorityByView?.delete(wT))
    }
    const Kw = {
      8: "uint8",
      16: "uint16",
      32: "uint32"
    };

    function jw(TT) {
      if (null == TT || "object" !== typeof TT) throw new Error("t.quantized(): options object with { min, max } is required.");
      const {
        min: wT,
        max: NT
      } = TT;
      if ("number" !== typeof wT || "number" !== typeof NT || !(NT > wT) || !Number.isFinite(wT) || !Number.isFinite(NT)) throw new Error(`t.quantized(): require finite min < max (got min=${wT}, max=${NT}).`);
      const dT = TT.bits ?? 16;
      if (8 !== dT && 16 !== dT && 32 !== dT) throw new Error(`t.quantized(): bits must be 8, 16 or 32 (got ${dT}).`);
      const yT = TT.mode ?? "clamp";
      if ("clamp" !== yT && "wrap" !== yT) throw new Error(`t.quantized(): mode must be "clamp" or "wrap" (got ${JSON.stringify(yT)}).`);
      const rT = "wrap" === yT,
        xT = Math.pow(2, dT);
      return {
        min: wT,
        max: NT,
        bits: dT,
        wrap: rT,
        wire: Kw[dT],
        range: NT - wT,
        span: rT ? xT : wT === -NT ? xT - 2 : xT - 1
      }
    }

    function Pw(TT) {
      return null !== TT && "object" === typeof TT && void 0 !== TT.quantized
    }

    function qw(TT, wT) {
      if (TT.wrap) {
        if (!Number.isFinite(wT)) return 0;
        const NT = TT.range;
        let dT = (wT - TT.min) % NT;
        dT < 0 && (dT += NT);
        const yT = TT.span;
        return Math.floor(dT / NT * yT + .5) % yT
      }
      if (wT !== wT) return 0;
      const NT = wT < TT.min ? TT.min : wT > TT.max ? TT.max : wT;
      return Math.floor((NT - TT.min) / TT.range * TT.span + .5)
    }

    function zw(TT, wT) {
      return TT.min + wT / TT.span * TT.range
    }

    function sw(TT) {
      const wT = ww[TT.wire];
      return (NT, dT, yT) => wT(NT, qw(TT, dT), yT)
    }
    class aw {
      types = {};
      schemas = new Map;
      hasFilters = !1;
      static inheritedTypes = new WeakMap;
      static cachedContexts = new WeakMap;
      static register(TT) {
        const wT = Object.getPrototypeOf(TT);
        if (wT !== ed) {
          let NT = aw.inheritedTypes.get(wT);
          NT || (NT = new Set, aw.inheritedTypes.set(wT, NT)), NT.add(TT)
        }
      }
      static cache(TT) {
        let wT = aw.cachedContexts.get(TT);
        return wT || (wT = new aw(TT), aw.cachedContexts.set(TT, wT)), wT
      }
      constructor(TT) {
        TT && this.discoverTypes(TT)
      }
      has(TT) {
        return this.schemas.has(TT)
      }
      get(TT) {
        return this.types[TT]
      }
      add(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.schemas.size;
        return !this.schemas.has(TT) && (this.types[wT] = TT, null == TT[Symbol.metadata] && Zw.initialize(TT), this.schemas.set(TT, wT), !0)
      }
      getTypeId(TT) {
        return this.schemas.get(TT)
      }
      discoverTypes(TT) {
        if (!this.add(TT)) return;
        aw.inheritedTypes.get(TT)?.forEach((TT => {
          this.discoverTypes(TT)
        }));
        let wT = TT;
        for (;
          (wT = Object.getPrototypeOf(wT)) && wT !== ed && wT !== Function.prototype;) this.discoverTypes(wT);
        const NT = TT[Symbol.metadata];
        (NT[gT] || NT[KT]) && (this.hasFilters = !0);
        for (const dT in NT) {
          const TT = NT[dT].type;
          if ("string" !== typeof TT && !Pw(TT))
            if ("function" === typeof TT) this.discoverTypes(TT);
            else {
              const wT = Object.values(TT)[0];
              if ("string" === typeof wT) continue;
              this.discoverTypes(wT)
            }
        }
      }
      debug() {
        return `TypeContext ->\n\tSchema types: ${this.schemas.size}\n\thasFilters: ${this.hasFilters}`
      }
    }

    function pw(TT) {
      const wT = vw(TT);
      return wT ? {
        complexTypeKlass: Mw[wT],
        childType: TT[wT]
      } : {
        complexTypeKlass: !1,
        childType: TT
      }
    }

    function nw(TT, wT) {
      const NT = Jw(TT),
        dT = vw(NT),
        yT = dT && vw(NT[dT]);
      if (yT) throw new Error(`${wT?`${wT}: `:""}@colyseus/schema: nested collections are not supported ("${dT}" of "${yT}"). Collections can only hold primitive types or Schema classes, wrap the inner ${yT} in a Schema class.`);
      return NT
    }

    function vw(TT) {
      return "object" === typeof TT && null !== TT ? Object.keys(TT).find((TT => void 0 !== Mw[TT])) : void 0
    }

    function Jw(TT) {
      if ("object" !== typeof TT || null === TT) return TT;
      if (Array.isArray(TT)) return {
        array: Jw(TT[0])
      };
      const wT = function(TT) {
        const wT = Object.keys(TT),
          NT = wT.filter((TT => /\d+/.test(TT)));
        if (NT.length > 0 && NT.length === wT.length / 2 && TT[TT[NT[0]]] == NT[0]) return "number";
        if (wT.length > 0 && wT.every((wT => TT[wT] === wT))) return "string"
      }(TT);
      if (wT) return wT;
      if (Pw(TT)) return "string" === typeof TT.quantized.wire ? TT : {
        quantized: jw(TT.quantized)
      };
      if (void 0 !== TT.type) return Jw(TT.type);
      const NT = vw(TT);
      return NT && (TT[NT] = Jw(TT[NT])), TT
    }
    const Ow = [bT, LT, ET, iT, cT, KT, UT];

    function Cw(TT, wT, NT) {
      TT[wT] || Object.defineProperty(TT, wT, {
        value: [],
        enumerable: !1,
        configurable: !0,
        writable: !0
      }), TT[wT].push(NT)
    }
    const Zw = {
        addField(TT, wT, NT, dT, yT) {
          if (wT >= 63) throw new Error(`Can't define field '${NT}'.\nSchema instances may only have up to 63 fields.`);
          TT[wT] = Object.assign(TT[wT] || {}, {
            type: dT,
            index: wT,
            name: NT
          }), Object.defineProperty(TT, kT, {
            value: TT[kT] || {},
            enumerable: !1,
            configurable: !0
          }), TT[kT][NT] = yT || {
            value: void 0,
            writable: !0,
            enumerable: !0,
            configurable: !0
          }, Object.defineProperty(TT, lT, {
            value: wT,
            enumerable: !1,
            configurable: !0
          }), Object.defineProperty(TT, NT, {
            value: wT,
            enumerable: !1,
            configurable: !0
          }), "string" === typeof TT[wT].type || Pw(TT[wT].type) || (void 0 === TT[bT] && Object.defineProperty(TT, bT, {
            value: [],
            enumerable: !1,
            configurable: !0
          }), TT[bT].push(wT));
          const rT = TT[wT].type;
          if (rT && "object" === typeof rT && void 0 !== rT.stream) {
            if (void 0 !== rT.array) throw new Error(Xw);
            TT[wT].stream = !0, TT[KT] || Object.defineProperty(TT, KT, {
              value: [],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), TT[KT].includes(wT) || TT[KT].push(wT);
            const yT = dT?.priority;
            "function" === typeof yT && Zw.setStreamPriority(TT, NT, yT)
          }
        },
        setTag(TT, wT, NT) {
          const dT = TT[wT];
          if (TT[dT].tag = NT, TT[gT] || (Object.defineProperty(TT, gT, {
              value: [],
              enumerable: !1,
              configurable: !0
            }), Object.defineProperty(TT, eT, {
              value: {},
              enumerable: !1,
              configurable: !0
            })), TT[gT].push(dT), NT < 0) TT[eT][NT] || (TT[eT][NT] = []), TT[eT][NT].push(dT);
          else
            for (let yT = NT; yT > 0; yT &= yT - 1) {
              const wT = yT & -yT;
              TT[eT][wT] || (TT[eT][wT] = []), TT[eT][wT].push(dT)
            }
        },
        setUnreliable(TT, wT) {
          const NT = TT[wT];
          if ("string" !== typeof TT[NT].type) throw new Error(`@unreliable cannot be applied to ref-type field "${wT}". For ref-type fields, mark each primitive sub-field with @unreliable instead. See README "Limitations and best practices".`);
          TT[NT].unreliable = !0, TT[LT] || Object.defineProperty(TT, LT, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), TT[LT].push(NT)
        },
        setPatchOnly(TT, wT) {
          const NT = TT[wT];
          if (TT[NT].fullStateOnly) throw new Error(`field "${wT}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          TT[NT].patchOnly = !0, Cw(TT, ET, NT), Cw(TT, iT, NT)
        },
        setDeprecated(TT, wT) {
          const NT = TT[wT];
          TT[NT].deprecated = !0, Cw(TT, iT, NT), Object.defineProperty(TT, NT, {
            value: TT[NT],
            enumerable: !1,
            configurable: !0
          })
        },
        setFullStateOnly(TT, wT) {
          const NT = TT[wT];
          if (TT[NT].patchOnly) throw new Error(`field "${wT}" cannot be both patchOnly and fullStateOnly \u2014 those are the only two delivery channels, so the field would never reach a client.`);
          TT[NT].fullStateOnly = !0, Cw(TT, cT, NT)
        },
        setStream(TT, wT) {
          const NT = TT[wT];
          TT[NT].stream = !0, TT[KT] || Object.defineProperty(TT, KT, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), TT[KT].push(NT)
        },
        setStreamPriority(TT, wT, NT) {
          const dT = TT[wT];
          TT[jT] || Object.defineProperty(TT, jT, {
            value: {},
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), TT[jT][dT] = NT
        },
        getStreamPriority: (TT, wT) => TT?.[jT]?.[wT],
        defineField(TT, wT, NT, dT, yT) {
          const rT = nw(yT, `${TT.name}.${dT}`),
            {
              complexTypeKlass: xT,
              childType: YT
            } = pw(rT);
          Zw.addField(wT, NT, dT, rT, kd(dT, NT, YT, xT)), wT[kT][dT] && Object.defineProperty(TT.prototype, dT, wT[kT][dT]), ("string" === typeof rT || Pw(rT)) && (wT[UT] || Object.defineProperty(wT, UT, {
            value: [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          }), wT[UT][NT] = "string" === typeof rT ? ww[rT] : sw(rT.quantized))
        },
        setFields(TT, wT) {
          const NT = TT.prototype.constructor;
          aw.register(NT);
          const dT = Object.getPrototypeOf(NT),
            yT = dT && dT[Symbol.metadata],
            rT = Zw.initialize(NT);
          NT[GT] || (NT[GT] = ed[GT]), NT[oT] || (NT[oT] = ed[oT]), NT[VT] || (NT[VT] = ed[VT]), NT.prototype.toJSON || (NT.prototype.toJSON = ed.prototype.toJSON);
          let xT = rT[lT] ?? (yT && yT[lT]) ?? -1;
          xT++, rT[UT] || Object.defineProperty(rT, UT, {
            value: yT?.[UT] ? [...yT[UT]] : [],
            enumerable: !1,
            configurable: !0,
            writable: !0
          });
          for (const YT in wT) {
            if (void 0 !== rT[YT]) throw new Error(`@colyseus/schema: Duplicate '${YT}' definition on '${NT.name||"(anonymous)"}'.`);
            Zw.defineField(NT, rT, xT, YT, wT[YT]), xT++
          }
          return TT
        },
        isDeprecated: (TT, wT) => !0 === TT[wT].deprecated,
        initialize(TT) {
          const wT = Object.getPrototypeOf(TT),
            NT = wT[Symbol.metadata];
          let dT = TT[Symbol.metadata] ?? Object.create(null);
          if (wT !== ed && dT === NT && (dT = Object.create(null), NT)) {
            Object.setPrototypeOf(dT, NT), Object.defineProperty(dT, lT, {
              value: NT[lT],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), void 0 !== NT[gT] && (Object.defineProperty(dT, gT, {
              value: [...NT[gT]],
              enumerable: !1,
              configurable: !0,
              writable: !0
            }), Object.defineProperty(dT, eT, {
              value: {
                ...NT[eT]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            }));
            for (const TT of Ow) {
              const wT = NT[TT];
              void 0 !== wT && Object.defineProperty(dT, TT, {
                value: [...wT],
                enumerable: !1,
                configurable: !0,
                writable: !0
              })
            }
            Object.defineProperty(dT, kT, {
              value: {
                ...NT[kT]
              },
              enumerable: !1,
              configurable: !0,
              writable: !0
            })
          }
          return Object.defineProperty(TT, Symbol.metadata, {
            value: dT,
            writable: !1,
            configurable: !0
          }), dT
        },
        isValidInstance: TT => TT.constructor[Symbol.metadata] && Object.prototype.hasOwnProperty.call(TT.constructor[Symbol.metadata], lT),
        getFields(TT) {
          const wT = TT[Symbol.metadata],
            NT = {};
          for (let dT = 0; dT <= wT[lT]; dT++) NT[wT[dT].name] = wT[dT].type;
          return NT
        },
        hasViewTagAtIndex: (TT, wT) => TT?.[gT]?.includes(wT),
        hasUnreliableAtIndex: (TT, wT) => TT?.[LT]?.includes(wT),
        hasPatchOnlyAtIndex: (TT, wT) => TT?.[ET]?.includes(wT),
        hasFullStateOnlyAtIndex: (TT, wT) => TT?.[cT]?.includes(wT),
        hasStreamAtIndex: (TT, wT) => TT?.[KT]?.includes(wT)
      },
      Iw = (TT, wT, NT) => TT(wT, NT);
    class tw {
      dirtyLow = 0;
      dirtyHigh = 0;
      ops;
      constructor(TT) {
        this.ops = new Uint8Array(Math.max(TT + 1, 1))
      }
      record(TT, wT) {
        const NT = this.ops[TT];
        0 === NT ? this.ops[TT] = wT : (NT === yT.DELETE || NT === yT.ADD && wT === yT.DELETE_AND_ADD) && (this.ops[TT] = yT.DELETE_AND_ADD), TT < 32 ? this.dirtyLow |= 1 << TT : this.dirtyHigh |= 1 << TT - 32
      }
      recordDelete(TT, wT) {
        this.ops[TT] = wT, TT < 32 ? this.dirtyLow |= 1 << TT : this.dirtyHigh |= 1 << TT - 32
      }
      recordRaw(TT, wT) {
        this.record(TT, wT)
      }
      operationAt(TT) {
        const wT = this.ops[TT];
        return 0 === wT ? void 0 : wT
      }
      setOperationAt(TT, wT) {
        this.ops[TT] = wT
      }
      forEach(TT) {
        this.forEachWithCtx(TT, Iw)
      }
      forEachWithCtx(TT, wT) {
        let NT = this.dirtyLow,
          dT = this.dirtyHigh;
        const yT = this.ops;
        for (; 0 !== NT;) {
          const dT = NT & -NT,
            rT = 31 - Math.clz32(dT);
          NT ^= dT, wT(TT, rT, yT[rT])
        }
        for (; 0 !== dT;) {
          const NT = dT & -dT,
            rT = 31 - Math.clz32(NT) + 32;
          dT ^= NT, wT(TT, rT, yT[rT])
        }
      }
      size() {
        return Hw(this.dirtyLow) + Hw(this.dirtyHigh)
      }
      has() {
        return 0 !== (this.dirtyLow | this.dirtyHigh)
      }
      reset() {
        this.dirtyLow = 0, this.dirtyHigh = 0, this.ops.fill(0)
      }
    }
    class Qw {
      xJ = new Map;
      pureOps = [];
      record(TT, wT) {
        const NT = this.xJ.get(TT);
        void 0 === NT ? this.xJ.set(TT, wT) : (NT === yT.DELETE || NT === yT.ADD && wT === yT.DELETE_AND_ADD) && this.xJ.set(TT, yT.DELETE_AND_ADD)
      }
      recordDelete(TT, wT) {
        this.xJ.set(TT, wT)
      }
      recordRaw(TT, wT) {
        this.xJ.set(TT, wT)
      }
      recordPure(TT) {
        this.pureOps.push([this.xJ.size, TT])
      }
      operationAt(TT) {
        return this.xJ.get(TT)
      }
      setOperationAt(TT, wT) {
        this.xJ.has(TT) && this.xJ.set(TT, wT)
      }
      forEach(TT) {
        this.forEachWithCtx(TT, Iw)
      }
      forEachWithCtx(TT, wT) {
        const NT = this.pureOps;
        if (NT.length > 0) {
          let dT = 0,
            yT = 0;
          for (const [rT, xT] of this.xJ) {
            for (; dT < NT.length && NT[dT][0] <= yT;) {
              const yT = NT[dT++][1];
              wT(TT, -yT, yT)
            }
            wT(TT, rT, xT), yT++
          }
          for (; dT < NT.length;) {
            const yT = NT[dT++][1];
            wT(TT, -yT, yT)
          }
        } else
          for (const [dT, yT] of this.xJ) wT(TT, dT, yT)
      }
      size() {
        return this.xJ.size + this.pureOps.length
      }
      has() {
        return this.xJ.size > 0 || this.pureOps.length > 0
      }
      reset() {
        this.xJ.clear(), this.pureOps.length = 0
      }
      shift(TT) {
        const wT = new Map;
        for (const [NT, dT] of this.xJ) wT.set(NT + TT, dT);
        this.xJ = wT
      }
    }

    function Hw(TT) {
      return 16843009 * ((TT = (858993459 & (TT -= TT >>> 1 & 1431655765)) + (TT >>> 2 & 858993459)) + (TT >>> 4) & 252645135) >>> 24
    }

    function TN(TT) {
      if (void 0 === TT) return 0;
      let wT = 0;
      for (let NT = 0, dT = TT.length; NT < dT; NT++) {
        const dT = TT[NT];
        dT < 32 && (wT |= 1 << dT)
      }
      return wT
    }

    function wN(TT) {
      const wT = TT.constructor;
      if (Object.prototype.hasOwnProperty.call(wT, XT)) return wT[XT];
      const NT = wT[Symbol.metadata],
        dT = Zw.isValidInstance(TT),
        yT = (NT?.[gT]?.length ?? 0) > 0,
        rT = function(TT) {
          const wT = [],
            NT = [],
            dT = [],
            yT = [],
            rT = TT?.[lT];
          if (void 0 === rT) return {
            names: wT,
            types: NT,
            tags: dT,
            encoders: yT
          };
          const xT = TT[UT];
          for (let YT = 0; YT <= rT; YT++) {
            const rT = TT[YT];
            void 0 !== rT ? (wT[YT] = rT.name, NT[YT] = rT.type, dT[YT] = rT.tag, yT[YT] = xT?.[YT]) : (wT[YT] = void 0, NT[YT] = void 0, dT[YT] = void 0, yT[YT] = void 0)
          }
          return {
            names: wT,
            types: NT,
            tags: dT,
            encoders: yT
          }
        }(NT),
        xT = dT && !yT ? void 0 : wT[hT],
        YT = {
          encoder: wT[oT],
          filter: xT,
          metadata: NT,
          isSchema: dT,
          filterBitmask: dT ? TN(NT?.[gT]) : 0,
          hasAnyFullStateOnly: (NT?.[cT]?.length ?? 0) > 0,
          hasAnyUnreliable: (NT?.[LT]?.length ?? 0) > 0,
          hasAnyStream: (NT?.[KT]?.length ?? 0) > 0,
          hasAnyView: yT,
          fullStateOnlyBitmask: TN(NT?.[cT]),
          unreliableBitmask: TN(NT?.[LT]),
          streamBitmask: TN(NT?.[KT]),
          names: rT.names,
          types: rT.types,
          tags: rT.tags,
          encoders: rT.encoders
        };
      return Object.defineProperty(wT, XT, {
        value: YT,
        enumerable: !1,
        writable: !0,
        configurable: !0
      }), YT
    }

    function NN(TT, wT) {
      if (void 0 !== TT.parentRef && wT(TT.parentRef, TT._parentIndex)) return !0;
      for (let NT = TT.extraParents; void 0 !== NT; NT = NT.next)
        if (wT(NT.ref, NT.index)) return !0;
      return !1
    }
    const dN = (TT, wT) => {
        TT.isFieldUnreliable(wT) ? TT.ensureUnreliableRecorder().record(wT, yT.ADD) : TT.record(wT, yT.ADD)
      },
      yN = (TT, wT) => TT(wT);

    function rN(TT, wT, NT) {
      const dT = TT.refTarget;
      if (void 0 !== dT[RT]) {
        if (TT.isPatchOnly) return;
        if (Array.isArray(dT.items)) {
          const TT = dT.items;
          for (let dT = 0, yT = TT.length; dT < yT; dT++) void 0 !== TT[dT] && NT(wT, dT)
        } else if (void 0 !== dT.journal)
          for (const [TT, yT] of dT.journal.keyByIndex) dT.$items.has(yT) && NT(wT, TT);
        else if (void 0 !== dT.$items)
          for (const TT of dT.$items.keys()) NT(wT, TT)
      } else {
        const yT = TT.metadata;
        if (!yT) return;
        const rT = yT[lT] ?? -1,
          xT = yT[iT],
          YT = TT.encDescriptor.names;
        for (let TT = 0; TT <= rT; TT++) {
          const yT = YT[TT];
          if (void 0 === yT) continue;
          if (xT && xT.includes(TT)) continue;
          const rT = dT[yT];
          void 0 !== rT && null !== rT && NT(wT, TT)
        }
      }
    }

    function xN(TT, wT, NT, dT) {
      ! function(TT, wT, NT) {
        if (!wT) return;
        const dT = wT[FT],
          yT = !dT._isSchema;
        let rT;
        yT ? (wT = dT.parent, NT = dT.parentIndex, rT = wT?.[FT].metadata) : rT = dT.metadata;
        const xT = (rT?.[ET]?.includes(NT) ? UN : 0) | (rT?.[cT]?.includes(NT) ? lN : 0),
          YT = dT.flags & eN | xT,
          GT = TT.flags;
        TT.flags = GT | YT;
        YT & ~GT & lN && (TT.reset(), TT.unreliableRecorder?.reset());
        const oT = TT.root?.types;
        if (!oT?.hasFilters) return;
        const VT = rT?.[gT]?.includes(NT) ?? !1,
          hT = rT?.[KT]?.includes(NT) ?? !1,
          mT = dT.isFiltered || VT || hT;
        if (TT.isFiltered = mT, hT && !yT) {
          TT.isStreamCollection = !0;
          const wT = lw(TT.ref);
          if (void 0 === wT.priority) {
            const TT = Zw.getStreamPriority(rT, NT);
            void 0 !== TT && (wT.priority = TT)
          }
          TT.root?.registerStream(TT.ref)
        }
        if (mT) {
          const wT = GN(TT);
          TT.isVisibilitySharedWithParent = dT.isFiltered && wT && !hT && (!VT || yT && rT[NT].tag !== Fd)
        }
      }(TT, wT, NT), TT.isFullStateOnly || (TT.has() && TT.root?.enqueueChangeTree(TT), TT.unreliableRecorder?.has() && TT.root?.enqueueUnreliable(TT), TT.has() || TT.unreliableRecorder?.has() || TT.root?.enqueueChangeTree(TT))
    }

    function YN(TT) {
      const wT = TT.pendingFilterRefresh;
      for (let NT = 0; NT < wT.length; NT++) {
        const TT = wT[NT];
        0 !== (TT.flags & gN) && oN(TT)
      }
      wT.length = 0
    }

    function GN(TT) {
      return TT._isSchema || "string" !== typeof TT.refTarget[RT]
    }

    function oN(TT) {
      TT.flags &= ~gN;
      const wT = TT.root;
      if (void 0 === wT || void 0 === TT.parentRef) return;
      const NT = GN(TT);
      let dT = BN(TT, TT.parentRef, TT._parentIndex, NT);
      for (let rT = TT.extraParents; void 0 !== rT && dT !== WN; rT = rT.next) dT |= BN(TT, rT.ref, rT.index, NT);
      if (0 === dT) return;
      TT.isVisibilitySharedWithParent = 0 !== (dT & mN);
      const yT = 0 === (dT & hN);
      yT !== TT.isFiltered && (TT.isFiltered = yT, yT || TT.isFullStateOnly || (TT.forEachLiveWithCtx(TT, dN), TT.has() && wT.enqueueChangeTree(TT), TT.unreliableRecorder?.has() && wT.enqueueUnreliable(TT)), TT.forEachChildWithCtx(TT, FN))
    }
    const VN = 1,
      hN = 2,
      mN = 4,
      WN = VN | hN | mN;

    function BN(TT, wT, NT, dT) {
      const yT = wT[FT];
      if (yT.root !== TT.root || ! function(TT, wT, NT) {
          const dT = wT.refTarget;
          if (wT.isArray) {
            const wT = dT.items,
              yT = wT[NT];
            if (void 0 !== yT && yT[FT] === TT) return !0;
            for (let NT = 0, dT = wT.length; NT < dT; NT++) {
              const dT = wT[NT];
              if (void 0 !== dT && dT[FT] === TT) return !0
            }
            return !1
          }
          const yT = wT.getValue(NT);
          return void 0 !== yT && yT[FT] === TT
        }(TT, yT, NT)) return 0;
      yT.flags & gN && oN(yT);
      let rT = VN;
      if (yT._isSchema) {
        void 0 !== yT.encDescriptor.tags[NT] || yT.isFieldStream(NT) || (yT.isFiltered ? dT && (rT |= mN) : rT |= hN)
      } else if (yT.isFiltered) {
        if (dT && !yT.isStreamCollection) {
          const TT = yT.parent?.[FT];
          (TT?._isSchema ? TT.encDescriptor.tags[yT.parentIndex] : void 0) !== Fd && (rT |= mN)
        }
      } else rT |= hN;
      return rT
    }
    const FN = (TT, wT, NT) => {
      oN(wT)
    };

    function RN(TT, wT, NT, dT) {
      if (TT.addParent(wT, dT), !NT) return;
      const yT = NT.add(TT);
      NT !== TT.root && (TT.root = NT, xN(TT, wT, dT));
      const rT = wT?.[FT];
      if (void 0 !== rT && void 0 !== rT.subscribedViews && void 0 !== wT[RT] && function(TT, wT, NT, dT) {
          const yT = TT.subscribedViews;
          if (void 0 === yT) return;
          const rT = TT.isStreamCollection,
            xT = rT ? TT.ref : void 0,
            YT = rT ? void 0 : NT[FT];
          for (let GT = 0, oT = yT.length; GT < oT; GT++) {
            let TT = yT[GT];
            for (; 0 !== TT;) {
              const NT = TT & -TT;
              TT ^= NT;
              const oT = 32 * GT + (31 - Math.clz32(NT)),
                VT = dT.activeViews.get(oT),
                hT = VT?.deref();
              void 0 !== hT ? rT ? Ew(xT, oT, wT) : void 0 !== YT && hT.markVisible(YT) : yT[GT] &= ~NT
            }
          }
        }(rT, dT, TT.ref, NT), yT) {
        let wT = MN[uN];
        void 0 === wT && (wT = {
          parentRef: void 0,
          root: void 0
        }, MN[uN] = wT), wT.parentRef = TT.ref, wT.root = NT, uN++, AN(TT, wT, fN), uN--
      }
    }

    function SN(TT, wT, NT) {
      TT(wT, NT)
    }

    function AN(TT, wT, NT) {
      const dT = TT.refTarget;
      if (dT[RT]) {
        if ("string" !== typeof dT[RT]) {
          const TT = dT.items;
          if (void 0 !== TT)
            for (let dT = 0, yT = TT.length; dT < yT; dT++) {
              const yT = TT[dT];
              yT && NT(wT, yT[FT], dT)
            } else {
              const TT = dT.$items,
                yT = dT._collectionIndexes;
              for (const dT of TT.keys()) {
                const rT = TT.get(dT);
                rT && NT(wT, rT[FT], yT?.[dT] ?? dT)
              }
            }
        }
      } else {
        const yT = TT.metadata,
          rT = yT?.[bT];
        if (!rT) return;
        const xT = TT.encDescriptor.names;
        for (let TT = 0, YT = rT.length; TT < YT; TT++) {
          const yT = rT[TT],
            YT = dT[xT[yT]];
          YT && NT(wT, YT[FT], yT)
        }
      }
    }

    function DN(TT, wT, NT) {
      wT.root !== TT ? wT.setRoot(TT) : TT.add(wT)
    }
    const MN = [];
    let uN = 0;

    function fN(TT, wT, NT) {
      if (wT.root === TT.root) return TT.root.add(wT), void TT.root.moveNextToParent(wT);
      wT.setParent(TT.parentRef, TT.root, NT)
    }

    function kN(TT, wT, NT) {
      const dT = (3 & NT) << 3;
      return NT < 4 ? TT >>> dT & 255 : wT >>> dT & 255
    }
    const XN = (TT, wT, NT) => TT(wT, NT);
    const UN = 16,
      lN = 32,
      bN = 128,
      gN = 256,
      eN = UN | lN;
    class LN {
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
      set isFiltered(TT) {
        this.flags = TT ? 1 | this.flags : -2 & this.flags
      }
      get isVisibilitySharedWithParent() {
        return 0 !== (2 & this.flags)
      }
      set isVisibilitySharedWithParent(TT) {
        this.flags = TT ? 2 | this.flags : -3 & this.flags
      }
      get isNew() {
        return 0 !== (4 & this.flags)
      }
      set isNew(TT) {
        this.flags = TT ? 4 | this.flags : -5 & this.flags
      }
      get isUnreliable() {
        return 0 !== (8 & this.flags)
      }
      set isUnreliable(TT) {
        this.flags = TT ? 8 | this.flags : -9 & this.flags
      }
      get isPatchOnly() {
        return 0 !== (this.flags & UN)
      }
      set isPatchOnly(TT) {
        this.flags = TT ? this.flags | UN : this.flags & ~UN
      }
      get isFullStateOnly() {
        return 0 !== (this.flags & lN)
      }
      set isFullStateOnly(TT) {
        this.flags = TT ? this.flags | lN : this.flags & ~lN
      }
      get isStreamCollection() {
        return 0 !== (64 & this.flags)
      }
      set isStreamCollection(TT) {
        this.flags = TT ? 64 | this.flags : -65 & this.flags
      }
      get needsRestage() {
        return 0 !== (this.flags & bN)
      }
      set needsRestage(TT) {
        this.flags = TT ? this.flags | bN : -129 & this.flags
      }
      get hasFilteredFields() {
        return this.isFiltered || this.encDescriptor.hasAnyView
      }
      ensureUnreliableRecorder() {
        return void 0 === this.unreliableRecorder && (this.unreliableRecorder = this._isSchema ? new tw(this.metadata?.[lT] ?? 0) : new Qw), this.unreliableRecorder
      }
      isFieldUnreliable(TT) {
        const wT = this.encDescriptor;
        return !!wT.hasAnyUnreliable && (TT < 32 ? 0 !== (wT.unreliableBitmask & 1 << TT) : Zw.hasUnreliableAtIndex(this.metadata, TT))
      }
      isFieldFullStateOnly(TT) {
        if (this.isFullStateOnly) return !0;
        const wT = this.encDescriptor;
        return !!wT.hasAnyFullStateOnly && (TT < 32 ? 0 !== (wT.fullStateOnlyBitmask & 1 << TT) : Zw.hasFullStateOnlyAtIndex(this.metadata, TT))
      }
      isFieldStream(TT) {
        const wT = this.encDescriptor;
        return !!wT.hasAnyStream && (TT < 32 ? 0 !== (wT.streamBitmask & 1 << TT) : Zw.hasStreamAtIndex(this.metadata, TT))
      }
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TT;
        this.ref = TT, this.refTarget = wT;
        const NT = wN(TT);
        this.encDescriptor = NT, this.metadata = NT.metadata;
        const dT = NT.isSchema;
        if (this._isSchema = dT, this.ops = void 0, this.collDirty = void 0, this.collPureOps = void 0, dT) {
          const TT = this.metadata?.[lT] ?? 0;
          TT > 7 && (this.ops = new Uint8Array(TT + 1))
        } else this.collDirty = new Map
      }
      _opAt(TT) {
        const wT = this.ops;
        if (void 0 !== wT) return wT[TT];
        const NT = (3 & TT) << 3;
        return TT < 4 ? this.opsLow >>> NT & 255 : this.opsHigh >>> NT & 255
      }
      _opPut(TT, wT) {
        const NT = this.ops;
        if (void 0 !== NT) return void(NT[TT] = wT);
        const dT = (3 & TT) << 3,
          yT = ~(255 << dT);
        TT < 4 ? this.opsLow = this.opsLow & yT | wT << dT : this.opsHigh = this.opsHigh & yT | wT << dT
      }
      _markDirty(TT) {
        TT < 32 ? this.dirtyLow |= 1 << TT : this.dirtyHigh |= 1 << TT - 32
      }
      record(TT, wT) {
        if (this._isSchema) {
          const NT = this._opAt(TT);
          0 === NT ? this._opPut(TT, wT) : (NT === yT.DELETE || NT === yT.ADD && wT === yT.DELETE_AND_ADD) && this._opPut(TT, yT.DELETE_AND_ADD), this._markDirty(TT)
        } else {
          const NT = this.collDirty,
            dT = NT.get(TT);
          let rT;
          rT = void 0 === dT ? wT : dT === yT.DELETE || dT === yT.ADD && wT === yT.DELETE_AND_ADD ? yT.DELETE_AND_ADD : dT, NT.set(TT, rT)
        }
      }
      recordDelete(TT, wT) {
        this._isSchema ? (this._opPut(TT, wT), this._markDirty(TT)) : this.collDirty.set(TT, wT)
      }
      recordRaw(TT, wT) {
        this._isSchema ? (this._opPut(TT, wT), this._markDirty(TT)) : this.collDirty.set(TT, wT)
      }
      recordPure(TT) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): pure operations are not supported");
        (this.collPureOps ??= []).push([this.collDirty.size, TT])
      }
      operationAt(TT) {
        if (this._isSchema) {
          const wT = this._opAt(TT);
          return 0 === wT ? void 0 : wT
        }
        return this.collDirty.get(TT)
      }
      setOperationAt(TT, wT) {
        if (this._isSchema) this._opPut(TT, wT);
        else {
          const NT = this.collDirty;
          NT.has(TT) && NT.set(TT, wT)
        }
      }
      forEach(TT) {
        this.forEachWithCtx(TT, XN)
      }
      forEachWithCtx(TT, wT) {
        if (this._isSchema) {
          let NT = this.dirtyLow,
            dT = this.dirtyHigh;
          const yT = this.ops;
          if (void 0 !== yT) {
            for (; 0 !== NT;) {
              const dT = NT & -NT,
                rT = 31 - Math.clz32(dT);
              NT ^= dT, wT(TT, rT, yT[rT])
            }
            for (; 0 !== dT;) {
              const NT = dT & -dT,
                rT = 31 - Math.clz32(NT) + 32;
              dT ^= NT, wT(TT, rT, yT[rT])
            }
          } else {
            const dT = this.opsLow,
              yT = this.opsHigh;
            for (; 0 !== NT;) {
              const rT = NT & -NT,
                xT = 31 - Math.clz32(rT);
              NT ^= rT, wT(TT, xT, kN(dT, yT, xT))
            }
          }
          return
        }
        const NT = this.collDirty,
          dT = this.collPureOps;
        if (void 0 !== dT && dT.length > 0) {
          let yT = 0,
            rT = 0;
          for (const [xT, YT] of NT) {
            for (; yT < dT.length && dT[yT][0] <= rT;) {
              const NT = dT[yT++][1];
              wT(TT, -NT, NT)
            }
            wT(TT, xT, YT), rT++
          }
          for (; yT < dT.length;) {
            const NT = dT[yT++][1];
            wT(TT, -NT, NT)
          }
        } else
          for (const [yT, rT] of NT) wT(TT, yT, rT)
      }
      size() {
        return this._isSchema ? Hw(this.dirtyLow) + Hw(this.dirtyHigh) : this.collDirty.size + (this.collPureOps?.length ?? 0)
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
      insertAt(TT, wT) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): insertAt is not supported");
        const NT = this.collDirty,
          dT = new Map,
          rT = !this.paused && !this.isFullStateOnly;
        if (TT > 0)
          for (const [yT, xT] of NT) yT < TT && dT.set(yT, xT);
        if (rT)
          for (let xT = 0; xT < wT; xT++) dT.set(TT + xT, yT.ADD);
        for (const [yT, xT] of NT) yT >= TT && dT.set(yT + wT, xT);
        this.collDirty = dT, rT && this.root?.enqueueChangeTree(this)
      }
      removeAt(TT, wT) {
        if (this._isSchema) throw new Error("ChangeTree (Schema): removeAt is not supported");
        const NT = this.collDirty,
          dT = TT + wT;
        let yT = !1;
        for (const xT of NT.keys())
          if (xT >= dT) {
            yT = !0;
            break
          } if (!yT) {
          for (let wT = TT; wT < dT; wT++) NT.delete(wT);
          return
        }
        const rT = new Map;
        for (const [xT, YT] of NT) xT < TT ? rT.set(xT, YT) : xT >= dT && rT.set(xT - wT, YT);
        this.collDirty = rT
      }
      unshift(TT) {
        this.insertAt(0, TT)
      }
      setRoot(TT) {
        ! function(TT, wT) {
          TT.root = wT;
          const NT = wT.add(TT);
          xN(TT, TT.parent, TT.parentIndex), NT && AN(TT, wT, DN)
        }(this, TT)
      }
      setParent(TT, wT, NT) {
        RN(this, TT, wT, NT)
      }
      forEachChild(TT) {
        AN(this, TT, SN)
      }
      forEachChildWithCtx(TT, wT) {
        AN(this, TT, wT)
      }
      forEachLive(TT) {
        rN(this, TT, yN)
      }
      forEachLiveWithCtx(TT, wT) {
        rN(this, TT, wT)
      }
      operation(TT) {
        this.paused || this.isFullStateOnly || (this.recordPure(TT), this.root?.enqueueChangeTree(this))
      }
      _routeAndRecord(TT, wT, NT) {
        if (!this.paused && !this.isFieldFullStateOnly(TT)) {
          if (this.isFieldUnreliable(TT) && !this.isNew) {
            const dT = this.ensureUnreliableRecorder();
            return NT ? dT.recordRaw(TT, wT) : dT.record(TT, wT), void this.root?.enqueueUnreliable(this)
          }
          NT ? this.recordRaw(TT, wT) : this.record(TT, wT), this.root?.enqueueChangeTree(this)
        }
      }
      change(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yT.ADD;
        this._routeAndRecord(TT, wT, !1)
      }
      indexedOperation(TT, wT) {
        this._routeAndRecord(TT, wT, !0)
      }
      getChange(TT) {
        return this.operationAt(TT)
      }
      pause() {
        this.paused = !0
      }
      resume() {
        this.paused = !1
      }
      untracked(TT) {
        const wT = this.paused;
        this.paused = !0;
        try {
          return TT()
        } finally {
          this.paused = wT
        }
      }
      markDirty(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yT.ADD;
        const NT = this.paused;
        this.paused = !1;
        try {
          this.change(TT, wT)
        } finally {
          this.paused = NT
        }
      }
      getValue(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return this.refTarget[mT](TT, wT)
      }
      delete(TT, wT) {
        if (void 0 === TT) {
          try {
            throw new Error(`@colyseus/schema ${this.ref.constructor.name}: trying to delete non-existing index '${TT}'`)
          } catch (Gy) {
            console.warn(Gy)
          }
          return
        }
        if (this.paused || this.isFieldFullStateOnly(TT)) return this.getValue(TT);
        const NT = this.isFieldUnreliable(TT) && !this.isNew;
        NT ? this.ensureUnreliableRecorder().recordDelete(TT, wT ?? yT.DELETE) : this.recordDelete(TT, wT ?? yT.DELETE);
        const dT = this.getValue(TT);
        return dT && dT[FT] && this.root?.remove(dT[FT]), NT ? this.root?.enqueueUnreliable(this) : this.root?.enqueueChangeTree(this), dT
      }
      endEncode() {
        this.reset(), this.changesNode = void 0, this._isSchema || this.refTarget[AT]?.(), this.isNew = !1
      }
      endEncodeUnreliable() {
        this.unreliableRecorder?.reset(), this.unreliableChangesNode = void 0, this._isSchema || this.refTarget[AT]?.()
      }
      discard() {
        this._isSchema || this.refTarget[AT]?.(), this.reset(), this.unreliableRecorder?.reset()
      }
      discardAll() {
        const TT = TT => {
          if (TT < 0) return;
          const wT = this.getValue(TT);
          wT && wT[FT] && wT[FT].discardAll()
        };
        this.forEach(TT), this.unreliableRecorder?.forEach(TT), this.discard()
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
      addParent(TT, wT) {
        ! function(TT, wT, NT) {
          if (TT.parentRef) {
            if (TT.parentRef[FT] === wT[FT]) return void(TT._parentIndex = NT);
            if (NN(TT, ((TT, NT) => TT[FT] === wT[FT]))) return void(TT._parentIndex = NT)
          }
          void 0 === TT.parentRef ? (TT.parentRef = wT, TT._parentIndex = NT) : (TT.extraParents = {
            ref: TT.parentRef,
            index: TT._parentIndex,
            next: TT.extraParents
          }, TT.parentRef = wT, TT._parentIndex = NT)
        }(this, TT, wT)
      }
      setParentIndex(TT, wT) {
        ! function(TT, wT, NT) {
          if (void 0 !== TT.extraParents)
            if (TT.parentRef[FT] !== wT[FT]) {
              for (let dT = TT.extraParents; void 0 !== dT; dT = dT.next)
                if (dT.ref[FT] === wT[FT]) return void(dT.index = NT)
            } else TT._parentIndex = NT;
          else TT._parentIndex = NT
        }(this, TT, wT)
      }
      removeParent() {
        return function(TT, wT) {
          if (TT.parentRef && TT.parentRef[FT] === wT[FT]) return TT.extraParents ? (TT.parentRef = TT.extraParents.ref, TT._parentIndex = TT.extraParents.index, TT.extraParents = TT.extraParents.next) : (TT.parentRef = void 0, TT._parentIndex = void 0), !0;
          let NT = TT.extraParents,
            dT = null;
          for (; NT;) {
            if (NT.ref[FT] === wT[FT]) return dT ? dT.next = NT.next : TT.extraParents = NT.next, !0;
            dT = NT, NT = NT.next
          }
          return void 0 === TT.parentRef
        }(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.parent)
      }
      findParent(TT) {
        return function(TT, wT) {
          if (void 0 !== TT.parentRef && wT(TT.parentRef, TT._parentIndex)) return {
            ref: TT.parentRef,
            index: TT._parentIndex
          };
          for (let NT = TT.extraParents; void 0 !== NT; NT = NT.next)
            if (wT(NT.ref, NT.index)) return {
              ref: NT.ref,
              index: NT.index
            }
        }(this, TT)
      }
      hasParent(TT) {
        return NN(this, TT)
      }
      indexInParent(TT) {
        return function(TT, wT) {
          if (TT.parentRef && TT.parentRef[FT] === wT[FT]) return TT._parentIndex;
          for (let NT = TT.extraParents; void 0 !== NT; NT = NT.next)
            if (NT.ref[FT] === wT[FT]) return NT.index
        }(this, TT)
      }
      getAllParents() {
        return function(TT) {
          const wT = [];
          TT.parentRef && wT.push({
            ref: TT.parentRef,
            index: TT._parentIndex
          });
          let NT = TT.extraParents;
          for (; NT;) wT.push({
            ref: NT.ref,
            index: NT.index
          }), NT = NT.next;
          return wT
        }(this)
      }
    }
    class EN {
      ref;
      root = void 0;
      parentRef = void 0;
      paused = !1;
      isNew = !1;
      flags = 0;
      constructor(TT) {
        this.ref = TT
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
      untracked(TT) {
        return TT()
      }
      markDirty() {}
      forEachChild(TT) {
        const wT = this.ref;
        if (wT[RT]) {
          if ("string" !== typeof wT[RT])
            for (const [NT, dT] of wT.entries()) dT && TT(dT[FT], wT._collectionIndexes?.[NT] ?? NT);
          return
        }
        const NT = wT.constructor,
          dT = NT?.[Symbol.metadata];
        if (!dT) return;
        const yT = dT[bT] ?? [];
        for (let rT = 0; rT < yT.length; rT++) {
          const NT = yT[rT],
            xT = wT[dT[NT].name];
          xT && TT(xT[FT], NT)
        }
      }
      forEachChildWithCtx(TT, wT) {
        this.forEachChild(((NT, dT) => wT(TT, NT, dT)))
      }
      forEachLive() {}
      forEachLiveWithCtx() {}
      forEach() {}
    }

    function iN(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TT;
      var NT;
      Object.defineProperty(TT, FT, {
        value: (NT = wT, new EN(NT)),
        enumerable: !1,
        writable: !0
      })
    }

    function cN(TT, wT, NT, dT, rT, xT, GT) {
      void 0 !== GT ? GT(wT, dT, xT) : "string" === typeof NT ? ww[NT]?.(wT, dT, xT) : null != NT[Symbol.metadata] ? (ww.number(wT, dT[YT], xT), (rT & yT.ADD) === yT.ADD && TT.tryEncodeTypeId(wT, NT, dT.constructor, xT)) : ww.number(wT, dT[YT], xT)
    }
    const KN = function(TT, wT, NT, dT, rT, xT, YT, GT) {
        if (wT[xT.offset++] = 255 & (dT | rT), rT === yT.DELETE) return;
        const oT = NT.encDescriptor,
          VT = NT.ref,
          hT = VT[uT][dT] ?? VT[oT.names[dT]];
        cN(TT, wT, oT.types[dT], hT, rT, xT, oT.encoders[dT])
      },
      jN = function(TT, wT, NT, dT, rT, xT) {
        if (wT[xT.offset++] = 255 & rT, ww.number(wT, dT, xT), rT === yT.DELETE) return;
        const YT = NT.ref;
        if ((rT & yT.ADD) === yT.ADD) {
          const TT = YT.$indexes.get(dT);
          ww.string(wT, TT, xT)
        }
        cN(TT, wT, YT[RT], YT[mT](dT), rT, xT)
      },
      PN = function(TT, wT, NT, dT, rT, xT) {
        if (wT[xT.offset++] = 255 & rT, ww.number(wT, dT, xT), rT === yT.DELETE) return;
        const YT = NT.ref;
        cN(TT, wT, YT[RT], YT[mT](dT), rT, xT)
      },
      qN = function(TT, wT, NT, dT, rT, xT) {
        const YT = NT.ref;
        (rT & yT.ADD) === yT.ADD && "function" === typeof YT.set ? jN(TT, wT, NT, dT, rT, xT) : PN(TT, wT, NT, dT, rT, xT)
      },
      zN = function(TT, wT, NT, dT, rT, xT, GT, oT) {
        const VT = NT.refTarget,
          hT = VT[RT],
          WT = "string" !== typeof hT;
        let BT;
        if (oT && NT.isFiltered && WT) {
          const TT = VT.tmpItems[dT];
          if (!TT) return;
          if (BT = TT[YT], rT === yT.DELETE) rT = yT.DELETE_BY_REFID;
          else if ((rT & yT.ADD) === yT.ADD) rT = yT.ADD_BY_REFID;
          else if ((rT & yT.MOVE) === yT.MOVE) return
        } else if (rT === yT.DELETE && WT) {
          const TT = VT.tmpItems[dT];
          if (!TT) return;
          BT = TT[YT], rT = yT.DELETE_BY_REFID
        } else BT = dT;
        if (wT[xT.offset++] = 255 & rT, ww.number(wT, BT, xT), rT === yT.DELETE || rT === yT.DELETE_BY_REFID) return;
        cN(TT, wT, hT, VT[mT](dT, GT), rT, xT)
      };

    function sN(TT, wT, NT, dT, rT, xT, GT) {
      const oT = TT.resyncVisited;
      let VT = oT.get(TT.currentRefId);
      if (void 0 === VT && oT.set(TT.currentRefId, VT = new Set), VT.add(dT), void 0 !== rT && NT === yT.ADD && rT !== xT) {
        const NT = rT[YT];
        void 0 !== NT && (TT.root.removeRef(NT), GT?.push({
          ref: wT,
          refId: TT.currentRefId,
          op: yT.DELETE,
          dynamicIndex: dT,
          value: void 0,
          previousValue: rT
        }))
      }
    }

    function aN(TT, wT, NT, dT) {
      const yT = wT[YT];
      if (void 0 === yT || NT.has(yT)) return;
      NT.add(yT);
      const rT = wT.constructor[Symbol.metadata],
        xT = rT?.[bT];
      if (void 0 === xT) return;
      const GT = rT[ET];
      for (let YT = 0; YT < xT.length; YT++) {
        const yT = xT[YT];
        if (void 0 !== GT && GT.includes(yT)) continue;
        const oT = rT[yT],
          VT = wT[oT.name];
        VT && (ed.is(oT.type) ? aN(TT, VT, NT, dT) : pN(TT, VT, NT, dT))
      }
    }

    function pN(TT, wT, NT, dT) {
      const rT = wT[ST] ?? wT,
        xT = rT[YT];
      if (void 0 === xT || NT.has(xT)) return;
      NT.add(xT);
      const GT = TT.resyncVisited.get(xT);
      if (void 0 === GT) return;
      const oT = TT.root;
      rT[BT](GT, ((TT, NT) => {
        dT?.push({
          ref: wT,
          refId: xT,
          op: yT.DELETE,
          dynamicIndex: NT,
          value: void 0,
          previousValue: TT
        });
        const rT = TT?.[YT];
        void 0 !== rT && oT.removeRef(rT)
      }), (wT => {
        ed.isSchema(wT) && aN(TT, wT, NT, dT)
      }))
    }
    const nN = 1,
      vN = 2,
      JN = 3,
      ON = 4,
      CN = 5;

    function ZN(TT, wT, NT, dT, rT, xT, GT, oT, VT) {
      const hT = TT.root;
      let mT;
      if ((wT & yT.DELETE) === yT.DELETE) {
        const TT = rT?.[YT];
        void 0 !== TT && hT.removeRef(TT), wT !== yT.DELETE_AND_ADD && NT[WT](dT), mT = void 0
      }
      if (wT === yT.DELETE);
      else if ("string" === typeof xT) mT = Dw[xT](GT, oT);
      else if (Pw(xT)) mT = function(TT, wT, NT) {
        return zw(TT, (0, Dw[TT.wire])(wT, NT))
      }(xT.quantized, GT, oT);
      else if (ed.is(xT)) {
        const NT = Dw.number(GT, oT);
        if (mT = hT.refs.get(NT), (wT & yT.ADD) === yT.ADD) {
          const dT = TT.getInstanceType(GT, oT, xT);
          mT || (mT = TT.createInstanceOfType(dT)), hT.addRef(NT, mT, mT !== rT || wT === yT.DELETE_AND_ADD && mT === rT)
        }
      } else {
        const NT = (BT = Object.keys(xT)[0], Mw[BT]),
          dT = Dw.number(GT, oT);
        null !== TT.resyncVisited && function(TT, wT) {
          const NT = TT.resyncVisited;
          NT.has(wT) || NT.set(wT, new Set)
        }(TT, dT);
        const WT = hT.refs.has(dT) ? rT || hT.refs.get(dT) : NT.constructor.initializeForDecoder();
        if (mT = WT.clone(!0), mT[RT] = Object.values(xT)[0], rT) {
          let TT = rT[YT];
          if (void 0 !== TT && dT !== TT) {
            (wT & yT.DELETE) !== yT.DELETE && hT.removeRef(TT);
            const NT = rT.entries();
            let dT;
            for (;
              (dT = NT.next()) && !dT.done;) {
              const [wT, NT] = dT.value;
              "object" === typeof NT && (TT = NT[YT]), VT?.push({
                ref: rT,
                refId: TT,
                op: yT.DELETE,
                field: wT,
                value: void 0,
                previousValue: NT
              })
            }
          }
        }
        hT.addRef(dT, mT, WT !== rT || wT === yT.DELETE_AND_ADD && WT === rT)
      }
      var BT;
      return mT
    }
    const IN = function(TT, wT, NT, dT, yT) {
        const rT = wT[NT.offset++],
          xT = dT.constructor[Symbol.metadata],
          YT = rT >> 6 << 6,
          GT = rT % (YT || 255),
          oT = xT[GT];
        if (void 0 === oT) return console.warn("@colyseus/schema: field not defined at", {
          index: GT,
          ref: dT.constructor.name,
          metadata: xT
        }), -1;
        const VT = !0 === oT.deprecated,
          hT = VT ? void 0 : dT[mT](GT),
          WT = ZN(TT, YT, dT, GT, hT, oT.type, wT, NT, yT);
        VT || (null !== WT && void 0 !== WT && (dT[oT.name] = WT), hT !== WT && yT?.push({
          ref: dT,
          refId: TT.currentRefId,
          op: YT,
          field: oT.name,
          value: WT,
          previousValue: hT
        }))
      },
      tN = function(TT, wT, NT, dT, rT) {
        const xT = dT[ST] ?? dT,
          YT = wT[NT.offset++];
        if (YT === yT.CLEAR) return TT.removeChildRefs(xT, rT), void xT.clear();
        const GT = Dw.number(wT, NT),
          oT = xT[RT],
          VT = xT.constructor.COLLECTION_KIND;
        let hT;
        (YT & yT.ADD) === yT.ADD ? VT === nN ? (hT = Dw.string(wT, NT), xT.setIndex(GT, hT)) : hT = GT : hT = xT.getIndex(GT);
        const WT = xT[mT](GT),
          BT = ZN(TT, YT, dT, GT, WT, oT, wT, NT, rT);
        if (null !== TT.resyncVisited && sN(TT, dT, YT, hT, WT, BT, rT), null !== BT && void 0 !== BT) switch (VT) {
          case nN:
            xT.$items.set(hT, BT);
            break;
          case vN:
            xT.$setAt(GT, BT, null !== TT.resyncVisited && YT === yT.ADD ? yT.REPLACE : YT);
            break;
          case JN:
          case ON:
          case CN:
            xT.$items.has(GT) || (xT.$items.set(GT, BT), "number" === typeof xT.$refId && GT >= xT.$refId && (xT.$refId = GT + 1));
            break;
          default:
            console.warn(`@colyseus/schema: missing COLLECTION_KIND on ${xT.constructor?.name} \u2014 item at index ${GT} was not stored.`)
        }
        WT !== BT && rT?.push({
          ref: dT,
          refId: TT.currentRefId,
          op: YT,
          dynamicIndex: hT,
          value: BT,
          previousValue: WT
        })
      },
      QN = function(TT, wT, NT, dT, rT) {
        const xT = dT[ST] ?? dT;
        let YT, GT = wT[NT.offset++];
        if (GT === yT.CLEAR) return TT.removeChildRefs(xT, rT), void xT.clear();
        if (GT === yT.REVERSE) return void xT.items.reverse();
        if (GT === yT.DELETE_BY_REFID) {
          const GT = Dw.number(wT, NT),
            oT = TT.root.refs.get(GT);
          if (void 0 === oT) return;
          if (TT.root.removeRef(GT), YT = xT.findIndex((TT => TT === oT)), -1 === YT) return;
          return xT[WT](YT), void rT?.push({
            ref: dT,
            refId: TT.currentRefId,
            op: yT.DELETE,
            dynamicIndex: YT,
            value: void 0,
            previousValue: oT
          })
        }
        if (GT === yT.ADD_BY_REFID) {
          const dT = Dw.number(wT, NT),
            yT = TT.root.refs.get(dT);
          yT && (YT = xT.findIndex((TT => TT === yT))), -1 !== YT && void 0 !== YT || (YT = xT.length)
        } else YT = Dw.number(wT, NT);
        const oT = xT[RT];
        let VT = YT;
        const hT = xT.items[YT],
          mT = ZN(TT, GT, dT, YT, hT, oT, wT, NT, rT);
        null !== TT.resyncVisited && sN(TT, dT, GT, YT, hT, mT, rT), null !== mT && void 0 !== mT && mT !== hT && xT.$setAt(YT, mT, null !== TT.resyncVisited && GT === yT.ADD ? yT.REPLACE : GT), hT !== mT && rT?.push({
          ref: dT,
          refId: TT.currentRefId,
          op: GT,
          dynamicIndex: VT,
          value: mT,
          previousValue: hT
        })
      };
    class HN extends Error {}

    function Td(TT, wT, NT, dT) {
      if (!(TT instanceof wT)) throw new HN(`a '${wT.name}' was expected, but '${TT&&TT.constructor.name}' was provided in ${NT.constructor.name}#${dT}`)
    }
    const wd = (TT, wT) => {
        const NT = TT.toString(),
          dT = wT.toString();
        return NT < dT ? -1 : NT > dT ? 1 : 0
      },
      Nd = {
        get: (TT, wT) => "symbol" === typeof wT || isNaN(wT) ? Reflect.get(TT, wT) : TT.items[wT],
        set: (TT, wT, NT) => {
          if ("symbol" !== typeof wT && !isNaN(wT)) {
            if (void 0 === NT || null === NT) TT.$deleteAt(wT);
            else {
              let dT;
              if (NT[FT]) {
                Td(NT, TT[RT], TT, wT);
                const rT = TT.items[wT];
                TT.isMovingItems ? (dT = TT.$wireIndex(Number(wT)), void 0 !== rT ? NT[FT].isNew ? TT[FT].indexedOperation(dT, yT.MOVE_AND_ADD) : (TT[FT].getChange(dT) & yT.DELETE) === yT.DELETE ? TT[FT].indexedOperation(dT, yT.DELETE_AND_MOVE) : TT[FT].indexedOperation(dT, yT.MOVE) : NT[FT].isNew && TT[FT].indexedOperation(dT, yT.ADD), NT[FT].setParent(TT, TT[FT].root, dT)) : dT = TT.$changeAt(Number(wT), NT), void 0 !== rT && rT[FT].root?.remove(rT[FT])
              } else dT = TT.$changeAt(Number(wT), NT);
              TT.items[wT] = NT, void 0 !== dT && (TT.tmpItems[dT] = NT)
            }
            return !0
          }
          return Reflect.set(TT, wT, NT)
        },
        deleteProperty: (TT, wT) => ("number" === typeof wT ? TT.$deleteAt(wT) : delete TT[wT], !0),
        has: (TT, wT) => "symbol" === typeof wT || isNaN(Number(wT)) ? Reflect.has(TT, wT) : Reflect.has(TT.items, wT)
      };
    class dd {
      [FT];
      [YT];
      [ST];
      [RT];
      items = [];
      tmpItems = [];
      deletedIndexes = [];
      isMovingItems = !1;
      _needsCompaction = !1;
      static[oT] = zN;
      static[VT] = QN;
      static COLLECTION_KIND = vN;
      static[hT](TT, wT, NT) {
        if (!NT) return !0;
        const dT = TT[ST] ?? TT;
        return "string" === typeof dT[RT] || NT.isChangeTreeVisible(dT.tmpItems[wT]?.[FT])
      }
      static is(TT) {
        return Array.isArray(TT) || void 0 !== TT.array
      }
      static from(TT) {
        return new dd(...Array.from(TT))
      }
      constructor() {
        this[RT] = void 0, this[ST] = this;
        const TT = new Proxy(this, Nd);
        return Object.defineProperty(this, FT, {
          value: new LN(TT, this),
          enumerable: !1,
          writable: !0
        }), arguments.length > 0 && this.push(...arguments), TT
      }
      static initializeForDecoder() {
        const TT = Object.create(dd.prototype);
        TT.items = [], TT.isMovingItems = !1, TT._needsCompaction = !1, TT[RT] = void 0, TT[ST] = TT;
        const wT = new Proxy(TT, Nd);
        return iN(TT, wT), wT
      }
      set length(TT) {
        0 === TT ? this.clear() : TT < this.items.length ? this.splice(TT, this.length - TT) : console.warn("ArraySchema: can't set .length to a higher value than its length.")
      }
      get length() {
        return this.items.length
      }
      pauseTracking() {
        this[FT].pause()
      }
      resumeTracking() {
        this[FT].resume()
      }
      untracked(TT) {
        return this[FT].untracked(TT)
      }
      get isTrackingPaused() {
        return this[FT].paused
      }
      push() {
        const TT = this[ST],
          wT = TT.items,
          NT = TT.tmpItems,
          dT = TT[FT],
          rT = TT[RT];
        let xT = NT.length;
        for (let YT = 0, GT = arguments.length; YT < GT; YT++, xT++) {
          const GT = YT < 0 || arguments.length <= YT ? void 0 : arguments[YT];
          if (void 0 === GT || null === GT) return;
          "object" === typeof GT && rT && Td(GT, rT, TT, YT), dT.indexedOperation(xT, yT.ADD), wT.push(GT), NT.push(GT), GT[FT]?.setParent(this, dT.root, xT)
        }
        return xT
      }
      pop() {
        const TT = this[ST],
          wT = TT.tmpItems,
          NT = TT.deletedIndexes;
        let dT = -1;
        for (let rT = wT.length - 1; rT >= 0; rT--)
          if (!0 !== NT[rT]) {
            dT = rT;
            break
          } if (dT < 0) return;
        const yT = TT.$isUnsentAdd(dT);
        return TT[FT].delete(dT), yT ? TT.$cancelAdd(dT) : NT[dT] = !0, TT.items.pop()
      }
      at(TT) {
        return TT < 0 && (TT += this.length), this.items[TT]
      }
      $wireIndex(TT) {
        const wT = this.deletedIndexes;
        if (0 === wT.length) return TT;
        const NT = this.tmpItems;
        let dT = 0;
        for (let yT = 0; yT < NT.length; yT++)
          if (!0 !== wT[yT]) {
            if (dT === TT) return yT;
            dT++
          } return NT.length + (TT - dT)
      }
      $isUnsentAdd(TT) {
        const wT = this[FT];
        return 0 === (576 & wT.flags) && !wT.paused && "string" !== typeof this[RT] && wT.operationAt(TT) === yT.ADD
      }
      $cancelAdd(TT) {
        let wT = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        const NT = this[FT],
          dT = this.tmpItems[TT];
        this.tmpItems.splice(TT, 1), this.deletedIndexes.length > 0 && this.deletedIndexes.splice(TT, 1), NT.removeAt(TT, 1);
        const yT = dT?.[FT];
        void 0 !== yT && void 0 === yT.root && yT.removeParent(this), wT && this.$reindexChildren(TT)
      }
      $reindexChildren(TT, wT) {
        if (!this[FT].hasFilteredFields) return;
        if ("string" === typeof this[RT]) return;
        const NT = this.tmpItems,
          dT = NT.length;
        if (void 0 !== wT)
          for (; TT < dT && NT[TT] === wT[TT];) TT++;
        for (let yT = TT; yT < dT; yT++) NT[yT]?.[FT]?.setParentIndex(this, yT)
      }
      $changeAt(TT, wT) {
        if (void 0 === wT || null === wT) return void console.error("ArraySchema items cannot be null nor undefined; Use `splice(index, 1)` instead.");
        if (this.items[TT] === wT) return;
        const NT = void 0 !== this.items[TT] ? "object" === typeof wT ? yT.DELETE_AND_ADD : yT.REPLACE : yT.ADD,
          dT = this.$wireIndex(TT),
          rT = this[FT];
        return rT.change(dT, NT), wT[FT]?.setParent(this, rT.root, dT), dT
      }
      $deleteAt(TT, wT) {
        this[FT].delete(this.$wireIndex(TT), wT)
      }
      $setAt(TT, wT, NT) {
        NT === yT.ADD && void 0 !== this.items[TT] ? this.items.splice(TT, 0, wT) : NT === yT.DELETE_AND_MOVE ? (this.items.splice(TT, 1), this.items[TT] = wT) : (TT > this.items.length && (this._needsCompaction = !0), this.items[TT] = wT)
      }
      clear() {
        const TT = this[ST];
        if (0 === TT.items.length) return;
        const wT = TT[FT];
        wT.forEachChild(((TT, NT) => {
          wT.root?.remove(TT)
        })), wT.discard(), wT.operation(yT.CLEAR), TT.items.length = 0, TT.tmpItems.length = 0
      } [DT]() {
        const TT = this[ST] ?? this,
          wT = TT[FT];
        if (wT.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed ArraySchema (pooling not supported).");
        const NT = TT.items;
        for (let dT = 0; dT < NT.length; dT++) NT[dT]?.[DT]?.();
        TT.items.length = 0, TT.tmpItems.length = 0, TT.deletedIndexes.length = 0, wT.recycle(), TT[YT] = void 0
      }
      concat() {
        return new dd(...this.items.concat(...arguments))
      }
      join(TT) {
        return this.items.join(TT)
      }
      reverse() {
        const TT = this[ST],
          wT = TT[FT];
        if (wT.has() || TT.deletedIndexes.length > 0) {
          const wT = TT.items.slice().reverse();
          return this.clear(), this.push(...wT), this
        }
        return wT.operation(yT.REVERSE), TT.items.reverse(), TT.tmpItems.reverse(), TT.$reindexChildren(0), this
      }
      shift() {
        const TT = this[ST],
          wT = TT.items;
        if (0 === wT.length) return;
        const NT = TT[FT],
          dT = TT.deletedIndexes;
        let rT = 0;
        for (; !0 === dT[rT];) rT++;
        const xT = TT.$isUnsentAdd(rT);
        return NT.delete(rT, yT.DELETE), xT ? TT.$cancelAdd(rT) : dT[rT] = !0, wT.shift()
      }
      slice(TT, wT) {
        const NT = new dd;
        return NT.push(...this.items.slice(TT, wT)), NT
      }
      sort() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wd;
        const wT = this[ST];
        wT.isMovingItems = !0;
        const NT = wT[FT];
        return wT.items.sort(TT).forEach(((TT, wT) => NT.change(wT, yT.REPLACE))), wT.tmpItems.sort(TT), wT.$reindexChildren(0), wT.isMovingItems = !1, this
      }
      splice(TT, wT) {
        const NT = this[ST],
          dT = NT[FT],
          rT = NT.items,
          xT = NT.tmpItems,
          YT = NT.deletedIndexes,
          GT = rT.length,
          oT = xT.length;
        for (var VT = arguments.length, hT = new Array(VT > 2 ? VT - 2 : 0), mT = 2; mT < VT; mT++) hT[mT - 2] = arguments[mT];
        const WT = hT.length,
          BT = [];
        for (let yT = 0; yT < oT; yT++) !0 !== YT[yT] && BT.push(yT);
        let RT;
        if (GT > TT) {
          void 0 === wT && (wT = GT - TT);
          for (let rT = TT; rT < TT + wT; rT++) {
            const TT = BT[rT],
              wT = NT.$isUnsentAdd(TT);
            dT.delete(TT, yT.DELETE), wT ? (RT ??= []).push(TT) : YT[TT] = !0
          }
        } else wT = 0;
        if (WT > 0) {
          const rT = BT[TT] ?? GT,
            oT = Math.min(WT, wT);
          for (let TT = 0; TT < oT; TT++) {
            const wT = rT + TT;
            let NT;
            const GT = void 0 !== RT ? RT.indexOf(wT) : -1; - 1 !== GT ? (RT.splice(GT, 1), NT = yT.ADD) : NT = YT[wT] ? yT.DELETE_AND_ADD : yT.ADD, dT.indexedOperation(wT, NT), xT[wT] = hT[TT], YT[wT] = !1, hT[TT][FT]?.setParent(this, dT.root, wT)
          }
          const VT = WT - oT;
          if (VT > 0) {
            const TT = rT + oT;
            dT.insertAt(TT, VT);
            for (let wT = 0; wT < VT; wT++) hT[oT + wT][FT]?.setParent(this, dT.root, TT + wT);
            YT.length > 0 && YT.splice(TT, 0, ...new Array(VT).fill(!1)), xT.splice(TT, 0, ...hT.slice(oT)), NT.$reindexChildren(TT + VT)
          }
        }
        if (void 0 !== RT && RT.length > 0) {
          for (let TT = RT.length - 1; TT >= 0; TT--) NT.$cancelAdd(RT[TT], !1);
          NT.$reindexChildren(RT[0])
        }
        return dT.root?.enqueueChangeTree(dT), rT.splice(TT, wT, ...hT)
      }
      unshift() {
        const TT = this[ST],
          wT = TT[FT];
        wT.unshift(arguments.length);
        for (let dT = 0; dT < arguments.length; dT++)(dT < 0 || arguments.length <= dT ? void 0 : arguments[dT])?.[FT]?.setParent(this, wT.root, dT);
        const NT = TT.deletedIndexes;
        return NT.length > 0 && NT.unshift(...new Array(arguments.length).fill(!1)), TT.tmpItems.unshift(...arguments), TT.$reindexChildren(arguments.length), TT.items.unshift(...arguments)
      }
      indexOf(TT, wT) {
        return this.items.indexOf(TT, wT)
      }
      lastIndexOf(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length - 1;
        return this.items.lastIndexOf(TT, wT)
      }
      every(TT, wT) {
        return this.items.every(TT, wT)
      }
      some(TT, wT) {
        return this.items.some(TT, wT)
      }
      forEach(TT, wT) {
        return this.items.forEach(TT, wT)
      }
      map(TT, wT) {
        return this.items.map(TT, wT)
      }
      filter(TT, wT) {
        return this.items.filter(TT, wT)
      }
      reduce(TT, wT) {
        return this.items.reduce.apply(this.items, arguments)
      }
      reduceRight(TT, wT) {
        return this.items.reduceRight.apply(this.items, arguments)
      }
      find(TT, wT) {
        return this.items.find(TT, wT)
      }
      findIndex(TT, wT) {
        return this.items.findIndex(TT, wT)
      }
      fill(TT, wT, NT) {
        throw new Error("ArraySchema#fill() not implemented")
      }
      copyWithin(TT, wT, NT) {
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
        return dd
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
      includes(TT, wT) {
        return this.items.includes(TT, wT)
      }
      flatMap(TT, wT) {
        throw new Error("ArraySchema#flatMap() is not supported.")
      }
      flat(TT) {
        throw new Error("ArraySchema#flat() is not supported.")
      }
      findLast() {
        return this.items.findLast.apply(this.items, arguments)
      }
      findLastIndex() {
        for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
        return this.items.findLastIndex.apply(this.items, arguments)
      }
      with(TT, wT) {
        const NT = this.items.slice();
        return TT < 0 && (TT += this.length), NT[TT] = wT, new dd(...NT)
      }
      toReversed() {
        return this.items.slice().reverse()
      }
      toSorted(TT) {
        return this.items.slice().sort(TT)
      }
      toSpliced(TT, wT) {
        for (var NT = arguments.length, dT = new Array(NT > 2 ? NT - 2 : 0), yT = 2; yT < NT; yT++) dT[yT - 2] = arguments[yT];
        const rT = this.items.slice();
        return rT.splice.apply(rT, arguments), rT
      }
      shuffle() {
        return this.move((TT => {
          let wT = this.items.length;
          for (; 0 != wT;) {
            let TT = Math.floor(Math.random() * wT);
            wT--, [this[wT], this[TT]] = [this[TT], this[wT]]
          }
        }))
      }
      move(TT) {
        return this.isMovingItems = !0, TT(this), this.isMovingItems = !1, this
      } [mT](TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const NT = this[ST] ?? this;
        return wT || NT.deletedIndexes[TT] ? NT.items[TT] : NT.tmpItems[TT] || NT.items[TT]
      } [WT](TT) {
        const wT = this[ST] ?? this;
        wT.items[TT] = void 0, wT._needsCompaction = !0
      } [AT]() {
        const TT = this.tmpItems;
        this.tmpItems = this.items.slice(), this.deletedIndexes.length > 0 && (this.$reindexChildren(0, TT), this.deletedIndexes.length = 0)
      } [MT]() {
        const TT = this[ST] ?? this;
        TT._needsCompaction && (TT._needsCompaction = !1, TT.items = TT.items.filter((TT => void 0 !== TT)))
      } [BT](TT, wT, NT) {
        const dT = this[ST] ?? this,
          yT = dT.items;
        let rT = !1;
        for (let xT = 0; xT < yT.length; xT++) {
          const YT = yT[xT];
          TT.has(xT) ? NT(YT) : (rT = !0, wT(YT, xT), dT[WT](xT))
        }
        rT && dT[MT]()
      }
      toArray() {
        return this.items.slice(0)
      }
      toJSON() {
        return this.toArray().map((TT => "function" === typeof TT.toJSON ? TT.toJSON() : TT))
      }
      clone(TT) {
        let wT;
        return TT ? (wT = new dd, wT.push(...this.items)) : wT = new dd(...this.map((TT => TT[FT] ? TT.clone() : TT))), wT
      }
    }
    fw("array", {
      constructor: dd
    });
    class yd {
      keyByIndex = new Map;
      indexByKey = Object.create(null);
      nextIndex = 0;
      snapshots;
      indexOf(TT) {
        const wT = this.indexByKey[TT];
        return void 0 === wT ? void 0 : wT
      }
      assign(TT) {
        const wT = this.nextIndex++;
        return this.indexByKey[TT] = wT, this.keyByIndex.set(wT, TT), wT
      }
      snapshot(TT, wT) {
        (this.snapshots ??= new Map).set(TT, wT)
      }
      forgetSnapshot(TT) {
        this.snapshots?.delete(TT)
      }
      snapshotAt(TT) {
        return this.snapshots?.get(TT)
      }
      setIndex(TT, wT) {
        this.keyByIndex.set(TT, wT), this.indexByKey[wT] = TT
      }
      keyOf(TT) {
        return this.keyByIndex.get(TT)
      }
      cleanupAfterEncode() {
        if (void 0 !== this.snapshots) {
          for (const [TT] of this.snapshots) {
            const wT = this.keyByIndex.get(TT);
            void 0 !== wT && (delete this.indexByKey[wT], this.keyByIndex.delete(TT))
          }
          this.snapshots.clear()
        }
      }
      reset() {
        this.indexByKey = Object.create(null), this.keyByIndex.clear(), this.snapshots?.clear(), this.nextIndex = 0
      }
    }
    class rd {
      [FT];
      [YT];
      childType;
      [RT];
      $items = new Map;
      journal = new yd;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(TT) {
        (this._stream ??= Uw()).maxPerTick = TT
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(TT) {
        (this._stream ??= Uw()).priority = TT
      }
      get $indexes() {
        return this.journal.keyByIndex
      }
      get _collectionIndexes() {
        return this.journal.indexByKey
      }
      static[oT] = jN;
      static[VT] = tN;
      static COLLECTION_KIND = nN;
      static[hT](TT, wT, NT) {
        if (!NT || "string" === typeof TT[RT]) return !0;
        const dT = TT[mT](wT) ?? TT.journal.snapshotAt(wT);
        return NT.isChangeTreeVisible(dT[FT])
      }
      static is(TT) {
        return void 0 !== TT.map
      }
      constructor(TT) {
        if (Object.defineProperty(this, FT, {
            value: new LN(this),
            enumerable: !1,
            writable: !0
          }), this[RT] = void 0, TT)
          if (TT instanceof Map || TT instanceof rd) TT.forEach(((TT, wT) => this.set(wT, TT)));
          else
            for (const wT in TT) this.set(wT, TT[wT])
      }
      static initializeForDecoder() {
        const TT = Object.create(rd.prototype);
        return TT.$items = new Map, TT.journal = new yd, TT[RT] = void 0, iN(TT), TT
      } [Symbol.iterator]() {
        return this.$items[Symbol.iterator]()
      }
      get[Symbol.toStringTag]() {
        return this.$items[Symbol.toStringTag]
      }
      static get[Symbol.species]() {
        return rd
      }
      set(TT, wT) {
        if (void 0 === wT || null === wT) throw new Error(`MapSchema#set('${TT}', ${wT}): trying to set ${wT} value on '${TT}'.`);
        "object" === typeof wT && this[RT] && Td(wT, this[RT], this, TT), TT = TT.toString();
        const NT = this[FT],
          dT = void 0 !== wT[FT],
          rT = this.journal;
        let xT, YT = rT.indexOf(TT);
        if (void 0 !== YT) {
          xT = yT.REPLACE;
          const NT = this.$items.get(TT);
          if (NT === wT) return;
          dT && (xT = yT.DELETE_AND_ADD, void 0 !== NT && NT[FT].root?.remove(NT[FT])), void 0 !== rT.snapshotAt(YT) && rT.forgetSnapshot(YT)
        } else YT = rT.assign(TT), xT = yT.ADD;
        return this.$items.set(TT, wT), xT === yT.ADD && NT.isStreamCollection ? void 0 !== NT.root && bw(this, NT.root, YT) : NT.change(YT, xT), dT && wT[FT].setParent(this, NT.root, YT), this
      }
      get(TT) {
        return this.$items.get(TT)
      }
      getOrInsert(TT, wT) {
        return this.$items.has(TT) ? this.$items.get(TT) : (this.set(TT, wT), wT)
      }
      getOrInsertComputed(TT, wT) {
        if (this.$items.has(TT)) return this.$items.get(TT);
        const NT = wT(TT);
        return this.set(TT, NT), NT
      }
      delete(TT) {
        if (!this.$items.has(TT)) return !1;
        const wT = this.journal.indexOf(TT),
          NT = this.$items.get(TT),
          dT = this[FT];
        if (dT.isStreamCollection) {
          const yT = dT.root;
          let rT = !1;
          return void 0 !== yT && (rT = gw(this, yT, this[YT], wT)), void 0 !== NT?.[FT] && yT?.remove(NT[FT]), this.$items.delete(TT), rT || this.journal.snapshot(wT, NT), !0
        }
        return this.journal.snapshot(wT, NT), dT.delete(wT), this.$items.delete(TT)
      }
      clear() {
        const TT = this[FT];
        TT.discard(), TT.forEachChild(((wT, NT) => {
          TT.root?.remove(wT)
        })), this.journal.reset(), this.$items.clear(), TT.operation(yT.CLEAR)
      } [DT]() {
        const TT = this[FT];
        if (TT.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed MapSchema (pooling not supported).");
        this.$items.forEach((TT => TT?.[DT]?.())), this.$items.clear(), this.journal.reset(), TT.recycle(), this[YT] = void 0
      }
      has(TT) {
        return this.$items.has(TT)
      }
      forEach(TT) {
        this.$items.forEach(TT)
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
        this[FT].pause()
      }
      resumeTracking() {
        this[FT].resume()
      }
      untracked(TT) {
        return this[FT].untracked(TT)
      }
      get isTrackingPaused() {
        return this[FT].paused
      }
      setIndex(TT, wT) {
        this.journal.setIndex(TT, wT)
      }
      getIndex(TT) {
        return this.journal.keyOf(TT)
      } [mT](TT) {
        const wT = this.journal.keyOf(TT);
        return void 0 !== wT ? this.$items.get(wT) : void 0
      } [WT](TT) {
        const wT = this.journal.keyOf(TT);
        void 0 !== wT && (this.$items.delete(wT), this.journal.keyByIndex.delete(TT))
      } [BT](TT, wT, NT) {
        let dT = null;
        if (this.$items.forEach(((yT, rT) => {
            TT.has(rT) ? NT(yT) : ((dT ??= new Set).add(rT), wT(yT, rT))
          })), null !== dT) {
          dT.forEach((TT => {
            this.$items.delete(TT), delete this.journal.indexByKey[TT]
          }));
          const TT = [];
          this.journal.keyByIndex.forEach(((wT, NT) => {
            dT.has(wT) && TT.push(NT)
          }));
          for (let wT = 0; wT < TT.length; wT++) this.journal.keyByIndex.delete(TT[wT])
        }
      } [AT]() {
        this.journal.cleanupAfterEncode()
      }
      _dropView(TT) {
        iw(this, TT)
      }
      _unregister() {}
      toJSON() {
        return Object.fromEntries(Array.from(this, (TT => {
          let [wT, NT] = TT;
          return [wT, "function" === typeof NT.toJSON ? NT.toJSON() : NT]
        })))
      }
      clone(TT) {
        let wT;
        return TT ? wT = Object.assign(new rd, this) : (wT = new rd, this.forEach(((TT, NT) => {
          TT[FT] ? wT.set(NT, TT.clone()) : wT.set(NT, TT)
        }))), wT
      }
    }
    fw("map", {
      constructor: rd
    });
    class xd {
      [FT];
      [YT];
      [RT];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(TT) {
        (this._stream ??= Uw()).maxPerTick = TT
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(TT) {
        (this._stream ??= Uw()).priority = TT
      }
      static[oT] = PN;
      static[VT] = tN;
      static COLLECTION_KIND = ON;
      static[hT](TT, wT, NT) {
        return !NT || "string" === typeof TT[RT] || NT.isChangeTreeVisible((TT[mT](wT) ?? TT.deletedItems[wT])[FT])
      }
      static is(TT) {
        return void 0 !== TT.collection
      }
      constructor(TT) {
        Object.defineProperty(this, FT, {
          value: new LN(this),
          enumerable: !1,
          writable: !0
        }), this[RT] = void 0, TT && TT.forEach((TT => this.add(TT)))
      }
      static initializeForDecoder() {
        const TT = Object.create(xd.prototype);
        return TT.$items = new Map, TT.deletedItems = {}, TT.$refId = 0, TT[RT] = void 0, iN(TT), TT
      }
      add(TT) {
        const wT = this.$refId++,
          NT = this[FT];
        return this.$items.set(wT, TT), NT.isStreamCollection ? void 0 !== NT.root && bw(this, NT.root, wT) : NT.change(wT), void 0 !== TT[FT] && TT[FT].setParent(this, NT.root, wT), wT
      }
      at(TT) {
        const wT = Array.from(this.$items.keys())[TT];
        return this.$items.get(wT)
      }
      entries() {
        return this.$items.entries()
      }
      delete(TT) {
        const wT = this.$items.entries();
        let NT, dT;
        for (;
          (dT = wT.next()) && !dT.done;)
          if (TT === dT.value[1]) {
            NT = dT.value[0];
            break
          } if (void 0 === NT) return !1;
        const yT = this[FT];
        if (yT.isStreamCollection) {
          const TT = yT.root,
            wT = this.$items.get(NT);
          return void 0 !== TT && gw(this, TT, this[YT], NT), void 0 !== wT?.[FT] && TT?.remove(wT[FT]), this.deletedItems[NT] = wT, this.$items.delete(NT)
        }
        return this.deletedItems[NT] = yT.delete(NT), this.$items.delete(NT)
      }
      clear() {
        const TT = this[FT];
        TT.discard(), TT.forEachChild(((wT, NT) => {
          TT.root?.remove(wT)
        })), this.$items.clear(), TT.operation(yT.CLEAR)
      } [DT]() {
        const TT = this[FT];
        if (TT.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed CollectionSchema (pooling not supported).");
        this.$items.forEach((TT => TT?.[DT]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, TT.recycle(), this[YT] = void 0
      }
      has(TT) {
        return Array.from(this.$items.values()).some((wT => wT === TT))
      }
      forEach(TT) {
        this.$items.forEach(((wT, NT, dT) => TT(wT, NT, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[FT].pause()
      }
      resumeTracking() {
        this[FT].resume()
      }
      untracked(TT) {
        return this[FT].untracked(TT)
      }
      get isTrackingPaused() {
        return this[FT].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(TT, wT) {}
      getIndex(TT) {
        return TT
      } [mT](TT) {
        return this.$items.get(TT)
      } [WT](TT) {
        this.$items.delete(TT)
      } [BT](TT, wT, NT) {
        let dT = null;
        if (this.$items.forEach(((yT, rT) => {
            TT.has(rT) ? NT(yT) : ((dT ??= []).push(rT), wT(yT, rT))
          })), null !== dT)
          for (let yT = 0; yT < dT.length; yT++) this[WT](dT[yT])
      } [AT]() {
        for (const TT in this.deletedItems) delete this.deletedItems[TT]
      }
      _dropView(TT) {
        iw(this, TT)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const TT = [];
        return this.forEach(((wT, NT) => {
          TT.push("function" === typeof wT.toJSON ? wT.toJSON() : wT)
        })), TT
      }
      clone(TT) {
        let wT;
        return TT ? wT = Object.assign(new xd, this) : (wT = new xd, this.forEach((TT => {
          TT[FT] ? wT.add(TT.clone()) : wT.add(TT)
        }))), wT
      }
    }
    fw("collection", {
      constructor: xd
    });
    class Yd {
      [FT];
      [YT];
      [RT];
      $items = new Map;
      deletedItems = {};
      $refId = 0;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(TT) {
        (this._stream ??= Uw()).maxPerTick = TT
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(TT) {
        (this._stream ??= Uw()).priority = TT
      }
      static[oT] = PN;
      static[VT] = tN;
      static COLLECTION_KIND = JN;
      static[hT](TT, wT, NT) {
        return !NT || "string" === typeof TT[RT] || NT.isVisible((TT[mT](wT) ?? TT.deletedItems[wT])[FT])
      }
      static is(TT) {
        return void 0 !== TT.set
      }
      constructor(TT) {
        Object.defineProperty(this, FT, {
          value: new LN(this),
          enumerable: !1,
          writable: !0
        }), this[RT] = void 0, TT && TT.forEach((TT => this.add(TT)))
      }
      static initializeForDecoder() {
        const TT = Object.create(Yd.prototype);
        return TT.$items = new Map, TT.deletedItems = {}, TT.$refId = 0, TT[RT] = void 0, iN(TT), TT
      }
      add(TT) {
        if (this.has(TT)) return !1;
        const wT = this.$refId++,
          NT = this[FT];
        return this.$items.set(wT, TT), NT.isStreamCollection ? void 0 !== NT.root && bw(this, NT.root, wT) : NT.change(wT, yT.ADD), void 0 !== TT[FT] && TT[FT].setParent(this, NT.root, wT), wT
      }
      entries() {
        return this.$items.entries()
      }
      delete(TT) {
        const wT = this.$items.entries();
        let NT, dT;
        for (;
          (dT = wT.next()) && !dT.done;)
          if (TT === dT.value[1]) {
            NT = dT.value[0];
            break
          } if (void 0 === NT) return !1;
        const yT = this[FT];
        if (yT.isStreamCollection) {
          const TT = yT.root,
            wT = this.$items.get(NT);
          return void 0 !== TT && gw(this, TT, this[YT], NT), void 0 !== wT?.[FT] && TT?.remove(wT[FT]), this.deletedItems[NT] = wT, this.$items.delete(NT)
        }
        return this.deletedItems[NT] = yT.delete(NT), this.$items.delete(NT)
      }
      clear() {
        const TT = this[FT];
        TT.discard(), this.$items.clear(), TT.operation(yT.CLEAR)
      } [DT]() {
        const TT = this[FT];
        if (TT.isStreamCollection) throw new Error("@colyseus/schema: cannot reset a streamed SetSchema (pooling not supported).");
        this.$items.forEach((TT => TT?.[DT]?.())), this.$items.clear(), this.deletedItems = {}, this.$refId = 0, TT.recycle(), this[YT] = void 0
      }
      has(TT) {
        const wT = this.$items.values();
        let NT, dT = !1;
        for (;
          (NT = wT.next()) && !NT.done;)
          if (TT === NT.value) {
            dT = !0;
            break
          } return dT
      }
      forEach(TT) {
        this.$items.forEach(((wT, NT, dT) => TT(wT, NT, this)))
      }
      values() {
        return this.$items.values()
      }
      get size() {
        return this.$items.size
      }
      pauseTracking() {
        this[FT].pause()
      }
      resumeTracking() {
        this[FT].resume()
      }
      untracked(TT) {
        return this[FT].untracked(TT)
      }
      get isTrackingPaused() {
        return this[FT].paused
      } [Symbol.iterator]() {
        return this.$items.values()
      }
      setIndex(TT, wT) {}
      getIndex(TT) {
        return TT
      } [mT](TT) {
        return this.$items.get(TT)
      } [WT](TT) {
        this.$items.delete(TT)
      } [BT](TT, wT, NT) {
        let dT = null;
        if (this.$items.forEach(((yT, rT) => {
            TT.has(rT) ? NT(yT) : ((dT ??= []).push(rT), wT(yT, rT))
          })), null !== dT)
          for (let yT = 0; yT < dT.length; yT++) this[WT](dT[yT])
      } [AT]() {
        for (const TT in this.deletedItems) delete this.deletedItems[TT]
      }
      _dropView(TT) {
        iw(this, TT)
      }
      _unregister() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const TT = [];
        return this.forEach(((wT, NT) => {
          TT.push("function" === typeof wT.toJSON ? wT.toJSON() : wT)
        })), TT
      }
      clone(TT) {
        let wT;
        return TT ? wT = Object.assign(new Yd, this) : (wT = new Yd, this.forEach((TT => {
          TT[FT] ? wT.add(TT.clone()) : wT.add(TT)
        }))), wT
      }
    }
    fw("set", {
      constructor: Yd
    });
    class Gd {
      [FT];
      [YT];
      [RT];
      $items = new Map;
      $nextPosition = 0;
      _itemIndex = new Map;
      _stream;
      get maxPerTick() {
        return this._stream?.maxPerTick ?? 32
      }
      set maxPerTick(TT) {
        (this._stream ??= Uw()).maxPerTick = TT
      }
      get priority() {
        return this._stream?.priority
      }
      set priority(TT) {
        (this._stream ??= Uw()).priority = TT
      }
      static $isStream = !0;
      static[oT] = PN;
      static[VT] = tN;
      static COLLECTION_KIND = CN;
      static[hT](TT, wT, NT) {
        if (!NT) return !0;
        const dT = TT[mT](wT);
        return void 0 !== dT && NT.isVisible(dT[FT])
      }
      static is(TT) {
        return TT && void 0 !== TT.stream
      }
      constructor() {
        Object.defineProperty(this, FT, {
          value: new LN(this),
          enumerable: !1,
          writable: !0
        }), this[RT] = void 0
      }
      static initializeForDecoder() {
        const TT = Object.create(Gd.prototype);
        return TT.$items = new Map, TT.$nextPosition = 0, TT._itemIndex = new Map, TT[RT] = void 0, iN(TT), TT
      }
      add(TT) {
        if (this._itemIndex.has(TT)) return -1;
        const wT = this.$nextPosition++;
        this.$items.set(wT, TT), this._itemIndex.set(TT, wT);
        const NT = this[FT].root;
        return void 0 !== TT[FT] && TT[FT].setParent(this, NT, wT), void 0 !== NT && bw(this, NT, wT), wT
      }
      remove(TT) {
        const wT = this._itemIndex.get(TT);
        if (void 0 === wT) return !1;
        this._itemIndex.delete(TT), this.$items.delete(wT);
        const NT = this[FT].root;
        return void 0 !== NT && (gw(this, NT, this[YT], wT), void 0 !== TT[FT] && NT.remove(TT[FT])), !0
      }
      has(TT) {
        return this._itemIndex.has(TT)
      }
      clear() {
        const TT = this[FT].root;
        if (void 0 !== TT) {
          ! function(TT, wT, NT) {
            const dT = TT._stream;
            if (void 0 !== dT) {
              dT.broadcastPending.clear();
              for (const TT of dT.sentBroadcast) dT.broadcastDeletes.add(TT);
              dT.sentBroadcast.clear(), wT.forEachActiveView((TT => {
                dT.pendingByView.get(TT.id)?.clear();
                const wT = dT.sentByView.get(TT.id);
                if (void 0 !== wT && wT.size > 0) {
                  let dT = TT.changes.get(NT);
                  void 0 === dT && (dT = new Map, TT.changes.set(NT, dT));
                  for (const TT of wT) dT.set(TT, yT.DELETE);
                  wT.clear()
                }
              }))
            }
          }(this, TT, this[YT]);
          for (const wT of this.$items.values()) void 0 !== wT[FT] && TT.remove(wT[FT])
        }
        this.$items.clear(), this._itemIndex.clear()
      }
      forEach(TT) {
        for (const [wT, NT] of this.$items) TT(NT, wT, this)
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
      setIndex(TT, wT) {}
      getIndex(TT) {
        return TT
      } [mT](TT) {
        return this.$items.get(TT)
      } [WT](TT) {
        const wT = this.$items.get(TT);
        void 0 !== wT && (this._itemIndex.delete(wT), this.$items.delete(TT))
      } [BT]() {} [AT]() {}
      toArray() {
        return Array.from(this.$items.values())
      }
      toJSON() {
        const TT = [];
        return this.forEach((wT => {
          TT.push("function" === typeof wT?.toJSON ? wT.toJSON() : wT)
        })), TT
      }
      clone(TT) {
        if (TT) {
          return Object.assign(new Gd, this)
        }
        const wT = new Gd;
        return wT.maxPerTick = this.maxPerTick, this.forEach((TT => {
          wT.add("function" === typeof TT?.clone ? TT.clone() : TT)
        })), wT
      }
      _dropView(TT) {
        iw(this, TT)
      }
      _unregister() {}
    }
    fw("stream", {
      constructor: Gd
    });
    class od {
      [fT] = !0;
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
      constructor(TT) {
        this._type = TT
      }
      default (TT) {
        return this._default = TT, this._hasDefault = !0, this
      }
      view(TT) {
        return this._view = TT ?? -1, this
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
        const TT = this._type;
        if (TT && "object" === typeof TT && void 0 !== TT.array) throw new Error(Xw);
        return this._stream = !0, this
      }
      priority(TT) {
        return this._streamPriority = TT, this
      }
      deprecated() {
        let TT = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this._deprecated = !0, this._deprecatedThrows = TT, this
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

    function Vd(TT) {
      return null != TT && !0 === TT[fT]
    }

    function hd(TT) {
      return () => new od(TT)
    }

    function md(TT) {
      if (Vd(TT)) {
        const wT = TT._type;
        throw new Error(`t.array/map/set/collection(): a t.* builder is not a valid element type \u2014 ${"string"===typeof wT?`use the type name instead: t.array("${wT}")`:'collections accept a Schema class or a primitive type name ("string", "number", \u2026)'}.`)
      }
      return TT
    }

    function Wd(TT) {
      return new od({
        quantized: jw(TT)
      })
    }
    const Bd = Object.freeze({
        string: hd("string"),
        number: hd("number"),
        boolean: hd("boolean"),
        int8: hd("int8"),
        uint8: hd("uint8"),
        int16: hd("int16"),
        uint16: hd("uint16"),
        int32: hd("int32"),
        uint32: hd("uint32"),
        int64: hd("int64"),
        uint64: hd("uint64"),
        float32: hd("float32"),
        float64: hd("float64"),
        bigint64: hd("bigint64"),
        biguint64: hd("biguint64"),
        ref: TT => new od(TT),
        array: TT => new od({
          array: md(TT)
        }),
        map: TT => new od({
          map: md(TT)
        }),
        set: TT => new od({
          set: md(TT)
        }),
        collection: TT => new od({
          collection: md(TT)
        }),
        stream: TT => {
          const wT = new od({
            stream: md(TT)
          });
          return wT._stream = !0, wT
        },
        quantized: Wd,
        angle: TT => Wd({
          min: 0,
          max: 2 * Math.PI,
          mode: "wrap",
          bits: TT?.bits ?? 16
        })
      }),
      Fd = -1;

    function Rd(TT) {
      return aw.register(TT), TT
    }

    function Sd() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Fd;
      return function(wT, NT) {
        const dT = Zw.initialize(wT.constructor);
        Zw.setTag(dT, NT, TT)
      }
    }

    function Ad(TT, wT) {
      const NT = Zw.initialize(TT.constructor);
      Zw.setUnreliable(NT, wT)
    }

    function Dd(TT, wT) {
      const NT = Zw.initialize(TT.constructor);
      Zw.setPatchOnly(NT, wT)
    }

    function Md(TT, wT) {
      const NT = Zw.initialize(TT.constructor);
      Zw.setFullStateOnly(NT, wT)
    }

    function ud(TT, wT) {
      return function(NT, dT) {
        const yT = NT.constructor;
        if (!TT) throw new Error(`${yT.name}: @type() reference provided for "${dT}" is undefined. Make sure you don't have any circular dependencies.`);
        TT = nw(TT, `${yT.name}.${dT}`), aw.register(yT);
        const rT = Object.getPrototypeOf(yT)[Symbol.metadata],
          xT = Zw.initialize(yT);
        let YT = xT[dT];
        if (void 0 !== xT[YT]) {
          if (xT[YT].deprecated) return;
          if (void 0 !== xT[YT].type) {
            const TT = new Error(`@colyseus/schema: Duplicate '${dT}' definition on '${yT.name}'.\nCheck @type() annotation`);
            throw new Error(`${TT.message} ${TT.stack.split("\n")[4].trim()}`)
          }
        } else YT = xT[lT] ?? (rT && rT[lT]) ?? -1, YT++;
        if (wT && wT.manual) Zw.addField(xT, YT, dT, TT, {
          enumerable: !0,
          configurable: !0,
          writable: !0
        });
        else {
          const {
            complexTypeKlass: wT,
            childType: NT
          } = pw(TT);
          Zw.addField(xT, YT, dT, TT, kd(dT, YT, NT, wT))
        }
        xT[kT][dT] && Object.defineProperty(NT, dT, xT[kT][dT]), ("string" === typeof TT || Pw(TT)) && (xT[UT] || Object.defineProperty(xT, UT, {
          value: [],
          enumerable: !1,
          configurable: !0,
          writable: !0
        }), xT[UT][YT] = "string" === typeof TT ? ww[TT] : sw(TT.quantized))
      }
    }
    const fd = {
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

    function kd(TT, wT, NT, dT) {
      let rT;
      return rT = dT ? function(TT, wT, NT, dT) {
        const rT = dT.constructor === dd,
          xT = dT.constructor === rd;
        return function(TT) {
          const dT = this[uT],
            YT = dT[wT];
          if (TT !== YT) {
            if (void 0 !== TT && null !== TT) {
              if (!rT || TT instanceof dd)
                if (!xT || TT instanceof rd) TT[RT] = NT;
                else {
                  const wT = new rd;
                  if (wT[RT] = NT, TT instanceof Map) TT.forEach(((TT, NT) => wT.set(NT, TT)));
                  else
                    for (const NT in TT) wT.set(NT, TT[NT]);
                  TT = wT
                }
              else {
                const wT = new dd;
                wT[RT] = NT, wT.push(...TT), TT = wT
              }
              const dT = this[FT],
                oT = this.constructor;
              void 0 !== YT && null !== YT && YT[FT] ? (dT.root?.remove(YT[FT]), oT[GT](dT, wT, yT.DELETE_AND_ADD)) : oT[GT](dT, wT, yT.ADD), TT[FT]?.setParent(this, dT.root, wT)
            } else void 0 !== YT && null !== YT && this[FT].delete(wT);
            dT[wT] = TT
          }
        }
      }(0, wT, NT, dT) : "string" === typeof NT ? function(TT, wT, NT) {
        const dT = fd[NT],
          rT = "string" === NT,
          xT = "boolean" === NT;
        return function(NT) {
          const YT = this[uT],
            oT = YT[wT];
          if (NT !== oT) {
            if (void 0 !== NT && null !== NT) {
              if (!xT && void 0 !== dT && typeof NT !== dT && (!rT || null !== NT)) {
                const wT = NT && NT.constructor ? ` (${NT.constructor.name})` : "";
                throw new HN(`a '${dT}' was expected, but '${JSON.stringify(NT)}'${wT} was provided in ${this.constructor.name}#${TT}`)
              }
              this.constructor[GT](this[FT], wT, yT.ADD)
            } else void 0 !== oT && null !== oT && this[FT].delete(wT);
            YT[wT] = NT
          }
        }
      }(TT, wT, NT) : Pw(NT) ? function(TT, wT, NT) {
        return function(dT) {
          const rT = this[uT],
            xT = rT[wT];
          if (void 0 !== dT && null !== dT) {
            if ("number" !== typeof dT) throw new HN(`a 'number' was expected, but '${JSON.stringify(dT)}' was provided in ${this.constructor.name}#${TT}`);
            if ((dT = zw(NT, qw(NT, dT))) === xT) return;
            this.constructor[GT](this[FT], wT, yT.ADD)
          } else {
            if (dT === xT) return;
            void 0 !== xT && null !== xT && this[FT].delete(wT)
          }
          rT[wT] = dT
        }
      }(TT, wT, NT.quantized) : function(TT, wT, NT) {
        return function(dT) {
          const rT = this[uT],
            xT = rT[wT];
          if (dT !== xT) {
            if (void 0 !== dT && null !== dT) {
              Td(dT, NT, this, TT);
              const rT = this[FT],
                YT = this.constructor;
              void 0 !== xT && null !== xT && xT[FT] ? (rT.root?.remove(xT[FT]), YT[GT](rT, wT, yT.DELETE_AND_ADD)) : YT[GT](rT, wT, yT.ADD), dT[FT]?.setParent(this, rT.root, wT)
            } else void 0 !== xT && null !== xT && this[FT].delete(wT);
            rT[wT] = dT
          }
        }
      }(TT, wT, NT), {
        get: function() {
          return this[uT][wT]
        },
        set: rT,
        enumerable: !0,
        configurable: !0
      }
    }

    function Xd() {
      let TT = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      return function(wT, NT) {
        const dT = Zw.initialize(wT.constructor);
        Zw.setDeprecated(dT, NT), TT && (dT[kT] ??= {}, dT[kT][NT] = {
          get: function() {
            throw new Error(`${NT} is deprecated.`)
          },
          set: function(TT) {},
          enumerable: !1,
          configurable: !0
        }, Object.defineProperty(wT, NT, dT[kT][NT]))
      }
    }
    let Ud = !1;

    function ld(TT, wT, NT) {
      Ud || (Ud = !0, console.warn("@colyseus/schema: defineTypes() is deprecated and will be removed in a future release. Use schema() with t.* field builders instead \u2192 https://docs.colyseus.io/state/schema"));
      for (let dT in wT) ud(wT[dT], NT)(TT.prototype, dT);
      return TT
    }

    function bd(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ed;
      if (null == TT || "object" !== typeof TT) throw new Error(`schema(): first argument must be a fields object (got ${typeof TT}).`);
      const dT = {},
        yT = {},
        rT = {},
        xT = {},
        YT = (TT, wT) => {
          if (wT.hasDefault)((TT, wT) => {
            "function" === typeof wT ? xT[TT] = wT : wT && "function" === typeof wT.clone ? xT[TT] = () => wT.clone() : rT[TT] = wT
          })(TT, wT.default);
          else if (!wT.optional) {
            const NT = function(TT) {
              if (TT && "object" === typeof TT) {
                if (void 0 !== TT.array) return () => new dd;
                if (void 0 !== TT.map) return () => new rd;
                if (void 0 !== TT.set) return () => new Yd;
                if (void 0 !== TT.collection) return () => new xd;
                if (void 0 !== TT.stream) return () => new Gd
              } else if ("function" === typeof TT && ed.is(TT) && (!TT.prototype.initialize || 0 === TT.prototype.initialize.length)) return () => new TT
            }(wT.type);
            NT && (xT[TT] = NT)
          }
        },
        GT = {},
        oT = [],
        VT = [],
        hT = {},
        mT = [],
        WT = [],
        BT = {},
        FT = [];
      for (const uT in TT) {
        const NT = TT[uT],
          rT = `schema(${wT?`'${wT}'`:""}): field '${uT}'`;
        if (Vd(NT)) {
          const TT = NT.toDefinition();
          if (TT.noSync) {
            if (void 0 !== TT.view || TT.unreliable || TT.patchOnly || TT.fullStateOnly || TT.stream) throw new Error(`${rT} uses .noSync() together with a sync-only modifier (.view/.unreliable/.patchOnly/.fullStateOnly/.stream). A local-only field cannot be synchronized.`);
            YT(uT, TT);
            continue
          }
          if (TT.patchOnly && TT.fullStateOnly) throw new Error(`${rT} uses .patchOnly() together with .fullStateOnly(). Those are the only two delivery channels, so the field would never reach a client \u2014 use .noSync() if that is intended.`);
          const wT = nw(TT.type, rT);
          if ("function" === typeof wT && !ed.is(wT)) throw new Error(`${rT} is a synced ref to non-Schema class '${wT.name||"(anonymous)"}' \u2014 use .noSync(), or Metadata.setFields().`);
          dT[uT] = wT, void 0 !== TT.view && (GT[uT] = TT.view), TT.unreliable && oT.push(uT), TT.patchOnly && VT.push(uT), TT.deprecated && (hT[uT] = TT.deprecatedThrows), TT.fullStateOnly && mT.push(uT), TT.stream && WT.push(uT), void 0 !== TT.streamPriority && (BT[uT] = TT.streamPriority), TT.optional && FT.push(uT), YT(uT, TT)
        } else {
          if ("function" !== typeof NT) throw new Error(`${rT} must be a t.* builder, Schema subclass, or method (got ${typeof NT}).`);
          ed.is(NT) ? (dT[uT] = NT, NT.prototype.initialize && 0 !== NT.prototype.initialize.length || (xT[uT] = () => new NT)) : yT[uT] = NT
        }
      }
      const RT = TT => {
          for (const wT in rT) TT[wT] = rT[wT];
          for (const wT in xT) TT[wT] = xT[wT]()
        },
        ST = () => {
          const TT = {};
          return RT(TT), TT
        },
        AT = "function" === typeof yT.initialize,
        DT = yT.initialize ?? NT._initialize,
        MT = class extends NT {
          constructor() {
            for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
            const yT = wT[0];
            void 0 === yT ? (super(), RT(this)) : super(Object.assign(ST(), AT ? (TT => {
              const wT = Object.keys(dT),
                NT = {};
              for (const dT in TT) wT.includes(dT) || (NT[dT] = TT[dT]);
              return NT
            })(yT) : yT)), DT && new.target === MT && DT.apply(this, wT)
          }
        };
      wT && Object.defineProperty(MT, "name", {
        value: wT
      }), Zw.setFields(MT, dT), MT._getDefaultValues = ST, MT._initialize = DT, Object.assign(MT.prototype, yT);
      for (const uT in GT) Sd(GT[uT])(MT.prototype, uT);
      for (const uT of oT) Ad(MT.prototype, uT);
      for (const uT of VT) Dd(MT.prototype, uT);
      for (const uT in hT) Xd(hT[uT])(MT.prototype, uT);
      if (mT.length > 0 || WT.length > 0) {
        const TT = MT[Symbol.metadata];
        for (const wT of mT) Zw.setFullStateOnly(TT, wT);
        for (const wT of WT) Zw.setStream(TT, wT);
        for (const wT in BT) Zw.setStreamPriority(TT, wT, BT[wT])
      }
      if (FT.length > 0) {
        const TT = MT[Symbol.metadata];
        for (const wT of FT) TT[TT[wT]].optional = !0
      }
      return MT.extend = (TT, wT) => bd(TT, wT, MT), MT
    }

    function gd(TT) {
      const wT = TT[FT].root,
        NT = {
          ops: {},
          refs: []
        };
      let dT = wT.changes.next;
      for (; dT;) {
        const TT = dT.changeTree;
        void 0 !== TT ? (NT.refs.push(`refId#${TT.ref[YT]}`), TT.forEach(((TT, wT) => {
          if (TT < 0 || !wT) return;
          const dT = yT[wT];
          NT.ops[dT] || (NT.ops[dT] = 0), NT.ops[dT]++
        })), dT = dT.next) : dT = dT.next
      }
      return NT
    }
    class ed {
      static[oT] = KN;
      static[VT] = IN;
      [YT];
      [uT];
      static initialize(TT) {
        Object.defineProperty(TT, FT, {
          value: new LN(TT),
          enumerable: !1,
          writable: !0
        }), TT[uT] = []
      }
      static initializeForDecoder() {
        const TT = Object.create(this.prototype);
        return iN(TT), TT[uT] = [], TT
      }
      static reset(TT) {
        const wT = TT?.[FT];
        if (void 0 === wT || "function" !== typeof wT.recycle) throw new Error("@colyseus/schema: Schema.reset() requires a tracked (encoder-side) instance.");
        if (void 0 !== wT.extraParents) throw new Error(`@colyseus/schema: cannot reset a shared instance (${TT.constructor.name}) with multiple parents.`);
        TT[DT]()
      } [DT]() {
        const TT = this.constructor[Symbol.metadata],
          wT = TT?.[bT] ?? [],
          NT = this[uT];
        for (let dT = 0; dT < wT.length; dT++) {
          const TT = NT[wT[dT]];
          TT?.[DT]?.()
        }
        this[FT].recycle(), this[YT] = void 0
      }
      static is(TT) {
        const wT = TT[Symbol.metadata];
        return "object" === typeof wT && null !== wT
      }
      static isSchema(TT) {
        return "function" === typeof TT?.assign
      }
      static[GT](TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : yT.ADD;
        TT.change(wT, NT)
      }
      static[hT](TT, wT, NT) {
        const dT = TT.constructor[Symbol.metadata],
          yT = dT[wT]?.tag;
        return void 0 === NT ? void 0 === yT : void 0 === yT || (yT === Fd ? NT.isChangeTreeVisible(TT[FT]) : NT.hasTagOnTree(TT[FT], yT))
      }
      constructor(TT) {
        ed.initialize(this), TT && ed.assignProps(this, TT)
      }
      assign(TT) {
        return ed.assignProps(this, TT), this
      }
      static assignProps(TT, wT) {
        const NT = TT.constructor[Symbol.metadata];
        if (NT && void 0 !== NT[lT])
          for (let yT = 0; yT <= NT[lT]; yT++) {
            const dT = NT[yT];
            if (!dT) continue;
            const rT = wT[dT.name];
            void 0 !== rT && (TT[dT.name] = rT)
          }
        const dT = Object.keys(wT);
        for (let yT = 0; yT < dT.length; yT++) {
          const rT = dT[yT];
          NT && void 0 !== NT[rT] || (TT[rT] = wT[rT])
        }
      }
      restore(TT) {
        const wT = this.constructor[Symbol.metadata];
        for (const NT in wT) {
          const dT = wT[NT],
            yT = dT.name,
            rT = dT.type,
            xT = TT[yT];
          if (void 0 !== xT && null !== xT)
            if ("string" === typeof rT) this[yT] = xT;
            else if (ed.is(rT)) {
            const TT = new rT;
            TT.restore(xT), this[yT] = TT
          } else if ("object" === typeof rT) {
            const TT = Object.keys(rT)[0],
              wT = rT[TT];
            if ("map" === TT) {
              const TT = this[yT];
              for (const NT in xT)
                if (ed.is(wT)) {
                  const dT = new wT;
                  dT.restore(xT[NT]), TT.set(NT, dT)
                } else TT.set(NT, xT[NT])
            } else if ("array" === TT) {
              const TT = this[yT];
              for (let NT = 0; NT < xT.length; NT++)
                if (ed.is(wT)) {
                  const dT = new wT;
                  dT.restore(xT[NT]), TT.push(dT)
                } else TT.push(xT[NT])
            }
          }
        }
        return this
      }
      setDirty(TT, wT) {
        const NT = this.constructor[Symbol.metadata];
        this[FT].change(NT[NT[TT]].index, wT)
      }
      pauseTracking() {
        this[FT].pause()
      }
      resumeTracking() {
        this[FT].resume()
      }
      untracked(TT) {
        return this[FT].untracked(TT)
      }
      get isTrackingPaused() {
        return this[FT].paused
      }
      clone() {
        const TT = Object.create(this.constructor.prototype);
        ed.initialize(TT);
        const wT = this.constructor[Symbol.metadata];
        for (const NT in wT) {
          const dT = wT[NT].name;
          "object" === typeof this[dT] && "function" === typeof this[dT]?.clone ? TT[dT] = this[dT].clone() : TT[dT] = this[dT]
        }
        return TT
      }
      toJSON() {
        const TT = {},
          wT = this.constructor[Symbol.metadata];
        for (const NT in wT) {
          const dT = wT[NT],
            yT = dT.name;
          dT.deprecated || null === this[yT] || "undefined" === typeof this[yT] || (TT[yT] = "function" === typeof this[yT].toJSON ? this[yT].toJSON() : this[yT])
        }
        return TT
      }
      discardAllChanges() {
        this[FT].discardAll()
      } [mT](TT) {
        return this[this.constructor[Symbol.metadata][TT].name]
      } [WT](TT) {
        this[this.constructor[Symbol.metadata][TT].name] = void 0
      }
      static debugRefIds(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          dT = arguments.length > 3 ? arguments[3] : void 0,
          yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "";
        const rT = wT ? ` - ${JSON.stringify(TT.toJSON())}` : "",
          xT = TT[FT],
          GT = TT[YT],
          oT = dT ? dT.root.refCount[GT] : xT.refCount,
          VT = oT > 1 ? ` [\xd7${oT}]` : "";
        let hT = `${function(TT){return new Array(TT).fill(0).map(((wT,NT)=>NT===TT-1?"\u2514\u2500 ":"   ")).join("")}(NT)}${yT}${TT.constructor.name} (refId: ${GT})${VT}${rT}\n`;
        return xT.forEachChild(((yT, rT) => {
          let xT = rT;
          "number" === typeof rT && TT.$indexes && (xT = TT.$indexes.get(rT) ?? rT);
          const YT = void 0 !== TT.forEach && void 0 !== xT ? `["${xT}"]: ` : "";
          hT += this.debugRefIds(yT.ref, wT, NT + 1, dT, YT)
        })), hT
      }
      static debugRefIdEncodingOrder(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "allChanges";
        const NT = [],
          dT = TT[FT];
        if ("changes" === wT) {
          let TT = dT.root.changes?.next;
          for (; TT;) TT.changeTree && NT.push(TT.changeTree.ref[YT]), TT = TT.next;
          return NT
        }
        const yT = "allFilteredChanges" === wT,
          rT = new Set,
          xT = TT => {
            rT.has(TT) || (rT.add(TT), TT.isFiltered === yT && NT.push(TT.ref[YT]), TT.forEachChild(((TT, wT) => xT(TT))))
          };
        return xT(dT), NT
      }
      static debugRefIdsFromDecoder(TT) {
        return this.debugRefIds(TT.state, !1, 0, TT)
      }
      static debugChanges(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        const NT = TT[FT],
          dT = wT ? "allChanges" : "changes";
        let rT = `${TT.constructor.name} (${TT[YT]}) -> .${dT}:\n`;
        return wT ? NT.forEachLive((TT => {
          rT += `- [${TT}]: ADD (${JSON.stringify(NT.getValue(Number(TT),!0))})\n`
        })) : NT.forEach(((TT, wT) => {
          TT < 0 || !wT || (rT += `- [${TT}]: ${yT[wT]} (${JSON.stringify(NT.getValue(Number(TT),!1))})\n`)
        })), rT
      }
    }
    rT(ed);
    const Ld = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class Ed {
      types;
      nextUniqueId = 0;
      changeTrees = {};
      get refCount() {
        const TT = {};
        for (const wT in this.changeTrees) TT[wT] = this.changeTrees[wT].refCount;
        return TT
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
      enqueueFilterRefresh(TT) {
        this.types.hasFilters && (TT.flags & gN || (TT.flags |= gN, this.pendingFilterRefresh.push(TT)))
      }
      _nodePool = [];
      _nextViewId = 0;
      _freeViewIds = [];
      acquireViewId() {
        return this._freeViewIds.length > 0 ? this._freeViewIds.pop() : this._nextViewId++
      }
      releaseViewId(TT) {
        this._freeViewIds.push(TT)
      }
      activeViews = new Map;
      streamTrees = new Set;
      registerView(TT) {
        this.activeViews.set(TT.id, new WeakRef(TT))
      }
      unregisterView(TT) {
        this.activeViews.delete(TT.id);
        const wT = TT.id;
        for (const NT of this.streamTrees) NT._dropView(wT)
      }
      forEachActiveView(TT) {
        for (const [wT, NT] of this.activeViews) {
          const dT = NT.deref();
          if (void 0 !== dT) TT(dT);
          else {
            this.activeViews.delete(wT);
            for (const TT of this.streamTrees) TT._dropView(wT)
          }
        }
      }
      registerStream(TT) {
        this.streamTrees.add(TT)
      }
      unregisterStream(TT) {
        this.streamTrees.delete(TT)
      }
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.types = TT, this.nextUniqueId = wT
      }
      add(TT) {
        const wT = TT.ref;
        void 0 === wT[YT] && (Ld.value = this.nextUniqueId++, Object.defineProperty(wT, YT, Ld));
        const NT = wT[YT],
          dT = void 0 === this.changeTrees[NT];
        dT && (this.changeTrees[NT] = TT), TT.needsRestage && (TT.needsRestage = !1, TT.forEachLiveWithCtx(TT, dN));
        const yT = dT ? 0 : TT.refCount;
        return TT.refCount = yT + 1, yT > 0 && this.enqueueFilterRefresh(TT), dT
      }
      remove(TT) {
        const wT = TT.refCount - 1;
        if (wT <= 0) {
          if (TT.root = void 0, delete this.changeTrees[TT.ref[YT]], TT.isStreamCollection) {
            const wT = TT.ref;
            wT._unregister?.(), this.unregisterStream(wT)
          }
          this.removeFromQueue(TT), this.removeFromUnreliableQueue(TT), TT.refCount = 0, TT.needsRestage = !0, TT.forEachChild(((wT, NT) => {
            wT.removeParent(TT.ref) && (void 0 === wT.parentRef || wT.refCount > 0 ? this.remove(wT) : this.moveNextToParent(wT))
          }))
        } else TT.refCount = wT, this.enqueueFilterRefresh(TT), this.recursivelyMoveNextToParent(TT);
        return wT
      }
      recursivelyMoveNextToParent(TT) {
        this.moveNextToParent(TT), TT.forEachChild(((TT, wT) => this.recursivelyMoveNextToParent(TT)))
      }
      moveNextToParent(TT) {
        TT.changesNode && this._moveNextToParentInList(this.changes, TT, TT.changesNode, "changesNode"), TT.unreliableChangesNode && this._moveNextToParentInList(this.unreliableChanges, TT, TT.unreliableChangesNode, "unreliableChangesNode")
      }
      _moveNextToParentInList(TT, wT, NT, dT) {
        const yT = wT.parent;
        if (!yT || !yT[FT]) return;
        const rT = yT[FT][dT];
        rT && rT !== NT && (NT.position > rT.position || (NT.prev ? NT.prev.next = NT.next : TT.next = NT.next, NT.next ? NT.next.prev = NT.prev : TT.tail = NT.prev, NT.prev = TT.tail, NT.next = void 0, TT.tail.next = NT, TT.tail = NT, NT.position = TT.nextPosition++))
      }
      enqueueChangeTree(TT) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TT.changesNode) || (TT.changesNode = this._appendToList(this.changes, TT))
      }
      enqueueUnreliable(TT) {
        (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TT.unreliableChangesNode) || (TT.unreliableChangesNode = this._appendToList(this.unreliableChanges, TT))
      }
      _appendToList(TT, wT) {
        const NT = this._nodePool;
        let dT;
        return NT.length > 0 ? (dT = NT.pop(), dT.changeTree = wT, dT.next = void 0, dT.prev = void 0) : dT = {
          changeTree: wT,
          next: void 0,
          prev: void 0,
          position: 0
        }, TT.next ? (dT.prev = TT.tail, TT.tail.next = dT, TT.tail = dT) : (TT.nextPosition = 0, TT.next = dT, TT.tail = dT), dT.position = TT.nextPosition++, dT
      }
      releaseNode(TT) {
        TT.changeTree = void 0, TT.prev = void 0, TT.next = void 0, this._nodePool.push(TT)
      }
      removeFromQueue(TT) {
        return this._removeNode(this.changes, TT, TT.changesNode, "changesNode")
      }
      removeFromUnreliableQueue(TT) {
        return this._removeNode(this.unreliableChanges, TT, TT.unreliableChangesNode, "unreliableChangesNode")
      }
      _removeNode(TT, wT, NT, dT) {
        return !(!NT || NT.changeTree !== wT) && (NT.prev ? NT.prev.next = NT.next : TT.next = NT.next, NT.next ? NT.next.prev = NT.prev : TT.tail = NT.prev, wT[dT] = void 0, this.releaseNode(NT), !0)
      }
    }

    function cd(TT, wT) {
      if (-1 === wT || wT >= TT.length) return !1;
      const NT = TT.length - 1;
      for (let dT = wT; dT < NT; dT++) TT[dT] = TT[dT + 1];
      return TT.length = NT, !0
    }

    function Kd(TT, wT, NT) {
      const dT = ~NT,
        yT = TT.changeTrees;
      for (const rT in yT) {
        const TT = yT[rT],
          NT = TT.visibleViews;
        void 0 !== NT && wT < NT.length && (NT[wT] &= dT);
        const xT = TT.subscribedViews;
        void 0 !== xT && wT < xT.length && (xT[wT] &= dT);
        const YT = TT.tagViews;
        void 0 !== YT && YT.forEach((TT => {
          wT < TT.length && (TT[wT] &= dT)
        }))
      }
    }
    const jd = new FinalizationRegistry((TT => {
      let {
        root: wT,
        id: NT,
        slot: dT,
        bit: yT
      } = TT;
      Kd(wT, dT, yT), wT.activeViews.delete(NT);
      for (const rT of wT.streamTrees) rT._dropView(NT);
      wT.releaseViewId(NT)
    }));

    function Pd(TT) {
      if (void 0 === TT) return "undefined";
      if (null === TT) return "null";
      const wT = typeof TT;
      return "string" === wT ? JSON.stringify(TT.length > 30 ? `${TT.slice(0,30)}\u2026` : TT) : "object" !== wT && "function" !== wT ? `${wT} ${String(TT)}` : Array.isArray(TT) ? `Array(${TT.length})` : TT.constructor?.name ?? "Object"
    }
    class qd {
      iterable;
      items;
      id = -1;
      _root;
      _slot = 0;
      _bit = 0;
      changes = new Map;
      constructor() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this.iterable = TT, TT && (this.items = [])
      }
      _bindRoot(TT) {
        void 0 === this._root && (this._root = TT, this.id = TT.acquireViewId(), this._slot = this.id >> 5, this._bit = 1 << (31 & this.id), TT.registerView(this), jd.register(this, {
          root: TT,
          id: this.id,
          slot: this._slot,
          bit: this._bit
        }, this))
      }
      dispose() {
        void 0 !== this._root && (this._root.unregisterView(this), Kd(this._root, this._slot, this._bit), this._root.releaseViewId(this.id), jd.unregister(this), this._root = void 0, this.id = -1)
      }
      isVisible(TT) {
        const wT = TT.visibleViews,
          NT = this._slot;
        return void 0 !== wT && NT < wT.length && 0 !== (wT[NT] & this._bit)
      }
      markVisible(TT) {
        const wT = this._slot;
        let NT = TT.visibleViews;
        for (void 0 === NT && (NT = TT.visibleViews = []); NT.length <= wT;) NT.push(0);
        NT[wT] |= this._bit
      }
      unmarkVisible(TT) {
        const wT = TT.visibleViews;
        if (void 0 === wT) return;
        const NT = this._slot;
        NT < wT.length && (wT[NT] &= ~this._bit)
      }
      isSubscribed(TT) {
        const wT = TT.subscribedViews,
          NT = this._slot;
        return void 0 !== wT && NT < wT.length && 0 !== (wT[NT] & this._bit)
      }
      _setSubscribed(TT) {
        const wT = this._slot;
        let NT = TT.subscribedViews;
        for (void 0 === NT && (NT = TT.subscribedViews = []); NT.length <= wT;) NT.push(0);
        NT[wT] |= this._bit
      }
      _clearSubscribed(TT) {
        const wT = TT.subscribedViews;
        if (void 0 === wT) return;
        const NT = this._slot;
        NT < wT.length && (wT[NT] &= ~this._bit)
      }
      hasTagOnTree(TT, wT) {
        const NT = TT.tagViews;
        if (void 0 === NT) return !1;
        const dT = this._slot,
          yT = this._bit;
        for (let rT = wT; 0 !== rT; rT &= rT - 1) {
          const TT = NT.get(rT & -rT);
          if (void 0 !== TT && dT < TT.length && 0 !== (TT[dT] & yT)) return !0
        }
        return !1
      }
      addTag(TT, wT) {
        if (wT === Fd) return;
        let NT = TT.tagViews;
        void 0 === NT && (NT = TT.tagViews = new Map);
        const dT = this._slot,
          yT = this._bit;
        for (let rT = wT; rT > 0; rT &= rT - 1) {
          const TT = rT & -rT;
          let wT = NT.get(TT);
          for (void 0 === wT && (wT = [], NT.set(TT, wT)); wT.length <= dT;) wT.push(0);
          wT[dT] |= yT
        }
      }
      removeTag(TT, wT) {
        if (wT === Fd) return;
        const NT = TT.tagViews;
        if (void 0 === NT) return;
        const dT = this._slot,
          yT = ~this._bit;
        for (let rT = wT; rT > 0; rT &= rT - 1) {
          const TT = NT.get(rT & -rT);
          void 0 !== TT && dT < TT.length && (TT[dT] &= yT)
        }
      }
      removeAllTagsOnTree(TT) {
        const wT = TT.tagViews;
        if (void 0 === wT) return;
        const NT = this._slot,
          dT = ~this._bit;
        wT.forEach((TT => {
          NT < TT.length && (TT[NT] &= dT)
        }))
      }
      add(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fd,
          NT = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        return this._add(TT, wT, NT, !1)
      }
      _addImmediate(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fd;
        this._add(TT, wT, !0, !0)
      }
      _add(TT, wT, NT, dT) {
        const rT = TT?.[FT];
        if (!rT) return console.warn(`StateView#add(): expected a Schema instance or collection, received ${Pd(TT)}`), !1;
        const xT = rT.parent;
        if (!xT && 0 !== TT[YT]) throw new Error(`Cannot add a detached instance to the StateView. Make sure to assign the "${rT.ref.constructor.name}" instance to the state before calling view.add()`);
        void 0 === this._root && void 0 !== rT.root && this._bindRoot(rT.root);
        const GT = xT?.[FT];
        if (!dT && GT?.isStreamCollection) return Ew(xT, this.id, rT.parentIndex), !0;
        const oT = TT.constructor[Symbol.metadata],
          VT = this.isVisible(rT);
        if (!this.iterable || !NT || VT && -1 !== this.items.indexOf(TT) || this.items.push(TT), this.markVisible(rT), NT && xT && this.addParentOf(rT, wT), !dT && rT.isStreamCollection) return !0;
        if (wT === Fd && rT.isNew) return this._markSubtreeVisible(rT, wT), !1;
        let hT = this.changes.get(TT[YT]);
        void 0 === hT && (hT = new Map, this.changes.set(TT[YT], hT));
        let mT = !1;
        const WT = rT.encDescriptor.tags;
        if (rT.forEachChild(((TT, NT) => {
            const dT = WT[NT];
            if (void 0 !== dT) {
              if (!(dT === Fd || wT !== Fd && 0 !== (dT & wT))) return
            }
            this.add(TT.ref, wT, !1) && (mT = !0)
          })), wT !== Fd) {
          this.addTag(rT, wT);
          const TT = oT?.[eT];
          if (void 0 !== TT)
            for (let NT = wT; NT > 0; NT &= NT - 1) TT[NT & -NT]?.forEach((TT => {
              rT.getChange(TT) !== yT.DELETE && hT.set(TT, yT.ADD)
            }))
        }
        if ((wT === Fd || !VT) && (!rT.isNew || mT))
          if (rT.isArray && "string" !== typeof rT.refTarget[RT]) rT.refTarget.items.length > 0 && (hT.set(-1, yT.ADD), mT = !0);
          else {
            const TT = rT.encDescriptor.tags;
            rT.forEachLive((NT => {
              const dT = TT[NT];
              (void 0 === dT || dT === Fd || wT !== Fd && 0 !== (dT & wT)) && (hT.set(NT, yT.ADD), mT = !0)
            }))
          } return mT
      }
      _markSubtreeVisible(TT, wT) {
        const NT = TT.encDescriptor.tags;
        TT.forEachChild(((TT, dT) => {
          const yT = NT[dT];
          if (void 0 !== yT) {
            if (!(yT === Fd || wT !== Fd && 0 !== (yT & wT))) return
          }
          TT.isNew ? (this.markVisible(TT), this._markSubtreeVisible(TT, wT)) : this._add(TT.ref, wT, !1, !1)
        }))
      }
      addParentOf(TT, wT) {
        const NT = TT.parent[FT],
          dT = TT.parentIndex;
        this.isVisible(NT) || this.markVisible(NT);
        const rT = NT.parent?.[FT];
        if (rT && this.addParentOf(NT, wT), NT.hasFilteredFields && NT.getChange(dT) !== yT.DELETE) {
          let rT = this.changes.get(NT.ref[YT]);
          void 0 === rT && (rT = new Map, this.changes.set(NT.ref[YT], rT));
          const xT = NT.encDescriptor.tags[dT];
          void 0 !== xT && xT !== Fd && 0 !== (xT & wT) && this.addTag(NT, wT), rT.set(NT.isArray ? TT : dT, yT.ADD)
        }
      }
      _touchAncestorsOf(TT) {
        let wT = TT.parent?.[FT];
        if (void 0 === wT) return;
        const NT = [];
        for (; void 0 !== wT;) {
          if (wT.hasFilteredFields) {
            const TT = wT.ref[YT];
            if (this.changes.has(TT)) break;
            NT.push(wT)
          }
          wT = wT.parent?.[FT]
        }
        for (let dT = NT.length - 1; dT >= 0; dT--) this.changes.set(NT[dT].ref[YT], new Map)
      }
      remove(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fd,
          NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const dT = TT?.[FT];
        if (!dT) return console.warn(`StateView#remove(): expected a Schema instance or collection, received ${Pd(TT)}`), this;
        const rT = dT.parent?.[FT];
        if (rT?.isStreamCollection) return this.unmarkVisible(dT), this.iterable && !NT && cd(this.items, this.items.indexOf(TT)),
          function(TT, wT, NT, dT, rT) {
            const xT = TT._stream;
            if (void 0 === xT) return !1;
            const YT = xT.pendingByView.get(wT);
            if (YT?.has(dT)) return YT.delete(dT), !1;
            const GT = xT.sentByView.get(wT);
            if (GT?.has(dT)) {
              GT.delete(dT);
              let TT = rT.get(NT);
              return void 0 === TT && (TT = new Map, rT.set(NT, TT)), TT.set(dT, yT.DELETE), !0
            }
          }(dT.parent, this.id, dT.parent[YT], dT.parentIndex, this.changes), this._recursiveDeleteVisibleChangeTree(dT), this;
        if (dT.isStreamCollection) {
          this.unmarkVisible(dT), this.iterable && !NT && cd(this.items, this.items.indexOf(TT));
          const wT = dT.ref,
            rT = wT._stream;
          if (void 0 !== rT) {
            rT.pendingByView.get(this.id)?.clear();
            const TT = rT.sentByView.get(this.id);
            if (void 0 !== TT && TT.size > 0) {
              const NT = wT[YT];
              let dT = this.changes.get(NT);
              void 0 === dT && (dT = new Map, this.changes.set(NT, dT));
              for (const wT of TT) dT.set(wT, yT.DELETE);
              TT.clear()
            }
          }
          return this
        }
        this.unmarkVisible(dT), this.iterable && !NT && cd(this.items, this.items.indexOf(TT));
        const xT = dT.ref,
          GT = xT.constructor[Symbol.metadata],
          oT = xT[YT];
        this._touchAncestorsOf(dT);
        let VT = this.changes.get(oT);
        if (void 0 === VT && (VT = new Map, this.changes.set(oT, VT)), wT === Fd) {
          const TT = dT.parent;
          if (TT && !Zw.isValidInstance(TT) && dT.isFiltered) {
            const wT = rT.isArray ? dT : dT.parentIndex,
              NT = TT[YT];
            let xT = this.changes.get(NT);
            void 0 === xT ? (xT = new Map, this.changes.set(NT, xT)) : xT.get(wT) === yT.ADD && this._dropPendingEntries(dT), xT.set(wT, yT.DELETE), this._recursiveDeleteVisibleChangeTree(dT)
          } else GT?.[gT]?.forEach((TT => this._removeViewField(dT, VT, TT)))
        } else {
          const TT = GT?.[eT];
          if (void 0 !== TT)
            for (let NT = wT; NT > 0; NT &= NT - 1) TT[NT & -NT]?.forEach((TT => this._removeViewField(dT, VT, TT)))
        }
        return void 0 === wT ? this.removeAllTagsOnTree(dT) : this.removeTag(dT, wT), this
      }
      has(TT) {
        return this.isVisible(TT[FT])
      }
      hasTag(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Fd;
        return this.hasTagOnTree(TT[FT], wT)
      }
      subscribe(TT, wT) {
        const NT = TT?.[FT];
        if (!NT) return console.warn(`StateView#subscribe(): expected a Schema collection, received ${Pd(TT)}`), this;
        if (void 0 === this._root && void 0 !== NT.root && this._bindRoot(NT.root), void 0 !== wT)
          if (NT.isStreamCollection) {
            const NT = lw(TT);
            null === wT ? NT.priorityByView?.delete(this.id) : (NT.priorityByView ??= new Map).set(this.id, wT)
          } else {
            const wT = TT?.constructor?.name ?? "collection",
              dT = NT.parent;
            if (void 0 === dT) console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 this ${wT} is not attached to a state yet, so it cannot be identified as a stream. Subscribe after assigning it to the state.`);
            else {
              const TT = dT?.constructor?.[Symbol.metadata]?.[NT.parentIndex]?.name,
                yT = TT ? `${dT.constructor.name}#${TT}` : wT;
              console.warn(`StateView#subscribe(): \`priority\` ignored \u2014 ${yT} is a ${wT}, not a streaming collection. Declare the field with .stream() (e.g. t.map(X).stream()) or use t.stream(X) to enable priority batching.`)
            }
          } if (this.isSubscribed(NT)) return this;
        const dT = void 0 !== NT.parent && !this.isVisible(NT);
        if (dT ? (this.addParentOf(NT, Fd), this._add(TT, Fd, !1, !1)) : this.markVisible(NT), this._setSubscribed(NT), NT.isStreamCollection) {
          const wT = TT;
          NT.forEachChild(((TT, NT) => {
            Ew(wT, this.id, NT)
          }))
        } else dT || NT.forEachChild((TT => {
          this.markVisible(TT)
        }));
        return this
      }
      unsubscribe(TT) {
        const wT = TT?.[FT];
        if (!wT) return console.warn(`StateView#unsubscribe(): expected a Schema collection, received ${Pd(TT)}`), this;
        if (!this.isSubscribed(wT)) return this;
        this._clearSubscribed(wT);
        const NT = wT.ref[YT];
        if (wT.isStreamCollection) {
          const wT = TT._stream;
          if (void 0 !== wT) {
            wT.pendingByView.get(this.id)?.clear();
            const TT = wT.sentByView.get(this.id);
            if (void 0 !== TT && TT.size > 0) {
              let wT = this.changes.get(NT);
              void 0 === wT && (wT = new Map, this.changes.set(NT, wT));
              for (const NT of TT) wT.set(NT, yT.DELETE);
              TT.clear()
            }
          }
        } else {
          const TT = wT.isArray;
          let dT = this.changes.get(NT);
          wT.forEachChild(((wT, rT) => {
            void 0 === dT && (dT = new Map, this.changes.set(NT, dT)), dT.set(TT ? wT : rT, yT.DELETE), this.unmarkVisible(wT)
          }))
        }
        return this.unmarkVisible(wT), this
      }
      clear() {
        if (!this.iterable) throw new Error("StateView#clear() is only available for iterable StateView's. Use StateView(iterable: true) constructor.");
        for (let TT = 0, wT = this.items.length; TT < wT; TT++) this.remove(this.items[TT], Fd, !0);
        this.items.length = 0
      }
      isChangeTreeVisible(TT) {
        let wT = this.isVisible(TT);
        if (!wT && TT.isVisibilitySharedWithParent)
          if (this.isVisible(TT.parent[FT])) this.markVisible(TT), wT = !0;
          else
            for (let NT = TT.extraParents; void 0 !== NT; NT = NT.next) {
              const dT = NT.ref[FT];
              if (dT.isFiltered && this.isVisible(dT)) {
                this.markVisible(TT), wT = !0;
                break
              }
            }
        return wT
      }
      _recursiveDeleteVisibleChangeTree(TT) {
        TT.forEachChild((TT => {
          this.unmarkVisible(TT), this._recursiveDeleteVisibleChangeTree(TT)
        }))
      }
      _dropPendingEntries(TT) {
        this.changes.delete(TT.ref[YT]), TT.forEachChild((TT => this._dropPendingEntries(TT)))
      }
      _removeViewField(TT, wT, NT) {
        const dT = wT.get(NT) === yT.ADD;
        wT.set(NT, yT.DELETE);
        const rT = TT.ref[TT.encDescriptor.names[NT]],
          xT = rT?.[FT];
        xT && (this.unmarkVisible(xT), this._recursiveDeleteVisibleChangeTree(xT), dT && this._dropPendingEntries(xT))
      }
    }

    function zd(TT) {
      TT.structSwitchEmitted || (TT.shouldEmitSwitch && (TT.buffer[TT.it.offset++] = 255, ww.number(TT.buffer, TT.ref[YT], TT.it)), TT.structSwitchEmitted = !0)
    }

    function sd(TT, wT) {
      vd(TT, wT, yT.ADD)
    }

    function pd(TT, wT) {
      if (wT._fullSyncGen === TT.gen) return;
      wT._fullSyncGen = TT.gen;
      if (!TT.hasView || TT.view.isChangeTreeVisible(wT)) {
        const NT = wT.encDescriptor;
        TT.changeTree = wT, TT.ref = wT.ref, TT.encoder = NT.encoder, TT.filter = NT.filter, TT.metadata = NT.metadata, TT.treeIsFiltered = wT.isFiltered, TT.isSchema = NT.isSchema, TT.filterBitmask = NT.filterBitmask, TT.tags = NT.tags, TT.structSwitchEmitted = !1, TT.shouldEmitSwitch = TT.hasView || TT.it.offset > TT.initialOffset || wT !== TT.rootChangeTree, wT.isArray && wT.collDirty.size > 0 && (wT.flags |= 512), rN(wT, TT, sd)
      }
      AN(wT, TT, nd)
    }

    function nd(TT, wT, NT) {
      pd(TT, wT)
    }

    function vd(TT, wT, NT) {
      if (wT < 0) {
        if (TT.treeIsFiltered !== TT.emitFiltered) return;
        return zd(TT), void(TT.buffer[TT.it.offset++] = 255 & Math.abs(wT))
      }
      if ((TT.isSchema ? TT.treeIsFiltered || (wT < 32 ? 0 !== (TT.filterBitmask & 1 << wT) : void 0 !== TT.tags[wT]) : TT.treeIsFiltered) !== TT.emitFiltered) return;
      const dT = TT.isEncodeAll ? yT.ADD : NT;
      void 0 !== dT && (void 0 === TT.filter || TT.filter(TT.ref, wT, TT.view)) && (zd(TT), TT.encoder(TT.self, TT.buffer, TT.changeTree, wT, dT, TT.it, TT.isEncodeAll, TT.hasView, TT.metadata))
    }

    function Jd(TT, wT) {
      const NT = new Uint8Array(TT.length + wT.length);
      return NT.set(TT, 0), NT.set(wT, TT.length), NT
    }
    class Od {
      static BUFFER_SIZE = 16384;
      sharedBuffer = new Uint8Array(Od.BUFFER_SIZE);
      context;
      state;
      root;
      constructor(TT, wT) {
        this.context = aw.cache(TT.constructor), this.root = wT ?? new Ed(this.context), this.setState(TT)
      }
      setState(TT) {
        this.state = TT, this.state[FT].setRoot(this.root)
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
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          wT = arguments.length > 1 ? arguments[1] : void 0,
          NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : TT.offset;
        return this._encodeChannel(TT, wT, NT, dT, !1)
      }
      encodeUnreliable() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          wT = arguments.length > 1 ? arguments[1] : void 0,
          NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.sharedBuffer,
          dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : TT.offset;
        return this._encodeChannel(TT, wT, NT, dT, !0)
      }
      _encodeChannel(TT, wT, NT, dT, yT) {
        this.root.pendingFilterRefresh.length > 0 && YN(this.root);
        const rT = void 0 !== wT,
          xT = this.state[FT],
          YT = this._encodeCtx;
        YT.self = this, YT.buffer = NT, YT.it = TT, YT.view = wT, YT.isEncodeAll = !1, YT.hasView = rT, YT.emitFiltered = rT;
        let GT = yT ? this.root.unreliableChanges : this.root.changes;
        for (; GT = GT.next;) {
          const NT = GT.changeTree;
          if (rT && !wT.isChangeTreeVisible(NT)) continue;
          const oT = yT ? NT.unreliableRecorder : NT;
          if (!oT || !oT.has()) continue;
          const VT = NT.encDescriptor;
          YT.changeTree = NT, YT.ref = NT.ref, YT.encoder = VT.encoder, YT.filter = VT.filter, YT.metadata = VT.metadata, YT.treeIsFiltered = NT.isFiltered, YT.isSchema = VT.isSchema, YT.filterBitmask = VT.filterBitmask, YT.tags = VT.tags, YT.structSwitchEmitted = !1, YT.isRootTree = NT === xT, YT.shouldEmitSwitch = rT || TT.offset > dT || !YT.isRootTree, oT.forEachWithCtx(YT, vd)
        }
        return yT || rT || !this._isStreamBroadcastMode || this._emitStreamBroadcast(NT, TT), TT.offset > NT.byteLength ? (NT = this._resizeBuffer(NT, TT.offset), TT.offset = dT, this._encodeChannel(TT, wT, NT, dT, yT)) : NT.subarray(0, TT.offset)
      }
      encodeFullSync(TT, wT, NT, dT) {
        let yT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : TT.offset;
        this.root.pendingFilterRefresh.length > 0 && YN(this.root);
        const rT = void 0 !== dT,
          xT = this.state[FT],
          YT = this._encodeCtx;
        return YT.self = this, YT.buffer = wT, YT.it = TT, YT.view = dT, YT.isEncodeAll = !0, YT.hasView = rT, YT.emitFiltered = NT, YT.gen = ++this._fullSyncGen, YT.initialOffset = yT, YT.rootChangeTree = xT, pd(YT, xT), TT.offset > wT.byteLength ? (wT = this._resizeBuffer(wT, TT.offset), TT.offset = yT, this.encodeFullSync(TT, wT, NT, dT, yT)) : wT.subarray(0, TT.offset)
      }
      _resizeBuffer(TT, wT) {
        const NT = Math.ceil(wT / Od.BUFFER_SIZE) * Od.BUFFER_SIZE,
          dT = new Uint8Array(NT);
        return dT.set(TT), TT === this.sharedBuffer && (this.sharedBuffer = dT), dT
      }
      encodeAll() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
            offset: 0
          },
          wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.sharedBuffer;
        return this.encodeFullSync(TT, wT, !1)
      }
      encodeAllView(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const yT = NT.offset;
        return dT = this.encodeFullSync(NT, dT, !0, TT, yT), Jd(dT.subarray(0, wT), dT.subarray(yT, NT.offset))
      }
      ensureCapacity(TT, wT) {
        if (wT + Od.BUFFER_SIZE <= TT.byteLength) return TT;
        const NT = Math.ceil((wT + Od.BUFFER_SIZE) / Od.BUFFER_SIZE) * Od.BUFFER_SIZE,
          dT = new Uint8Array(NT);
        return dT.set(TT.subarray(0, wT)), TT === this.sharedBuffer && (this.sharedBuffer = dT), dT
      }
      encodeView(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer,
          rT = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        const xT = NT.offset;
        this._emitStreamPriority(TT);
        for (const GT of TT.changes.keys()) {
          const wT = TT.changes.get(GT),
            rT = this.root.changeTrees[GT];
          if (void 0 === rT) {
            TT.changes.delete(GT);
            continue
          }
          if (0 === wT.size) continue;
          const xT = rT.encDescriptor,
            oT = xT.encoder,
            VT = xT.metadata,
            hT = rT.ref,
            WT = rT.refTarget;
          dT = this.ensureCapacity(dT, NT.offset), dT[NT.offset++] = 255, ww.number(dT, hT[YT], NT);
          for (const [GT, BT] of wT) {
            let wT;
            if (-1 === GT) {
              const TT = WT.tmpItems,
                wT = WT.deletedIndexes;
              for (let xT = 0; xT < TT.length; xT++) void 0 !== TT[xT] && !0 !== wT[xT] && oT(this, dT, rT, xT, yT.ADD, NT, !1, !0, VT);
              continue
            }
            if ("number" === typeof GT) wT = GT;
            else {
              const NT = GT.indexInParent(hT);
              if (void 0 === NT) continue;
              if (wT = NT, BT === yT.ADD && rT.getChange(wT) === yT.DELETE) {
                TT.changes.delete(GT.ref[YT]);
                continue
              }
            }
            oT(this, dT, rT, wT, void 0 !== WT[mT](wT) && BT || yT.DELETE, NT, !1, !0, VT)
          }
        }
        return TT.changes.clear(), dT = this.encode(NT, TT, dT), rT ? Jd(dT.subarray(0, wT), dT.subarray(xT, NT.offset)) : dT.subarray(xT, NT.offset)
      }
      encodeUnreliableView(TT, wT, NT) {
        let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.sharedBuffer;
        const yT = NT.offset;
        return dT = this.encodeUnreliable(NT, TT, dT, yT), Jd(dT.subarray(0, wT), dT.subarray(yT, NT.offset))
      }
      _emitStreamBroadcast(TT, wT) {
        const NT = this.root.streamTrees;
        for (const dT of NT) {
          const NT = dT,
            rT = NT[FT],
            xT = NT[YT];
          if (void 0 === xT) continue;
          const GT = NT._stream,
            oT = GT.broadcastDeletes,
            VT = GT.broadcastPending,
            hT = GT.sentBroadcast,
            WT = oT.size > 0,
            BT = VT.size > 0,
            RT = rT.encDescriptor,
            ST = RT.encoder,
            AT = RT.metadata;
          if (WT || BT) {
            if (TT[wT.offset++] = 255, ww.number(TT, xT, wT), WT) {
              for (const NT of oT) ST(this, TT, rT, NT, yT.DELETE, wT, !1, !1, AT);
              oT.clear()
            }
            const dT = GT.maxPerTick,
              BT = [];
            let RT = 0;
            const DT = [];
            for (const xT of VT) {
              if (RT >= dT) break;
              const YT = NT[mT](xT);
              void 0 !== YT ? (ST(this, TT, rT, xT, yT.ADD, wT, !1, !1, AT), hT.add(xT), BT.push(YT), DT.push(xT), RT++) : DT.push(xT)
            }
            for (const TT of DT) VT.delete(TT);
            for (const NT of BT) {
              const dT = NT[FT];
              if (void 0 === dT) continue;
              const rT = NT[YT];
              if (void 0 === rT) continue;
              TT[wT.offset++] = 255, ww.number(TT, rT, wT);
              const xT = dT.encDescriptor,
                GT = xT.encoder,
                oT = xT.metadata;
              dT.forEachLive((NT => {
                Zw.hasUnreliableAtIndex(oT, NT) || GT(this, TT, dT, NT, yT.ADD, wT, !1, !1, oT)
              }))
            }
          }
          for (const dT of hT) {
            const yT = NT[mT](dT);
            if (void 0 === yT) continue;
            const rT = yT[FT];
            if (void 0 === rT || !rT.has()) continue;
            const xT = yT[YT];
            if (void 0 === xT) continue;
            TT[wT.offset++] = 255, ww.number(TT, xT, wT);
            const GT = rT.encDescriptor,
              oT = GT.encoder,
              VT = GT.metadata;
            rT.forEach(((NT, dT) => {
              NT < 0 || Zw.hasUnreliableAtIndex(VT, NT) || oT(this, TT, rT, NT, dT, wT, !1, !1, VT)
            }))
          }
        }
      }
      _emitStreamPriority(TT) {
        const wT = this.root.streamTrees;
        if (0 === wT.size) return;
        const NT = TT.id;
        for (const dT of wT) {
          const wT = dT,
            rT = wT._stream,
            xT = rT.pendingByView.get(NT);
          if (void 0 === xT || 0 === xT.size) continue;
          const GT = rT.priorityByView?.get(NT),
            oT = void 0 !== GT,
            VT = rT.priority,
            hT = rT.maxPerTick,
            WT = [],
            BT = [];
          if (oT || void 0 !== VT) {
            const NT = [],
              dT = [];
            let yT = 0;
            for (const rT of xT) {
              const xT = wT[mT](rT);
              if (void 0 === xT) {
                BT.push(rT);
                continue
              }
              const YT = oT ? GT(xT) : VT(TT, xT);
              if (yT < hT) {
                let TT = yT++;
                for (; TT > 0 && dT[TT - 1] < YT;) dT[TT] = dT[TT - 1], NT[TT] = NT[TT - 1], TT--;
                dT[TT] = YT, NT[TT] = rT
              } else if (YT > dT[hT - 1]) {
                let TT = hT - 1;
                for (; TT > 0 && dT[TT - 1] < YT;) dT[TT] = dT[TT - 1], NT[TT] = NT[TT - 1], TT--;
                dT[TT] = YT, NT[TT] = rT
              }
            }
            for (let TT = 0; TT < yT; TT++) WT.push(NT[TT])
          } else
            for (const TT of xT) {
              if (WT.length >= hT) break;
              WT.push(TT)
            }
          for (const TT of BT) xT.delete(TT);
          const RT = WT.length;
          let ST = rT.sentByView.get(NT);
          void 0 === ST && (ST = new Set, rT.sentByView.set(NT, ST));
          for (let NT = 0; NT < RT; NT++) {
            const dT = WT[NT],
              rT = wT[mT](dT);
            if (void 0 === rT) {
              xT.delete(dT);
              continue
            }
            TT._addImmediate(rT);
            const GT = rT[FT];
            if (void 0 !== GT) {
              const wT = rT[YT];
              let NT = TT.changes.get(wT);
              void 0 === NT && (NT = new Map, TT.changes.set(wT, NT));
              const dT = GT.metadata;
              GT.forEachLive((TT => {
                Zw.hasUnreliableAtIndex(dT, TT) || NT.set(TT, yT.ADD)
              }))
            }
            xT.delete(dT), ST.add(dT)
          }
        }
      }
      discardChanges() {
        const TT = this.root.changes;
        let wT = TT.next;
        const NT = this.root;
        for (; wT;) {
          const TT = wT.next;
          wT.changeTree.endEncode(), NT.releaseNode(wT), wT = TT
        }
        TT.next = void 0, TT.tail = void 0
      }
      discardUnreliableChanges() {
        const TT = this.root.unreliableChanges;
        let wT = TT.next;
        const NT = this.root;
        for (; wT;) {
          const TT = wT.next;
          wT.changeTree.endEncodeUnreliable(), NT.releaseNode(wT), wT = TT
        }
        TT.next = void 0, TT.tail = void 0
      }
      tryEncodeTypeId(TT, wT, NT, dT) {
        const yT = this.context.getTypeId(wT),
          rT = this.context.getTypeId(NT);
        void 0 !== rT ? yT !== rT && (TT[dT.offset++] = 213, ww.number(TT, rT, dT)) : console.warn(`@colyseus/schema WARNING: Class "${NT.name}" is not registered on TypeRegistry - Please either tag the class with @entity or define a @type() field.`)
      }
      get hasChanges() {
        return void 0 !== this.root.changes.next || this._hasStreamBacklog()
      }
      get _isStreamBroadcastMode() {
        return 0 === this.root.activeViews.size && this.root.streamTrees.size > 0
      }
      _hasStreamBacklog() {
        const TT = this.root;
        if (0 === TT.streamTrees.size) return !1;
        const wT = 0 === TT.activeViews.size;
        for (const NT of TT.streamTrees)
          if (wT ? Lw(NT) : ew(NT, TT)) return !0;
        return !1
      }
      get hasUnreliableChanges() {
        return void 0 !== this.root.unreliableChanges.next
      }
    }
    class Cd extends Error {
      constructor(TT) {
        super(TT), this.name = "DecodingWarning"
      }
    }
    const Zd = {
      value: 0,
      enumerable: !1,
      writable: !0
    };
    class Id {
      refs = new Map;
      refCount = {};
      deletedRefs = new Set;
      callbacks = {};
      nextUniqueId = 0;
      getNextUniqueId() {
        return this.nextUniqueId++
      }
      addRef(TT, wT) {
        let NT = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.refs.set(TT, wT), void 0 === wT[YT] ? (Zd.value = TT, Object.defineProperty(wT, YT, Zd)) : wT[YT] !== TT && (wT[YT] = TT), NT && (this.refCount[TT] = (this.refCount[TT] || 0) + 1), this.deletedRefs.has(TT) && this.deletedRefs.delete(TT)
      }
      removeRef(TT) {
        const wT = this.refCount[TT];
        if (void 0 !== wT)
          if (0 !== wT)(this.refCount[TT] = wT - 1) <= 0 && this.deletedRefs.add(TT);
          else try {
            const wT = this.refs.get(TT);
            throw new Cd(`trying to remove refId '${TT}' with 0 refCount (${wT.constructor.name}: ${JSON.stringify(wT)})`)
          } catch (Gy) {
            console.warn(Gy)
          } else try {
            throw new Cd("trying to remove refId that doesn't exist: " + TT)
          } catch (Gy) {
            console.warn(Gy)
          }
      }
      clearRefs() {
        this.refs.clear(), this.deletedRefs.clear(), this.callbacks = {}, this.refCount = {}
      }
      garbageCollectDeletedRefs() {
        this.deletedRefs.forEach((TT => {
          if (this.refCount[TT] > 0) return;
          const wT = this.refs.get(TT),
            NT = wT.constructor[Symbol.metadata];
          if (null != NT)
            for (const dT in NT) {
              const TT = wT[NT[dT].name];
              if ("object" === typeof TT && TT) {
                const wT = TT[YT];
                void 0 === wT || this.deletedRefs.has(wT) || this.removeRef(wT)
              }
            } else "function" === typeof wT[RT] && Array.from(wT.values()).forEach((TT => {
              const wT = TT[YT];
              void 0 === wT || this.deletedRefs.has(wT) || this.removeRef(wT)
            }));
          this.refs.delete(TT), delete this.refCount[TT], delete this.callbacks[TT]
        })), this.deletedRefs.clear()
      }
      addCallback(TT, wT, NT) {
        if (void 0 === TT) {
          const TT = "number" === typeof wT ? yT[wT] : wT;
          throw new Error(`Can't addCallback on '${TT}' (refId is undefined)`)
        }
        return this.callbacks[TT] || (this.callbacks[TT] = {}), this.callbacks[TT][wT] || (this.callbacks[TT][wT] = []), this.callbacks[TT][wT].push(NT), () => this.removeCallback(TT, wT, NT)
      }
      removeCallback(TT, wT, NT) {
        const dT = this.callbacks?.[TT]?.[wT]?.indexOf(NT);
        void 0 !== dT && -1 !== dT && cd(this.callbacks[TT][wT], dT)
      }
    }
    class td {
      context;
      state;
      root;
      currentRefId = 0;
      nC;
      resyncVisited = null;
      resyncDamaged = !1;
      constructor(TT, wT) {
        this.setState(TT), this.context = wT || new aw(TT.constructor)
      }
      setState(TT) {
        this.state = TT, this.root = new Id, this.root.addRef(0, TT)
      }
      decode(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
            offset: 0
          },
          NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.state;
        const yT = void 0 !== this.nC ? [] : null,
          rT = this.root,
          xT = TT.byteLength;
        let YT = NT.constructor[VT];
        for (this.currentRefId = 0; wT.offset < xT;) {
          if (TT[wT.offset] == dT) {
            wT.offset++, NT[MT]?.();
            const dT = Dw.number(TT, wT),
              yT = rT.refs.get(dT);
            yT ? (NT = yT, YT = NT.constructor[VT], this.currentRefId = dT) : (console.error(`"refId" not found: ${dT}`, {
              previousRef: NT,
              previousRefId: this.currentRefId
            }), console.warn("Please report this issue to the developers."), this.skipCurrentStructure(TT, wT, xT));
            continue
          } - 1 !== YT(this, TT, wT, NT, yT) || (console.warn("@colyseus/schema: definition mismatch"), this.skipCurrentStructure(TT, wT, xT))
        }
        return NT[MT]?.(), null !== this.resyncVisited && function(TT, wT) {
          TT.resyncDamaged ? console.warn("@colyseus/schema: resync sweep skipped \u2014 parts of the payload could not be decoded. Stale entries may persist until the next resync.") : aN(TT, TT.state, new Set, wT)
        }(this, yT), null !== yT && this.nC?.(yT), rT.garbageCollectDeletedRefs(), yT
      }
      decodeResync(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
          offset: 0
        };
        this.resyncVisited = new Map, this.resyncDamaged = !1;
        try {
          return this.decode(TT, wT)
        } finally {
          this.resyncVisited = null
        }
      }
      skipCurrentStructure(TT, wT, NT) {
        null !== this.resyncVisited && (this.resyncDamaged = !0);
        const yT = {
          offset: wT.offset
        };
        for (; wT.offset < NT && (TT[wT.offset] !== dT || (yT.offset = wT.offset + 1, !this.root.refs.has(Dw.number(TT, yT))));) wT.offset++
      }
      getInstanceType(TT, wT, NT) {
        let dT;
        if (213 === TT[wT.offset]) {
          wT.offset++;
          const NT = Dw.number(TT, wT);
          dT = this.context.get(NT)
        }
        return dT || NT
      }
      createInstanceOfType(TT) {
        return TT.initializeForDecoder()
      }
      removeChildRefs(TT, wT) {
        const NT = "string" !== typeof TT[RT],
          dT = TT[YT];
        TT.forEach(((rT, xT) => {
          wT?.push({
            ref: TT,
            refId: dT,
            op: yT.DELETE,
            field: xT,
            value: void 0,
            previousValue: rT
          }), NT && this.root.removeRef(rT[YT])
        }))
      }
    }
    const Qd = bd({
        min: Bd.float64(),
        max: Bd.float64(),
        bits: Bd.uint8(),
        mode: Bd.uint8()
      }, "QuantizedDescriptor"),
      Hd = bd({
        name: Bd.string(),
        type: Bd.string(),
        referencedType: Bd.number(),
        childPrimitive: Bd.string(),
        quantized: Bd.ref(Qd).optional()
      }, "ReflectionField"),
      Ty = bd({
        id: Bd.number(),
        extendsId: Bd.number(),
        fields: Bd.array(Hd)
      }, "ReflectionType"),
      wy = bd({
        types: Bd.array(Ty),
        rootType: Bd.number()
      }, "Reflection");

    function Ny(TT) {
      const wT = TT.root,
        NT = wT.callbacks,
        dT = new WeakMap;
      let rT;

      function xT(TT, NT) {
        let oT = NT.instance?.constructor[Symbol.metadata] || TT,
          VT = NT.instance && "function" === typeof NT.instance.forEach || TT && !ed.is(TT);
        if (oT && !VT) {
          const TT = function(TT, yT, xT, GT) {
            return GT && void 0 !== NT.instance[yT] && !dT.has(rT) && xT(NT.instance[yT], void 0), wT.addCallback(TT[YT], yT, xT)
          };
          return new Proxy({
            listen: function(wT, yT) {
              let xT = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
              if (NT.instance) return TT(NT.instance, wT, yT, xT);
              {
                let YT = () => {};
                return NT.onInstanceAvailable(((NT, GT) => {
                  YT = TT(NT, wT, yT, xT && GT && !dT.has(rT))
                })), () => YT()
              }
            },
            onChange: function(TT) {
              return wT.addCallback(NT.instance[YT], yT.REPLACE, TT)
            },
            bindTo: function(TT, dT) {
              return dT || (dT = Object.keys(oT).map((TT => oT[TT].name))), wT.addCallback(NT.instance[YT], yT.REPLACE, (() => {
                dT.forEach((wT => TT[wT] = NT.instance[wT]))
              }))
            }
          }, {
            get(TT, wT) {
              const dT = oT[oT[wT]];
              if (dT) {
                const TT = NT.instance?.[wT],
                  yT = dT => {
                    const yT = GT(NT.instance).listen(wT, ((TT, wT) => {
                      dT(TT, !1), yT?.()
                    }), !1);
                    void 0 !== TT?.[YT] && dT(TT, !0)
                  };
                return xT(dT.type, {
                  instance: void 0 !== TT?.[YT] && TT,
                  parentInstance: NT.instance,
                  onInstanceAvailable: yT
                })
              }
              return TT[wT]
            },
            has: (TT, wT) => void 0 !== oT[wT],
            set(TT, wT, NT) {
              throw new Error("not allowed")
            },
            deleteProperty(TT, wT) {
              throw new Error("not allowed")
            }
          })
        } {
          const TT = function(TT, NT, xT) {
              return xT && TT.forEach(((TT, wT) => NT(TT, wT))), wT.addCallback(TT[YT], yT.ADD, ((TT, wT) => {
                dT.set(NT, !0), rT = NT, NT(TT, wT), dT.delete(NT), rT = void 0
              }))
            },
            xT = function(TT, NT) {
              return wT.addCallback(TT[YT], yT.DELETE, NT)
            },
            GT = function(TT, NT) {
              return wT.addCallback(TT[YT], yT.REPLACE, NT)
            };
          return new Proxy({
            OE: function(wT) {
              let yT = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
              if (NT.instance) return TT(NT.instance, wT, yT && !dT.has(rT));
              if (NT.onInstanceAvailable) {
                let xT = () => {};
                return NT.onInstanceAvailable(((NT, YT) => {
                  xT = TT(NT, wT, yT && YT && !dT.has(rT))
                })), () => xT()
              }
            },
            iJ: function(TT) {
              if (NT.instance) return xT(NT.instance, TT);
              if (NT.onInstanceAvailable) {
                let wT = () => {};
                return NT.onInstanceAvailable((NT => {
                  wT = xT(NT, TT)
                })), () => wT()
              }
            },
            onChange: function(TT) {
              if (NT.instance) return GT(NT.instance, TT);
              if (NT.onInstanceAvailable) {
                let wT = () => {};
                return NT.onInstanceAvailable((NT => {
                  wT = GT(NT, TT)
                })), () => wT()
              }
            }
          }, {
            get(TT, wT) {
              if (!TT[wT]) throw new Error(`Can't access '${wT}' through callback proxy. access the instance directly.`);
              return TT[wT]
            },
            has: (TT, wT) => void 0 !== TT[wT],
            set(TT, wT, NT) {
              throw new Error("not allowed")
            },
            deleteProperty(TT, wT) {
              throw new Error("not allowed")
            }
          })
        }
      }

      function GT(TT) {
        return xT(void 0, {
          instance: TT
        })
      }
      return TT.nC = function(TT) {
        const wT = new Set;
        for (let dT = 0, rT = TT.length; dT < rT; dT++) {
          const rT = TT[dT],
            xT = rT.refId,
            GT = rT.ref,
            oT = NT[xT];
          if (oT) {
            if ((rT.op & yT.DELETE) === yT.DELETE && ed.isSchema(rT.previousValue)) {
              const TT = NT[rT.previousValue[YT]]?.[yT.DELETE];
              for (let wT = TT?.length - 1; wT >= 0; wT--) TT[wT]()
            }
            if (ed.isSchema(GT)) {
              if (!wT.has(xT)) {
                const TT = oT?.[yT.REPLACE];
                for (let wT = TT?.length - 1; wT >= 0; wT--) TT[wT]()
              }
              if (oT.hasOwnProperty(rT.field)) {
                const TT = oT[rT.field];
                for (let wT = TT?.length - 1; wT >= 0; wT--) TT[wT](rT.value, rT.previousValue)
              }
            } else {
              if ((rT.op & yT.DELETE) === yT.DELETE) {
                if (void 0 !== rT.previousValue) {
                  const TT = oT[yT.DELETE];
                  for (let wT = TT?.length - 1; wT >= 0; wT--) TT[wT](rT.previousValue, rT.dynamicIndex ?? rT.field)
                }
                if ((rT.op & yT.ADD) === yT.ADD) {
                  const TT = oT[yT.ADD];
                  for (let wT = TT?.length - 1; wT >= 0; wT--) TT[wT](rT.value, rT.dynamicIndex ?? rT.field)
                }
              } else if ((rT.op & yT.ADD) === yT.ADD && rT.previousValue !== rT.value) {
                const TT = oT[yT.ADD];
                for (let wT = TT?.length - 1; wT >= 0; wT--) TT[wT](rT.value, rT.dynamicIndex ?? rT.field)
              }
              if (rT.value !== rT.previousValue && (void 0 !== rT.value || void 0 !== rT.previousValue)) {
                const TT = oT[yT.REPLACE];
                for (let wT = TT?.length - 1; wT >= 0; wT--) TT[wT](rT.value, rT.dynamicIndex ?? rT.field)
              }
            }
            wT.add(xT)
          }
        }
      }, GT
    }

    function dy(TT, wT) {
      TT.nC = wT
    }
    wy.encode = function(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        offset: 0
      };
      const NT = TT.context,
        dT = new wy,
        yT = new Od(dT),
        rT = NT.schemas.get(TT.state.constructor);
      rT > 0 && (dT.rootType = rT);
      const xT = new Set,
        YT = {},
        GT = TT => {
          if (void 0 === TT.extendsId || xT.has(TT.extendsId)) {
            xT.add(TT.id), dT.types.push(TT);
            const wT = YT[TT.id];
            void 0 !== wT && (delete YT[TT.id], wT.forEach((TT => GT(TT))))
          } else void 0 === YT[TT.extendsId] && (YT[TT.extendsId] = []), YT[TT.extendsId].push(TT)
        };
      NT.schemas.forEach(((TT, wT) => {
        const dT = new Ty;
        dT.id = Number(TT);
        const yT = Object.getPrototypeOf(wT);
        yT !== ed && (dT.extendsId = NT.schemas.get(yT));
        const rT = wT[Symbol.metadata];
        if (rT !== yT[Symbol.metadata]) {
          const TT = rT[lT] ?? -1;
          for (let wT = 0; wT <= TT; wT++) {
            const TT = rT[wT];
            if (void 0 === TT) continue;
            const yT = TT.name;
            if (!Object.prototype.hasOwnProperty.call(rT, yT)) continue;
            const xT = new Hd;
            let YT;
            if (xT.name = yT, "string" === typeof TT.type) YT = TT.type;
            else if (Pw(TT.type)) {
              const wT = TT.type.quantized;
              YT = "quantized";
              const NT = new Qd;
              NT.min = wT.min, NT.max = wT.max, NT.bits = wT.bits, NT.mode = wT.wrap ? 1 : 0, xT.quantized = NT
            } else {
              let wT;
              ed.is(TT.type) ? (YT = "ref", wT = TT.type) : (YT = Object.keys(TT.type)[0], "string" === typeof TT.type[YT] ? xT.childPrimitive = TT.type[YT] : wT = TT.type[YT]), xT.referencedType = wT ? NT.getTypeId(wT) : -1
            }
            xT.type = YT, dT.fields.push(xT)
          }
        }
        GT(dT)
      }));
      for (const oT in YT) YT[oT].forEach((TT => dT.types.push(TT)));
      return yT.encodeAll(wT).slice(0, wT.offset)
    }, wy.decode = function(TT, wT) {
      const NT = new wy;
      new td(NT).decode(TT, wT);
      const dT = new aw;
      NT.types.forEach((TT => {
        const wT = dT.get(TT.extendsId) ?? ed,
          NT = class extends wT {};
        aw.register(NT), dT.add(NT, TT.id)
      }), {});
      NT.types.forEach((TT => {
        const wT = dT.get(TT.id),
          yT = Zw.initialize(wT),
          rT = [];
        let xT = TT;
        do {
          rT.push(xT), xT = NT.types.find((TT => TT.id === xT.extendsId))
        } while (xT);
        let YT = 0;
        rT.reverse().forEach((TT => {
          ((TT, wT, NT) => {
            wT.fields.forEach(((wT, yT) => {
              const rT = NT + yT;
              if (void 0 !== wT.quantized) {
                const NT = wT.quantized;
                Zw.addField(TT, rT, wT.name, {
                  quantized: jw({
                    min: NT.min,
                    max: NT.max,
                    bits: NT.bits,
                    mode: 1 === NT.mode ? "wrap" : "clamp"
                  })
                })
              } else if (void 0 !== wT.referencedType) {
                const NT = wT.type,
                  yT = dT.get(wT.referencedType) ?? wT.childPrimitive;
                "ref" === NT ? Zw.addField(TT, rT, wT.name, yT) : Zw.addField(TT, rT, wT.name, {
                  [NT]: yT
                })
              } else Zw.addField(TT, rT, wT.name, wT.type)
            }))
          })(yT, TT, YT), YT += TT.fields.length
        }))
      }));
      const yT = new(dT.get(NT.rootType || 0));
      return new td(yT, dT)
    }, wy.makeEncodable = function(TT) {
      const wT = TT[Symbol.metadata];
      if (!wT) return TT;
      const NT = wT[lT];
      if (void 0 === NT) return TT;
      for (let dT = 0; dT <= NT; dT++) {
        const NT = wT[dT];
        NT && Zw.defineField(TT, wT, dT, NT.name, NT.type)
      }
      return Object.prototype.hasOwnProperty.call(TT, XT) && delete TT[XT], TT
    };
    class yy {
      jh;
      uniqueRefIds = new Set;
      isTriggering = !1;
      constructor(TT) {
        this.jh = TT, this.jh.nC = this.nC.bind(this)
      }
      get callbacks() {
        return this.jh.root.callbacks
      }
      get state() {
        return this.jh.state
      }
      addCallback(TT, wT, NT) {
        return this.jh.root.addCallback(TT, wT, NT)
      }
      addCallbackOrWaitCollectionAvailable(TT, wT, NT, dT) {
        let rT = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
          xT = () => {};
        const GT = () => xT(),
          oT = TT[wT];
        if (oT && void 0 !== oT[YT]) return rT = rT && !1 === this.isTriggering, NT === yT.ADD && rT && oT.forEach(((TT, wT) => {
          dT(TT, wT)
        })), this.addCallback(oT[YT], NT, dT);
        {
          let yT;
          return yT = this.addCallback(TT[YT], wT, ((TT, wT) => {
            null !== TT && void 0 !== TT && (yT(), xT = this.addCallback(TT[YT], NT, dT))
          })), xT = yT, GT
        }
      }
      listen() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.listenInstance(this.state, arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2]) : this.listenInstance(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], arguments.length <= 2 ? void 0 : arguments[2], arguments.length <= 3 ? void 0 : arguments[3])
      }
      listenInstance(TT, wT, NT) {
        let dT = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        dT = dT && !1 === this.isTriggering;
        const yT = TT[wT];
        return dT && null !== yT && void 0 !== yT && NT(yT, void 0), this.addCallback(TT[YT], wT, NT)
      }
      onChange() {
        if (2 === arguments.length && "string" !== typeof(arguments.length <= 0 ? void 0 : arguments[0])) {
          const TT = arguments.length <= 0 ? void 0 : arguments[0],
            wT = arguments.length <= 1 ? void 0 : arguments[1];
          return this.addCallback(TT[YT], yT.REPLACE, wT)
        }
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], yT.REPLACE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], yT.REPLACE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      OE() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], yT.ADD, arguments.length <= 1 ? void 0 : arguments[1], !1 !== (arguments.length <= 2 ? void 0 : arguments[2])) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], yT.ADD, arguments.length <= 2 ? void 0 : arguments[2], !1 !== (arguments.length <= 3 ? void 0 : arguments[3]))
      }
      iJ() {
        return "string" === typeof(arguments.length <= 0 ? void 0 : arguments[0]) ? this.addCallbackOrWaitCollectionAvailable(this.state, arguments.length <= 0 ? void 0 : arguments[0], yT.DELETE, arguments.length <= 1 ? void 0 : arguments[1]) : this.addCallbackOrWaitCollectionAvailable(arguments.length <= 0 ? void 0 : arguments[0], arguments.length <= 1 ? void 0 : arguments[1], yT.DELETE, arguments.length <= 2 ? void 0 : arguments[2])
      }
      bindTo(TT, wT, NT) {
        let dT = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        const rT = TT.constructor[Symbol.metadata];
        NT || (NT = Object.keys(rT).filter((TT => !isNaN(Number(TT)))).map((TT => rT[TT].name)));
        const xT = () => {
          for (const dT of NT) {
            const NT = TT[dT];
            void 0 !== NT && (wT[dT] = NT)
          }
        };
        return dT && xT(), this.addCallback(TT[YT], yT.REPLACE, xT)
      }
      nC(TT) {
        this.uniqueRefIds.clear(), this.isTriggering = !0;
        for (let wT = 0, NT = TT.length; wT < NT; wT++) {
          const NT = TT[wT],
            dT = NT.refId,
            rT = NT.ref,
            xT = this.callbacks[dT];
          if (xT) {
            if ((NT.op & yT.DELETE) === yT.DELETE && ed.isSchema(NT.previousValue)) {
              const TT = NT.previousValue[YT],
                wT = this.callbacks[TT]?.[yT.DELETE];
              if (wT)
                for (let NT = wT.length - 1; NT >= 0; NT--) try {
                  wT[NT]()
                } catch (Gy) {
                  console.error(Gy)
                }
            }
            if (ed.isSchema(rT)) {
              if (!this.uniqueRefIds.has(dT)) {
                const TT = xT[yT.REPLACE];
                if (TT)
                  for (let wT = TT.length - 1; wT >= 0; wT--) try {
                    TT[wT]()
                  } catch (Gy) {
                    console.error(Gy)
                  }
              }
              const TT = xT[NT.field];
              if (TT)
                for (let wT = TT.length - 1; wT >= 0; wT--) try {
                  TT[wT](NT.value, NT.previousValue)
                } catch (Gy) {
                  console.error(Gy)
                }
            } else {
              const TT = NT.dynamicIndex ?? NT.field;
              if ((NT.op & yT.DELETE) === yT.DELETE) {
                if (void 0 !== NT.previousValue) {
                  const wT = xT[yT.DELETE];
                  if (wT)
                    for (let dT = wT.length - 1; dT >= 0; dT--) try {
                      wT[dT](NT.previousValue, TT)
                    } catch (Gy) {
                      console.error(Gy)
                    }
                }
                if ((NT.op & yT.ADD) === yT.ADD) {
                  const wT = xT[yT.ADD];
                  if (wT)
                    for (let dT = wT.length - 1; dT >= 0; dT--) try {
                      wT[dT](NT.value, TT)
                    } catch (Gy) {
                      console.error(Gy)
                    }
                }
              } else if ((NT.op & yT.ADD) === yT.ADD && NT.previousValue !== NT.value) {
                const wT = xT[yT.ADD];
                if (wT)
                  for (let dT = wT.length - 1; dT >= 0; dT--) try {
                    wT[dT](NT.value, TT)
                  } catch (Gy) {
                    console.error(Gy)
                  }
              }
              if (NT.value !== NT.previousValue) {
                const wT = xT[yT.REPLACE];
                if (wT)
                  for (let dT = wT.length - 1; dT >= 0; dT--) try {
                    wT[dT](TT, NT.value)
                  } catch (Gy) {
                    console.error(Gy)
                  }
              }
            }
            this.uniqueRefIds.add(dT)
          }
        }
        this.isTriggering = !1
      }
    }
    const ry = {
      get(TT) {
        if (TT instanceof td) return new yy(TT);
        if ("jh" in TT.fS) return new yy(TT.fS.jh);
        throw new Error("Invalid room or decoder")
      },
      getLegacy(TT) {
        if (TT instanceof td) return Ny(TT);
        if ("jh" in TT.fS) return Ny(TT.fS.jh);
        throw new Error("Invalid room or decoder")
      },
      getRawChanges: (TT, wT) => dy(TT, wT)
    };
    class xy {
      _free = [];
      _factory;
      _maxSize;
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this._factory = TT, this._maxSize = wT.maxSize ?? 1 / 0;
        const NT = wT.preallocate ?? 0;
        for (let dT = 0; dT < NT; dT++) this._free.push(TT())
      }
      acquire() {
        return this._free.length > 0 ? this._free.pop() : this._factory()
      }
      release(TT) {
        ed.reset(TT), this._free.length < this._maxSize && this._free.push(TT)
      }
      get size() {
        return this._free.length
      }
    }

    function Yy(TT) {
      return new xy((() => new TT), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
    }
    fw("map", {
      constructor: rd
    }), fw("array", {
      constructor: dd
    }), fw("set", {
      constructor: Yd
    }), fw("collection", {
      constructor: xd
    })
  },
  11927: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      __addDisposableResource: () => jT,
      __assign: () => rT,
      __asyncDelegator: () => UT,
      __asyncGenerator: () => XT,
      __asyncValues: () => lT,
      __await: () => kT,
      __awaiter: () => BT,
      __classPrivateFieldGet: () => iT,
      __classPrivateFieldIn: () => KT,
      __classPrivateFieldSet: () => cT,
      __createBinding: () => RT,
      __decorate: () => YT,
      __disposeResources: () => qT,
      __esDecorate: () => oT,
      __exportStar: () => ST,
      __extends: () => yT,
      __generator: () => FT,
      __importDefault: () => ET,
      __importStar: () => LT,
      __makeTemplateObject: () => bT,
      __metadata: () => WT,
      __param: () => GT,
      __propKey: () => hT,
      __read: () => DT,
      __rest: () => xT,
      __rewriteRelativeImportExtension: () => zT,
      __runInitializers: () => VT,
      __setFunctionName: () => mT,
      __spread: () => MT,
      __spreadArray: () => fT,
      __spreadArrays: () => uT,
      __values: () => AT,
      default: () => sT
    });
    var dT = function(TT, wT) {
      return dT = Object.setPrototypeOf || {
        __proto__: []
      }
      instanceof Array && function(TT, wT) {
        TT.__proto__ = wT
      } || function(TT, wT) {
        for (var NT in wT) Object.prototype.hasOwnProperty.call(wT, NT) && (TT[NT] = wT[NT])
      }, dT(TT, wT)
    };

    function yT(TT, wT) {
      if ("function" !== typeof wT && null !== wT) throw new TypeError("Class extends value " + String(wT) + " is not a constructor or null");

      function NT() {
        this.constructor = TT
      }
      dT(TT, wT), TT.prototype = null === wT ? Object.create(wT) : (NT.prototype = wT.prototype, new NT)
    }
    var rT = function() {
      return rT = Object.assign || function(TT) {
        for (var wT, NT = 1, dT = arguments.length; NT < dT; NT++)
          for (var yT in wT = arguments[NT]) Object.prototype.hasOwnProperty.call(wT, yT) && (TT[yT] = wT[yT]);
        return TT
      }, rT.apply(this, arguments)
    };

    function xT(TT, wT) {
      var NT = {};
      for (var dT in TT) Object.prototype.hasOwnProperty.call(TT, dT) && wT.indexOf(dT) < 0 && (NT[dT] = TT[dT]);
      if (null != TT && "function" === typeof Object.getOwnPropertySymbols) {
        var yT = 0;
        for (dT = Object.getOwnPropertySymbols(TT); yT < dT.length; yT++) wT.indexOf(dT[yT]) < 0 && Object.prototype.propertyIsEnumerable.call(TT, dT[yT]) && (NT[dT[yT]] = TT[dT[yT]])
      }
      return NT
    }

    function YT(TT, wT, NT, dT) {
      var yT, rT = arguments.length,
        xT = rT < 3 ? wT : null === dT ? dT = Object.getOwnPropertyDescriptor(wT, NT) : dT;
      if ("object" === typeof Reflect && "function" === typeof Reflect.decorate) xT = Reflect.decorate(TT, wT, NT, dT);
      else
        for (var YT = TT.length - 1; YT >= 0; YT--)(yT = TT[YT]) && (xT = (rT < 3 ? yT(xT) : rT > 3 ? yT(wT, NT, xT) : yT(wT, NT)) || xT);
      return rT > 3 && xT && Object.defineProperty(wT, NT, xT), xT
    }

    function GT(TT, wT) {
      return function(NT, dT) {
        wT(NT, dT, TT)
      }
    }

    function oT(TT, wT, NT, dT, yT, rT) {
      function xT(TT) {
        if (void 0 !== TT && "function" !== typeof TT) throw new TypeError("Function expected");
        return TT
      }
      for (var YT, GT = dT.kind, oT = "getter" === GT ? "get" : "setter" === GT ? "set" : "value", VT = !wT && TT ? dT.static ? TT : TT.prototype : null, hT = wT || (VT ? Object.getOwnPropertyDescriptor(VT, dT.name) : {}), mT = !1, WT = NT.length - 1; WT >= 0; WT--) {
        var BT = {};
        for (var FT in dT) BT[FT] = "access" === FT ? {} : dT[FT];
        for (var FT in dT.access) BT.access[FT] = dT.access[FT];
        BT.addInitializer = function(TT) {
          if (mT) throw new TypeError("Cannot add initializers after decoration has completed");
          rT.push(xT(TT || null))
        };
        var RT = (0, NT[WT])("accessor" === GT ? {
          get: hT.get,
          set: hT.set
        } : hT[oT], BT);
        if ("accessor" === GT) {
          if (void 0 === RT) continue;
          if (null === RT || "object" !== typeof RT) throw new TypeError("Object expected");
          (YT = xT(RT.get)) && (hT.get = YT), (YT = xT(RT.set)) && (hT.set = YT), (YT = xT(RT.init)) && yT.unshift(YT)
        } else(YT = xT(RT)) && ("field" === GT ? yT.unshift(YT) : hT[oT] = YT)
      }
      VT && Object.defineProperty(VT, dT.name, hT), mT = !0
    }

    function VT(TT, wT, NT) {
      for (var dT = arguments.length > 2, yT = 0; yT < wT.length; yT++) NT = dT ? wT[yT].call(TT, NT) : wT[yT].call(TT);
      return dT ? NT : void 0
    }

    function hT(TT) {
      return "symbol" === typeof TT ? TT : "".concat(TT)
    }

    function mT(TT, wT, NT) {
      return "symbol" === typeof wT && (wT = wT.description ? "[".concat(wT.description, "]") : ""), Object.defineProperty(TT, "name", {
        configurable: !0,
        value: NT ? "".concat(NT, " ", wT) : wT
      })
    }

    function WT(TT, wT) {
      if ("object" === typeof Reflect && "function" === typeof Reflect.metadata) return Reflect.metadata(TT, wT)
    }

    function BT(TT, wT, NT, dT) {
      return new(NT || (NT = Promise))((function(yT, rT) {
        function xT(TT) {
          try {
            GT(dT.next(TT))
          } catch (wT) {
            rT(wT)
          }
        }

        function YT(TT) {
          try {
            GT(dT.throw(TT))
          } catch (wT) {
            rT(wT)
          }
        }

        function GT(TT) {
          var wT;
          TT.done ? yT(TT.value) : (wT = TT.value, wT instanceof NT ? wT : new NT((function(TT) {
            TT(wT)
          }))).then(xT, YT)
        }
        GT((dT = dT.apply(TT, wT || [])).next())
      }))
    }

    function FT(TT, wT) {
      var NT, dT, yT, rT = {
          label: 0,
          sent: function() {
            if (1 & yT[0]) throw yT[1];
            return yT[1]
          },
          trys: [],
          ops: []
        },
        xT = Object.create(("function" === typeof Iterator ? Iterator : Object).prototype);
      return xT.next = YT(0), xT.throw = YT(1), xT.return = YT(2), "function" === typeof Symbol && (xT[Symbol.iterator] = function() {
        return this
      }), xT;

      function YT(YT) {
        return function(GT) {
          return function(YT) {
            if (NT) throw new TypeError("Generator is already executing.");
            for (; xT && (xT = 0, YT[0] && (rT = 0)), rT;) try {
              if (NT = 1, dT && (yT = 2 & YT[0] ? dT.return : YT[0] ? dT.throw || ((yT = dT.return) && yT.call(dT), 0) : dT.next) && !(yT = yT.call(dT, YT[1])).done) return yT;
              switch (dT = 0, yT && (YT = [2 & YT[0], yT.value]), YT[0]) {
                case 0:
                case 1:
                  yT = YT;
                  break;
                case 4:
                  return rT.label++, {
                    value: YT[1],
                    done: !1
                  };
                case 5:
                  rT.label++, dT = YT[1], YT = [0];
                  continue;
                case 7:
                  YT = rT.ops.pop(), rT.trys.pop();
                  continue;
                default:
                  if (!(yT = (yT = rT.trys).length > 0 && yT[yT.length - 1]) && (6 === YT[0] || 2 === YT[0])) {
                    rT = 0;
                    continue
                  }
                  if (3 === YT[0] && (!yT || YT[1] > yT[0] && YT[1] < yT[3])) {
                    rT.label = YT[1];
                    break
                  }
                  if (6 === YT[0] && rT.label < yT[1]) {
                    rT.label = yT[1], yT = YT;
                    break
                  }
                  if (yT && rT.label < yT[2]) {
                    rT.label = yT[2], rT.ops.push(YT);
                    break
                  }
                  yT[2] && rT.ops.pop(), rT.trys.pop();
                  continue
              }
              YT = wT.call(TT, rT)
            } catch (GT) {
              YT = [6, GT], dT = 0
            } finally {
              NT = yT = 0
            }
            if (5 & YT[0]) throw YT[1];
            return {
              value: YT[0] ? YT[1] : void 0,
              done: !0
            }
          }([YT, GT])
        }
      }
    }
    var RT = Object.create ? function(TT, wT, NT, dT) {
      void 0 === dT && (dT = NT);
      var yT = Object.getOwnPropertyDescriptor(wT, NT);
      yT && !("get" in yT ? !wT.__esModule : yT.writable || yT.configurable) || (yT = {
        enumerable: !0,
        get: function() {
          return wT[NT]
        }
      }), Object.defineProperty(TT, dT, yT)
    } : function(TT, wT, NT, dT) {
      void 0 === dT && (dT = NT), TT[dT] = wT[NT]
    };

    function ST(TT, wT) {
      for (var NT in TT) "default" === NT || Object.prototype.hasOwnProperty.call(wT, NT) || RT(wT, TT, NT)
    }

    function AT(TT) {
      var wT = "function" === typeof Symbol && Symbol.iterator,
        NT = wT && TT[wT],
        dT = 0;
      if (NT) return NT.call(TT);
      if (TT && "number" === typeof TT.length) return {
        next: function() {
          return TT && dT >= TT.length && (TT = void 0), {
            value: TT && TT[dT++],
            done: !TT
          }
        }
      };
      throw new TypeError(wT ? "Object is not iterable." : "Symbol.iterator is not defined.")
    }

    function DT(TT, wT) {
      var NT = "function" === typeof Symbol && TT[Symbol.iterator];
      if (!NT) return TT;
      var dT, yT, rT = NT.call(TT),
        xT = [];
      try {
        for (;
          (void 0 === wT || wT-- > 0) && !(dT = rT.next()).done;) xT.push(dT.value)
      } catch (YT) {
        yT = {
          error: YT
        }
      } finally {
        try {
          dT && !dT.done && (NT = rT.return) && NT.call(rT)
        } finally {
          if (yT) throw yT.error
        }
      }
      return xT
    }

    function MT() {
      for (var TT = [], wT = 0; wT < arguments.length; wT++) TT = TT.concat(DT(arguments[wT]));
      return TT
    }

    function uT() {
      for (var TT = 0, wT = 0, NT = arguments.length; wT < NT; wT++) TT += arguments[wT].length;
      var dT = Array(TT),
        yT = 0;
      for (wT = 0; wT < NT; wT++)
        for (var rT = arguments[wT], xT = 0, YT = rT.length; xT < YT; xT++, yT++) dT[yT] = rT[xT];
      return dT
    }

    function fT(TT, wT, NT) {
      if (NT || 2 === arguments.length)
        for (var dT, yT = 0, rT = wT.length; yT < rT; yT++) !dT && yT in wT || (dT || (dT = Array.prototype.slice.call(wT, 0, yT)), dT[yT] = wT[yT]);
      return TT.concat(dT || Array.prototype.slice.call(wT))
    }

    function kT(TT) {
      return this instanceof kT ? (this.v = TT, this) : new kT(TT)
    }

    function XT(TT, wT, NT) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var dT, yT = NT.apply(TT, wT || []),
        rT = [];
      return dT = Object.create(("function" === typeof AsyncIterator ? AsyncIterator : Object).prototype), xT("next"), xT("throw"), xT("return", (function(TT) {
        return function(wT) {
          return Promise.resolve(wT).then(TT, oT)
        }
      })), dT[Symbol.asyncIterator] = function() {
        return this
      }, dT;

      function xT(TT, wT) {
        yT[TT] && (dT[TT] = function(wT) {
          return new Promise((function(NT, dT) {
            rT.push([TT, wT, NT, dT]) > 1 || YT(TT, wT)
          }))
        }, wT && (dT[TT] = wT(dT[TT])))
      }

      function YT(TT, wT) {
        try {
          (NT = yT[TT](wT)).value instanceof kT ? Promise.resolve(NT.value.v).then(GT, oT) : VT(rT[0][2], NT)
        } catch (dT) {
          VT(rT[0][3], dT)
        }
        var NT
      }

      function GT(TT) {
        YT("next", TT)
      }

      function oT(TT) {
        YT("throw", TT)
      }

      function VT(TT, wT) {
        TT(wT), rT.shift(), rT.length && YT(rT[0][0], rT[0][1])
      }
    }

    function UT(TT) {
      var wT, NT;
      return wT = {}, dT("next"), dT("throw", (function(TT) {
        throw TT
      })), dT("return"), wT[Symbol.iterator] = function() {
        return this
      }, wT;

      function dT(dT, yT) {
        wT[dT] = TT[dT] ? function(wT) {
          return (NT = !NT) ? {
            value: kT(TT[dT](wT)),
            done: !1
          } : yT ? yT(wT) : wT
        } : yT
      }
    }

    function lT(TT) {
      if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
      var wT, NT = TT[Symbol.asyncIterator];
      return NT ? NT.call(TT) : (TT = AT(TT), wT = {}, dT("next"), dT("throw"), dT("return"), wT[Symbol.asyncIterator] = function() {
        return this
      }, wT);

      function dT(NT) {
        wT[NT] = TT[NT] && function(wT) {
          return new Promise((function(dT, yT) {
            (function(TT, wT, NT, dT) {
              Promise.resolve(dT).then((function(wT) {
                TT({
                  value: wT,
                  done: NT
                })
              }), wT)
            })(dT, yT, (wT = TT[NT](wT)).done, wT.value)
          }))
        }
      }
    }

    function bT(TT, wT) {
      return Object.defineProperty ? Object.defineProperty(TT, "raw", {
        value: wT
      }) : TT.raw = wT, TT
    }
    var gT = Object.create ? function(TT, wT) {
        Object.defineProperty(TT, "default", {
          enumerable: !0,
          value: wT
        })
      } : function(TT, wT) {
        TT.default = wT
      },
      eT = function(TT) {
        return eT = Object.getOwnPropertyNames || function(TT) {
          var wT = [];
          for (var NT in TT) Object.prototype.hasOwnProperty.call(TT, NT) && (wT[wT.length] = NT);
          return wT
        }, eT(TT)
      };

    function LT(TT) {
      if (TT && TT.__esModule) return TT;
      var wT = {};
      if (null != TT)
        for (var NT = eT(TT), dT = 0; dT < NT.length; dT++) "default" !== NT[dT] && RT(wT, TT, NT[dT]);
      return gT(wT, TT), wT
    }

    function ET(TT) {
      return TT && TT.__esModule ? TT : {
        default: TT
      }
    }

    function iT(TT, wT, NT, dT) {
      if ("a" === NT && !dT) throw new TypeError("Private accessor was defined without a getter");
      if ("function" === typeof wT ? TT !== wT || !dT : !wT.has(TT)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
      return "m" === NT ? dT : "a" === NT ? dT.call(TT) : dT ? dT.value : wT.get(TT)
    }

    function cT(TT, wT, NT, dT, yT) {
      if ("m" === dT) throw new TypeError("Private method is not writable");
      if ("a" === dT && !yT) throw new TypeError("Private accessor was defined without a setter");
      if ("function" === typeof wT ? TT !== wT || !yT : !wT.has(TT)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
      return "a" === dT ? yT.call(TT, NT) : yT ? yT.value = NT : wT.set(TT, NT), NT
    }

    function KT(TT, wT) {
      if (null === wT || "object" !== typeof wT && "function" !== typeof wT) throw new TypeError("Cannot use 'in' operator on non-object");
      return "function" === typeof TT ? wT === TT : TT.has(wT)
    }

    function jT(TT, wT, NT) {
      if (null !== wT && void 0 !== wT) {
        if ("object" !== typeof wT && "function" !== typeof wT) throw new TypeError("Object expected.");
        var dT, yT;
        if (NT) {
          if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
          dT = wT[Symbol.asyncDispose]
        }
        if (void 0 === dT) {
          if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
          dT = wT[Symbol.dispose], NT && (yT = dT)
        }
        if ("function" !== typeof dT) throw new TypeError("Object not disposable.");
        yT && (dT = function() {
          try {
            yT.call(this)
          } catch (TT) {
            return Promise.reject(TT)
          }
        }), TT.stack.push({
          value: wT,
          dispose: dT,
          async: NT
        })
      } else NT && TT.stack.push({
        async: !0
      });
      return wT
    }
    var PT = "function" === typeof SuppressedError ? SuppressedError : function(TT, wT, NT) {
      var dT = new Error(NT);
      return dT.name = "SuppressedError", dT.error = TT, dT.suppressed = wT, dT
    };

    function qT(TT) {
      function wT(wT) {
        TT.error = TT.hasError ? new PT(wT, TT.error, "An error was suppressed during disposal.") : wT, TT.hasError = !0
      }
      var NT, dT = 0;
      return function yT() {
        for (; NT = TT.stack.pop();) try {
          if (!NT.async && 1 === dT) return dT = 0, TT.stack.push(NT), Promise.resolve().then(yT);
          if (NT.dispose) {
            var rT = NT.dispose.call(NT.value);
            if (NT.async) return dT |= 2, Promise.resolve(rT).then(yT, (function(TT) {
              return wT(TT), yT()
            }))
          } else dT |= 1
        } catch (xT) {
          wT(xT)
        }
        if (1 === dT) return TT.hasError ? Promise.reject(TT.error) : Promise.resolve();
        if (TT.hasError) throw TT.error
      }()
    }

    function zT(TT, wT) {
      return "string" === typeof TT && /^\.\.?\//.test(TT) ? TT.replace(/\.(tsx)$|((?:\.d)?)((?:\.[^./]+?)?)\.([cm]?)ts$/i, (function(TT, NT, dT, yT, rT) {
        return NT ? wT ? ".jsx" : ".js" : !dT || yT && rT ? dT + yT + "." + rT.toLowerCase() + "js" : TT
      })) : TT
    }
    const sT = {
      __extends: yT,
      __assign: rT,
      __rest: xT,
      __decorate: YT,
      __param: GT,
      __esDecorate: oT,
      __runInitializers: VT,
      __propKey: hT,
      __setFunctionName: mT,
      __metadata: WT,
      __awaiter: BT,
      __generator: FT,
      __createBinding: RT,
      __exportStar: ST,
      __values: AT,
      __read: DT,
      __spread: MT,
      __spreadArrays: uT,
      __spreadArray: fT,
      __await: kT,
      __asyncGenerator: XT,
      __asyncDelegator: UT,
      __asyncValues: lT,
      __makeTemplateObject: bT,
      __importStar: LT,
      __importDefault: ET,
      __classPrivateFieldGet: iT,
      __classPrivateFieldSet: cT,
      __classPrivateFieldIn: KT,
      __addDisposableResource: jT,
      __disposeResources: qT,
      __rewriteRelativeImportExtension: zT
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);