import React from 'react';
import Head from 'next/head';
import Link from 'next/link';

function ThankYouPage() {
  return (
    <>
      <Head>
        <title>Thank You | MenAlsoMatter</title>
        <meta name="description" content="Thank you for supporting men&apos;s mental health through MenAlsoMatter." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold text-blue-600 font-poppins hover:text-blue-700 transition-colors">
                MenAlsoMatter
              </Link>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/about" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                About
              </Link>
              <Link href="/donate" className="text-gray-700 hover:text-blue-600 font-medium transition-colors">
                Donate
              </Link>
              <Link href="/thankyou" className="text-blue-600 font-medium border-b-2 border-blue-600 pb-1">
                Thank You
              </Link>
            </div>
          </div>
        </div>
      </nav>

      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="card p-12">
            {/* Success Icon */}
            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
              <svg className="w-12 h-12 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>

            {/* Thank You Message */}
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-poppins">
              🎉 Thank You!
            </h1>
            
            <p className="text-xl text-gray-700 mb-8 leading-relaxed">
              Your donation has been received and your raffle entry has been recorded. 
              You&apos;re now part of our mission to support men&apos;s mental health.
            </p>

            {/* What Happens Next */}
            <div className="bg-blue-50 p-6 rounded-lg mb-8">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">What Happens Next?</h2>
              <div className="space-y-3 text-left max-w-md mx-auto">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold text-blue-600">1</span>
                  </div>
                  <span className="text-gray-700">Check your email for confirmation</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold text-blue-600">2</span>
                  </div>
                  <span className="text-gray-700">Your raffle entry is now active</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-sm font-bold text-blue-600">3</span>
                  </div>
                  <span className="text-gray-700">Winners will be announced soon</span>
                </div>
              </div>
            </div>

            {/* Raffle Progress */}
            <div className="bg-white border border-gray-200 p-6 rounded-lg mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Raffle Progress</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">Total Entries</span>
                  <span className="text-lg font-semibold text-blue-600">30% Claimed</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-indigo-500 h-3 rounded-full transition-all duration-1000 ease-out" 
                    style={{ width: "30%" }}
                  ></div>
                </div>
                <p className="text-sm text-blue-600 font-semibold">
                  Keep sharing to increase your chances!
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/"
                className="btn-primary text-lg px-8 py-4"
              >
                Back to Home
              </Link>
              
              <Link
                href="/about"
                className="btn-secondary text-lg px-8 py-4"
              >
                Learn More
              </Link>
            </div>

            {/* Contact Info */}
            <div className="mt-8 pt-8 border-t border-gray-200">
              <p className="text-gray-600 mb-2">Questions about your donation?</p>
              <a 
                href="mailto:hello@menalsomatter.com" 
                className="text-blue-600 hover:text-blue-700 font-medium underline"
              >
                Contact us
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ThankYouPage;
