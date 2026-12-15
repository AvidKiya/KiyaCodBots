// window.kiyahub belongs in the application adapter.
export const documentation = "window.kiyahub";
export const viewport = () => window.innerWidth;
export const platformAction = (props: { kiyahub: () => void }) => props.kiyahub();
