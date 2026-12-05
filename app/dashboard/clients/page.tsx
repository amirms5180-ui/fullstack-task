import Image from "next/image";

import Button from "@/app/component/buttons";

import Client from "@/app/component/layaout/layoutClient";


export default function Clientpage() {

  return (
<>
    <Client/>
    <div className="mt-5 flex flex-col items-center justify-center gap-8 rounded-2xl bg-white   flex-1">
      <Image
        src="/images/icon-client-empypage.svg"
        alt=""
        width={140}
        height={140}
      />
      <p className="text-2xl font-semibold">No Client Added yet</p>
      <p className="text-body-sm text-black-06 max-w-[340px] text-center">
        Your client list is currently empty. Add your first client to manage
        contact details, platforms, and associated projects in one place.
      </p>
      <Button>Add Client</Button>
    </div>
    </>
  );
}
