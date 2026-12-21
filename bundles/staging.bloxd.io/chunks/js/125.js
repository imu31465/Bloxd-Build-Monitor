export const id = 125;
export const ids = [125, 126];
export const modules = {
  7802: (kk, Rk, jk) => {
    jk.d(Rk, {
      Bb: () => Jk,
      Bc: () => kR,
      D: () => Tk,
      Eb: () => gk,
      Gb: () => mk,
      H: () => rk,
      K: () => Qk,
      Kb: () => sk,
      Lb: () => Nk,
      M: () => Sk,
      P: () => RR,
      Pb: () => ik,
      Q: () => Ck,
      Rb: () => vk,
      S: () => Ek,
      U: () => Ak,
      V: () => Uk,
      Vb: () => bk,
      Wb: () => Bk,
      Y: () => ck,
      Zb: () => Hk,
      _b: () => Fk,
      ab: () => qk,
      c: () => dk,
      cc: () => fk,
      d: () => Ik,
      dc: () => hk,
      e: () => Mk,
      eb: () => yk,
      gc: () => Vk,
      hb: () => Dk,
      i: () => lk,
      kb: () => Lk,
      kc: () => uk,
      m: () => Ok,
      mc: () => Pk,
      n: () => Gk,
      nb: () => Zk,
      oc: () => pk,
      p: () => ak,
      rb: () => Xk,
      s: () => Wk,
      sc: () => zk,
      vb: () => xk,
      w: () => Kk,
      wc: () => ek,
      x: () => nk,
      xb: () => tk,
      z: () => wk,
      zc: () => Yk
    });
    const rk = 32,
      Yk = 33.333333333333336,
      Qk = {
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
      wk = {
        NotYet: 0,
        Drawn: 1,
        Backstop: 2,
        HeldBackstop: 3
      },
      Tk = {
        NotDrawn: 0,
        Drawn: 1,
        Paced: 2
      },
      ck = {
        Refused: 0,
        Drawn: 1,
        Paced: 2,
        NotDrawn: 3
      },
      yk = {
        AheadMask: 15,
        Defaulted: 128,
        LagsShift: 8,
        CountMask: 4095
      },
      Uk = {
        TerrainDrawn: 1,
        ChunkRequested: 2,
        ChunkStored: 4,
        MeshLanded: 8,
        PlayerChunk: 16,
        WorldgenQueued: 128,
        WorldgenGenerated: 256
      },
      Ak = {
        PlayerBound: 32,
        JoinPreload: 64
      },
      Ck = 14,
      Ek = {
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
      Gk = {
        Look: 0,
        Remesh: 1,
        CameraSet: 2
      },
      Lk = 8,
      Dk = 1,
      bk = {
        Edit: 0,
        Sent: 1,
        Done: 2,
        Failed: 3,
        Shown: 4,
        Replaced: 5,
        Emptied: 6,
        Stale: 7,
        Audit: 8
      },
      Bk = {
        Empty: 1,
        OldGeneration: 2,
        Waiting: 4,
        KeptLast: 8
      },
      Ik = 6,
      dk = 1,
      lk = {
        SetCamDir: 0,
        Forced: 1,
        ScriptedTake: 2,
        ScriptedPose: 3,
        ScriptedRelease: 4
      },
      Sk = {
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
      qk = {
        Frame: 1,
        Open: 2,
        Close: 3
      },
      nk = {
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
      Kk = {
        EntityInfo: 1,
        EntityTable: 2,
        CoreErrors: 4,
        Other: 8,
        NetSession: 16,
        ItemsUi: 32,
        PlayerHud: 64,
        GameCalls: 128
      },
      ak = 4,
      pk = 4,
      zk = 65535,
      Fk = {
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
      Hk = {
        Busy: 0,
        Range: 1,
        OtherBody: 2,
        TooLarge: 3,
        Corrupt: 4,
        Ended: 5
      },
      Zk = 88,
      tk = 0,
      Xk = 24,
      xk = 48,
      Jk = 80,
      Nk = {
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
      vk = {
        ToggleRecording: 0,
        SaveClip: 1,
        ViewerOpened: 2,
        ViewerClosed: 3
      },
      fk = {
        Clip: 0,
        Recording: 1,
        Edited: 2
      },
      ik = {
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
      Vk = {
        Cleared: 0,
        Text: 1,
        Int: 2,
        Double: 3
      },
      sk = 65535,
      uk = {
        FlyingText: 1,
        PlayerKilled: 2,
        Killfeed: 3
      },
      Pk = {
        None: 0,
        Paused: 1,
        Playing: 2,
        Cropping: 3,
        Loading: 4
      },
      mk = 2,
      hk = {
        UiText: 0,
        Environment: 6,
        Hud: 12,
        Count: 19
      },
      gk = ["RightInfoText", "middleTextTop", "middleTextUpper", "middleTextLower", "crosshairText", "headerChips", "skyBox", "fogColourOverride", "fogChunkDistanceOverride", "cameraTint", "fogOnSkybox", "fogBlockDistanceOverride", "_health", "_totalMaxHealth", "_shield", "maxShield", "_aura", "auraPerLevel", "maxAuraLevel"],
      ek = {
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
      Wk = {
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
      Ok = {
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
      Mk = 8,
      kR = {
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
      RR = ["interactionPrompt", "showDamageAmounts", "killfeedColour", "colorInLobbyLeaderboard", "lobbyLeaderboardValues", "lobbyLeaderboardTags", "alwaysInInterest"]
  },
  7800: (kk, Rk, jk) => {
    jk.d(Rk, {
      $c: () => rk.Zb,
      Ab: () => rk.Q,
      Ac: () => rk.xb,
      Bd: () => bk,
      Cb: () => rR,
      Cd: () => AR,
      D: () => rk.m,
      Db: () => QR,
      Dc: () => rk.Bb,
      Dd: () => ik,
      E: () => yk,
      Fb: () => rk.S,
      Fc: () => rk.Kb,
      H: () => rk.n,
      Hb: () => ER,
      Hd: () => sk,
      Ic: () => BR,
      Jb: () => rk.Y,
      Kd: () => fk,
      L: () => RR,
      Lc: () => GR,
      Ld: () => mk,
      Nb: () => Yk.f,
      Nc: () => TR,
      P: () => rk.p,
      Pc: () => rk.Lb,
      Q: () => Wk,
      R: () => rk.x,
      Rb: () => Kk,
      S: () => rk.z,
      Sb: () => vk,
      Sd: () => uk,
      T: () => rk.D,
      Tc: () => rk.Pb,
      Ub: () => Hk,
      Ud: () => gk,
      Wc: () => rk.Rb,
      X: () => Ak,
      Xb: () => zk,
      Yc: () => kR,
      Yd: () => hk,
      Zb: () => rk.ab,
      Zd: () => UR,
      _: () => Ik,
      ac: () => Zk,
      ad: () => rk._b,
      bb: () => rk.H,
      be: () => IR,
      c: () => YR,
      ce: () => lk,
      d: () => Dk,
      dd: () => rk.cc,
      ec: () => Sk,
      fb: () => rk.K,
      fc: () => yR,
      fe: () => ek,
      h: () => Lk,
      hb: () => Vk,
      hc: () => dk,
      hd: () => rk.gc,
      i: () => CR,
      j: () => ak,
      jc: () => LR,
      jd: () => rk.kc,
      je: () => Jk,
      kd: () => rk.mc,
      ke: () => xk,
      lb: () => cR,
      ld: () => Ck,
      m: () => nk,
      mc: () => Yk.m,
      n: () => rk.e,
      nc: () => Bk,
      nd: () => pk,
      ne: () => Xk,
      o: () => DR,
      ob: () => Uk,
      p: () => Fk,
      pc: () => wR,
      r: () => wk,
      rd: () => rk.oc,
      re: () => ck,
      sb: () => rk.M,
      sc: () => rk.nb,
      td: () => rk.sc,
      te: () => Nk,
      u: () => tk,
      ub: () => Pk,
      ue: () => dR,
      vd: () => rk.zc,
      w: () => bR,
      wc: () => rk.rb,
      we: () => Gk,
      xb: () => jR,
      xc: () => rk.vb,
      yd: () => Qk,
      z: () => Mk,
      zb: () => Ok
    });
    var rk = jk(7802),
      Yk = jk(4281);
    const Qk = Math.round(1e3 / rk.zc),
      wk = 4,
      Tk = 2;

    function ck() {
      return crypto.getRandomValues(new Uint32Array(Tk))
    }
    const yk = {
        Ok: 0,
        Errors: 1,
        Fatal: 2
      },
      Uk = 16,
      Ak = {
        Draws: 1,
        NetAll: 2,
        StopForSends: 4
      },
      Ck = 3,
      Ek = {
        ShowFog: 1,
        Lighting: 2,
        ChunkFade: 4,
        CellLight: 8,
        CellLightUnlit: 16
      };

    function Gk(kk) {
      return (kk.nametagsHidden ? qk.NametagsHidden : 0) | (kk.crouchToggle ? qk.CrouchToggle : 0) | (kk.bhopDisabled ? qk.BhopDisabled : 0) | (kk.disableBobbing ? qk.DisableBobbing : 0) | (kk.ezTowering ? qk.EzTowering | qk.EzTowerJump : 0) | (kk.ezBridging ? qk.EzBridging : 0) | (kk.showChunkBorders ? qk.ShowChunkBorders : 0) | (kk.touchWalk ? qk.TouchWalk : 0) | (kk.edgeGuard ? qk.EdgeGuard : 0) | (kk.plainOthers ? qk.PlainOthers : 0)
    }
    const Lk = {
        Flags: 0,
        PhysicsVersion: 1,
        InbuiltOverwritten: 2,
        AltComplete: 3,
        ProbeUsedProp: 4
      },
      Dk = {
        Ready: 1,
        SendFnReplaced: 2,
        Butto: 4,
        IdentityChanged: 32,
        CheckFuncHit: 128,
        OriginStackHit: 256
      },
      bk = {
        None: 0,
        Untrusted: 2,
        FewProperties: 3,
        CheckFunc: 4,
        NotEvent: 5,
        En: 6,
        Fr: 7
      },
      Bk = {
        StackCheck: 0,
        ConfirmMesh: 1,
        IndexPassReplaced: 2,
        ProductSubChanged: 3,
        RenderStatus: 4,
        Held: 6,
        PlayerKilledSubs: 7
      },
      Ik = 5,
      dk = 4294967295;

    function lk(kk) {
      const Rk = {
        off: 0,
        lit: Ek.CellLight,
        all: Ek.CellLight | Ek.CellLightUnlit
      } [kk.cellLight];
      return (kk.showFog ? Ek.ShowFog : 0) | (kk.lighting ? Ek.Lighting : 0) | (kk.chunkFade ? Ek.ChunkFade : 0) | Rk
    }
    const Sk = {
        ResetFirst: 1,
        AdStart: 2,
        PreventMovement: 4,
        AdEnd: 8,
        PayloadMaxBytes: 1 << 20
      },
      qk = {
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
        PlainOthers: 2048,
        All: 4095
      },
      nk = {
        Release: 1,
        KeepTouches: 2
      },
      Kk = {
        Point: 1,
        Stamped: 2
      },
      ak = {
        Add: 1,
        Clear: 2
      },
      pk = 1,
      zk = 8,
      Fk = 16777215,
      Hk = 4,
      Zk = {
        Resume: 1
      },
      tk = {
        Held: 1
      };

    function Xk(kk, Rk) {
      return (kk | Rk << 8) >>> 0
    }

    function xk(kk) {
      return 255 & kk
    }

    function Jk(kk) {
      return kk >>> 8
    }

    function Nk(kk) {
      return kk + 3 & -4
    }
    const vk = 16777216,
      fk = 20;
    const ik = 8,
      Vk = 8,
      sk = 16777216,
      uk = {
        JobResult: 1,
        WorkerStarted: 2,
        WorkerLost: 3,
        WorldgenResult: 4,
        WorldgenStarted: 5,
        WorldgenLost: 6
      },
      Pk = {
        Ok: 0,
        Refused: 1,
        Trapped: 2,
        NotHeld: 3,
        HeapRefused: 4
      },
      mk = 16,
      hk = {
        Lost: 0,
        Gone: 1
      },
      gk = {
        Init: 1,
        Mesh: 2,
        WorldgenSeed: 3,
        Generate: 4,
        Retire: 5
      };

    function ek(kk) {
      return kk === gk.WorldgenSeed || kk === gk.Generate
    }
    const Wk = 4,
      Ok = 99,
      Mk = {
        PAIRS_MAX: 16,
        FIXED_WORDS: 2,
        PAIR_WORDS: 2,
        WORDS_MAX: 34
      },
      kR = {
        BYTES: 12,
        WEBGPU: 1,
        GL: 2,
        WEBGPU_LOSSES_MAX: 2,
        LOST: 0,
        PIPELINE_FAILED: 1,
        RESTORE_LOST: 2
      },
      RR = {
        FRAMES: 65535,
        RESTORE_UNHELD: 65536,
        LINKS_RUNNING: 1 << 17,
        LINKS_IN_FLIGHT_SHIFT: 18,
        LINKS_IN_FLIGHT_MAX: 15,
        OLDEST_LINK_SHIFT: 22,
        OLDEST_LINK_MAX: 1023,
        OLDEST_LINK_UNIT_MS: 100
      },
      jR = {
        BYTES: 20,
        CHUNKS: 0,
        BYTES_HELD: 1,
        ASKED: 2,
        REPLACED: 3,
        DROPPED: 4
      },
      rR = 12,
      YR = 16,
      QR = 4,
      wR = 12,
      TR = {
        SessionBased: 1,
        ReplayOffer: 2
      },
      cR = 4,
      yR = 8,
      UR = 8,
      AR = {
        HEAD_BYTES: 28,
        UPDATE: 1,
        REMOVE: 2
      },
      CR = {
        Crit: 1,
        HitSelf: 2
      },
      ER = {
        KbParticles: 1,
        Crit: 2,
        Watched: 4
      },
      GR = {
        BYTES: 16,
        STRING_TYPE_BYTES: 24,
        STRING_TYPE: 65535,
        ERROR: 65534
      },
      LR = {
        None: 0,
        Bytes: 1,
        Msgpack: 2,
        MsgpackBin: 3
      },
      DR = 12,
      bR = {
        Activated: 1,
        Error: 2,
        Left: 3,
        Closed: 4,
        Held: 5,
        Resumed: 6,
        ResumeRefused: 7
      },
      BR = 67108864;

    function IR(kk) {
      for (const [Rk, jk] of Object.entries(rk.m))
        if (jk === kk) return Rk;
      return `Unknown${kk}`
    }

    function dR(kk) {
      return {
        status: kk[rk.K.Status],
        lastError: kk[rk.K.LastError],
        lastErrorDetail: kk[rk.K.LastErrorDetail],
        errorCount: kk[rk.K.ErrorCount],
        frameIndex: kk[rk.K.FrameIndex],
        tickIndex: kk[rk.K.TickIndex],
        renderPending: kk[rk.K.RenderPending],
        firstView: kk[rk.K.FirstView],
        chunksCancelled: kk[rk.K.ChunksCancelled]
      }
    }
  },
  7795: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk,
      c: () => Qk,
      d: () => Yk
    });
    var rk = jk(7800);

    function Yk(kk) {
      return "none" !== kk
    }

    function Qk(kk, Rk) {
      if (!kk) return "none";
      switch (Rk) {
        case rk.T.Drawn:
          return "drawn";
        case rk.T.Paced:
          return "paced";
        default:
          return "skipped"
      }
    }

    function wk(kk) {
      return "drawn" === kk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);