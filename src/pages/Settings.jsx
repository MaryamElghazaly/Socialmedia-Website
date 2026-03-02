import React, { useState } from 'react';
import { Button, Card, CardBody, CardHeader, Divider } from "@heroui/react";
import ChangePassword from '../components/ChangePassword';

export default function Settings() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className='max-w-2xl mx-auto p-6'>
      <Card className='shadow-sm'>
        <CardHeader className="flex flex-col items-start px-6 pt-6 pb-0">
          <h1 className="text-2xl font-bold">Settings</h1>
          <p className="text-gray-500 text-sm">Manage your account preferences and security.</p>
        </CardHeader>
        <CardBody className="p-6">
          <div className="space-y-6">
            <section>
              <h2 className="text-lg font-semibold mb-2">Security</h2>
              <Divider className="mb-4" />
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">Password</h3>
                  <p className="text-sm text-gray-500">Update your account password to keep it secure.</p>
                </div>
                <Button
                  color="primary"
                  variant="flat"
                  onPress={() => setIsModalOpen(true)}
                >
                  Change Password
                </Button>
              </div>
            </section>
          </div>
        </CardBody>
      </Card>

      <ChangePassword
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  )
}
