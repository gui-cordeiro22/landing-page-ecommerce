declare module 'react-gtm-module' {
    interface TagManagerArgs {
        gtmId: string;
        dataLayer?: object;
        events?: object[];
    }

    const TagManager: {
        initialize(args: TagManagerArgs): void;
        dataLayer(args: object): void;
    };

    export default TagManager;
}
