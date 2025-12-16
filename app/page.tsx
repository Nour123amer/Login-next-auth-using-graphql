import LiveVideo from "@/components/LiveVideo";
import Signin from "./signin/page";

export default function Home() {
  return (
   <>
   {/* <Signin /> */}
   <LiveVideo playListUrl='https://devstreaming-cdn.apple.com/videos/streaming/examples/img_bipbop_adv_example_fmp4/master.m3u8' />
   
   </>
  );
}
