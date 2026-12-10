export const id = 120;
export const ids = [120];
export const modules = {
  7080: (ss, ws, Gs) => {
    Gs.d(ws, {
      $b: () => ns,
      Bb: () => ts,
      C: () => Ds,
      Cb: () => Vs,
      D: () => Es,
      F: () => Ks,
      Gb: () => Rs,
      Ib: () => Ms,
      J: () => us,
      L: () => cs,
      Lb: () => es,
      N: () => gs,
      O: () => ww,
      Ob: () => Is,
      Pb: () => Ws,
      Qb: () => fs,
      Rb: () => Ls,
      S: () => Ps,
      Sb: () => vs,
      U: () => xs,
      Ub: () => Ys,
      Wb: () => zs,
      Y: () => Us,
      Yb: () => Os,
      Z: () => Zs,
      Zb: () => Xs,
      _: () => bs,
      bb: () => rs,
      cc: () => sw,
      e: () => Cs,
      eb: () => os,
      h: () => ls,
      ib: () => Qs,
      jb: () => ks,
      k: () => is,
      kb: () => Bs,
      mb: () => Ts,
      n: () => ms,
      o: () => ds,
      ob: () => hs,
      pb: () => Hs,
      r: () => qs,
      tb: () => Ss,
      u: () => Fs,
      v: () => As,
      vb: () => Ns,
      xb: () => as,
      yb: () => ps,
      z: () => ys
    });
    const us = 32,
      ns = 33.333333333333336,
      cs = {
        AbiVersion: 0,
        Status: 1,
        LastError: 2,
        ErrorCount: 3,
        FrameIndex: 4,
        TicksRun: 5,
        TicksDropped: 6,
        Alpha: 7,
        NetOutPtr: 8,
        NetOutLen: 9,
        WorkerOutPtr: 10,
        WorkerOutLen: 11,
        EventsPtr: 12,
        EventsLen: 13,
        ScenePtr: 14,
        SceneLen: 15,
        TickIndex: 16,
        LastErrorDetail: 17,
        RenderPending: 18,
        GpuSampled: 19,
        GpuTimed: 20,
        GpuFrameUs: 21,
        TickUs: 22,
        RenderUs: 23,
        FirstView: 24,
        ChunksCancelled: 25,
        PingSent: 26,
        NetInKept: 27,
        FrameDraw: 28,
        Pacing: 29,
        PacingLagUs: 30,
        LoadSteps: 31
      },
      Es = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      Ks = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      bs = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      os = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      Zs = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16,
        WorldgenQueued: 128,
        WorldgenGenerated: 256
      },
      Us = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      Ps = 14,
      xs = {
        ChunksReceived: 0,
        ChunksStored: 1,
        JobsSent: 2,
        JobsDone: 3,
        JobsInFlight: 4,
        WorkersLive: 5,
        WorkersRetired: 6,
        ViewQueuedPrograms: 7,
        FirstViewLinkMs: 8,
        FirstViewTerrainMs: 9,
        FirstViewHeldMs: 10,
        FirstViewOtherMs: 11,
        FirstViewGaps: 12,
        FirstViewGapMs: 13
      },
      qs = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      ks = 8,
      Qs = 1,
      Ms = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6
      },
      ls = 6,
      Cs = 1,
      ms = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      gs = {
        KeyDown: 1,
        KeyUp: 2,
        MouseMove: 3,
        MouseDown: 4,
        MouseUp: 5,
        Wheel: 6,
        TouchStart: 7,
        TouchMove: 8,
        TouchEnd: 9,
        TouchCancel: 10,
        PointerLock: 11,
        Resize: 12,
        Focus: 13,
        Blur: 14,
        UiPrefs: 15,
        Binding: 16,
        UiCapture: 17,
        Sensitivity: 18,
        Joystick: 19,
        TouchButton: 20,
        TouchZone: 21,
        Options: 22,
        AntiCheat: 23,
        PadAction: 24,
        PadLook: 25,
        EnvPrefs: 32
      },
      rs = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      Ds = {
        RawMessage: 1,
        CoreErrors: 2,
        LocalHurt: 16,
        AttackHit: 17,
        HealthChanged: 18,
        LocalPlayerBound: 19,
        ConnectionState: 20,
        ReconnectGrace: 5,
        GameCalls: 96,
        JoinPreloadEnded: 6,
        LocalTeleported: 21,
        PhysicsType: 22,
        VehicleEffect: 23,
        InputAction: 24,
        ZoomChanged: 25,
        ZoomDisabled: 26,
        SendRefused: 27,
        KeepAliveDue: 28,
        GameCamera: 29,
        BhopDisabled: 30,
        TickEnd: 32,
        EntitySpawned: 33,
        EntityDespawned: 34,
        ChangeBlockFail: 39,
        ChangeBlockFailEnd: 46,
        InventoryEvent: 48,
        HeldItemChanged: 49,
        ShotDamage: 50,
        EnchantOffer: 51,
        UiEvent: 52,
        EntityInfoChanged: 53,
        ChunkSlot: 55,
        PlaySound: 40,
        SoundPos: 41,
        SoundSet: 42,
        SoundFade: 43,
        SoundStop: 44,
        SoundReset: 45,
        EnvLighting: 54,
        SkyImages: 64,
        ReplayFailed: 56,
        ReplayOption: 57,
        ReplayFilePart: 58,
        ReplayFileReady: 59,
        ReplayOpened: 60,
        ReplayUiEvent: 61,
        RecorderEvent: 62,
        Images: 128,
        ModelRequests: 129,
        ModelTaken: 130,
        RenderReload: 3,
        TerrainTexturesWanted: 4
      },
      ys = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      Fs = 4,
      zs = 4,
      Os = 65535,
      Is = {
        Open: 1,
        TooLarge: 2,
        NothingStaged: 3,
        NotPlayback: 4,
        NotOpen: 5,
        BadValue: 6,
        Crop: 7,
        NotLive: 8,
        ModuleLoad: 9,
        ModuleTrap: 10,
        Port: 11
      },
      es = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      Bs = 88,
      Hs = 0,
      Ts = 24,
      hs = 48,
      Ss = 80,
      ts = {
        FilePartDone: 526,
        FileDone: 527,
        Control: 528,
        Prefs: 529,
        Option: 530,
        FlyingText: 531,
        PlayerKilled: 532,
        Killfeed: 533,
        Session: 534
      },
      Rs = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      Ws = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      Vs = {
        RecordingStarted: 0,
        RecordingStopped: 1,
        RecordingDiscarded: 2,
        ClipSaved: 3,
        ClipEmpty: 4,
        ClippingNotOn: 5,
        Disallowed: 6,
        ClippingOn: 7,
        ClippingOff: 8,
        LimitReached: 9,
        ClipSettingsChanged: 10,
        SaveBusy: 11,
        CloseViewerFirst: 12,
        FileDiscarded: 13,
        SaveFailed: 14,
        RecordingTurnedOff: 15
      },
      Ls = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      ps = 65535,
      vs = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      Ys = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      as = 2,
      fs = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      Ns = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      Xs = {
        SkyTable: 600,
        SkyImagesReady: 601,
        SkyTableHeaderBytes: 8,
        SkyTableEntryBytes: 92,
        SkyImagesReadyBytes: 32,
        KindNone: 0,
        KindCustom: 1,
        KindEarth: 2,
        AddedId: 65534,
        MaxAdded: 32,
        CubeFaces: 6,
        Failed: 0
      },
      As = {
        Bytes: 88,
        Inclination: 0,
        Turbidity: 1,
        Luminance: 2,
        Rayleigh: 3,
        MieCoefficient: 4,
        MieDirectionalG: 5,
        Distance: 6,
        Azimuth: 7,
        Params: 8,
        SunPosition: 256,
        CameraOffsetX: 512,
        CameraOffsetY: 1024,
        CameraOffsetZ: 2048,
        Up: 4096,
        VertexTint: 8192,
        UseSunPosition: 16384,
        Dithering: 32768,
        InfiniteDistance: 65536,
        SunPositionAt: 32,
        CameraOffsetAt: 44,
        UpAt: 56,
        VertexTintAt: 68,
        PresentAt: 80,
        FlagsAt: 84
      },
      ds = {
        None: 0,
        InputOverCapacity: 1,
        InputTruncated: 2,
        InputUnknownKind: 3,
        InputNonFinite: 4,
        NetOverCapacity: 16,
        NetTruncated: 17,
        NetOversize: 18,
        NetBadKind: 19,
        NetConnUnknown: 20,
        NetConnBackwards: 21,
        WorkerOverCapacity: 32,
        WorkerTruncated: 33,
        WorkerUnknownKind: 34,
        TimeNonFinite: 48,
        TimeBackwards: 49,
        GameCallThrew: 50,
        ResumeUnconsumed: 51,
        CallLogMismatch: 52,
        TerrainTextureRefused: 53,
        TerrainTextureMissing: 54,
        ShaderPackRefused: 55,
        ReserveTooLarge: 64,
        ReserveFailed: 65,
        GrowFailed: 66,
        EventOversize: 80,
        OutputFull: 81,
        StateCorrupt: 128,
        OriginRefused: 129,
        CoreBusy: 138,
        WorldWorldgenRefused: 88,
        WorldWorldgenResultMalformed: 89,
        WorldBlockDataInvalid: 90,
        WorldNetDecode: 96,
        WorldChunkId: 97,
        WorldChunkVoxels: 98,
        WorldChunkLight: 99,
        WorldSendFailed: 100,
        WorldEditInvalid: 101,
        WorldPlayerInvalid: 102,
        WorldNoVoxels: 103,
        WorldStoreCorrupt: 224,
        WorldWorldgenTrapped: 226,
        WorldRegistryInvalid: 227,
        WorldStreamStartInvalid: 228,
        PresentationRigRefused: 160,
        PresentationSceneRefused: 161,
        PresentationModelMissing: 162,
        PresentationAnimDecode: 163,
        PresentationSettingDecode: 164,
        PresentationParticleDecode: 165,
        PresentationNodeUnknown: 166,
        PresentationStateFull: 167,
        PresentationBindingUnfit: 168,
        PresentationClipUnplayable: 169,
        PresentationObjectOpsDropped: 170,
        PresentationImageFailed: 171,
        PresentationDracoFailure: 144,
        NetNotGameRoom: 184,
        NetEnvelope: 185,
        NetMessageDecode: 186,
        NetNoHandshake: 187,
        NetRejoin: 188,
        NetHandshake: 189,
        NetSchemaDesync: 136,
        ReplicationUnknownType: 192,
        ReplicationBadId: 193,
        ReplicationFull: 194,
        ReplicationNamesFull: 195,
        ReplicationRosterFull: 196,
        ReplicationEffectsFull: 197,
        ReplicationNoDecoder: 198,
        ReplicationResetFailed: 137,
        OptionsMalformed: 56,
        OptionsRecordBad: 57,
        ItemsDeadlinesFull: 73,
        ItemsThrowablesFull: 75,
        ItemsSendLatchFull: 76,
        ItemsBadSlotJson: 77,
        ItemsUnknownItem: 78,
        ItemsMessageDecode: 79,
        ItemsRecipeBad: 82,
        ItemsSendFailed: 83,
        ItemsMarkerLost: 84,
        ItemsCallStackFull: 85,
        ItemsUiDropsFull: 272,
        ItemsReplayRefused: 273,
        ApiCmdUnknownKind: 67,
        ApiCmdBadLength: 68,
        ApiCmdTruncated: 69,
        ApiQueryBadArgs: 70,
        ApiScratchTooLarge: 71,
        AudioUnknownSound: 86,
        JobsRefused: 104,
        JobsResultMalformed: 105,
        JobsUnknownJob: 106,
        JobsWorkerIndexInvalid: 107,
        JobsWorkerOutFull: 108,
        JobsTablesRefused: 109,
        JobsVisInputRefused: 110,
        JobsKeyInvalid: 111,
        JobsTrapped: 288,
        JobsTrapGaveUp: 289,
        JobsTablesRetired: 290,
        JobsHeapGaveUp: 291,
        JobsTablesTrapped: 232,
        JobsWorkerTablesRefused: 233,
        EffectsUnknownPreset: 256,
        EffectsParticleCmdBad: 257,
        EffectsParticleKeysFull: 258,
        EffectsUnknownAnchor: 259,
        EffectsGrowingFull: 260,
        EffectsMessageDecode: 261,
        EnvUnknownSky: 264,
        EnvSkyTableBad: 265,
        EnvSkyRowsRefused: 266,
        EnvSkyReleasesLost: 267,
        EnvOverlayRowsRefused: 268,
        SendsSendRefused: 58,
        SendsSendMalformed: 59,
        SendsSendQueueFull: 60,
        SendsAntiCheatRecordBad: 61,
        SendsSendFailed: 62,
        RenderDeviceLost: 176,
        RenderSceneRowNotDrawn: 177,
        RenderChunkMeshNotDrawn: 178,
        RenderShaderPackNotRun: 179,
        RenderInternal: 180,
        RenderCaveCullingOff: 181,
        RenderGlErrorAfterRestore: 182,
        RenderSerialLinks: 183,
        RenderOutOfMemory: 200,
        RenderValidation: 201,
        RenderSurfaceUnusable: 202,
        RenderPipelineFailed: 203,
        RenderStateCorrupt: 204,
        RenderDeviceUnrecoverable: 205,
        PlayerMessageDecode: 112,
        PlayerMovementFailed: 113,
        PlayerPhysicsFailed: 114,
        PlayerConfirmQueueFull: 115,
        PlayerSendFailed: 116,
        PlayerBadPhysicsState: 117,
        PlayerBadOverride: 118,
        PlayerNonFinitePosition: 119,
        PlayerEventsFull: 120,
        PlayerMultiplierSetDropped: 121,
        CameraNonFinite: 126,
        CameraCmdBad: 127,
        CameraScriptedPoseRefused: 296,
        InputBadKey: 122,
        InputBadAction: 123,
        InputBadTouch: 124,
        InputEdgesFull: 125,
        ReplayDrops: 87,
        ReplayRecorderDrops: 304
      },
      is = 8,
      sw = {
        GameCodeMessage: 4,
        NewOtherEntitySettings: 23,
        NewClientOptions: 37,
        Chat: 64,
        ChatRemoved: 108,
        UiRequestPopup: 8,
        TaskProgress: 9,
        CustomKillfeed: 15,
        TopRightHelper: 24,
        NewUiRequest: 51,
        PlayerKilled: 61,
        OverShopInfo: 43,
        ShowShopTutorial: 76,
        SetCookie: 0,
        LeaveValues: 85,
        CustomAnalyticsEvent: 31,
        ProgressionEvent: 19,
        ResourceEvent: 22,
        LeaderboardResponse: 30,
        ResumeComplete: 105,
        ProgressBarUpdate: 33,
        RemoveMiddleScreenBar: 90,
        WorldVariation: 5,
        EditItemCraftingRecipes: 78
      },
      ww = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  7073: (ss, ws, Gs) => {
    Gs.d(ws, {
      $c: () => us.Cb,
      A: () => Es,
      Ab: () => as,
      Ac: () => ns.o,
      Ad: () => us.Wb,
      Bc: () => ls,
      Cb: () => uw,
      Cd: () => us.Yb,
      De: () => bs,
      E: () => Ts,
      Eb: () => is,
      Ec: () => Kw,
      Ed: () => us.$b,
      Fc: () => us.kb,
      G: () => Qw,
      Gd: () => cs,
      Ge: () => Rs,
      Hb: () => us.S,
      Hc: () => us.mb,
      Jc: () => us.ob,
      Jd: () => Ms,
      K: () => sw,
      Kb: () => nw,
      Kd: () => Uw,
      Ke: () => Cw,
      Lc: () => us.pb,
      M: () => us.o,
      Me: () => qs,
      Nd: () => Ls,
      Ob: () => Jw,
      Oc: () => us.tb,
      Od: () => vs,
      P: () => os,
      Pc: () => us.yb,
      Pd: () => Vs,
      Sb: () => us.U,
      Sc: () => Mw,
      T: () => us.r,
      Td: () => fs,
      Ub: () => us._,
      Vc: () => xw,
      W: () => Gw,
      X: () => us.u,
      Xb: () => ns.h,
      Xc: () => jw,
      Zc: () => us.Bb,
      _: () => ds,
      _b: () => Fs,
      _d: () => Ys,
      ac: () => Ws,
      b: () => Ew,
      bd: () => us.Gb,
      c: () => Qs,
      cb: () => us.C,
      cd: () => ww,
      ce: () => Xs,
      db: () => us.D,
      eb: () => us.F,
      ec: () => Bs,
      f: () => ks,
      fc: () => Is,
      fe: () => Ns,
      gd: () => us.Lb,
      he: () => Zw,
      i: () => Pw,
      ib: () => Us,
      ic: () => us.bb,
      id: () => us.Ob,
      je: () => lw,
      ke: () => gs,
      ld: () => us.Pb,
      m: () => zs,
      mb: () => Cs,
      mc: () => Hs,
      nb: () => us.J,
      oe: () => As,
      pb: () => us.L,
      pd: () => us.Rb,
      q: () => ys,
      qc: () => rs,
      rc: () => ow,
      re: () => ts,
      sb: () => ps,
      sd: () => us.Sb,
      t: () => us.k,
      td: () => us.Ub,
      ub: () => bw,
      uc: () => ms,
      v: () => kw,
      ve: () => Ss,
      w: () => es,
      xd: () => Ps,
      yb: () => Zs,
      yc: () => qw,
      yd: () => Os,
      zb: () => us.N,
      ze: () => hs
    });
    var us = Gs(7080),
      ns = Gs(3853);
    const cs = Math.round(1e3 / us.$b),
      Es = 4,
      Ks = 2;

    function bs() {
      return crypto.getRandomValues(new Uint32Array(Ks))
    }
    const os = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      Zs = 16,
      Us = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      Ps = 3,
      xs = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function qs(ss) {
      return (ss.nametagsHidden ? Ds.NametagsHidden : 0) | (ss.crouchToggle ? Ds.CrouchToggle : 0) | (ss.bhopDisabled ? Ds.BhopDisabled : 0) | (ss.disableBobbing ? Ds.DisableBobbing : 0) | (ss.hitFreezeOff ? Ds.HitFreezeOff : 0) | (ss.hitFreezeFull ? Ds.HitFreezeFull : 0) | (null !== ss.ezTowering ? Ds.EzTowering : 0) | ("jump" === ss.ezTowering ? Ds.EzTowerJump : 0) | (ss.ezBridging ? Ds.EzBridging : 0) | (ss.showChunkBorders ? Ds.ShowChunkBorders : 0) | (ss.touchWalk ? Ds.TouchWalk : 0) | (ss.edgeGuard ? Ds.EdgeGuard : 0) | (ss.edgeGuardLong ? Ds.EdgeGuardLong : 0)
    }
    const ks = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      Qs = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      Ms = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      ls = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      Cs = 5,
      ms = 4294967295;

    function gs(ss) {
      const ws = {
        off: 0,
        lit: xs.CellLight,
        all: xs.CellLight | xs.CellLightUnlit
      } [ss.cellLight];
      return (ss.showFog ? xs.ShowFog : 0) | (ss.lighting ? xs.Lighting : 0) | (ss.chunkFade ? xs.ChunkFade : 0) | ws
    }
    const rs = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      Ds = {
        NametagsHidden: 1,
        CrouchToggle: 2,
        BhopDisabled: 4,
        DisableBobbing: 8,
        EzTowering: 16,
        EzBridging: 32,
        ShowChunkBorders: 64,
        TouchWalk: 128,
        EdgeGuard: 256,
        EdgeGuardLong: 512,
        EzTowerJump: 1024,
        HitFreezeOff: 2048,
        HitFreezeFull: 4096,
        All: 8191
      },
      ys = {
        Release: 1,
        KeepTouches: 2
      },
      Fs = {
        Point: 1,
        Stamped: 2
      },
      zs = {
        Add: 1,
        Clear: 2
      },
      Os = 1,
      Is = 8,
      es = 16777215,
      Bs = 4,
      Hs = {
        Resume: 1
      },
      Ts = {
        Held: 1
      };

    function hs(ss, ws) {
      return (ss | ws << 8) >>> 0
    }

    function Ss(ss) {
      return 255 & ss
    }

    function ts(ss) {
      return ss >>> 8
    }

    function Rs(ss) {
      return ss + 3 & -4
    }
    const Ws = 16777216,
      Vs = 20;
    const Ls = 8,
      ps = 8,
      vs = 16777216,
      Ys = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      as = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      fs = 16,
      Ns = {
        Lost: 0,
        Gone: 1
      },
      Xs = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function As(ss) {
      return ss === Xs.WorldgenSeed || ss === Xs.Generate
    }
    const ds = 4,
      is = 99,
      sw = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      ww = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      Gw = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      uw = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      nw = 12,
      Ew = 16,
      Jw = 4,
      Kw = 12,
      jw = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      bw = 4,
      ow = 8,
      Zw = 8,
      Uw = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      Pw = {
        Crit: 1,
        HitSelf: 2
      },
      xw = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      qw = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      kw = 12,
      Qw = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      Mw = 67108864;

    function lw(ss) {
      for (const [ws, Gs] of Object.entries(us.o))
        if (Gs === ss) return ws;
      return `Unknown${ss}`
    }

    function Cw(ss) {
      return {
        status: ss[us.L.Status],
        lastError: ss[us.L.LastError],
        lastErrorDetail: ss[us.L.LastErrorDetail],
        errorCount: ss[us.L.ErrorCount],
        frameIndex: ss[us.L.FrameIndex],
        tickIndex: ss[us.L.TickIndex],
        renderPending: ss[us.L.RenderPending],
        firstView: ss[us.L.FirstView],
        chunksCancelled: ss[us.L.ChunksCancelled]
      }
    }
  },
  7064: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Es,
      h: () => cs,
      l: () => ns
    });
    var us = Gs(7073);

    function ns(ss) {
      return "none" !== ss
    }

    function cs(ss, ws) {
      if (!ss) return "none";
      switch (ws) {
        case us.eb.Drawn:
          return "drawn";
        case us.eb.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function Es(ss) {
      return "drawn" === ss
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);